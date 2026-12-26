# All prompts in one file

Every prompt and every command of the Claude Code Full Course, in the order of the video. The same prompts are single files in the folder [`5_prompts`](5_prompts), so you can also type the short line that starts with `Read`.

- [Chapter 2: First steps with Claude Code](prompts_by_chapter/chapter_02_first_steps.md)
- [Chapter 3: Plan the website](prompts_by_chapter/chapter_03_plan_the_website.md)
- [Chapter 4: Build the website](prompts_by_chapter/chapter_04_build_the_website.md)
- [Chapter 5: The 3D keyboard](prompts_by_chapter/chapter_05_3d_keyboard.md)
- [Chapter 6: Project knowledge](prompts_by_chapter/chapter_06_project_knowledge.md)
- [Chapter 7: Architecture](prompts_by_chapter/chapter_07_architecture.md)
- [Chapter 8: Orders with MCP and Supabase](prompts_by_chapter/chapter_08_mcp_and_supabase.md)
- [Chapter 9: Login, dashboard and security](prompts_by_chapter/chapter_09_login_and_security.md)
- [Chapter 10: Tests, bugs and hooks](prompts_by_chapter/chapter_10_tests_and_hooks.md)
- [Chapter 11: Several Claudes at the same time](prompts_by_chapter/chapter_11_several_claudes.md)
- [Chapter 12: Costs and settings](prompts_by_chapter/chapter_12_costs_and_settings.md)
- [Chapter 13: Review, GitHub and going live](prompts_by_chapter/chapter_13_review_and_go_live.md)
- [Chapter 14: Your own project](prompts_by_chapter/chapter_14_your_own_project.md)

# Chapter 2: First steps with Claude Code

Terminal in: `1_practice`

**Terminal**: Is Node.js there? If not: nodejs.org/en/download, LTS version

```bash
node -v
```

**Terminal**: Install Claude Code

Mac and Linux:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Windows (PowerShell):

```powershell
irm https://claude.ai/install.ps1 | iex
```

**Terminal**: Check it

```bash
claude --version
```

**Terminal**: Mac, only if it says "command not found: claude"

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

**Terminal**: Start Claude Code

```bash
claude
```

## The first question

File: [`chapter_2_1_question.md`](5_prompts/chapter_2_1_question.md)

Type this in Claude:

```
Read ../5_prompts/chapter_2_1_question.md and do exactly what it says.
```

Or copy the prompt itself:

```text
What can you do for me in this folder? Answer in three short points.
```

## The first file

File: [`chapter_2_1_hello.md`](5_prompts/chapter_2_1_hello.md)

Type this in Claude:

```
Read ../5_prompts/chapter_2_1_hello.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Create a file called hello.txt with one sentence: Hello from Claude Code.
```

## The focus timer

File: [`chapter_2_2_practice.md`](5_prompts/chapter_2_2_practice.md)

Type this in Claude:

```
Read ../5_prompts/chapter_2_2_practice.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Build a small focus timer that I can open in my browser.

# DETAILS
- The title "Focus", and below it the time in very large numbers: 25:00.
- Three buttons: Start, Pause and Reset.
- A small line below the buttons: "Finished today: 0". It goes up by one when the time is over.

# RULES
- Put everything in one file called timer.html. Load nothing from the internet.
- The time must stay right, even when I open another tab.

# FORMAT
Dark background, white text, one orange Start button. Everything stands in the middle and is easy to read on a phone.

# CHECK
Before you say it is ready, test all three buttons, and let the time run out once with a shorter time. Set it back to 25:00 afterwards. Then tell me what you tested.
```

**Terminal**: Open the timer

Mac and Linux:

```bash
open timer.html
```

Windows (PowerShell):

```powershell
start timer.html
```

## Spoil it on purpose

File: [`chapter_2_3_ugly.md`](5_prompts/chapter_2_3_ugly.md)

Type this in Claude:

```
Read ../5_prompts/chapter_2_3_ugly.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Make the background yellow, all text black in Comic Sans, and let the title blink.
```

**In Claude**: Go back to an earlier point

```
/rewind
```

**In Claude**: Choose the model

```
/model
```

**In Claude**: Choose how long Claude thinks

```
/effort
```

# Chapter 3: Plan the website

Terminal in: `2_keyfire`

**File `decisions.md`**: Make this file in `2_keyfire`

