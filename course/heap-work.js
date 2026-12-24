// Labs 19 to 22, priority queues: what the student reads beside the code, and the files they start with. All four are tests first, with the teaching on
// the page. Figures are in figures.js: [[fig name]] and [[ask Question || Answer]].
import { speedGuide } from "./faster-work.js";
import { ROW, LESS } from "./quick-work.js";
const unit = "heaps", start = (cls, body, kind = "IllegalArgumentException") => `import static org.junit.Assert.*;\n\nimport org.junit.Test;\n\npublic class ${cls}Test {\n\n${body}\n    // A test for an exception looks like this:\n    //     @Test(expected = ${kind}.class)\n    //     public void nameOfTheTest() { ... one line that should throw ... }\n\n}\n`;

export const heap = {
  task: "heap", n: 19, unit, label: "Lab 19", title: "A Binary Heap", topic: "A priority queue: always take out the smallest",
  main: { file: "MinHeap.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("`insert` and `delMin` do not compare too often."),
  teach: `A stack gives back the newest item, and a queue the oldest. A **priority queue** gives back the **smallest**, whenever you ask, while new items keep arriving. The next flight to land, the next patient to see, the next position to try in a puzzle: each one is a priority queue.

### Two slow ways

| | Put one in | Take the smallest out |
|---|---|---|
| Keep the items in any order | No work | Look at all n |
| Keep the items in order | Move up to n | No work |
| **Binary heap** | About lg n | About 2 lg n |

Keeping everything in order is more than you need. Keeping no order is too little. A heap is in between.

### The rule

A heap is a tree with one rule: **no item is smaller than its parent**. Every level is full, except perhaps the last one, and that one fills up from the left.

[[fig heap]]

[[ask Where can the second smallest item be? || Only right below the top. Anywhere else, it would have a parent that is not the smallest, and that parent would have to be smaller still.]]

### No links

The tree has no holes, so it fits in an array. The top is at place 1, then come the two items of the next level, and so on. Then no links are needed:

| | Place |
|---|---|
| The parent of k | k / 2, rounded down |
| The children of k | 2k and 2k + 1 |

[[ask In a heap with 10 items, which places have children? || 1 to 5. The children of 5 are 10 and 11, and there is no 11. So 5 has only one child.]]

### Two moves

- **Swim.** A new item goes into the next free place. While it is smaller than its parent, swap the two.
- **Sink.** To take out the smallest, the last item takes its place at the top. While it is bigger than its **smaller** child, swap the two.

[[ask Why the smaller child, and not either one? || The child that goes up becomes the parent of the other one. If the bigger child went up, the rule would be broken right there.]]

A path from the top to the bottom has at most lg n steps. For a million items that is 19. Swimming takes one compare for each step, and sinking takes two.

Based on section 2.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 308 to 320.`,
  read: `**You write** the class \`MinHeap\`, which holds keys.

| | what it promises |
|---|---|
| \`MinHeap()\` | A heap with nothing in it. |
| \`void insert(Key x)\` | Puts x into the heap. |
| \`Key min()\` | The smallest key. It stays in the heap. |
| \`Key delMin()\` | Takes out the smallest key, and returns it. |
| \`int size()\`, \`boolean isEmpty()\` | How many keys there are. Is it none? |

- With n keys in the heap, counting the new one, \`insert\` makes at most **1 + lg n** compares.
- With n keys in the heap, \`delMin\` makes at most **2 lg n** compares. Both limits use lg n rounded up.
- \`min\`, \`size\`, and \`isEmpty\` make none.
- The heap has no largest size. Equal keys are fine, and each one counts.
- \`min\` and \`delMin\` on an empty heap are a \`NoSuchElementException\`. \`insert(null)\` is an \`IllegalArgumentException\`.

A \`Key\` is the same as in Lab 11.

| | what it does |
|---|---|
| \`new Key(7)\` | A key. For your tests. |
| \`int compareTo(Key other)\` | Under 0 if this one is smaller, 0 if they are equal, over 0 if it is bigger. |
| \`Key.reset()\`, \`Key.compares()\` | Start counting compares, and how many there were. For your tests. |
| \`String toString()\` | The number, such as \`7\`. Only for your tests. |

From \`java.util\`, only \`NoSuchElementException\`.`,
  gates: [{
    test: "MinHeapTest", cls: "MinHeap", opens: ["MinHeap.java"],
    testing: `**First, tests for MinHeap.** \`MinHeap.java\` opens when they are good enough.

Your tests run on a correct \`MinHeap\`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.

1. Put some numbers in, take **all** of them out, and check that they come out in order. That one idea catches a lot. Write a private method for it.
2. Use it on numbers that go down, on equal numbers, and on more than 100.
3. Check \`size\` and \`isEmpty\` before and after \`delMin\`. What does \`isEmpty\` say with one key?
4. Call \`min\` twice. The key has to stay.
5. Empty the heap, and then use it again.
6. Count compares for one \`insert\` into a heap of 1,000, and for one \`delMin\`. The limits are 11 and 20.
7. An empty heap has two methods that throw. Null has one.`,
    building: `**Your tests are accepted. Write MinHeap.**

1. Keep the keys in a \`Key[]\`, from place 1 on. Place 0 stays empty, and that makes the arithmetic easier.
2. Write \`less(i, j)\` and \`swap(i, j)\` as private methods first, for two **places**. Everything else gets shorter.
3. \`insert\`: when the array is full, copy to one that is twice as long. Then put the key at the end and let it swim.
4. \`delMin\`: keep the top, move the last key there, set its old place to null, and let it sink. In which order do you do that when there is only one key?
5. Sinking stops in two ways: no children are left, or the smaller child is not smaller. A place can have one child. That is where most bugs are.

**Run main** shows the most compares for a single call. Press **Submit** when your tests pass.` }],
  starters: {
    "MinHeapTest.java": start("MinHeap", `    @Test\n    public void smallestOfThree() {\n        MinHeap h = new MinHeap();\n        h.insert(new Key(5));\n        h.insert(new Key(2));\n        h.insert(new Key(8));\n        assertEquals("2", h.delMin().toString());\n    }\n`, "java.util.NoSuchElementException"),
    "MinHeap.java": `import java.util.NoSuchElementException;\n\npublic class MinHeap {\n\n    public MinHeap() {\n\n    }\n\n    public void insert(Key x) {\n\n    }\n\n    public Key min() {\n        return null;\n    }\n\n    public Key delMin() {\n        return null;\n    }\n\n    public int size() {\n        return 0;\n    }\n\n    public boolean isEmpty() {\n        return true;\n    }\n}\n` },
};

export const heapsort = {
  task: "heapsort", n: 20, unit, label: "Lab 20", title: "Heapsort", topic: "A sort with no second array and no luck",
  main: { file: "Heap.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("`build` and `sort` do not compare too often."),
  teach: `Put n items into a heap, and take them out again. They come out in order, so a heap is a way to sort. **Heapsort** does this inside the row it is given.

### The heap is the row

This time the **biggest** item is at the top: no item is bigger than its parent. The row starts at place 0, so the arithmetic changes a little:

| | Place |
|---|---|
| The parent of k | (k - 1) / 2, rounded down |
| The children of k | 2k + 1 and 2k + 2 |

[[fig heapsort]]

### First, build the heap

Start at the last item that has a child, and go **back** to place 0. Let each item sink. When you get to an item, both sides under it are heaps already.

[[ask Why not go forward from place 0? || Sinking only works if both sides are heaps. At place 0 they are not yet, so a big item far down could never get to the top.]]

This is surprisingly cheap: fewer than **2n** compares, and not n lg n. Half of the items have no children, so they do nothing. A quarter can sink one level, an eighth two levels. Only one item can sink all the way.

### Then, sort

The biggest item is at place 0. Swap it with the last item of the heap, and make the heap one smaller. The biggest item is in its final place. The item that came to the top sinks, and the next biggest comes up.

[[ask Why is the biggest item at the top, and not the smallest? || The free place is always at the end of the row, and that is where the biggest item belongs. With the smallest at the top, the row would end up in reverse.]]

### What makes it special

| | Compares, at most | Extra memory |
|---|---|---|
| Mergesort | n lg n | A second array |
| Quicksort | n² / 2, with very bad luck | Next to none |
| Heapsort | About 2n lg n | None |

Heapsort is the only one of the three with a promise **and** no second array.

[[ask So why does Java not use heapsort for everything? || It makes about twice as many compares as mergesort. It also jumps all over the array, from k to 2k, and memory is fastest when you go through it in order. And it is not stable.]]

Based on section 2.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 323 to 327.`,
  read: `A \`Row\` is the same as in Lab 15. Places count from 0.

${ROW(LESS)}

**You write** three methods in \`Heap\`.

| | what it promises |
|---|---|
| \`public static void sink(Row r, int k, int n)\` | The heap is in places 0 to n - 1. Both sides under place k are heaps already. Lets the item at k sink, until nothing under k is bigger than its parent. The items that are not under k stay the same, and so do the ones from place n on. |
| \`public static void build(Row r)\` | Makes the whole row a heap, with the biggest item at place 0. |
| \`public static void sort(Row r)\` | Puts the whole row in order, from small to big. |

- With n items, \`sink\` makes at most **2 lg n** compares, \`build\` at most **2n**, and \`sort\` at most **2n lg n**. Round lg n up.
- No luck: the same row takes the same number of compares every time.
- An empty row is fine. Null is an \`IllegalArgumentException\` in all three.

Nothing from \`java.util\`.`,
  gates: [{
    test: "HeapTest", cls: "Heap", opens: ["Heap.java"],
    testing: `**First, tests for Heap.** \`Heap.java\` opens when they are good enough.

Your tests run on a correct \`Heap\`, where all of them must pass. Then they run on 14 broken ones: five with a broken \`sink\`, three with a broken \`build\`, and the rest with a broken \`sort\` or null. Catch at least 10, with at least 7 tests.

1. \`sink\` has only one correct answer when all of the items are different. Work out a small one on paper, and compare it with \`r.toString()\`.
2. Let an item sink to the right child, to an only child, and down more than one level.
3. Give \`sink\` an n that is smaller than the row. The items after it stay where they are.
4. More than one heap can be made from a row. So for \`build\`, do not check the whole row. Check the rule: \`r.less((i - 1) / 2, i)\` is false for every i from 1 on.
5. Count compares for \`build\` with 1,000 items that are in order. The limit is 2,000.
6. Sort rows of many lengths, one with more than 100 items, and an empty one. Count compares for 1,000.`,
    building: `**Your tests are accepted. Write Heap.**

1. \`sink\` first. It is \`delMin\` from Lab 19 turned around, and one place to the left. Which places have children when the heap ends at n - 1?
2. \`build\`: one loop that goes backward and calls \`sink\`. The last item that has a child is at n / 2 - 1.
3. \`sort\`: call \`build\`, and then one loop. Swap, make n one smaller, sink. When can you stop?
4. **Run main** shows a heap, the sorted row, and how the compares grow. Check the heap by drawing it as a tree.

Press **Submit** when your tests pass.` }],
  starters: {
    "HeapTest.java": start("Heap", `    @Test\n    public void sinkToTheLeft() {\n        Row r = new Row(1, 9, 5);\n        Heap.sink(r, 0, 3);\n        assertEquals("[9, 1, 5]", r.toString());\n    }\n`),
    "Heap.java": `public class Heap {\n\n    // The heap is in places 0 to n - 1. The biggest item goes to the top.\n    public static void sink(Row r, int k, int n) {\n\n    }\n\n    public static void build(Row r) {\n\n    }\n\n    public static void sort(Row r) {\n\n    }\n}\n` },
};

export const stream = {
  task: "stream", n: 21, unit, label: "Lab 21", title: "Numbers in a Stream", topic: "The largest few, and the median so far",
  main: { file: "Top.java", all: true, args: "top", label: "what to run", choices: ["top", "median"] },
  guide: speedGuide("`largest` keeps few numbers, and `add` and `median` are fast."),
  teach: `A sensor sends a number every millisecond, all year long. That is 31 billion numbers. You cannot keep them, and you cannot sort them. You see each number once. But you can still answer questions about all of them, with the help of a priority queue.

You wrote one in Lab 19. From now on, use the ones in the library.

### The largest m

To know the 100 largest numbers so far, keep 100 numbers. When a new one arrives, only one question matters: is it bigger than the **smallest** of the 100? If it is, that one goes out.

So you need the smallest of the ones you keep, again and again. That is a **MinPQ**, even though you are looking for the largest.

[[ask What goes wrong with a MaxPQ? || It shows you the largest number that you keep, and that one is safe. To find the one to throw out, you would have to look through all of them.]]

| The 100 largest of 1,000,000,000 | Numbers kept | Compares, about |
|---|---|---|
| Sort all of them | 1,000,000,000 | 30 billion |
| A MinPQ with 100 | 101 | At most 20 billion, and usually far fewer |

[[ask Why usually far fewer? || After the first few thousand numbers, hardly any new one is among the 100 largest. If you look at the smallest one first, most numbers cost a single compare.]]

### The median so far

The **median** is the one in the middle. When a new number arrives, the middle can move, but only by one step.

Cut the numbers into a lower half and an upper half. Then the median is the **largest of the lower half**, and the number after it is the **smallest of the upper half**. You never need to know the order inside the halves.

[[fig median]]

[[ask Which priority queue goes with which half? || The lower half needs its largest, so a MaxPQ. The upper half needs its smallest, so a MinPQ.]]

A new number goes to the half where it belongs. If one half gets too big, one number moves over. That is a few calls, each about lg n, however many numbers there are.

Based on section 2.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 310 and 311, and exercise 2.4.30 on page 332.`,
  read: `Two classes, and each one has its own tests.

**1.** \`Top\`, with one method: \`public static int[] largest(Numbers in, int m)\`.

- Takes all of the numbers, and returns the m largest, **largest first**. Equal numbers each count.
- If there are fewer than m numbers, it returns all of them.
- It keeps only a few more than m numbers at any time. The hidden tests measure the memory.
- Null is an \`IllegalArgumentException\`, and so is an m under 0. When m is 0, the array is empty.

| \`Numbers\` | what it does |
|---|---|
| \`new Numbers(4, 1, 7)\` | For your tests. An array works too. |
| \`boolean hasNext()\` | Is there another number? |
| \`int next()\` | Takes the next number. You cannot go back. |

**2.** \`RunningMedian\`.

| | what it promises |
|---|---|
| \`RunningMedian()\` | No numbers yet. |
| \`void add(int x)\` | One more number. |
| \`int median()\` | The median of all the numbers so far. With an even number of them, there are two in the middle: return the smaller of the two. |
| \`int size()\` | How many numbers were added. |

- \`median\` changes nothing, so you can ask again.
- With no numbers yet, \`median\` is a \`NoSuchElementException\`.
- 1,024,000 calls of \`add\`, each followed by \`median\`, take less than 4 seconds.

**You can use** \`MinPQ\` and \`MaxPQ\`, with \`insert\`, \`delMin\` or \`delMax\`, \`min\` or \`max\`, \`size\`, and \`isEmpty\`. Import them from \`edu.princeton.cs.algs4\`. \`java.util.PriorityQueue\` is fine too.`,
  gates: [{
    test: "TopTest", cls: "Top", opens: ["Top.java"],
    testing: `**First, tests for Top.** \`Top.java\` opens when they are good enough.

Your tests run on a correct \`Top\`, where all of them must pass. Then they run on 11 broken ones. Catch at least 8, with at least 6 tests.

1. \`assertArrayEquals\` checks the numbers and their order.
2. Put the largest number first in the stream, once.
3. The same number twice among the largest.
4. Only negative numbers.
5. An m that is bigger than the stream. And m = 0.
6. A stream with more than 1,000 numbers, and the largest ones at the end.
7. Null, and an m under 0.`,
    building: `**Your tests are accepted. Write Top.**

1. A \`MinPQ<Integer>\`, and one loop over the stream.
2. Insert the number. If the queue holds more than m now, throw one out. Which one?
3. At the end, the queue gives you the smallest first, and the answer starts with the largest. Fill the array from the back.

**Run main** with \`top\` looks at 1,000,000 numbers. Next: tests for \`RunningMedian\`.` },
  {
    test: "RunningMedianTest", cls: "RunningMedian", opens: ["RunningMedian.java"],
    testing: `**Now, tests for RunningMedian.** \`RunningMedian.java\` opens when they are good enough.

Your tests run on a correct \`RunningMedian\`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 6 tests.

1. Ask for the median after **every** number, not only at the end. A private method with two arrays keeps this short.
2. Numbers that go up, and numbers that go down.
3. An even number of numbers, where the two in the middle are far apart.
4. Equal numbers.
5. Ask twice in a row, and check \`size\` after that.
6. More than 100 numbers.
7. \`Integer.MIN_VALUE\`, next to other numbers.
8. No numbers yet.`,
    building: `**Your tests are accepted. Write RunningMedian.**

1. Two private variables: a \`MaxPQ<Integer>\` for the lower half and a \`MinPQ<Integer>\` for the upper half.
2. Decide how big the halves can be, so that the median is always at the top of the lower half. With 5 numbers, how many are in each? With 6?
3. \`add\`: put the number in the half where it belongs. Then look at the sizes. At most one number has to move.
4. If you use a queue of smallest numbers with minus signs in place of a \`MaxPQ\`, think about \`Integer.MIN_VALUE\`. What is \`-Integer.MIN_VALUE\`?

**Run main** with \`median\`. Press **Submit** when both classes pass your tests.` }],
  starters: {
    "TopTest.java": start("Top", `    @Test\n    public void twoLargest() {\n        Numbers in = new Numbers(3, 9, 4, 7);\n        assertArrayEquals(new int[] { 9, 7 }, Top.largest(in, 2));\n    }\n`),
    "Top.java": `import edu.princeton.cs.algs4.MinPQ;\n\npublic class Top {\n\n    public static int[] largest(Numbers in, int m) {\n        return null;\n    }\n}\n`,
    "RunningMedianTest.java": start("RunningMedian", `    @Test\n    public void three() {\n        RunningMedian r = new RunningMedian();\n        r.add(5);\n        r.add(1);\n        r.add(9);\n        assertEquals(5, r.median());\n    }\n`, "java.util.NoSuchElementException"),
    "RunningMedian.java": `import edu.princeton.cs.algs4.MaxPQ;\nimport edu.princeton.cs.algs4.MinPQ;\nimport java.util.NoSuchElementException;\n\npublic class RunningMedian {\n\n    public RunningMedian() {\n\n    }\n\n    public void add(int x) {\n\n    }\n\n    public int median() {\n        return 0;\n    }\n\n    public int size() {\n        return 0;\n    }\n}\n` },
};

export const meals = {
  task: "meals", n: 22, unit, label: "Lab 22", title: "Best First", topic: "Search with a priority queue, the idea behind Project 9",
  main: { file: "Meals.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("`price` is not called too often."),
  teach: `A menu has 1,000 main dishes and 1,000 desserts, and each list goes from cheap to expensive. A meal is one of each. What do the **50 cheapest meals** cost?

There are 1,000,000 meals. You could work out every price and sort them, and then throw away 999,950 of them.

### What you know at the start

The cheapest meal has to be the first main with the first dessert. The second cheapest is next to it: the next dessert, or the next main. Which one? You have to look. After that, it could be in more places.

[[ask The mains cost 8, 11, 15, 20, and the desserts 3, 4, 9, 10. Which meals could be the third cheapest, after 8 + 3 and 8 + 4? || 8 + 9, or 11 + 3. Every other meal costs at least as much as one of these two.]]

### Best first

Keep the meals that **could be next** in a priority queue. Then repeat:

1. Take out the cheapest one. That is the next answer.
2. Put in the ones that it makes possible.

[[fig meals]]

[[ask Why is it safe to say that the one you take out is the next cheapest of all? || Every meal that is not in the queue yet comes after one that is, on the same lists. So it costs at least as much.]]

### Do not put a meal in twice

You can get to 11 + 4 from 11 + 3, by taking the next dessert. You can also get there from 8 + 4, by taking the next main. If both put it in, it comes out twice. And its neighbors come out even more often: copies make copies.

[[ask How can you stop that? || Remember which meals were put in. Or make a rule so that each meal can be reached in only one way, such as: only a meal with the first dessert puts in the next main.]]

### This is how to search

Project 9 solves a sliding puzzle. There, a position of the puzzle takes the place of a meal, and the moves lead from one position to the next. The queue gives back the most promising position first. The number of positions is far too big to look at them all, and a rule stops most of the copies.

Based on section 2.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 308 to 311.`,
  read: `| \`Menu\` | what it does |
|---|---|
| \`new Menu(mains, desserts)\` | A menu, from two arrays of prices that go from cheap to expensive. For your tests. |
| \`int mains()\`, \`int desserts()\` | How many there are of each. |
| \`int price(int main, int dessert)\` | What a main dish and a dessert cost together. Both count from 0. This is what counts. |
| \`long asked()\` | How many times \`price\` was called. For your tests. |

**You write** one method in \`Meals\`: \`public static int[] cheapest(Menu m, int k)\`.

- Returns the prices of the k cheapest meals, cheapest first. If two different meals cost the same, both are in the answer.
- With a mains and b desserts, it calls \`price\` at most **a + b + 2k** times. That is 2,100 for the 50 cheapest of 1,000,000 meals.
- When k is 0, the array is empty.
- Null is an \`IllegalArgumentException\`. So is a k under 0, or a k that is bigger than the number of meals.

**You can use** \`MinPQ\` from \`edu.princeton.cs.algs4\`, or \`PriorityQueue\`, \`Comparator\`, and \`HashSet\` from \`java.util\`.`,
  gates: [{
    test: "MealsTest", cls: "Meals", opens: ["Meals.java"],
    testing: `**First, tests for Meals.** \`Meals.java\` opens when they are good enough.

Your tests run on a correct \`Meals\`, where all of them must pass. Then they run on 11 broken ones. Catch at least 8, with at least 6 tests.

1. Work out a small menu by hand. Four mains and four desserts are enough.
2. Ask for **all** of the meals once, with k = 16. Copies and missing meals show up there.
3. A menu where all of the cheapest meals have the same dessert, and one where they all have the same main.
4. Equal prices.
5. Count calls: 200 mains, 200 desserts, and k = 10. The limit is 420.
6. k = 0, a k that is too big, and null.`,
    building: `**Your tests are accepted. Write Meals.**

1. The queue has to know more than a price: which main, and which dessert. Write a small private static class for that, which implements \`Comparable\`. Project 9 needs one like it.
2. Ask for the price once, when you make the object, and keep it there.
3. Start the queue, and take one out k times. Each time, put in the meals that come next.
4. Choose your way to stop copies. If you start with every main and the first dessert, only one kind of step is left.
5. k can be as big as a times b. Two ints that are multiplied can overflow.

**Run main** shows how few prices it takes. Press **Submit** when your tests pass.` }],
  starters: {
    "MealsTest.java": start("Meals", `    @Test\n    public void threeCheapest() {\n        Menu m = new Menu(new int[] { 5, 8 }, new int[] { 1, 2 });\n        assertArrayEquals(new int[] { 6, 7, 9 }, Meals.cheapest(m, 3));\n    }\n`),
    "Meals.java": `import edu.princeton.cs.algs4.MinPQ;\n\npublic class Meals {\n\n    public static int[] cheapest(Menu m, int k) {\n        return null;\n    }\n}\n` },
};
