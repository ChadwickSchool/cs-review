// Project 4: the test files a student starts with. Each kind of test has one that is done, at least two that are described, with a drawing,
// and one the student makes up, with a way to approach it.
export const searchTest = String.raw`import static org.junit.Assert.*;

import java.util.NoSuchElementException;
import org.junit.Test;

public class BinarySearchTreeTest {

    // Each part below starts with a test that is done. Then it draws the trees for the
    // tests you write. Work out each answer on the drawing before you write the test.
    // Each part ends with YOUR OWN TEST: you make it up, and you draw the tree.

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

    // YOUR TEST: a tree where every node has only a right child. Check the size.
    //     2
    //       \
    //        4
    //          \
    //           7

    // YOUR OWN TEST: insert values in an order that makes a shape no test here has.
    //   1. Draw the tree first. Then find an order of inserts that makes it.
    //   2. Insert one of the values a second time.
    //   3. Work out from your drawing what size should be, and check it.

    // ---------- isEmpty ----------

    @Test
    public void aNewTreeIsEmpty() {
        assertTrue(new BinarySearchTree<Integer>().isEmpty());
    }

    // YOUR TEST: one value.
    //     5

    // YOUR TEST: the same value, inserted twice.
    //     5

    // YOUR OWN TEST: check that isEmpty and size agree.
    //   1. isEmpty should be true exactly when size is 0.
    //   2. Start with a new tree, and check both. Then insert something, and check both again.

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

    // YOUR OWN TEST: follow a path that no test here follows.
    //   1. Draw a tree with at least three levels, or use big().
    //   2. Pick a value, and write down left or right at each node on the way to it.
    //   3. Then pick a value that is not there, and would go right under it. Test both.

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

    // YOUR OWN TEST: a tree where the smallest or the biggest value is not a leaf.
    //   1. Which child can the smallest node still have? Draw it.
    //   2. Find an order of inserts that makes your drawing.
    //   3. Check getMin and getMax on the same tree.

    // ---------- exceptions ----------

    @Test(expected = NullPointerException.class)
    public void insertNull() {
        of(6, 3, 8).insert(null);
    }

    // YOUR TEST: search for null.

    // YOUR TEST: getMin and getMax of an empty tree. Which exception is it? Each needs its own test.

    // YOUR OWN TEST: after an exception, the tree should be the way it was.
    //   1. Make a small tree. Pick a call that should throw an exception.
    //   2. This line checks the exception, and lets the test go on after it:
    //          assertThrows(NullPointerException.class, () -> t.insert(null));
    //   3. After it, check two things about the tree that should not have changed.
}
`;

export const treesTest = String.raw`import static org.junit.Assert.*;

import java.util.Iterator;
import java.util.NoSuchElementException;
import org.junit.Test;

public class TreesTest {

    // Each part below starts with a test that is done. Then it draws the trees for the
    // tests you write. Work out each answer on the drawing before you write the test.
    // Each part ends with YOUR OWN TEST: you make it up, and you draw the tree.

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

    // YOUR OWN TEST: a tree whose deepest node is somewhere in the middle.
    //   1. Draw a path from the root that turns at least twice. Add a few more nodes.
    //   2. Put a finger on the root, and count the steps to the deepest node.
    //   3. Write the tree with node, from the bottom up.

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

    // YOUR OWN TEST: a tree that needs a tolerance of its own.
    //   1. Draw any tree with at least six nodes.
    //   2. At every node, write the depth of both sides. A side that is not there has depth -1.
    //   3. The biggest difference is the tolerance it needs. Test that one, and one less.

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

    // YOUR OWN TEST: break a search tree by changing one value.
    //   1. Draw a search tree with at least three levels, and check that it is one.
    //   2. Change one value far down. Go up from it to the root, and compare it with each node.
    //   3. Test the tree before the change and after it.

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

    // YOUR OWN TEST: a tree with a mix of shapes.
    //   1. Draw one where some node has only a left child, and another has only a right child.
    //   2. Trace around the tree with a finger, starting down the left side of the root.
    //   3. Write down each value the first time you reach it.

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

    // YOUR OWN TEST: a search tree that you make up.
    //   1. Draw a search tree with at least six values.
    //   2. What does inorder do with a search tree? Use that to write the answer.
    //   3. Trace it on the drawing too. If the two answers differ, check the drawing.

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

    // YOUR OWN TEST: a tree where both sides of the root have at least three nodes.
    //   1. Cover the root and the right side, and write the order for the left side alone.
    //   2. Do the same for the right side.
    //   3. Put the two together. Where does the root go?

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

    // YOUR OWN TEST: an iterator that is finished stays finished.
    //   1. Pick a tree and one of the three orders. Call next until there are no more values.
    //   2. This line checks the exception, and lets the test go on after it:
    //          assertThrows(NoSuchElementException.class, () -> it.next());
    //   3. What should happen if you call next again? What should hasNext say?
}
`;

export const removerTest = String.raw`import static org.junit.Assert.*;

import java.util.ArrayList;
import java.util.List;
import org.junit.Test;

public class RemoverTest {

    // Each part below starts with a test that is done. Then it draws the trees for the
    // tests you write. Draw what the tree looks like afterward before you write the test.
    // Each part ends with YOUR OWN TEST: you make it up, and you draw the tree.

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

    // YOUR TEST: the biggest value, when it is a leaf: 9.
    //        6
    //      /   \
    //     3     8
    //             \
    //              9

    // YOUR OWN TEST: a leaf in a bigger tree.
    //   1. Draw a search tree with at least seven values. Mark all of its leaves.
    //   2. Pick one that is not at the far left or the far right, and cross it out.
    //   3. Read what is left from small to big. That is what assertHas needs.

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

    // YOUR TEST: a node whose only child has children of its own: 12.
    //        6
    //      /       \
    //     3              12
    //                 /
    //              9
    //            /   \
    //           7     10

    // YOUR OWN TEST: a tree where every node has one child.
    //   1. Draw a path of at least four nodes that turns at least once. Is it a search tree?
    //   2. Take out a node in the middle, and draw what moves up.
    //   3. Check that everything under it is still there.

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

    // YOUR OWN TEST: a node with two children, where both sides are big.
    //   1. Draw a search tree where the node has at least three values on each side.
    //   2. Which value takes its place? How far down is it, and does it have a child?
    //   3. Draw the tree afterward, and check every value that is left.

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

    // YOUR OWN TEST: take out the root again and again.
    //   1. Start with a tree of three or four values.
    //   2. remove returns the new root, so keep it:
    //          root = Remover.remove(root, root.data());
    //   3. Check what is left after each call. What is root at the end?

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

    // YOUR OWN TEST: two calls on the same tree.
    //   1. Draw a search tree, and pick a value that is not in it.
    //   2. Call remove with it. Check that nothing changed.
    //   3. Then call remove with a value that is there. Check again.
}
`;