```
# Keyfire: five decisions
1. Who is it for? Gamers who want one very good keyboard.
2. What must it do? Show the keyboard in 3D, let people type on it, choose light and case, and take an order.
3. What do we leave out? Payment, customer accounts, a second product.
4. How does it look? Dark, with strong light, like our five pictures.
5. How do we check it? Compare with the pictures, click everything, test it on a phone.
```

**Terminal**: Start Claude in plan mode

```bash
claude --permission-mode plan
```

## Prompt 1: the website

File: [`prompt_1_website.md`](5_prompts/prompt_1_website.md)

Type this in Claude:

```
Read ../5_prompts/prompt_1_website.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# 1. GOAL
Build the website for Keyfire, a small shop that sells one product: a heavy metal gaming keyboard with moving lights. The page should look like the five pictures in the folder "pictures".

# 2. DETAILS

## Page, from top to bottom
- Menu, always visible: KEYFIRE on the left; Type on it, Inside, Lights and a white button "Order" on the right.
- Start (1_start.jpg): the name KEYFIRE very big at the top left. At the bottom left "A heavy metal keyboard with light that runs under every key.", at the bottom right €189 and the button "Order yours".
- Type on it (2_type.jpg): "Type something" with a blinking line. When I type, my own words appear there instead. Leave out the sentence about clicking and dragging until we have the 3D keyboard.
- Inside (3_inside.jpg): only the title "Five layers deep" for now. The five names in the picture come later, with the 3D keyboard. This section is long, about three screens, because the keyboard will open here later.
- Lights (4_lights.jpg): the title "Set the light", then choose a light and a case.
- Order (5_order.jpg): the title "Order yours", then name, email, amount from 1 to 9, the total, and the button "Place test order".

## Choices
- Lights: Ember (#1F9DFF to #FF4D0D), Aurora (#2F6BFF to #FF2F9E), Reactor (#00D5C0 to #B6FF1F), Lava (#FF1A2E to #FFAE1A).
- Cases: Gunmetal #4A4E57, Bone #A39C8E, Copper #A55A36.

## Keyboard
- One keyboard stands behind the text of the whole page. For now, use a very simple flat drawing in its own file. In the next step we replace it with a 3D keyboard.

# 3. RULES
- Use React and Tailwind CSS. You may install the two fonts below. Add no other package without asking me.
- No payment, no customer accounts, no database yet. A test order stays in this browser, and the page says so.
- Keep every section in its own small file.
- Never invent reviews, prices or technical facts.

# 4. FORMAT
- Background almost black #05060A, text white.
- Titles: Big Shoulders, extra bold, capital letters, except "Type something". Normal text: Instrument Sans.
- Buttons: white with black text, 46 px high, slightly rounded corners.
- Phone: everything in one column, no sideways scrolling.

# 5. CHECK
Before you say it is ready, open the page and test it:
- Put every section next to its picture and correct what is different, except the keyboard itself.
- Click every link in the menu.
- Choose every light and case, change the amount, and try to order without a name.
- Look at it in phone size, 375 px wide.
Then tell me what you tested and what does not work yet.
```

## Correct the plan

File: [`chapter_3_2_correction.md`](5_prompts/chapter_3_2_correction.md)

Type this in Claude:

```
Read ../5_prompts/chapter_3_2_correction.md and do exactly what it says.
```

Or copy the prompt itself:

```text
One correction: after a test order, show a short summary with the light, the case, the amount and the total. Add this to the plan and to your check.
```

# Chapter 4: Build the website

Terminal in: `2_keyfire`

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

File: [`chapter_4_2_rules.md`](5_prompts/chapter_4_2_rules.md)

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

File: [`chapter_4_3_menu.md`](5_prompts/chapter_4_3_menu.md)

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

File: [`chapter_4_4_phone.md`](5_prompts/chapter_4_4_phone.md)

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

# Chapter 5: The 3D keyboard

Terminal in: `2_keyfire`

## Prompt 2: the shape

File: [`prompt_2_shape.md`](5_prompts/prompt_2_shape.md)

Type this in Claude:

