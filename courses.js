// The courses on the site. A roster entry lists the courses a student is in; a teacher sees every course.
// To add a section: copy a line with a new id and period, and add the id to its deck's list in firestore.rules (deckCourses).
// passwords: true lets students sign in with a school email and password. A student with GitHub on the roster uses GitHub.
const csa = { id: "csa", lazy: () => import("./decks/csa.js") };
const dsa = { id: "dsa", lazy: () => import("./decks/dsa.js") };
const shell = { id: "shell", lazy: () => import("./decks/shell.js") };
const ml = { id: "ml", lazy: () => import("./decks/ml.js") };

export const courses = [
  { id: "csa", name: "AP Computer Science A", short: "AP CSA", period: "F Block", quests: true, passwords: true, decks: [csa] },
  { id: "dsa", name: "Post AP I: Data Structures and Algorithms", short: "Post AP I", period: "B Block", projects: true, passwords: true, decks: [dsa] },
  { id: "ml", name: "Python for AI: Classical Machine Learning", short: "Python for AI", period: "A Period", lessons: true, passwords: true, decks: [ml] },
  { id: "shell", name: "GameShell: The Command Line", short: "GameShell", period: "Middle School", shell: true, passwords: true, decks: [shell] },
];
export const courseById = (id) => courses.find((c) => c.id === id);
export const coursesOf = (rosterEntry) => (rosterEntry?.courses || []).filter((id) => courseById(id));

// Load a deck in place: the stub becomes the deck, so every course that shares it sees the loaded deck.
export async function loadDeck(d) {
  if (!d.lazy) return d;
  const load = d.lazy;
  d.loading ||= load().then((m) => { Object.assign(d, m.default); delete d.lazy; delete d.loading; }).catch((e) => { delete d.loading; throw e; });
  await d.loading;
  return d;
}
