// Project 6, Percolation, in the editor: what the student reads beside the code, and the files they start with.
export const percolation = {
  task: "percolation", n: 6, title: "Percolation",
  main: { file: "PercolationStats.java", args: "200 100", label: "n and trials" },
  read: `A grid of sites, n by n. Every site starts **blocked**. Water is poured on the top. It moves through **open** sites: up, down, left, and right, never corner to corner.

- An open site is **full** if water reaches it from the top row.
- The system **percolates** if water reaches the bottom row.

| | what it promises |
|---|---|
| \`new Percolation(int n)\` | An n-by-n grid, all blocked. |
| \`void open(int row, int col)\` | Opens the site. Opening it again changes nothing. |
| \`boolean isOpen(int row, int col)\` | Is this site open? |
| \`boolean isFull(int row, int col)\` | Is this site full? |
| \`int numberOfOpenSites()\` | How many sites are open. |
| \`boolean percolates()\` | Does the system percolate? |

- Rows and columns count from **1**. The top left site is (1, 1).
- A row or column that is not from 1 to n throws an \`IllegalArgumentException\`. So does \`new Percolation(n)\` when n is 0 or less.`,
  gates: [{
    test: "PercolationTest", cls: "Percolation", opens: ["Percolation.java", "PercolationStats.java"],
    testing: `**You write the tests first.** \`Percolation.java\` opens when they are good enough.

Your tests run on a correct \`Percolation\`, where all of them must pass. Then they run on 14 broken ones. Your job is to catch at least 11, with at least 8 tests.

1. Pick one promise in the table. Draw a small grid on paper, 3 by 3 or smaller.
2. Write what the answer should be **before** you write any code.
3. Turn the drawing into one test: make the grid, open the sites, assert the answer.
4. Press **Check my tests**. The list shows which kinds of mistakes your tests catch, and which they miss.

Give each test one idea and a name that says what it is. A test that opens every site and checks one thing catches very little.`,
    building: `**Your tests are accepted. Now write the project.**

1. \`Percolation\`: use \`WeightedQuickUnionUF\` from \`algs4\`. No method except the constructor may loop over the grid.
2. Press **Run my tests** as you go. You can add tests at any time.
3. \`PercolationStats\`: run many random grids with \`StdRandom\`, and use \`StdStats\` for the mean and the standard deviation. **Run main** tries it.
4. When your tests pass, press **Submit** for the hidden tests. They check more than yours do, and count union-find calls.

| | what it promises |
|---|---|
| \`new PercolationStats(int n, int trials)\` | Runs the trials. An \`IllegalArgumentException\` if either is 0 or less. |
| \`double mean()\` | The mean fraction of sites opened when a grid percolates. |
| \`double stddev()\` | The sample standard deviation. |
| \`double confidenceLo()\`, \`double confidenceHi()\` | The 95% interval: the mean, minus and plus 1.96 times the standard deviation over the square root of trials. |
| \`main\` | Takes n and trials, and prints three lines: \`mean = \`, \`stddev = \`, and \`95% confidence interval = [low, high]\`. |

You may use only \`java.lang\`, and \`StdIn\`, \`StdOut\`, \`StdRandom\`, \`StdStats\`, and \`WeightedQuickUnionUF\` from \`algs4\`.`,
}],
  starters: {
    "PercolationTest.java": `import static org.junit.Assert.*;

import org.junit.Test;

public class PercolationTest {

    @Test
    public void aNewGridHasNoOpenSites() {
        Percolation p = new Percolation(3);
        assertEquals(0, p.numberOfOpenSites());
    }

    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,
    "Percolation.java": `import edu.princeton.cs.algs4.WeightedQuickUnionUF;

public class Percolation {

    public Percolation(int n) {

    }

    public void open(int row, int col) {

    }

    public boolean isOpen(int row, int col) {
        return false;
    }

    public boolean isFull(int row, int col) {
        return false;
    }

    public int numberOfOpenSites() {
        return 0;
    }

    public boolean percolates() {
        return false;
    }
}
`,
    "PercolationStats.java": `import edu.princeton.cs.algs4.StdOut;
import edu.princeton.cs.algs4.StdRandom;
import edu.princeton.cs.algs4.StdStats;

public class PercolationStats {

    public PercolationStats(int n, int trials) {

    }

    public double mean() {
        return 0;
    }

    public double stddev() {
        return 0;
    }

    public double confidenceLo() {
        return 0;
    }

    public double confidenceHi() {
        return 0;
    }

    public static void main(String[] args) {

    }
}
`,
  },
};
