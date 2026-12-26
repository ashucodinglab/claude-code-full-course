# Chapter 12: Costs and settings

Open the terminal in `2_keyfire`.

**In Claude**: How much of your plan have you used?

```
/usage
```

**In Claude**: How full is this chat?

```
/context
```

**In Claude**: Make a long chat short

```
/compact Keep the decisions and the open points
```

**The three places for settings**

| Place | File | Who gets it |
|---|---|---|
| Personal | `~/.claude/settings.json` | only you, in all projects |
| Project | `.claude/settings.json` | everybody who works on the project |
| Local | `.claude/settings.local.json` | only you, only in this project |
