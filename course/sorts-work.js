// Labs 6 to 10, elementary sorts: what the student reads beside the code, and the files they start with. The teaching is on the page, with figures from
// figures.js: [[fig name]] and [[ask Question || Answer]]. Lab 6 has machines on the server (algs-grader/labs/sorts). The others are tests first.
import { speedGuide } from "./faster-work.js";
const unit = "sorts", book = (pages) => `Based on section 2.1 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages ${pages}.`;
const testStart = (cls, body) => `import static org.junit.Assert.*;\n\nimport org.junit.Test;\n\npublic class ${cls}Test {\n\n${body}\n    // A test for an exception looks like this:\n    //     @Test(expected = IllegalArgumentException.class)\n    //     public void nameOfTheTest() { ... one line that should throw ... }\n\n}\n`;
export const KINDS = [["selection", "selection sort"], ["insertion", "insertion sort"], ["bubble", "bubble sort"], ["shell", "shellsort"]];

export const sorts = {
  task: "sorts", n: 6, unit, lab: true, title: "Mystery Sorts", gates: [], topic: "How four sorts behave on different rows",
  main: { file: "Compare.java", args: "A", label: "Sort", choices: ["A", "B", "C", "D", "E"] },
  score: (lab) => Math.round(((lab?.got || 0) / 16) * 400) / 10 + 12 * Object.keys(lab?.done || {}).length,
  read: `A sort puts items in order. There are many ways to do it, and they do very different amounts of work. In this lab you learn how four of them work, and then you tell them apart without seeing their code.

## What gets counted

Nearly every sort does two things: it **compares** two items, and it **swaps** two items. Those counts say more than a stopwatch does, because they are the same on every computer.

## Selection sort

Find the smallest item and swap it into the first place. Find the smallest of the rest and swap it into the second place. Go on to the end. Step through it:

[[fig selection]]

Try it on a row that is in order. It does all of the compares again. It cannot know that the row was in order.

[[ask How many compares does it take for 8 items, whatever the row is? || 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28. For n items it is n(n - 1) / 2.]]

## Insertion sort

Go from left to right. Each item moves left, past every item that is bigger, and then stops. This is how most people sort cards in their hand.

[[fig insertion]]

Now try the row that is in order, and the one in reverse. The work depends on the row.

[[ask What does insertion sort do with a row of 8 that is in order? || 7 compares and no swaps. Each item is compared once, with the one before it, and stays.]]

## Bubble sort

Go through the row and swap any two neighbors that are the wrong way around. Do that again until a pass has no swaps.

[[fig bubble]]

After the first pass the biggest item is at the end. A row that is in order takes one pass.

## Shellsort

First compare items that are far apart, so that items can take big jumps. Then use smaller and smaller steps. The last step is 1, and by then the row is nearly in order. Lab 8 is about this one.

[[fig shell]]

## Telling them apart

Each sort is quick on some rows and slow on others. A good test is a row where two sorts do **different** amounts of work.

[[ask A sort takes 999 compares for 1,000 items in order. Which sorts could it be? || Insertion sort or bubble sort. Selection sort takes 499,500 there, and shellsort about 4,800. You need another row to tell the first two apart.]]

${book("244 to 262")} Bubble sort is not in the book.`,
  part1: `Write \`Compare.java\`.

| | what it returns |
|---|---|
| \`sorted(n)\` | 1, 2, 3, ..., n |
| \`reversed(n)\` | n, ..., 3, 2, 1 |
| \`random(n)\` | The numbers from 1 to n, mixed up. A new order each time. |
| \`nearlySorted(n)\` | The numbers from 1 to n, with a few neighbors swapped. At least 1 pair is out of order, and at most n pairs. |
| \`name(s)\` | \`"selection"\`, \`"insertion"\`, \`"bubble"\`, or \`"shell"\` |

A \`Sorter\` sorts a copy of your array and tells you what it cost:

| | what it does |
|---|---|
| \`new Sorter("A")\` | Your sort A. |
| \`long compares(int[] a)\` | Sorts a copy of a. Returns the number of compares. |
| \`long swaps(int[] a)\` | The same, and returns the number of swaps. |

An array can have at most 5,000 numbers.

1. Write the four arrays. \`StdRandom.shuffle(a)\` mixes an array up.
2. In \`main\`, print the compares and swaps for each array. Press **Run main** and look at your five sorts.
3. Decide which numbers tell the sorts apart, and write \`name\`.
4. Press **Check my program**. It has eight tests for your arrays, and eight sorts to name.`,
  part2: `Say which sort each one is. Then predict: how many compares does it take for **1,000,000 numbers that are in order already**? That is far more than it can run here, so use a formula, or a doubling test as in Lab 1.

At the start, one of the four kinds is there twice. For shellsort, a prediction within a factor of 2 is right, because its count goes up in jumps. For the others it has to be within 5%.

You get one answer for each. If it is wrong, you see what it was, and you get a different one to try.`,
  starters: { "Compare.java": `import edu.princeton.cs.algs4.StdOut;
import edu.princeton.cs.algs4.StdRandom;

public class Compare {

    // 1, 2, 3, ..., n
    public static int[] sorted(int n) {
        return new int[n];
    }

    // n, ..., 3, 2, 1
    public static int[] reversed(int n) {
        return new int[n];
    }

    // The numbers from 1 to n, mixed up.
    public static int[] random(int n) {
        return new int[n];
    }

    // The numbers from 1 to n, with a few neighbors swapped.
    public static int[] nearlySorted(int n) {
        return new int[n];
    }

    // "selection", "insertion", "bubble", or "shell"
    public static String name(Sorter s) {
        return "";
    }

    // Prints a table for one sort. args[0] is its name, A to E.
    public static void main(String[] args) {
        Sorter s = new Sorter(args[0]);
        int[] a = sorted(1000);
        StdOut.println("in order: " + s.compares(a) + " compares, " + s.swaps(a) + " swaps");
    }
}
` },
};

