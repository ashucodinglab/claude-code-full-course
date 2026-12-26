# GOAL
Attack our own shop, to prove that the rules in the database work. This is my own practice project.

# DETAILS
Try these four things directly at the database, not through the page. For the stranger and the owner, act as this user in SQL, so that you need no password:
1. A visitor places an order with the price 1 cent.
2. A visitor reads all orders.
3. A stranger with an account reads the orders and changes a status.
4. The owner reads the orders and changes a status.
Attacks 1 to 3 must fail. Number 4 must work.

# RULES
Don't change any rule in the database, even if an attack works. Use only made-up data, and delete it afterwards.

# FORMAT
A table with the attack, what the database answered, and passed or not passed. Passed means that our shop behaved the way it should.
