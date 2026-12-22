// Post AP I review for the projects (skills p5 to p15). All items are new. They test the ideas a project uses, not its code.
import { maker } from "../item.js";
const by = (skill) => { const m = maker(() => skill); return { mc: (id, d, o) => m.mc(id, undefined, d, o), out: (id, d, o) => m.out(id, undefined, d, o) }; };
const [p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15] = ["p5", "p6", "p7", "p8", "p9", "p10", "p11", "p12", "p13", "p14", "p15"].map(by);
const UF = `public static int root(int[] parent, int i)
{
    while (parent[i] != i)
    {
        i = parent[i];
    }
    return i;
}`;

export default [
  // ---------- 5 Priority queue ----------
  p5.mc("pr-501", "easy", {
    stem: "A heap is stored in an array with the root at index 0.",
    q: "What is the index of the parent of the element at index 12?",
    c: ["5", "6", "11", "24"], mono: true,
    w: ["The children of 5 are at 2(5) + 1 = 11 and 2(5) + 2 = 12.", "The children of 6 are at 13 and 14.", "11 is the other child of the same parent.", "24 is about where a child would be, not a parent."],
    v: { cases: [{ run: "System.out.println((12 - 1) / 2);", out: "5" }] } }),
  p5.out("pr-502", "moderate", {
    code: `Comparator<String> byLength = (a, b) -> a.length() - b.length();
PriorityQueue<String> pq = new PriorityQueue<String>(byLength);
pq.add("maple");
pq.add("fir");
pq.add("birch tree");
pq.add("pine");
System.out.println(pq.remove() + " " + pq.remove());`,
    a: "fir pine", w: "The comparator decides what comes first, not the alphabet. The shortest strings have 3 and 4 letters." }),
  p5.mc("pr-503", "moderate", {
    stem: "The top of a heap with `n` elements is removed. The last element moves to the top and then sinks to its place.",
    q: "What is the most swaps the sinking can take?",
    c: ["About log n", "About n", "About n / 2", "Always 1"], mono: true,
    w: ["Each swap moves the element down one level, and a complete tree has about log n levels.", "It passes one element on each level, not every element.", "Half of the elements are leaves, but it ends at only one of them.", "One swap may leave it above a child that should be higher."] }),

  // ---------- 6 Percolation ----------
  p6.out("pr-601", "easy", {
    stem: "In a union-find array, `parent[i]` is the parent of `i`, and a root is its own parent. Consider the following method and code segment.",
    methods: UF,
    code: `int[] parent = {0, 0, 1, 3, 3, 4};
System.out.println(root(parent, 2) + " " + root(parent, 5) + " " + (root(parent, 2) == root(parent, 5)));`,
    a: "0 3 false", w: "2 goes to 1 and then 0. 5 goes to 4 and then 3. The roots differ, so 2 and 5 are not connected." }),
  p6.mc("pr-602", "moderate", {
    stem: "Weighted union always hangs the smaller tree under the root of the larger one.",
    q: "What does this guarantee for `n` elements?",
    c: ["No element is more than log n steps from its root.", "Every element is exactly one step from its root.", "The larger tree always has the smaller root number.", "The two trees always have the same height."],
    w: ["An element gets one step deeper only when its tree at least doubles in size, and that can happen at most log n times.", "That needs path compression on every element. Weighting alone does not flatten a tree.", "Sizes decide which root wins. The numbers do not matter.", "Trees of any two sizes can be joined."] }),
  p6.mc("pr-603", "moderate", {
    stem: "A grid has `n` rows and `n` columns, with rows and columns numbered from 1. The sites are stored in a one-dimensional array that starts at index 0, one row after another.",
    q: "Which expression gives the index of the site at `(row, col)`?",
    c: ["`(row - 1) * n + (col - 1)`", "`row * n + col`", "`(row - 1) * (col - 1)`", "`(col - 1) * n + (row - 1)`"],
    w: ["There are `row - 1` full rows before it, with `n` sites in each, and then `col - 1` sites in its own row.", "Site (1, 1) would be at index n + 1, not 0.", "Every site in row 1 would get index 0.", "This stores one column after another."],
    v: { cases: [{ run: "int n = 5, row = 2, col = 3;\nSystem.out.println((row - 1) * n + (col - 1));", out: "7" }] } }),
  p6.mc("pr-604", "difficult", {
    stem: "To ask whether any open site in the top row connects to any open site in the bottom row, a program can test every pair. Instead, one extra element is joined to every open site in the top row, and another to every open site in the bottom row.",
    q: "What does this change?",
    c: ["One connected test replaces about n² tests.", "The grid needs about n² more elements.", "Sites in the top row no longer need to be open.", "The answer becomes an estimate, not an exact one."],
    w: ["The two extra elements are connected exactly when some top site is connected to some bottom site.", "Only two elements are added.", "Only open sites are joined to the extra element.", "The answer is the same as testing all of the pairs."] }),
  p6.mc("pr-605", "moderate", {
    stem: "An experiment with random results is run 25 times and then 100 times. The spread of the single results stays the same.",
    q: "What happens to the width of the 95% confidence interval for the mean?",
    c: ["It is cut in half.", "It is cut to one fourth.", "It stays the same.", "It becomes twice as wide."],
    w: ["The width depends on 1 / √(number of trials). Four times the trials makes it half as wide.", "This leaves out the square root.", "More trials make the mean more certain, even when single results vary as much.", "More data does not make the mean less certain."] }),

  // ---------- 7 Deques and randomized queues ----------
  p7.mc("pr-701", "moderate", {
    stem: "An array-based list doubles its array each time it fills up. `n` elements are added, one at a time.",
    q: "About how many element copies does all of the resizing take?",
    c: ["Fewer than 2n", "About n²", "About n log n", "None, because the array is reused"], mono: true,
    w: ["The copies are 1 + 2 + 4 + ... up to at most n, which is less than 2n. That is constant time per add on average.", "This is the cost when the array grows by one place at a time.", "There are about log n resizes, but most of them are small.", "A larger array is a new array, so the elements have to be copied."],
    v: { cases: [{ run: "int cap = 1, copies = 0;\nfor (int n = 0; n < 1000; n++) { if (n == cap) { copies += cap; cap *= 2; } }\nSystem.out.println(copies < 2000);", out: "true" }] } }),
  p7.mc("pr-702", "difficult", {
    stem: "An array holds `n` items in its first `n` places. Order does not matter. One item at a random index `i` must be taken out in constant time, with no gaps left.",
    q: "Which plan works?",
    c: ["Put the last item in place `i`, and clear the last place.", "Move every item after `i` one place to the left.", "Set place `i` to `null`, and skip it from then on.", "Copy the other items into a new array of size n - 1."],
    w: ["Only two places are touched, and the first `n - 1` places are full again.", "This keeps the order, which is not needed, and takes time that grows with `n`.", "This leaves a gap, and later random picks may land on it.", "Copying takes time that grows with `n`."] }),

  // ---------- 8 Collinear points ----------
  p8.mc("pr-801", "easy", {
    stem: "Points P, Q, and R are different, and the slope from P to Q equals the slope from P to R.",
    q: "What must be true?",
    c: ["P, Q, and R lie on one line.", "Q is between P and R.", "Q and R are the same distance from P.", "The line through P and Q is horizontal."],
    w: ["Two lines through P with the same slope are the same line.", "R could be between P and Q, or on the other side of P.", "Slope says nothing about distance.", "Any slope is possible, not only 0."] }),
  p8.mc("pr-802", "moderate", {
    stem: "A program checks every group of 4 points out of `n`. Another sorts all the points by slope once for each point, using merge sort.",
    q: "What are the running times?",
    c: ["n⁴ and n² log n", "n⁴ and n log n", "n³ and n² log n", "4n and n²"], mono: true,
    w: ["There are about n⁴ / 24 groups of 4. The second does `n` sorts of about n log n each.", "One sort is n log n, but there is one for each of the `n` points.", "Three points would give n³. There are four.", "The number of groups grows much faster than n."] }),
  p8.out("pr-803", "difficult", {
    stem: "Java's `Arrays.sort` on objects is stable: elements that tie keep the order they had. Consider the following code segment.",
    code: `String[] a = {"bb", "a", "cc", "d", "aa"};
Arrays.sort(a);
Arrays.sort(a, (x, y) -> x.length() - y.length());
System.out.println(String.join(" ", a));`,
    a: "a d aa bb cc", w: "The first sort is alphabetical. The second orders by length, and strings of the same length stay in alphabetical order." }),

  // ---------- 9 8 Puzzle ----------
  p9.mc("pr-901", "easy", {
    stem: "In a 3 by 3 sliding puzzle, tile 8 belongs in row 2, column 1, with rows and columns numbered from 0. It is now in row 0, column 2.",
    q: "What is its Manhattan distance?",
    c: ["3", "2", "1", "5"], mono: true,
    w: ["It is 2 rows and 1 column away, and 2 + 1 = 3.", "This counts only the rows.", "This counts only the columns.", "This adds the row and column numbers, not the differences."] }),
  p9.mc("pr-902", "moderate", {
    stem: "A* takes the search node with the least priority from a priority queue. The priority is the moves made so far plus an estimate of the moves left.",
    q: "What must be true of the estimate for the first solution found to be the shortest?",
    c: ["It is never more than the moves really left.", "It is never less than the moves really left.", "It is the same for every board at one depth.", "It is larger than the number of moves so far."],
    w: ["A priority is then never above the true total, so a longer solution cannot come out of the queue before a shorter one.", "An estimate that is too high can hide the shortest path until after a longer one is found.", "Boards at one depth can be near the goal or far from it.", "How far the search has come says nothing about what is left."] }),
  p9.mc("pr-903", "moderate", {
    q: "Two estimates never overshoot, and estimate B is always at least as large as estimate A. Why is B the better choice?",
    c: ["The search takes fewer nodes from the queue.", "The search finds a solution with fewer moves.", "Each estimate takes less time to work out.", "The queue no longer needs to be in order."],
    w: ["A higher estimate that is still safe pushes poor boards further back, so fewer of them are explored.", "Both find a shortest solution. They differ in how much work it takes.", "The better estimate often takes a little longer for each board.", "A* depends on taking the least priority each time."] }),
  p9.mc("pr-904", "difficult", {
    stem: "The constructor of an immutable class `Grid` receives an `int[][]` and stores it with `this.cells = cells;`.",
    q: "Why is `Grid` not really immutable?",
    c: ["The caller still has a reference to the same array and can change it.", "The array's length can be changed after the object is made.", "The variable `cells` has to be `public` for this line to work.", "Any method of `Grid` that reads `cells` also changes it."],
    w: ["Both names refer to one array. The constructor should copy every row.", "The length of an array never changes. Its elements can.", "The assignment works with a private variable.", "Reading an array does not change it."] }),
  p9.mc("pr-905", "moderate", {
    stem: "Each search node keeps a reference to the node it came from. When the goal is reached, the program follows the references back to the start.",
    q: "Which structure turns that into a list from start to goal?",
    c: ["A stack", "A queue", "A hash set", "A min heap"],
    w: ["The nodes are met from goal to start, and a stack gives them back in the opposite order.", "A queue keeps the order, so the list would run from goal to start.", "A hash set has no order.", "A heap orders by priority, which is not the order of the moves in every case."] }),

  // ---------- 10 KD trees ----------
  p10.mc("pr-1001", "easy", {
    stem: "A 2d-tree compares x-coordinates at the root, y-coordinates at the next level, then x again, and so on. The root is (5, 5). Its left child is (2, 7).",
    q: "Where does (3, 9) go?",
    c: ["The right child of (2, 7)", "The left child of (2, 7)", "The right child of (5, 5)", "It replaces (2, 7)"],
    w: ["At the root, 3 is less than 5, so it goes left. At (2, 7) the y-coordinates are compared, and 9 is greater than 7.", "This compares x-coordinates at the second level, and 3 is not less than 2 either.", "3 is less than 5, so it goes left at the root.", "Inserting adds a new node. It never replaces a different point."] }),
  p10.mc("pr-1002", "moderate", {
    stem: "Each node of a 2d-tree stands for a rectangle that holds every point in its subtree.",
    q: "In a search for the points inside a query rectangle, when can a subtree be skipped?",
    c: ["When its rectangle does not meet the query rectangle", "When its own point is not inside the query rectangle", "When its rectangle is larger than the query rectangle", "When its rectangle contains the query rectangle"],
    w: ["No point in the subtree can be in the query rectangle if the two rectangles share nothing.", "Points below it may still be inside.", "A large rectangle may well hold points that are wanted.", "Then every wanted point is in this subtree, so it must be searched."] }),
  p10.mc("pr-1003", "difficult", {
    stem: "A nearest-neighbor search has found a point at distance 4. The next subtree's rectangle is at distance 5 from the query point.",
    q: "What should the search do?",
    c: ["Skip the subtree, because nothing in it can be nearer than 5", "Search it, because the rectangle is close to the query point", "Search only its root, because the root is the nearest point in it", "Stop the whole search, because the answer has been found"],
    w: ["Every point in the subtree is inside its rectangle, so each is at least 5 away.", "Close is not enough. It has to be closer than the best so far.", "The root of a subtree is not always its nearest point.", "Other subtrees may still hold a point nearer than 4."] }),
  p10.mc("pr-1004", "moderate", {
    q: "To find which of many points is nearest, why compare squared distances instead of distances?",
    c: ["The order is the same, and no square root is needed.", "The squared distance is always the smaller number.", "Squared distances can be stored as whole numbers only.", "A distance cannot be worked out with `double` values."],
    w: ["For distances, a is less than b exactly when a² is less than b². Leaving out the root saves time on every comparison.", "It is larger whenever the distance is above 1.", "Coordinates can have decimal parts, and so can their squares.", "`Math.sqrt` works with `double` values. It is only slower."] }),
  p10.mc("pr-1005", "difficult", {
    stem: "Points are inserted into a 2d-tree in increasing order of both x and y.",
    q: "What is the shape of the tree?",
    c: ["One long chain, because every point goes to the right", "Balanced, because the levels take turns with x and y", "A chain on the left, because each point is below the last", "Two chains, one for x and one for y"],
    w: ["Each new point is greater in both coordinates, so it goes right at every level.", "Taking turns does not help when both comparisons give the same answer.", "The new points are larger, not smaller.", "Each comparison sends the point right, so there is only one path."] }),

  // ---------- 11 WordNet ----------
  p11.mc("pr-1101", "moderate", {
    stem: "A directed graph has the edges 3→1, 4→1, 1→0, 5→2, and 2→0.",
    q: "What is the length of the shortest path from 3 and from 5 to a vertex both can reach?",
    c: ["4", "3", "2", "0"], mono: true,
    w: ["The only vertex both reach is 0. It is 2 edges from 3 and 2 edges from 5.", "This counts one of the paths one edge short.", "This is the length of one of the two paths.", "3 and 5 are different vertices, so the length is not 0."],
    v: { cases: [{ run: "int[] up = {-1, 0, 0, 1, 1, 2};\nint best = 99;\nint a = 0;\nfor (int v = 3; v != -1; v = up[v]) { int b = 0; for (int w = 5; w != -1; w = up[w]) { if (v == w) best = Math.min(best, a + b); b++; } a++; }\nSystem.out.println(best);", out: "4" }] } }),
  p11.mc("pr-1102", "moderate", {
    stem: "In a directed graph where each edge points from a specific word to a more general one, one vertex has no edges leaving it, and every other vertex can reach it.",
    q: "What else must be checked to be sure the graph is a rooted DAG?",
    c: ["That it has no directed cycle", "That no vertex has two edges leaving it", "That every vertex has an edge entering it", "That it has as many edges as vertices"],
    w: ["DAG means directed acyclic graph. The facts given describe the root, but they do not rule out a cycle below it.", "A word may have two more general words. The graph need not be a tree.", "The most specific words have no edges entering them.", "The number of edges can be anything from one fewer than the vertices on up."] }),
  p11.mc("pr-1103", "difficult", {
    q: "A breadth-first search has to start from a whole set of vertices, to find the distance from the nearest one. What is the simplest way?",
    c: ["Put all of the starting vertices in the queue at distance 0.", "Run one search from each and keep the smallest distance.", "Start from the one with the most neighbors.", "Use a stack in place of the queue."],
    w: ["The search then spreads out from all of them at once, and the first to reach a vertex is the nearest. It takes one search.", "This gives the right answer, but it runs a full search for every starting vertex.", "The vertex with the most neighbors may not be the nearest.", "A stack gives a depth-first search, which does not find shortest paths."] }),

  // ---------- 12 Seam carver ----------
  p12.mc("pr-1201", "moderate", {
    stem: "Each number is the cost of a cell. A path starts anywhere in the top row and moves down one row at a time, straight or one column to either side.\n\n- Row 0: 3, 1, 4\n- Row 1: 2, 8, 1\n- Row 2: 5, 6, 2",
    q: "What is the least total cost of a path to the bottom row?",
    c: ["4", "5", "8", "11"], mono: true,
    w: ["1 in row 0, then 1 in row 1 (column 2), then 2 in row 2: 1 + 1 + 2.", "This is 1 + 2 + 2, but the last step moves over two columns.", "This is 1 + 2 + 5, through the left column of rows 1 and 2.", "This is 1 + 8 + 2, through the 8 in the middle."],
    v: { cases: [{ run: "int[][] a = {{3,1,4},{2,8,1},{5,6,2}};\nfor (int r = 1; r < 3; r++) for (int c = 0; c < 3; c++) { int b = 99; for (int k = Math.max(0,c-1); k <= Math.min(2,c+1); k++) b = Math.min(b, a[r-1][k]); a[r][c] += b; }\nSystem.out.println(Math.min(a[2][0], Math.min(a[2][1], a[2][2])));", out: "4" }] } }),
  p12.mc("pr-1202", "moderate", {
    stem: "A table stores, for each cell, the least cost of any path that ends there.",
    q: "Why are the rows filled in from top to bottom?",
    c: ["Each cell needs the finished costs of the cells above it.", "The top row always holds the smallest costs.", "Java stores the top row of an array first.", "The bottom row is not needed for the answer."],
    w: ["The best path to a cell is the cell's own cost plus the least of its neighbors above, so those must be done first.", "Any row may hold the smallest cost.", "The order in memory does not affect which values are ready.", "The answer is the smallest value in the bottom row."] }),
  p12.mc("pr-1203", "difficult", {
    q: "A graph has no cycles, and its vertices are handled in topological order. What is the running time to find shortest paths from one vertex, with V vertices and E edges?",
    c: ["V + E", "E log V", "V²", "V × E"], mono: true,
    w: ["Each edge is looked at once, when its starting vertex is finished. No priority queue is needed.", "This is Dijkstra's algorithm, which needs a priority queue to choose the next vertex.", "This is Dijkstra's algorithm with an array in place of a priority queue.", "This is Bellman-Ford, which goes over every edge up to V times."] }),
  p12.mc("pr-1204", "moderate", {
    stem: "A class has a tested method that finds the best top-to-bottom path in a grid. It also needs the best left-to-right path.",
    q: "Which plan adds the least new code?",
    c: ["Swap rows and columns, call the method, and swap back.", "Copy the method and change every index by hand.", "Call the method once for each column of the grid.", "Turn the result of the method into negative numbers."],
    w: ["In the swapped grid, left to right has become top to bottom, so the tested method does the work.", "This works if every index is changed correctly, but there are now two methods to test and fix.", "The method's paths run the wrong way, however often it is called.", "Changing signs does not change the direction of a path."] }),

  // ---------- 13 Baseball elimination ----------
  p13.mc("pr-1301", "easy", {
    stem: "The Owls have 70 wins and 6 games left. The Bears have 77 wins and 2 games left.",
    q: "Can the Owls still finish with at least as many wins as the Bears?",
    c: ["No, because 70 + 6 is less than 77", "Yes, because the Owls have more games left", "Yes, if the Bears lose both of their games", "It depends on which teams the Owls play"],
    w: ["The most the Owls can reach is 76, and the Bears already have 77.", "More games left is not enough. They would need 7.", "The Bears keep their 77 wins even if they lose.", "Even winning all 6 games is not enough."] }),
  p13.mc("pr-1302", "moderate", {
    stem: "Water flows from S to T through pipes. S→A has capacity 5, S→B has 4, A→T has 3, B→T has 6, and A→B has 1.",
    q: "What is the maximum flow from S to T?",
    c: ["8", "9", "10", "7"], mono: true,
    w: ["B can receive 4 + 1 = 5 and send it on. A sends 3 straight to T and 1 through B. The total is 3 + 5.", "9 can leave S, but A can pass on only 3 + 1 = 4 of its 5.", "This adds more than the pipes from S can carry.", "This leaves out the pipe from A to B."],
    v: { cases: [{ run: "int best = 0;\nfor (int at = 0; at <= 3; at++) for (int ab = 0; ab <= 1; ab++) for (int sb = 0; sb <= 4; sb++) if (at + ab <= 5 && sb + ab <= 6) best = Math.max(best, at + ab + sb);\nSystem.out.println(best);", out: "8" }] } }),
  p13.mc("pr-1303", "moderate", {
    q: "Which statement about the maximum flow and the minimum cut of a network is always true?",
    c: ["The two values are equal.", "The flow is less than the cut.", "The cut is made of the largest pipes.", "The flow fills every pipe."],
    w: ["This is the max-flow min-cut theorem. The flow cannot be more than any cut, and it reaches the smallest one.", "They are equal, not just close.", "A minimum cut has the least total capacity, not the largest pipes.", "Pipes away from the minimum cut often have room left."] }),
  p13.mc("pr-1304", "difficult", {
    stem: "A network models the games left among other teams. Each unit of flow is one win given to a team, and the pipe out of each team has a capacity of the wins it may still get without passing the team in question.",
    q: "What does it mean if the maximum flow cannot use every game?",
    c: ["Some team must pass the team in question, so it is eliminated.", "Some games will be canceled, so the season cannot finish.", "The team in question can still win if it wins all its games.", "The network has a cycle, so the flow is not correct."],
    w: ["There is no way to share out the wins and keep every team at or below the limit.", "Every game is played and has a winner. The network shows that there is no room for all of the wins.", "The capacities already assume it wins all of its games.", "Cycles do not make a maximum flow wrong."] }),

  // ---------- 14 Boggle ----------
  p14.mc("pr-1401", "easy", {
    stem: "The words CAR, CARD, CAT, and DOG are stored in a trie, with one node for each letter and an empty root.",
    q: "How many nodes are there, not counting the root?",
    c: ["8", "13", "4", "10"], mono: true,
    w: ["C, A, R, D, and T for the first three words, which share CA and CAR. Then D, O, G. That is 5 + 3.", "This counts every letter of every word. Words that begin the same way share nodes.", "This is the number of words.", "CARD shares all of CAR, so it adds only one node."],
    v: { cases: [{ run: "HashSet<String> p = new HashSet<String>();\nfor (String w : new String[] {\"CAR\", \"CARD\", \"CAT\", \"DOG\"}) for (int i = 1; i <= w.length(); i++) p.add(w.substring(0, i));\nSystem.out.println(p.size());", out: "8" }] } }),
  p14.mc("pr-1402", "moderate", {
    stem: "A search builds strings one letter at a time from a grid of letters. The string so far is `XQ`, and no word in the dictionary begins with `XQ`.",
    q: "What should the search do?",
    c: ["Go back, because no longer string can be a word", "Go on, because a longer string may be a word", "Add `XQ` to the results and then go back", "Start again from the first letter of the grid"],
    w: ["Every longer string on this path begins with `XQ`. Stopping here is what makes the search fast enough.", "A longer string would still begin with `XQ`.", "`XQ` is not a word in the dictionary.", "Only this path is a dead end. Others from the same start may work."] }),
  p14.mc("pr-1403", "moderate", {
    stem: "A recursive search marks a cell as used, visits its neighbors, and then returns.",
    q: "Why must it unmark the cell before it returns?",
    c: ["Other paths may still use the cell.", "The same path may use the cell twice.", "Marked cells take up more memory.", "The recursion would never reach a base case."],
    w: ["A cell is off limits only while it is on the current path. Leaving it marked would hide paths that reach it another way.", "The mark is there to stop exactly that.", "The array of marks has the same size either way.", "The search still ends. It would just miss words."] }),
  p14.mc("pr-1404", "difficult", {
    q: "What can a trie do quickly that a `HashSet<String>` cannot?",
    c: ["Tell whether any stored word begins with a given prefix", "Tell whether a given word is stored in it", "Add a new word without storing it twice", "Tell how many words are stored in it"],
    w: ["The trie follows the prefix one letter at a time. A hash set would have to look through its words.", "Both do this quickly.", "Both do this. Adding a word again changes nothing.", "Both can keep a count."] }),
  p14.out("pr-1405", "moderate", {
    stem: "Consider the following method and code segment.",
    methods: `public static void build(String path, String left)
{
    if (path.length() == 2)
    {
        System.out.print(path + " ");
        return;
    }
    for (int i = 0; i < left.length(); i++)
    {
        build(path + left.substring(i, i + 1), left.substring(0, i) + left.substring(i + 1));
    }
}`,
    code: "build(\"\", \"ABC\");",
    a: "AB AC BA BC CA CB", w: "Each call uses one letter and passes on the rest, so no letter is used twice. The path stops at two letters." }),

  // ---------- 15 Burrows-Wheeler ----------
  p15.mc("pr-1501", "easy", {
    stem: "Move-to-front starts with the list A, B, C, D. For each letter it writes the letter's position in the list, starting from 0, and then moves the letter to the front.",
    q: "What is written for `CCCA`?",
    c: ["2 0 0 1", "2 2 2 0", "2 0 0 0", "3 1 1 2"], mono: true,
    w: ["C is at 2 and moves to the front, so the next two are 0. A was pushed to position 1.", "This never moves C to the front.", "After C moves to the front, A is at 1, not 0.", "Positions start from 0, not 1."],
    v: { cases: [{ run: "String l = \"ABCD\";\nfor (char c : \"CCCA\".toCharArray()) { int i = l.indexOf(c); System.out.print(i + \" \"); l = c + l.substring(0, i) + l.substring(i + 1); }", out: "2 0 0 1" }] } }),
  p15.mc("pr-1502", "moderate", {
    q: "Why is a file easier to compress after steps that bring the same letters together and turn runs into small numbers?",
    c: ["A few values become very common, and they get short codes.", "The file has fewer characters after those steps.", "Every value becomes equally common.", "The letters end up in alphabetical order."],
    w: ["Huffman coding gives short codes to common values. The more uneven the counts, the more it saves.", "Those steps keep about the same number of characters. The saving comes from the coding step.", "Equal counts are the worst case for Huffman coding.", "They are grouped by what comes next to them. Alphabetical order alone could not be undone."] }),
  p15.mc("pr-1503", "moderate", {
    stem: "The circular suffixes of a string are all the strings made by moving letters from the front to the back. For `TOP` they are TOP, OPT, and PTO.",
    q: "In sorted order, what are the last letters of the circular suffixes of `TOP`?",
    c: ["T O P", "O P T", "P T O", "T P O"], mono: true,
    w: ["Sorted, they are OPT, PTO, TOP. The last letters are T, O, P.", "These are the first letters of the sorted suffixes.", "These are the last letters in the order the suffixes were made.", "PTO ends in O and comes second, so O is in the middle."],
    v: { cases: [{ run: "String[] s = {\"TOP\", \"OPT\", \"PTO\"};\nArrays.sort(s);\nfor (String x : s) System.out.print(x.charAt(2) + \" \");", out: "T O P" }] } }),
  p15.mc("pr-1504", "difficult", {
    stem: "A string has 1,000,000 characters. A program must sort its circular suffixes.",
    q: "Why should it sort starting positions, not the suffixes themselves?",
    c: ["The suffixes together would hold 10¹² characters.", "Strings cannot be compared in Java.", "Two circular suffixes always tie.", "Numbers sort in a different order from strings."],
    w: ["There are a million suffixes of a million characters each. A starting position says the same thing in one `int`.", "`compareTo` compares strings. The trouble is making so many of them.", "Most differ within a few characters.", "The positions are sorted by the suffixes they stand for, not as numbers."] }),
  p15.mc("pr-1505", "moderate", {
    stem: "In a Huffman code, A is `0`, B is `10`, and C is `11`.",
    q: "Which message does `0101100` stand for?",
    c: ["A B C A A", "A B A C A", "B B C A", "A C B A A"], mono: true,
    w: ["0 is A, 10 is B, 11 is C, and then 0 and 0. No code is the start of another, so there is only one way to read it.", "After `0 10` the next bits are `11`, which is C.", "The first bit is 0, which is A.", "After the first 0 come `10`, which is B."],
    v: { cases: [{ run: "String s = \"0101100\", c = \"\";\nfor (char b : s.toCharArray()) { c += b; if (c.equals(\"0\")) { System.out.print(\"A \"); c = \"\"; } else if (c.equals(\"10\")) { System.out.print(\"B \"); c = \"\"; } else if (c.equals(\"11\")) { System.out.print(\"C \"); c = \"\"; } }", out: "A B C A A" }] } }),
];
