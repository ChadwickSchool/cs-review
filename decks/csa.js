// AP Computer Science A, Chadwick, F Block, spring 2027.
// Review: Units 1 to 4 (decks/csa-u1 to csa-u4). Practice tests: decks/csa-year and csa-u2/mocks-*. No question is in both.
// Every block of Java was compiled and run with Java 21 (tools/verify-java.mjs).
// In a multiple-choice item the right choice is always written first; the site shuffles them.
import reviewU1a from "./csa-u1/review-a.js";
import reviewU1b from "./csa-u1/review-b.js";
import reviewU1c from "./csa-u1/review-c.js";
import reviewU2a from "./csa-u2/review-a.js";
import reviewU2b from "./csa-u2/review-b.js";
import reviewU2c from "./csa-u2/review-c.js";
import reviewU2d from "./csa-u2/review-d.js";
import reviewU2frq from "./csa-u2/review-frq.js";
import reviewU2pm from "./csa-u2/review-pm.js";
import reviewU2wu from "./csa-u2/review-wu.js";
import reviewU3 from "./csa-u3/review.js";
import reviewU4a from "./csa-u4/review-a.js";
import reviewU4b from "./csa-u4/review-b.js";
import reviewU4c from "./csa-u4/review-c.js";
import q1q2 from "./csa-year/q1-q2.js";
import u1 from "./csa-year/u1.js";
import q3q4 from "./csa-year/q3-q4.js";
import mocks1 from "./csa-u2/mocks-1.js";
import mocks2 from "./csa-u2/mocks-2.js";
import mocks4 from "./csa-u2/mocks-4.js";
import cr from "./csa-year/cr.js";
import cfr from "./csa-year/cfr.js";
import ps from "./csa-year/ps.js";
import pm2 from "./csa-year/pm2.js";
import mt from "./csa-year/mt.js";
import mtc from "./csa-year/mtc.js";
import u3 from "./csa-year/u3.js";
import u4a from "./csa-year/u4a.js";
import u4 from "./csa-year/u4.js";
import apa from "./csa-year/apa.js";
import apb from "./csa-year/apb.js";
import { CSA_TESTS } from "../course/schedule.js";

// ---------------------------------------------------------------- the calendar: test dates are in course/schedule.js
// The countdown on Home shows the next of these. Tests can also be added on the Class tab, with no change to this file.
const DATES = CSA_TESTS.map(({ name, date, note }) => ({ name: "The " + name + (/^Grade/.test(note || "") ? ` (${note.toLowerCase()})` : ""), date }));
// A topic's review questions stay out of review until its date, so nothing is practiced before it is taught.
// These follow the plan for F Block, spring 2027.
const OPENS = {
  arrays: "2027-01-21",
  arraylist: "2027-02-01",
  search: "2027-02-16", twod: "2027-02-22",
  files: "2027-03-04", recursion: "2027-03-15",
};
// Practice tests by group. past: the unit is finished, so the group is listed under Earlier this year.
const GROUPS = [
  { name: "Unit 3 Test: Class Creation", date: "2027-01-12", ids: /^(u3|q6|q7)/ },
  { name: "Arrays Quiz", date: "2027-01-28", ids: /^q8/ },
  { name: "Arrays, ArrayList, Searching, and Sorting Test", date: "2027-02-25", ids: /^c4/ },
  { name: "Unit 4 Test: Data Collections", date: "2027-03-11", ids: /^u4/ },
  { name: "AP Practice Exam A", date: "2027-04-12", ids: /^apa/ },
  { name: "AP Practice Exam B", date: "2027-05-11", ids: /^apb/ },
  { name: "Units 1 and 2 together", past: true, ids: /^(ps|pm2|mt|cr|cfr)/ },
  { name: "Unit 2: Selection and Iteration", past: true, ids: /^(u2|q3|q4|q5)/ },
  { name: "Unit 1: Using Objects and Methods", past: true, ids: /^(u1|q1|q2)/ },
];
const NAMES = {
  q6: "Writing Classes Quiz", q7: "Static and Scope Quiz", q8: "Arrays Quiz", c4: "Unit 4 Checkpoint", q1: "Types and Output Quiz", q2: "Arithmetic and Casting Quiz",
  q3: "if and Boolean Logic Quiz", q4: "Loops Quiz", q5: "String Algorithms Quiz", ps: "AP Practice Section", pm2: "Free Response Practice",
};
const MIXED = { mta: "Units 1 and 2 Practice Test A", mtb: "Units 1 and 2 Practice Test B", mtc: "Units 1 and 2 Practice Test C", cr1: "Multiple Choice Review", cfr1: "Free Response Review" };
const nameOf = (f) => MIXED[f.id] || (NAMES[f.id.slice(0, -1)] ? `${NAMES[f.id.slice(0, -1)]} ${f.id.slice(-1).toUpperCase()}` : f.name);

