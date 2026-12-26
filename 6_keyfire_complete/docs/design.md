# Keyfire: design

Dark, with strong light. The reference is `pictures/`. All paths below are in `src/`.

## Colours
- Background `#05060a`, name `ash` (`index.css`)
- Text: white (`index.css`). Softer text: white 80% and 75%; unchosen option 60% (`sections/`)
- Lines: white 20% (divider), 40% (field), 50% (amount buttons), 65% (layer line)
- Field fill: black 40% (`sections/OrderForm.jsx`)
- Errors: border `#FF7A59`, text `#FF9A80` (`sections/OrderForm.jsx`)
- Lights (`product.js`): Ember `#1F9DFF`→`#FF4D0D` · Aurora `#2F6BFF`→`#FF2F9E` · Reactor `#00D5C0`→`#B6FF1F` · Lava `#FF1A2E`→`#FFAE1A`
- Cases (`product.js`): Gunmetal `#4A4E57` · Bone `#A39C8E` · Copper `#A55A36`
- 3D material colours are not listed here (`keyboard/3d/`)

## Fonts (`index.css`, loaded in `main.jsx`)
- Titles: Big Shoulders Variable, weight 800
- All other text: Instrument Sans Variable

## Text sizes (px: computer / below 1024)
- Name KEYFIRE: min(24vw, 30vh, 249px) / min(27vw, 30vh) (`index.css`)
- Section title: clamp(50px, min(6.2vw, 10.4vh), 116px), capitals (`index.css`)
- Typed title: up to 116, smaller for long words or low windows (`index.css`)
- Price: 40 on Start, 50 for the order total
- Intro line: 24 / 20 (`sections/Start.jsx`)
- 20: − and + · 18: options, hints, big buttons, amount · 16: fields · 15: menu, demo note · 14: errors
- Layer names: 16 / 13 (`sections/LayerNames.jsx`)
- Menu logo: 26 (`sections/Menu.jsx`)

## Buttons and fields
- Main button `.btn` (`index.css`): 46 high, 22 side padding, white, black bold text, 6 corners; hover white 85%
- Sound button (`sections/SoundButton.jsx`): 40 high, 16 side padding, outline white 50%, 15 px text, 6 corners; hover white 10%
- Amount buttons: 46 × 46, outline, 6 corners; hover white 10%, off 35% opacity
- Fields: 50 high, 16 side padding, 6 corners (`sections/OrderForm.jsx`)
- Light and case swatches: 40 × 40, 6 corners (`sections/Lights.jsx`)
- Keyboard focus: 2 white outline, 4 away (`index.css`)

## Spaces
- Side padding: 40 / 20 (all sections and menu)
- Space above the title: Start 92 / 124 · Type 78 / 124 · Inside 96 / 124 · Lights 162 / 124 · Order 134 / 260
- Form: 18 above each field, 24 above amount and order button

## Phone rules
- Owner page: below 1024 every order is a card (`owner/OrderRow.jsx`); the three numbers stack below 640
- Layout changes at 1024 (`lg`, and `keyboard/3d/poses.js`)
- Below 640 wide: menu links move to a second line (`sections/Menu.jsx`)
- Below 1024 wide and 640 high: Type starts at 84 (`sections/TypeOnIt.jsx`)
- Below 1024: own camera poses; the order block gets a solid background
- Touch: tap keys, swipe sideways to turn, up and down scrolls
- Reduced motion: no smooth scroll, no blinking cursor, still 3D frames (`index.css`, `keyboard/3d/scene.js`)
