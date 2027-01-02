# CS Review · Chadwick School

The review site for Chadwick computer science: https://chadwickschool.github.io/cs-review/

It is built on the AP Review site for Sierra Canyon (`Sierra-Canyon/ap-review`), with its own repository, its own Firebase project, and only the courses Chadwick needs. Nothing links the two at run time, and student records are never shared.

**This repository is public.** Never put a real quiz or test item, a roster, or a key file in it.

## What is on it

| Course | Review questions | Practice tests | Other |
|---|---|---|---|
| AP Computer Science A (F Block) | 393: Unit 1 (123), Unit 2 (172), Unit 3 (35), Unit 4 (63) | 40, from short quizzes to two full AP practice exams | 24 crawler quests, with due dates |
| Post AP I: Data Structures and Algorithms | 83, grouped by project | none yet | Projects page: Labs 1 to 26, and 12 projects, 4 to 15 |
| Python for AI: Classical Machine Learning (B Block) | none yet | none | Assignments page: through A37, with a date for each class and the command line bridge (B1 to B3) |
| GameShell: The Command Line (Middle School) | none | none | 44 missions, in 14 classes of 45 minutes |

- **Review** is spaced: a missed question comes back in the same set, then over days. No practice test question is in review.
- **Nothing to install.** Everything with a due date is written on the site. `#setup` has the steps for VS Code, for the optional projects (5 and 11 to 15).
- **Due dates** are at the top of Quests and Projects.
- **Quests** has one page for each quest, with a slot for a walkthrough video. A teacher pastes a YouTube link on the page.
- **Class** (teachers) has the roster, each student's work, time on the site, assessments on the calendar, and official exams.
- **Questions** (teachers) fixes a question's wording or answer, or hides it, for everyone at once.

## The editor

The quests, the labs, and Projects 4 and 6 to 10 (Binary Search Tree, Percolation, Deques and Randomized Queues, Collinear Points, 8 Puzzle, and KD Trees) are written on the site. The code is in `workspace.js`. A server compiles and runs it: `server/` in the private `algs-grader` project, with its address in `site.js` (`runner`). Until that is filled in, students can write and save but not run.

- **Tests first.** In a project, only the test file is open. The server runs a student's tests on a correct version and on 14 broken ones, and opens the project when they catch 11. It refuses to run the project before that, whatever the page says. On the **Work** page a teacher can open it for one student.
- **No pasting.** Text gets in by typing. Code can be moved around inside the editor, not pasted in or copied out. A teacher can paste, to show a quest in class. Students cannot select or print the quest and project pages.
- **Quests.** A check sends the quest's own files as they are, so every row shows from the first press and there is no line to delete first. The steps in `course/csa-quests/index.js` say which rows pass after each piece of code. Those were run on the checker one step at a time (12/25), so change a step and its rows together, and do not run `tools/make-quests.mjs` or `tools/make-starters.mjs` again.
- **Playback.** Every change is kept with its time. **Work** shows each student's time writing, times away from the page, and stopped pastes, and plays the code back as it was typed.
- **Pairs** (`pairs.js`). On **Work**, choose a driver and a navigator. Both see the code as it is typed. Only the driver can type and run it, and the database rules enforce that. The code, the results, and an opened project save to both accounts. **Swap** changes the roles. If the other student already had different code, it is kept on their page under **Before the pair**, and **Put it back** restores it. `tools/e2e-pairs.mjs` tests this with the grader, and `tools/test-pairs.mjs` tests lost connections, reloads, and swaps.
- **What it cannot do.** It cannot see a phone or a second computer. A student can still copy from one by hand. The playback is where that shows.

`tools/e2e-editor.mjs` tests all of this against a server on your computer. In the demo, `?demo&runner=8080` uses one.

## Labs

Project 4 has two parts, `bst1` and `bst2` in `course/bst-work.js`. Part 1 is the `BinarySearchTree` the students brought from the fall, with the names and rules of that assignment. Part 2 is `Trees` and `Remover`. Labs 1 to 4, on the analysis of algorithms, come after Part 1, and Lab 5 comes after Part 2. Labs 6 to 10, on elementary sorts, come after Project 7. Labs 11 to 14, on mergesort, come after those and before Project 8. Labs 15 to 18, on quicksort, come after mergesort. Labs 19 to 22, on priority queues, come after Project 8 and before Project 9. Labs 23 to 26, on symbol tables and search trees, come after Project 9 and before Project 10. Labs 1, 2, 5, and 6 have no tests to write first. The others do. **Work** shows the score and every answer. A pair shares the driver's questions, and both get the score.

### Lab 1, Mystery Machines (`course/mystery-work.js`)

