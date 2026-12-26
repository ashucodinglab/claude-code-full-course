# Chapter 11: Several Claudes at the same time

Open the terminal in `2_keyfire`.

## Three helpers

File: [`chapter_11_1_helpers.md`](../5_prompts/chapter_11_1_helpers.md)

Type this in Claude:

```
Read ../5_prompts/chapter_11_1_helpers.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Use three subagents at the same time. They only read and report, they change nothing and save no test orders.
1. Find code and packages that nobody uses.
2. Read all texts on the website and look for spelling mistakes and unclear sentences.
3. Look at the order form and the owner page like a strict tester, and look for real bugs.
Then give me one short list with the most important point first, and say which helper found it.
```

## The double order

File: [`chapter_11_1_double_order.md`](../5_prompts/chapter_11_1_double_order.md)

Type this in Claude:

```
Read ../5_prompts/chapter_11_1_double_order.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Fix the double order problem, starting with the honest error message.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Fixed the double order problem"
```

**Terminal**: Files that every new worktree needs. On Windows, make the file in VS Code

```bash
echo ".env.local" > .worktreeinclude
```

**Terminal**: Save and push

```bash
git add .
git commit -m "Ready for two features"
git push
```

**Terminal**: Terminal 1

```bash
claude --worktree sound
```

## Terminal 1: the key sound

File: [`chapter_11_2_sound.md`](../5_prompts/chapter_11_2_sound.md)

Copy it into Claude:

```text
Add a quiet key sound to our 3D keyboard. When a key is pressed, we hear a short, soft click, made in code, without a sound file. A small button in the section "Type on it" switches it on and off. It shows how it is now, so at the start it says "Sound off". Change nothing on the owner page. Test it, run all tests, and save it with Git.
```

**Terminal**: Terminal 2

```bash
claude --worktree search
```

## Terminal 2: the search

File: [`chapter_11_2_search.md`](../5_prompts/chapter_11_2_search.md)

Copy it into Claude:

```text
Add a search to the owner page. One field above the list searches in the name, the email and the order number while I type. Next to it I can choose a status: all, new, packed or sent. If nothing is found, say so. Change nothing on the shop page. Test it with made-up answers from the database, so that you need no password. Then run all tests, and save it with Git.
```

**In Claude**: In both terminals. Choose "Keep worktree"

```
/exit
```

## Bring both together

File: [`chapter_11_3_merge.md`](../5_prompts/chapter_11_3_merge.md)

Type this in Claude:

```
Read ../5_prompts/chapter_11_3_merge.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Bring the branches worktree-sound and worktree-search into main, one after the other. After each one, run the build and all tests. If both changed the same line, show me the two versions and ask me. At the end, tell me in one sentence what is new for the customer and what is new for the owner.
```

## The big check

File: [`chapter_11_5_big_check.md`](../5_prompts/chapter_11_5_big_check.md)

> Needs a lot of your plan. Copy this one into Claude, so that the word "ultracode" stands in your own message.

Copy it into Claude:

```text
ultracode: check our complete website before we go live. Use one agent for each topic: phone at 375 px, speed, accessibility, security, and texts. Let a second agent try to disprove every finding, so that only real problems stay. Change nothing and save no test orders. Give me one table: problem, file, how bad it is (high, medium or low), and how to fix it.
```

**In Claude**: Watch it

```
/workflows
```