const ROW = `A \`Row\` holds the items. You cannot read them. You can compare two and swap two, and it counts both.

| | what it does |
|---|---|
| \`new Row(3, 1, 2)\`, \`Row.of("SORT")\` | A row of numbers, or of letters. For your tests. An \`int\` array works too. |
| \`int length()\` | How many items there are. |
| \`boolean less(int i, int j)\` | Is the item at i smaller than the item at j? |
| \`void swap(int i, int j)\` | Swaps the items at i and j. |
| \`long compares()\`, \`long swaps()\` | The counts so far. |
| \`boolean isSorted()\` | Is it in order? Free, and only for your tests. |
| \`String toString()\` | What is in it, such as \`ORST\` or \`[1, 2, 3]\`. Only for your tests. |`;

export const twosorts = {
  task: "twosorts", n: 7, unit, label: "Lab 7", title: "Two Sorts", topic: "Selection sort, insertion sort, and counting what they do",
  main: { file: "Insertion.java", all: true, args: "selection", label: "which sort", choices: ["selection", "insertion"] },
  guide: speedGuide("There are no more compares and swaps than the page allows."),
  teach: `### Selection sort

[[fig selection]]

Once a place is filled, that item never moves again. So each pass looks only at the rest.

- **Compares:** n - 1 in the first pass, then n - 2, and so on. That is always n(n - 1) / 2.
- **Swaps:** one for each pass, so at most n. No other simple sort moves items so little.

[[ask When would that matter? || When moving an item costs far more than looking at it. Think of crates in a warehouse: reading the labels is quick, and moving a crate is not.]]

### Insertion sort

[[fig insertion]]

The items on the left are in order, and their places are not final. A smaller item can still push in.

An **inversion** is a pair of items that are the wrong way around. In 3, 1, 2 there are two: 3 and 1, and 3 and 2. Each swap of two neighbors fixes exactly one inversion. So:

- **Swaps:** exactly the number of inversions.
- **Compares:** at most the number of inversions, plus n - 1. Each item has at most one compare that says stop.

A mixed up row has about n² / 4 inversions. A row that is nearly in order has only a few, and then insertion sort is very fast.

[[ask How many inversions are in 4, 3, 2, 1? || Every pair is the wrong way around, so 3 + 2 + 1 = 6.]]

### Items that are equal

Two equal items are not the wrong way around. Insertion sort leaves them alone, so they keep their order. A sort that does that is called **stable**. Selection sort is not: its long swaps can carry an item past an equal one.

${book("244 to 257")}`,
  read: `${ROW}

**You write** \`public static void sort(Row r)\` in two classes. It puts the row in order, smallest first.

| | Most compares | Most swaps |
|---|---|---|
| \`Selection\` | n(n - 1) / 2 | n |
| \`Insertion\` | inversions + n - 1 | inversions |

A row can be empty. Null is an \`IllegalArgumentException\`. You may use \`java.lang\`, \`StdIn\`, and \`StdOut\`.`,
  gates: [{
    test: "SelectionTest", cls: "Selection", opens: ["Selection.java"],
    testing: `**First, tests for Selection.** \`Selection.java\` opens when they are good enough.

Your tests run on a correct \`Selection\`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 6 tests.

1. Sort a few short rows. Put the smallest item first in one, last in another, and in the middle.
2. Try a row where the first item is already in its place and the others are not.
3. Try no items, one item, and more than 50. A loop can fill an \`int\` array.
4. Test the counts for a row of 80: \`compares()\` and \`swaps()\`. A correct class may use all n swaps.
5. Press **Check my tests**.`,
    building: `**Your Selection tests are accepted. Write Selection.**

1. One loop for the place you are filling. Inside it, one loop that finds the smallest of the rest.
2. Keep the **index** of the smallest, not the item. You cannot read the item.
3. Swap once, after the inside loop has ended.` }, {
    test: "InsertionTest", cls: "Insertion", opens: ["Insertion.java"],
    testing: `**Now, tests for Insertion.** \`Insertion.java\` opens when they are good enough.

Your tests run on a correct \`Insertion\`, and then on 10 broken ones. Catch at least 7, with at least 6 tests.

1. Use the rows from your Selection tests again.
2. Sort a row in reverse order, where every item has to move a long way.
3. A row of 80 that is in order takes at most 79 compares.
4. How many swaps for 4, 4, 4, 4? Work it out first.`,
    building: `**Your Insertion tests are accepted. Write Insertion.**

1. One loop for the next item. Inside it, one loop that moves the item left.
2. The inside loop stops in two cases: the item is at the front, or the one before it is not bigger. Check for the front first.
3. Compare the same two places that you swap.

When both sets of tests pass, press **Submit**. **Run main** shows the counts for four kinds of rows. Compare the two sorts on a row that is nearly in order.` }],
  starters: {
    "SelectionTest.java": testStart("Selection", `    @Test\n    public void aWord() {\n        Row r = Row.of("SORT");\n        Selection.sort(r);\n        assertEquals("ORST", r.toString());\n    }\n`),
    "Selection.java": `public class Selection {\n\n    public static void sort(Row r) {\n\n    }\n}\n`,
    "InsertionTest.java": testStart("Insertion", `    @Test\n    public void aWord() {\n        Row r = Row.of("SORT");\n        Insertion.sort(r);\n        assertEquals("ORST", r.toString());\n    }\n`),
    "Insertion.java": `public class Insertion {\n\n    public static void sort(Row r) {\n\n    }\n}\n` },
};

