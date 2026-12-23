// Lab 2, Count the Steps: what the student reads beside the code, and the file they start with. Each loop has three versions. `version` picks one from the
// student's id, and the server (algs-grader/labs/counts/real/Loops.java) picks the same one. After any change here, run tools/verify-counts.mjs.
const one = (a) => `${a}\n    steps++;`, two = (a, b) => `${a}\n    ${b}\n        steps++;`, three = (a, b, c) => `${a}\n    ${b}\n        ${c}\n            steps++;`;
const I = "for (long i = 0; i < n; i++)";
export const LOOPS = [
  [one("for (long i = 0; i < n; i += 2)"), one("for (long i = 1; i <= n; i += 3)"), one("for (long i = 0; i <= n; i += 4)")],
  [two(I, "for (long j = 0; j <= n; j++)"), two("for (long i = 1; i < n; i++)", "for (long j = 0; j < n; j++)"), two("for (long i = 0; i < 2 * n; i++)", "for (long j = 0; j < n; j++)")],
  [two(I, "for (long j = i + 1; j < n; j++)"), two(I, "for (long j = 0; j <= i; j++)"), two(I, "for (long j = i + 2; j < n; j++)")],
  [one(I) + "\n" + two(I, "for (long j = 0; j < 10; j++)"), one(I) + "\n" + two(I, "for (long j = 0; j < n; j++)"), one(I) + "\n" + two(I, "for (long j = 0; j < i; j++)")],
  [one("for (long i = 1; i <= n; i *= 2)"), one("for (long i = n; i > 1; i /= 2)"), one("for (long i = 1; i <= 2 * n; i *= 2)")],
  [two(I, "for (long j = 1; j <= n; j *= 2)"), two(I, "for (long j = n; j > 1; j /= 2)"), two("for (long i = 0; i <= n; i++)", "for (long j = 1; j <= n; j *= 2)")],
  [two("for (long i = 1; i <= n; i *= 2)", "for (long j = 0; j < i; j++)"), two("for (long i = 2; i <= n; i *= 2)", "for (long j = 0; j < i; j++)"), two("for (long i = 1; i <= n; i *= 2)", "for (long j = 0; j < 2 * i; j++)")],
  [three(I, "for (long j = i + 1; j < n; j++)", "for (long k = j + 1; k < n; k++)"), three(I, "for (long j = i; j < n; j++)", "for (long k = j; k < n; k++)"), three(I, "for (long j = 0; j <= i; j++)", "for (long k = 0; k < j; k++)")],
];
export function hash(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193); return (h ^ (h >>> 15)) >>> 0; }
export const version = (set, loop) => hash(`${set}/${loop}`) % 3;
export const loopsOf = (set) => LOOPS.map((v, k) => v[version(set, k + 1)]);

export const counts = {
  task: "counts", n: 2, lab: true, title: "Count the Steps", gates: [],
  topic: "Mathematical models, exact counts, order of growth",
  main: { file: "Counts.java", args: "10", label: "n" },
  score: (lab) => 5 * (lab?.got || 0) + 2.5 * (lab?.right || 0),
  read: `Here are eight pieces of code. For each one, work out exactly how many times \`steps++\` runs, for any n from 1 up. Your loops can be different from the ones other students have.

## How to count

Take this one:

\`\`\`
for (long i = 0; i < n; i++)
    for (long j = 0; j < 5; j++)
        steps++;
\`\`\`

1. Ask how many times the inside loop runs for **one** value of i. Here it is 5, whatever i is.
2. Add that up over every value of i. Here i takes n values, so the count is 5n.

Here is that one for n = 8, and three others. Each dot is one time that \`steps++\` runs. The shape of the dots tells you the formula:

[[fig loops]]

When the inside loop depends on i, write the counts for i = 0, 1, 2, 3 in a row and look at the sum. These two sums come up a lot:

| Sum | Exactly |
|---|---|
| 1 + 2 + 3 + ... + m | m(m + 1) / 2 |
| 1 + 2 + 4 + ... + 2 to the power k | 2 to the power (k + 1), minus 1 |

[[ask Why is 1 + 2 + ... + m equal to m(m + 1) / 2? || Write the sum twice, once forward and once backward. Each pair of numbers adds up to m + 1, and there are m pairs. That is twice the sum.]]

## Loops that double

A loop with \`i *= 2\` goes 1, 2, 4, 8, ... It passes n after about **lg n** steps, because lg n is how many times you can double 1 before you reach n. For n = 1,000,000 that is only 20.

[[ask How many times does for (long i = 1; i < 100; i *= 2) run? || i is 1, 2, 4, 8, 16, 32, and 64. That is 7 times. 128 is too big.]]

## Order of growth

For big n, only the biggest term matters. In n² / 2 + 10n, at n = 1,000,000, the first part is 500 billion and the second is 10 million. So drop the small terms, and then the constant: it grows like n².

Lab 2 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read pages 178 to 188.`,
  part1: `In \`Counts.java\`, \`loop1(n)\` returns the count for loop 1, and so on. **Write a formula. Do not use a loop.** The tests try n as big as 1,152,921,504,606,846,976, and a loop would never finish.

1. Work out the count on paper for n = 1, 2, 3, 4, and 8.
2. Write the formula. Everything is a \`long\`. \`lg(n)\` is there for loops that double or halve.
3. To test it, type the loop into \`main\` and press **Run main**. It prints the real count beside yours.
4. Press **Check my formulas**. There are two tests for each loop: every n from 1 to 200, and very big n.

A \`double\` and \`Math.pow\` round big numbers. \`1L << k\` is 2 to the power k, exactly.`,
  part2: `Pick the order of growth of each loop. Drop the constants and the smaller terms: 3n² + 5n grows like n². You see how many of the eight are right, and not which ones.

To check one yourself, find what happens to your formula when n doubles, the way you did in Lab 1.`,
  starters: {
    "Counts.java": `import edu.princeton.cs.algs4.StdOut;

public class Counts {

    // The biggest k with 2 to the power k at most n. lg(8) is 3, and lg(15) is 3.
    private static int lg(long n) {
        return 63 - Long.numberOfLeadingZeros(n);
    }

${[1, 2, 3, 4, 5, 6, 7, 8].map((k) => `    public static long loop${k}(long n) {\n        return 0;\n    }\n`).join("\n")}
    // args[0] is n. Type any loop here to see its real count.
    public static void main(String[] args) {
        long n = Long.parseLong(args[0]);
        long steps = 0;

        StdOut.println("real count: " + steps);
        StdOut.println("my formula: " + loop1(n));
    }
}
`,
  },
};
