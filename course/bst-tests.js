// Project 4: the two test files a student starts with. Each kind of test has one that is done, and a drawing for each of the others.
export const treesTest = String.raw`import static org.junit.Assert.*;

import java.util.Iterator;
import java.util.NoSuchElementException;
import org.junit.Test;

public class TreesTest {

    // Each part below starts with a test that is done. Then it draws the trees for the
    // tests you write. Work out each answer on the drawing before you write the test.

    // Makes a node. In the code, as in a drawing, the left child comes first.
    private static Node<Integer> node(Node<Integer> left, int value, Node<Integer> right) {
        return new Node<>(value, left, right);
    }

    // Checks that an iterator gives exactly these values, in this order.
    private static void assertGives(Iterator<Integer> it, int... values) {
        for (int v : values) {
            assertTrue("It stopped before " + v, it.hasNext());
            assertEquals(v, (int) it.next());
        }
        assertFalse("It has too many values", it.hasNext());
    }

    private static Node<Integer> three() {
        //        5
        //      /   \
        //     2     8
        return node(node(null, 2, null), 5, node(null, 8, null));
    }

    private static Node<Integer> big() {
        //                 9
        //            /       \
        //        4              15
        //      /   \          /
        //     1     6        12
        //             \
        //              7
        return node(
            node(node(null, 1, null), 4, node(null, 6, node(null, 7, null))),
            9,
            node(node(null, 12, null), 15, null));
    }

    // ---------- depth ----------

    @Test
    public void depthOfThreeNodes() {
        //        5
        //      /   \
        //     2     8
        assertEquals(1, Trees.depth(three()));
    }

    // YOUR TEST: one node.
    //     5

    // YOUR TEST: deeper on the right.
    //        5
    //      /   \
    //     2     7
    //             \
    //              8
    //                \
    //                 9

    // YOUR TEST: big(). Work out the answer first.
    //                 9
    //            /       \
    //        4              15
    //      /   \          /
    //     1     6        12
    //             \
    //              7

    // ---------- isBalanced ----------

    @Test
    public void evenSides() {
        //        5
        //      /   \
        //     2     8
        assertTrue(Trees.isBalanced(three(), 0));
    }

    // YOUR TEST: a node with one child. Try tolerance 0, and then 1.
    //        5
    //      /
    //     2

    // YOUR TEST: a difference of 2. Which tolerance is just enough? Which one is not?
    //        5
    //      /   \
    //     2     7
    //             \
    //              8
    //                \
    //                 9

    // YOUR TEST: the two sides of the root match, and a node farther down is out of balance.
    //              5
    //            /   \
    //           3     7
    //         /         \
    //        2           8
    //      /               \
    //     1                 9

    // ---------- isBST ----------

    @Test
    public void smallSearchTree() {
        //        5
        //      /   \
        //     2     8
        assertTrue(Trees.isBST(three()));
    }

    // YOUR TEST: a child on the wrong side.
    //        5
    //      /   \
    //     8     2

    // YOUR TEST: every child is fine with its parent. Is every value fine with the root?
    //              6
    //           /    \
    //        4        9
    //      /   \
    //     1     7

    // YOUR TEST: the same question, on the other side.
    //        6
    //      /    \
    //     2        8
    //            /   \
    //           3     9

    // YOUR TEST: equal values. Which of these two is a search tree?
    //        5
    //      /
    //     5
    //
    //     5
    //       \
    //        5

    // ---------- preorder ----------

    @Test
    public void preorderOfThree() {
        //        5
        //      /   \
        //     2     8
        assertGives(Trees.preorder(three()), 5, 2, 8);
    }

    // YOUR TEST: big(). Work out the order first.
    //                 9
    //            /       \
    //        4              15
    //      /   \          /
    //     1     6        12
    //             \
    //              7

    // YOUR TEST: a tree where every node has only a right child.
    //     1
    //       \
    //        2
    //          \
    //           3

    // ---------- inorder ----------

    @Test
    public void inorderOfThree() {
        //        5
        //      /   \
        //     2     8
        assertGives(Trees.inorder(three()), 2, 5, 8);
    }

    // YOUR TEST: big(). Work out the answer first.
    //                 9
    //            /       \
    //        4              15
    //      /   \          /
    //     1     6        12
    //             \
    //              7

    // YOUR TEST: a tree that is not a search tree. The order comes from the shape, not the size.
    //           1
    //         /   \
    //        9     4
    //      /         \
    //     3           2

    // ---------- postorder ----------

    @Test
    public void postorderOfThree() {
        //        5
        //      /   \
        //     2     8
        assertGives(Trees.postorder(three()), 2, 8, 5);
    }

    // YOUR TEST: big(). Work out the answer first.
    //                 9
    //            /       \
    //        4              15
    //      /   \          /
    //     1     6        12
    //             \
    //              7

    // YOUR TEST: a tree where every node has only a left child. Then one with only right children.
    //           3
    //         /
    //        2
    //      /
    //     1
    //
    //     1
    //       \
    //        2
    //          \
    //           3

    // ---------- exceptions ----------

    @Test(expected = NoSuchElementException.class)
    public void preorderPastTheEnd() {
        //     5
        Iterator<Integer> it = Trees.preorder(node(null, 5, null));
        it.next();
        it.next();
    }

    // YOUR TEST: next past the end, for inorder and for postorder.
    //     5

    // YOUR TEST: a root that is null. There are six methods, and each needs its own test.

    // YOUR TEST: a tolerance under 0.
    //     5
}
`;

