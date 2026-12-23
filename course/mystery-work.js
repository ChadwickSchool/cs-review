// Lab 1, Mystery Machines: what the student reads beside the code, and the file they start with. The machines are on the server (algs-grader/labs).
export const TARGET = 1048576;
export const GROWTHS = [["lg", "lg n"], ["n", "n"], ["nlg", "n lg n"], ["n15", "n√n"], ["n2", "n²"], ["n2lg", "n² lg n"], ["n3", "n³"]];
export const MACHINES = ["A", "B", "C", "D", "E"];
export const mystery = {
  task: "mystery", n: 1, lab: true, title: "Mystery Machines", gates: [],
  topic: "Doubling tests, growth rates, predictions",
  score: (lab) => labScore(lab),
  main: { file: "Doubling.java", args: "A", label: "Machine", choices: MACHINES },
  read: `You have five machines, **A** to **E**. You can run a machine. You cannot read its code. Find out how each one grows, then predict what it does at a size it cannot run. Everyone has different machines.

| | what it does |
|---|---|
| \`new Machine("A")\` | Your machine A. |
| \`long limit()\` | The biggest n it can run. |
| \`long run(long n)\` | Runs it at size n. Returns the number of steps it took. Past the limit, it throws an \`IllegalArgumentException\`. |

## Why growth matters

A program that takes a second for 1,000 items can take 2 seconds for 2,000, or 4, or 8. For a million items the difference is minutes or years. How the steps **grow** says more than how many there are.

You do not need the code to find out. You need experiments, as in any science: measure, guess a rule, predict, and check.

## The doubling test

Run a machine at n, then at 2n. Divide the second number of steps by the first. That is the **ratio**. Keep doubling n and watch where the ratio settles. Step through it, and try the other kinds of growth:

[[fig doubling]]

- If the steps grow like n to the power b, the ratio settles near 2 to the power b.
- A lg n in the growth keeps the ratio a little above that. It comes down slowly and never quite gets there.
- Small sizes can mislead. The last ratio is the best one.

[[ask The ratio settles at 2.83. How do the steps grow? || 2 to the power 1.5 is 2.83, so they grow like n to the power 1.5. That is the same as n√n.]]

## Predicting

Once you know the ratio, you can go past what you can run. Each time n doubles, the steps are multiplied by the ratio again.

[[ask A machine takes 1,000 steps at n = 100, and its ratio is 4. How many at n = 800? || n doubles three times: 200, 400, 800. So 1,000 x 4 x 4 x 4 = 64,000.]]

Lab 1 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read pages 172 to 178 and 192 to 195.`,
  part1: `Write three methods in \`Doubling.java\`.

1. \`main\` prints a table for one machine. Each row has n, the steps, and the ratio to the row before. Start at n = 16 and double n until the limit. Press **Run main** to see it.
2. \`ratio(m)\` returns the steps at the limit of \`m\`, divided by the steps at half the limit.
3. \`predict(m, n)\` returns about how many steps \`m\` takes at n. Here n is the limit times 1, 2, 4, 8, and so on. Start from the steps at the limit. Multiply by the ratio once for each time n doubles.

Press **Check my program**. It runs \`ratio\` and \`predict\` on seven new machines, 16 tests in all. A prediction within 15% is right.

A \`long\` divided by a \`long\` drops the decimals.`,
  part2: `Use your program on your own machines. The limit is 16,384 for A to D. For each one, pick how it grows, and predict the steps at **n = 1,048,576**.

**Machine E does not count its steps.** \`run\` returns 0. Time it with a \`Stopwatch\` and add the seconds to your table. Its limit is 1,024. It grows like n, n², or n³, and it needs no prediction. A stopwatch is not exact, so run it more than once.

You get one answer for each machine. If it is wrong, you see what the machine was, and you get a new one to try.`,
  starters: {
    "Doubling.java": `import edu.princeton.cs.algs4.StdOut;
import edu.princeton.cs.algs4.Stopwatch;

public class Doubling {

    // The steps at the machine's limit, divided by the steps at half the limit.
    public static double ratio(Machine m) {
        return 0;
    }

    // About how many steps the machine takes at n.
    public static double predict(Machine m, long n) {
        return 0;
    }

    // Prints a table for one machine. args[0] is its name.
    public static void main(String[] args) {
        Machine m = new Machine(args[0]);
        StdOut.println("n        steps");
        StdOut.printf("%6d %10d%n", 16, m.run(16));

        // A Stopwatch starts when you make it:
        //     Stopwatch timer = new Stopwatch();
        //     double seconds = timer.elapsedTime();
    }
}
`,
  },
};
/** 40 points for the program, 12 for each machine. */
const labScore = (lab) => Math.round(((lab?.got || 0) / 16) * 400) / 10 + 12 * Object.keys(lab?.done || {}).length;
