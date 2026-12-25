// Tries to break in: plays a stranger, a student, a classmate, and another teacher against firestore.rules, and checks that each
// one can do their own work and nothing else.
//   node tools/test-rules.mjs             every case
//   node tools/test-rules.mjs --mutate    also opens and shuts each line of the rules in turn. A case must notice every time.
// The rules are read by rules-eval.mjs, a small stand-in for Google's emulator. It tests the file in this repo: what is live is
// whatever was last published in the Firebase console.
import { readFileSync } from "node:fs"; import { parseRules, allowsOf, check, Time } from "./rules-eval.mjs";
const src = readFileSync(new URL("../firestore.rules", import.meta.url), "utf8"), R = parseRules(src), has = (w) => src.includes("match /" + w + "/");
const A = "csa", B = src.includes("'ml': ['ml']") ? "ml" : "whap", now = 1.8e12, MIN = 6e4, DAY = 864e5, ts = now;
const pw = (uid, email) => ({ uid, token: { email, email_verified: false, firebase: { sign_in_provider: "password", identities: {} } } });
const gh = (uid, id) => ({ uid, token: { firebase: { sign_in_provider: "github.com", identities: { "github.com": [id] } } } });
const P = { nobody: null, admin: gh("adm", 5401810), teacher: pw("tea", "t@s.org"), otherTeacher: pw("oth", "o@s.org"), sam: pw("sam", "Sam@s.org"), kim: pw("kim", "kim@s.org"), gina: gh("gina", 77), bob: pw("bob", "bob@s.org"), strangerGitHub: gh("sg", 999), strangerEmail: pw("se", "x@evil.org") };
const student = (email, courses, ghId = "") => ({ name: "N", email, ghId, login: "", courses });
const work = (sid, x = {}) => ({ sid, files: {}, ...x }), pair = (x = {}) => ({ course: A, sids: ["sam@s.org", "kim@s.org"], driver: "sam@s.org", prev: "", status: "on", changedAt: new Time(now - 9 * MIN), ...x });
const exam = (x = {}) => ({ courses: [A], deck: A, name: "Unit test", form: "A", opensAt: now - 10 * MIN, closesAt: now + 60 * MIN, minutes: 45, open: true, released: false, needCode: true, count: 5, total: 5, by: "T", ts, ...x });
const attempt = (e, sid, x = {}) => ({ exam: e, sid, name: "N", courses: [A], started: new Time(now - 5 * MIN), status: "in", answers: {}, exits: [], lockReason: "", screens: 1, code: "K7", unlocks: 0, extra: 0, ...x });
const db = {
  "teachers/t@s.org": { name: "T", courses: [A] }, "teachers/o@s.org": { name: "O", courses: [B] },
  "students/sam@s.org": student("sam@s.org", [A]), "students/kim@s.org": student("kim@s.org", [A]), "students/gina@s.org": student("gina@s.org", [A], "77"), "students/bob@s.org": student("bob@s.org", [B]), "students/two@s.org": student("two@s.org", [A, B]),
  "progress/sam@s.org": { d: 1 }, "progress/gina@s.org": { d: 1 }, "progress/bob@s.org": { d: 1 }, "progress/t-tea": { d: 1 }, "progress/old@s.org": { d: 1 },
  [`edits/${A}:1`]: { deck: A, item: "1", fields: {}, by: "T", ts }, [`assessments/a`]: { courses: [A], deck: A, name: "Q", date: "2027-01-12", topics: ["1"], by: "T", ts }, [`videos/${A}-q18`]: { yt: "abcdefghijk", course: A, by: "T", ts },
  "work/sam@s.org__q18": work("sam@s.org"), "work/kim@s.org__q18": work("kim@s.org", { pair: "p1" }), "work/kim@s.org__q19": work("kim@s.org"), "work/bob@s.org__q18": work("bob@s.org"), "work/sam@s.org__q18/log/1": { at: now, ev: [] },
  "pairs/p1": pair(), "pairs/p2": pair({ driver: "kim@s.org", prev: "sam@s.org", changedAt: new Time(now - 5e3) }), "pairs/p3": pair({ driver: "kim@s.org", prev: "sam@s.org", changedAt: new Time(now - 30e3) }), "pairs/p4": pair({ status: "done" }), "pairs/p1/live/code": { t: 1 }, "pairOf/sam@s.org": { pair: "p1" },
  "pytests/ml": { files: {}, open: false, ts }, "pytests/csa": { files: {}, open: true, ts },
  "exams/e1": exam(), "exams/late": exam({ opensAt: now - DAY, closesAt: now - 9e4 * 60 }), "exams/early": exam({ opensAt: now + DAY, closesAt: now + 2 * DAY }), "exams/off": exam({ open: false }), "exams/out": exam({ opensAt: now - 2 * DAY, closesAt: now - DAY, released: true, open: false }), "exams/some": exam({ needCode: false, assigned: true }), "exams/free": exam({ needCode: false }),
  "examSecrets/e1": { code: "K7" }, "examFor/some/to/kim@s.org": { ts }, [`examGroups/${A}`]: { A: [], B: [], ts },
  "examAttempts/e1__kim": attempt("e1", "kim@s.org"), "examAttempts/off__kim": attempt("off", "kim@s.org"), "examAttempts/out__kim": attempt("out", "kim@s.org", { status: "submitted" }), "examAttempts/free__kim": attempt("free", "kim@s.org", { status: "locked", exits: [1] }), "examAttempts/e1__gina": attempt("e1", "gina@s.org", { started: new Time(now - 48 * MIN) }), "examAttempts/some__gina": attempt("some", "gina@s.org", { status: "submitted" }),
  "examScores/e1__kim": { exam: "e1", courses: [A], s: 1 }, "examScores/out__kim": { exam: "out", courses: [A], s: 1 },
  "customForms/c": { courses: [A], deck: A, name: "F", mode: "exam", date: "", items: ["1"], by: "T", ts }, "ctMarks/sam@s.org": { wr: {}, by: "T", ts }, "ratings/tea": { items: {}, ts }, "cards/sam@s.org": { password: "p" }, "requests/999": { login: "a", name: "b", ts }, "users/sam": { d: 1 }, "users/adm": { d: 1 }, "roster/1": { d: 1 }, "secrets/x": { d: 1 },
};
for (const id of ["e1", "late", "early", "off", "out", "some", "free"]) { db["examItems/" + id] = { items: 1 }; db["examKeys/" + id] = { keys: 1 }; }

