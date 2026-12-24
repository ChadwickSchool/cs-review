// Not in use since December 2026: the quests have been changed in course/csa-quests/index.js since, and running this would undo that.
// Writes course/csa-quests/index.js for Chadwick from the crawler project's quest list (the same file the Sierra Canyon site
// uses, written by its make_spring.py). The Chadwick class starts the crawler in January, so this takes out what leans on
// the fall: the fall branches, Quest 24 (it cuts up a November project), and mentions of Quests 1 to 17.
//   node tools/make-quests.mjs <path to course/csa-quests/index.js in the other site>
// To give a quest a date, change DAYS below and run it again (or edit the date and day in index.js).
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const { quests } = await import(pathToFileURL(resolve(process.argv[2])));

// F Block: Mon 12:30 to 1:15, Tue 11:10 to 12:25, Thu 7:55 to 9:10. Quests with no date show "Date to come".
const DAYS = { 18: ["2027-01-07", "Thu 1/7"], 19: ["2027-01-07", "Thu 1/7"] };
const SWAPS = [
  [18, "Since September you have called the game's `Monster`. Now you write your own.", "The dungeon crawler comes with its own `Monster` class. Now you write yours."],
  [19, "to see that nothing from Wednesday broke", "to see that your first constructor still works"],
  [21, "After the quiz, write `Hero`", "Write `Hero`"],
  [22, "like every `Combat` method you have called since September: `Combat.attack(rook, grub)`", "so they are called on the class: `Combat.attack(rook, grub)`"],
  [28, "Quest 13 read each swing, used it, and forgot it. Now the swings arrive in an array,", "The leader's swings on one level arrive in an array,"],
  [28, "Quest 13's verdict, now a method with this header exactly:", "Judge the level in your own words, in a method with this header exactly:"],
  [29, "An accumulator, like Quest 13's total.", "An accumulator: a total that starts at 0 before the loop."],
  [36, "your own level, `my/level.txt`, from Quest 15.", "your own level, `my/level.txt`. The notes at the top of that file say how to change it."],
  [40, "The game has read `my/level.txt` for you since October. Now", "Until now the game has read `my/level.txt` for you. Now"],
];
const FIRST_STEP = "Finish the Setup page first. Open your crawler folder in VS Code and run `git status` in the terminal.\n\n*You should see* `On branch classes`.";

const out = quests.filter((q) => q.n !== 24).map((q) => {
  let s = JSON.stringify(q);
  for (const [n, from, to] of SWAPS) if (n === q.n) {
    const a = JSON.stringify(from).slice(1, -1), b = JSON.stringify(to).slice(1, -1);
    if (!s.includes(a)) throw new Error(`Quest ${n}: the text to change was not found: ${from}`);
    s = s.replace(a, b);
  }
  const r = JSON.parse(s);
  if (r.n === 18) r.steps[0] = FIRST_STEP;
  [r.date, r.day] = DAYS[r.n] || [null, null];
  r.meeting = r.meeting.replace(/^(?:Quiz \d|[A-C]\d(?: and [A-C]\d)?) · /, "").replace(/^Quiz \d · /, "");
  const text = JSON.stringify(r);
  const left = text.match(/September|October|November|\bfall\b|Quest (?:[1-9]|1[0-7]|24)\b(?!\d)/);
  if (left) throw new Error(`Quest ${r.n} still says "${left[0]}"`);
  return r;
});
writeFileSync("course/csa-quests/index.js", `// Written by tools/make-quests.mjs. The checker in the crawler template uses the same row names, so do not reword the rows.\nexport const quests = ${JSON.stringify(out, null, 1)};\n`);
console.log(out.length + " quests written; dated: " + out.filter((q) => q.date).map((q) => q.n).join(", "));
