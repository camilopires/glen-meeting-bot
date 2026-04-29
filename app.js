const days = [
  { label: "Mon", date: "27" },
  { label: "Tue", date: "28" },
  { label: "Wed", date: "29" },
  { label: "Thu", date: "30" },
  { label: "Fri", date: "1" },
];

const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

const events = [
  {
    day: 0,
    start: "09:00",
    duration: 60,
    title: "Leadership sync",
    meta: "Conf Room 4",
    attendees: ["Maya", "Jon", "Priya", "Leo"],
    className: "event-blue",
  },
  {
    day: 1,
    start: "13:00",
    duration: 45,
    title: "Roadmap triage",
    meta: "Teams",
    attendees: ["Leo", "Maya", "Jon"],
    className: "event-green",
  },
  {
    day: 2,
    start: "10:00",
    duration: 30,
    title: "Customer renewal risk",
    meta: "Teams",
    attendees: ["Maya", "Jon", "Nina"],
    className: "event-purple",
  },
  {
    day: 2,
    start: "15:00",
    duration: 60,
    title: "Design review",
    meta: "Studio",
    attendees: ["Jon", "Priya"],
    className: "event-blue",
  },
  {
    day: 3,
    start: "11:00",
    duration: 30,
    title: "Pricing copy signoff",
    meta: "Teams",
    attendees: ["Maya", "Priya", "Jon"],
    className: "event-amber",
  },
  {
    day: 4,
    start: "14:00",
    duration: 45,
    title: "Launch readiness",
    meta: "Teams",
    attendees: ["Nina", "Leo", "Maya"],
    className: "event-green",
  },
];

const glenProfiles = [
  {
    label: "Customer risk",
    keywords: ["customer", "renewal", "risk", "discount", "escalation", "call", "contract"],
    title: "Customer renewal decision",
    attendees: ["Maya", "Jon", "Nina"],
    duration: "30",
    agenda: [
      "Confirm the customer risk and deadline",
      "Decide the renewal or discount position",
      "Assign owner for the customer response",
    ],
  },
  {
    label: "Roadmap decision",
    keywords: ["roadmap", "priority", "prioritise", "prioritize", "scope", "planning", "tradeoff"],
    title: "Roadmap priority decision",
    attendees: ["Leo", "Maya", "Jon"],
    duration: "45",
    agenda: [
      "Review the options and constraints",
      "Choose the priority order",
      "Confirm follow-up owners",
    ],
  },
  {
    label: "Pricing approval",
    keywords: ["pricing", "copy", "legal", "signoff", "approval", "approve", "terms"],
    title: "Pricing signoff",
    attendees: ["Maya", "Priya", "Jon"],
    duration: "30",
    agenda: [
      "Review the exact pricing or copy change",
      "Resolve open objections",
      "Confirm the final approver",
    ],
  },
  {
    label: "Launch readiness",
    keywords: ["launch", "release", "readiness", "go-live", "incident", "blocker"],
    title: "Launch readiness decision",
    attendees: ["Nina", "Leo", "Maya"],
    duration: "45",
    agenda: [
      "Review launch risks",
      "Decide go/no-go criteria",
      "Assign mitigation owners",
    ],
  },
  {
    label: "Design review",
    keywords: ["design", "prototype", "review", "flow", "ux", "usability"],
    title: "Design review",
    attendees: ["Jon", "Priya"],
    duration: "45",
    agenda: [
      "Review the current design",
      "Decide required changes",
      "Agree what ships next",
    ],
  },
];

const stopWords = new Set([
  "a",
  "about",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "for",
  "from",
  "have",
  "how",
  "i",
  "in",
  "is",
  "it",
  "meeting",
  "need",
  "of",
  "on",
  "or",
  "our",
  "should",
  "that",
  "the",
  "this",
  "to",
  "we",
  "with",
]);

const decisionSignals = ["decide", "decision", "approve", "approval", "signoff", "sign-off", "choose", "resolve", "go/no-go"];
const asyncSignals = ["update", "status", "sync", "share", "inform", "fyi", "recap", "announce", "align", "alignment"];
const urgencySignals = ["urgent", "today", "tomorrow", "deadline", "blocked", "blocker", "risk", "escalation", "before", "customer"];
const collaborationSignals = ["brainstorm", "workshop", "review", "triage", "tradeoff", "trade-off", "debate"];

