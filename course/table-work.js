// Labs 23 to 26, symbol tables and search trees: what the student reads beside the code, and the files they start with. All four are tests first, with the
// teaching on the page. Figures are in figures.js: [[fig name]] and [[ask Question || Answer]].
import { speedGuide } from "./faster-work.js";
const unit = "tables", start = (cls, body, kind = "IllegalArgumentException") => `import static org.junit.Assert.*;\n\nimport org.junit.Test;\n\npublic class ${cls}Test {\n\n${body}\n    // A test for an exception looks like this:\n    //     @Test(expected = ${kind}.class)\n    //     public void nameOfTheTest() { ... one line that should throw ... }\n\n}\n`;
const KEY = `A \`Key\` is the same as in Lab 19.

| | what it does |
|---|---|
| \`new Key(7)\` | A key. For your tests. |
| \`int compareTo(Key other)\` | Under 0 if this one is smaller, 0 if they are equal, over 0 if it is bigger. |
| \`Key.reset()\`, \`Key.compares()\` | Start counting compares, and how many there were. For your tests. |
| \`String toString()\` | The number, such as \`7\`. Only for your tests. |`;

export const table = {
  task: "table", n: 23, unit, label: "Lab 23", title: "A Table in Order", topic: "A symbol table in an array, with rank and floor",
  main: { file: "ArrayTable.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("The methods do not compare too often."),
  teach: `Look up a word and get its meaning. Look up a name and get a phone number. Look up a web address and get a computer. A **symbol table** holds pairs of a **key** and a **value**. You give it the key, and it gives you the value.

Two rules hold for every symbol table on this site:

- A key is in the table once. If you put it in again, the new value takes the place of the old one.
- Looking for a key that is not there gives \`null\`. So no value can be \`null\`.

### Keep the keys in order

Put the keys in one array, from small to big, and the values in another one, at the same places. Then binary search finds a key.

[[fig table]]

### One method does the work

The **rank** of a key is how many keys in the table are **smaller**. It answers two questions at once:

- If the key is there, the rank is its place.
- If it is not there, the rank is the place where it belongs.

[[ask The table holds 10, 20, 30, and 40. What are the ranks of 30, of 35, and of 99? || 2, 3, and 4. The rank of 99 is the size of the table: every key is smaller.]]

So write \`rank\` with binary search. After that, \`get\`, \`put\`, \`delete\`, and \`floor\` are a few lines each.

### What the order gives you

A table that keeps its keys in order can answer more than "is it there?" The **floor** of a key is the largest key in the table that is not bigger than it. Which was the last bus before 8:15? Which tax bracket is this income in?

[[ask How do you get the floor from the rank? || If the key is there, it is its own floor. If not, the floor is the key just before its rank. When the rank is 0, there is no floor.]]

### What it costs

| n keys | Find one | Put a new one in |
|---|---|---|
| A list in any order | Up to n compares | Up to n compares |
| **Arrays in order** | About lg n compares | About lg n compares, and up to n moves |

Finding is fast now. Putting in is still slow, because of the moves. Lab 25 fixes that.

Based on section 3.1 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 362 to 368 and 378 to 384.`,
  read: `**You write** the class \`ArrayTable\`. The keys are of type \`Key\`, and the values are Strings.

| | what it promises |
|---|---|
| \`ArrayTable()\` | A table with nothing in it. |
| \`void put(Key k, String value)\` | Puts the pair in. If the key is there already, only its value changes. |
| \`String get(Key k)\` | The value of this key, or \`null\` if the key is not there. |
| \`boolean contains(Key k)\` | Is the key there? |
| \`void delete(Key k)\` | Takes out the key and its value. If the key is not there, nothing happens. |
| \`int rank(Key k)\` | How many keys in the table are smaller than k. |
| \`Key floor(Key k)\` | The largest key in the table that is not bigger than k, or \`null\` if there is none. |
| \`int size()\` | How many keys there are. |

- With n keys, no method makes more than **2 + 2 lg n** compares, with lg n rounded up. A careful one makes about half of that.
- The table has no largest size.
- A key that is null is an \`IllegalArgumentException\` everywhere, and so is a value that is null.

${KEY}

Nothing from \`java.util\`.`,
  gates: [{
    test: "ArrayTableTest", cls: "ArrayTable", opens: ["ArrayTable.java"],
    testing: `**First, tests for ArrayTable.** \`ArrayTable.java\` opens when they are good enough.

Your tests run on a correct \`ArrayTable\`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.

1. Put a few keys in **out of order**, and get every one of them back. That checks that keys and values stay together.
2. Put a key in twice, with two values. Check the value and the size.
3. For \`get\`, \`rank\`, and \`floor\`, try a key that is there, one between two keys, one below all of them, and one above.
4. Delete a key that is not there, and then the biggest one.
5. More than 100 keys. Count the compares of one \`rank\` while you are there.
6. A table with nothing in it.
7. Null, as a key and as a value.`,
    building: `**Your tests are accepted. Write ArrayTable.**

1. A \`Key[]\`, a \`String[]\`, and an int for how many places are used.
2. \`rank\` first. When the binary search ends without finding the key, which of your variables holds the answer?
3. Call \`compareTo\` once in each step, and keep the result in an int. Two calls cost twice as much.
4. Write a private method that says if the key at a place is the one you want. Take care when the rank is the size of the table.
5. \`put\`: move the bigger keys, starting from the **end**. What happens if you start from the front? Move the values too.
6. When the arrays are full, copy to longer ones.
7. \`delete\`: move everything after the key one place back, and set the last places to null.

**Run main** shows a small table. Press **Submit** when your tests pass.` }],
  starters: {
    "ArrayTableTest.java": start("ArrayTable", `    @Test\n    public void twoKeys() {\n        ArrayTable t = new ArrayTable();\n        t.put(new Key(8), "eight");\n        t.put(new Key(3), "three");\n        assertEquals("three", t.get(new Key(3)));\n        assertEquals("eight", t.get(new Key(8)));\n    }\n`),
    "ArrayTable.java": `public class ArrayTable {\n\n    public ArrayTable() {\n\n    }\n\n    public void put(Key k, String value) {\n\n    }\n\n    public String get(Key k) {\n        return null;\n    }\n\n    public boolean contains(Key k) {\n        return false;\n    }\n\n    public void delete(Key k) {\n\n    }\n\n    public int rank(Key k) {\n        return 0;\n    }\n\n    public Key floor(Key k) {\n        return null;\n    }\n\n    public int size() {\n        return 0;\n    }\n}\n` },
};

export const words = {
  task: "words", n: 24, unit, label: "Lab 24", title: "Count the Words", topic: "Solve a problem with a symbol table",
  main: { file: "WordCount.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("`add`, `count`, and `top` are fast."),
  teach: `Which words come up most often in a book? In all the messages of a day? In a million songs? The answer takes one symbol table: the **words are the keys**, and the **counts are the values**.

[[fig words]]

That is the whole idea. For every word, get its count, add 1, and put it back.

[[ask What does get return the first time a word comes up, and why does that matter? || null. And null + 1 is a NullPointerException. So check if the word is there first.]]

### Why not a list?

You could keep the words in a list, and look through it for each new word. Say a text has 1,000,000 words, and 100,000 different ones. A list takes about 50,000 looks for a word, on average. That is up to 50 billion looks for the whole text. A symbol table takes about 17 for a word, or 17 million.

### Which one to use

You wrote one in Lab 23. The libraries have better ones:

| | Keys in order? | Find or put in |
|---|---|---|
| \`ST\`, from the course library | Yes | About lg n compares |
| \`TreeMap\`, from Java | Yes | About lg n compares |
| \`HashMap\`, from Java | No | About the same time, however many keys |

[[ask When do you need the keys in order? || When you ask for the smallest, the floor, or all keys from one to another. Or when the answer has to come out in order. If you only ever ask for one key at a time, you do not need it.]]

### The most frequent ones

The table finds the count of a word. It cannot find the word with the highest count, because it is built for keys, not values. For that, you need a second step. You have two tools already:

- Sort the words by count, with a comparator, as in Lab 13.
- Keep the best k in a priority queue, as in Lab 21.

[[ask Two words come up just as often. Who decides which is first? || You do, in the comparator: first the count, and if it is the same, the alphabet. Without that rule, the answer would depend on how your table works inside.]]

Based on section 3.1 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 370 to 373.`,
  read: `**You write** the class \`WordCount\`.

| | what it promises |
|---|---|
| \`WordCount()\` | No words yet. |
| \`void add(String word)\` | This word came up once more. |
| \`int count(String word)\` | How often this word came up. 0 if it never did. |
| \`int distinct()\` | How many different words there are. |
| \`String[] top(int k)\` | The k words that came up most often, the most frequent one first. Words that came up just as often are in the order of \`compareTo\`. |

- If there are fewer than k different words, \`top\` returns all of them. When k is 0, the array is empty.
- \`top\` changes nothing. More words can come after it.
- \`May\` and \`may\` are two different words.
- 1,024,000 calls of \`add\`, and then \`top(100)\`, take less than 4 seconds. So do 1,024,000 calls of \`count\`.
- A word that is null is an \`IllegalArgumentException\`, and so is a k under 0.

**You can use** \`ST\`, \`MinPQ\`, and \`MaxPQ\` from \`edu.princeton.cs.algs4\`. From \`java.util\`, you can use \`TreeMap\`, \`HashMap\`, \`Map\`, \`PriorityQueue\`, \`ArrayList\`, \`List\`, \`Arrays\`, \`Collections\`, and \`Comparator\`.

| \`ST<String, Integer>\` | what it does |
|---|---|
| \`put(key, value)\`, \`get(key)\`, \`contains(key)\`, \`size()\` | As in Lab 23. |
| \`keys()\` | All of the keys, in order. For a loop. |`,
  gates: [{
    test: "WordCountTest", cls: "WordCount", opens: ["WordCount.java"],
    testing: `**First, tests for WordCount.** \`WordCount.java\` opens when they are good enough.

Your tests run on a correct \`WordCount\`, where all of them must pass. Then they run on 12 broken ones. Catch at least 8, with at least 6 tests.

1. Write a private method that takes a sentence, splits it at the spaces, and adds every word. Then each test is one or two lines.
2. Check \`count\` for a word that came once, one that came more often, and one that never came.
3. \`top\`: make sure the counts are different in one test, and all the same in another.
4. Ask for more words than there are. Ask for 0.
5. Call \`count\` again after \`top\`.
6. Capital letters, more than 200 words, null, and a k under 0.`,
    building: `**Your tests are accepted. Write WordCount.**

1. One private symbol table, from String to Integer. Which one do you choose?
2. \`add\` and \`count\` both have to deal with a word that is not there. One of them can help the other.
3. \`top\`: put the words in a list or an array, sort them with a comparator, and copy the first k.
4. In the comparator, the higher count goes first, and then the alphabet decides. Compare two Integers with \`Integer.compare\` or \`equals\`, never with \`==\`. Above 127, \`==\` can say that two equal Integers are different.

**Run main** counts a short text, and then a lot of words. Press **Submit** when your tests pass.` }],
  starters: {
    "WordCountTest.java": start("WordCount", `    @Test\n    public void twice() {\n        WordCount c = new WordCount();\n        c.add("sea");\n        c.add("sky");\n        c.add("sea");\n        assertEquals(2, c.count("sea"));\n    }\n`),
    "WordCount.java": `import edu.princeton.cs.algs4.ST;\n\npublic class WordCount {\n\n    public WordCount() {\n\n    }\n\n    public void add(String word) {\n\n    }\n\n    public int count(String word) {\n        return 0;\n    }\n\n    public int distinct() {\n        return 0;\n    }\n\n    public String[] top(int k) {\n        return null;\n    }\n}\n` },
};

export const ranktree = {
  task: "ranktree", n: 25, unit, label: "Lab 25", title: "A Tree That Counts", topic: "Rank and select in a binary search tree",
  main: { file: "RankTree.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("The methods make at most one compare for each level, and `select` is fast."),
  teach: `In Lab 23, the arrays made finding fast and putting in slow. A **binary search tree** does both without moving anything. You built one in Project 4. This time it learns to count.

### The search tree, once more

Every key on the left side of a node is smaller than its key, and every key on the right side is bigger. A search goes down one path, with one compare at each node. A new key goes to the place where the search for it falls off the tree.

### One more number in each node

How many keys are smaller than 75? In an array, binary search gives you the place, and the place is the answer. A tree has no places. Counting all of the smaller keys would take a walk through half of the tree.

So let every node remember its **size**: how many keys there are in it and under it.

[[fig rank]]

- **rank(k):** go down as if you search for k. Each time you go right, the node and its whole left side are smaller than k. You know how many that is, without looking at them.
- **select(i):** the other way around: which key has rank i? At each node, look at the size of the left side. No compares are needed.

[[ask What are rank(select(3)) and select(rank(k))? || rank(select(3)) is 3. And select(rank(k)) is k, if k is in the tree. The two undo each other.]]

### Keep the sizes right

A new key changes the size of every node on its path, and of no other node. If your method is recursive, work out the size again on the way back up:

size = 1 + size of the left side + size of the right side

[[ask Why not simply add 1 to every node on the way down? || The key could be there already. You only find out at the end of the path, and by then all the sizes are wrong.]]

### How long is the path?

The **height** is how many levels the tree has. Nothing takes more compares than that.

| 1,000,000 keys | Height, about | Compares to find one, about |
|---|---|---|
| Mixed up | 50 | 25 |
| In order | 1,000,000 | 500,000 |

With keys that are mixed up, finding one takes about 1.39 lg n compares on average, as in quicksort. This is no accident: the root does what the pivot does.

[[ask Keys that arrive in order make one long path. Why does a shuffle not help here, as it did in quicksort? || Quicksort has all of the items before it starts. A symbol table gets its keys one at a time, and has to answer in between. There are trees that keep themselves in balance. That is what is inside ST and TreeMap.]]

Based on section 3.2 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 396 to 409.`,
  read: `**You write** the class \`RankTree\`: a binary search tree of keys, with no values.

| | what it promises |
|---|---|
| \`RankTree()\` | An empty tree. |
| \`void add(Key k)\` | Puts the key in. If it is there already, nothing changes. |
| \`boolean contains(Key k)\` | Is the key there? |
| \`int rank(Key k)\` | How many keys in the tree are smaller than k. |
| \`Key select(int i)\` | The key with rank i. So \`select(0)\` is the smallest. |
| \`int size()\` | How many keys there are. |
| \`int height()\` | How many levels there are. 0 for an empty tree, and 1 for one key. |

- The tree is a plain one: the first key is the root, and no key ever moves. So there is only one correct height.
- \`add\`, \`contains\`, and \`rank\` make at most **one compare for each level**. That is \`height()\` compares.
- \`select\`, \`size\`, and \`height\` make no compares. 100,000 calls of each, on a tree with 400,000 keys, take less than 1 second together.
- A key that is null is an \`IllegalArgumentException\`. So is an i under 0, or an i that is not smaller than the size.

${KEY}

Nothing from \`java.util\`.`,
  gates: [{
    test: "RankTreeTest", cls: "RankTree", opens: ["RankTree.java"],
    testing: `**First, tests for RankTree.** \`RankTree.java\` opens when they are good enough.

Your tests run on a correct \`RankTree\`, where all of them must pass. Then they run on 13 broken ones. Catch at least 9, with at least 7 tests.

1. Draw a tree with 7 keys on paper. Then check \`select(i)\` for every i, and \`rank\` for every key.
2. Check \`rank\` for keys that are **not** there too: between two keys, and above all of them.
3. Add a key that is there already. Look at the size.
4. \`height\` for an empty tree, for one key, and for your tree on paper.
5. More than 100 keys, in an order that is mixed up. Count the compares for \`contains\` and \`rank\`. The limit is \`height()\`.
6. An empty tree: \`size\`, \`contains\`, and \`rank\`.
7. Null, and an i that is too big.`,
    building: `**Your tests are accepted. Write RankTree.**

1. A private class \`Node\` with a key, a left and a right child, a size, and a height.
2. Two short private methods, \`size(Node x)\` and \`height(Node x)\`, that return 0 for null. They save you a lot of checks.
3. \`add\`: a private method that takes a node and returns the node that belongs there. \`x.left = add(x.left, k)\`. Before it returns, it works out the size and the height again.
4. Call \`compareTo\` once for each node, and keep the result.
5. \`rank\`: three cases. Which of them add something?
6. \`select\`: when you go right, i has to get smaller. By how much?

**Run main** shows the height for more and more keys. Press **Submit** when your tests pass.` }],
  starters: {
    "RankTreeTest.java": start("RankTree", `    @Test\n    public void threeKeys() {\n        RankTree t = new RankTree();\n        t.add(new Key(5));\n        t.add(new Key(2));\n        t.add(new Key(9));\n        assertEquals(1, t.rank(new Key(5)));\n        assertEquals("9", t.select(2).toString());\n    }\n`),
    "RankTree.java": `public class RankTree {\n\n    public RankTree() {\n\n    }\n\n    public void add(Key k) {\n\n    }\n\n    public boolean contains(Key k) {\n        return false;\n    }\n\n    public int rank(Key k) {\n        return 0;\n    }\n\n    public Key select(int i) {\n        return null;\n    }\n\n    public int size() {\n        return 0;\n    }\n\n    public int height() {\n        return 0;\n    }\n}\n` },
};

export const range = {
  task: "range", n: 26, unit, label: "Lab 26", title: "Cut the Search Short", topic: "Range and nearest, the two questions of Project 10",
  main: { file: "TreeSearch.java", args: "go", label: "what to run", choices: ["go"] },
  guide: speedGuide("`range` and `nearest` do not look at too many nodes."),
  teach: `Which flights leave between 9:00 and 10:30? Which gas station is nearest? Both questions can be answered by looking at everything. The point of this lab is to **not look**: leave out whole parts of the tree, because you can tell from the outside that nothing in them can matter. This is called **pruning**.

[[fig range]]

### Range

You want all keys from lo to hi, in order. Start with a walk through the whole tree: left side, node, right side. That gives all the keys in order. Now prune it. At each node, ask two questions:

- Can there be anything on the left? Only if this key is **bigger** than lo.
- Can there be anything on the right? Only if this key is **smaller** than hi.

[[ask A node is under lo. Is its whole part of the tree out? || No, only the node and its left side. Its right side has bigger keys, and some of them can be in the range.]]

How many nodes does that look at? The ones in the range, and those on two paths down the tree, one along each end. For 10 keys in a tree of 1,000,000, that is about 40 nodes.

### Nearest

You want the key that is nearest to a number q. Keep the **best so far**, and go down the tree. At each node, one side can be left out.

[[ask q is smaller than the key of this node. Why can nothing on the right side be nearer? || Every key there is bigger than this one, and this one is already on the far side of q. So all of them are farther away than this key.]]

So one path is enough, from the root to the bottom. The nearest key can be **anywhere** on that path. It does not have to be the last one.

### In two dimensions

Project 10 asks the same two questions about **points in the plane**, and the tree splits the plane left and right, and then up and down. Range works just as it does here. Nearest gets harder: sometimes the other side has to be searched too, because a point can be near in one direction and far in the other. The way to think is the same. Before you go into a side, ask: **could anything in there be better than what I have?**

[[ask Which side should you search first, if you may have to search both? || The side that q is on. The best is probably there. The better your best so far is, the more often you can leave out the other side.]]

Based on section 3.2 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 406 to 408, 412, and 413.`,
  read: `The tree is there already. You only search it.

| \`Tree\` | what it does |
|---|---|
| \`new Tree(5, 2, 8)\` | A tree with these keys, added in this order. For your tests. An array works too. |
| \`Tree.mixed(n)\` | The keys 1 to n, in an order that depends on luck. For your tests. |
| \`Tree.Node root()\` | The root, or null if the tree is empty. |
| \`int size()\`, \`int height()\` | How many keys, and how many levels. For your tests. |
| \`long looks()\` | How many times \`key()\` was called. For your tests. |

| \`Tree.Node\` | what it does |
|---|---|
| \`int key()\` | The key of this node. This is what counts. |
| \`Tree.Node left()\`, \`Tree.Node right()\` | The children. Null if there is none. |

**You write** two methods in \`TreeSearch\`.

| | what it promises |
|---|---|
| \`public static int[] range(Tree t, int lo, int hi)\` | All keys from lo to hi, in order. lo and hi are part of the range. If there are none, or lo is bigger than hi, the array is empty. |
| \`public static int nearest(Tree t, int q)\` | The key that is nearest to q. If two are just as far, the smaller one. |

- When \`range\` finds m keys, it calls \`key()\` at most **2h + m** times, where h is the height of the tree.
- \`nearest\` calls \`key()\` at most **h** times.
- So call \`key()\` once for each node, and keep the answer in a variable.
- The keys can be any int, from \`Integer.MIN_VALUE\` to \`Integer.MAX_VALUE\`.
- A tree that is null is an \`IllegalArgumentException\`. \`nearest\` on an empty tree is a \`NoSuchElementException\`.

**You can use** \`Queue\`, \`Stack\`, and \`Bag\` from \`edu.princeton.cs.algs4\`, or \`ArrayList\`, \`List\`, and \`ArrayDeque\` from \`java.util\`.`,
  gates: [{
    test: "TreeSearchTest", cls: "TreeSearch", opens: ["TreeSearch.java"],
    testing: `**First, tests for TreeSearch.** \`TreeSearch.java\` opens when they are good enough.

Your tests run on a correct \`TreeSearch\`, where all of them must pass. Then they run on 13 broken ones, some with a broken \`range\` and some with a broken \`nearest\`. Catch at least 9, with at least 7 tests.

1. Use one tree with 7 keys for most of your tests, and draw it.
2. \`range\`: ends that are keys themselves, a range to the right of the root, one to the left, and one with nothing in it.
3. \`nearest\`: a key that is in the tree, and a q where the best key is **not** at the bottom of the path.
4. A q that is just as far from two keys. Try it with the smaller one above the bigger one, and the other way around.
5. Keys that are very far apart, such as 0 and 2,000,000,000, with q = -2,000,000,000. What is the distance?
6. Count: \`Tree.mixed(5000)\` and a range with 11 keys. The limit is \`2 * t.height() + 11\`. Then the same for \`nearest\`.
7. An empty tree, and null.`,
    building: `**Your tests are accepted. Write TreeSearch.**

1. \`range\`: a private recursive method that takes a node, lo, hi, and a list. First write the walk through the whole tree. When it works, add the two questions.
2. In which order do the three parts have to come, so that the answer is in order?
3. \`nearest\`: a loop is enough. Keep the best key so far.
4. The distance between two ints can be too big for an int. Use a \`long\`, and turn one of the numbers into a \`long\` **before** you subtract.
5. When is one key better than another? Nearer, or just as near and smaller.

**Run main** shows how much of the tree you looked at. Press **Submit** when your tests pass.` }],
  starters: {
    "TreeSearchTest.java": start("TreeSearch", `    @Test\n    public void middle() {\n        Tree t = new Tree(50, 20, 80, 10, 30, 70, 90);\n        assertArrayEquals(new int[] { 30, 50, 70 }, TreeSearch.range(t, 25, 75));\n    }\n`),
    "TreeSearch.java": `import java.util.ArrayList;\nimport java.util.List;\nimport java.util.NoSuchElementException;\n\npublic class TreeSearch {\n\n    // All keys from lo to hi, in order.\n    public static int[] range(Tree t, int lo, int hi) {\n        return null;\n    }\n\n    public static int nearest(Tree t, int q) {\n        return 0;\n    }\n}\n` },
};
