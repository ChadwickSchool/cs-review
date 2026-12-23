// Lab 4, The Egg Drop: what the student reads beside the code, and the files they start with. It works like a project: tests first, then hidden tests.
import { speedGuide } from "./faster-work.js";
export const eggs = {
  task: "eggs", n: 4, label: "Lab 4", title: "The Egg Drop",
  topic: "Worst case, and the best that is possible",
  main: { file: "TwoEggs.java", all: true, args: "many", label: "what to run", choices: ["many", "two"] },
  guide: speedGuide("`drop` is not called too often, for any floor."),
  teach: `This lab is about two questions. How bad can it get? And how good could any method be?

### The worst case

Try the first two ways here:

[[fig eggs]]

One floor at a time is fine if the answer is floor 2, and terrible if it is floor 16. When you promise a limit, you promise it for the **worst** answer. Halving takes at most lg n drops, rounded up, wherever the floor is.

[[ask One floor at a time, with 1,000 floors. How many drops in the worst case? || 999. If no floor up to 999 breaks the egg, it has to be the top one.]]

### When a mistake costs something

Now try halving with only two eggs. It runs out. A drop from high up can teach you a lot, and it can also cost an egg. With **one** egg left there is no room for mistakes: go up one floor at a time from the highest floor you know is safe.

[[ask You have one egg, and floor 20 is safe. The answer is 30 or lower. How many drops, at most? || 9. Floors 21 to 29, one at a time. If none of them breaks it, the answer is 30.]]

So with two eggs, the first one should leave a short stretch for the second. How short? If the stretches are short, the first egg needs many drops. If they are long, the second one does. The best is somewhere in between.`,
  read: `A tower has floors 1 to n. An egg breaks when you drop it from some floor, and from every floor above that one. Below it, eggs never break, and you can use them again. Find the lowest floor that breaks an egg, with as few drops as you can.

The top floor always breaks an egg, so the answer is from 1 to n.

| | what it promises |
|---|---|
| \`new Tower(int floors, int eggs, int breaks)\` | A tower where eggs break from floor \`breaks\`. For your tests. |
| \`int floors()\` | n. |
| \`int eggs()\` | How many eggs are left. |
| \`boolean drop(int floor)\` | Drops an egg. Did it break? With no eggs left, it throws an \`IllegalStateException\`. |
| \`long drops()\` | How many times \`drop\` was called. |

**You write** two classes. Each one has \`public static int find(Tower t)\`, which returns the lowest floor that breaks an egg.

| | Eggs | Most drops for n floors | For 1,000 floors |
|---|---|---|---|
| \`ManyEggs\` | 50 or more | **2 lg n + 2**, with lg n rounded up | 22 |
| \`TwoEggs\` | 2 | **3√n**, with √n rounded up | 96 |

- The limit is for the **worst** floor, not for the average one.
- Null: an \`IllegalArgumentException\`.
- In \`ManyEggs\`, n can be as big as the biggest \`int\`. In \`TwoEggs\`, it can be 1,000,000.

You may use \`java.lang\`, \`StdIn\`, and \`StdOut\`.

### What nobody can beat

A drop has two answers: it breaks, or it does not. Two drops have at most 4 results, and k drops have at most 2 to the power k. Each of the n floors needs a result of its own, so k has to be at least lg n. No method can promise less, however clever it is. This is a **lower bound**. The report shows it beside your count.

With two eggs there are fewer results, because the second broken egg ends it.

Lab 4 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne: exercises 1.4.24 and 1.4.25. Read pages 189 to 191 again, and page 47 for binary search.`,
  gates: [{
    test: "ManyEggsTest", cls: "ManyEggs", opens: ["ManyEggs.java"],
    testing: `**First, tests for ManyEggs.** \`ManyEggs.java\` opens when they are good enough.

Your tests run on a correct \`ManyEggs\`, where all of them must pass. Then they run on 11 broken ones. Catch at least 8, with at least 6 tests.

1. Make a tower with 10 floors, and try it with every floor as the answer. One loop does it.
2. Test the lowest floor and the top floor by themselves.
3. Try a tower with one floor, and one with more than 100.
4. Test the drops. For 1,000 floors, \`drops()\` is at most 22, whatever the answer is. A correct class may use all 22, so do not ask for less.
5. Press **Check my tests**.`,
    building: `**Your ManyEggs tests are accepted. Write ManyEggs.**

1. Keep two floors: the lowest one that could be the answer, and the highest.
2. Drop from the middle. If the egg breaks, that floor could still be the answer. If not, it cannot be.
3. Stop when the two floors are the same.
4. For very tall towers, the sum of two floors does not fit in an \`int\`.

**Challenge, not graded:** at most 2 lg F + 2 drops when eggs break from floor F, however tall the tower is. For floor 3 of a billion, that is 6. Start at the bottom.`,
  }, {
    test: "TwoEggsTest", cls: "TwoEggs", opens: ["TwoEggs.java"],
    testing: `**Now, tests for TwoEggs.** \`TwoEggs.java\` opens when they are good enough.

Your tests run on a correct \`TwoEggs\`, and then on 12 broken ones. Catch at least 9, with at least 6 tests.

1. Every tower in these tests has two eggs: \`new Tower(30, 2, 7)\`.
2. Try every floor of a tower with 30 floors. Its height is not a square number, and that matters.
3. Test the top floor, the lowest floor, one floor, and more than 100 floors.
4. Test the drops for every floor of a tower with 100. The limit is 30.`,
    building: `**Your TwoEggs tests are accepted. Write TwoEggs.**

1. When one egg is left, there is only one safe way to go on. What is it?
2. So the first egg has to leave a small part of the tower for the second one. Drop the first egg every s floors, going up.
3. In the worst case, how many drops does each egg take? Pick the s that makes the sum small.
4. Look at the last part of the tower. It can be shorter than the others.

**Two challenges, not graded.** No class can do both.

- For 10,000 floors, never need more than 141 drops. No method can promise less. Make each step one floor smaller than the one before.
- Take at most 3√F + 2 drops when eggs break from floor F. Make the steps grow.

When both sets of tests pass, press **Submit**. **Run main** shows the drops as the tower grows.`,
  }],
  starters: {
    "ManyEggsTest.java": `import static org.junit.Assert.*;

import org.junit.Test;

public class ManyEggsTest {

    @Test
    public void floorSevenOfTen() {
        Tower t = new Tower(10, 50, 7);
        assertEquals(7, ManyEggs.find(t));
    }

    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,
    "ManyEggs.java": `public class ManyEggs {

    public static int find(Tower t) {
        return 1;
    }
}
`,
    "TwoEggsTest.java": `import static org.junit.Assert.*;

import org.junit.Test;

public class TwoEggsTest {

    @Test
    public void floorSevenOfTen() {
        Tower t = new Tower(10, 2, 7);
        assertEquals(7, TwoEggs.find(t));
    }

}
`,
    "TwoEggs.java": `public class TwoEggs {

    public static int find(Tower t) {
        return 1;
    }
}
`,
  },
};
