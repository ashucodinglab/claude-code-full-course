# Chapter 4: Build the website

Open the terminal in `2_keyfire`.

**Terminal**: Is Git there?

```bash
git --version
```

**Terminal**: Start Git in this folder

```bash
git init
```

**File `.gitignore`**: Files that Git never saves. The last line keeps your own settings out, too

```
node_modules
dist
.env
.env.local
.claude/worktrees
.claude/settings.local.json
```

**Terminal**: Tell Git who you are

```bash
git config user.name "Your Name"
git config user.email "you@example.com"
```

**Terminal**: Save it

```bash
git add .
git commit -m "Start: pictures and decisions"
```

**File `CLAUDE.md`**: Make this file in `2_keyfire`

```
# Keyfire
- Online shop for one 3D gaming keyboard.
- React with Vite and Tailwind CSS. Ask me before you add a package.
- Start: npm run dev. Check: npm run build.
- Keep every section in its own small file.
- Never invent reviews, prices or technical facts.
- After every change, look at the page on a computer and at 375 px.
```

## Read our rules

File: [`chapter_4_2_rules.md`](../5_prompts/chapter_4_2_rules.md)

Type this in Claude:

```
Read ../5_prompts/chapter_4_2_rules.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Read @CLAUDE.md and keep to it.
```

**Terminal**: Start the website: localhost:5173

```bash
npm run dev
```

**Terminal**: Save it

```bash
git add .
git commit -m "Website, first version"
```

## One small change

File: [`chapter_4_3_menu.md`](../5_prompts/chapter_4_3_menu.md)

Type this in Claude:

```
Read ../5_prompts/chapter_4_3_menu.md and do exactly what it says.
```

Or copy the prompt itself:

```text
In the menu, underline the section I am looking at right now. Change only what you need for this, and keep everything else the same.
```

**In Claude**: See what changed

```
/diff
```

**Terminal**: Save it

```bash
git add .
git commit -m "Menu shows the current section"
```

## Check the phone

File: [`chapter_4_4_phone.md`](../5_prompts/chapter_4_4_phone.md)

Type this in Claude:

```
Read ../5_prompts/chapter_4_4_phone.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Look at every section in phone size, 375 px wide.
- Look for text that is cut off or lies over other text, for sideways scrolling, and for buttons and links that are less than 44 px high.
- Fix only what is wrong. The page on a computer must stay the same.
- Then tell me in a short list what you found and what you changed.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Better on phones"
```
