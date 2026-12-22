// Project 10, Kd Trees, in the editor: what the student reads beside the code, and the files they start with.
const shape = (name, how, more = "") => `import edu.princeton.cs.algs4.Point2D;
import edu.princeton.cs.algs4.RectHV;
${more}
// ${how}
public class ${name} {

    public ${name}() {

    }

    public boolean isEmpty() {
        return true;
    }

    public int size() {
        return 0;
    }

    public void insert(Point2D p) {

    }

    public boolean contains(Point2D p) {
        return false;
    }

    public void draw() {

    }

    public Iterable<Point2D> range(RectHV rect) {
        return null;
    }

    public Point2D nearest(Point2D p) {
        return null;
    }
}
`;
const shapeTest = (name, more) => `import static org.junit.Assert.*;

import edu.princeton.cs.algs4.Point2D;
import edu.princeton.cs.algs4.RectHV;
import java.util.HashSet;
import java.util.Set;
import org.junit.Test;

public class ${name}Test {

    @Test
    public void onePoint() {
        ${name} s = new ${name}();
        s.insert(new Point2D(0.5, 0.5));
        assertEquals(1, s.size());
        assertTrue(s.contains(new Point2D(0.5, 0.5)));
    }
${more}
}
`;
export const kdtree = {
  task: "kdtree", n: 10, title: "KD Trees",
  main: { file: "KdTree.java", all: true, args: "0.81 0.30", label: "x and y", inputs: ["circle10.txt", "circle4.txt", "circle100.txt", "horizontal8.txt", "vertical7.txt", "input10K.txt"] },
  read: `Keep a set of points in the unit square, and answer two questions about it. Which points are in this rectangle? Which point is nearest to this one?

### PointSET and KdTree

Both classes promise the same things. They work in different ways.

| | what it promises |
|---|---|
| \`new PointSET()\`, \`new KdTree()\` | A set with no points. |
| \`boolean isEmpty()\`, \`int size()\` | Is it empty? How many points are in it? |
| \`void insert(Point2D p)\` | Adds the point. Nothing happens if it is there already. |
| \`boolean contains(Point2D p)\` | Is the point in the set? |
| \`void draw()\` | Draws every point. The hidden tests do not check this one. |
| \`Iterable<Point2D> range(RectHV rect)\` | Every point in the rectangle or on its edge, in any order. If there are none, a list with nothing in it. |
| \`Point2D nearest(Point2D p)\` | A point in the set that is as near as any other. Null if the set has no points. |

- An \`IllegalArgumentException\` when an argument is null.
- Every x and y is from 0 to 1.

### PointSET: the slow one

It keeps the points in a \`TreeSet\` from \`java.util\`, or in a \`SET\` from \`algs4\`. \`insert\` and \`contains\` take logarithmic time. \`range\` and \`nearest\` look at every point.

### KdTree: the fast one

A binary search tree that you write. The root compares **x**. Its children compare **y**. Their children compare x again, and so on.

- A smaller coordinate goes left (or down). The same or a larger one goes right (or up).
- Each node stands for a rectangle. The root has the whole unit square, and its point splits that in two for its children.
- \`range\` skips a node when the query rectangle does not touch the node's rectangle.
- \`nearest\` goes first to the side of the splitting line where the query is. It skips a node when the node's rectangle is farther away than the best point so far.

With n points it uses at most 312n + 192 bytes, with the points and rectangles in it.

### The tools

\`Point2D\` and \`RectHV\` come from \`algs4\`.

| | |
|---|---|
| \`p.x()\`, \`p.y()\`, \`p.equals(q)\` | |
| \`p.distanceSquaredTo(q)\` | Compare squared distances. There is no need for a square root. |
| \`new RectHV(xmin, ymin, xmax, ymax)\` | Mind the order. |
| \`r.contains(p)\`, \`r.intersects(s)\` | Edges and corners count. |
| \`r.distanceSquaredTo(p)\` | 0 when the point is inside. |

You may also use the usual lists, stacks, and queues.`,
  gates: [{
    test: "PointSETTest", cls: "PointSET", opens: ["PointSET.java"],
    testing: `**First, tests for PointSET.** \`PointSET.java\` opens when they are good enough.

Your tests run on a correct \`PointSET\`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.

1. Draw the unit square with five points in it.
2. Draw a rectangle. Which points are inside? Try one that has a point exactly on its edge, and one with no points.
3. Pick a query point, and measure to find the nearest.
4. Then think about a set with no points, a point added twice, and null.

The points of \`range\` come in any order. Put them in a \`HashSet\` before you compare. When two points are equally near, \`nearest\` can return either one.`,
    building: `**Your PointSET tests are accepted. Write PointSET.**

1. A \`TreeSet\` does most of the work. \`Point2D\` already knows how to compare itself.
2. \`range\` and \`nearest\` are one loop each.
3. Keep this class. It gives you right answers to compare \`KdTree\` with.`,
  }, {
    test: "KdTreeTest", cls: "KdTree", opens: ["KdTree.java"],
    testing: `**Tests for KdTree.** There are 18 broken versions. Catch at least 12, with at least 8 tests.

Your tests for the other class work here too. Copy inside the editor is allowed, so bring them over and change the name. Then add what is new:

- Draw the tree for five points, with the line through each one.
- Put a point exactly on a splitting line: the same x as the root, or the same y as a child.
- Find a query whose nearest point is on the **other** side of a splitting line.
- Put the same random points in a \`PointSET\` and a \`KdTree\`. Ask both the same questions, and check that they agree. A correct \`PointSET\` is there for your tests.`,
    building: `**Your KdTree tests are accepted. Write KdTree.**

1. Make a private static class for a node: the point, its rectangle, and two children.
2. Write \`insert\` and \`contains\`. A method that also takes the level, or a \`boolean\` that switches, keeps track of x and y.
3. Work out each new rectangle from the parent's. Check three levels by hand.
4. Write \`range\`. Then write \`nearest\`, and carry the best point so far with you.
5. The order matters in \`nearest\`. Going to the closer side first makes it possible to skip most of the other.
6. **Run main** asks both classes about the same point.`,
  }],
  starters: {
    "PointSETTest.java": shapeTest("PointSET", `
    // The points of range, in a set, so that the order does not matter:
    private static Set<Point2D> pointsIn(PointSET s, double xmin, double ymin, double xmax, double ymax) {
        Set<Point2D> found = new HashSet<>();
        for (Point2D p : s.range(new RectHV(xmin, ymin, xmax, ymax))) {
            found.add(p);
        }
        return found;
    }

    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }
`),
    "PointSET.java": shape("PointSET", "Looks at every point.", "import java.util.TreeSet;\n"),
    "KdTreeTest.java": shapeTest("KdTree", ""),
    "KdTree.java": shape("KdTree", "A search tree that takes turns between x and y."),
  },
};