export const searchTreeTest = String.raw`import static org.junit.Assert.*;

import java.util.Iterator;
import java.util.NoSuchElementException;
import org.junit.Test;

public class SearchTreeTest {

    // Each part below starts with a test that is done. Then it draws the trees for the
    // tests you write. Draw what the tree looks like afterward before you write the test.

    // Makes a tree by adding these values in this order.
    private static SearchTree<Integer> of(int... values) {
        SearchTree<Integer> t = new SearchTree<>();
        for (int v : values) {
            t.add(v);
        }
        return t;
    }

    // Checks that an iterator gives exactly these values, in this order.
    private static void assertGives(Iterator<Integer> it, int... values) {
        for (int v : values) {
            assertTrue("It stopped before " + v, it.hasNext());
            assertEquals(v, (int) it.next());
        }
        assertFalse("It has too many values", it.hasNext());
    }

    private static SearchTree<Integer> big() {
        //                    50
        //              /        \
        //        30                70
        //      /   \             /   \
        //     20    40          60    80
        //              \                \
        //                 45             90
        //               /
        //              42
        return of(50, 30, 70, 20, 40, 60, 80, 45, 42, 90);
    }

    // ---------- add, size, and isEmpty ----------

    @Test
    public void addThree() {
        //        6
        //      /   \
        //     3     8
        SearchTree<Integer> t = of(6, 3, 8);
        assertEquals(3, t.size());
        assertFalse(t.isEmpty());
        assertEquals(6, (int) t.root().data());
        assertEquals(3, (int) t.root().left().data());
        assertEquals(8, (int) t.root().right().data());
    }

    // YOUR TEST: a new tree. What are its size and its root?

    // YOUR TEST: add 5 a second time. Where does it go? What is the size?
    //     5

    // ---------- contains ----------

    @Test
    public void containsTheRoot() {
        //        6
        //      /   \
        //     3     8
        assertTrue(of(6, 3, 8).contains(6));
    }

    // YOUR TEST: in big(), the value that is farthest down.
    //                    50
    //              /        \
    //        30                70
    //      /   \             /   \
    //     20    40          60    80
    //              \                \
    //                 45             90
    //               /
    //              42

    // YOUR TEST: values that are not in big(): one too small, one too big, and one in between.
    //                    50
    //              /        \
    //        30                70
    //      /   \             /   \
    //     20    40          60    80
    //              \                \
    //                 45             90
    //               /
    //              42

    // ---------- iterator ----------

    @Test
    public void smallToBig() {
        //        6
        //      /   \
        //     3     8
        assertGives(of(6, 3, 8).iterator(), 3, 6, 8);
    }

    // YOUR TEST: big(). Then an empty tree.
    //                    50
    //              /        \
    //        30                70
    //      /   \             /   \
    //     20    40          60    80
    //              \                \
    //                 45             90
    //               /
    //              42

    // ---------- remove ----------

    @Test
    public void removeALeaf() {
        // Before              After remove(4)
        //              6                6
        //           /    \            /   \
        //        3        8          3     8
        //      /   \               /
        //     1     4             1
        SearchTree<Integer> t = of(6, 3, 8, 1, 4);
        assertTrue(t.remove(4));
        assertEquals(4, t.size());
        assertGives(t.iterator(), 1, 3, 6, 8);
    }

    // YOUR TEST: a node with one child: 8.
    //        6
    //      /   \
    //     3     8
    //             \
    //              9

    // YOUR TEST: a node with two children: 6. Are all of the others still there?
    //                    9
    //                 /    \
    //              6        10
    //         /      \
    //     1           7
    //        \
    //           4
    //         /
    //        3

    // YOUR TEST: the root, when it has two children, one child, and none.
    //        6
    //      /   \
    //     3     8
    //
    //        6
    //      /
    //     3
    //
    //     6

    // YOUR TEST: one of two equal values. How many are left?
    //           7
    //         /
    //        5
    //      /
    //     5

    // YOUR TEST: a value that is not there. What does remove return? What is the size?
    //        6
    //      /   \
    //     3     8

    // ---------- min and max ----------

    @Test
    public void minOfFive() {
        //              6
        //           /    \
        //        3        8
        //      /   \
        //     1     4
        assertEquals(1, (int) of(6, 3, 8, 1, 4).min());
    }

    // YOUR TEST: max, where the biggest value is more than one step from the root.
    //        6
    //      /   \
    //     3     8
    //             \
    //              9

    // YOUR TEST: min and max of a tree where the root has no left child.
    //     2
    //       \
    //        4
    //          \
    //           7

    // ---------- exceptions ----------

    @Test(expected = NoSuchElementException.class)
    public void maxOfAnEmptyTree() {
        new SearchTree<Integer>().max();
    }

    // YOUR TEST: min of an empty tree.

    // YOUR TEST: null, for add, contains, and remove. Each needs its own test.
}
`;
