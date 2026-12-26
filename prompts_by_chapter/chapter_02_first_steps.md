# Chapter 2: First steps with Claude Code

Open the terminal in `1_practice`.

**Terminal**: Is Node.js there? If not: nodejs.org/en/download, LTS version

```bash
node -v
```

**Terminal**: Install Claude Code

Mac and Linux:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Windows (PowerShell):

```powershell
irm https://claude.ai/install.ps1 | iex
```

**Terminal**: Check it

```bash
claude --version
```

**Terminal**: Mac, only if it says "command not found: claude"

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

**Terminal**: Start Claude Code

```bash
claude
```

## The first question

File: [`chapter_2_1_question.md`](../5_prompts/chapter_2_1_question.md)

Type this in Claude:

```
Read ../5_prompts/chapter_2_1_question.md and do exactly what it says.
```

Or copy the prompt itself:

```text
What can you do for me in this folder? Answer in three short points.
```

## The first file

File: [`chapter_2_1_hello.md`](../5_prompts/chapter_2_1_hello.md)

Type this in Claude:

```
Read ../5_prompts/chapter_2_1_hello.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Create a file called hello.txt with one sentence: Hello from Claude Code.
```

## The focus timer

File: [`chapter_2_2_practice.md`](../5_prompts/chapter_2_2_practice.md)

Type this in Claude:

```
Read ../5_prompts/chapter_2_2_practice.md and do exactly what it says.
```

Or copy the prompt itself:

```text
# GOAL
Build a small focus timer that I can open in my browser.

# DETAILS
- The title "Focus", and below it the time in very large numbers: 25:00.
- Three buttons: Start, Pause and Reset.
- A small line below the buttons: "Finished today: 0". It goes up by one when the time is over.

# RULES
- Put everything in one file called timer.html. Load nothing from the internet.
- The time must stay right, even when I open another tab.

# FORMAT
Dark background, white text, one orange Start button. Everything stands in the middle and is easy to read on a phone.

# CHECK
Before you say it is ready, test all three buttons, and let the time run out once with a shorter time. Set it back to 25:00 afterwards. Then tell me what you tested.
```

**Terminal**: Open the timer

Mac and Linux:

```bash
open timer.html
```

Windows (PowerShell):

```powershell
start timer.html
```

## Spoil it on purpose

File: [`chapter_2_3_ugly.md`](../5_prompts/chapter_2_3_ugly.md)

Type this in Claude:

```
Read ../5_prompts/chapter_2_3_ugly.md and do exactly what it says.
```

Or copy the prompt itself:

```text
Make the background yellow, all text black in Comic Sans, and let the title blink.
```

**In Claude**: Go back to an earlier point

```
/rewind
```

**In Claude**: Choose the model

```
/model
```

**In Claude**: Choose how long Claude thinks

```
/effort
```
