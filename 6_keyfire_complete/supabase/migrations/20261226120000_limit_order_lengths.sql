-- place_order refuses a name over 80 or an email over 254 characters.
-- Both are counted as they are saved, without the spaces that are cut off.
-- The same limits are in src/sections/OrderForm.jsx. Change both together.
-- "create or replace" keeps the rights already given on the function.

create or replace function public.place_order(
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
