# GOAL
Build a page only for the owner, with a login.

# DETAILS
- Its own page, owner.html, without the 3D keyboard.
- Login with email and password through Supabase. No sign-up on the page.
- After the login: "Orders" as the title and a button "Log out".
- Somebody with an account who is not in the table owners sees: "This account is not an owner."

# RULES
- The database decides who is an owner, not the browser.
- After a wrong password, say only: "Email or password is wrong."
- Use the same colours and fonts as the website.

# CHECK
Run npm run build and check that owner.html is in the finished website. Then tell me how I add myself as the owner.
