// Spring 2027: when things are due, for AP CS A and Post AP I. Change dates here, then npm run build. Quest dates are in course/csa-quests/index.js.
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
/** The class a project or a lab is due. One that is not here is optional. */
export const PROJECT_DUE = { 4: "2027-01-20", 6: "2027-02-10", 7: "2027-02-24", 8: "2027-04-14", 9: "2027-04-30", 10: "2027-06-02" };
export const LAB_DUE = {
  1: "2027-01-22", 2: "2027-01-25", 3: "2027-01-27", 4: "2027-01-29", 5: "2027-02-03", 6: "2027-03-01", 7: "2027-03-03", 8: "2027-03-05", 9: "2027-03-08",
  10: "2027-03-10", 11: "2027-03-12", 12: "2027-03-17", 13: "2027-03-19", 14: "2027-03-19", 15: "2027-04-07", 19: "2027-04-16", 20: "2027-04-19", 22: "2027-04-21",
  16: "2027-05-05", 17: "2027-05-07", 18: "2027-05-12", 21: "2027-05-14", 23: "2027-05-17", 25: "2027-05-19", 26: "2027-05-21", 24: "2027-06-04",
};
/** "Thu 1/28" */
export const dayOf = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date(y, m - 1, d).getDay()]} ${m}/${d}`; };