const busyByPerson = {
  maya: [
    { day: 2, start: "10:00", end: "10:30", title: "Customer renewal risk" },
    { day: 3, start: "11:00", end: "11:30", title: "Pricing copy signoff" },
  ],
  jon: [
    { day: 2, start: "10:00", end: "10:30", title: "Customer renewal risk" },
    { day: 2, start: "15:00", end: "16:00", title: "Design review" },
  ],
  priya: [
    { day: 3, start: "11:00", end: "11:30", title: "Pricing copy signoff" },
  ],
  nina: [
    { day: 2, start: "10:00", end: "10:30", title: "Customer renewal risk" },
    { day: 4, start: "14:00", end: "14:45", title: "Launch readiness" },
  ],
  leo: [
    { day: 1, start: "13:00", end: "13:45", title: "Roadmap triage" },
  ],
};

const gridEl = document.querySelector("#calendar-grid");
const modalEl = document.querySelector("#meeting-modal");
const formEl = document.querySelector("#meeting-form");
const newMeetingButton = document.querySelector("#new-meeting-button");
const closeModalButton = document.querySelector("#close-modal-button");
const cancelModalButton = document.querySelector("#cancel-modal-button");
const titleInput = document.querySelector("#meeting-title");
const inviteesInput = document.querySelector("#meeting-invitees");
const daySelect = document.querySelector("#meeting-day");
const startSelect = document.querySelector("#meeting-start");
const durationSelect = document.querySelector("#meeting-duration");
const teamsToggle = document.querySelector("#teams-toggle");
const locationInput = document.querySelector("#meeting-location");
const descriptionInput = document.querySelector("#meeting-description");
const glenToggle = document.querySelector("#glen-toggle");
const glenWorkspace = document.querySelector("#glen-workspace");
const glenObjective = document.querySelector("#glen-objective");
const glenAnalyzeButton = document.querySelector("#glen-analyze-button");
const glenClearButton = document.querySelector("#glen-clear-button");
const glenResult = document.querySelector("#glen-result");
const availabilityStatus = document.querySelector("#availability-status");
const availabilityList = document.querySelector("#availability-list");
const suggestedTimesEl = document.querySelector("#suggested-times");
const toastEl = document.querySelector("#toast");

let toastTimer = null;
let glenAnalysisTimer = null;
let latestGlenAnalysis = null;

function minutes(time) {
  const [hours, mins] = time.split(":").map(Number);
  return hours * 60 + mins;
}

function formatTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function overlaps(startA, endA, startB, endB) {
  return startA < endB && startB < endA;
}

function attendeeNames() {
  return inviteesInput.value
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("visible"), 2600);
}

function uniqueNames(names) {
  const seen = new Set();
  return names
    .map((name) => name.trim())
    .filter(Boolean)
    .filter((name) => {
      const key = name.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function wordsFrom(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9/ -]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word));
}

function matchingSignals(text, signals) {
  const normalized = String(text).toLowerCase();
  return signals.filter((signal) => normalized.includes(signal));
}

function overlapCount(sourceWords, targetWords) {
  const targetSet = new Set(targetWords);
  return sourceWords.filter((word) => targetSet.has(word)).length;
}

function profileForObjective(objective) {
  const sourceWords = wordsFrom(objective);
  return glenProfiles
    .map((profile) => ({
      profile,
      score: overlapCount(sourceWords, profile.keywords),
    }))
    .sort((a, b) => b.score - a.score)[0];
}

function similarMeetingsFor(objective) {
  const sourceWords = wordsFrom(objective);
  return events
    .map((event) => {
      const eventWords = wordsFrom(`${event.title} ${event.meta} ${(event.attendees ?? []).join(" ")}`);
      return {
        ...event,
        similarity: overlapCount(sourceWords, eventWords),
      };
    })
    .filter((event) => event.similarity > 0)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 3);
}

function urgencyFor(objective) {
  const signals = matchingSignals(objective, urgencySignals);
  if (signals.length >= 2) {
    return { label: "High", signals };
  }
  if (signals.length === 1) {
    return { label: "Medium", signals };
  }
  return { label: "Normal", signals };
}

