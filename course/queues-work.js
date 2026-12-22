// Project 7, Deques and Randomized Queues, in the editor: what the student reads beside the code, and the files they start with.
export const queues = {
  task: "queues", n: 7, title: "Deques and Randomized Queues",
  main: { file: "Permutation.java", args: "3", label: "k", inputs: ["distinct.txt", "duplicates.txt", "tinyTale.txt", "mediumTale.txt"] },
  read: `Two containers, both generic. You decide what each one is made of: linked nodes, or an array that grows and shrinks.

### Deque

Add and remove at **both ends**.

| | what it promises |
|---|---|
| \`new Deque<Item>()\` | An empty deque. |
| \`boolean isEmpty()\`, \`int size()\` | Is it empty? How many items are in it? |
| \`void addFirst(Item item)\` | Adds at the front. |
| \`void addLast(Item item)\` | Adds at the back. |
| \`Item removeFirst()\` | Takes out the front item and returns it. |
| \`Item removeLast()\` | Takes out the back item and returns it. |
| \`Iterator<Item> iterator()\` | Goes from front to back. |

Every call takes constant time, even in the worst case. With n items it uses at most 48n + 192 bytes.

### RandomizedQueue

The item that comes out is **picked at random**. Each one there has the same chance.

| | what it promises |
|---|---|
| \`new RandomizedQueue<Item>()\` | An empty queue. |
| \`boolean isEmpty()\`, \`int size()\` | The same as in \`Deque\`. |
| \`void enqueue(Item item)\` | Adds an item. |
| \`Item dequeue()\` | Takes out a random item and returns it. |
| \`Item sample()\` | Returns a random item and leaves it there. |
| \`Iterator<Item> iterator()\` | Goes through every item once, in a random order. Each iterator has an order of its own. |

A call takes constant time on average over many calls. With n items it uses at most 48n + 192 bytes.

### Both of them

- Adding \`null\` throws an \`IllegalArgumentException\`.
- Taking or sampling from an empty one throws a \`NoSuchElementException\`. So does \`next()\` when there are no more items.
- \`remove()\` in an iterator throws an \`UnsupportedOperationException\`.
- \`main\` calls every public method and prints what it gets. The hidden tests do not check this one. Your teacher does.

### Permutation

\`main\` takes a number k. It reads words from standard input with \`StdIn.readString()\` and prints k of them, picked at random, one on each line. A word in the file is printed at most once for each time it appears. Use one \`Deque\` or one \`RandomizedQueue\`, and no other place to keep the words.

You may use only \`java.lang\`, \`java.util.Iterator\`, \`java.util.NoSuchElementException\`, and \`StdIn\`, \`StdOut\`, and \`StdRandom\` from \`algs4\`.`,
  gates: [{
    test: "DequeTest", cls: "Deque", opens: ["Deque.java"],
    testing: `**First, tests for Deque.** \`Deque.java\` opens when they are good enough.

Your tests run on a correct \`Deque\`, where all of them must pass. Then they run on 14 broken ones. Catch at least 11, with at least 8 tests.

1. Pick one promise in the table for \`Deque\`.
2. Draw the deque after each call, front on the left. Write what the next call should return **before** you write any code.
3. Turn the drawing into one test, and press **Check my tests**.
4. Then think about edges: empty, one item, emptied and used again, more than ten.

Give each test one idea and a name that says what it is.`,
    building: `**Your Deque tests are accepted. Write Deque.**

1. Constant time in the worst case rules out one of your two choices. Decide before you type.
2. Draw it empty, with one item, and with two. Mark what \`first\` and \`last\` refer to in each.
3. Press **Run my tests** after each method.
4. When an item leaves, nothing in your deque should still refer to it.`,
  }, {
    test: "RandomizedQueueTest", cls: "RandomizedQueue", opens: ["RandomizedQueue.java", "Permutation.java"],
    testing: `**Tests for RandomizedQueue.** Write them in \`RandomizedQueueTest.java\`. They open \`RandomizedQueue.java\` and \`Permutation.java\`.

There are 16 broken versions. Catch at least 12, with at least 8 tests.

You cannot know which item comes out. So test what is true **every time**:

- Take out all the items. Did each one come out exactly once?
- Sample from 3 items 300 times. Did you see all three?
- Go through 20 items twice. Two random orders of 20 items are almost never the same.

Your tests run five times on the correct version. One that fails even once depends on luck, and has to be fixed.`,
    building: `**Your RandomizedQueue tests are accepted. Write RandomizedQueue and Permutation.**

1. Picking item number i has to be fast. That points to one of your two choices.
2. Taking an item out of the middle leaves a hole. Find a way to fill it with one move. The order does not matter here.
3. Grow the array when it is full. Shrink it when it is one quarter full, not one half. Work out why.
4. Put \`null\` where an item used to be.
5. Then write \`Permutation\`. **Run main** tries it on a file.`,
  }],
  starters: {
    "DequeTest.java": `import static org.junit.Assert.*;

import java.util.Iterator;
import java.util.NoSuchElementException;
import org.junit.Test;

public class DequeTest {

    @Test
    public void aNewDequeIsEmpty() {
        Deque<String> d = new Deque<>();
        assertTrue(d.isEmpty());
        assertEquals(0, d.size());
    }

    // To compare a number that comes out, cast it:
    //     assertEquals(5, (int) d.removeFirst());

    // A test for an exception looks like this:
    //     @Test(expected = NoSuchElementException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,
    "Deque.java": `import java.util.Iterator;
import java.util.NoSuchElementException;

public class Deque<Item> implements Iterable<Item> {

    public Deque() {

    }

    public boolean isEmpty() {
        return true;
    }

    public int size() {
        return 0;
    }

    public void addFirst(Item item) {

    }

    public void addLast(Item item) {

    }

    public Item removeFirst() {
        return null;
    }

    public Item removeLast() {
        return null;
    }

    public Iterator<Item> iterator() {
        return null;
    }

    public static void main(String[] args) {

    }
}
`,
    "RandomizedQueueTest.java": `import static org.junit.Assert.*;

import java.util.Iterator;
import java.util.NoSuchElementException;
import org.junit.Test;

public class RandomizedQueueTest {

    @Test
    public void aNewQueueIsEmpty() {
        RandomizedQueue<String> q = new RandomizedQueue<>();
        assertTrue(q.isEmpty());
        assertEquals(0, q.size());
    }

}
`,
    "RandomizedQueue.java": `import edu.princeton.cs.algs4.StdRandom;
import java.util.Iterator;
import java.util.NoSuchElementException;

public class RandomizedQueue<Item> implements Iterable<Item> {

    public RandomizedQueue() {

    }

    public boolean isEmpty() {
        return true;
    }

    public int size() {
        return 0;
    }

    public void enqueue(Item item) {

    }

    public Item dequeue() {
        return null;
    }

    public Item sample() {
        return null;
    }

    public Iterator<Item> iterator() {
        return null;
    }

    public static void main(String[] args) {

    }
}
`,
    "Permutation.java": `import edu.princeton.cs.algs4.StdIn;
import edu.princeton.cs.algs4.StdOut;

public class Permutation {

    public static void main(String[] args) {

    }
}
`,
  },
};
