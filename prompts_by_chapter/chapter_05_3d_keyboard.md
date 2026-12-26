# Chapter 5: The 3D keyboard

Open the terminal in `2_keyfire`.

## Prompt 2: the shape

File: [`prompt_2_shape.md`](../5_prompts/prompt_2_shape.md)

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

File: [`prompt_3_light.md`](../5_prompts/prompt_3_light.md)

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

File: [`prompt_4_movement.md`](../5_prompts/prompt_4_movement.md)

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

File: [`chapter_5_5_server.md`](../5_prompts/chapter_5_5_server.md)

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

File: [`chapter_5_6_customer.md`](../5_prompts/chapter_5_6_customer.md)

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

File: [`chapter_5_7_fast.md`](../5_prompts/chapter_5_7_fast.md)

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
