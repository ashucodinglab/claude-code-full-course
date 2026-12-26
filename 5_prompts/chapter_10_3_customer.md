# GOAL
A test that visits our shop like a customer and places an order by itself.

# DETAILS
- Use Playwright with the Chrome that is already on this computer. You may install the package, but no other browser. I start it with npm run test:e2e.
- The test opens the page, chooses Lava and Copper, fills in Sam Demo and sam@example.com, orders two keyboards, and checks that the total is €378.
- A second test tries to order without a name and checks the message.

# RULES
- Give the page a made-up answer from the database, so that the test never creates a real order.
- It must also work while npm run dev is still running in another terminal, and in two worktrees at the same time.
- npm test and npm run test:e2e stay separate.

# CHECK
Run it once with a visible browser, slowly, so that I can watch, and give me the command for it. Then run it once more in the normal way.