export const shell = {
  task: "shell", n: 8, unit, label: "Lab 8", title: "Shellsort", topic: "Big steps first, and why the steps matter",
  main: { file: "Shell.java", args: "shell", label: "what to run", choices: ["shell", "slow"], all: true },
  guide: speedGuide("`Shell` stays under 2n√n compares, and your slow row is slow enough."),
  teach: `Insertion sort is slow for one reason: an item moves only one place at a time. If the smallest item is at the far end, it takes n - 1 swaps to bring it home.

### h-sorting

Pick a step h. Run insertion sort on items that are h apart: compare the item at i with the one at i - h, and jump. Afterwards the row is **h-sorted**: each item is at least as big as the one h places before it.

A row that is 4-sorted is not in order yet. But no item is far from its place, and that is where insertion sort is fast.

### Shellsort

h-sort with a big step, then a smaller one, and so on. The last step is **1**, which is plain insertion sort, so the row always ends in order.

[[fig shell]]

[[ask What would go wrong without the pass with step 1? || The row would be 4-sorted and not in order. Neighbors would never have been compared.]]

### Which steps?

The usual ones are 1, 4, 13, 40, 121, ... Each is 3 times the one before, plus 1. Start with one that is about a third of n, and divide by 3 each time.

| n, mixed up | Insertion sort | Shellsort with those steps |
|---|---|---|
| 1,000 | about 250,000 | about 14,000 |
| 100,000 | about 2,500,000,000 | about 4,000,000 |

Nobody knows a formula for the average number of compares, and nobody knows the best steps.

### Bad steps

1, 2, 4, 8, 16, ... looks just as good. On a mixed up row it is fine. On some rows it is terrible, and the second half of this lab is to find one.

${book("258 to 262")}`,
  read: `${ROW}

**You write** two classes.

\`Shell\` has \`public static void sort(Row r)\`. It puts the row in order.

- With n items, it makes at most **2n√n compares**, on every row in the tests. That is 63,245 for 1,000 items.
- A row can be empty. Null is an \`IllegalArgumentException\`.

\`SlowInput\` has \`public static int[] make(int n)\`. It returns the numbers from 1 to n, each one once, in an order that is as bad as you can find for a shellsort with the steps ..., 16, 8, 4, 2, 1.

- That sort has to make at least **n² / 16 compares** on your row. For 1,000 numbers that is 62,500. On a mixed up row it makes about 25,000.

You may use \`java.lang\`, \`StdIn\`, and \`StdOut\`.`,
  gates: [{
    test: "ShellTest", cls: "Shell", opens: ["Shell.java", "SlowInput.java"],
    testing: `**First, tests for Shell.** \`Shell.java\` and \`SlowInput.java\` open when they are good enough.

Your tests run on a correct \`Shell\`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 6 tests.

1. Your tests from Lab 7 are a good start: short rows, a word, no items, one item, null.
2. Put the smallest item last, and the biggest first.
3. Sort more than 100 items.
4. Sort 1,000 items in reverse order. \`compares()\` is at most 63,245. A correct class may use all of them.
5. One broken version has bad steps. It passes on most rows. Leave that one for later if you like.`,
    building: `**Your tests are accepted. Write Shell and SlowInput.**

1. Start from insertion sort. Every 1 that means "the one before" becomes h.
2. Put a loop around it for the steps. Find the first h by going up: 1, 4, 13, ..., while h is less than n / 3. Then go down with h / 3.
3. The inside loop has to stop before it runs off the front. With step h, where is that?

**Then, the slow row.**

1. Take the steps 8, 4, 2, 1. Write down which places are compared with place 0. Then which are compared with place 1.
2. Which two kinds of places are never compared until the last step?
3. Fill those two kinds so that the last step has as much work as possible.
4. **Run main** with \`slow\` shows your row for 16, and the compares as n grows.

Press **Submit** when both are done.` }],
  starters: {
    "ShellTest.java": testStart("Shell", `    @Test\n    public void aWord() {\n        Row r = Row.of("SORT");\n        Shell.sort(r);\n        assertEquals("ORST", r.toString());\n    }\n`),
    "Shell.java": `public class Shell {\n\n    public static void sort(Row r) {\n\n    }\n}\n`,
    "SlowInput.java": `public class SlowInput {\n\n    // The numbers from 1 to n, in an order that is slow for the steps ..., 8, 4, 2, 1.\n    public static int[] make(int n) {\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) {\n            a[i] = i + 1;\n        }\n        return a;\n    }\n}\n` },
};

