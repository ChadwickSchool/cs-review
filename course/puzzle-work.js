// Project 9, 8 Puzzle, in the editor: what the student reads beside the code, and the files they start with.
export const puzzle = {
  task: "puzzle", n: 9, title: "8 Puzzle",
  main: { file: "Solver.java", all: true, args: "solution", label: "what to print", choices: ["solution", "moves"], inputs: ["puzzle04.txt", "puzzle00.txt", "puzzle07.txt", "puzzle10.txt", "puzzle20.txt", "puzzle30.txt", "puzzle36.txt", "puzzle2x2-03.txt", "puzzle2x2-unsolvable1.txt", "puzzle3x3-unsolvable.txt", "puzzle4x4-20.txt"] },
  read: `Tiles sit in an n-by-n grid with one blank. A move slides a tile into the blank. Get every tile in order, blank last, in the **fewest moves**.

### Board

A board never changes.

| | what it promises |
|---|---|
| \`new Board(int[][] tiles)\` | \`tiles[row][col]\` is a tile, and 0 is the blank. n is from 2 to 127. |
| \`String toString()\` | n on the first line. Then n lines, one for each row, with 0 for the blank. Use \`String.format("%2d ", tile)\` for each tile. |
| \`int dimension()\` | n. |
| \`int hamming()\` | How many tiles are in the wrong place. |
| \`int manhattan()\` | For each tile, the rows and columns between it and its place. Then the sum. |
| \`boolean isGoal()\` | Is every tile in its place? |
| \`boolean equals(Object y)\` | The same size, with the same tiles in the same places. False for null, and for something that is not a \`Board\`. |
| \`Iterable<Board> neighbors()\` | Every board that is one move away: 2, 3, or 4 of them, in any order. |
| \`Board twin()\` | This board with two tiles exchanged. Any two will do, but not the blank. It gives the same twin each time. |

The blank is not a tile, so it does not count in either distance. No method takes more time than a few passes over the grid. A board may use as much memory as an n-by-n \`int\` array and 64 bytes more.

### Solver

| | what it promises |
|---|---|
| \`new Solver(Board initial)\` | Solves the board. An \`IllegalArgumentException\` if it is null. |
| \`boolean isSolvable()\` | Is there a solution? |
| \`int moves()\` | The fewest moves, or -1 if there is no solution. |
| \`Iterable<Board> solution()\` | The boards of a shortest solution, from the first to the goal, or null if there is none. |

- Use the A* algorithm, with \`MinPQ\` from \`algs4\` and the **Manhattan** distance.
- When the search is done, a \`Solver\` keeps the solution and little else.
- A puzzle gets 5 seconds.

You may use \`java.lang\`, the usual lists, queues, sets, and maps in \`java.util\`, and \`MinPQ\`, \`Stack\`, \`Queue\`, \`Bag\`, \`StdIn\`, and \`StdOut\` from \`algs4\`. \`java.util.PriorityQueue\` is not allowed.`,
  gates: [{
    test: "BoardTest", cls: "Board", opens: ["Board.java"],
    testing: `**First, tests for Board.** \`Board.java\` opens when they are good enough.

Your tests run on a correct \`Board\`, where all of them must pass. Then they run on 18 broken ones. Catch at least 12, with at least 8 tests.

1. Draw a 3-by-3 board with a few tiles out of place. Put the blank in the middle.
2. Work out \`hamming\` and \`manhattan\` by hand, tile by tile.
3. Draw all of its neighbors. Then do it again with the blank in a corner.
4. Write one test for each answer, and press **Check my tests**.

Try other sizes too: 2-by-2 and 4-by-4. The starter has a helper that makes a board from a list of numbers.

The neighbors come in any order, and the twin can exchange any two tiles. A test has to accept all of them.`,
    building: `**Your Board tests are accepted. Write Board.**

1. Copy the array in the constructor, row by row. \`tiles.clone()\` copies only the outer array.
2. Find a formula for the row and the column where a tile belongs. Check it on the 1, the last tile, and one in the middle.
3. Write \`equals\` in this order: the same object, null, another class, then the tiles.
4. A private method that returns a copy with two places exchanged helps with \`neighbors\` and with \`twin\`.`,
  }, {
    test: "SolverTest", cls: "Solver", opens: ["Solver.java"],
    testing: `**Tests for Solver.** There are 14 broken versions. Catch at least 10, with at least 8 tests.

You need boards whose answers you know:

- Start at the goal and slide tiles by hand. After 3 moves that do not go back, the answer is 3.
- Exchange two tiles of a board that can be solved. Now it cannot.
- A board that is already solved takes 0 moves.

For \`solution\`, check the first board, the last board, how many there are, and that each one is a neighbor of the one before. There can be more than one shortest solution, so do not test for one of them.`,
    building: `**Your Solver tests are accepted. Write Solver.**

1. Write a private class for a search node: the board, the moves so far, the node before it, and its priority. Work out the priority **once**, in the constructor.
2. Take the best node out of the \`MinPQ\`. If it is the goal, stop. If not, add its neighbors.
3. Leave out the board you just came from. The first node does not have one.
4. A board or its twin can be solved, never both. Search both at the same time, one step each.
5. Follow the nodes back from the goal to get the solution.
6. Look at the fields of \`Solver\`. A \`MinPQ\` kept in a field keeps every board in it.`,
  }],
  starters: {
    "BoardTest.java": `import static org.junit.Assert.*;

import org.junit.Test;

public class BoardTest {

    // Makes a board from its tiles, row by row: of(1, 2, 3, 0) is 2-by-2.
    private static Board of(int... v) {
        int n = (int) Math.sqrt(v.length);
        int[][] tiles = new int[n][n];
        for (int i = 0; i < v.length; i++) {
            tiles[i / n][i % n] = v[i];
        }
        return new Board(tiles);
    }

    @Test
    public void theGoalIsTheGoal() {
        Board b = of(1, 2, 3,
                     4, 5, 6,
                     7, 8, 0);
        assertTrue(b.isGoal());
    }

}
`,
    "Board.java": `public class Board {

    public Board(int[][] tiles) {

    }

    public String toString() {
        return "";
    }

    public int dimension() {
        return 0;
    }

    public int hamming() {
        return 0;
    }

    public int manhattan() {
        return 0;
    }

    public boolean isGoal() {
        return false;
    }

    public boolean equals(Object y) {
        return false;
    }

    public Iterable<Board> neighbors() {
        return null;
    }

    public Board twin() {
        return null;
    }
}
`,
    "SolverTest.java": `import static org.junit.Assert.*;

import org.junit.Test;

public class SolverTest {

    // Makes a board from its tiles, row by row: of(1, 2, 3, 0) is 2-by-2.
    private static Board of(int... v) {
        int n = (int) Math.sqrt(v.length);
        int[][] tiles = new int[n][n];
        for (int i = 0; i < v.length; i++) {
            tiles[i / n][i % n] = v[i];
        }
        return new Board(tiles);
    }

    @Test
    public void oneSlideFromTheGoal() {
        Solver s = new Solver(of(1, 2, 3,
                                 4, 5, 6,
                                 7, 0, 8));
        assertEquals(1, s.moves());
    }

}
`,
    "Solver.java": `import edu.princeton.cs.algs4.MinPQ;

public class Solver {

    // Finds a shortest solution with the A* algorithm.
    public Solver(Board initial) {

    }

    public boolean isSolvable() {
        return false;
    }

    public int moves() {
        return -1;
    }

    public Iterable<Board> solution() {
        return null;
    }
}
`,
  },
};
