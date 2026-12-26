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
