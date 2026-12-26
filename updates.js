// Every update lives in this list. Add new ones at the TOP, and never delete old ones.
// One entry per line, ending with a comma. Git can then join two people's new entries by itself.
// Example:
// { "name": "Alex", "date": "2026-01-31T14:05:00Z", "test": "4-player match playtest", "build": "dv.commit.91", "players": "Alex (host), Sam", "objective": "Players can join and finish a match without desync", "process": "One hosts, the others join; note lag or desync", "status": "In progress", "notes": "Optional: results, bugs, next step" },
// status is one of: Planned, In progress, Blocked, Not tested, Passed, Failed
window.UPDATES = [
{"name":"Kiran","date":"2026-12-26T18:27:48Z","test":"Agents post every task to this board","build":"on top of dv.commit.92, not committed","players":"","objective":"Every agent posts here when it starts a task, after every finished task and after every test","process":"Rule added to the game project's CLAUDE.md and AGENTS.md. To test it: start a new Claude session there, do a small task, and see whether its update appears here by itself","status":"Not tested","notes":"Shriharish gets the rule once it is committed in Diversion and he runs dv update."},
];
