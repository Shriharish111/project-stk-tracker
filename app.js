const STATUSES = ["Planned", "In progress", "Blocked", "Passed", "Failed"];
const $ = (selector) => document.querySelector(selector);

// Newest first; entries with the same date keep their order in updates.js.
const updates = [...(window.UPDATES || [])].sort((a, b) =>
  String(b.date).localeCompare(String(a.date)));

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function card(u) {
  const box = el("article", "", "card");
  const top = el("div", "", "top");
  const slug = String(u.status).toLowerCase().replace(/\s+/g, "-");
  top.append(el("h3", u.test), el("span", u.status, "badge " + slug));
  box.append(top, el("p", `${u.name} · ${u.date}`, "meta"));
  const list = el("dl");
  for (const [label, value] of [["Build", u.build], ["Players", u.players], ["Objective", u.objective], ["Process", u.process], ["Notes", u.notes]]) {
    if (value) list.append(el("dt", label), el("dd", value));
  }
  box.append(list);
  return box;
}

function show(target, items, emptyText) {
  target.replaceChildren(...(items.length ? items.map(card) : [el("p", emptyText, "empty")]));
}

function latestPerTest() {
  const seen = new Map();
  for (const u of updates) {
    const key = String(u.test).trim().toLowerCase();
    if (!seen.has(key)) seen.set(key, u);
  }
  return [...seen.values()];
}

function fillSelect(select, values, allLabel) {
  if (allLabel) select.append(new Option(allLabel, ""));
  for (const v of values) select.append(new Option(v, v));
}

function renderHistory() {
  const name = $("#f-name").value;
  const status = $("#f-status").value;
  const query = $("#f-text").value.trim().toLowerCase();
  const matches = updates.filter((u) =>
    (!name || u.name === name) &&
    (!status || u.status === status) &&
    (!query || [u.test, u.build, u.players, u.objective, u.process, u.notes].join(" ").toLowerCase().includes(query)));
  show($("#history"), matches, updates.length ? "Nothing matches these filters."
    : Array.isArray(window.UPDATES) ? "No updates yet. Post the first one below."
    : "Could not read updates.js. It probably has a typo, such as a missing comma or quote. Your updates are still in the file.");
}

const current = latestPerTest();
for (const status of STATUSES) {
  const tile = el("div", "", "count");
  tile.append(el("strong", String(current.filter((u) => u.status === status).length)), el("span", status));
  $("#counts").append(tile);
}
show($("#current"), current.filter((u) => u.status !== "Passed" && u.status !== "Failed"), "No tests are running.");

fillSelect($("#f-name"), [...new Set(updates.map((u) => u.name))].sort(), "Everyone");
fillSelect($("#f-status"), STATUSES, "Any status");
fillSelect($("#form").elements.status, STATUSES);
$("#form").elements.status.value = "In progress";
for (const id of ["#f-name", "#f-status", "#f-text"]) $(id).addEventListener("input", renderHistory);
renderHistory();

$("#form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const fields = Object.fromEntries(new FormData(event.target));
  const now = new Date();
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((n) => String(n).padStart(2, "0")).join("-");
  const entry = { name: fields.name, date, test: fields.test, build: fields.build,
    players: fields.players, objective: fields.objective,
    process: fields.process, status: fields.status, notes: fields.notes };
  const message = "Add this update to updates.js, following CLAUDE.md, then commit and push it:\n" +
    JSON.stringify(entry, null, 2);
  const box = $("#message");
  box.value = message;
  box.hidden = false;
  try {
    await navigator.clipboard.writeText(message);
    $("#form-result").textContent = "Copied. Paste it to Claude.";
  } catch {
    box.select();
    $("#form-result").textContent = "Copy the message below and paste it to Claude.";
  }
});

const commits = [...(window.COMMITS || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));

function commitCard(c) {
  const box = el("article", "", "card");
  box.append(el("h3", c.message || "(no message)"),
    el("p", [c.author, String(c.date).slice(0, 10), c.branch, c.id].filter(Boolean).join(" · "), "meta"));
  if (c.files && c.files.length) {
    const details = el("details");
    const list = el("ul");
    list.append(...c.files.map((file) => el("li", file)));
    details.append(el("summary", `Changed files (${c.files.length})`), list);
    box.append(details);
  }
  return box;
}

function renderCommits() {
  const author = $("#c-author").value;
  const matches = commits.filter((c) => !author || c.author === author);
  const empty = el("p", Array.isArray(window.COMMITS) ? "No commits recorded yet."
    : "Could not read commits.js. It probably has a typo.", "empty");
  $("#commits").replaceChildren(...(matches.length ? matches.map(commitCard) : [empty]));
}

fillSelect($("#c-author"), [...new Set(commits.map((c) => c.author))].sort(), "Everyone");
$("#c-author").addEventListener("input", renderCommits);
renderCommits();