- **Part 1, 40 points.** Students write a doubling test. **Check my program** runs it on seven new machines each time, 16 tests in all.
- **Part 2, 12 points a machine.** Each student has five machines of their own. They pick how each one grows and predict the steps at 1,048,576. A prediction within 15% is right. A wrong answer shows what the machine was and replaces it with a different one, so there is no limit on tries.
- **Machine E** takes real time in place of counting steps, so it depends a little on how busy the server is. Only its growth is graded.

### Lab 2, Count the Steps (`course/counts-work.js`)

- **The loops.** Eight pieces of code, and each has three versions. A student's id decides which ones they get. The page and the server work that out separately, so after any change to a loop, run `node tools/verify-counts.mjs`.
- **Part 1, 80 points.** A method for each loop returns exactly how many steps it takes, with no loop. Two tests each, 5 points a test: every n from 1 to 200, and very big n, where a loop is too slow and a `double` is not exact.
- **Part 2, 20 points.** The order of growth of each loop, 2.5 points each. The page says how many are right and not which.

### Lab 3, Find It Faster (`course/faster-work.js`)

It works like a project: tests first, then the class, then hidden tests with a report. Students count the triples that sum to 0 with at most n² questions, and search an array that rises and then falls with at most 6 lg n + 12 looks. The numbers are inside objects that count each question, so a slow solution cannot hide. Correctness is worth 40 points and speed 50. A right answer that is slow on one of the two earns 75. The report also says if a search reached 2 lg n + 4, for 0 points.

### Lab 4, The Egg Drop (`course/eggs-work.js`)

Tests first, like Lab 3, with the same weights. Students find the lowest floor that breaks an egg, first with plenty of eggs (at most 2 lg n + 2 drops), then with two (at most 3√n). The limits are for the worst floor. The report shows the fewest drops that any method can promise, and has two challenges for 0 points.

### Lab 5, Count the Bytes (`course/bytes-work.js`)

- **Part 1, 8 points an object.** Students work out the bytes for six objects, by the book's costs. Each has four versions. A wrong answer shows how to count it and gives another version, so after four misses the first one comes back. The answers are only on the server. After a change to an object, run `labs/bytes/verify.mjs` in `algs-grader`.
- **Part 2, 52 points.** Students are given a class that works and wastes memory, and have to get it under 8n + 200 bytes. The points are the share of size tests passed times the share of behavior tests passed, so the class they start with earns 0, and so does a small one that does not work.

### The teaching on the pages

Every lab teaches its topic before the work. `figures.js` has figures that go one step at a time, from the doubling test to the compare tree. In a page's words, a line `[[fig selection]]` puts one in, and `[[ask Question || Answer]]` makes a question with its answer folded away. The figures work with no server. In the labs with tests first, the teaching folds up once a class is open.

### Labs 6 to 10, elementary sorts (`course/sorts-work.js`)

| Lab | What students do | Points |
|---|---|---|
| 6, Mystery Sorts | Name five hidden sorts, and predict their compares for 1,000,000 numbers in order. Bubble and insertion sort only differ on some rows. | 40 for the program, 12 a sort |
| 7, Two Sorts | Selection and insertion sort, with exact limits on compares and swaps. | 40 correct, 50 counts |
| 8, Shellsort | Shellsort, then a row that makes the steps 1, 2, 4, 8 slow. | 40 correct, 50 counts |
| 9, A Fair Shuffle | Tests that catch unfair shuffles, then a fair one. | 70 fair, 20 time |
| 10, Sorting at Work | Three colors in one pass, then the convex hull. | 40 correct, 50 counts and time |

### Labs 11 to 14, mergesort (`course/merge-work.js`)

| Lab | What students do | Points |
|---|---|---|
| 11, Mergesort | `merge` and `sort`, stable, with at most n lg n compares. | 40 correct, 50 counts |
| 12, Counting Inversions | Count inversions in n lg n time, and how far apart two rankings are. | 40 correct, 50 time |
| 13, Orders and Stability | Four comparators, then a stable sort that takes any comparator. The idea behind `slopeOrder` in Project 8. | 70 correct, 20 counts |
| 14, The Fewest Compares | Sort 3, 4, and 5 items with at most 3, 5, and 7 compares. | 40 correct, 50 counts |

### Labs 15 to 18, quicksort (`course/quick-work.js`)

All four have tests first, and are worth 40 for correct and 50 for counts. The limits leave room for luck: a correct class goes over about once in a million runs, and the grader measures again when it is a little over.

| Lab | What students do | Limit |
|---|---|---|
| 15, Quicksort | `partition` and `sort`, in place, for any row. | n + 1 and 2n lg n compares |
| 16, Selection | The kth item, and the first m in order, without sorting the rest. | 10n compares |
| 17, Equal Items | Quicksort in three parts. The page also says which sort to use when. | n - 1, and 2n(lg d + 1) for d different values |
| 18, Lids and Jars | Match lids and jars when two lids cannot be compared. | 4n lg n tries |

