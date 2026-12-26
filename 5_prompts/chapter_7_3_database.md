# GOAL
Plan the database for our shop and draw it with draw.io. Create nothing in Supabase yet.

# DETAILS
Three tables:
- products: name, price in cents, and if it can be ordered.
- orders: time, product, customer name, email, light, case, amount, price of one, total, and the status new, packed or sent.
- owners: the users who may see the orders.
Next to every table, write who may read it and who may change it:
- Visitors read products. They can place an order, but only through one function in the database.
- Only an owner reads orders and changes the status.
- An owner can check that they are an owner, but cannot see the others.
- Products and owners are only changed by me, in Supabase.
- Nobody else gets in.

# RULES
The browser sends only name, email, light, case and amount. The database finds the product and works out the price.

# FORMAT
Save the picture as docs/database.drawio, and the plan in words as docs/database.md, at most one page.

# CHECK
Go through four cases and tell me what happens: a visitor orders, a visitor wants to read orders, a stranger with an account wants to read orders, the owner changes a status. Look at the finished picture before you tell me it is ready.