export const shuffle = {
  task: "shuffle", n: 9, unit, label: "Lab 9", title: "A Fair Shuffle", topic: "Randomness, and how to test it",
  main: { file: "Shuffle.java", args: "3", label: "How many cards", choices: ["2", "3", "4"] },
  guide: speedGuide("Shuffling a big array takes at most 2 seconds.").replace("| Correctness | 40 | The answers are right. |", "| Correctness | 70 | Nothing is lost, and every order has the same chance. |").replace("| Timing | 50 |", "| Timing | 20 |").replace("12 of 16 correctness tests pass, that part is worth 12/16 of 40", "8 of 10 correctness tests pass, that part is worth 8/10 of 70"),
  teach: `A shuffle is **fair** when every order has the same chance. Three cards have 3 x 2 x 1 = 6 orders, so each one should come up 1 time in 6. Four cards have 24.

### A fair way

Go from left to right. Each card picks a place among the cards up to and including itself, all with the same chance, and swaps with the card there.

[[fig shuffle]]

Count the ways for three cards. The second card has 2 choices and the third has 3. That is 2 x 3 = 6 ways, and each gives a different one of the 6 orders. So it is fair.

### A way that looks fair

Let every card pick from **all** of the places. For three cards that is 3 x 3 x 3 = 27 ways, and they have to be shared among 6 orders. 27 cannot be divided by 6, so some orders get more than others:

| Order | 1 2 3 | 1 3 2 | 2 1 3 | 2 3 1 | 3 1 2 | 3 2 1 |
|---|---|---|---|---|---|---|
| Ways out of 27 | 4 | 5 | 5 | 5 | 4 | 4 |

Real programs have had this bug, and it is hard to see. Nothing crashes, and the cards look mixed.

[[ask Another shuffle lets each card pick a place before itself, and never its own. What can never happen? || No card can end up where it started. For two cards, the only order that ever comes up is 2 1.]]

### Testing something random

One shuffle tells you nothing. Shuffle many times and count.

Shuffle three cards 60,000 times. Each order should come up about 10,000 times, and never exactly. How far off is normal? A good rule: about **3 times the square root of the number you expect** covers nearly everything. The square root of 10,000 is 100, so 9,700 to 10,300 is normal. You check six orders, and the tests run five times, so give it more room: 6 times the square root is safe.

| | Expected | With that room | The bug above |
|---|---|---|---|
| 60,000 shuffles | 10,000 | 9,400 to 10,600 | about 8,900 and 11,100 |
| 600 shuffles | 100 | 40 to 160 | about 89 and 111 |

[[ask Why are 600 shuffles not enough? || The bug moves the counts by about 11 out of 100, and luck alone moves them more than that. With 60,000, the bug moves them by about 1,100, and luck by only a few hundred.]]

Based on exercises 1.1.36 and 1.1.37 of *Algorithms*, by Robert Sedgewick and Kevin Wayne, and the shuffling lecture that goes with section 2.1. A fair shuffle is on page 32.`,
  read: `**You write** \`public static void shuffle(int[] a)\` in \`Shuffle\`. It puts the numbers in a random order.

- Every order has the same chance.
- Every number is still there. An array with no numbers or one number stays the way it is.
- 2,000,000 numbers take at most 2 seconds.
- Null is an \`IllegalArgumentException\`.

\`StdRandom.uniform(n)\` gives a random number from 0 to n - 1. You may use \`java.lang\`, \`java.util.Random\`, \`StdRandom\`, and \`StdOut\`. Calling \`StdRandom.shuffle\` is not the idea.`,
  gates: [{
    test: "ShuffleTest", cls: "Shuffle", opens: ["Shuffle.java"],
    testing: `**First, tests for Shuffle.** \`Shuffle.java\` opens when they are good enough.

Your tests run five times on a fair shuffle, and all of them must pass every time. Then they run on 12 broken ones. Catch at least 9, with at least 6 tests.

1. Shuffle an array, sort it with \`java.util.Arrays.sort\`, and check that every number is there.
2. Shuffle two cards 10,000 times. How often are they in order? Allow some room.
3. Shuffle three cards 60,000 times. Count all 6 orders. One way: turn the order 2, 3, 1 into the number 231, and use it as an index into an array of counts.
4. Take one card out of ten. Where does it land? Each place should be about as likely.
5. Test no cards, one card, and null.

If the page says that a test depends on luck, shuffle more times or allow more room.`,
    building: `**Your tests are accepted. Write Shuffle.**

1. One loop, from left to right.
2. For the card at i, how many places can it pick from? Check your answer with i = 0 and i = 1.
3. Swap the two numbers. Do not lose one.
4. **Run main** shuffles thousands of times and shows how often each order comes up. Press **Submit** when your tests pass.

Taking numbers out of an \`ArrayList\` one at a time is fair too, and too slow. Each \`remove\` moves everything after it.` }],
  starters: {
    "ShuffleTest.java": testStart("Shuffle", `    @Test\n    public void nothingIsLost() {\n        int[] a = { 1, 2, 3, 4, 5 };\n        Shuffle.shuffle(a);\n        java.util.Arrays.sort(a);\n        assertArrayEquals(new int[] { 1, 2, 3, 4, 5 }, a);\n    }\n`),
    "Shuffle.java": `import edu.princeton.cs.algs4.StdRandom;\n\npublic class Shuffle {\n\n    public static void shuffle(int[] a) {\n\n    }\n}\n` },
};

