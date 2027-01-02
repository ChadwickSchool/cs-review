// Project 4, Binary Search Tree, in the editor: what the student reads beside the code, and the files they start with. It has two parts.
// Part 1 is the class from the fall, with the names and rules of that assignment. Part 2 is new.
import { searchTest, treesTest, removerTest } from "./bst-tests.js";
const F = "```";
export const bst1 = {
  task: "bst1", n: 4, part: 1, title: "Binary Search Tree, Part 1",
  main: { file: "BinarySearchTree.java", args: "go", label: "what to run", choices: ["go"] },
  teach: `### You have most of this already

This is the \`BinarySearchTree\` from your Collections project, with the same methods and the same rules. Type your class into the editor here. The tests are new, and they come first.

### The rule of a search tree

${F}
        8
      /   \\
     3     10
    / \\      \\
   1   6      14
${F}

Everything on the left side of a node is smaller than it, and everything on the right side is bigger. So \`insert\` and \`search\` follow one path down. At each node, one compare says which way to go.

[[ask Where does 7 go in this tree? || Left at 8, right at 3, right at 6. It is the right child of 6.]]

### Recursion on a path

\`insert\`, \`search\`, \`getMin\`, and \`getMax\` each have a public method with no node in it. It calls a private method that takes a node. The private one looks at its node, and then it is done or it calls itself for **one** child.

[[ask What are the two base cases of search? || There is no node, so the element is not in the tree. Or the node has an equal element, so this is the one.]]

[[ask How do you know that you are at the smallest element? || There is no left child.]]`,
  read: `### BinarySearchTree

\`public class BinarySearchTree<E extends Comparable<E>>\`

| | what it promises |
|---|---|
| \`BinarySearchTree()\` | An empty tree. |
| \`boolean insert(E element)\` | Puts the element in as a new leaf, and returns true. If an equal one is there already, nothing changes, and it returns false. |
| \`E search(E element)\` | Returns the element **in the tree** that is equal to this one, or null if there is none. |
| \`E getMin()\`, \`E getMax()\` | The smallest and the biggest element. |
| \`boolean isEmpty()\`, \`int size()\` | Is the tree empty? How many elements does it have? |

- Write \`Node<E>\` as a private class inside \`BinarySearchTree\`.
- Use recursion, with no loops. The hidden tests check this for \`insert\` and \`search\`.
- \`insert(null)\` and \`search(null)\` are a \`NullPointerException\`. \`getMin\` and \`getMax\` of an empty tree are a \`NoSuchElementException\`.
- One \`insert\` takes at most 4 compares for each level of the tree, and one \`search\` at most 3. \`getMin\` and \`getMax\` need none.

You may use \`java.lang\`, \`StdIn\` and \`StdOut\` from \`algs4\`, and \`NoSuchElementException\`. The collections of \`java.util\` are not allowed.`,
  gates: [{
    test: "BinarySearchTreeTest", cls: "BinarySearchTree", opens: ["BinarySearchTree.java"],
    testing: `**First, the tests.** \`BinarySearchTree.java\` opens when they are good enough.

Your tests run on a correct \`BinarySearchTree\`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.

\`BinarySearchTreeTest.java\` has one finished test for each kind: insert and size, isEmpty, search, getMin and getMax, and exceptions. It also draws the trees for the tests that start with \`YOUR TEST\`. Each kind ends with \`YOUR OWN TEST\`, which you make up.

1. Read the finished test. \`of(6, 3, 8)\` inserts those values in that order. Which order gives the tree in the drawing? Each parent comes before its children.
2. Pick a \`YOUR TEST\`. Work out the answer on the drawing **before** you write any code.
3. Write a test with \`@Test\` under the drawing, and give it a name that says what it checks.
4. For \`YOUR OWN TEST\`, draw your tree in the comment first. The steps there show a way to start.
5. Run your tests after every two or three. The list of broken versions shows which kinds are still missing.`,
    building: `**Your tests are accepted. Type in your BinarySearchTree.**

1. Start with \`Node\`, the instance variables, \`isEmpty\`, and \`size\`.
2. Add one method at a time, and run your tests after each one.
3. If a test fails, draw its tree and follow your code on the drawing.
4. Check the null cases and the empty tree last.

When your tests pass, press **Submit**. **Run main** shows how long a search gets when the values are inserted in order.` }],
  starters: {
    "BinarySearchTreeTest.java": searchTest,
    "BinarySearchTree.java": `import java.util.NoSuchElementException;\n\npublic class BinarySearchTree<E extends Comparable<E>> {\n\n    private static class Node<E> {\n\n    }\n\n    public BinarySearchTree() {\n\n    }\n\n    public boolean insert(E element) {\n        return false;\n    }\n\n    public E search(E element) {\n        return null;\n    }\n\n    public E getMin() {\n        return null;\n    }\n\n    public E getMax() {\n        return null;\n    }\n\n    public boolean isEmpty() {\n        return true;\n    }\n\n    public int size() {\n        return 0;\n    }\n}\n` },
};
export const bst2 = {
  task: "bst2", n: 4, part: 2, title: "Binary Search Tree, Part 2",
  main: { file: "Remover.java", args: "go", label: "what to run", choices: ["go"] },
  teach: `### Depth

In Part 1 the nodes were hidden inside your class. Here you work on the nodes themselves, and the trees can have any shape.

The **depth** of a tree is how many steps it is from the root to the farthest node. A tree with only a root has depth 0.

### Recursion fits trees

Most questions about a tree have the same answer: ask both children, and then put the two answers together. A child that is not there is the base case.

### Three orders

${F}
        8
      /   \\
     3     10
    / \\      \\
   1   6      14
${F}

| Order | When the node comes | This tree |
|---|---|---|
| Preorder | Before its children | 8 3 1 6 10 14 |
| Inorder | Between them | 1 3 6 8 10 14 |
| Postorder | After them | 1 6 3 14 10 8 |

### An iterator cannot use recursion

A recursive method visits all of the nodes in one go. An iterator has to stop after each one, and go on when \`next\` is called again. So it keeps its own **stack** of the nodes that it still has to do something with.

Preorder is the easy one. The stack starts with the root. Each call of \`next\` pops a node, pushes its right child, then its left child, and returns the value.

[[ask Why is the right child pushed first? || A stack gives back the newest item. The left child has to come out first, so it goes in last.]]

[[ask What goes on the stack at the start for inorder? || The root, then its left child, then the left child of that, down to the end. The smallest value is on top.]]

### Taking a node out

To take a node out of a search tree, count its children.

| Children | What to do |
|---|---|
| None | The place is empty now. |
| One | The child moves up into the place. |
| Two | Find the biggest value on its left side. Put that value here, and take out the node it came from. |

[[ask Why is the biggest value on the left side safe to put there? || It is bigger than everything else on the left, and smaller than everything on the right.]]

[[ask How many children can the node it came from have? || At most one, on the left. If it had a right child, that one would be bigger.]]`,
  read: `### Node

Given, and not yours to change.

| | what it does |
|---|---|
| \`new Node<T>(value)\`, \`new Node<T>(value, left, right)\` | A node. A child can be \`null\`. |
| \`T data()\`, \`Node<T> left()\`, \`Node<T> right()\` | The value and the two children. A child that is not there is \`null\`. |
| \`setData\`, \`setLeft\`, \`setRight\` | Change one of them. |
| \`Node.reset()\`, \`Node.looks()\` | Start counting, and how many times \`left\` and \`right\` were called. |

### Trees

Six static methods that work on any binary tree.

| | what it promises |
|---|---|
| \`<T> int depth(Node<T> root)\` | The depth. 0 for one node. |
| \`<T> boolean isBalanced(Node<T> root, int tolerance)\` | At **every** node, do the depths of the two sides differ by at most \`tolerance\`? A side that is not there has depth -1. |
| \`<T extends Comparable<T>> boolean isBST(Node<T> root)\` | Is it a search tree? Everything on the left is smaller and everything on the right is bigger, so a tree with two equal values is not one. |
| \`<T> Iterator<T> preorder(Node<T> root)\` | Goes through the values in preorder. |
| \`<T> Iterator<T> inorder(Node<T> root)\` | The same, in inorder. |
| \`<T> Iterator<T> postorder(Node<T> root)\` | The same, in postorder. |

- \`depth\` and \`isBalanced\` call \`left\` and \`right\` at most 4 times for each node, together. \`isBST\` at most 6 times.
- An iterator is ready at once. Making it and getting the first value takes at most 4 calls for each **level** of a full tree.
- No method changes the tree.
- A root that is null is an \`IllegalArgumentException\`, and so is a tolerance under 0. \`next\` with no more values is a \`NoSuchElementException\`.

### Remover

| | what it promises |
|---|---|
| \`static <T extends Comparable<T>> Node<T> remove(Node<T> root, T x)\` | Takes x out of the search tree, and returns the root of what is left. That is null when x was the only value. If x is not there, nothing changes. |

- The tree you get is a search tree with no duplicates, and the tree you return has to be one too.
- It can change the nodes it is given. It does not have to make new ones.
- One \`remove\` calls \`left\` and \`right\` at most 8 times for each level.
- \`remove(null, x)\` is null, because the tree is empty. An x that is null is an \`IllegalArgumentException\`.

You may use \`java.lang\`, \`StdIn\`, \`StdOut\`, \`Stack\`, and \`Queue\` from \`algs4\`, and \`Iterator\`, \`NoSuchElementException\`, and the usual lists, stacks, and queues from \`java.util\`. \`TreeSet\` and \`TreeMap\` are not allowed.`,
  gates: [{
    test: "TreesTest", cls: "Trees", opens: ["Trees.java"],
    testing: `**First, tests for Trees.** \`Trees.java\` opens when they are good enough.

Your tests run on a correct \`Trees\`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.

\`TreesTest.java\` has one finished test for each kind: depth, balance, search trees, the three orders, and exceptions. It also draws the trees for the tests that start with \`YOUR TEST\`. Each kind ends with \`YOUR OWN TEST\`, which you make up.

1. Read the finished test and the method that builds its tree, \`three()\`. The code for a tree has the same shape as its drawing.
2. Pick a \`YOUR TEST\`. Work out the answer on the drawing **before** you write any code.
3. Write a test with \`node\` and \`@Test\` under the drawing, and give it a name that says what it checks.
4. For \`YOUR OWN TEST\`, draw your tree in the comment first. The steps there show a way to start.
5. Run your tests after every two or three. The list of broken versions shows which kinds are still missing.`,
    building: `**Your Trees tests are accepted. Write Trees.**

1. \`depth\` first. A private method that returns -1 for null saves you a lot of checks.
2. \`isBalanced\` in one visit: a private method that returns the depth, or a special number if something under it is out of balance.
3. \`isBST\`: carry a lower and an upper limit down the tree. Start with null for no limit.
4. \`preorder\` is described in How it works. Write a private static class for it, with a stack.
5. \`inorder\`: write a small method that pushes a node and all of its left children. Where do you need it?
6. \`postorder\` is the hard one. When a node comes off the stack, look at the node now on top. Is the one you took out its left child?` }, {
    test: "RemoverTest", cls: "Remover", opens: ["Remover.java"],
    testing: `**Now, tests for Remover.** \`Remover.java\` opens when they are good enough.

There are 10 broken versions. Catch at least 7, with at least 7 tests.

\`RemoverTest.java\` works the same way: one finished test for each kind, drawings for the tests that are yours, and a \`YOUR OWN TEST\` at the end of each kind.

1. Draw the tree afterward. The finished tests show both drawings.
2. Use \`assertHas\` with **all** of the values that should be left, from small to big.
3. \`remove\` returns the root. Check what it returns, because the root can change.
4. For \`YOUR OWN TEST\`, draw your tree in the comment first. The steps there show a way to start.
5. Run your tests after every two or three, and look at which kinds are still missing.`,
    building: `**Your Remover tests are accepted. Write Remover.**

1. Go down to the node first. \`root.setLeft(remove(root.left(), x))\` takes x out of the left side and puts back what is left of it.
2. When you are at the node, do the cases with no children and with one child. What does each one return?
3. For two children, find the biggest value on the left side. Which method takes it out of there?
4. Compare once for each node, and keep the result.

When both sets of tests pass, press **Submit**. **Run main** shows a tree in three orders, and then takes its root out.` }],
  starters: {
    "TreesTest.java": treesTest,
    "Trees.java": `import java.util.Iterator;\nimport java.util.NoSuchElementException;\n\npublic class Trees {\n\n    public static <T> int depth(Node<T> root) {\n        return 0;\n    }\n\n    public static <T> boolean isBalanced(Node<T> root, int tolerance) {\n        return false;\n    }\n\n    public static <T extends Comparable<T>> boolean isBST(Node<T> root) {\n        return false;\n    }\n\n    public static <T> Iterator<T> preorder(Node<T> root) {\n        return null;\n    }\n\n    public static <T> Iterator<T> inorder(Node<T> root) {\n        return null;\n    }\n\n    public static <T> Iterator<T> postorder(Node<T> root) {\n        return null;\n    }\n}\n`,
    "RemoverTest.java": removerTest,
    "Remover.java": `public class Remover {\n\n    public static <T extends Comparable<T>> Node<T> remove(Node<T> root, T x) {\n        return root;\n    }\n}\n` },
};
