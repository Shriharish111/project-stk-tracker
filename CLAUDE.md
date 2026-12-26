# Project Shoothakilli tracker

A static website where the team records testing of our Unreal Engine multiplayer game. This repo is the
tracker only, not the game project. No build step: open `index.html`.

## Posting an update

When someone says what they are working on, or asks to post an update:

1. Run `git pull --rebase` first, so you have everyone else's updates.
2. Add one entry at the top of the list in `updates.js`: `name`, `date` (YYYY-MM-DD), `test`,
   `build`, `players`, `objective`, `process`, `status`, `notes`. `build` and `players` may be empty.
3. `status` is exactly one of: Planned, In progress, Blocked, Passed, Failed.
4. Use the same `test` wording as earlier entries for the same test, so the site groups them.
5. Only record what the person told you. Ask for anything missing; never invent results.
6. Do not edit or delete other people's entries. A change in progress is a new entry.
7. Commit (`Update: <name> - <test>`) and push. If the push is rejected, pull and try again.

Never put passwords, keys or private personal details in an update.

## Answering "what's going on?"

Pull, read `updates.js`, and summarise the latest entry for each test: who, status, objective, next step.
