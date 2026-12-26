const STATUSES = ["Planned", "In progress", "Blocked", "Not tested", "Passed", "Failed"];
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

// Older entries have a date only; newer ones a UTC time, shown in the reader's own time.
function when(date) {
  const text = String(date);
  if (!text.includes("T") || isNaN(new Date(text))) return text;
  return new Date(text).toLocaleString([], { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
}

// A row that shows its title and opens to show the rest when clicked.
function row(title, meta, badge, className = "card") {
  const box = el("details", "", className);
  const head = el("summary");
  const text = el("div");
  text.append(el("h3", title), el("p", meta, "meta"));
  head.append(text);
  if (badge) head.append(badge);
  box.append(head);
  return box;
}

// Shows how many entries a section holds next to its heading, so it can stay closed.
function tally(target, count) {
  target.closest(".fold").querySelector("h2").dataset.count = count;
}

function card(u) {
  const slug = String(u.status).toLowerCase().replace(/\s+/g, "-");
  const box = row(u.test, `${u.name} · ${when(u.date)}`, el("span", u.status, "badge " + slug));
  const list = el("dl");
  for (const [label, value] of [["Build", u.build], ["Players", u.players], ["Objective", u.objective], ["Process", u.process], ["Notes", u.notes]]) {
    if (value) list.append(el("dt", label), el("dd", value));
  }
  box.append(list);
  return box;
}

function show(target, items, emptyText) {
  tally(target, items.length);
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
const inOrder = (...statuses) => statuses.flatMap((status) => current.filter((u) => u.status === status));
show($("#working"), inOrder("In progress", "Blocked"), "Nobody has posted what they are working on.");
show($("#untested"), inOrder("Not tested", "Planned"), "Nothing is waiting for a test.");
show($("#tested"), inOrder("Failed", "Passed"), "No test results yet.");

const messages = [...(window.MESSAGES || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
$("#messages").replaceChildren(...(messages.length ? messages.map((m) => {
  const box = row(m.to ? `${m.from} to ${m.to}` : m.from, when(m.date), null, "message");
  box.append(el("p", m.text, "text"));
  return box;
}) : [el("p", Array.isArray(window.MESSAGES) ? "No messages yet. Ask your Claude to post one."
  : "Could not read messages.js. It probably has a typo.", "empty")]));

tally($("#messages"), messages.length);

fillSelect($("#f-name"), [...new Set(updates.map((u) => u.name))].sort(), "Everyone");
fillSelect($("#f-status"), STATUSES, "Any status");
fillSelect($("#form").elements.status, STATUSES);
$("#form").elements.status.value = "In progress";
for (const id of ["#f-name", "#f-status", "#f-text"]) $(id).addEventListener("input", renderHistory);
renderHistory();

$("#form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const fields = Object.fromEntries(new FormData(event.target));
  const date = new Date().toISOString().slice(0, 19) + "Z";
  const entry = { name: fields.name, date, test: fields.test, build: fields.build,
    players: fields.players, objective: fields.objective,
    process: fields.process, status: fields.status, notes: fields.notes };
  const message = "Add this update to updates.js, following CLAUDE.md, then commit and push it:\n" +
    JSON.stringify(entry);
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

// Two people may record the same commit, so show each id once.
const commits = [...new Map((window.COMMITS || []).map((c) => [c.id, c])).values()].sort((a, b) => String(b.date).localeCompare(String(a.date)));

function commitCard(c) {
  const message = String(c.message || "(no message)");
  const title = message.split("\n")[0];
  const box = row(title, [c.author, when(c.date)].filter(Boolean).join(" · "));
  if (message !== title) box.append(el("p", message, "text"));
  box.append(el("p", [c.branch, c.id].filter(Boolean).join(" · "), "meta"));
  if (c.files && c.files.length) {
    const list = el("ul");
    list.append(...c.files.map((file) => el("li", file)));
    box.append(el("p", `Changed files (${c.files.length})`), list);
  }
  return box;
}

function renderCommits() {
  const author = $("#c-author").value;
  const matches = commits.filter((c) => !author || c.author === author);
  const empty = el("p", Array.isArray(window.COMMITS) ? "No commits recorded yet."
    : "Could not read commits.js. It probably has a typo.", "empty");
  tally($("#commits"), matches.length);
  $("#commits").replaceChildren(...(matches.length ? matches.map(commitCard) : [empty]));
}

fillSelect($("#c-author"), [...new Set(commits.map((c) => c.author))].sort(), "Everyone");
$("#c-author").addEventListener("input", renderCommits);
renderCommits();