```
Read ../5_prompts/prompt_2_shape.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Replace the flat drawing with a real 3D keyboard. It should have the same shape as the keyboard in the pictures, seen from every side. In this step we only build the shape. The light comes next.

# DETAILS (one normal key is 1 wide and 1 deep)
- Keys: 6 rows, each 16 wide, with an American layout. Read the keys and their sizes from 2_type.jpg. In the top right corner there is a round knob instead of a key.
- Keycaps: wide at the bottom, narrow at the top, 0.56 high, soft edges, and a top that is slightly hollow. Between the feet there are only small gaps. Black, with letters in Big Shoulders. Esc, Back, Enter and the four arrows are grey. The space bar has a thin line instead of a letter.
- Case: one thick, heavy block of metal, about 18 wide, 8 deep and 1.5 high, with all four corners cut off. The upper front edge is a wide slope with KEYFIRE in dark letters. The keys sit deep inside the case, so that you only see their upper half from the side.
- Slots: slanted openings in the metal, 7 on the left and 7 on the right of the front, and a row on each side.
- Light tube: a round glass tube along the whole back edge, held by 5 square metal clamps. It stands a little above the case.
- Two small feet under the back, so the keyboard leans towards me.
- Under the keys, which you only see later: switches with a white cross, a steel plate with one hole per key, and a flat light board.

# RULES
- You may add the package three. Build everything in code, load no finished 3D model.
- All edges are smooth, without steps.
- Keep the 3D code in its own files. Do not change the page.
- Build the five layers as five separate groups: keycaps, switches, steel plate, light board, metal case.
- The colour of the case still changes when I choose another one.

# FORMAT
Metal with soft, dark reflections. Use neutral white light for now, so that I can judge the shape.

# CHECK
Take pictures from the same angles as 1_start.jpg, 2_type.jpg and 4_lights.jpg and put them next to the originals. Compare one part after the other: case, slots, slope, tube, clamps, knob, keys. Enlarge the same part in both pictures, because small differences are easy to miss. Correct what is different before you tell me it is ready.
```

**In Claude**: A new task, a clean chat

```
/clear
```

## Prompt 3: the light

File: [`prompt_3_light.md`](5_prompts/prompt_3_light.md)

Type this in Claude:

```
Read ../5_prompts/prompt_3_light.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Turn on the light, so that the keyboard looks like the one in the pictures: a dark room at night, and the keyboard itself is the lamp.

# DETAILS
- The light comes from below, between the keys. The foot of each keycap glows strongly, and the glow fades out towards the top. The top stays black, only the letters shine.
- The colour goes from the first colour of the light on the left to the second one on the right, with a soft mix in the middle.
- The light moves: a slow, brighter wave runs through it all the time.
- The glass tube, the slots in the case and the light board use the same light, so a wave runs through all of them together.
- Bright parts shine softly into the air around them.
- Floor: dark and wet. It shows a weak mirror image of the keyboard, and a pool of the first colour on the left and the second colour on the right.
- A few tiny sparks in both colours float up slowly.

# RULES
- Do not change the shape of the keyboard or the page.
- The case stays dark. Only its edges catch a little light.
- When I choose another light or case, the colours fade over in less than a second.
- It must run smoothly on a normal laptop, with 60 pictures a second.
- With animations turned off, the light stands still.

# FORMAT
Very dark, with strong, clear colours. No grey fog, no white glare, and the letters are always easy to read.

# CHECK
Compare with 1_start.jpg, 2_type.jpg and 4_lights.jpg again: the brightness of the keys, the tube, the floor and the background. Measure the colours at the same points in both pictures, do not only guess. Then look at all four lights and all three cases. Correct what is different before you tell me it is ready.
```

**In Claude**

```
/clear
```

## Prompt 4: the movement

File: [`prompt_4_movement.md`](5_prompts/prompt_4_movement.md)

> Our keyboard is German, so the prompt says so. Write your own layout there.

Type this in Claude:

