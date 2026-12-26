# Chapter 9: Login, dashboard and security

Open the terminal in `2_keyfire`.

## The owner page

File: [`chapter_9_1_login.md`](../5_prompts/chapter_9_1_login.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_9_1_login.md and do exactly what it says.
```

Or copy the prompt itself:

```text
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
```

**Terminal**: Save it

```bash
git add .
git commit -m "Owner Page with login"
```

## Make yourself the owner

File: [`chapter_9_1_owner.md`](../5_prompts/chapter_9_1_owner.md)

Type this in Claude:

```
Read ../5_prompts/chapter_9_1_owner.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Make the user owner@example.com an owner. Check first that this user exists, then show me the SQL and wait for my yes before you run it.
```

## The dashboard

File: [`chapter_9_2_dashboard.md`](../5_prompts/chapter_9_2_dashboard.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_9_2_dashboard.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Show the orders on the owner page, so that I can work with them.

# DETAILS
- At the top three numbers: new orders, sent orders, and the money from all orders together.
- Below a list, the newest first: number, date, name, email, light and case, amount, total, status.
- I can change the status in the list: new, packed, sent. The change is saved right away.

# RULES
- If the saving fails, show the old status again and a short sentence.
- On a phone, every order becomes a small card. No sideways scrolling.
- If there are no orders yet, say so.

# CHECK
Look at it with no orders, with one order, and with twenty orders, on a computer and at 375 px. Use made-up answers from the database for this, so that you need no password and my real orders stay as they are.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Dashboard for orders"
```

## Four attacks on our own shop

File: [`chapter_9_3_attacks.md`](../5_prompts/chapter_9_3_attacks.md)

> Only for your own project

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_9_3_attacks.md and do exactly what it says.
```

Or copy the prompt itself:

```text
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
```

**Terminal**: Sign in to GitHub. Install the tool first: cli.github.com

```bash
gh auth login -s workflow
```

**Terminal**: Put the project on GitHub

```bash
gh repo create keyfire --private --source=. --push
```

**Terminal**: Open it in the browser

```bash
gh repo view --web
```

## Limit the length

File: [`chapter_9_5_limits.md`](../5_prompts/chapter_9_5_limits.md)

Type this in Claude:

```
Read ../5_prompts/chapter_9_5_limits.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Create the branch order-limits. Our order form accepts names and emails of any length. Limit the name to 80 and the email to 254 characters. The form shows a short sentence, and the database refuses the order. Write the change for the database into a new file in supabase/migrations, but don't run it yet. Then save everything with Git.
```

**Terminal**: Tell Git which branch is the main one

```bash
git remote set-head origin main
```

**In Claude**

```
/clear
```

**In Claude**: Look for security problems

```
/security-review
```

## Repair and finish

File: [`chapter_9_5_finish.md`](../5_prompts/chapter_9_5_finish.md)

Type this in Claude:

```
Read ../5_prompts/chapter_9_5_finish.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Repair what the review found, if there is something real. Then run the new file from supabase/migrations in my Supabase practice project, bring the branch order-limits into main, and run npm run build. At the end, try one order directly at the database with a name that is 100 characters long, and tell me what the database answered.
```

**Terminal**: Send it to GitHub

```bash
git push
```
