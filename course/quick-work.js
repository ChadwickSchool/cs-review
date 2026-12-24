// Labs 15 to 18, quicksort: what the student reads beside the code, and the files they start with. All four are tests first, with the teaching on the
// page. Figures are in figures.js: [[fig name]] and [[ask Question || Answer]].
import { speedGuide } from "./faster-work.js";
const unit = "quick", start = (cls, body) => `import static org.junit.Assert.*;\n\nimport org.junit.Test;\n\npublic class ${cls}Test {\n\n${body}\n    // A test for an exception looks like this:\n    //     @Test(expected = IllegalArgumentException.class)\n    //     public void nameOfTheTest() { ... one line that should throw ... }\n\n}\n`;
export const ROW = (how) => `| | what it does |
|---|---|
| \`new Row(3, 1, 2)\` | A row. For your tests. An array works too: \`new Row(numbers)\`. |
| \`int length()\` | How many items there are. |
${how}
| \`void swap(int i, int j)\` | Swaps two items. |
| \`long compares()\`, \`boolean isSorted()\` | For your tests. |
| \`String toString()\` | The items, such as \`[1, 2, 3]\`. Only for your tests. |`;
export const LESS = "| `boolean less(int i, int j)` | Is the item at i smaller than the item at j? |";
const LUCK = "For luck, use `Math.random()`, `java.util.Random`, or `StdRandom`.";

