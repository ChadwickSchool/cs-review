// Lab 3, Find It Faster: what the student reads beside the code, and the files they start with. It works like a project: tests first, then hidden tests.
import { reportGuide } from "./report-guide.js";
/** The report guide for a lab with no memory tests, where speed counts for more. */
export const speedGuide = (timing) => reportGuide.replace("| Correctness | 60 |", "| Correctness | 40 |").replace(/\| Memory \| 10 \|.*\n/, "").replace("| Timing | 20 | The program is fast enough, or makes few enough calls. |", `| Timing | 50 | ${timing} |`)
  .replace("If 34 of 41 correctness tests pass, that part is worth 34/41 of 60.", "If 12 of 16 correctness tests pass, that part is worth 12/16 of 40.").replace("**A line of memory or timing**", "**A line of timing**").replace(/\*\*`Estimated memory`\*\*.*\n\n/, "");
export const faster = {
  task: "faster", n: 3, label: "Lab 3", title: "Find It Faster",
  topic: "3-sum, binary search, faster algorithms",
  main: { file: "HillSearch.java", all: true, args: "threesum", label: "what to run", choices: ["threesum", "hill"] },
  guide: speedGuide("`weigh` and `get` are not called too often."),
  teach: `Both problems here have a slow answer: try everything. The fast ones use the fact that the numbers are **in order**.

### Binary search

To find a number in a sorted row, look in the middle. One look rules out half of the places.

[[fig binary]]

15 places take at most 4 looks. In general it is about **lg n**, the number of times you can cut n in half. A million places take 20.

[[ask How many looks do 2,000,000 places take, if 1,000,000 take 20? || 21. Twice as many places cost one more look.]]

[[ask What has to be true before you can use binary search? || The part you search has to be in order, going up or going down. If it goes down, too small means go the other way.]]

### Two ends

Here is another way to use the order. Which pairs of these numbers sum to 0?

[[fig pairs]]

Every sum rules out at least one number for good, so n numbers take at most n - 1 sums. Trying every pair takes n(n - 1) / 2.

[[ask Why is it safe to give up on the smallest number when the sum is under 0? || It was added to the largest number left, and that was not enough. Every other number is smaller, so no partner can work.]]

### From pairs to triples

Three loops try every triple, and that grows like n³. For n = 1,000 it is 166 million. Think about what is left to do once the first number is fixed.`,
  read: `Two problems. Each one has a slow answer that is easy to write. Write a faster one. The numbers are inside an object that counts every time you ask it something.

### ThreeSum

Count the groups of three numbers that sum to 0. A \`Scale\` holds the numbers in order, smallest first, and no number is there twice. You cannot read them. You can ask about three at a time.

| | what it promises |
|---|---|
| \`new Scale(3, -5, 2)\` | A scale with these numbers. It sorts them. For your tests. |
| \`int length()\` | How many numbers there are. |
| \`int weigh(int i, int j, int k)\` | Adds the numbers at i, j, and k. Returns -1 if the sum is under 0, 0 if it is 0, and 1 if it is over 0. |
| \`long asks()\` | How many times \`weigh\` was called. |

**You write** \`public static int count(Scale s)\`. It returns how many groups of three different numbers sum to 0. The same three in another order is the same group.

- With n numbers, it calls \`weigh\` at most **n² times**.
- Fewer than three numbers: 0. Null: an \`IllegalArgumentException\`.

### HillSearch

A \`Hill\` holds different numbers that rise and then fall, such as 1, 4, 9, 7, 2. It can also only rise, or only fall. Find where a number is.

| | what it promises |
|---|---|
| \`new Hill(1, 4, 9, 7, 2)\` | A hill with these numbers. For your tests. |
| \`int length()\` | How many numbers there are, 1 or more. |
| \`int get(int i)\` | The number at i. |
| \`long looks()\` | How many times \`get\` was called. |

**You write** \`public static int find(Hill h, int x)\`. It returns the index of x, or -1 if x is not there.

- With n numbers, it calls \`get\` at most **6 lg n + 12 times**, with lg n rounded up. That is 72 for 1,000 numbers and 132 for 1,000,000.
- Null: an \`IllegalArgumentException\`.

You may use \`java.lang\`, \`StdIn\`, and \`StdOut\`.

Lab 3 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne: exercises 1.4.15 and 1.4.20. Read pages 189 to 191, and page 47 for binary search.`,
  gates: [{
    test: "ThreeSumTest", cls: "ThreeSum", opens: ["ThreeSum.java"],
    testing: `**First, tests for ThreeSum.** \`ThreeSum.java\` opens when they are good enough.

Your tests run on a correct \`ThreeSum\`, where all of them must pass. Then they run on 13 broken ones. Catch at least 9, with at least 7 tests.

1. Write down a few small sets and count the triples by hand. Start with one triple.
2. Make sets where the triple uses the smallest number, the largest number, or two numbers next to each other.
3. Try a set where two triples share a number, and a set with no triples.
4. Test the speed too. Make 200 numbers in an \`int\` array, count, and check that \`asks()\` is at most n². A correct class may use all n², so do not ask for less.
5. Press **Check my tests**.`,
    building: `**Your ThreeSum tests are accepted. Write ThreeSum.**

1. Three loops ask about every group. That is about n³ / 6 calls, and too many.
2. Keep one loop, for the first number. For each one, look for the other two with one pass over the rest.
3. Start the pass with the smallest and the largest of the rest. When the sum is under 0, which one can you give up on? When it is over 0?
4. When the sum is 0, think about what happens to both.

Three loops earn the correctness points and lose the timing points. So does a binary search for the third number: that is n² lg n.`,
  }, {
    test: "HillSearchTest", cls: "HillSearch", opens: ["HillSearch.java"],
    testing: `**Now, tests for HillSearch.** \`HillSearch.java\` opens when they are good enough.

Your tests run on a correct \`HillSearch\`, and then on 14 broken ones. Catch at least 10, with at least 7 tests.

1. Draw a hill with seven numbers. Look for every one of them, one after another.
2. Look for numbers that are not there: too small, too big, and in between.
3. Try a hill that only rises, one that only falls, and one with a single number.
4. Test the speed with 1,000 numbers: \`looks()\` is at most 72 for one search. Use a new \`Hill\` for each search, because \`looks()\` keeps counting.`,
    building: `**Your HillSearch tests are accepted. Write HillSearch.**

1. Find the top first. Look at the middle number and the one after it. They tell you which side the top is on.
2. The part before the top is sorted. Use binary search.
3. The part after the top is sorted the other way. Use binary search with the comparison turned around.
4. Each call to \`get\` counts, so keep a number in a variable when you need it twice.

**Challenge, not graded:** 2 lg n + 4 calls, or 44 for 1,048,576 numbers. Do not look for the top at all. The report says if you got there.

When both sets of tests pass, press **Submit**. **Run main** shows the calls as n grows, with the ratio from Lab 1.`,
  }],
  starters: {
    "ThreeSumTest.java": `import static org.junit.Assert.*;

import org.junit.Test;

public class ThreeSumTest {

    @Test
    public void oneTriple() {
        Scale s = new Scale(-3, 1, 2);
        assertEquals(1, ThreeSum.count(s));
    }

    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,
    "ThreeSum.java": `public class ThreeSum {

    public static int count(Scale s) {
        return 0;
    }
}
`,
    "HillSearchTest.java": `import static org.junit.Assert.*;

import org.junit.Test;

public class HillSearchTest {

    @Test
    public void theTop() {
        Hill h = new Hill(1, 4, 9, 7, 2);
        assertEquals(2, HillSearch.find(h, 9));
    }

}
`,
    "HillSearch.java": `public class HillSearch {

    public static int find(Hill h, int x) {
        return -1;
    }
}
`,
  },
};