// Unit 3 has four skills here, by topic, so a student can see which part of the unit needs work.
const U3 = { "3.1": "design3", "3.2": "design3", "3.6": "refs", "3.7": "static", "3.8": "scope", "3.9": "scope" };
const skillFor = (it) => (it.skill === "classes" ? { ...it, skill: U3[it.topic] || "classes" } : it.type === "code" && /^3\./.test(it.topic || "") ? { ...it, skill: "frq3" } : it);

const allForms = [q1q2, u1, q3q4, mocks1, mocks2, mocks4, cr, cfr, ps, pm2, mt, mtc, u3, u4a, u4, apa, apb].flatMap((m) => m.forms);
const forms = GROUPS.flatMap((g) => allForms.filter((f) => g.ids.test(f.id)).map((f) => {
  const { date, past, ...rest } = f;
  const items = f.items.map(skillFor);
  // 1 point per multiple choice, 1 per rubric row
  return { ...rest, name: nameOf(f), short: nameOf(f).replace(/Practice (Test|Exam)? ?/, ""), group: g.name, ...(g.date ? { date: g.date } : {}), ...(g.past ? { past: true } : {}), items,
    total: items.reduce((t, it) => t + (it.type === "code" ? it.rows.length : 1), 0) };
}));

const BOOK = "https://runestone.academy/ns/books/published/csawesome2/";

