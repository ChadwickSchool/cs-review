// Project 8, Collinear Points, in the editor: what the student reads beside the code, and the files they start with.
const finder = (name, how) => `import java.util.Arrays;

public class ${name} {

    // ${how}
    public ${name}(Point[] points) {

    }

    public int numberOfSegments() {
        return 0;
    }

    public LineSegment[] segments() {
        return new LineSegment[0];
    }
}
`;
const finderTest = (name, more) => `import static org.junit.Assert.*;

import org.junit.Test;

public class ${name}Test {

    @Test
    public void noPointsMakeNoSegments() {
        ${name} c = new ${name}(new Point[0]);
        assertEquals(0, c.numberOfSegments());
    }

    // To see the ends of a segment, use toString(). It looks like this:
    //     (1, 1) -> (4, 4)
    // It can also be the other way around, and a test has to accept both.
${more}
}
`;
export const collinear = {
  task: "collinear", n: 8, title: "Collinear Points",
  main: { file: "FastCollinearPoints.java", all: true, args: "fast", label: "which one to run", choices: ["fast", "brute"], inputs: ["input6.txt", "input8.txt", "input9.txt", "input10.txt", "input20.txt", "input40.txt", "horizontal5.txt", "vertical5.txt", "input80.txt"] },
  read: `Given points in the plane, find every line segment that has **four or more** of them on it.

### Point

| | what it promises |
|---|---|
| \`new Point(int x, int y)\` | A point. It never changes. |
| \`void draw()\`, \`void drawTo(Point that)\`, \`String toString()\` | Given. Leave them as they are. |
| \`int compareTo(Point that)\` | Negative, zero, or positive. The lower y comes first. When y is the same, the lower x comes first. |
| \`double slopeTo(Point that)\` | The slope from this point to that one: the change in y over the change in x. |
| \`Comparator<Point> slopeOrder()\` | Compares two points by the slope that each one makes with this point. |

Three slopes need care. A horizontal line gives **+0.0**. A vertical line gives \`Double.POSITIVE_INFINITY\`. A point and itself give \`Double.NEGATIVE_INFINITY\`.

Every x and y is from 0 to 32,767. Do not write \`equals\` or \`hashCode\`.

### LineSegment

Given, and not yours to change. \`new LineSegment(Point p, Point q)\` makes one, and it has \`draw()\` and \`toString()\`.

### BruteCollinearPoints and FastCollinearPoints

They promise the same things and work in different ways.

| | what it promises |
|---|---|
| the constructor, with a \`Point[]\` | Finds every segment. |
| \`int numberOfSegments()\` | How many there are. |
| \`LineSegment[] segments()\` | All of them. |

- Each segment is there **once**, from one end to the other. A part of a longer segment does not count.
- The segments can be in any order. So can the two ends of each one.
- An \`IllegalArgumentException\` if the array is null, if a point in it is null, or if a point is there twice.
- The array that was given does not change. Changing it later, or changing the array from \`segments()\`, does not change the answer.
- \`BruteCollinearPoints\` never gets five points in a line. \`FastCollinearPoints\` can.
- Brute force may take time that grows as n⁴. The fast one takes time that grows as n² log n.

You may use \`java.lang\`, and \`Arrays\`, \`Comparator\`, \`ArrayList\`, \`LinkedList\`, \`List\`, \`Iterator\`, \`Collections\`, and \`Objects\` from \`java.util\`. Hashing is not allowed.`,
  gates: [{
    test: "PointTest", cls: "Point", opens: ["Point.java"],
    testing: `**First, tests for Point.** \`Point.java\` opens when they are good enough.

Your tests run on a correct \`Point\`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.

1. Draw a point near the middle of the page. Put others above, below, left, right, and at a slant.
2. Write each slope by hand, then one test for it.
3. Do the same for \`compareTo\` and \`slopeOrder\`.
4. Press **Check my tests**.

Only the **sign** of \`compareTo\` and \`compare\` is promised. Test that it is less than 0, not that it is -1.`,
    building: `**Your Point tests are accepted. Write Point.**

1. \`slopeTo\` first. Dividing two \`int\` values gives an \`int\`.
2. Then \`compareTo\`, then \`slopeOrder\`, which can use \`slopeTo\`.
3. Pass every test here before you go on. The other two classes depend on it.`,
  }, {
    test: "BruteCollinearPointsTest", cls: "BruteCollinearPoints", opens: ["BruteCollinearPoints.java"],
    testing: `**Tests for BruteCollinearPoints.** There are 14 broken versions. Catch at least 10, with at least 8 tests.

1. Draw four points in a line, and one that is not on it. List them in a mixed up order.
2. Count the segments. Then check the two ends.
3. Try vertical, horizontal, three in a line, and two segments at once.
4. Test each promise about null, repeated points, and arrays that change.

A helper method that makes a \`Point[]\` from numbers saves a lot of typing. Your tests run five times, and the correct version changes the order of its answers each time.`,
    building: `**Your BruteCollinearPoints tests are accepted. Write BruteCollinearPoints.**

1. Copy the array before you sort it. Then check for null and for repeated points.
2. Look at every group of four, once each. In sorted order, the first and the last are the ends.
3. If three points are not in a line, there is no need to look for a fourth.`,
  }, {
    test: "FastCollinearPointsTest", cls: "FastCollinearPoints", opens: ["FastCollinearPoints.java"],
    testing: `**Tests for FastCollinearPoints.** There are 16 broken versions. Catch at least 12, with at least 8 tests.

Most of your tests for the other class work here too. Copy inside the editor is allowed, so bring them over and change the name.

Then add what is new: **five or more points in a line**. How many segments should there be? What are the ends?`,
    building: `**Your FastCollinearPoints tests are accepted. Write FastCollinearPoints.**

1. Pick a point p. Sort the others by the slope they make with p. Points in a line with p are now next to each other.
2. Find each run of three or more equal slopes.
3. A segment with five points is found from each of the five. Find a rule that keeps it once, without searching the ones you already have. That search is too slow.
4. **Run main** prints the segments for a file.`,
  }],
  starters: {
    "PointTest.java": `import static org.junit.Assert.*;

import org.junit.Test;

public class PointTest {

    @Test
    public void slopeOfALineThatGoesUp() {
        Point p = new Point(1, 1);
        Point q = new Point(2, 4);
        assertEquals(3.0, p.slopeTo(q), 0.0);
    }

}
`,
    "Point.java": `import edu.princeton.cs.algs4.StdDraw;
import java.util.Comparator;

public class Point implements Comparable<Point> {

    private final int x;
    private final int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public void draw() {
        StdDraw.point(x, y);
    }

    public void drawTo(Point that) {
        StdDraw.line(this.x, this.y, that.x, that.y);
    }

    public String toString() {
        return "(" + x + ", " + y + ")";
    }

    public int compareTo(Point that) {
        return 0;
    }

    public double slopeTo(Point that) {
        return 0;
    }

    public Comparator<Point> slopeOrder() {
        return null;
    }
}
`,
    "BruteCollinearPointsTest.java": finderTest("BruteCollinearPoints", `
    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }
`),
    "BruteCollinearPoints.java": finder("BruteCollinearPoints", "Looks at every group of four points."),
    "FastCollinearPointsTest.java": finderTest("FastCollinearPoints", ""),
    "FastCollinearPoints.java": finder("FastCollinearPoints", "Sorts the points by slope, once from each point."),
  },
};
