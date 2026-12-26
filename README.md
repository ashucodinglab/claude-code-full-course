# Claude Code Full Course

Build a real 3D website with Claude Code, from the first prompt to a shop that is online: React, Tailwind CSS, Three.js, Supabase, tests, hooks, GitHub and Vercel.

**See the finished shop:** [keyfire.vercel.app](https://keyfire.vercel.app)

## Start here

1. **Download the files.** Unzip them, and you have the same folders as in the video:

   | Download | For whom |
   |---|---|
   | **[Starter files](https://github.com/ashucodinglab/claude-code-full-course/raw/main/claude-course-starter.zip)** | You want to build the project with the video: pictures, prompts and our 3D keyboard |
   | **[Complete files](https://github.com/ashucodinglab/claude-code-full-course/raw/main/claude-course.zip)** | You also want the finished, working project and our results |

2. In VS Code, open the folder `1_practice` for chapter 2, and `2_keyfire` from chapter 3 on.
3. Follow the video. You find every prompt in [ALL_PROMPTS.md](ALL_PROMPTS.md), or chapter by chapter below.

## Which folder do I need?

| Folder | When | What is inside |
|---|---|---|
| `1_practice` | chapter 2 | empty, for your first tries |
| [`2_keyfire`](2_keyfire) | chapters 3 to 13 | your project. At the start, only the five pictures are in it |
| [`3_finished_keyboard`](3_finished_keyboard) | chapter 5 | our 3D keyboard, if yours looks different and you want to go on with the same one |
| [`4_prompt_results`](4_prompt_results) | chapters 2 to 5 | our results of the focus timer and of prompts 1 to 4 |
| [`5_prompts`](5_prompts) | chapters 2 to 14 | every prompt as its own file |
| [`6_keyfire_complete`](6_keyfire_complete) | any time | the complete, working project, with its own [instructions](6_keyfire_complete/README.md) |
| [`prompts_by_chapter`](prompts_by_chapter) | chapters 2 to 14 | prompts and commands together, in the order of the video |

## How do I use the prompts?

In the later chapters we don't paste long prompts any more. We tell Claude to read the file:

```
Read ../5_prompts/chapter_6_4_documents.md and do exactly what it says.
```

The two dots mean "one folder up". You are in `2_keyfire`, so Claude goes one folder up and then into `5_prompts`. This works as long as the folders stay next to each other. You can also copy the text of the prompt and paste it into Claude.

Words in capital letters, such as `YOUR_PROJECT_ID`, are places for your own values.

| Chapter | Prompts and commands |
|---|---|
| 2. First steps with Claude Code | [`chapter_02_first_steps.md`](prompts_by_chapter/chapter_02_first_steps.md) |
| 3. Plan the website | [`chapter_03_plan_the_website.md`](prompts_by_chapter/chapter_03_plan_the_website.md) |
| 4. Build the website | [`chapter_04_build_the_website.md`](prompts_by_chapter/chapter_04_build_the_website.md) |
| 5. The 3D keyboard | [`chapter_05_3d_keyboard.md`](prompts_by_chapter/chapter_05_3d_keyboard.md) |
| 6. Project knowledge | [`chapter_06_project_knowledge.md`](prompts_by_chapter/chapter_06_project_knowledge.md) |
| 7. Architecture | [`chapter_07_architecture.md`](prompts_by_chapter/chapter_07_architecture.md) |
| 8. Orders with MCP and Supabase | [`chapter_08_mcp_and_supabase.md`](prompts_by_chapter/chapter_08_mcp_and_supabase.md) |
| 9. Login, dashboard and security | [`chapter_09_login_and_security.md`](prompts_by_chapter/chapter_09_login_and_security.md) |
| 10. Tests, bugs and hooks | [`chapter_10_tests_and_hooks.md`](prompts_by_chapter/chapter_10_tests_and_hooks.md) |
| 11. Several Claudes at the same time | [`chapter_11_several_claudes.md`](prompts_by_chapter/chapter_11_several_claudes.md) |
| 12. Costs and settings | [`chapter_12_costs_and_settings.md`](prompts_by_chapter/chapter_12_costs_and_settings.md) |
| 13. Review, GitHub and going live | [`chapter_13_review_and_go_live.md`](prompts_by_chapter/chapter_13_review_and_go_live.md) |
| 14. Your own project | [`chapter_14_your_own_project.md`](prompts_by_chapter/chapter_14_your_own_project.md) |

Chapter 1 is the introduction, so it has no prompts.

## What do I need?

| Tool | Link |
|---|---|
| Claude account with a paid plan | [claude.com/pricing](https://claude.com/pricing) |
| VS Code | [code.visualstudio.com/download](https://code.visualstudio.com/download) |
| Node.js, LTS version | [nodejs.org/en/download](https://nodejs.org/en/download) |
| Git | [git-scm.com](https://git-scm.com) |
| Google Chrome | [google.com/chrome](https://www.google.com/chrome/) |
| Supabase, from chapter 8 (free plan) | [supabase.com](https://supabase.com) |
| GitHub, from chapter 9 | [github.com](https://github.com) and its tool [cli.github.com](https://cli.github.com) |
| Vercel, from chapter 13 (free plan) | [vercel.com](https://vercel.com) |

## See our results

Open a terminal in the course folder:

```bash
node 4_prompt_results/start.mjs
```

Then open `http://localhost:5500` in your browser.

## All commands of the course

After every step we save the project with Git:

```bash
git add .
git commit -m "What is new"
```

"Terminal" means your own terminal. "Claude" means that you type it inside Claude Code. The Windows versions are in the chapter files.

### Chapter 2: First steps with Claude Code

| Where | Command | What it does |
|---|---|---|
| Terminal | `node -v` | Is Node.js there? If not: nodejs.org/en/download, LTS version |
| Terminal | `curl -fsSL https://claude.ai/install.sh \| bash` | Install Claude Code |
| Terminal | `claude --version` | Check it |
| Terminal | `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc`<br>`source ~/.zshrc` | Mac, only if it says "command not found: claude" |
| Terminal | `claude` | Start Claude Code |
| Terminal | `open timer.html` | Open the timer |
| Claude | `/rewind` | Go back to an earlier point |
| Claude | `/model` | Choose the model |
| Claude | `/effort` | Choose how long Claude thinks |

### Chapter 3: Plan the website

| Where | Command | What it does |
|---|---|---|
| Terminal | `claude --permission-mode plan` | Start Claude in plan mode |

### Chapter 4: Build the website

| Where | Command | What it does |
|---|---|---|
| Terminal | `git --version` | Is Git there? |
| Terminal | `git init` | Start Git in this folder |
| Terminal | `git config user.name "Your Name"`<br>`git config user.email "you@example.com"` | Tell Git who you are |
| Terminal | `npm run dev` | Start the website: localhost:5173 |
| Claude | `/diff` | See what changed |

### Chapter 5: The 3D keyboard

| Where | Command | What it does |
|---|---|---|
| Claude | `/clear` | A new task, a clean chat |
| Terminal | `rm -r src`<br>`cp -R ../3_finished_keyboard/. .`<br>`npm install` | Optional: use our finished keyboard |
| Terminal | `git status` | Which files are new? |
| Terminal | `claude --chrome` | Start Claude with the browser |

### Chapter 6: Project knowledge

| Where | Command | What it does |
|---|---|---|
| Claude | `/context` | What is in this chat? |
| Claude | `/compact Keep the decisions and the open points` | Make a long chat short |
| Claude | `/clear` | Start a clean chat |
| Claude | `/init` | Let CLAUDE.md grow |
| Claude | `/new-section Questions, below the order section. ...` | Use the skill |
| Claude | `/exit` | Close Claude |
| Terminal | `claude --continue` | Open the last chat again |
| Claude | `/resume` | Choose an older chat |

### Chapter 7: Architecture

| Where | Command | What it does |
|---|---|---|
| Claude | `/plugin marketplace add jgraph/drawio-mcp` | Add the catalog |
| Claude | `/plugin install drawio@drawio` | Install the draw.io plugin |

### Chapter 8: Orders with MCP and Supabase

| Where | Command | What it does |
|---|---|---|
| Terminal | `echo "TEST_PASSWORD=only-a-test" > .env` | A made-up secret that we protect. On Windows, make the file in VS Code |
| Terminal | `claude mcp add --scope project --transport http supabase "https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_ID"` | Connect Claude with your Supabase project |
| Claude | `/mcp` | Sign in to Supabase |
| Terminal | `cp .env.example .env.local` | Your own file for the two values |
| Terminal | `npm run dev` | Start the website again, so that it reads the new values |

### Chapter 9: Login, dashboard and security

| Where | Command | What it does |
|---|---|---|
| Terminal | `gh auth login -s workflow` | Sign in to GitHub. Install the tool first: cli.github.com |
| Terminal | `gh repo create keyfire --private --source=. --push` | Put the project on GitHub |
| Terminal | `gh repo view --web` | Open it in the browser |
| Terminal | `git remote set-head origin main` | Tell Git which branch is the main one |
| Claude | `/clear` | Start a clean chat |
| Claude | `/security-review` | Look for security problems |
| Terminal | `git push` | Send it to GitHub |

### Chapter 10: Tests, bugs and hooks

| Where | Command | What it does |
|---|---|---|
| Terminal | `npm test` | Run the tests |
| Terminal | `npm run test:e2e` | Run the browser tests |
| Terminal | `SLOWMO=1000 npm run test:e2e -- --headed` | Watch them slowly |
| Claude | `/hooks` | See your hooks |
| Terminal | `git restore .` | Go back to the last commit. Everything you have not saved is lost |

### Chapter 11: Several Claudes at the same time

| Where | Command | What it does |
|---|---|---|
| Terminal | `echo ".env.local" > .worktreeinclude` | Files that every new worktree needs. On Windows, make the file in VS Code |
| Terminal | `git add .`<br>`git commit -m "Ready for two features"`<br>`git push` | Save and push |
| Terminal | `claude --worktree sound` | Terminal 1 |
| Terminal | `claude --worktree search` | Terminal 2 |
| Claude | `/exit` | In both terminals. Choose "Keep worktree" |
| Claude | `/workflows` | Watch it |

### Chapter 12: Costs and settings

| Where | Command | What it does |
|---|---|---|
| Claude | `/usage` | How much of your plan have you used? |
| Claude | `/context` | How full is this chat? |
| Claude | `/compact Keep the decisions and the open points` | Make a long chat short |

### Chapter 13: Review, GitHub and going live

| Where | Command | What it does |
|---|---|---|
| Claude | `/code-review src supabase` | A review with fresh eyes |
| Terminal | `git status` | Is everything saved? |
| Terminal | `gh pr create --fill --web` | Open a pull request |
| Claude | `/install-github-app` | Ask Claude on GitHub |
| Terminal | `git switch main`<br>`git pull` | Bring everything to your computer |

## Keep your keys safe

- Your keys belong into `.env.local`. This file stays on your computer, because it is listed in `.gitignore`.
- Only the **publishable** key of Supabase may be in a website. Never the secret key.
- Never paste a password or a secret key into a chat.

This course is independent and not connected to Anthropic.
