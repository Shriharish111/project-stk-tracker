// Every update lives in this list. Add new ones at the TOP, and never delete old ones.
// Keep the part after "=" as valid JSON (double quotes, no trailing commas).
//
// Example of one entry:
// {
//   "name": "Alex",
//   "date": "2026-01-31",
//   "test": "4-player match playtest",
//   "build": "Optional: game version or commit",
//   "players": "Optional: who joined, e.g. Alex (host), Sam",
//   "objective": "Check that players can join and finish a match without desync",
//   "process": "One player hosts, the others join, and we note lag or desync",
//   "status": "In progress",
//   "notes": "Optional: results, bugs, next step"
// }
// status is one of: Planned, In progress, Blocked, Passed, Failed
window.UPDATES = [];
