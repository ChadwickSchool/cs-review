// Project 4: the test files a student starts with. Each kind of test has one that is done, and a drawing for each of the others.
export const searchTest = String.raw`import static org.junit.Assert.*;

import java.util.NoSuchElementException;
import org.junit.Test;

public class BinarySearchTreeTest {

    // Each part below starts with a test that is done. Then it draws the trees for the
    // tests you write. Work out each answer on the drawing before you write the test.

    // Makes a tree by inserting these values in this order.
    private static BinarySearchTree<Integer> of(int... values) {
        BinarySearchTree<Integer> t = new BinarySearchTree<>();
        for (int v : values) {
            t.insert(v);
        }
        return t;
    }

    private static BinarySearchTree<Integer> big() {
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

    // ---------- insert and size ----------

    @Test
    public void insertThree() {
        //        6
        //      /   \
        //     3     8
        BinarySearchTree<Integer> t = new BinarySearchTree<>();
        assertTrue(t.insert(6));
        assertTrue(t.insert(3));
        assertTrue(t.insert(8));
        assertEquals(3, t.size());
    }

    // YOUR TEST: insert 3 again. What does insert return? What is the size?
    //        6
    //      /   \
    //     3     8

    // YOUR TEST: the size of big(). Count the nodes first.
    //                    50
    //              /        \
    //        30                70
    //      /   \             /   \
    //     20    40          60    80
    //              \                \
    //                 45             90
    //               /
    //              42

    // YOUR TEST: a tree where every node has only a right child. Draw it, and then check the size.
    //     2
    //       \
    //        4
    //          \
    //           7

    // ---------- isEmpty ----------

    @Test
    public void aNewTreeIsEmpty() {
        assertTrue(new BinarySearchTree<Integer>().isEmpty());
    }

    // YOUR TEST: one value.
    //     5

    // ---------- search ----------

    @Test
    public void searchForTheRoot() {
        //        6
        //      /   \
        //     3     8
        assertEquals(Integer.valueOf(6), of(6, 3, 8).search(6));
    }

    // YOUR TEST: in big(), the value that is farthest down, and one where the path turns.
    //                    50
    //              /        \
    //        30                70
    //      /   \             /   \
    //     20    40          60    80
    //              \                \
    //                 45             90
    //               /
    //              42

    // YOUR TEST: values that are not in the tree: one too small, one too big, and one in between.
    //        6
    //      /   \
    //     3     8

    // YOUR TEST: search gives back the element in the tree, not the one you call it with. Put
    // a String in a tree of Strings, and search with new String("oak"). Use assertSame.
    //     "oak"

    // ---------- getMin and getMax ----------

    @Test
    public void minOfThree() {
        //        6
        //      /   \
        //     3     8
        assertEquals(Integer.valueOf(3), of(6, 3, 8).getMin());
    }

    // YOUR TEST: getMin, where the smallest value is more than one step from the root.
    //              6
    //           /    \
    //        3        8
    //      /   \
    //     1     4

    // YOUR TEST: getMax, where the biggest value is more than one step from the root.
    //        6
    //      /   \
    //     3     8
    //             \
    //              9

    // YOUR TEST: getMin when the root has no left child, and getMax when it has no right child.
    //     2
    //       \
    //        4
    //
    //        2
    //      /
    //     1

    // ---------- exceptions ----------

    @Test(expected = NullPointerException.class)
    public void insertNull() {
        of(6, 3, 8).insert(null);
    }

    // YOUR TEST: search for null.

    // YOUR TEST: getMin and getMax of an empty tree. Which exception is it? Each needs its own test.
}
`;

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

    // YOUR TEST: equal values. Read what isBST promises first. What is the answer for each of these?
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