export default {
  id: "csa",
  course: "AP Computer Science A",
  title: "Units 1 to 4",
  dates: DATES,
  // After a practice test, each topic missed links to its lesson in CSAwesome 2 (the free public book).
  guide: {
    "1.1": { name: "Algorithms, Programming, and Compilers", url: BOOK + "topic-1-1-intro-algorithms.html" },
    "1.2": { name: "Variables and Data Types", url: BOOK + "topic-1-2-variables.html" },
    "1.3": { name: "Expressions and Output", url: BOOK + "topic-1-3-expressions.html" },
    "1.4": { name: "Assignment and Input", url: BOOK + "topic-1-4-assignment.html" },
    "1.5": { name: "Casting and Ranges of Values", url: BOOK + "topic-1-5-casting.html" },
    "1.6": { name: "Compound Assignment Operators", url: BOOK + "topic-1-6-compound-operators.html" },
    "1.7": { name: "APIs and Libraries", url: BOOK + "topic-1-7-APIs-and-libraries.html" },
    "1.8": { name: "Comments and Preconditions", url: BOOK + "topic-1-8-comments.html" },
    "1.9": { name: "Method Signatures", url: BOOK + "topic-1-9-method-signatures.html" },
    "1.10": { name: "Calling Class Methods", url: BOOK + "topic-1-10-calling-class-methods.html" },
    "1.11": { name: "The Math Class", url: BOOK + "topic-1-11-Math.html" },
    "1.12": { name: "Objects: Instances of Classes", url: BOOK + "topic-1-12-objects.html" },
    "1.13": { name: "Creating Objects: Constructors", url: BOOK + "topic-1-13-constructors.html" },
    "1.14": { name: "Calling Instance Methods", url: BOOK + "topic-1-14-calling-instance-methods.html" },
    "1.15": { name: "Strings", url: BOOK + "topic-1-15-strings.html" },
    "2.1": { name: "Algorithms with Selection and Repetition", url: BOOK + "topic-2-1-algorithms.html" },
    "2.2": { name: "Boolean Expressions", url: BOOK + "topic-2-2-booleans.html" },
    "2.3": { name: "if Statements", url: BOOK + "topic-2-3-ifs.html" },
    "2.4": { name: "Nested if Statements", url: BOOK + "topic-2-4-nested-ifs.html" },
    "2.5": { name: "Compound Boolean Expressions", url: BOOK + "topic-2-5-compound-ifs.html" },
    "2.6": { name: "Comparing Boolean Expressions", url: BOOK + "topic-2-6-comparing-booleans.html" },
    "2.7": { name: "while Loops", url: BOOK + "topic-2-7-while-loops.html" },
    "2.8": { name: "for Loops", url: BOOK + "topic-2-8-for-loops.html" },
    "2.9": { name: "Selection and Iteration Algorithms", url: BOOK + "topic-2-9-loop-algorithms.html" },
    "2.10": { name: "String Algorithms", url: BOOK + "topic-2-10-strings-loops.html" },
    "2.11": { name: "Nested Iteration", url: BOOK + "topic-2-11-nested-loops.html" },
    "2.12": { name: "Informal Run-Time Analysis", url: BOOK + "topic-2-12-loop-analysis.html" },
    "3.1": { name: "Abstraction and Program Design", url: BOOK + "topic-3-1-abstraction.html" },
    "3.2": { name: "Impact of Program Design", url: BOOK + "topic-3-2-impacts.html" },
    "3.3": { name: "Anatomy of a Class", url: BOOK + "topic-3-3-anatomy-of-class.html" },
    "3.4": { name: "Constructors", url: BOOK + "topic-3-4-constructors.html" },
    "3.5": { name: "Methods: How to Write Them", url: BOOK + "topic-3-5-methods.html" },
    "3.6": { name: "Methods: Passing and Returning References", url: BOOK + "topic-3-6-methods-references.html" },
    "3.7": { name: "Class Variables and Methods", url: BOOK + "topic-3-7-static-vars-methods.html" },
    "3.8": { name: "Scope and Access", url: BOOK + "topic-3-8-scope-access.html" },
    "3.9": { name: "The this Keyword", url: BOOK + "topic-3-9-this.html" },
    "4.1": { name: "Ethical and Social Issues Around Data Collection", url: BOOK + "topic-4-1-data-ethics.html" },
    "4.2": { name: "Introduction to Using Data Sets", url: BOOK + "topic-4-2-data-sets.html" },
    "4.3": { name: "Array Creation and Access", url: BOOK + "topic-4-3-array-basics.html" },
    "4.4": { name: "Array Traversals", url: BOOK + "topic-4-4-array-traversal.html" },
    "4.5": { name: "Array Algorithms", url: BOOK + "topic-4-5-array-algorithms.html" },
    "4.6": { name: "Using Text Files", url: BOOK + "topic-4-6-input-files.html" },
    "4.7": { name: "Wrapper Classes", url: BOOK + "topic-4-7-wrapper-classes.html" },
    "4.8": { name: "ArrayList Methods", url: BOOK + "topic-4-8-arraylists.html" },
    "4.9": { name: "ArrayList Traversals", url: BOOK + "topic-4-9-arraylist-traversal.html" },
    "4.10": { name: "ArrayList Algorithms", url: BOOK + "topic-4-10-arraylist-algorithms.html" },
    "4.11": { name: "2D Array Creation and Access", url: BOOK + "topic-4-11-2Darrays.html" },
    "4.12": { name: "2D Array Traversals", url: BOOK + "topic-4-12-2Darray-traversal.html" },
    "4.13": { name: "2D Array Algorithms", url: BOOK + "topic-4-13-2Darray-algorithms.html" },
    "4.14": { name: "Searching Algorithms", url: BOOK + "topic-4-14-searching.html" },
    "4.15": { name: "Sorting Algorithms", url: BOOK + "topic-4-15-sorting.html" },
    "4.16": { name: "Recursion", url: BOOK + "topic-4-16-recursion.html" },
    "4.17": { name: "Recursive Searching and Sorting", url: BOOK + "topic-4-17-recursive-search-sort.html" },
  },
  lang: "java",
  typeNames: { mcq: "Code reading", output: "Type the output", code: "Free response" },
  focus: [
    { id: "unit3", name: "Unit 3: Class Creation", skills: ["classes", "refs", "static", "scope", "design3", "frq3"] },
    { id: "unit4", name: "Unit 4: Data Collections", skills: ["arrays", "arraylist", "search", "twod", "files", "recursion"] },
    { id: "unit1", name: "Unit 1: Using Objects and Methods", skills: ["types", "arith", "objects"] },
    { id: "unit2", name: "Unit 2: Selection and Iteration", skills: ["design", "bool", "if", "while", "for", "algo", "string", "nested", "runtime", "frq"] },
    { id: "mc", name: "Multiple choice", types: ["mcq"] },
    { id: "fr", name: "Free response", types: ["code"], size: 3 },
  ],
  skills: [
    { id: "classes", name: "Writing classes: variables, constructors, methods", from: "3.3 to 3.5", short: "Classes" },
    { id: "refs", name: "Passing and returning objects", from: "3.6", short: "Objects as parameters" },
    { id: "static", name: "Class variables and methods", from: "3.7", short: "static" },
    { id: "scope", name: "Scope and this", from: "3.8, 3.9", short: "Scope" },
    { id: "design3", name: "Program design and its impact", from: "3.1, 3.2", short: "Design" },
    { id: "frq3", name: "Writing a whole class", from: "Free response 2", short: "Class FRQ" },
    { id: "arrays", name: "Arrays", from: "4.3 to 4.5", short: "Arrays" },
    { id: "arraylist", name: "ArrayList", from: "4.7 to 4.10", short: "ArrayList" },
    { id: "search", name: "Searching and sorting", from: "4.14, 4.15, 4.17", short: "Search" },
    { id: "twod", name: "2D arrays", from: "4.11 to 4.13", short: "2D" },
    { id: "files", name: "Text files and data sets", from: "4.1, 4.2, 4.6", short: "Files" },
    { id: "recursion", name: "Recursion tracing", from: "4.16, 4.17", short: "Recursion" },
    { id: "types", name: "Types, output, and concatenation", from: "1.1 to 1.4", short: "Types" },
    { id: "arith", name: "Arithmetic and casting", from: "1.5, 1.6", short: "Arith." },
    { id: "objects", name: "Objects, methods, String and Math", from: "1.7 to 1.15", short: "Objects" },
    { id: "design", name: "Algorithms with selection and repetition", from: "2.1", short: "Steps" },
    { id: "bool", name: "Boolean expressions", from: "2.2, 2.5, 2.6", short: "Boolean" },
    { id: "if", name: "if statements", from: "2.3, 2.4", short: "if" },
    { id: "while", name: "while loops", from: "2.7", short: "while" },
    { id: "for", name: "for loops", from: "2.8", short: "for" },
    { id: "algo", name: "Selection and iteration algorithms", from: "2.9", short: "Algorithms" },
    { id: "string", name: "String algorithms", from: "2.10", short: "Strings" },
    { id: "nested", name: "Nested loops", from: "2.11", short: "Nested" },
    { id: "runtime", name: "Informal run-time analysis", from: "2.12", short: "Run time" },
    { id: "frq", name: "Writing the code", from: "Free response 1", short: "FRQ" },
  ],
  forms,
  mock: {
    name: "Practice tests",
    title: "Practice tests for Units 1 to 4 and the AP exam",
    total: 27,
    stat: [forms.length, "practice tests"],
    cta: "Take a practice test",
    clock: null,
    blurb: "Quizzes, unit tests, and two full AP practice exams. None of their questions are in review.",
    intro: [
      ["", "Quizzes are short sets of multiple choice. Unit tests add free responses. The AP Practice Exam is the full exam: 42 multiple choice and four free responses."],
      ["", "No IDE and no compiler, as on the AP exam. No feedback until the end. You score free responses yourself, row by row. None of these questions are in review, so each test shows how you do on code you have not practiced."],
    ],
    partA: { points: 1, slots: [] },
    partB: { kind: "rubric" },
  },
  // Unit 3 first, so a new student starts with the unit on the next test.
  items: [...reviewU3, ...reviewU4a, ...reviewU4b, ...reviewU4c, ...reviewU2pm, ...reviewU1a, ...reviewU1b, ...reviewU1c, ...reviewU2a, ...reviewU2b, ...reviewU2frq, ...reviewU2c, ...reviewU2d, ...reviewU2wu]
    .map((it) => (OPENS[it.skill] ? { ...it, opens: OPENS[it.skill] } : it)),
};
