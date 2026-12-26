# Chapter 13: Review, GitHub and going live

Open the terminal in `2_keyfire`.

**In Claude**: A review with fresh eyes

```
/code-review src supabase
```

## Repair the important points

File: [`chapter_13_1_fix_first.md`](../5_prompts/chapter_13_1_fix_first.md)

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

File: [`chapter_13_1_left.md`](../5_prompts/chapter_13_1_left.md)

Type this in Claude:

```
Read ../5_prompts/chapter_13_1_left.md and do exactly what it says.
```

Or copy the prompt itself:

```text
What is left to fix?
```

## Repair the rest

File: [`chapter_13_1_fix_rest.md`](../5_prompts/chapter_13_1_fix_rest.md)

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

File: [`chapter_13_1_main.md`](../5_prompts/chapter_13_1_main.md)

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

File: [`chapter_13_2_actions.md`](../5_prompts/chapter_13_2_actions.md)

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

File: [`chapter_13_2_comment.md`](../5_prompts/chapter_13_2_comment.md)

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

File: [`chapter_13_4_live.md`](../5_prompts/chapter_13_4_live.md)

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
