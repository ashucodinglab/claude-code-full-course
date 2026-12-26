---
name: new-section
description: Build a new section for the Keyfire page on a given topic.
argument-hint: <topic> [where to put it]
disable-model-invocation: true
---

# New section

Request: $ARGUMENTS

The request holds the topic and maybe the place. If there is no topic, ask for it.

## Rules

- Never change the other sections (the existing files in `src/sections/`, the menu included).
- Never change the 3D keyboard: nothing in `src/keyboard/`.
- Never invent reviews, prices or technical facts. Use only what the user gave you or what is in `docs/`, `decisions.md` and `src/product.js`. If the topic needs a fact you do not have, ask for it. Do not fill the gap with a placeholder that looks real.
- Ask before adding a package.
- If the section cannot work without breaking a rule, stop and say why.

## Steps, always in this order

### 1. Read

Read `docs/brief.md` and `docs/design.md`. Then read `src/App.jsx` and one or two files in `src/sections/` to match their style.

If the topic is something the brief leaves out (payment, accounts, a second product), say so and ask before going on.

### 2. Build

Make one small file, `src/sections/<Name>.jsx`, with a `<section id="...">`, an id nobody else uses, and a `title` heading. Take colours, fonts, sizes, buttons, spaces and phone rules from `docs/design.md`.

### 3. Place

Put it where the request says. If it says nothing, ask: list the current order from `src/App.jsx` and let the user pick. Do not guess.

The only existing file you edit is `src/App.jsx` (import the section and render it in `<main>`). No menu link, because that changes another section. Say that it has none.

### 4. Look and correct

Run `npm run build`, then `npm run dev`. Look at the page on a computer (1440 × 860) and at 375 px wide, and correct what is wrong.

Check at both widths:
- The text is readable over the 3D keyboard, and nothing is cut off or scrolls sideways.
- The sections before and after still look and behave as before. The camera follows the scroll (`src/keyboard/3d/journey.js`), so a new section changes how far apart the camera positions are. Scroll the whole page, including the opening of the keyboard in Inside.
- The menu links still jump to the right places.

Fix problems inside the new file only. A solid `bg-ash` block, as in `Order.jsx` on phones, can keep text clear of the keyboard. If a problem can only be fixed in another section or in the keyboard, do not fix it: tell the user.

If you cannot look at the page in a browser, say so. Do not report it as checked.

## Report

Say what was built and where it is, anything left open, and one line on how you tested it.