export const removerTest = String.raw`import static org.junit.Assert.*;

import java.util.ArrayList;
import java.util.List;
import org.junit.Test;

public class RemoverTest {

    // Each part below starts with a test that is done. Then it draws the trees for the
    // tests you write. Draw what the tree looks like afterward before you write the test.

    // Makes a node. In the code, as in a drawing, the left child comes first.
    private static Node<Integer> node(Node<Integer> left, int value, Node<Integer> right) {
        return new Node<>(value, left, right);
    }

    // Checks that a tree has exactly these values, and that they come in this order, inorder.
    private static void assertHas(Node<Integer> root, Integer... values) {
        List<Integer> found = new ArrayList<>();
        collect(root, found);
        assertEquals(List.of(values), found);
    }

    private static void collect(Node<Integer> t, List<Integer> found) {
        if (t != null) {
            collect(t.left(), found);
            found.add(t.data());
            collect(t.right(), found);
        }
    }

    // ---------- a leaf ----------

    @Test
    public void removeALeaf() {
        // Before
        //              6
        //           /    \
        //        3        8
        //      /   \
        //     1     4
        // After remove(root, 4)
        //           6
        //         /   \
        //        3     8
        //      /
        //     1
        Node<Integer> root = node(node(node(null, 1, null), 3, node(null, 4, null)), 6, node(null, 8, null));
        assertHas(Remover.remove(root, 4), 1, 3, 6, 8);
    }

    // YOUR TEST: a leaf on the left side of its parent: 1.
    //              6
    //           /    \
    //        3        8
    //      /   \
    //     1     4

    // ---------- one child ----------

    @Test
    public void removeANodeWithOnlyARightChild() {
        // Before
        //        6
        //      /   \
        //     3     8
        //             \
        //              9
        // After remove(root, 8)
        //        6
        //      /   \
        //     3     9
        Node<Integer> root = node(node(null, 3, null), 6, node(null, 8, node(null, 9, null)));
        assertHas(Remover.remove(root, 8), 3, 6, 9);
    }

    // YOUR TEST: a node with only a left child: 3.
    //           6
    //         /   \
    //        3     8
    //      /
    //     1

    // ---------- two children ----------

    @Test
    public void removeANodeWithTwoLeaves() {
        // Before
        //              6
        //           /    \
        //        3        8
        //      /   \
        //     1     4
        // After remove(root, 3)
        //           6
        //        /    \
        //     1        8
        //       \
        //        4
        Node<Integer> root = node(node(node(null, 1, null), 3, node(null, 4, null)), 6, node(null, 8, null));
        assertHas(Remover.remove(root, 3), 1, 4, 6, 8);
    }

    // YOUR TEST: 6. What happens to 3? Are all of the others still there, once each?
    //                    9
    //                 /    \
    //              6        10
    //         /      \
    //     1           7
    //        \
    //           4
    //         /
    //        3

    // YOUR TEST: 6. This time the left child has nothing on its right.
    //           6
    //         /   \
    //        3     8
    //      /
    //     1

    // ---------- the root ----------

    @Test
    public void removeTheRootWithTwoLeaves() {
        // Before
        //        6
        //      /   \
        //     3     8
        // After remove(root, 6)
        //     3
        //       \
        //        8
        Node<Integer> root = node(node(null, 3, null), 6, node(null, 8, null));
        assertHas(Remover.remove(root, 6), 3, 8);
    }

    // YOUR TEST: the root, when it has one child. Try a left child, and then a right child.
    //        6
    //      /
    //     3
    //
    //     6
    //       \
    //        8

    // YOUR TEST: the only node. What does remove return?
    //     6

    // ---------- a value that is not there, and exceptions ----------

    @Test
    public void removeAValueThatIsTooBig() {
        //        6
        //      /   \
        //     3     8
        Node<Integer> root = node(node(null, 3, null), 6, node(null, 8, null));
        assertHas(Remover.remove(root, 9), 3, 6, 8);
    }

    // YOUR TEST: a value between two others: 4.
    //        6
    //      /   \
    //     3     8

    // YOUR TEST: an empty tree. The root is null.

    // YOUR TEST: a value that is null. Look up which exception it is.
}
`;