// who, may or may not, what, where, and the document they would leave there.
const C = [], yes = (who, op, path, write) => C.push({ who, op, path, write, want: true }), no = (who, op, path, write) => C.push({ who, op, path, write, want: false }), but = (path, x) => ({ ...db[path], ...x });
const each = (whos, f) => whos.split(" ").forEach(f), outsiders = "nobody strangerGitHub strangerEmail";

// The class list and who is a teacher
each("teacher admin", (w) => { yes(w, "get", "teachers/t@s.org"); yes(w, "get", "students/sam@s.org"); yes(w, "list", "students/bob@s.org"); });
yes("admin", "list", "teachers/t@s.org"); yes("admin", "create", "teachers/new@s.org", { courses: [A] }); yes("admin", "delete", "teachers/t@s.org");
each("teacher sam strangerGitHub nobody", (w) => { no(w, "list", "teachers/t@s.org"); no(w, "create", "teachers/x@evil.org", { courses: [A] }); no(w, "update", "teachers/t@s.org", { courses: [A, B] }); });
no("strangerEmail", "create", "teachers/x@evil.org", { courses: [A] }); no("otherTeacher", "get", "teachers/t@s.org");
yes("sam", "get", "students/sam@s.org"); yes("sam", "list", "students/sam@s.org"); yes("gina", "get", "students/gina@s.org");
each("sam bob " + outsiders, (w) => { no(w, "get", "students/kim@s.org"); no(w, "list", "students/kim@s.org"); no(w, "delete", "students/kim@s.org"); });
no("sam", "update", "students/sam@s.org", student("sam@s.org", [A, B])); no("sam", "create", "students/new@s.org", student("new@s.org", [A])); no("strangerEmail", "create", "students/x@evil.org", student("x@evil.org", [A]));
yes("teacher", "create", "students/new@s.org", student("new@s.org", [A])); no("teacher", "create", "students/new@s.org", student("new@s.org", [B])); no("teacher", "create", "students/new@s.org", { ...student("new@s.org", [A]), extra: 1 }); no("teacher", "create", "students/new@s.org", student("New@s.org", [A]));
yes("teacher", "update", "students/two@s.org", student("two@s.org", [B])); no("teacher", "update", "students/two@s.org", student("two@s.org", [A])); no("teacher", "update", "students/bob@s.org", student("bob@s.org", []));
yes("teacher", "delete", "students/sam@s.org"); no("teacher", "delete", "students/two@s.org"); yes("admin", "delete", "students/two@s.org");

