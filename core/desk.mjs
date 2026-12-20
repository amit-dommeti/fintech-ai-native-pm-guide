const day = 86400000;
export const key = "fintech-field-guide.v1";
export const fresh = () => ({
  lessons: [],
  labs: [],
  cases: [],
  marks: [],
  cards: {},
  last: "",
  lessonMode: "",
  pace: 3,
  path: "all",
});
export function hydrate(parsed, valid) {
  const state = fresh();
  if (!parsed || typeof parsed !== "object") return state;
  for (const group of ["lessons", "cases", "labs", "marks"]) {
    const allow = valid[group === "marks" ? "lessons" : group];
    if (Array.isArray(parsed[group]))
      state[group] = [
        ...new Set(parsed[group].filter((x) => allow.includes(x))),
      ];
  }
  if (valid.lessons.includes(parsed.last)) state.last = parsed.last;
  if (state.last && ["core", "start"].includes(parsed.lessonMode))
    state.lessonMode = parsed.lessonMode;
  if ([1, 2, 3, 6].includes(parsed.pace)) state.pace = parsed.pace;
  if (valid.paths.includes(parsed.path)) state.path = parsed.path;
  for (const [id, value] of Object.entries(parsed.cards || {})) {
    if (
      !valid.cards.includes(id) ||
      !Number.isSafeInteger(value?.due) ||
      value.due < 0 ||
      value.due > 8640000000000000
    )
      continue;
    if (![0, 1, 2, 3, 4].includes(value.box)) continue;
    state.cards[id] = { due: value.due, box: value.box };
  }
  return state;
}
export function schedule(previous, known, now = Date.now()) {
  const box = known ? Math.min((previous?.box || 0) + 1, 4) : 0;
  return { box, due: now + [0, 1, 3, 7, 21][box] * day };
}
export function dueCards(cards, state, now = Date.now()) {
  return cards.filter(
    (c) =>
      state.lessons.includes(c.lesson) &&
      (!state.cards[c.id] || state.cards[c.id].due <= now),
  );
}
export function findLessons(lessons, query) {
  const words = query.trim().toLowerCase().split(/\s+/);
  return lessons.filter((l) => {
    const text = [
      l.topic,
      l.intro,
      l.why,
      l.title,
      l.summary,
      ...l.terms.flat(),
      ...l.sections.map((s) => s.heading + " " + s.body),
      l.example.title,
      l.example.body,
    ]
      .join(" ")
      .toLowerCase();
    return words.every((w) => text.includes(w));
  });
}
export function forTrack(lessons, track) {
  if (track === "all") return lessons;
  if (track === "core") return lessons.filter((l) => l.level === "core");
  return lessons.filter((l) => l.id.split("-")[0] === track);
}
export function plan(lessons, track, perWeek) {
  if (!Number.isInteger(perWeek) || perWeek < 1)
    throw Error("Expected a positive pace.");
  const items = forTrack(lessons, track);
  const weeks = [];
  for (let i = 0; i < items.length; i += perWeek)
    weeks.push(items.slice(i, i + perWeek));
  return weeks;
}
export function escapeText(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
export function download(filename, text, type = "text/markdown") {
  const url = URL.createObjectURL(
    new Blob([text], { type: type + ";charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
