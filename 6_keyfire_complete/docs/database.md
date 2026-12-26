# Keyfire: database plan

Created in Supabase by `supabase/migrations/`. Picture: `database.drawio`.

## Tables

| Table | Columns | Who reads | Who changes |
|---|---|---|---|
| **products** | id, name, price in cents, can be ordered | Everyone | Only me, in Supabase |
| **orders** | id, time, product, customer name, email, light, case, amount, price of one, total, status (new, packed, sent), request id | Owners | New rows: only `place_order`. Status: owners |
| **owners** | user (a Supabase Auth account) | Each owner, only their own row | Only me, in Supabase |

## The one function: `place_order`
Visitors may run it. The browser sends **only name, email, light, case, amount and a request id**. The function:

1. Checks the input: name filled in, email looks like an email, light and case are ones we sell, amount 1 to 9, name at most 80 characters, email at most 254.
2. If an order with this request id is already saved, returns that one and saves nothing. So sending an order again, after the answer got lost, does not save it twice.
3. Finds the product that can be ordered. At most one can be at a time. If there is none, the order is refused.
4. Takes the price from `products` and works out the total.
5. Saves the order with the current time and status `new`.
6. Returns order number and total, so the page can confirm. It returns no other orders.

## How access is locked
- Row level security is on for all three tables. What is not allowed below is refused.
- First remove all rights from visitors and signed-in users, then give back only these:
  - Visitors and signed-in users: read `products`, run `place_order`.
  - Signed-in users: read their own row in `owners`.
  - Signed-in users who are in `owners`: read `orders`, change the `status` column only.
- Nobody can add, delete or otherwise edit orders from the browser.
- `place_order` runs with the database's own rights (`security definer`, empty `search_path`).
- Supabase's secret key skips all of these rules. It never goes into the website.

## Four cases
| Case | What happens |
|---|---|
| A visitor orders | `place_order` saves it as `new` at the database's price. The visitor gets the total back. |
| A visitor wants to read orders | Refused: permission denied. |
| A stranger with an account wants to read orders | An empty list, because they are not in `owners`. A status change by them changes nothing. |
| The owner changes a status | Saved, if it is new, packed or sent. Changing any other column is refused. |

## To know before building
- Light and case names will be in two places: `src/product.js` and the function. Change both together.
- The price on the page comes from `src/product.js` (€189). It must match 18900 cents in `products`, or the page should read it from there.
- Anyone can run `place_order` many times. There is no spam limit in this plan.
- Real names and emails would be stored. The page text "the order stays in this browser" must change, and visitors should be told what is kept.
- Owners log in on `owner.html` (`src/owner/`). It lists the orders and changes their status.