// Progress
each("sam teacher admin", (w) => yes(w, "get", "progress/sam@s.org")); yes("gina", "get", "progress/gina@s.org"); yes("sam", "update", "progress/sam@s.org", { d: 2 }); yes("kim", "create", "progress/kim@s.org", { d: 1 });
each("kim bob otherTeacher " + outsiders, (w) => { no(w, "get", "progress/sam@s.org"); no(w, "update", "progress/sam@s.org", { d: 0 }); no(w, "delete", "progress/sam@s.org"); });
no("sam", "update", "progress/sam@s.org", { d: "x".repeat(400001) }); no("sam", "delete", "progress/sam@s.org"); no("sam", "create", "progress/new@s.org", {}); yes("teacher", "delete", "progress/sam@s.org"); yes("admin", "delete", "progress/old@s.org"); no("teacher", "delete", "progress/bob@s.org");
yes("teacher", "get", "progress/t-tea"); yes("teacher", "update", "progress/t-tea", { d: 2 }); each("sam otherTeacher " + outsiders, (w) => { no(w, "get", "progress/t-tea"); no(w, "update", "progress/t-tea", { d: 2 }); });

// What teachers publish
for (const p of [`edits/${A}:1`, "assessments/a", `videos/${A}-q18`, "exams/e1"]) { yes("sam", "get", p); yes("sam", "list", p); no("nobody", "get", p); yes("teacher", "delete", p); yes("teacher", "update", p, db[p]); each("sam otherTeacher strangerGitHub nobody", (w) => { no(w, "update", p, db[p]); no(w, "delete", p); }); }
yes("teacher", "create", `edits/${A}:2`, { deck: A, item: "2", fields: {}, answer: 1, hidden: false, by: "T", ts }); no("teacher", "create", `edits/${A}:2`, { deck: A, item: "3", fields: {}, by: "T", ts }); no("teacher", "create", `edits/${B}:2`, { deck: B, item: "2", fields: {}, by: "T", ts }); no("sam", "create", `edits/${A}:2`, { deck: A, item: "2", fields: {}, by: "S", ts });
yes("teacher", "create", "assessments/b", db["assessments/a"]); no("teacher", "create", "assessments/b", but("assessments/a", { courses: [A, B] })); no("teacher", "create", "assessments/b", but("assessments/a", { date: "soon" })); no("sam", "create", "assessments/b", db["assessments/a"]); no("otherTeacher", "update", "assessments/a", but("assessments/a", { courses: [B] }));
yes("teacher", "create", `videos/${A}-q19`, { yt: "abcdefghijk", course: A, by: "T", ts }); no("teacher", "create", `videos/${A}-q19`, { yt: "javascript:", course: A, by: "T", ts }); no("teacher", "create", `videos/${B}-q19`, { yt: "abcdefghijk", course: B, by: "T", ts });

// Work in the editor, and the log of what was typed
each("sam teacher admin", (w) => { yes(w, "get", "work/sam@s.org__q18"); yes(w, "get", "work/sam@s.org__q18/log/1"); }); yes("sam", "update", "work/sam@s.org__q18", work("sam@s.org")); yes("sam", "create", "work/sam@s.org__q20", work("sam@s.org")); yes("teacher", "create", "work/t-tea__q18", work("t-tea"));
each("bob otherTeacher " + outsiders, (w) => { no(w, "get", "work/sam@s.org__q18"); no(w, "get", "work/sam@s.org__q18/log/1"); no(w, "update", "work/sam@s.org__q18", work("sam@s.org")); no(w, "create", "work/sam@s.org__q18/log/2", { at: now, ev: [] }); });
no("kim", "get", "work/sam@s.org__q18"); no("sam", "create", "work/sam@s.org__q20", work("kim@s.org")); no("sam", "create", "work/kim@s.org__q20", work("kim@s.org")); no("sam", "update", "work/sam@s.org__q18", work("sam@s.org", { x: "x".repeat(500001) }));
yes("sam", "create", "work/sam@s.org__q18/log/2", { at: now, ev: [], start: 1 }); no("sam", "create", "work/sam@s.org__q18/log/2", { at: now - 2 * DAY, ev: [] }); no("sam", "create", "work/sam@s.org__q18/log/2", { at: now, ev: [], x: 1 });
each("sam teacher admin", (w) => { no(w, "update", "work/sam@s.org__q18/log/1", { at: now, ev: [] }); no(w, "delete", "work/sam@s.org__q18/log/1"); no(w, "delete", "work/sam@s.org__q18"); });

