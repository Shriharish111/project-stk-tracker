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

## Updating the website with game commits

The game is versioned with Diversion. Do this when asked to "update the website", and whenever you post an update.

1. Run the `dv` commands inside the game project folder, not this one. Ask for the folder if you don't know it,
   and do not write its path into this repo. Only read from Diversion: never commit, merge, reset or switch branches.
2. `dv status` shows the current branch. `dv log -n 20 --date iso --name-status` lists recent commits and changed files.
3. In this repo run `git pull --rebase`, then add the commits that are not already in `commits.js` (match on `id`):
   `id`, `date`, `author`, `branch` (the branch you read it from), `message`, `files`. Copy them as `dv` prints them.
4. Commit (`Commits: <name> - <date>`) and push.
5. If asked how two branches differ, run `dv diff --base <branch> --compare <branch> --name-status` and report it.

If `dv` is not available, say so and leave `commits.js` alone. Never make up commits.