export const atwork = {
  task: "atwork", n: 10, unit, label: "Lab 10", title: "Sorting at Work", topic: "Three colors in one pass, and the convex hull",
  main: { file: "Hull.java", all: true, args: "flag", label: "what to run", choices: ["flag", "hull"] },
  guide: speedGuide("`Flag` looks once and swaps at most n times. `Hull` takes at most 3 seconds for each board."),
  teach: `### Three colors

A row has stripes in three colors: 0, 1, and 2. Put them in order. Any sort can do it. With only three colors, one pass is enough.

Keep three markers, **low**, **i**, and **high**. They split the row into four parts:

| Before low | From low to i - 1 | From i to high | After high |
|---|---|---|---|
| all 0 | all 1 | not looked at yet | all 2 |

Look at the stripe at i, and keep that table true:

[[fig flag]]

[[ask After a swap with high, why does i stay? || The stripe that came back from high has not been looked at. It could be any color.]]

This is called the Dutch national flag problem. The same idea makes quicksort fast when many items are equal.

### The convex hull

Put pins in a board and stretch a rubber band around all of them. The pins that the band bends at are the corners of the **convex hull**.

**Turning.** Walk from a to b to c. Do you turn left, turn right, or go straight on?

[[fig turn]]

This number says which:

(bx - ax)(cy - ay) - (by - ay)(cx - ax)

It is over 0 for a left turn, under 0 for a right turn, and 0 for a straight line. No angles, no division, and no rounding.

[[ask Work it out for a = (0, 0), b = (4, 0), c = (4, 4). || 4 x 4 - 0 x 4 = 16. That is over 0, so it is a left turn.]]

**The Graham scan.** Walk around the hull counterclockwise and you only ever turn left. So:

1. Start at the lowest pin.
2. Sort the others by their angle from it.
3. Go through them in that order. While the last two corners and the next pin do not make a left turn, take the last corner off. Then put the next pin on.

[[fig hull]]

Sorting is most of the work. After that, each pin is put on once and taken off at most once.

[[ask A pin was taken off. Can it be a corner after all? || No. It is inside, or on an edge between two other pins.]]

The convex hull is in the lectures for *Algorithms*, by Robert Sedgewick and Kevin Wayne, and not in this section of the book. Three-way partitioning is on page 298.`,
  read: `### Flag

| | what it does |
|---|---|
| \`new Stripes(2, 0, 1)\` | A row of stripes. For your tests. |
| \`int length()\` | How many there are. |
| \`int color(int i)\` | The color at i: 0, 1, or 2. |
| \`void swap(int i, int j)\` | Swaps two stripes. |
| \`long looks()\`, \`long swaps()\` | How often \`color\` and \`swap\` were called. |
| \`boolean isSorted()\` | Is it in order? Only for your tests. |

**You write** \`public static void sort(Stripes s)\`. With n stripes, it calls \`color\` at most **n times** and \`swap\` at most **n times**. Null is an \`IllegalArgumentException\`.

### Hull

A \`Pin\` has \`x()\` and \`y()\`, whole numbers from -1,000,000 to 1,000,000. \`new Pin(3, 4)\` makes one. Two pins at the same place are \`equals\`.

**You write** two methods.

| | what it returns |
|---|---|
| \`public static int turn(Pin a, Pin b, Pin c)\` | 1 for a left turn, -1 for a right turn, and 0 for a straight line. |
| \`public static Pin[] hull(Pin[] pins)\` | The corners, counterclockwise. The first is the lowest pin, and the one furthest left if there is a tie. |

- A pin along an edge is not a corner. The same pin twice counts once.
- If all of the pins are in one line, the two ends are the corners. One pin is one corner, and no pins are no corners.
- The array you are given stays the same. Null is an \`IllegalArgumentException\`.
- 128,000 pins take at most 3 seconds.

You may use \`java.lang\`, the lists, \`Stack\`, \`Arrays\`, \`Collections\`, and \`Comparator\` in \`java.util\`, and \`Stack\`, \`StdIn\`, and \`StdOut\` from \`algs4\`.`,
  gates: [{
    test: "FlagTest", cls: "Flag", opens: ["Flag.java"],
    testing: `**First, tests for Flag.** \`Flag.java\` opens when they are good enough.

Your tests run on a correct \`Flag\`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 6 tests.

1. Short rows with all three colors. A few loops can try every row of 4 stripes.
2. Rows with mostly 1s, and rows with only two colors.
3. No stripes, null, and more than 50 stripes.
4. The counts: at most n looks and n swaps. A correct class may use all of them.`,
    building: `**Your Flag tests are accepted. Write Flag.**

1. Make the three markers. At the start nothing has been looked at, so where are they?
2. Loop while there are stripes that have not been looked at.
3. Call \`color(i)\` once and keep the answer in a variable.
4. There are three cases. After each one, check the table: is it still true?` }, {
    test: "HullTest", cls: "Hull", opens: ["Hull.java"],
    testing: `**Now, tests for Hull.** \`Hull.java\` opens when they are good enough.

Your tests run on a correct \`Hull\`, and then on 14 broken ones. Catch at least 9, with at least 7 tests. The starter has a helper that makes pins from a list of numbers.

1. Test \`turn\` for a left turn, a right turn, and a straight line.
2. Draw a square with a pin inside. Work out the corners, in order, from the lowest one.
3. Add pins along the edges. The answer stays the same.
4. Try pins all in one line, one pin, and the same pin twice.
5. Check that the array you passed in did not change.`,
    building: `**Your Hull tests are accepted. Write Hull.**

1. Write \`turn\` first. With coordinates up to 1,000,000, the products do not fit in an \`int\`.
2. Copy the array. Find the lowest pin.
3. Sort by angle with a \`Comparator\` that calls \`turn\`. From the start pin, p comes before q if going to p and then q is a left turn.
4. When two pins are in line with the start, put the nearer one first.
5. Then scan, with a stack or a list. Take corners off while the turn is not a left turn.
6. Now try your tests with pins in one line and with repeats.

**Run main** with \`hull\` draws a board. When both sets of tests pass, press **Submit**.` }],
  starters: {
    "FlagTest.java": testStart("Flag", `    @Test\n    public void oneOfEach() {\n        Stripes s = new Stripes(2, 0, 1);\n        Flag.sort(s);\n        assertTrue(s.isSorted());\n    }\n`),
    "Flag.java": `public class Flag {\n\n    public static void sort(Stripes s) {\n\n    }\n}\n`,
    "HullTest.java": `import static org.junit.Assert.*;\n\nimport org.junit.Test;\n\npublic class HullTest {\n\n    // of(0, 0, 4, 0) is the pins (0, 0) and (4, 0).\n    private static Pin[] of(int... v) {\n        Pin[] p = new Pin[v.length / 2];\n        for (int i = 0; i < p.length; i++) {\n            p[i] = new Pin(v[2 * i], v[2 * i + 1]);\n        }\n        return p;\n    }\n\n    @Test\n    public void aTriangle() {\n        assertArrayEquals(of(0, 0, 4, 0, 2, 3), Hull.hull(of(2, 3, 4, 0, 0, 0)));\n    }\n\n}\n`,
    "Hull.java": `import java.util.Arrays;\n\npublic class Hull {\n\n    // 1 for a left turn, -1 for a right turn, 0 for a straight line.\n    public static int turn(Pin a, Pin b, Pin c) {\n        return 0;\n    }\n\n    public static Pin[] hull(Pin[] pins) {\n        return new Pin[0];\n    }\n}\n` },
};