if (has("pairs")) { const live = "pairs/p1/live/";
  each("sam kim teacher", (w) => { yes(w, "get", "pairs/p1"); yes(w, "get", live + "code"); }); each("bob gina " + outsiders, (w) => { no(w, "get", "pairs/p1"); no(w, "get", live + "code"); no(w, "update", live + "code", { t: 2 }); no(w, "update", "pairs/p1", pair({ changedAt: new Time(now) })); });
  yes("teacher", "list", "pairs/p1"); no("sam", "list", "pairs/p1"); const nu = { changedAt: new Time(now) }; yes("teacher", "create", "pairs/p9", pair(nu)); yes("teacher", "update", "pairs/p1", pair(nu)); no("teacher", "create", "pairs/p9", pair()); no("otherTeacher", "create", "pairs/p9", pair(nu)); no("teacher", "create", "pairs/p9", pair({ ...nu, driver: "bob@s.org" })); no("kim", "update", "pairs/p1", pair({ ...nu, driver: "kim@s.org" }));
  yes("sam", "update", live + "code", { t: 2 }); no("kim", "update", live + "code", { t: 2 }); yes("kim", "update", live + "kim@s.org", { t: 2 }); no("kim", "update", live + "sam@s.org", { t: 2 }); yes("sam", "create", "pairs/p2/live/code", { t: 2 }); no("sam", "create", "pairs/p3/live/code", { t: 2 }); no("sam", "create", "pairs/p4/live/code", { t: 2 });
  yes("sam", "get", "pairOf/sam@s.org"); no("kim", "get", "pairOf/sam@s.org"); yes("teacher", "update", "pairOf/sam@s.org", { pair: "" }); no("sam", "update", "pairOf/sam@s.org", { pair: "" }); no("otherTeacher", "update", "pairOf/sam@s.org", { pair: "" });
  const k = "work/kim@s.org__q18", kp = work("kim@s.org", { pair: "p1" }); yes("sam", "get", k); yes("sam", "update", k, kp); no("sam", "update", k, work("kim@s.org", { pair: "p2" })); no("sam", "update", "work/kim@s.org__q19", kp); no("sam", "get", "work/kim@s.org__q19"); no("gina", "update", k, kp); yes("sam", "create", k + "/log/2", { at: now, ev: [] }); no("gina", "create", k + "/log/2", { at: now, ev: [] });
}
if (has("pytests")) { const t = { files: {}, open: true, ts }; yes("sam", "get", "pytests/csa"); each("sam bob " + outsiders, (w) => { no(w, "get", "pytests/ml"); no(w, "update", "pytests/ml", t); }); yes("otherTeacher", "get", "pytests/ml"); yes("otherTeacher", "update", "pytests/ml", t); no("teacher", "update", "pytests/ml", t); no("teacher", "get", "pytests/ml"); no("nobody", "get", "pytests/csa"); }
if (has("customForms")) { const f = "customForms/c"; yes("sam", "get", f); no("nobody", "get", f); yes("teacher", "create", "customForms/d", db[f]); yes("teacher", "update", f, db[f]); yes("teacher", "delete", f); no("teacher", "create", "customForms/d", but(f, { mode: "x" })); each("sam otherTeacher strangerGitHub nobody", (w) => { no(w, "create", "customForms/d", db[f]); no(w, "update", f, db[f]); no(w, "delete", f); }); no("otherTeacher", "update", f, but(f, { courses: [B] })); }
if (has("ctMarks")) { const f = "ctMarks/sam@s.org"; yes("sam", "get", f); yes("teacher", "update", f, db[f]); each("kim bob otherTeacher " + outsiders, (w) => { no(w, "get", f); no(w, "update", f, db[f]); }); no("sam", "update", f, db[f]); }
if (has("ratings")) { const f = "ratings/tea"; yes("teacher", "get", f); yes("teacher", "update", f, db[f]); each("sam otherTeacher admin nobody", (w) => { no(w, "get", f); no(w, "update", f, db[f]); }); no("sam", "create", "ratings/sam", db[f]); }

