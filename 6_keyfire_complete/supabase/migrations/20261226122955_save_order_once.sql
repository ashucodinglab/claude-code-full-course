-- The same order sent twice is saved once. The page makes one id for each order.
-- The id is optional, so a page that sends none still works.
-- The name and email limits are also in src/checkOrder.js. Change both together.

alter table public.orders add column request_id uuid unique;

-- A new argument makes a new function, so the old one goes and the rights are given again.
drop function public.place_order(text, text, text, text, integer);

create function public.place_order(
  p_name text,
  p_email text,
  p_light text,
  p_case text,
  p_amount integer,
  p_request_id uuid default null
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
  if char_length(regexp_replace(p_name, '^\s+|\s+$', 'g')) > 80 then
    raise exception 'The name can be at most 80 characters.';
  end if;
  if p_email is null or p_email !~ '^\s*[^@\s]+@[^@\s.]+(\.[^@\s.]+)+\s*$' then
    raise exception 'Please enter a valid email address.';
  end if;
  if char_length(regexp_replace(p_email, '\s', 'g')) > 254 then
    raise exception 'The email can be at most 254 characters.';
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

  -- This order is already saved: answer as the first time.
  return query
  select o.id, o.total_cents from public.orders o where o.request_id = p_request_id;
  if found then
    return;
  end if;

  select p.id, p.price_cents into v_product_id, v_price
  from public.products p
  where p.can_be_ordered;

  if not found then
    raise exception 'Nothing can be ordered right now.';
  end if;

  return query
  insert into public.orders as o
    (product_id, customer_name, email, light, case_color, amount, unit_price_cents, total_cents, request_id)
  values
    (v_product_id, regexp_replace(p_name, '^\s+|\s+$', 'g'),
     regexp_replace(p_email, '\s', 'g'), p_light, p_case, p_amount,
     v_price, v_price * p_amount, p_request_id)
  on conflict (request_id) do nothing
  returning o.id, o.total_cents;

  -- Nothing added: the same order arrived twice at the same moment.
  if not found then
    return query
    select o.id, o.total_cents from public.orders o where o.request_id = p_request_id;
  end if;
end;
$$;

revoke all on function public.place_order(text, text, text, text, integer, uuid)
  from public, anon, authenticated, service_role;
grant execute on function public.place_order(text, text, text, text, integer, uuid)
  to anon, authenticated;
