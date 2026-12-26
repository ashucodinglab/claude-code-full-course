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