### Labs 19 to 22, priority queues (`course/heap-work.js`)

All four have tests first, and are worth 40 for correct and 50 for counts, memory, or time.

| Lab | What students do | Limit |
|---|---|---|
| 19, A Binary Heap | `MinHeap`: insert, min, and delMin. | 1 + lg n and 2 lg n compares |
| 20, Heapsort | `sink`, `build`, and `sort`, in place, with no luck. | 2 lg n, 2n, and 2n lg n compares |
| 21, Numbers in a Stream | The m largest without keeping the rest, and a running median. | 500,000 bytes, and 4 seconds for 1,024,000 numbers |
| 22, Best First | The k cheapest meals from two lists. The idea behind the search in Project 9. | a + b + 2k prices |

### Labs 23 to 26, symbol tables and search trees (`course/table-work.js`)

All four have tests first, and are worth 40 for correct and 50 for counts or time. Project 4 has the plain search tree, traversals, and `remove`, so these go on from there.

| Lab | What students do | Limit |
|---|---|---|
| 23, A Table in Order | A symbol table in two arrays, with `rank`, `floor`, and `delete`. | 2 + 2 lg n compares |
| 24, Count the Words | `WordCount`, with a symbol table from a library. | 4 seconds for 1,024,000 words |
| 25, A Tree That Counts | A search tree with sizes: `rank` and `select`. | One compare for each level |
| 26, Cut the Search Short | `range` and `nearest` in a search tree. The idea behind Project 10. | 2h + m and h calls to `key` |

## Python for AI

A01 to A28 and A30 are typed and run on the site. There is no A16. **The command line bridge** then moves students to their own laptops: B1 is played in GameShell, and B2 (the same commands on a laptop) and B3 (packages, Git, and the cold start) are in VS Code. So is everything from A29, when students choose their own dataset, except A30. Students can copy the commands on B2, B3, and A29. On the lessons after A29 copying is off, because those pages have whole programs to type. Each one needs its evidence file in `ChadwickSchool/python-for-ai-template`, under `evidence/`. Assignments are in the order they are taught, which after A28 is not the order of the numbers.

- **For B1,** each student needs the GameShell course too. Choose GameShell, open **Class**, and paste the same students there. Without it, the B1 page says that GameShell is not on their account yet.
- **B2 starts from** `ChadwickSchool/python-for-ai-template`. It must be public, with **Settings > Template repository** checked. Its `.python-version` keeps laptops on the Python the site uses.
- **The cold start task** in B3 is not in this repository. It is in the answer key.

- **Python runs in the student's browser**, not on a server (`py-core.js`, `py-worker.js`, `python-run.js`). It is Pyodide: Python 3.14 with NumPy, pandas, Matplotlib, and pytest, loaded from `cdn.jsdelivr.net`. It works with `runner` empty. A school filter has to allow that address.
- **The box under the editor takes the same commands as a terminal**: `uv run ex04.py first second`, `uv run --with pytest pytest test_stats.py`.
- **What is kept.** A run counts when the output matches the assignment. Study Drills go one at a time. Once the program's output matches, the editor is locked. **Lock it in** makes a prediction final and opens the editor for that drill, and running the drill locks it again until the next prediction. **Fix my change** opens a drill that was already run, and **Work** shows how many times it ran. Break It comes after the drills. Break It keeps the last line of the error. Reflection answers are typed on the page, and pasting is off there too. **Work** shows all of it for each student, by assignment, with the grading table.
- **The Python Test** (A17) is not in this repository. On test day, open A17 as the teacher, press **Add the three files**, then **Open the test**. The files are in the course folder. Students can read them only while the test is open.
- **B2** has **Download my files**, a .zip of every program the student wrote here.
- **The words** are in `course/python/lessons.js`, which `site.py` in the course folder's `_builder` writes from the same specs as the handouts. Do not edit it by hand. `WHERE` in `site.py` says which assignments are in VS Code. After `site.py`, run `node tools/site-output.mjs <pyodide folder>`.
- **Small differences** from Python on a laptop: whole-number arrays are `int32` and not `int64`, ties can sort in another order (Ex 31, and drill 5 of Ex 35 scores 68 and not 67), and version numbers are a little older.
- Answers to the drills and questions are only in the answer keys. Never put them here.

## The crawler

Students play the dungeon crawler on the site, on the classes they have written so far. **Play the crawler** is on the Quests page, and **Play** is in the editor of every quest. **Make the game yours** opens the files for their character, spell, level, and dialogue. From a student's page in **Work**, a teacher can play on that student's classes.

The server runs the game (`algs-grader/server/Dungeon.java` and `crawler/host/GameHost.java`) and `game-ui.js` draws it. The pictures and sounds are in `game/`.

