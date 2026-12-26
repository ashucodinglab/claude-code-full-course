# Chapter 3: Plan the website

Open the terminal in `2_keyfire`.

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

File: [`prompt_1_website.md`](../5_prompts/prompt_1_website.md)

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

File: [`chapter_3_2_correction.md`](../5_prompts/chapter_3_2_correction.md)

Type this in Claude:

```
Read ../5_prompts/chapter_3_2_correction.md and do exactly what it says.
```

Or copy the prompt itself:

```text
One correction: after a test order, show a short summary with the light, the case, the amount and the total. Add this to the plan and to your check.
```
