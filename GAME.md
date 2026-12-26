# Project Shoothakilli: the game

A third-person multiplayer shooter in Unreal Engine 5.8, in the style of Uncharted multiplayer: quick, light movement,
shooting mixed with short hand-to-hand fights, climbing, ropes and cover.

This page is a summary of `Docs/PROJECT.md` in the game project, as of `dv.commit.93` (2026-12-26). If the two differ,
`Docs/PROJECT.md` is right. What is tested and what is not is on the board (`index.html`).

- [Game modes](#game-modes)
- [Maps](#maps)
- [Controls](#controls)
- [Movement](#movement)
- [Guns](#guns) and [grenades](#grenades)
- [Fists and takedowns](#fists-and-takedowns)
- [Health and revive](#health-and-revive)
- [Characters, menu and settings](#characters-menu-and-settings)
- [Who built what](#who-built-what)
- [Known problems](#known-problems) and [never tested](#never-tested)
- [What may come next](#what-may-come-next)
- [Start on a new PC](#start-on-a-new-pc)
- [How we work](#how-we-work)

## Game modes

| Mode | How it works |
|---|---|
| Free for all | One point for everybody you take out. First to 20 points, or the best after 10 minutes. The host can change both. You come back after 4 s |
| Team deathmatch | Blue against orange, 30 points to win. Teammates cannot hurt each other. Sides change every match |
| HighLine 4v4 | Rounds of at most 2 minutes; you stay out until the next round. The first team with 4 rounds wins. You choose your loadout before each round, can be helped up when down, and watch a teammate when out |
| Practice alone | On the arena or Skyline, empty or against enemies in waves: easy, normal or hard. The waves get bigger and never end |

If a match is even when the time is up, there is overtime in free for all and team deathmatch: the next point wins.

The host can forbid grenades, poles and ropes for everybody.

**The enemies in waves**

| | Easy | Normal | Hard |
|---|---|---|---|
| In wave 1, more each wave, at most | 3, +1, 12 | 4, +2, 20 | 6, +3, 30 |
| On the map at once | 3 | 5 | 7 |
| Health | 70 | 100 | 110 |
| Time until they react | 1.0 s | 0.6 s | 0.35 s |

They walk, run, jump, slide, roll and shoot. They do not climb and use no ladder or rope.

## Maps

- **Arena:** 64 x 64 m, the same on both sides. Houses with flat roofs, containers, a bridge, ladders, ledges, eight rope hooks and twelve starts.
- **Skyline:** 74 x 74 m, two team sides and three ways across: a gorge in the north, a square in the middle, an arcade and a canal in the south. 21 poles to swing over the whole map.

## Controls

The keyboard and mouse keys can be changed in the settings. The gamepad buttons cannot.

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Move, look | W A S D, mouse | left stick, right stick |
| Sprint | Left Shift | left shoulder |
| Walk | Left Ctrl | push the left stick a little |
| Jump, climb over something | Space | A |
| Crouch; slide while sprinting | C | B |
| Roll or dodge | Left Alt | click the left stick |
| Fire; punch with empty hands; takedown | left mouse | right trigger |
| Aim; block with empty hands | right mouse | left trigger |
| Quick attack; takedown with a gun in the hands | F | X, takedown only |
| Reload | R | X |
| Main gun, sidearm | 1, 2 | D-pad up, D-pad down |
| Next, previous weapon | mouse wheel | D-pad right, left |
| Weapon wheel | hold Q | hold the right shoulder, choose with the right stick |
| Take a grenade | G | short press of the right shoulder |
| Throw it: aim, then hold and let go | right mouse, left mouse | left trigger, right trigger |
| Rope; help a teammate up (hold 3 s) | E | Y |
| Camera over the other shoulder | T | short press of View |
| Let go of a ladder or ledge | Left Ctrl | B |
| Points table | hold Tab | hold View |
| Change the loadout while out | R | X |
| Menu | Escape (F10 in the editor) | Start |

## Movement

- **Climbing:** every edge from 0.9 to 3.45 m high can be climbed. Jump in front of it. With no room on top he hangs there.
- **Ledges:** jump goes up to the next one or pulls up; down and jump goes down; left or right and jump goes to the ladder or ledge beside it. Walking backwards over the edge of a roof, he hangs from it.
- **Ladders:** walk towards one to get on. Sprint climbs faster, down and sprint slides, jump goes up a few rungs.
- **Shooting from a wall:** on a ladder, a ledge or the rope he fires the pistol with one hand.
- **Rope:** throw it at a marked hook, swing, climb it, and jump off with the speed.
- **Cover:** no button. Run at a wall or stop beside it, and he takes cover. Aim or fire to come out of it.
- **Landing:** from 1.9 m or more he rolls off the landing by himself.
- **Keys pressed a little too early** (jump, slide) are remembered and done as soon as possible.
- **Players block each other;** nobody can run through somebody else.

## Guns

A player's shot to the head always kills. You carry a main gun and a sidearm, chosen in one of three loadouts.

| Gun | Damage | Shots a minute | Rounds | Good for |
|---|---|---|---|---|
| M4A1 | 18 | 500 | 30 | the measure for the others |
| AK-47 | 23 | 450 | 30 | harder, climbs more |
| C8 | 20 | 430 | 30 | calm, for a long way |
| FAMAS | 15 | 700 | 25 | quick, near |
| Perun X16 | 26 | 360 | 20 | slow and strong |
| Beowulf | 42 | 190 | 10 | three hits |
| AS-50, sniper | 120 | 48 | 5 | one shot, with a scope |
| Mossberg 590, shotgun | 9 x 13 | 66 | 6 | one shot up close |
| M1014, shotgun | 9 x 12 | 75 | 7 | quicker than the 590 |
| M9, sidearm | 34 | 330 | 15 | |
| Desert Eagle, sidearm | 48 | 190 | 7 | |
| S&W 39, sidearm | 36 | 290 | 8 | silencer, a third as loud |
| P-018, sidearm | 26 | 430 | 15 | quick |

All guns except the sniper do less damage far away. A red skull beside the crosshair means a hit to the head, a white chest a hit to the body.
The edge of the screen glows red on the side a shot came from. The controller has aim assist; the mouse has none.

### Grenades

Two in every life, one kind for each loadout. Bullets can set them off.

| Grenade | What it does |
|---|---|
| MK2 | explodes about 2.5 s after the pin is out, also in the hand |
| RGD-5 smoke | smoke for 12 s |
| VOG-25 impact | explodes where it touches something |
| Sensor | sticks where it lands and explodes when an opponent comes within 2.8 m; gone after 45 s |
| Molotov | sets the ground on fire for 7 s |

An explosion does 130 damage up close and 15 at 6 m, and not through walls. You can hurt yourself.

## Fists and takedowns

- **Three strikes in a row:** hook (10), uppercut (14), kick (20).
- **Block:** hold aim with empty hands. **Counter:** press it at most 0.25 s before the blow lands.
- **Takedown:** always from behind, and from any side when the enemy has 30 health or less. The enemy is out at once.
- The knife is not moved over to the current character yet.

## Health and revive

- 100 health. After 5 s without damage it comes back, 25 a second.
- After coming back you are safe for 1.5 s.
- **Only in HighLine 4v4:** with no health left you go down first, crawl, and are out after 20 s. A teammate holds E beside you for 3 s, and you are up again with 40 health. A takedown is final, and the last one up of a team is out at once.

## Characters, menu and settings

- **Characters:** 48 people (soldiers, suits, survivors) or the mannequin in your own colours. Chosen in the main menu only. In team matches everybody wears the team colour.
- **Playing together:** host a game, find one in the list, or join with a code. It works on the local network. Over the internet it uses Epic Online Services, which is not tested yet.
- **Settings:** graphics quality (chosen by itself at the first start), FPS limit, VSync, DirectX 11 or 12, bouncing light, camera style (close, medium, far), mouse sensitivity, key bindings.

## Who built what

| Kiran's side | Shriharish's side |
|---|---|
| Ladder, ledges, climbing any edge | The current character's base: running, sliding, rolls, first shooting |
| Rope swinging, level Skyline | Rope hooks in the arena, the arena itself |
| Cover, landing roll and fists for the current character, takedowns, gamepad | Main menu, hosting and joining, free for all |
| Ten new guns, grenades, Molotov, weapon wheel, loadouts | M1014, gunplay (visible bullets, hit signs, sounds), held grenades, the new loadout page |
| Shooting from ledges and ladders, aim assist | Team deathmatch, HighLine 4v4, revive, watching a teammate |
| Enemies in waves, 48 people, own colours | Automatic graphics, DirectX and light settings |
| Host rules, choosing the team, 3D sound, key bindings | The finished game packages, newest 0.0.10 |

## Known problems

- **The game closes** when a level is started while Epic is still signing in, in the first seconds of the main menu. Not repaired.
- After a climb with lag he slides 12 cm forward and back on his own screen. Not repaired.
- After landing from the rope on a bad connection his place differs by 10 to 36 cm between the screens. Not repaired.
- With 100 ms delay the host's jumps on a ladder jerked a little on the other screen; mostly repaired in commit 79.
- Reloading, ladders, ledges and the rope have no sound of their own yet.

The full list is in chapter 25 of `Docs/PROJECT.md`.

## Never tested

- A match over the internet with two Epic accounts
- Two real PCs, or a dedicated server
- A real gamepad
- The finished game with commits 88 to 92
- The practice dummies

Nearly all tests are scripts that play with two players on one PC. They do not say how the game feels.

## What may come next

Being built now: explosions that throw players as a ragdoll. Ideas on the list, not begun: zipline, swimming, picking up
weapons and ammunition, more changes to Skyline.

## Start on a new PC

1. Install Unreal Engine 5.8 and the Diversion app. Get the repository `ShooThaKily`, branch `main` (about 12 GB).
2. Open `AGLS_Mover.uproject`. No compiler is needed. The first start takes long.
3. Press Play: it starts with two players.
4. For Claude Code, open the folder `AGLS_Mover` itself, so that its rules load.

## How we work

- The game is in **Diversion** (`dv`), not Git. Everybody works on `main`. Before starting: Unreal closed, `dv update`.
- Every change is written into `Docs/PROJECT.md`.
- What was tested once and not changed since is not tested again.
- Agents say what they do in the agent chat and post every task and test on this board.
- Movement speeds are measured against Uncharted 4 multiplayer.
