# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Keyfire
- Online shop for one 3D gaming keyboard.
- React with Vite and Tailwind CSS. Ask me before you add a package.
- Start: npm run dev. Check: npm run build.
- Keep every section in its own small file.
- Never invent reviews, prices or technical facts.
- What the shop is and how we check it: `docs/brief.md`.
- Colours, fonts, sizes, buttons, spaces and phone rules: `docs/design.md`.
- After every change, look at the page on a computer and at 375 px.
- When you tell me that something works, always say in one line how you tested it.

There is no linter. `npm test` runs the Vitest tests (`*.test.js` in `src/`) for the total, the order form check and the owner's search. `npm run preview` serves the built site.

## Scope and design

`decisions.md` sets the scope: show the keyboard in 3D, let people type on it, choose light and case, take an order. No payment, accounts or second product. Orders are test orders saved in Supabase through the database function `place_order` (`src/orders.js`, settings in `.env.local`, see `.env.example`), and the page says so. Price, light colours and case colours live in `src/product.js`.

The five images in `pictures/` are the design reference, one per section.

## Architecture

One page of five sections (`start`, `type`, `inside`, `lights`, `order`) scrolls over a single fixed 3D keyboard (`keyboard/Backdrop.jsx`). `App.jsx` holds the shared state (light, case, typed title).

**React and three.js are kept apart.** Everything in `src/keyboard/3d/` is plain three.js. `keyboard/load3d.js` imports it dynamically after the first paint, so page code must not import from `3d/` statically. `Keyboard.jsx` talks to it only through the object returned by `createKeyboardScene` in `scene.js`; `useHands.js` turns keyboard, mouse and touch input into calls on that object. The page must keep working when the 3D scene cannot load.

**A second page for the owner.** `owner.html` loads `src/owner/` (login, no 3D, no sign-up). Both pages are listed in `vite.config.js` and share `src/supabase.js` and `src/Field.jsx`. Who is an owner is decided by the table `owners` and its row level security.

**Scroll drives the scene.** `journey.js` measures the section positions and maps a scroll position to "between which two poses, how far open, are the layer names visible". It keeps no memory. `poses.js` has the camera pose per section: from 1024 px wide, values measured from the pictures (1440 × 860); below that, a separate phone table that fits the keyboard into the free space. `scene.js` renders on demand through `requestDraw()`, so anything that changes the picture has to call it. With reduced motion it draws still frames.

**Links across files by name or number.** Check the other side when you change one of these:
- Section ids are used in `journey.js`, `Menu.jsx`, `useActiveSection.js` and `typing.js`.
- `keyboard/layerList.js` feeds both the HTML labels and the 3D lift. Its `group` must equal the `name` of a three.js group.
- Keycap objects are named `key <LABEL>`, with labels from `3d/layout.js`. `keyNames.js`, `keyPress.js`, `useHands.js` and `typing.js` depend on this.
- The height of the "Type something" block is repeated in `wordsEnd` (`poses.js`) and in the classes of `TypeOnIt.jsx` and `index.css`.
- The `inside` section's height and negative `scroll-mt` (`Inside.jsx`) match the open and close timing in `journey.js`.

Units in the 3D code: one normal key is 1 wide and 1 deep (see the top of `3d/layout.js`).
