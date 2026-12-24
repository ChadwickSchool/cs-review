// Post AP I: Data Structures and Algorithms, built around the projects (course/dsa-projects.js).
// Each review question belongs to a project, so a student can review for the one in hand. Review only: no practice tests.
// To hold a project's questions back until it starts, give it a date in OPENS ("YYYY-MM-DD").
import review from "./dsa/review.js";
import more from "./dsa/projects.js";
import { projects } from "../course/dsa-projects.js";
import { DSA_TESTS, PROJECT_DUE } from "../course/schedule.js";

const OPENS = { /* p13: "2027-04-01" */ };
// The project each question in review.js belongs to. Questions in projects.js name their own.
const IN = {
  p4: ["ds-17", "ds-20", "ds-21", "ds-22", "ds-23", "ds-24", "ds-25", "ds-f3"],
  p5: ["ds-02", "ds-26", "ds-27", "ds-28"],
  p6: ["ds-01"],
  p7: ["ds-05", "ds-06", "ds-07", "ds-08", "ds-09", "ds-10", "ds-11", "ds-12", "ds-13", "ds-14", "ds-15", "ds-16", "ds-f1", "ds-f2"],
  p8: ["ds-03", "ds-04", "ds-18", "ds-19"],
  p11: ["ds-29", "ds-30", "ds-31", "ds-32", "ds-33", "ds-34", "ds-36"],
  p12: ["ds-35"],
};
const projectOf = Object.fromEntries(Object.entries(IN).flatMap(([p, ids]) => ids.map((id) => [id, p])));
const items = [...review.map((it) => ({ ...it, skill: projectOf[it.id] })), ...more]
  .map((it) => (OPENS[it.skill] ? { ...it, opens: OPENS[it.skill] } : it))
  .sort((a, b) => +a.skill.slice(1) - +b.skill.slice(1));

export default {
  id: "dsa",
  course: "Post AP I",
  title: "Data Structures and Algorithms",
  dates: [...DSA_TESTS.map(({ name, date, note }) => ({ name: name + (note ? ` (${note.toLowerCase()})` : ""), date })), ...projects.filter((p) => PROJECT_DUE[p.n]).map((p) => ({ name: `Project ${p.n}: ${p.title}`, date: PROJECT_DUE[p.n] }))],
  lang: "java",
  typeNames: { mcq: "Multiple choice", output: "Type the output", code: "Free response" },
  focus: [
    { id: "g1", name: "Trees and heaps (4, 5)", skills: ["p4", "p5"] },
    { id: "g2", name: "Union-find, queues, sorting (6, 7, 8)", skills: ["p6", "p7", "p8"] },
    { id: "g3", name: "Search (9, 10)", skills: ["p9", "p10"] },
    { id: "g4", name: "Graphs (11, 12, 13)", skills: ["p11", "p12", "p13"] },
    { id: "g5", name: "Strings (14, 15)", skills: ["p14", "p15"] },
    { id: "fr", name: "Free response", types: ["code"], size: 3 },
  ],
  skills: projects.map((p) => ({ id: "p" + p.n, name: `${p.n}. ${p.title}`, from: p.topic, short: p.title })),
  items,
};
