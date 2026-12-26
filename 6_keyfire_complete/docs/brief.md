# Keyfire: brief

Source: `decisions.md`, plus `CLAUDE.md` and `src/` for details.

## Who it is for
- Gamers who want one very good keyboard.

## What the website does
- Shows the keyboard in 3D.
- Lets people type on it.
- Lets people choose the light and the case.
- Takes an order.

One page, five parts: Start, Type on it, Inside, Lights, Order.

## The product
- One 3D gaming keyboard. Price, lights and cases are in `src/product.js`.
- Orders are test orders. They are saved in Supabase (`src/orders.js`), and the page says so.

## What we leave out
- Payment
- Customer accounts
- A second product

## Rules
- Never invent reviews, prices or technical facts.
- Ask before adding a package.

## How we check it
- Compare with the five images in `pictures/`.
- Click everything.
- Test on a phone, and look at 375 px after every change.
- Look at it on a computer too.
- Run `npm run build`.
