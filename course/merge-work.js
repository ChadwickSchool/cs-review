// Labs 11 to 14, mergesort: what the student reads beside the code, and the files they start with. All four are tests first, with the teaching on the
// page. Figures are in figures.js: [[fig name]] and [[ask Question || Answer]].
import { speedGuide } from "./faster-work.js";
const unit = "merge", start = (cls, body, imports = "") => `import static org.junit.Assert.*;\n${imports}\nimport org.junit.Test;\n\npublic class ${cls}Test {\n\n${body}\n    // A test for an exception looks like this:\n    //     @Test(expected = IllegalArgumentException.class)\n    //     public void nameOfTheTest() { ... one line that should throw ... }\n\n}\n`;
const fair = (timing) => speedGuide(timing).replace("| Correctness | 40 |", "| Correctness | 70 |").replace("| Timing | 50 |", "| Timing | 20 |").replace("worth 12/16 of 40", "worth 12/16 of 70");

export const merge = {
  task: "merge", n: 11, unit, label: "Lab 11", title: "Mergesort", topic: "Merging, recursion, and n lg n",
  main: { file: "Merge.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("`merge` and `sort` do not compare too often."),
  teach: `Selection sort and insertion sort grow like n². Shellsort is better, and nobody can say by how much. Mergesort is the first sort here with a promise: at most **n lg n** compares, whatever the row is.

### Merging

Take two rows that are each in order. Making one row out of them is easy, because the next item is always at the front of one of the two:

[[fig merge]]

Each compare puts one item in its final place, and the last item needs none. So n items take at most **n - 1** compares.

[[ask When does a merge take the fewest compares? || When every item on one side is smaller than every item on the other. Once that side is empty, the rest goes over with no compares.]]

Merging needs a second array to put the items in. That is the price of mergesort.

### Sorting with merges

To sort a row, sort the left half, sort the right half, and merge them. Sort each half the same way. A piece with one item is in order already, and there the recursion stops.

[[fig mergesort]]

### Why n lg n

Look at it level by level for 8 items. The last merge handles all 8. The two before it handle 4 each, so 8 together. The four before those handle 2 each, and that is 8 again. Every level costs at most n compares, and there are lg n levels, because that is how often you can cut n in half.

| n | n² / 4 | n lg n |
|---|---|---|
| 1,000 | 250,000 | 10,000 |
| 1,000,000 | 250,000,000,000 | 20,000,000 |

[[ask At a billion compares a second, how long do 1,000,000 items take each way? || About 4 minutes with n² / 4, and 0.02 seconds with n lg n.]]

### Equal items

When the two front items are equal, take the one from the **left**. Then equal items keep their order, and the sort is **stable**. Lab 13 shows why that matters.

### Without recursion

You can also start at the bottom: merge single items into pairs, pairs into fours, and so on. Choose bottom up in the figure above.

Based on section 2.2 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 270 to 279.`,
  read: `A \`Key\` holds a number that you cannot read. You can compare two keys, and Java counts how often.

| | what it does |
|---|---|
| \`Key.row(3, 1, 2)\` | An array of keys. For your tests. |
| \`int compareTo(Key other)\` | Under 0 if this key is smaller, 0 if they are equal, over 0 if it is bigger. |
| \`Key.reset()\`, \`Key.compares()\` | Set the count to 0, and read it. |
| \`String toString()\` | The number, so \`Arrays.toString(a)\` gives \`[1, 2, 3]\`. Only for your tests. |

**You write** two methods in \`Merge\`.

| | what it promises |
|---|---|
| \`public static void merge(Key[] a, int lo, int mid, int hi)\` | \`a[lo]\` to \`a[mid]\` is in order, and so is \`a[mid + 1]\` to \`a[hi]\`. Merges them, so that \`a[lo]\` to \`a[hi]\` is in order. Nothing else in the array changes. |
| \`public static void sort(Key[] a)\` | Puts the whole array in order. |

- With n keys, \`merge\` makes at most **n - 1** compares, and \`sort\` at most **n lg n**, with lg n rounded up. That is 10,000 for 1,000 keys.
- Both are stable: equal keys keep their order.
- \`sort\` takes an empty array. Null is an \`IllegalArgumentException\`.

You may use \`java.lang\`, \`StdIn\`, and \`StdOut\`. Nothing from \`java.util\`: \`Arrays.sort\` would be the whole lab. In your tests, you can use \`java.util.Arrays\`.`,
  gates: [{
    test: "MergeTest", cls: "Merge", opens: ["Merge.java"],
    testing: `**First, tests for Merge.** \`Merge.java\` opens when they are good enough.

Your tests run on a correct \`Merge\`, where all of them must pass. Then they run on 13 broken ones, some with a broken \`merge\` and some with a broken \`sort\`. Catch at least 9, with at least 7 tests.

1. Merge two halves of three keys. Then make rows where the left side runs out first, and the right side.
2. Merge a part in the middle of a longer array. The keys on both sides of it stay the same.
3. To test that it is stable, make a row with two equal keys and keep a copy of the array. Afterwards, \`assertSame\` tells you which key is where.
4. Sort an odd number of keys, more than 100, none, and null.
5. Count compares: \`Key.reset()\`, then the call, then \`Key.compares()\`. A correct sort may use all n lg n.
6. Press **Check my tests**.`,
    building: `**Your tests are accepted. Write Merge.**

1. \`merge\`: make a new array for the result. Keep one index for the left side and one for the right.
2. There are four cases for the next key: the left side is empty, the right side is empty, the right key is smaller, or none of these. The order of the cases matters.
3. Copy the result back to where it belongs. It starts at \`lo\`, not at 0.
4. \`sort\`: write a private method that sorts from \`lo\` to \`hi\`. What does it do when \`lo\` is not less than \`hi\`?
5. **Run main** shows a small merge, and then the compares as n grows.

**Challenge, not graded:** an array that is in order already takes at most n - 1 compares. Before each merge, one compare can tell you that there is nothing to do.` }],
  starters: {
    "MergeTest.java": start("Merge", `    @Test\n    public void twoHalves() {\n        Key[] a = Key.row(2, 5, 1, 9);\n        Merge.merge(a, 0, 1, 3);\n        assertEquals("[1, 2, 5, 9]", Arrays.toString(a));\n    }\n`, "\nimport java.util.Arrays;"),
    "Merge.java": `public class Merge {\n\n    // a[lo] to a[mid] is in order, and a[mid + 1] to a[hi] is in order.\n    public static void merge(Key[] a, int lo, int mid, int hi) {\n\n    }\n\n    public static void sort(Key[] a) {\n\n    }\n}\n` },
};

export const inversions = {
  task: "inversions", n: 12, unit, label: "Lab 12", title: "Counting Inversions", topic: "Divide and conquer, and how alike two rankings are",
  main: { file: "Inversions.java", args: "count", label: "what to run", choices: ["count", "films"] },
  guide: speedGuide("Up to 1,024,000 numbers take at most 2 seconds."),
  teach: `### How out of order is it?

An **inversion** is a pair of numbers that are the wrong way around: the bigger one comes first. In 3, 1, 2 there are two: 3 and 1, and 3 and 2. A row in order has none. A row in reverse has the most there can be, n(n - 1) / 2.

[[ask How many inversions are in 2, 4, 1, 3? || Three: 2 and 1, 4 and 1, 4 and 3.]]

Checking every pair takes n² / 2 steps. For 1,000,000 numbers that is 500 billion.

### Divide and conquer

Cut the row in half. Every inversion is one of three kinds:

| Both numbers on the left | Both on the right | One on each side |
|---|---|---|
| Count them the same way | Count them the same way | The hard ones |

Two halves are half as long, so they are not a problem: that is recursion. The question is how to count the ones **across** without trying every pair.

### Mergesort does it for free

Suppose that both halves have been sorted. Sorting the left half does not change which numbers are on the left, so the inversions across are still the same. Now merge, and watch what happens when a number comes from the right:

[[fig across]]

One compare counts several inversions at once. That is why it is fast: n lg n in place of n².

[[ask Does an equal pair count? || No. When the two front numbers are equal, take the left one, and nothing jumps over anything.]]

### How alike are two rankings?

You and a friend put the same films in order. How much do you agree? Count the pairs of films that you put the other way around. That number is called the **Kendall tau distance**. Sites that suggest music and films use ideas like it.

If your own order is 0, 1, 2, 3, ..., it is just the number of inversions in your friend's list. If not, give the films new numbers first: the place each one has in one of the two lists.

[[ask You say 2, 0, 1, and your friend says 0, 1, 2. How many pairs are the other way around? || Two: 2 and 0, 2 and 1. You both put 0 before 1.]]

Based on exercise 2.2.19 in *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read page 286, and pages 270 to 275 for mergesort.`,
  read: `**You write** two methods in \`Inversions\`.

| | what it returns |
|---|---|
| \`public static long count(int[] a)\` | The number of inversions in a. |
| \`public static long distance(int[] a, int[] b)\` | a and b are two rankings of the items 0 to n - 1, each item once, the best first. Returns the number of pairs that the two put the other way around. |

- 1,000,000 numbers take at most 2 seconds.
- The arrays you are given stay the same.
- The answer can be far bigger than an \`int\`.
- Null is an \`IllegalArgumentException\`, and so are two rankings of different lengths. An empty array has 0 inversions.

You may use \`java.lang\`, \`StdIn\`, and \`StdOut\`, and nothing from \`java.util\`.`,
  gates: [{
    test: "InversionsTest", cls: "Inversions", opens: ["Inversions.java"],
    testing: `**First, tests for Inversions.** \`Inversions.java\` opens when they are good enough.

Your tests run on a correct \`Inversions\`, where all of them must pass. Then they run on 13 broken ones. Catch at least 9, with at least 7 tests.

1. Count a few rows by hand: in order, in reverse, and 3, 1, 2.
2. Try equal numbers. They are not inversions.
3. For 200,000 numbers in reverse order the answer is 200,000 x 199,999 / 2 = 19,999,900,000. In Java, write \`19999900000L\`. Methods that check every pair are too slow for this one, and the test stops them.
4. Check that your array is still the way it was.
5. For \`distance\`, try the same ranking twice, two neighbors swapped, and one item moved from last to first.
6. No numbers, null, and different lengths.`,
    building: `**Your tests are accepted. Write Inversions.**

1. Start from your mergesort in Lab 11, and use \`int\` arrays. Copy the array first, because sorting changes it.
2. The recursive method returns a \`long\`: left, plus right, plus across.
3. In the merge, add to the count each time a number comes from the right. How many numbers are still waiting on the left?
4. \`distance\`: make an array that holds the **place** of each item in b. Then write a with places in it, and count.
5. **Run main** with \`films\` compares your list with four others.

Press **Submit** when your tests pass.` }],
  starters: {
    "InversionsTest.java": start("Inversions", `    @Test\n    public void three() {\n        assertEquals(2, Inversions.count(new int[] { 3, 1, 2 }));\n    }\n`),
    "Inversions.java": `public class Inversions {\n\n    public static long count(int[] a) {\n        return 0;\n    }\n\n    public static long distance(int[] a, int[] b) {\n        return 0;\n    }\n}\n` },
};

export const orders = {
  task: "orders", n: 13, unit, label: "Lab 13", title: "Orders and Stability", topic: "Comparators, and what a stable sort keeps",
  main: { file: "Playlist.java", all: true, args: "title", label: "which order", choices: ["title", "plays", "artist", "closest"] },
  guide: fair("`Playlist.sort` does not call `compare` too often."),
  teach: `The same songs can be in order by title, by year, or by how often they were played. A sort should not have to know which. You tell it, with a **comparator**.

### Comparators

A \`Comparator<Song>\` is an object with one method, \`compare(a, b)\`. It returns

- a number **under 0** if a comes first,
- a number **over 0** if b comes first,
- **0** if this order does not care.

Only the sign counts. -1 and -500 mean the same.

A short way to write one:

\`\`\`
return (a, b) -> a.length() - b.length();
\`\`\`

That puts short words before long ones. The arrow says: given a and b, return this.

[[ask What does compare return for "cat" and "dog" in that order? || 3 - 3 = 0. They are equal in this order, and they are not the same word.]]

### Subtracting can go wrong

a - b works for small numbers. For big ones, the difference does not fit in an \`int\`, and the sign can flip. \`Integer.compare(a, b)\` and \`Long.compare(a, b)\` are always right.

### Two things that count

To sort by artist and then by year, compare the artists. Only if they are equal, compare the years.

### A comparator that remembers something

"Closest to the year 2000" and "closest to 1985" are different orders. So write a method that takes the year and returns a comparator that uses it. In Project 8, you sort points by the slope they make with one point, and that is the same idea.

### Stable sorts

This list is in order by name. Sort it by section, and see what happens to the names:

[[fig stable]]

A **stable** sort keeps equal items in the order they had. That lets you sort twice: first by name, then by section, and each section is in order by name.

| Stable | Not stable |
|---|---|
| Insertion sort, mergesort | Selection sort, shellsort |

[[ask What makes selection sort unstable? || Its long swaps. The item that is swapped out of the way can jump over one that is equal to it.]]

[[ask You want songs by artist, and each artist's songs by title. Which sort comes first? || Sort by title first, and then by artist with a stable sort. The last sort is the one that counts most.]]

Based on section 2.5 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 338 to 342.`,
  read: `A \`Song\` never changes.

| | |
|---|---|
| \`new Song("Copper Sky", "Ola Finch", 1996, 4500000L)\` | Title, artist, year, and how many plays. |
| \`title()\`, \`artist()\`, \`year()\`, \`plays()\` | A \`String\`, a \`String\`, an \`int\`, and a \`long\`. |

**In \`Orders\` you write** four methods. Each one is \`public static\` and returns a \`Comparator<Song>\`.

| | what comes first |
|---|---|
| \`byTitle()\` | The title that is first in the alphabet. Capital letters make no difference. |
| \`mostPlayed()\` | The song with the most plays. Some have more than 9 billion. |
| \`byArtistThenYear()\` | The artist who is first in the alphabet, capitals or not. For one artist, the oldest song. |
| \`closestTo(int year)\` | The song whose year is closest to that one, before or after. 1990 and 2010 are just as close to 2000, so compare returns 0. |

**In \`Playlist\` you write** \`public static void sort(Song[] a, Comparator<Song> by)\`.

- It puts the songs in the order of the comparator, and it is **stable**.
- With n songs, it calls \`compare\` at most n lg n times, with lg n rounded up.
- An empty array is fine. If the array or the comparator is null, it is an \`IllegalArgumentException\`.

You may use \`java.lang\`, \`java.util.Comparator\`, \`StdIn\`, and \`StdOut\`. \`Arrays.sort\` and the other sorts in Java are not allowed. \`String\` has \`compareToIgnoreCase\`.`,
  gates: [{
    test: "OrdersTest", cls: "Orders", opens: ["Orders.java"],
    testing: `**First, tests for Orders.** \`Orders.java\` opens when they are good enough.

Your tests run on a correct \`Orders\`, where all of them must pass. Then they run on 13 broken ones. Catch at least 9, with at least 7 tests.

1. For each order, make two songs that differ in the thing that counts. Check \`compare(a, b)\` and \`compare(b, a)\`.
2. Check only the sign: \`assertTrue(Orders.byTitle().compare(a, b) < 0)\`. A correct class may return -7.
3. Test when it is 0. A song and itself is one case.
4. Use capital letters in a title and in an artist.
5. Compare 5 plays with 3,000,000,000. In Java, write \`3000000000L\`.
6. For \`closestTo\`, use a year before, a year after, and two that are just as close.`,
    building: `**Your Orders tests are accepted. Write Orders.**

1. Write \`byTitle\` first. It is one line.
2. For the most plays first, which song goes first in the call to \`Long.compare\`?
3. For two things that count, use braces after the arrow: \`(a, b) -> { ... }\`. Then you can have an \`if\` and two returns.
4. \`Math.abs\` gives the distance between two years.` }, {
    test: "PlaylistTest", cls: "Playlist", opens: ["Playlist.java"],
    testing: `**Now, tests for Playlist.** \`Playlist.java\` opens when they are good enough.

Your tests run on a correct \`Playlist\`, and then on 9 broken ones. Catch at least 7, with at least 6 tests.

1. Make a comparator of your own in the test, such as one for the year. Then your tests do not need \`Orders\`.
2. Sort three songs whose titles and years are in different orders.
3. For stability, use five songs with only two different years.
4. Use a comparator that returns 5 and -5, not 1 and -1.
5. More than 50 songs, one, none, and null.
6. To count compares, let your comparator add 1 to a counter: \`long[] count = { 0 };\` and then \`count[0]++\` inside the braces.`,
    building: `**Your Playlist tests are accepted. Write Playlist.**

1. It is your mergesort from Lab 11, with \`by.compare(x, y)\` in place of \`x.compareTo(y)\`.
2. Pass the comparator along to your private methods.
3. When is it right to take the song from the right side? Only if it is really smaller.

When both sets of tests pass, press **Submit**. **Run main** sorts six songs in the order you pick. With \`closest\`, look at the songs from 1998 and 2002: they are just as close to 2000, and they stay in the order they had.` }],
  starters: {
    "OrdersTest.java": start("Orders", `    @Test\n    public void titles() {\n        Song a = new Song("Copper Sky", "Ola Finch", 1996, 10);\n        Song b = new Song("Lanterns", "Ola Finch", 2004, 20);\n        assertTrue(Orders.byTitle().compare(a, b) < 0);\n    }\n`),
    "Orders.java": `import java.util.Comparator;\n\npublic class Orders {\n\n    public static Comparator<Song> byTitle() {\n        return (a, b) -> 0;\n    }\n\n    public static Comparator<Song> mostPlayed() {\n        return (a, b) -> 0;\n    }\n\n    public static Comparator<Song> byArtistThenYear() {\n        return (a, b) -> 0;\n    }\n\n    public static Comparator<Song> closestTo(int year) {\n        return (a, b) -> 0;\n    }\n}\n`,
    "PlaylistTest.java": start("Playlist", `    // The oldest song first.\n    private static final Comparator<Song> YEAR = (a, b) -> Integer.compare(a.year(), b.year());\n\n    @Test\n    public void twoSongs() {\n        Song a = new Song("Lanterns", "Ola Finch", 2004, 20);\n        Song b = new Song("Copper Sky", "Ola Finch", 1996, 10);\n        Song[] list = { a, b };\n        Playlist.sort(list, YEAR);\n        assertSame(b, list[0]);\n    }\n`, "\nimport java.util.Comparator;"),
    "Playlist.java": `import java.util.Comparator;\n\npublic class Playlist {\n\n    public static void sort(Song[] a, Comparator<Song> by) {\n\n    }\n}\n` },
};

export const fewest = {
  task: "fewest", n: 14, unit, label: "Lab 14", title: "The Fewest Compares", topic: "How good any sort could ever be",
  main: { file: "Fewest.java", args: "3", label: "How many items", choices: ["3", "4", "5"] },
  guide: speedGuide("No row takes more compares than the page allows."),
  teach: `Mergesort takes about n lg n compares. Could a cleverer sort take half as many? In Lab 4 you saw a way to answer questions like that: count the results that have to be told apart.

### A tree of questions

A sort that only compares items is a list of questions, and each answer decides the next one. Here is one for three items. Follow an order down to its end:

[[fig tree]]

Three items can be in 3 x 2 x 1 = 6 orders. The tree needs an end for each one. If two orders came to the same end, the sort would do the same thing to both, and one would come out wrong.

### The lower bound

A tree with one question has at most 2 ends. With two in a row it has at most 4, and with k in a row at most 2 to the power k. So for n items, 2 to the power k has to be at least the number of orders:

| Items | Orders | Compares, at least | Why |
|---|---|---|---|
| 3 | 6 | 3 | 4 is too few, 8 is enough |
| 4 | 24 | 5 | 16 is too few, 32 is enough |
| 5 | 120 | 7 | 64 is too few, 128 is enough |

This holds for every sort that compares, even one that nobody has thought of yet. For big n, it comes to about n lg n. So mergesort is about as good as a sort can be.

[[ask 6 items have 720 orders. How many compares, at least? || 10. 2 to the power 9 is 512, which is too few, and 2 to the power 10 is 1,024.]]

### Can it be reached?

The bound says that fewer is impossible. It does not say that this many is possible. For 12 items it says 29, and it is known that every method needs 30 for some order. For 3, 4, and 5 items the bound can be reached, and you are going to do it.

The trick is to ask questions whose two answers are **about as likely**. A question that you can nearly guess the answer to tells you nearly nothing.

[[ask You have 3 items in order and one new one. Which should you compare it with first? || The middle one. After that, one more compare finds its place among the 4 places it could go: 2 x 2 = 4 answers.]]

[[ask And with 4 items in order and one new one? || There are 5 places, and two compares have only 4 results. So it takes 3. That wastes some, because three compares could tell 8 places apart.]]

Based on section 2.2 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 279 to 282.`,
  read: `A \`Row\` is the same as in Lab 7. You can compare two items and swap two items.

| | what it does |
|---|---|
| \`new Row(3, 1, 2)\` | A row. For your tests. |
| \`int length()\` | How many items there are. |
| \`boolean less(int i, int j)\` | Is the item at i smaller than the item at j? This is what counts. |
| \`void swap(int i, int j)\` | Swaps two items. Swaps are free here. |
| \`long compares()\`, \`boolean isSorted()\` | For your tests. |

**You write** three methods in \`Fewest\`. Each one puts a row of exactly that many items in order.

| | Most compares, for any order |
|---|---|
| \`public static void sort3(Row r)\` | 3 |
| \`public static void sort4(Row r)\` | 5 |
| \`public static void sort5(Row r)\` | 7 |

Items can be equal. A row of another length, or null, is an \`IllegalArgumentException\`. You may use \`java.lang\`, \`StdIn\`, and \`StdOut\`.`,
  gates: [{
    test: "FewestTest", cls: "Fewest", opens: ["Fewest.java"],
    testing: `**First, tests for Fewest.** \`Fewest.java\` opens when they are good enough.

Your tests run on a correct \`Fewest\`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 5 tests.

1. Some of the broken ones are wrong for only one order. So try **every** order. For 3 items, three loops that each go from 0 to 2 try every row there is, equal items and all.
2. For each row, check \`isSorted()\` and \`compares()\`. A correct class may use all 3, 5, or 7.
3. Do the same for 4 and 5 items.
4. Then a row of the wrong length, and null.`,
    building: `**Your tests are accepted. Write Fewest.**

1. A private method helps: compare the items at i and j, and swap them if they are the wrong way around.
2. \`sort3\` is insertion sort. **Run main** shows how many compares each order takes.
3. \`sort4\`: insertion sort takes up to 6. Compare two pairs first. Then find the smallest of all four, and the largest. What is left?
4. \`sort5\`: this one is hard. Compare two pairs, and then the larger items of the two pairs. Now three items are in order, and you know something about a fourth. Put the **fifth** one in first, by halving. Then put in the fourth.
5. In \`sort5\`, each of the last two items takes 2 compares, never 3. Work out why on paper before you write it.

\`sort3\` and \`sort4\` alone earn most of the points. Press **Submit** at any time.` }],
  starters: {
    "FewestTest.java": start("Fewest", `    @Test\n    public void oneOrder() {\n        Row r = new Row(3, 1, 2);\n        Fewest.sort3(r);\n        assertTrue(r.isSorted());\n    }\n`),
    "Fewest.java": `public class Fewest {\n\n    public static void sort3(Row r) {\n\n    }\n\n    public static void sort4(Row r) {\n\n    }\n\n    public static void sort5(Row r) {\n\n    }\n}\n` },
};