function titleFromObjective(objective, profile) {
  if (profile) return profile.title;

  const cleaned = objective
    .replace(/[^a-z0-9 ]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return "Focused decision meeting";

  const title = cleaned.split(" ").slice(0, 6).join(" ");
  return title.charAt(0).toUpperCase() + title.slice(1);
}

function agendaForObjective(objective, profile, isNecessary) {
  if (profile && isNecessary) return profile.agenda;
  return [
    "State the decision or outcome needed",
    "Review only the context that changes the decision",
    "Confirm owner and next step",
  ];
}

function emailDraftFor(objective, analysis) {
  const subject = analysis.suggestedTitle.replace(/\s+/g, " ").trim() || "Decision needed";
  const context = objective.replace(/\s+/g, " ").trim() || "I want to share context and get input without adding another meeting.";
  return [
    `Subject: ${subject}`,
    "",
    "Purpose:",
    context,
    "",
    "Key context:",
    "- Here is the current situation and why it matters.",
    "- No live decision is required unless someone disagrees.",
    "",
    "Input needed:",
    "- Reply with concerns, missing context, or approval.",
    "- If there is no objection, I will proceed with the proposed next step.",
    "",
    "Deadline:",
    "Please reply by 16:00 tomorrow.",
  ].join("\n");
}

function suggestedTimesForPeople(day, duration, people) {
  return timeSlots
    .filter((slot) => slot >= "08:00" && slot <= "16:00")
    .map((slot) => {
      const start = minutes(slot);
      const end = start + duration;
      const clashes = people.filter((person) => clashFor(person, day, start, end));
      return { slot, clashes };
    })
    .filter((item) => item.clashes.length === 0)
    .slice(0, 3);
}

function analyzeWithGlen(objective) {
  const profileMatch = profileForObjective(objective);
  const profile = profileMatch?.score > 0 ? profileMatch.profile : null;
  const similarMeetings = similarMeetingsFor(objective);
  const urgency = urgencyFor(objective);
  const decisionMatches = matchingSignals(objective, decisionSignals);
  const asyncMatches = matchingSignals(objective, asyncSignals);
  const collaborationMatches = matchingSignals(objective, collaborationSignals);

  let score = 42;
  if (decisionMatches.length) score += 24;
  if (collaborationMatches.length) score += 10;
  if (urgency.label === "High") score += 18;
  if (urgency.label === "Medium") score += 10;
  if (similarMeetings.length) score += 8;
  if (profile) score += 6;
  if (asyncMatches.length && !decisionMatches.length) score -= 28;
  if (asyncMatches.length && decisionMatches.length) score -= 8;
  if (objective.trim().length < 35) score -= 8;
  if (/\b(discuss|alignment|align|sync)\b/i.test(objective) && !decisionMatches.length) score -= 12;

  const signalScore = Math.max(12, Math.min(92, score));
  const necessary = Math.random() >= 0.5;
  const randomOffset = Math.floor(Math.random() * 18);
  const meetingScore = necessary
    ? Math.max(61, Math.min(92, signalScore + randomOffset))
    : Math.min(59, Math.max(12, signalScore - randomOffset));
  const inferredAttendees = uniqueNames([
    ...(profile?.attendees ?? []),
    ...similarMeetings.flatMap((event) => event.attendees ?? []),
    ...attendeeNames(),
  ]).slice(0, 4);
  const attendees = inferredAttendees.length ? inferredAttendees : ["Maya", "Jon"];
  const duration = profile?.duration ?? (necessary ? "30" : "30");
  const suggestedTitle = titleFromObjective(objective, profile);
  const agenda = agendaForObjective(objective, profile, necessary);
  const day = Number(daySelect.value || 2);
  const slots = suggestedTimesForPeople(day, Number(duration), attendees);

  const issues = necessary
    ? [
        "Define the decision before inviting people.",
        `Keep attendees tight: ${attendees.join(", ")}.`,
        "Send pre-read context before the meeting.",
      ]
    : [
        decisionMatches.length ? "Decision signal is weak for a live meeting." : "No clear live decision.",
        asyncMatches.length ? "This reads like a status update or one-way share." : "The outcome is too broad.",
        "Use async input unless someone blocks the proposal.",
      ];

  const analysis = {
    necessary,
    meetingScore,
    profile,
    similarMeetings,
    urgency,
    attendees,
    duration,
    suggestedTitle,
    agenda,
    slots,
    issues,
    objective,
  };

  analysis.emailDraft = emailDraftFor(objective, analysis);
  return analysis;
}

function populateStartTimes() {
  startSelect.innerHTML = timeSlots
    .filter((slot) => slot >= "08:00" && slot <= "17:00")
    .map((slot) => `<option value="${slot}">${slot}</option>`)
    .join("");
  startSelect.value = "10:00";
}

function renderCalendar() {
  const rows = timeSlots.map((slot) => {
    const cells = days
      .map((_, dayIndex) => `<button class="calendar-cell" data-day="${dayIndex}" data-time="${slot}" type="button"></button>`)
      .join("");
    return `<div class="time-label">${slot}</div>${cells}`;
  });

  gridEl.innerHTML = rows.join("");

  events.forEach((event) => {
    const cell = gridEl.querySelector(`[data-day="${event.day}"][data-time="${event.start}"]`);
    if (!cell) return;
    const height = Math.max(46, (event.duration / 60) * 76);
    cell.innerHTML = `
      <article class="calendar-event ${event.className}" style="height: ${height}px">
        <strong>${escapeHtml(event.title)}</strong>
        <span>${event.start} / ${escapeHtml(event.meta)}</span>
      </article>
    `;
  });

  gridEl.querySelectorAll(".calendar-cell").forEach((cell) => {
    cell.addEventListener("click", () => {
      openModal({ day: cell.dataset.day, start: cell.dataset.time });
    });
  });
}

function clashFor(name, day, start, end) {
  const items = busyByPerson[name.toLowerCase()] ?? [];
  return items.find((item) => item.day === day && overlaps(start, end, minutes(item.start), minutes(item.end)));
}

function availabilityForCurrentForm() {
  const day = Number(daySelect.value);
  const start = minutes(startSelect.value);
  const end = start + Number(durationSelect.value);
  return attendeeNames().map((name) => ({
    name,
    clash: clashFor(name, day, start, end),
  }));
}

function findSuggestedTimes() {
  const day = Number(daySelect.value);
  const duration = Number(durationSelect.value);
  const people = attendeeNames();

  return suggestedTimesForPeople(day, duration, people);
}

function renderAvailability() {
  const people = attendeeNames();
  const availability = availabilityForCurrentForm();
  const clashes = availability.filter((item) => item.clash);
  const suggested = findSuggestedTimes();

  if (!people.length) {
    availabilityStatus.textContent = "Add invitees";
    availabilityStatus.className = "status-pill neutral";
    availabilityList.innerHTML = `<div class="empty-state">Add invitees to check availability.</div>`;
    suggestedTimesEl.innerHTML = `<button type="button" disabled>No invitees yet</button>`;
    return;
  }

  availabilityStatus.textContent = clashes.length ? `${clashes.length} clash${clashes.length > 1 ? "es" : ""}` : "Everyone free";
  availabilityStatus.className = `status-pill ${clashes.length ? "warning" : "success"}`;
  availabilityList.innerHTML = availability
    .map(
      (item) => `
        <div class="availability-row">
          <div>
            <strong>${escapeHtml(item.name)}</strong>
            <span>${item.clash ? escapeHtml(item.clash.title) : "Available"}</span>
          </div>
          <span class="${item.clash ? "busy" : "free"}">${item.clash ? "Busy" : "Free"}</span>
        </div>
      `,
    )
    .join("");

  suggestedTimesEl.innerHTML = suggested.length
    ? suggested
        .map((item) => `<button type="button" data-time="${item.slot}">${item.slot}</button>`)
        .join("")
    : `<button type="button" disabled>No clear slot today</button>`;

  suggestedTimesEl.querySelectorAll("[data-time]").forEach((button) => {
    button.addEventListener("click", () => {
      startSelect.value = button.dataset.time;
      renderAvailability();
    });
  });
}

function renderGlenLoading() {
  glenResult.classList.remove("hidden");
  glenAnalyzeButton.disabled = true;
  glenAnalyzeButton.textContent = "Analyzing";
  glenResult.innerHTML = `
    <div class="glen-loading">
      <span aria-hidden="true"></span>
      <div>
        <strong>Glen is checking the calendar context</strong>
        <p>Past meetings, typical attendees, urgency and availability.</p>
      </div>
    </div>
  `;
}

function renderMeetingContext(analysis) {
  const similar = analysis.similarMeetings.length
    ? analysis.similarMeetings
        .map((meeting) => `<li>${escapeHtml(meeting.title)} <span>${days[meeting.day].label} ${meeting.start}</span></li>`)
        .join("")
    : "<li>No close calendar match <span>Using objective only</span></li>";

  return `
    <div class="glen-context-grid">
      <section>
        <h5>Similar meetings</h5>
        <ul>${similar}</ul>
      </section>
      <section>
        <h5>Typical attendees</h5>
        <p>${escapeHtml(analysis.attendees.join(", "))}</p>
      </section>
      <section>
        <h5>Urgency</h5>
        <p>${escapeHtml(analysis.urgency.label)}${analysis.urgency.signals.length ? `: ${escapeHtml(analysis.urgency.signals.join(", "))}` : ""}</p>
      </section>
    </div>
  `;
}

function renderGlenResult(analysis) {
  const verdictClass = analysis.necessary ? "needed" : "skip";
  const verdict = analysis.necessary ? "Schedule this meeting" : "Use email instead";
  const action = analysis.necessary
    ? `
      <div class="glen-next-step">
        <button class="primary-button" data-glen-action="apply" type="button">Reapply suggestions</button>
        <span>Glen filled title, attendees, agenda, duration and first free slot.</span>
      </div>
    `
    : `
      <div class="glen-email-draft">
        <h5>Suggested email</h5>
        <pre>${escapeHtml(analysis.emailDraft)}</pre>
      </div>
      <div class="glen-next-step">
        <button class="primary-button" data-glen-action="email" type="button">Skip meeting</button>
        <span>Use the draft instead of sending an invite.</span>
      </div>
    `;

  glenResult.classList.remove("hidden");
  glenResult.innerHTML = `
    <div class="glen-verdict ${verdictClass}">
      <div>
        <span>Glen verdict</span>
        <strong>${verdict}</strong>
      </div>
      <b>${analysis.meetingScore}%</b>
    </div>
    ${renderMeetingContext(analysis)}
    <section class="glen-suggestions">
      <h5>${analysis.necessary ? "Things to improve" : "Why not a meeting"}</h5>
      <ul>
        ${analysis.issues.map((issue) => `<li>${escapeHtml(issue)}</li>`).join("")}
      </ul>
    </section>
    ${
      analysis.necessary
        ? `
          <section class="glen-suggestions">
            <h5>Suggested agenda</h5>
            <ul>${analysis.agenda.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
          </section>
          <div class="glen-slots">
            ${analysis.slots.length ? analysis.slots.map((item) => `<span>${item.slot}</span>`).join("") : "<span>No clear slot today</span>"}
          </div>
        `
        : action
    }
    ${analysis.necessary ? action : ""}
  `;
}

function applyGlenSuggestions(analysis, options = {}) {
  const firstSlot = analysis.slots[0]?.slot;
  titleInput.value = analysis.suggestedTitle;
  inviteesInput.value = analysis.attendees.join(", ");
  durationSelect.value = analysis.duration;
  if (firstSlot) startSelect.value = firstSlot;
  if (teamsToggle.checked) locationInput.value = "Microsoft Teams meeting";
  descriptionInput.value = [
    `Objective: ${analysis.objective}`,
    "",
    "Agenda:",
    ...analysis.agenda.map((item) => `- ${item}`),
  ].join("\n");
  renderAvailability();
  if (!options.silent) showToast("Glen suggestions applied");
}

function useGlenEmailDraft(analysis) {
  titleInput.value = `Email: ${analysis.suggestedTitle}`;
  descriptionInput.value = analysis.emailDraft;
  showToast("Meeting skipped. Email draft added to the form.");
}

function resetGlen() {
  window.clearTimeout(glenAnalysisTimer);
  latestGlenAnalysis = null;
  glenToggle.checked = false;
  glenWorkspace.classList.add("hidden");
  glenObjective.value = "";
  glenResult.classList.add("hidden");
  glenResult.innerHTML = "";
  glenAnalyzeButton.disabled = false;
  glenAnalyzeButton.textContent = "Ask Glen";
}

function runGlenAnalysis() {
  const objective = glenObjective.value.trim() || descriptionInput.value.trim() || titleInput.value.trim();
  if (!objective) {
    showToast("Add a meeting objective for Glen first");
    glenObjective.focus();
    return;
  }

  renderGlenLoading();
  window.clearTimeout(glenAnalysisTimer);
  glenAnalysisTimer = window.setTimeout(() => {
    latestGlenAnalysis = analyzeWithGlen(objective);
    glenAnalyzeButton.disabled = false;
    glenAnalyzeButton.textContent = "Ask Glen";
    if (latestGlenAnalysis.necessary) applyGlenSuggestions(latestGlenAnalysis, { silent: true });
    renderGlenResult(latestGlenAnalysis);
  }, 850);
}

function openModal(options = {}) {
  formEl.reset();
  resetGlen();
  titleInput.value = "";
  inviteesInput.value = "Maya, Jon";
  daySelect.value = String(options.day ?? 2);
  startSelect.value = options.start ?? "10:00";
  durationSelect.value = "30";
  teamsToggle.checked = true;
  locationInput.value = "Microsoft Teams meeting";
  descriptionInput.value = "";
  modalEl.classList.remove("hidden");
  renderAvailability();
  titleInput.focus();
}

function closeModal() {
  modalEl.classList.add("hidden");
}

function addMeetingFromForm() {
  const duration = Number(durationSelect.value);
  const start = startSelect.value;
  const title = titleInput.value.trim() || "Untitled meeting";
  const meta = teamsToggle.checked ? "Teams" : locationInput.value.trim() || "No location";
  events.push({
    day: Number(daySelect.value),
    start,
    duration,
    title,
    meta,
    attendees: attendeeNames(),
    className: teamsToggle.checked ? "event-purple" : "event-blue",
  });
  renderCalendar();
  closeModal();
  showToast(`Invite created: ${title}`);
}

newMeetingButton.addEventListener("click", () => openModal());
closeModalButton.addEventListener("click", closeModal);
cancelModalButton.addEventListener("click", closeModal);
modalEl.addEventListener("click", (event) => {
  if (event.target === modalEl) closeModal();
});

[inviteesInput, daySelect, startSelect, durationSelect].forEach((field) => {
  field.addEventListener("input", renderAvailability);
  field.addEventListener("change", renderAvailability);
});

teamsToggle.addEventListener("change", () => {
  locationInput.value = teamsToggle.checked ? "Microsoft Teams meeting" : "";
});

glenToggle.addEventListener("change", () => {
  glenWorkspace.classList.toggle("hidden", !glenToggle.checked);
  if (glenToggle.checked) {
    glenObjective.focus();
    return;
  }

  window.clearTimeout(glenAnalysisTimer);
  latestGlenAnalysis = null;
  glenObjective.value = "";
  glenResult.classList.add("hidden");
  glenResult.innerHTML = "";
  glenAnalyzeButton.disabled = false;
  glenAnalyzeButton.textContent = "Ask Glen";
});

glenAnalyzeButton.addEventListener("click", runGlenAnalysis);

glenClearButton.addEventListener("click", () => {
  window.clearTimeout(glenAnalysisTimer);
  latestGlenAnalysis = null;
  glenObjective.value = "";
  glenResult.classList.add("hidden");
  glenResult.innerHTML = "";
  glenAnalyzeButton.disabled = false;
  glenAnalyzeButton.textContent = "Ask Glen";
  glenObjective.focus();
});

glenResult.addEventListener("click", (event) => {
  const button = event.target.closest("[data-glen-action]");
  if (!button || !latestGlenAnalysis) return;

  if (button.dataset.glenAction === "apply") {
    applyGlenSuggestions(latestGlenAnalysis);
  }

  if (button.dataset.glenAction === "email") {
    useGlenEmailDraft(latestGlenAnalysis);
  }
});

document.querySelectorAll(".segmented-control button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segmented-control button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    showToast(`${button.textContent} view selected`);
  });
});

document.querySelectorAll(".toolbar > .ghost-button, .toolbar > .icon-button").forEach((button) => {
  button.addEventListener("click", () => {
    showToast(button.getAttribute("aria-label") || button.textContent.trim());
  });
});

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  addMeetingFromForm();
});

populateStartTimes();
renderCalendar();
renderAvailability();
