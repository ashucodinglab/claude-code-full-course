# Chapter 10: Tests, bugs and hooks

Open the terminal in `2_keyfire`.

## Tests for price and order

File: [`chapter_10_1_tests.md`](../5_prompts/chapter_10_1_tests.md)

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

File: [`chapter_10_2_break.md`](../5_prompts/chapter_10_2_break.md)

Type this in Claude:

```
Read ../5_prompts/chapter_10_2_break.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Break one thing in our shop on purpose, so that we can practise: in the check of our order form, the highest amount should be 8 instead of 9. Change only this one number, no test, and don't repair it. Save it with Git and the message "Small change".
```

## Find the cause

File: [`chapter_10_2_bug.md`](../5_prompts/chapter_10_2_bug.md)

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

File: [`chapter_10_3_customer.md`](../5_prompts/chapter_10_3_customer.md)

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

File: [`chapter_10_4_format.md`](../5_prompts/chapter_10_4_format.md)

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

File: [`chapter_10_6_stop.md`](../5_prompts/chapter_10_6_stop.md)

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

File: [`chapter_10_6_impossible.md`](../5_prompts/chapter_10_6_impossible.md)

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