The **final project** (`#work-final`, words and dates in `course/csa-final.js`) is a new part for the crawler: a class called `NewPart` that the game calls on every turn, and classes the student designs.

## GameShell

A middle school course, 45 minutes on Tuesdays and Thursdays. Students learn the command line by playing [GameShell](https://github.com/phyver/GameShell).

- **It runs in the student's browser**, on a small Linux computer (`shell-run.js`, `shell/machine.bin`). There is no server and nothing to install. The first visit downloads about 12 MB. After that the browser keeps it.
- **Saving.** The game saves to the student's account at each `gsh check`. Leaving in the middle of a mission starts that mission again. A student can go on from any computer. If two tabs are open, the older one cannot write over the newer one.
- **Work** shows the mission each student is on, the checks that failed on it, and the time playing. If a student pressed **Start over**, a teacher can put the old game back.
- **Stuck?** On the student's computer, type `gsh skip` and the teacher password. The password is not in this repository.
- **No pasting** from outside the game. Names can be copied and pasted inside it. A teacher can paste.
- **Dates.** Put the first day in `START`, at the top of `course/gameshell/missions.js`, and days with no class in `NO_CLASS`. Until then the page says Class 1, Class 2, and so on. How far a class gets in 45 minutes is a guess until you have taught it. `CLASSES` has the split.
- `tools/gameshell/README.md` says how the computer is built.

## Where to change things

| To change | Edit |
|---|---|
| Test dates, due dates for projects and labs, and the class for each Python for AI assignment | `course/schedule.js` |
| When each Unit 4 topic opens, and the dates of practice tests | the top of `decks/csa.js` (`OPENS`, `GROUPS`) |
| When a project's review opens | `OPENS` in `decks/dsa.js` |
| Project pages: words, Classroom links | `course/dsa-projects.js` |
| The account the project repositories are in | `OWNER` in `course/dsa-projects.js` |
| Quests: words, and dates (`date` and `day` for the class, `due` and `dueDay`) | `course/csa-quests/index.js` |
| GameShell's missions, hints, classes, and dates | `course/gameshell/missions.js` |
| The steps for VS Code | `course/setup.js` |
| The school name and the first password | `site.js` |
| Sections and course names | `courses.js`, and `deckCourses` in `firestore.rules` |
| Review questions | `decks/csa-u1` to `decks/csa-u4`, `decks/dsa` |

A teacher can also add a test on the **Class** tab, with no change to any file.

**After any change to a `.js` file, run `npm run build` and commit `app.bundle.js` and `bundle/`** (`git add -A`). The page loads the bundle, not the source files. `firebase-config.js` is the one exception: it is read directly.

## Checking a change

| Command | What it checks |
|---|---|
| `node tools/verify-java.mjs decks/csa-u3/review.js` (any question file) | compiles and runs every block of Java and compares it with the answer (needs Java 21) |
| `node tools/measure-mcq.mjs decks/csa.js` | how often the right answer is the longest or shortest choice |
| `node tools/e2e-python.mjs`, `node tools/e2e-python-pairs.mjs` | types and runs every Python program in a browser. The top of each file says what to serve |
| `node tools/verify-python.mjs` | compares the site's Python with ordinary Python, on every program, drill, and break |
| `node tools/e2e-gameshell.mjs` | GameShell in a browser: opening, typing, saving, two tabs, starting over, and the teacher's pages |
| `node tools/e2e-game.mjs` | the crawler in a browser: playing, the editor's Play button, a student's own files, and a teacher playing on a student's classes. It needs the server too |
| `node tools/e2e.mjs` | the whole site in a browser (needs Playwright; build and serve on port 8765 first) |

## Known limits

- In the crawler, a student's `new Random()` is not tied to the game's seed. If the server has to open a long game again, that game can turn out a little differently. `Math.random()` is fine.
- Quest 24 is left out: it cuts up a project this class has not written.
- Review for every project is open from the start.
- Practice tests from the first site have no difficulty labels.

## Testing in every browser and size

Once: `npm install`, then `npx playwright install chromium firefox webkit`. After a change: `npm run build`, then

| Command | What it does |
|---|---|
| `npm test` | Signing in and saving, when things go wrong: a record that does not load, no connection, two tabs, another computer, blocked storage |
| `npm run test:devices` | Every kind of page, as a student and as the teacher, at the sizes of phones, tablets, Chromebooks, and laptops |
| `npm run test:safari`, `npm run test:firefox` | The same, in Safari's engine and in Firefox |
| `npm run test:access` | WCAG 2.2 A and AA on each kind of page, light and dark, and the keyboard |

`tools/test-safety.mjs` runs the real sign-in and saving code on a stand-in for Firebase (`tools/fake-firebase.js`), so it never touches a student's record. Saving is in `progress-sync.js`: it merges work from another tab or computer, and keeps trying when there is no connection.
