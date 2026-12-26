-- Keyfire shop database. Plan: docs/database.md

-- Tables ---------------------------------------------------------------------

create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  price_cents integer not null check (price_cents > 0),
  can_be_ordered boolean not null default false
);

-- At most one product can be ordered at a time.
create unique index products_one_orderable
  on public.products (can_be_ordered) where can_be_ordered;

create table public.orders (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  product_id bigint not null references public.products (id),
  customer_name text not null,
  email text not null,
  light text not null,
  case_color text not null,
  amount integer not null check (amount between 1 and 9),
  unit_price_cents integer not null check (unit_price_cents > 0),
  total_cents integer not null check (total_cents = unit_price_cents * amount),
  status text not null default 'new' check (status in ('new', 'packed', 'sent'))
);

create table public.owners (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.owners enable row level security;

-- Grants ---------------------------------------------------------------------
-- First take everything away, then give back only what is needed.
-- The website uses no secret key, so service_role gets nothing either.

revoke all on table public.products, public.orders, public.owners
  from public, anon, authenticated, service_role;
revoke all on sequence public.products_id_seq, public.orders_id_seq
  from public, anon, authenticated, service_role;

grant select on table public.products to anon, authenticated;
grant select on table public.owners to authenticated;
grant select on table public.orders to authenticated;
grant update (status) on table public.orders to authenticated;

-- Rules ----------------------------------------------------------------------

create policy "Everyone reads products"
  on public.products for select to anon, authenticated
  using (true);

create policy "A signed-in user reads only their own owner row"
  on public.owners for select to authenticated
  using (user_id = (select auth.uid()));

-- Case 1, a visitor orders: only through place_order (see below).

-- Case 2, a visitor wants to read orders: refused.
create policy "Visitors never touch orders"
  on public.orders for all to anon
  using (false) with check (false);

-- Case 3, a stranger with an account: sees an empty list and changes nothing.
-- Case 4, an owner: reads orders and changes the status.
create policy "Only owners read orders"
  on public.orders for select to authenticated
  using (exists (select 1 from public.owners w where w.user_id = (select auth.uid())));

create policy "Only owners change orders"
  on public.orders for update to authenticated
  using (exists (select 1 from public.owners w where w.user_id = (select auth.uid())))
  with check (exists (select 1 from public.owners w where w.user_id = (select auth.uid())));

-- The one function -----------------------------------------------------------
-- Light and case names are also in src/product.js. Change both together.

create function public.place_order(
  p_name text,
  p_email text,
  p_light text,
  p_case text,
  p_amount integer
)
returns table (order_number bigint, total_cents integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_product_id bigint;
  v_price integer;
begin
  if p_name is null or p_name !~ '\S' then
    raise exception 'Please fill in your name.';
  end if;
  if p_email is null or p_email !~ '^\s*[^@\s]+@[^@\s.]+(\.[^@\s.]+)+\s*$' then
    raise exception 'Please enter a valid email address.';
  end if;
  if p_light is null or p_light not in ('Ember', 'Aurora', 'Reactor', 'Lava') then
    raise exception 'Unknown light.';
  end if;
  if p_case is null or p_case not in ('Gunmetal', 'Bone', 'Copper') then
    raise exception 'Unknown case.';
  end if;
  if p_amount is null or p_amount not between 1 and 9 then
    raise exception 'The amount must be from 1 to 9.';
  end if;

  select p.id, p.price_cents into v_product_id, v_price
  from public.products p
  where p.can_be_ordered;

  if not found then
    raise exception 'Nothing can be ordered right now.';
  end if;

  return query
  insert into public.orders as o
    (product_id, customer_name, email, light, case_color, amount, unit_price_cents, total_cents)
  values
    (v_product_id, regexp_replace(p_name, '^\s+|\s+$', 'g'),
     regexp_replace(p_email, '\s', 'g'), p_light, p_case, p_amount,
     v_price, v_price * p_amount)
  returning o.id, o.total_cents;
end;
$$;

revoke all on function public.place_order(text, text, text, text, integer)
  from public, anon, authenticated, service_role;
grant execute on function public.place_order(text, text, text, text, integer)
  to anon, authenticated;

-- Data -----------------------------------------------------------------------

insert into public.products (name, price_cents, can_be_ordered)
values ('Keyfire', 18900, true);