// Official exams
yes("teacher", "create", "exams/n", exam()); no("teacher", "create", "exams/n", exam({ courses: [B] })); no("teacher", "create", "exams/n", exam({ closesAt: 1 })); no("sam", "create", "exams/n", exam()); no("otherTeacher", "update", "exams/e1", exam({ courses: [B] }));
for (const k of ["examItems", "examKeys", "examSecrets"]) { yes("teacher", "get", k + "/e1"); yes("teacher", "update", k + "/e1", { x: 1 }); each("kim sam otherTeacher " + outsiders, (w) => { no(w, "update", k + "/e1", { x: 1 }); if (!(w === "kim" && k === "examItems")) no(w, "get", k + "/e1"); }); }
yes("kim", "get", "examItems/e1"); no("kim", "get", "examItems/off"); yes("kim", "get", "examItems/out"); no("sam", "get", "examItems/out"); yes("kim", "get", "examKeys/out"); no("sam", "get", "examKeys/out"); no("kim", "get", "examSecrets/out");
const begin = (e, sid, x) => attempt(e, sid, { started: new Time(now), ...x });
yes("sam", "create", "examAttempts/e1__sam", begin("e1", "sam@s.org"));
for (const x of [{ code: "wrong" }, { code: undefined }, { extra: 60 }, { unlocks: 1 }, { status: "submitted" }, { started: new Time(now + DAY) }, { started: new Time(now - MIN) }, { sid: "kim@s.org" }, { courses: [B] }, { score: 5 }]) no("sam", "create", "examAttempts/e1__sam", JSON.stringify(x) === "{}" ? (({ code, ...d }) => d)(begin("e1", "sam@s.org")) : begin("e1", "sam@s.org", x));
no("sam", "create", "examAttempts/e1__kim2", begin("e1", "sam@s.org")); for (const e of ["late", "early", "off", "out"]) no("sam", "create", `examAttempts/${e}__sam`, begin(e, "sam@s.org")); no("bob", "create", "examAttempts/e1__bob", begin("e1", "bob@s.org")); each("strangerGitHub strangerEmail nobody", (w) => no(w, "create", "examAttempts/e1__" + (P[w]?.uid || ""), begin("e1", "sam@s.org")));
if (has("examFor")) { no("sam", "create", "examAttempts/some__sam", begin("some", "sam@s.org")); const f = "examFor/some/to/kim@s.org"; yes("kim", "get", f); no("sam", "get", f); yes("teacher", "list", f); no("kim", "list", f); yes("teacher", "create", "examFor/some/to/sam@s.org", { ts }); yes("teacher", "delete", f); each("sam otherTeacher nobody", (w) => { no(w, "create", "examFor/some/to/sam@s.org", { ts }); no(w, "delete", f); });
  const g = `examGroups/${A}`; yes("teacher", "get", g); yes("teacher", "update", g, db[g]); each("sam otherTeacher nobody", (w) => { no(w, "get", g); no(w, "update", g, db[g]); }); }
