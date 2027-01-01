// Spring 2027: when things are due, for AP CS A, Post AP I, and Python for AI. Change dates here, then npm run build. Quest dates are in course/csa-quests/index.js.
// Tests are listed by name only. The tests themselves are never in this repository.
export const CSA_TESTS = [
  { date: "2027-01-12", name: "Unit 3 Test" },
  { date: "2027-01-28", name: "Arrays Test" },
  { date: "2027-02-11", name: "ArrayList Test" },
  { date: "2027-02-25", name: "Arrays, ArrayList, Searching, and Sorting Test" },
  { date: "2027-03-11", name: "Unit 4 Test" },
  { date: "2027-04-20", name: "graded AP practice exam", note: "In class on 4/20, 4/22, and 4/27" },
  { date: "2027-05-12", name: "AP exam" },
  { date: "2027-06-03", name: "final project", note: "Grade 11" },
  { date: "2027-06-08", name: "final project", note: "Grades 9 and 10" },
];
export const DSA_TESTS = [
  { date: "2027-01-29", name: "Assessment 1: Trees and Running Time" },
  { date: "2027-02-10", name: "Assessment 2: Union-Find and Memory" },
  { date: "2027-02-26", name: "Assessment 3: Linked Lists, Arrays, and Iterators" },
  { date: "2027-03-12", name: "Assessment 4: Elementary Sorts and Mergesort" },
  { date: "2027-04-23", name: "Assessment 5: Orders, Quicksort, and Heaps" },
  { date: "2027-05-21", name: "Assessment 6: Selection, Priority Queues, and Search" },
  { date: "2027-06-02", name: "Assessment 7: Search Trees and a Look Back", note: "Grade 11" },
  { date: "2027-06-07", name: "Assessment 7: Search Trees and a Look Back", note: "Grades 9 and 10" },
];
/** The class a project or a lab is due. One that is not here is optional. "4b" is Part 2 of Project 4. */
export const PROJECT_DUE = { 4: "2027-01-11", "4b": "2027-01-27", 6: "2027-02-10", 7: "2027-02-24", 8: "2027-04-14", 9: "2027-04-30", 10: "2027-06-02" };
export const LAB_DUE = {
  1: "2027-01-13", 2: "2027-01-15", 3: "2027-01-20", 4: "2027-01-22", 5: "2027-02-03", 6: "2027-03-01", 7: "2027-03-03", 8: "2027-03-05", 9: "2027-03-08",
  10: "2027-03-10", 11: "2027-03-12", 12: "2027-03-17", 13: "2027-03-19", 14: "2027-03-19", 15: "2027-04-07", 19: "2027-04-16", 20: "2027-04-19", 22: "2027-04-21",
  16: "2027-05-05", 17: "2027-05-07", 18: "2027-05-12", 21: "2027-05-14", 23: "2027-05-17", 25: "2027-05-19", 26: "2027-05-21", 24: "2027-06-04",
};
// Python for AI, B period: the class for each assignment, its minutes, and the day it is due. The course's builder (gen.py) writes this list.
// Assignments that are not on the site yet are here too, and the page leaves them out.
export const PYTHON_CLASS = {
  1: ["2027-01-06", 35, "2027-01-08"],
  2: ["2027-01-08", 75, "2027-01-11"],
  4: ["2027-01-11", 45, "2027-01-13"],
  3: ["2027-01-13", 75, "2027-01-15"],
  5: ["2027-01-15", 75, "2027-01-20"],
  6: ["2027-01-20", 75, "2027-01-22"],
  B1: ["2027-01-22", 35, "2027-01-25"],
  7: ["2027-01-25", 45, "2027-01-27"],
  8: ["2027-01-27", 75, "2027-01-29"],
  9: ["2027-01-29", 75, "2027-02-01"],
  10: ["2027-02-01", 45, "2027-02-03"],
  11: ["2027-02-03", 75, "2027-02-05"],
  12: ["2027-02-05", 75, "2027-02-08"],
  13: ["2027-02-08", 75, "2027-02-10"],
  14: ["2027-02-10", 75, "2027-02-17"],
  15: ["2027-02-17", 75, "2027-02-19"],
  18: ["2027-02-19", 75, "2027-02-22"],
  17: ["2027-02-22", 45, "2027-02-22"],
  19: ["2027-02-24", 75, "2027-02-26"],
  20: ["2027-02-26", 75, "2027-03-01"],
  21: ["2027-03-01", 45, "2027-03-03"],
  22: ["2027-03-03", 75, "2027-03-05"],
  23: ["2027-03-05", 75, "2027-03-08"],
  24: ["2027-03-08", 45, "2027-03-10"],
  25: ["2027-03-10", 75, "2027-03-12"],
  26: ["2027-03-12", 75, "2027-03-15"],
  27: ["2027-03-15", 45, "2027-03-17"],
  28: ["2027-03-17", 75, "2027-03-19"],
  B2: ["2027-03-19", 75, "2027-04-07"],
  30: ["2027-04-05", 45, "2027-04-07"],
  B3: ["2027-04-07", 75, "2027-04-09"],
  29: ["2027-04-09", 75, "2027-04-12"],
  38: ["2027-04-12", 45, "2027-04-14"],
  31: ["2027-04-14", 75, "2027-04-16"],
  32: ["2027-04-16", 75, "2027-04-19"],
  41: ["2027-04-19", 45, "2027-04-21"],
  34: ["2027-04-21", 75, "2027-04-23"],
  33: ["2027-04-23", 75, "2027-04-28"],
  36: ["2027-04-28", 75, "2027-04-30"],
  37: ["2027-04-30", 75, "2027-05-03"],
  35: ["2027-05-03", 45, "2027-05-05"],
  39: ["2027-05-05", 75, "2027-05-07"],
  42: ["2027-05-07", 75, "2027-05-12"],
  43: ["2027-05-12", 75, "2027-05-14"],
  46: ["2027-05-14", 75, "2027-05-17"],
  47: ["2027-05-17", 45, "2027-05-19"],
  48: ["2027-05-19", 75, "2027-05-21"],
  49: ["2027-05-21", 75, "2027-05-24"],
  50: ["2027-05-24", 45, "2027-05-26"],
  45: ["2027-05-26", 75, "2027-05-26"],
  44: ["2027-05-28", 45, "2027-06-02"],
  40: ["2027-06-07", 75, "2027-06-09"],
};
export const PYTHON_TESTS = [
  { date: "2027-02-22", name: "Python Test" },
  { date: "2027-05-26", name: "showcase", note: "Show your project" },
];
/** "Thu 1/28" */
export const dayOf = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date(y, m - 1, d).getDay()]} ${m}/${d}`; };
