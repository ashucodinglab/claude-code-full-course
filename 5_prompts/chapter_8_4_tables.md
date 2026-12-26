# GOAL
Build the database from docs/database.md in my Supabase practice project.

# DETAILS
- Write the SQL into one file in supabase/migrations first, then run it with the Supabase connection.
- Add one product: Keyfire, 18900 cents, can be ordered.
- The function place_order takes only name, email, light, case and amount. It reads the price from products, works out the total, and gives back the order number and the total.

# RULES
- Turn on row level security for every table, and write one clear rule for each case in docs/database.md.
- Give every role only the rights it really needs, and write these grants into the same file.
- Visitors can never read or write the table orders directly.
- The function refuses an empty name, a wrong email, an unknown light or case, and an amount that is not from 1 to 9. We set no limit for the length of texts yet, that comes later.

# CHECK
Try it as a visitor: place an order for two, then try to read all orders. Try it as a stranger and as an owner too. Delete your test data afterwards, and show me the results in a table.