export const quick = {
  task: "quick", n: 15, unit, label: "Lab 15", title: "Quicksort", topic: "Partitioning, and why the shuffle matters",
  main: { file: "Quick.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("`partition` and `sort` do not compare too often."),
  teach: `Mergesort makes about as few compares as a sort can, and it needs a second array. **Quicksort** works inside the row it is given. Java uses a kind of quicksort when you sort an array of \`int\`.

### Partitioning

Pick one item, the **pivot**. Move the smaller items to its left and the bigger ones to its right. Now the pivot is in its final place, before anything else is in order:

[[fig partition]]

i looks for an item that belongs on the right. j looks for one that belongs on the left. When both have stopped, swap the two.

[[ask i and j also stop at items that are equal to the pivot, and swap them. Is that a waste? || It looks like one. Try the row with many equal items: the pivot ends up in the middle. If i went past equal items, the pivot would end up at one end.]]

### Sorting

Partition the row. Then sort the left part and the right part the same way. There is nothing to merge, because everything on the left is already smaller than everything on the right.

[[fig quicksort]]

### The best case and the worst case

If every pivot lands in the middle, there are lg n levels, and each level costs about n compares. That is n lg n, like mergesort.

Now choose the row that is in order already. The pivot is the smallest item every time, so each partition takes only one item off. That is n + (n - 1) + (n - 2) + ..., about n² / 2.

[[ask 1,000,000 items that are in order already, at a billion compares a second. How long does that take? || 500 billion compares, so more than 8 minutes. It is also 1,000,000 calls deep, and Java runs out of stack long before the end.]]

### The shuffle

Rows that are in order already are common. So **shuffle first**. Then it does not matter what the row looked like, and only bad luck could make it slow:

| n = 1,000,000 | Compares |
|---|---|
| Mergesort, at most | 20 million |
| Quicksort with a shuffle, usually | 25 million |
| Quicksort with no shuffle, on a row in order | 500 billion |

On average it is about 1.39 n lg n. Going over 2n lg n almost never happens, even once in 100,000 runs.

[[ask Mergesort makes fewer compares. Why is quicksort often faster? || A compare is not all of the work. Mergesort copies every item to another array and back on every level. Quicksort only moves the items that are on the wrong side.]]

Quicksort is **not stable**. The swaps are long, and equal items jump over each other.

Based on section 2.3 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 288 to 296.`,
  read: `A \`Row\` is the same as in Lab 7. You can only compare and swap, so there is no second array.

${ROW(LESS)}

**You write** two methods in \`Quick\`.

| | what it promises |
|---|---|
| \`public static int partition(Row r, int lo, int hi)\` | The pivot is the item at \`lo\`. Moves the items from \`lo\` to \`hi\` around, and returns the place where the pivot ends up. Nothing to its left is bigger, and nothing to its right is smaller. The items before \`lo\` and after \`hi\` stay the same. |
| \`public static void sort(Row r)\` | Puts the whole row in order. |

- With n items from \`lo\` to \`hi\`, \`partition\` makes at most **n + 1** compares.
- \`sort\` makes at most **2n lg n** compares, with lg n rounded up, for **any** row: in order, in reverse, or all the same. That is 20,000 for 1,000 items.
- \`sort\` takes an empty row. Null is an \`IllegalArgumentException\`.

${LUCK} Nothing else from \`java.util\`.`,
  gates: [{
    test: "QuickTest", cls: "Quick", opens: ["Quick.java"],
    testing: `**First, tests for Quick.** \`Quick.java\` opens when they are good enough.

Your tests run on a correct \`Quick\`, where all of them must pass. Then they run on 14 broken ones, some with a broken \`partition\` and some with a broken \`sort\`. Catch at least 10, with at least 7 tests.

1. A correct \`partition\` can leave the items on each side in any order. So do not check the whole row. Check the place that it returns, and the item that is there.
2. That place depends only on how many items are smaller than the pivot, if no other item is equal to it. Choose rows where you know it.
3. Partition a part in the middle of a longer row. The items on both sides of it stay the same.
4. Try a row where the last item is the smallest, and count compares: \`r.compares()\` is at most n + 1.
5. For \`sort\`: no items, null, and more than 100 items.
6. Sort 5,000 items that are in order already, and 5,000 that are all the same. Check the compares each time. A correct sort may use all 2n lg n.
7. Press **Check my tests**.`,
    building: `**Your tests are accepted. Write Quick.**

1. \`partition\`: start with \`i = lo\` and \`j = hi + 1\`. Move each one **before** you compare.
2. i can run off the right end, so check it. j cannot run off the left end. Why not?
3. Stop when i and j have met or passed each other. Then one last swap puts the pivot in its place. Is that place i or j?
4. \`sort\`: shuffle the row with \`swap\`, as in Lab 9. Then call a private method that sorts from \`lo\` to \`hi\`.
5. **Run main** shows one partition, and then the compares as n grows. Take the shuffle out for a moment and run it again.

**Challenge, not graded:** 1,000,000 random items with at most 1.15 n lg n compares, about 23 million. Look at three items first, and use the middle one of them as the pivot.` }],
  starters: {
    "QuickTest.java": start("Quick", `    @Test\n    public void pivotInTheMiddle() {\n        Row r = new Row(3, 5, 1, 4, 2);\n        assertEquals(2, Quick.partition(r, 0, 4));\n    }\n`),
    "Quick.java": `public class Quick {\n\n    // The pivot is the item at lo.\n    public static int partition(Row r, int lo, int hi) {\n        return lo;\n    }\n\n    public static void sort(Row r) {\n\n    }\n}\n` },
};

export const select = {
  task: "select", n: 16, unit, label: "Lab 16", title: "Selection", topic: "The middle item, or the first ten, without sorting",
  main: { file: "Select.java", args: "kth", label: "what to run", choices: ["kth", "fastest"] },
  guide: speedGuide("`kth` and `fastest` do not compare too often."),
  teach: `A race has 100,000 runners. What was the middle time? Who are the ten fastest? You could sort all of the times, and then look. That does far more work than the question needs.

### Half of quicksort

Partition the row once. The pivot is in its final place, and you know which place that is. If you are looking for place 50,000 and the pivot landed in place 70,000, the answer is on the left. The right side does not matter any more.

[[fig kth]]

Quicksort works on both sides. **Quickselect** works on one side, and forgets the other.

[[ask This looks like binary search. What is different? || Binary search needs a row that is in order, and one look rules out half. Here the row is mixed up, so ruling out a side takes a look at every item that is left.]]

### Why it is about n, and not n lg n

If every pivot cut the row in half, the compares would be

n + n/2 + n/4 + n/8 + ...

However long you go on, that sum never gets to 2n. Real pivots are not that good. Finding the middle item takes about **3.4 n** compares on average, and the smallest or the largest takes about 2n.

| n = 1,000,000 | Compares, about |
|---|---|
| Sort everything first | 25,000,000 |
| Quickselect, the middle item | 3,400,000 |

[[ask What is the worst case, and what keeps you safe from it? || The pivot is always the smallest or the largest item that is left, and that takes n² / 2. Luck keeps you safe: shuffle first, or pick each pivot at random.]]

### The first ten

After you have found place 9, the ten smallest items are in places 0 to 9, because everything smaller is on the left. They are not in order yet. But now only ten items need sorting.

[[ask You want the first m of n in order. What does it cost? || About n to select them, and m lg m to sort them. When m is small, the sorting costs next to nothing.]]

Based on sections 2.3 and 2.5 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 345 to 347.`,
  read: `A \`Row\` is the same as in Lab 15.

${ROW(LESS)}

**You write** two methods in \`Select\`.

| | what it promises |
|---|---|
| \`public static void kth(Row r, int k)\` | Afterwards, place k holds the item that would be there if the row were in order. Nothing to its left is bigger, and nothing to its right is smaller. |
| \`public static void fastest(Row r, int m)\` | Afterwards, places 0 to m - 1 hold the m smallest items, in order. |

- Places count from 0. So \`kth(r, 0)\` puts the smallest item first.
- With n items, \`kth\` makes at most **10n** compares. A good one needs about 3.4n, so even bad luck stays under the limit.
- \`fastest\` makes at most **10n + 2m lg m** compares, with lg m rounded up.
- Both limits hold for any row: in order, in reverse, or all the same.
- k goes from 0 to n - 1, and m from 0 to n. Anything else is an \`IllegalArgumentException\`, and so is null.

${LUCK} Nothing else from \`java.util\`.`,
  gates: [{
    test: "SelectTest", cls: "Select", opens: ["Select.java"],
    testing: `**First, tests for Select.** \`Select.java\` opens when they are good enough.

Your tests run on a correct \`Select\`, where all of them must pass. Then they run on 14 broken ones, some with a broken \`kth\` and some with a broken \`fastest\`. Catch at least 10, with at least 7 tests.

1. How do you find out which item is at place k? Use \`less\`: every item before k must not be bigger, and every item after k must not be smaller. Write a private method that checks this.
2. Try the first place, the last place, and one in between. Use more than 100 items once.
3. For \`fastest\`, check that places 0 to m - 1 are in order, and that nothing after them is smaller.
4. Is it faster than sorting? For 100,000 random items, sorting takes about 20n compares. A correct \`kth\` takes at most 10n. Read \`r.compares()\` before you use \`less\` yourself.
5. Do the same for 5,000 items in order, and for 5,000 that are all the same.
6. m = 0 is allowed. k = n is not. And null.`,
    building: `**Your tests are accepted. Write Select.**

1. Bring your \`partition\` from Lab 15, as a private method. Try to write it without looking first.
2. \`kth\`: no recursion is needed. Keep \`lo\` and \`hi\`. Partition, look where the pivot landed, and move one of them.
3. Before each partition, swap a random item to \`lo\`. Or shuffle the whole row once.
4. \`fastest\`: call \`kth\` first. Which k? Then sort a small part with quicksort.
5. **Run main** shows the compares for bigger and bigger rows. The number in the column compares / n stays about the same.

Press **Submit** when your tests pass.` }],
  starters: {
    "SelectTest.java": start("Select", `    @Test\n    public void smallestFirst() {\n        Row r = new Row(4, 2, 5, 1, 3);\n        Select.kth(r, 0);\n        for (int i = 1; i < 5; i++) assertTrue(r.less(0, i));\n    }\n`),
    "Select.java": `public class Select {\n\n    public static void kth(Row r, int k) {\n\n    }\n\n    public static void fastest(Row r, int m) {\n\n    }\n}\n` },
};

export const equals = {
  task: "equals", n: 17, unit, label: "Lab 17", title: "Equal Items", topic: "Quicksort in three parts, and which sort to use when",
  main: { file: "Quick3.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("`partition` and `sort` do not compare too often."),
  teach: `Sort a million people by the month they were born. There are only 12 different values, so nearly everything is equal to something else. Quicksort from Lab 15 does not notice. It goes on splitting parts where every item is the same.

### Three parts

In Lab 10 you put stripes of three colors in order, in one pass. Now the colors are **smaller than the pivot**, **equal to it**, and **bigger**:

| lo to lt - 1 | lt to i - 1 | i to gt | gt + 1 to hi |
|---|---|---|---|
| smaller | equal | not looked at yet | bigger |

[[fig threeway]]

Everything that is equal to the pivot is in its final place, all at once. Only the smaller part and the bigger part are left to sort.

[[ask Every item is the same. How many compares does the whole sort take? || n - 1. One pass puts everything in the middle part, and nothing is left to sort.]]

### Fewer values, less work

An item is done as soon as a pivot of its own value comes up. With 12 different values, that takes a few passes, however many items there are:

| Different values among 1,000,000 | Compares, about |
|---|---|
| 1 | 1,000,000 |
| 2 | 1,500,000 |
| 12 | 4,000,000 |
| All different | 25,000,000 |

[[ask Lab 14 says that no sort can beat about n lg n compares. How can this one take only n? || Lab 14 counted the orders of n different items. When many are equal, there are far fewer orders to tell apart. With all of them equal, there is only one.]]

### Which sort, when?

| | Compares | Stable | Extra memory |
|---|---|---|---|
| Selection sort | n² / 2, always | No | None |
| Insertion sort | n to n² / 2 | Yes | None |
| Mergesort | At most n lg n | Yes | A second array |
| Quicksort | About 1.39 n lg n, with luck | No | Next to none |
| Quicksort in three parts | n to 1.39 n lg n, with luck | No | Next to none |

- A row that is short or nearly in order: insertion sort.
- Equal items have to keep their order: mergesort.
- Numbers, and a lot of them: quicksort.

[[ask Arrays.sort in Java uses a kind of quicksort for an int[], and a kind of mergesort for objects. Why not the same for both? || Nobody can tell two equal ints apart, so stable means nothing for them, and quicksort saves the memory. Two equal objects can differ in other ways, so there a stable sort matters.]]

Based on sections 2.3 and 2.5 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 298 to 301, and page 342.`,
  read: `This \`Row\` has \`compare\` in place of \`less\`. One call tells you which of the three it is.

${ROW("| `int compare(int i, int j)` | Under 0 if the item at i is smaller than the item at j, 0 if they are equal, over 0 if it is bigger. |")}

**You write** two methods in \`Quick3\`.

| | what it promises |
|---|---|
| \`public static int[] partition(Row r, int lo, int hi)\` | The pivot is the item at \`lo\`. Puts the smaller items first, then the ones that are equal to it, then the bigger ones. Returns two places: the first and the last item that is equal to the pivot. The items before \`lo\` and after \`hi\` stay the same. |
| \`public static void sort(Row r)\` | Puts the whole row in order. |

- With n items from \`lo\` to \`hi\`, \`partition\` makes at most **n - 1** compares.
- With d different values in the row, \`sort\` makes at most **2n(lg d + 1)** compares, with lg d rounded up. That is 2n when every item is the same, and 10n for 12 values.
- This holds for any row, in order or not.
- \`sort\` takes an empty row. Null is an \`IllegalArgumentException\`.

${LUCK} Nothing else from \`java.util\`.`,
  gates: [{
    test: "Quick3Test", cls: "Quick3", opens: ["Quick3.java"],
    testing: `**First, tests for Quick3.** \`Quick3.java\` opens when they are good enough.

Your tests run on a correct \`Quick3\`, where all of them must pass. Then they run on 13 broken ones. Catch at least 9, with at least 7 tests.

1. For \`partition\`, use rows where the pivot comes up two or three times. \`assertArrayEquals(new int[] { 2, 4 }, ...)\` checks both places.
2. Then check the row: \`r.compare(i, 2)\` is under 0 before place 2, 0 from 2 to 4, and over 0 after that. A correct class can leave the smaller ones in any order, and the bigger ones too.
3. Put two bigger items at the end of the part, so that one bigger item comes back in a swap for another.
4. Partition a part in the middle of a longer row.
5. Count the compares of one \`partition\`.
6. Sort 5,000 items that are all the same, with at most 10,000 compares. Then 5,000 different ones that are in order already.
7. More than 100 items, none, and null.`,
    building: `**Your tests are accepted. Write Quick3.**

1. Draw a row on paper with \`lt\`, \`i\`, and \`gt\` at the start. What is unknown?
2. The pivot is always at \`lt\`, so compare i with \`lt\`. Call \`compare\` once for each item, and keep the answer in a variable.
3. Three cases, and two of them swap. In one of the three, i does not move.
4. \`sort\`: shuffle, or pick each pivot at random. The recursion skips everything from \`lt\` to \`gt\`.
5. **Run main** sorts 100,000 items with more and more different values.

Press **Submit** when your tests pass.` }],
  starters: {
    "Quick3Test.java": start("Quick3", `    @Test\n    public void threeFives() {\n        Row r = new Row(5, 9, 5, 1, 5);\n        assertArrayEquals(new int[] { 1, 3 }, Quick3.partition(r, 0, 4));\n    }\n`),
    "Quick3.java": `public class Quick3 {\n\n    // The pivot is the item at lo. Returns the first and the last place of the items that are equal to it.\n    public static int[] partition(Row r, int lo, int hi) {\n        return new int[] { lo, lo };\n    }\n\n    public static void sort(Row r) {\n\n    }\n}\n` },
};

export const jars = {
  task: "jars", n: 18, unit, label: "Lab 18", title: "Lids and Jars", topic: "Partitioning when you cannot compare two of a kind",
  main: { file: "Match.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("`fit` is not called too often."),
  teach: `A box has n jars and n lids, all of different sizes. Each lid fits exactly one jar. The sizes are so close that you cannot tell which of two lids is bigger by looking at them. The same goes for two jars. All you can do is **try a lid on a jar**: it is too small, it fits, or it is too big.

Put every lid on its jar.

### The slow way

Take a lid and try the jars until one fits. Then take the next lid. That is about n² / 4 tries, and for 100,000 jars it is 2.5 billion.

[[ask Why not sort the lids, sort the jars, and put them side by side? || Every sort so far compares two items of the same kind. Here you cannot compare a lid with a lid.]]

### What one lid can tell you

Try one lid on every jar. That finds its jar, and it does more: each other jar is now known to be smaller or bigger. The lid was a **pivot** for the jars.

Now the lids are still mixed up. But you have a jar that you know something about.

[[ask What can you do with the jar that fits? || Try every other lid on it. A lid that is too small for it belongs with the small jars, and a lid that is too big belongs with the big jars.]]

[[fig jars]]

After about 2n tries, one pair is done, and the rest has become two smaller boxes that have nothing to do with each other. That is quicksort, with two rows that are partitioned by each other.

[[ask Which lid should go first? || A random one. If you always take the first, and the lids are in order, every split is as bad as it can be.]]

### How few tries could it be?

Count the results, as in Lab 14. n lids can belong to n jars in 1 x 2 x 3 x ... x n ways. One try has **three** answers, so k tries can tell at most 3 to the power k apart.

[[ask 4 lids can go on 4 jars in 24 ways. How many tries, at least? || 3. Two tries have at most 9 results, and three have 27. For big n this grows like n lg n, so no method can do much better than yours.]]

Based on exercise 2.3.15 in *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read page 305.`,
  read: `| | what it does |
|---|---|
| \`new Jars(lids, jars)\` | A box, from two arrays with the same sizes in them. For your tests. |
| \`Jars.mixed(n)\` | n lids and n jars, mixed up. For your tests. |
| \`int length()\` | How many jars there are. There are just as many lids. |
| \`int fit(int lid, int jar)\` | Tries the lid at one place on the jar at another. Under 0 if the lid is too small, 0 if it fits, over 0 if it is too big. This is what counts. |
| \`void swapLids(int i, int j)\`, \`void swapJars(int i, int j)\` | Swaps two lids, or two jars. |
| \`long tries()\` | How many times \`fit\` was called. For your tests. |
| \`boolean isMatched()\` | Does every lid fit the jar at the same place? For your tests. |

**You write** one method in \`Match\`: \`public static void match(Jars j)\`.

- Afterwards, the lid at each place fits the jar at that place. The pairs can be in any order.
- With n jars, it calls \`fit\` at most **4n lg n** times, with lg n rounded up. That is 40,000 for 1,000 jars.
- This holds however the lids and jars are mixed up, and also if they are in order already.
- An empty box is fine. Null is an \`IllegalArgumentException\`.

${LUCK} Nothing else from \`java.util\`.`,
  gates: [{
    test: "MatchTest", cls: "Match", opens: ["Match.java"],
    testing: `**First, tests for Match.** \`Match.java\` opens when they are good enough.

Your tests run on a correct \`Match\`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 5 tests.

1. Match a few lids and jars that you mixed up yourself.
2. Use \`Jars.mixed(n)\` for many small boxes. A broken class can be lucky once, so use a loop.
3. More than 50 jars, none, and null.
4. Count tries for 3,000 jars. The limit is 4 x 3,000 x 12.
5. The same with 3,000 lids and jars that are in order already.`,
    building: `**Your tests are accepted. Write Match.**

1. Write a private method for the places \`lo\` to \`hi\`, as in quicksort.
2. Swap a random lid to \`lo\`. Partition the jars with it, in three parts, as in Lab 17. The middle part has one jar.
3. Remember where that jar is now. Partition the lids with it. Take care that you do not lose track of the lid that you know fits.
4. The lid and its jar have to end up at the same place. Which place is that?
5. Do the same for the places to its left, and to its right.

If it gets confusing, use seven scraps of paper for the lids and seven for the jars. **Run main** shows a box of seven, and then the tries as n grows. Press **Submit** when your tests pass.` }],
  starters: {
    "MatchTest.java": start("Match", `    @Test\n    public void three() {\n        Jars j = new Jars(new int[] { 2, 3, 1 }, new int[] { 1, 2, 3 });\n        Match.match(j);\n        assertTrue(j.isMatched());\n    }\n`),
    "Match.java": `public class Match {\n\n    public static void match(Jars j) {\n\n    }\n}\n` },
};
