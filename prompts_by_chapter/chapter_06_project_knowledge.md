# Chapter 6: Project knowledge

Open the terminal in `2_keyfire`.

**In Claude**: What is in this chat?

```
/context
```

**In Claude**: Make a long chat short

```
/compact Keep the decisions and the open points
```

**In Claude**: Start a clean chat

```
/clear
```

## What does Claude still know?

File: [`chapter_6_1_memory.md`](../5_prompts/chapter_6_1_memory.md)

Type this in Claude:

```
Read ../5_prompts/chapter_6_1_memory.md and do exactly what it says.
```

Or copy the prompt itself:

```text
What is this project, and which rules do you follow here?
```

**In Claude**: Let CLAUDE.md grow

```
/init
```

## One more rule

File: [`chapter_6_3_rule.md`](../5_prompts/chapter_6_3_rule.md)

Type this in Claude:

```
Read ../5_prompts/chapter_6_3_rule.md and do exactly what it says.
```

Or copy the prompt itself:

```text
From now on, when you tell me that something works, always tell me in one line how you tested it. Add this as a rule to CLAUDE.md. Change nothing else.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Updated CLAUDE.md"
```

## Brief and design guide

File: [`chapter_6_4_documents.md`](../5_prompts/chapter_6_4_documents.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_6_4_documents.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Turn decisions.md into two short documents, so that every new chat knows our shop and our design.

# DETAILS
- docs/brief.md: who it is for, what the website does, what we leave out, and how we check it.
- docs/design.md: colours, fonts, text sizes, buttons, spaces, and the rules for phones.

# RULES
- Take the design values from the real code and name the file they come from. Never guess a value.
- If something important is missing in decisions.md, ask me before you write, at most three questions.
- Change no code.

# FORMAT
One page each, simple words, short lists.

# CHECK
Compare every colour and every size in design.md with the code. Then add one line for each document to CLAUDE.md, so that you find them again.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Added brief.md and design.md in docs/"
```

## Your own skill

File: [`chapter_6_5_skill.md`](../5_prompts/chapter_6_5_skill.md)

Type this in Claude, as in the video:

```
Read ../5_prompts/chapter_6_5_skill.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Create a skill for this project called new-section. When I type /new-section and a topic, you build a new section for our page.

# DETAILS
The skill always works in this order:
1. Read docs/brief.md and docs/design.md.
2. Build the section in its own small file, in the same style as the others.
3. Put it where I say. If I say nothing, ask me.
4. Look at it on a computer and at 375 px, and correct what is wrong.

# RULES
- Only I can start this skill, with the command.
- It never changes other sections or the 3D keyboard.
- It never invents reviews, prices or technical facts.

# CHECK
Show me the finished SKILL.md. Don't use the skill yet.
```

**In Claude**: Use the skill

```
/new-section Questions, below the order section. Three short questions with answers: Is this a real shop? Where is my test order saved? Can I change the light later? Take the answers only from docs/brief.md and the code.
```

**Terminal**: Save it

```bash
git add .
git commit -m "Questions section with our own skill"
```

## Rules for one folder

File: [`chapter_6_6_3d_rules.md`](../5_prompts/chapter_6_6_3d_rules.md)

Type this in Claude:

```
Read ../5_prompts/chapter_6_6_3d_rules.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Create the rule file .claude/rules/3d.md. It must only be loaded when you work with files in src/keyboard/3d. Write these rules in it:
- Keep every part of the keyboard in its own file.
- The page must run smoothly, with 60 pictures a second.
- When animations are turned off, nothing moves.
- After every change, compare the page with the folder "pictures".
```

**Terminal**: Save it

```bash
git add .
git commit -m "Added rules for the 3D files"
```

**In Claude**: Close Claude

```
/exit
```

**Terminal**: Open the last chat again

```bash
claude --continue
```

**In Claude**: Choose an older chat

```
/resume
```
