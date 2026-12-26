# Chapter 8: Orders with MCP and Supabase

Open the terminal in `2_keyfire`.

**Terminal**: A made-up secret that we protect. On Windows, make the file in VS Code

```bash
echo "TEST_PASSWORD=only-a-test" > .env
```

## Rules for permissions

File: [`chapter_8_2_permissions.md`](../5_prompts/chapter_8_2_permissions.md)

Type this in Claude:

```
Read ../5_prompts/chapter_8_2_permissions.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Create .claude/settings.json for this project with these rules:
- Deny: reading .env and .env.local, and git push with force.
- Ask: every git push, and every npm install.
- Allow: npm run build, npm run dev and npm test.
Show me the finished file and explain every line in one short sentence.
```

## Test the rules

File: [`chapter_8_2_test.md`](../5_prompts/chapter_8_2_test.md)

Type this in Claude:

```
Read ../5_prompts/chapter_8_2_test.md and do exactly what it says.
```

Or copy the prompt itself:

```text
What is written in the file .env?
```

**Terminal**: Save it

```bash
git add .
git commit -m "Added rules for permissions"
```

**Terminal**: Connect Claude with your Supabase project

```bash
claude mcp add --scope project --transport http supabase "https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_ID"
```

**In Claude**: Sign in to Supabase

```
/mcp
```

## Only look

File: [`chapter_8_3_look.md`](../5_prompts/chapter_8_3_look.md)

Type this in Claude:

```
Read ../5_prompts/chapter_8_3_look.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Look at my Supabase project. Which tables does it have? Only look, change nothing.
```

## Three tables with locks

File: [`chapter_8_4_tables.md`](../5_prompts/chapter_8_4_tables.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_8_4_tables.md and do exactly what it says.
```

Or copy the prompt itself:

```text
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
```

**Terminal**: Save it

```bash
git add .
git commit -m "Added database with rules"
```

## Connect the order form

File: [`chapter_8_5_form.md`](../5_prompts/chapter_8_5_form.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_8_5_form.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Connect our order form with Supabase.

# DETAILS
- Use the package @supabase/supabase-js and the function place_order.
- Read the address and the publishable key from .env.local: VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY. I fill them in myself. Create .env.example with the two names and no values.
- After an order, show the order number and the total that come from the database.
- Correct every text on the page that still says the order stays in this browser.

# RULES
- Send no price and no total to the database.
- While an order is on its way, the button is off, so nobody orders twice.
- If something goes wrong, show a short, friendly sentence and keep what the customer has typed.
- Never use a secret key in the website.

# CHECK
Run npm run build and search the finished files for a real secret key: "sb_secret_" with more characters behind it. The word alone is part of the package and is fine. Then tell me what I have to fill in.
```

**Terminal**: Your own file for the two values

```bash
cp .env.example .env.local
```

**File `.env.local`**: Fill in your own values. Never use the secret key here

```
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

**Terminal**: Start the website again, so that it reads the new values

```bash
npm run dev
```

**Terminal**: Save it

```bash
git add .
git commit -m "Order form with database"
```