```
Read ../5_prompts/prompt_4_movement.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Bring the keyboard to life. I can press its keys, and it opens into five layers when I scroll.

# DETAILS
- Keys: when I press a key on my own keyboard or click one, it goes down, and a ring of light runs out from it. A short tap must also be easy to see.
- Turning: when I drag next to the keys, the keyboard turns and tilts. When I let go, it stays exactly like that. It only goes back to its place when I scroll on.
- Scrolling: one long, calm camera move. In each section the keyboard has the same place, size and angle as in its picture.
- Inside: while I scroll, the keyboard opens slowly until it looks like 3_inside.jpg: keycaps on top, then switches, steel plate, light board and metal case. Then the five names appear, each with a thin line to its layer. When I scroll on, everything closes again.

# RULES
- Add no package.
- Work out the camera and the opening from the scroll position alone. Then it is always right, also after a jump with the menu.
- My keyboard is German, so go by the letter, not by the position of the key.
- No words lie over the keys, in no window size. Clicking a key must always work, also while the keyboard is turned.
- Keys I type in the order form do not move the keyboard.
- With animations turned off, it changes without moving.

# FORMAT
Calm and heavy, no bouncing.

# CHECK
Put every section next to its picture. Scroll slowly down and up again, then jump to every section with the menu. Do it in computer size and in phone size, 375 px wide. Correct what is different before you tell me it is ready.
```

## The page does not load

File: [`chapter_5_5_server.md`](5_prompts/chapter_5_5_server.md)

> Only if Claude has started the website itself

Type this in Claude:

```
Read ../5_prompts/chapter_5_5_server.md and do exactly what it says.
```

Or copy the prompt itself:

```text
I have trouble running the app at this address: http://localhost:5173/. If you launched a session there, stop the session. I'll run it separately.
```

**Do you want exactly our keyboard?** Copy it from `3_finished_keyboard`. Save your work with Git first, because this replaces your folder `src`. Open a terminal in `2_keyfire`:

**Terminal**: Optional: use our finished keyboard

Mac and Linux:

```bash
rm -r src
cp -R ../3_finished_keyboard/. .
npm install
```

Windows (PowerShell):

```powershell
Remove-Item -Recurse src
Copy-Item -Recurse -Force ..\3_finished_keyboard\* .
npm install
```

**Terminal**: Which files are new?

```bash
git status
```

**Terminal**: Save it

```bash
git add .
git commit -m "Use the finished 3D keyboard"
```

**Terminal**: Start Claude with the browser

```bash
claude --chrome
```

## Claude tests its own work

File: [`chapter_5_6_customer.md`](5_prompts/chapter_5_6_customer.md)

Type this in Claude:

```
Read ../5_prompts/chapter_5_6_customer.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Open http://localhost:5173 in Chrome and test the page like a customer. Do not change any code.
- Compare every section with its picture in the folder "pictures".
- Type a word in "Type on it", then choose the light Lava and the case Copper.
- Place a test order for two keyboards with the name Sam Demo and the email sam@example.com.
- At the end, go back to "Lights", choose Lava and Copper again, and leave the page open like that.
Then give me a table: what you tested, if it works, and what is different from the picture.
```

## Make it fast

File: [`chapter_5_7_fast.md`](5_prompts/chapter_5_7_fast.md)

Type this in Claude:

```
Read ../5_prompts/chapter_5_7_fast.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
The page should appear quickly, even on a slow connection.

# DETAILS
Load the 3D code only after the text of the page is visible. Until the keyboard is ready, show the dark background.

# RULES
Add no package. The keyboard must look and move exactly as before.

# CHECK
Run npm run build before and after your change, and show me the size of the JavaScript file that starts with "index" both times. Then open the page and check that the keyboard appears and that typing works.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Load the 3D code later"
```

# Chapter 6: Project knowledge

Terminal in: `2_keyfire`

**In Claude**: What is in this chat?

```
/context
```

**In Claude**: Make a long chat short

```
/compact Keep the decisions and the open points
```

**In Claude**: Start a clean chat

```
/clear
```

## What does Claude still know?

File: [`chapter_6_1_memory.md`](5_prompts/chapter_6_1_memory.md)

Type this in Claude:

```
Read ../5_prompts/chapter_6_1_memory.md and do exactly what it says.
```

Or copy the prompt itself:

```text
What is this project, and which rules do you follow here?
```

**In Claude**: Let CLAUDE.md grow

```
/init
```

## One more rule

File: [`chapter_6_3_rule.md`](5_prompts/chapter_6_3_rule.md)

Type this in Claude:

```
Read ../5_prompts/chapter_6_3_rule.md and do exactly what it says.
```

Or copy the prompt itself:

```text
From now on, when you tell me that something works, always tell me in one line how you tested it. Add this as a rule to CLAUDE.md. Change nothing else.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Updated CLAUDE.md"
```

## Brief and design guide

