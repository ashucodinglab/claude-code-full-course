# Keyfire, the finished project

The complete shop from the Claude Code Full Course: a 3D keyboard, an order form, a page for the owner, tests, hooks and the GitHub checks. It is a demo shop, so nobody pays anything.

## 1. Start it

You need [Node.js](https://nodejs.org/en/download) (the LTS version). Open a terminal in this folder:

```bash
npm install
npm run dev
```

Open the address from the terminal, normally `http://localhost:5173`. The keyboard, the lights and the sound work right away. Only orders and the owner page need a database.

## 2. Connect your own database

1. Create a free project at [supabase.com](https://supabase.com). Leave **Enable Data API** on.
2. In Supabase, open the **SQL Editor**. Copy in the three files from `supabase/migrations` and run them one after the other, the oldest first. They create the tables, the rules and the product.
3. Copy `.env.example`, call the copy `.env.local`, and fill in your project URL and your **publishable** key.
4. Stop the website with **Ctrl + C** and start it again with `npm run dev`. Now you can place a test order.

## 3. Open the owner page

1. In Supabase, open **Authentication** and add a user with your own email and password.
2. Make this user the owner. Run this in the SQL Editor, with your email:

```sql
insert into public.owners (user_id)
select id from auth.users where email = 'owner@example.com';
```

3. Open `http://localhost:5173/owner.html` and log in.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | starts the website on your computer |
| `npm run build` | builds the finished website into `dist` |
| `npm test` | runs the small tests |
| `npm run test:e2e` | a real Chrome orders like a customer. It uses made-up answers, so it needs no database |

## Where is what?

| Folder or file | What is inside |
|---|---|
| `src/sections` | one file for each section of the page |
| `src/keyboard` | the 3D keyboard |
| `src/owner` | the owner page with login, orders and search |
| `src/product.js` | price, lights and cases |
| `supabase/migrations` | the database: tables, rules and the function `place_order` |
| `docs` | brief, design guide, the map and the database plan (open `.drawio` files at [app.diagrams.net](https://app.diagrams.net)) |
| `e2e` | the browser tests |
| `CLAUDE.md` | our rules for Claude |
| `.claude` | permissions, two hooks, one rule file and the skill `/new-section` |
| `.github/workflows` | tests on GitHub, and `@claude` in pull requests |

## Good to know

- **Work on a copy.** If you want to use Claude Code, hooks and GitHub here, copy this folder out of the course folder and run `git init` in it. The hooks need Git.
- **Supabase connection:** in `.mcp.json`, replace `YOUR_PROJECT_ID` with the ID of your own project.
- **`@claude` on GitHub** needs your own token. Type `/install-github-app` in Claude Code.
- **Before you open a real shop,** it needs payment, a limit against spam orders and a privacy page.
