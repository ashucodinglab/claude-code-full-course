# Chapter 7: Architecture

Open the terminal in `2_keyfire`.

**In Claude**: Add the catalog

```
/plugin marketplace add jgraph/drawio-mcp
```

**In Claude**: Install the draw.io plugin

```
/plugin install drawio@drawio
```

## Draw our map

File: [`chapter_7_2_map.md`](../5_prompts/chapter_7_2_map.md)

> Open the picture at app.diagrams.net: File, Open from, Device

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_7_2_map.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Draw the map of our project with draw.io.

# DETAILS
Six boxes from left to right: You, Claude Code, Project files, GitHub, Vercel, Visitor. The seventh box, Supabase, stands below them in the middle.
Arrows:
- You to Claude Code: "prompts"
- Claude Code to Project files: "writes and tests"
- Project files to GitHub: "git push"
- GitHub to Vercel: "new version"
- Vercel to Visitor: "website"
- Visitor to Supabase: "test order"
- Claude Code to Supabase: "MCP"

# RULES
Short words, no arrow through a box, no text on top of another text.

# FORMAT
White background, dark text, orange only for Claude Code. Save it as docs/map.drawio.

# CHECK
Look at the finished picture before you tell me it is ready.
```

## Plan the database

File: [`chapter_7_3_database.md`](../5_prompts/chapter_7_3_database.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_7_3_database.md and do exactly what it says.
```

Or copy the prompt itself:

```text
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
```

**Terminal**: Save it

```bash
git add .
git commit -m "Added map and database plans"
```