const mine = "examAttempts/e1__kim", saved = new Time(now), save = (x, p = mine) => but(p, { saved, ...x });
yes("kim", "get", mine); yes("teacher", "get", mine); yes("teacher", "list", mine); each("sam " + outsiders, (w) => { no(w, "get", mine); no(w, "list", mine); no(w, "update", mine, save({ answers: { 1: 2 } })); no(w, "delete", mine); }); no("kim", "list", mine); no("kim", "delete", mine); yes("teacher", "delete", mine); no("otherTeacher", "delete", mine);
yes("kim", "update", mine, save({ answers: { 1: 2 } })); yes("kim", "update", mine, save({ status: "submitted", submittedAt: saved })); yes("kim", "update", mine, save({ status: "locked", exits: [1], lockReason: "left" }));
for (const x of [{ extra: 30 }, { started: saved }, { unlocks: 1 }, { sid: "sam@s.org" }, { status: "graded" }, { saved: new Time(1) }, { status: "submitted" }]) no("kim", "update", mine, save(x));
const locked = "examAttempts/free__kim"; no("kim", "update", locked, save({ status: "in" }, locked)); no("kim", "update", locked, save({ answers: { 1: 1 } }, locked)); no("kim", "update", locked, save({ exits: [] }, locked)); yes("kim", "update", locked, save({ exits: [1, 2], lockReason: "again" }, locked)); yes("teacher", "update", locked, but(locked, { status: "in", unlocks: 1 })); no("otherTeacher", "update", locked, but(locked, { status: "in" })); no("teacher", "update", mine, but(mine, { answers: { 1: 1 } }));
no("gina", "update", "examAttempts/e1__gina", save({ answers: { 1: 2 } }, "examAttempts/e1__gina")); no("gina", "update", "examAttempts/some__gina", save({ answers: { 1: 2 } }, "examAttempts/some__gina"));
yes("kim", "get", "examScores/out__kim"); no("kim", "get", "examScores/e1__kim"); yes("teacher", "get", "examScores/e1__kim"); yes("teacher", "list", "examScores/e1__kim"); yes("teacher", "create", "examScores/e1__sam", { exam: "e1", courses: [A] }); yes("teacher", "delete", "examScores/e1__kim"); each("sam " + outsiders, (w) => { no(w, "get", "examScores/out__kim"); no(w, "list", "examScores/out__kim"); no(w, "update", "examScores/out__kim", { exam: "out", courses: [A], s: 9 }); no(w, "delete", "examScores/out__kim"); }); no("kim", "update", "examScores/out__kim", { exam: "out", courses: [A], s: 9 });

// Everything else
yes("teacher", "get", "cards/sam@s.org"); yes("teacher", "update", "cards/sam@s.org", { password: "q" }); each("sam " + outsiders, (w) => { no(w, "get", "cards/sam@s.org"); no(w, "update", "cards/sam@s.org", { password: "q" }); });
const ask = { login: "a", name: "b", ts }; yes("strangerGitHub", "update", "requests/999", ask); no("strangerGitHub", "create", "requests/998", ask); no("strangerGitHub", "update", "requests/999", { ...ask, courses: [A] }); no("strangerEmail", "create", "requests/se", ask); yes("teacher", "get", "requests/999"); yes("teacher", "delete", "requests/999"); each("sam strangerGitHub nobody", (w) => { no(w, "get", "requests/999"); no(w, "delete", "requests/999"); });
yes("sam", "get", "users/sam"); yes("admin", "get", "users/sam"); no("kim", "get", "users/sam"); no("sam", "update", "users/sam", {}); yes("admin", "get", "roster/1"); each("teacher sam nobody", (w) => no(w, "get", "roster/1"));
each("admin teacher sam nobody", (w) => { no(w, "get", "secrets/x"); no(w, "create", "secrets/y", { a: 1 }); });

const ask1 = (c, r = R) => check(r, { db, auth: P[c.who], op: c.op, path: c.path, write: c.write, now }), wrong = C.filter((c) => ask1(c) !== c.want);
for (const c of wrong) console.log(`  FAIL: ${c.who} ${c.want ? "could not" : "could"} ${c.op} ${c.path} ${c.write ? JSON.stringify(c.write).slice(0, 140) : ""}`);
console.log(`security rules: ${C.length - wrong.length} of ${C.length} passed`); process.exitCode = wrong.length ? 1 : 0;
if (process.argv.includes("--mutate")) { let missed = 0; const all = allowsOf(R.root);
  all.forEach((al, k) => { for (const force of [true, false]) { al.force = force; if (!C.some((c) => ask1(c) !== c.want)) { missed++; console.log(`  nothing notices when allow ${k + 1} (${al.ops}) is always ${force}`); } } delete al.force; });
  console.log(`lines opened or shut: ${all.length * 2 - missed} of ${all.length * 2} noticed`); }