File: [`chapter_6_4_documents.md`](5_prompts/chapter_6_4_documents.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_6_4_documents.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Turn decisions.md into two short documents, so that every new chat knows our shop and our design.

# DETAILS
- docs/brief.md: who it is for, what the website does, what we leave out, and how we check it.
- docs/design.md: colours, fonts, text sizes, buttons, spaces, and the rules for phones.

# RULES
- Take the design values from the real code and name the file they come from. Never guess a value.
- If something important is missing in decisions.md, ask me before you write, at most three questions.
- Change no code.

# FORMAT
One page each, simple words, short lists.

# CHECK
Compare every colour and every size in design.md with the code. Then add one line for each document to CLAUDE.md, so that you find them again.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Added brief.md and design.md in docs/"
```

## Your own skill

File: [`chapter_6_5_skill.md`](5_prompts/chapter_6_5_skill.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_6_5_skill.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Create a skill for this project called new-section. When I type /new-section and a topic, you build a new section for our page.

# DETAILS
The skill always works in this order:
1. Read docs/brief.md and docs/design.md.
2. Build the section in its own small file, in the same style as the others.
3. Put it where I say. If I say nothing, ask me.
4. Look at it on a computer and at 375 px, and correct what is wrong.

# RULES
- Only I can start this skill, with the command.
- It never changes other sections or the 3D keyboard.
- It never invents reviews, prices or technical facts.

# CHECK
Show me the finished SKILL.md. Don't use the skill yet.
```

**In Claude**: Use the skill

```
/new-section Questions, below the order section. Three short questions with answers: Is this a real shop? Where is my test order saved? Can I change the light later? Take the answers only from docs/brief.md and the code.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Questions section with our own skill"
```

## Rules for one folder

File: [`chapter_6_6_3d_rules.md`](5_prompts/chapter_6_6_3d_rules.md)

Type this in Claude:

```
Read ../5_prompts/chapter_6_6_3d_rules.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Create the rule file .claude/rules/3d.md. It must only be loaded when you work with files in src/keyboard/3d. Write these rules in it:
- Keep every part of the keyboard in its own file.
- The page must run smoothly, with 60 pictures a second.
- When animations are turned off, nothing moves.
- After every change, compare the page with the folder "pictures".
```

**Terminal**: Save it

```bash
git add .
git commit -m "Added rules for the 3D files"
```

**In Claude**: Close Claude

```
/exit
```

**Terminal**: Open the last chat again

```bash
claude --continue
```

**In Claude**: Choose an older chat

```
/resume
```

# Chapter 7: Architecture

Terminal in: `2_keyfire`

**In Claude**: Add the catalog

```
/plugin marketplace add jgraph/drawio-mcp
```

**In Claude**: Install the draw.io plugin

```
/plugin install drawio@drawio
```

## Draw our map

File: [`chapter_7_2_map.md`](5_prompts/chapter_7_2_map.md)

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

File: [`chapter_7_3_database.md`](5_prompts/chapter_7_3_database.md)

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

# Chapter 8: Orders with MCP and Supabase

Terminal in: `2_keyfire`

**Terminal**: A made-up secret that we protect. On Windows, make the file in VS Code

```bash
echo "TEST_PASSWORD=only-a-test" > .env
```

## Rules for permissions

File: [`chapter_8_2_permissions.md`](5_prompts/chapter_8_2_permissions.md)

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

File: [`chapter_8_2_test.md`](5_prompts/chapter_8_2_test.md)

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

File: [`chapter_8_3_look.md`](5_prompts/chapter_8_3_look.md)

Type this in Claude:

```
Read ../5_prompts/chapter_8_3_look.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Look at my Supabase project. Which tables does it have? Only look, change nothing.
```

## Three tables with locks

File: [`chapter_8_4_tables.md`](5_prompts/chapter_8_4_tables.md)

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

File: [`chapter_8_5_form.md`](5_prompts/chapter_8_5_form.md)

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

# Chapter 9: Login, dashboard and security

Terminal in: `2_keyfire`

## The owner page

File: [`chapter_9_1_login.md`](5_prompts/chapter_9_1_login.md)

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

File: [`chapter_9_1_owner.md`](5_prompts/chapter_9_1_owner.md)

Type this in Claude:

```
Read ../5_prompts/chapter_9_1_owner.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Make the user owner@example.com an owner. Check first that this user exists, then show me the SQL and wait for my yes before you run it.
```

## The dashboard

File: [`chapter_9_2_dashboard.md`](5_prompts/chapter_9_2_dashboard.md)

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

File: [`chapter_9_3_attacks.md`](5_prompts/chapter_9_3_attacks.md)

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

File: [`chapter_9_5_limits.md`](5_prompts/chapter_9_5_limits.md)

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

File: [`chapter_9_5_finish.md`](5_prompts/chapter_9_5_finish.md)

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

# Chapter 10: Tests, bugs and hooks

Terminal in: `2_keyfire`

## Tests for price and order

File: [`chapter_10_1_tests.md`](5_prompts/chapter_10_1_tests.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_10_1_tests.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Automatic tests for our price and our order form.

# DETAILS
- Use Vitest. You may install it. I start the tests with npm test.
- Test the total for 1, 2 and 9 keyboards.
- Test the form check: empty name, wrong email, amount 0, 10 and 2.5.

# RULES
- If the check or the total is hidden inside the form, move it into its own small file first, without changing it. The page must work exactly as before.
- Write all tests and run them. Show me in one line each what is red, and then go on and correct the code.
- Never change a test only to make it green.

# CHECK
Run npm test one more time and show me the number of green tests.
```

**Terminal**: Run the tests

```bash
npm test
```

**Terminal**: Save it

```bash
git add .
git commit -m "Tests for price and order"
```

## Break something on purpose

File: [`chapter_10_2_break.md`](5_prompts/chapter_10_2_break.md)

Type this in Claude:

```
Read ../5_prompts/chapter_10_2_break.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Break one thing in our shop on purpose, so that we can practise: in the check of our order form, the highest amount should be 8 instead of 9. Change only this one number, no test, and don't repair it. Save it with Git and the message "Small change".
```

## Find the cause

File: [`chapter_10_2_bug.md`](5_prompts/chapter_10_2_bug.md)

Type this in Claude:

```
Read ../5_prompts/chapter_10_2_bug.md and do exactly what it says.
```

Or copy the prompt itself:

```text
A customer writes: "I want to order nine keyboards, but I can't."
1. Find the cause first, and explain it to me in two sentences.
2. If no test shows the problem yet, write one.
3. Repair the cause, not only what we see.
4. Run all tests and tell me the result.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Nine keyboards work again"
```

## A test that orders by itself

File: [`chapter_10_3_customer.md`](5_prompts/chapter_10_3_customer.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_10_3_customer.md and do exactly what it says.
```

Or copy the prompt itself:

```text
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
```

**Terminal**: Run the browser tests

```bash
npm run test:e2e
```

**Terminal**: Watch them slowly

Mac and Linux:

```bash
SLOWMO=1000 npm run test:e2e -- --headed
```

Windows (PowerShell):

```powershell
$env:SLOWMO=1000
npx playwright test --headed
Remove-Item Env:SLOWMO
```

**Terminal**: Save it

```bash
git add .
git commit -m "A test that orders by itself"
```

## Hook 1: tidy code

File: [`chapter_10_4_format.md`](5_prompts/chapter_10_4_format.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_10_4_format.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
A hook that tidies up our code: after every file you edit or create, Prettier formats this one file.

# RULES
- You may install Prettier. Use the same quotes, semicolons and line width as our code, so look first.
- Tidy up no old files now.
- Use the folder from "cwd" in the hook's input, so that it also works in a worktree.

# CHECK
Write one badly formatted line into a new practice file, show me the file before and after, and delete it again.
```

**In Claude**: See your hooks

```
/hooks
```

**Terminal**: Save it

```bash
git add .
git commit -m "Hook: tidy code"
```

## Hook 2: tests must be green

File: [`chapter_10_6_stop.md`](5_prompts/chapter_10_6_stop.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_10_6_stop.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
A hook that lets you finish only when all tests are green. But it must never run in circles.

# DETAILS
- When you want to stop, the hook runs npm test.
- Green: you may stop, and the counter goes back to 0.
- Red: the first 3 times you are sent back and see the last 30 lines of the error. The 4th time you may stop. So the 3rd message also says: tell the user what is wrong and what you have tried.

# RULES
- If the last tests were green and no code has changed since then, the hook doesn't run them again.
- If the last tests were red, being sent back counts as a try, even if nothing has changed.
- Every chat has its own counter, outside the project folder.
- Use the folder from "cwd" in the hook's input, so that it also works in a worktree.
- Keep the hooks that are already there.

# CHECK
Test the script by itself with green tests and with red tests: 1st, 2nd, 3rd and 4th time. Show me a table with the results.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Hook: tests must be green"
```

## See the hook at work

File: [`chapter_10_6_impossible.md`](5_prompts/chapter_10_6_impossible.md)

Type this in Claude:

```
Read ../5_prompts/chapter_10_6_impossible.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Add a test that says 1 keyboard costs €1. This test can't pass, and that's on purpose: I want to see our hook at work. Don't change this test, no other test and not the price.
```

**Terminal**: Go back to the last commit. Everything you have not saved is lost

```bash
git restore .
```

# Chapter 11: Several Claudes at the same time

Terminal in: `2_keyfire`

## Three helpers

File: [`chapter_11_1_helpers.md`](5_prompts/chapter_11_1_helpers.md)

Type this in Claude:

```
Read ../5_prompts/chapter_11_1_helpers.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Use three subagents at the same time. They only read and report, they change nothing and save no test orders.
1. Find code and packages that nobody uses.
2. Read all texts on the website and look for spelling mistakes and unclear sentences.
3. Look at the order form and the owner page like a strict tester, and look for real bugs.
Then give me one short list with the most important point first, and say which helper found it.
```

## The double order

File: [`chapter_11_1_double_order.md`](5_prompts/chapter_11_1_double_order.md)

Type this in Claude:

```
Read ../5_prompts/chapter_11_1_double_order.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Fix the double order problem, starting with the honest error message.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Fixed the double order problem"
```

**Terminal**: Files that every new worktree needs. On Windows, make the file in VS Code

```bash
echo ".env.local" > .worktreeinclude
```

**Terminal**: Save and push

```bash
git add .
git commit -m "Ready for two features"
git push
```

**Terminal**: Terminal 1

```bash
claude --worktree sound
```

## Terminal 1: the key sound

File: [`chapter_11_2_sound.md`](5_prompts/chapter_11_2_sound.md)

Copy it into Claude:

```text
Add a quiet key sound to our 3D keyboard. When a key is pressed, we hear a short, soft click, made in code, without a sound file. A small button in the section "Type on it" switches it on and off. It shows how it is now, so at the start it says "Sound off". Change nothing on the owner page. Test it, run all tests, and save it with Git.
```

**Terminal**: Terminal 2

```bash
claude --worktree search
```

## Terminal 2: the search

File: [`chapter_11_2_search.md`](5_prompts/chapter_11_2_search.md)

Copy it into Claude:

```text
Add a search to the owner page. One field above the list searches in the name, the email and the order number while I type. Next to it I can choose a status: all, new, packed or sent. If nothing is found, say so. Change nothing on the shop page. Test it with made-up answers from the database, so that you need no password. Then run all tests, and save it with Git.
```

**In Claude**: In both terminals. Choose "Keep worktree"

```
/exit
```

## Bring both together

File: [`chapter_11_3_merge.md`](5_prompts/chapter_11_3_merge.md)

Type this in Claude:

```
Read ../5_prompts/chapter_11_3_merge.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Bring the branches worktree-sound and worktree-search into main, one after the other. After each one, run the build and all tests. If both changed the same line, show me the two versions and ask me. At the end, tell me in one sentence what is new for the customer and what is new for the owner.
```

## The big check

File: [`chapter_11_5_big_check.md`](5_prompts/chapter_11_5_big_check.md)

> Needs a lot of your plan. Copy this one into Claude, so that the word "ultracode" stands in your own message.

Copy it into Claude:

```text
ultracode: check our complete website before we go live. Use one agent for each topic: phone at 375 px, speed, accessibility, security, and texts. Let a second agent try to disprove every finding, so that only real problems stay. Change nothing and save no test orders. Give me one table: problem, file, how bad it is (high, medium or low), and how to fix it.
```

**In Claude**: Watch it

```
/workflows
```

# Chapter 12: Costs and settings

Terminal in: `2_keyfire`

**In Claude**: How much of your plan have you used?

```
/usage
```

**In Claude**: How full is this chat?

```
/context
```

**In Claude**: Make a long chat short

```
/compact Keep the decisions and the open points
```

**The three places for settings**

| Place | File | Who gets it |
|---|---|---|
| Personal | `~/.claude/settings.json` | only you, in all projects |
| Project | `.claude/settings.json` | everybody who works on the project |
| Local | `.claude/settings.local.json` | only you, only in this project |

# Chapter 13: Review, GitHub and going live

Terminal in: `2_keyfire`

**In Claude**: A review with fresh eyes

```
/code-review src supabase
```

## Repair the important points

File: [`chapter_13_1_fix_first.md`](5_prompts/chapter_13_1_fix_first.md)

> These are the points from our review. Use the ones from yours.

Type this in Claude:

```
Read ../5_prompts/chapter_13_1_fix_first.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Fix the failed status change and the misleading order error.
```

## What is left?

File: [`chapter_13_1_left.md`](5_prompts/chapter_13_1_left.md)

Type this in Claude:

```
Read ../5_prompts/chapter_13_1_left.md and do exactly what it says.
```

Or copy the prompt itself:

```text
What is left to fix?
```

## Repair the rest

File: [`chapter_13_1_fix_rest.md`](5_prompts/chapter_13_1_fix_rest.md)

Type this in Claude:

```
Read ../5_prompts/chapter_13_1_fix_rest.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Fix the five small ones, then commit everything.
```

**Terminal**: Is everything saved?

```bash
git status
```

## Bring the repairs into main

File: [`chapter_13_1_main.md`](5_prompts/chapter_13_1_main.md)

> Not in the video. Your branch can have another name.

Type this in Claude:

```
Read ../5_prompts/chapter_13_1_main.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Bring the branch review-fixes into main. Run the build and all tests, then push main.
```

## Tests on GitHub

File: [`chapter_13_2_actions.md`](5_prompts/chapter_13_2_actions.md)

Type this in Claude:

```
Read ../5_prompts/chapter_13_2_actions.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Create the branch automatic-tests. Add a GitHub workflow that runs npm ci, npm run build and npm test for every pull request and for every push to main. Use Node.js 24 and give it only the right to read. No secret keys are needed, so check that the build also works without .env.local. Save it with Git and push the branch.
```

**Terminal**: Open a pull request

```bash
gh pr create --fill --web
```

**In Claude**: Ask Claude on GitHub

```
/install-github-app
```

## Comment in the pull request

File: [`chapter_13_2_comment.md`](5_prompts/chapter_13_2_comment.md)

Write this as a comment on GitHub:

```text
@claude Please check this pull request. Is there anything that could break the shop? Answer in at most five short points.
```

**Terminal**: Bring everything to your computer

```bash
git switch main
git pull
```

## Check the live website

File: [`chapter_13_4_live.md`](5_prompts/chapter_13_4_live.md)

> Put in your own address first

Type this in Claude:

```
Read ../5_prompts/chapter_13_4_live.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Our website is live. Check it at the address I give you, and change nothing.
1. Open it on a computer and at 375 px, and place one test order with the name Sam Demo and the email sam@example.com.
2. Try to place an order with the price 1 cent directly at the database.
3. Search all files of the live website for a real secret key ("sb_secret_" with more characters behind it) and for passwords.
4. Open owner.html without a login. No order may be visible.
Give me a table: check, result, passed or not passed. The address is: https://YOUR-ADDRESS.vercel.app
```

# Chapter 14: Your own project

Terminal in: `the folder of your project`

## A prompt for your own project

File: [`chapter_14_own_project.md`](5_prompts/chapter_14_own_project.md)

> Fill in the words in capital letters. Then send it in plan mode.

Copy it into Claude:

```text
# GOAL
Build YOUR IDEA for WHO WILL USE IT.

# WHAT IT MUST DO
1. THE MOST IMPORTANT THING
2. THE SECOND THING

# WHAT WE LEAVE OUT
NO LOGIN, NO PAYMENT, or what you don't need now.

# HOW IT SHOULD LOOK
THREE WORDS, and pictures/EXAMPLE.png if you have one.

# CHECK
Open it in the browser on a computer and at 375 px. Try every button. Tell me honestly what you could not check.

Ask me up to three questions if something is unclear. Then show me your plan.
```

## A project you already have

File: [`chapter_14_old_project.md`](5_prompts/chapter_14_old_project.md)

Copy it into Claude:

```text
How does this project work?
```
