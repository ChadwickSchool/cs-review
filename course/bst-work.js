// Project 4, Binary Search Tree, in the editor: what the student reads beside the code, and the files they start with.
import { treesTest, searchTreeTest } from "./bst-tests.js";
const F = "```";
export const bst = {
  task: "bst", n: 4, title: "Binary Search Tree",
  main: { file: "SearchTree.java", args: "go", label: "what to run", choices: ["go"] },
  teach: `### A tree of nodes

A **binary tree** is a node with up to two children, and each child is a tree too. The node at the top is the **root**. A node with no children is a **leaf**.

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

### Search trees

In a **binary search tree**, every value on the left side of a node is less than or equal to its value, and every value on the right side is greater. So a search follows one path down, and inorder gives the values from small to big.`,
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
| \`<T extends Comparable<T>> boolean isBST(Node<T> root)\` | Is it a search tree? Equal values belong on the left. |
| \`<T> Iterator<T> preorder(Node<T> root)\` | Goes through the values in preorder. |
| \`<T> Iterator<T> inorder(Node<T> root)\` | The same, in inorder. |
| \`<T> Iterator<T> postorder(Node<T> root)\` | The same, in postorder. |

- \`depth\` and \`isBalanced\` call \`left\` and \`right\` at most 4 times for each node, together. \`isBST\` at most 6 times.
- An iterator is ready at once. Making it and getting the first value takes at most 4 calls for each **level** of a full tree.
- No method changes the tree.
- A root that is null is an \`IllegalArgumentException\`, and so is a tolerance under 0. \`next\` with no more values is a \`NoSuchElementException\`.

### SearchTree

\`public class SearchTree<T extends Comparable<T>> implements Iterable<T>\`

| | what it promises |
|---|---|
| \`SearchTree()\` | An empty tree. |
| \`void add(T x)\` | Adds the value as a new leaf. If it is there already, it is added again. Equal values go to the **left**. |
| \`boolean contains(T x)\` | Is it there? |
| \`boolean remove(T x)\` | Takes out **one** x and returns true. If it is not there, nothing changes, and it returns false. |
| \`int size()\`, \`boolean isEmpty()\` | How many values there are, each copy counted. |
| \`T min()\`, \`T max()\` | The smallest and the biggest value. |
| \`Node<T> root()\` | The root, or null for an empty tree. |
| \`Iterator<T> iterator()\` | Goes through the values from small to big. |

- One \`add\`, \`contains\`, or \`remove\` calls \`left\` and \`right\` at most 6 times for each level.
- A null value is an \`IllegalArgumentException\`. \`min\` and \`max\` of an empty tree are a \`NoSuchElementException\`.

You may use \`java.lang\`, \`StdIn\`, \`StdOut\`, \`Stack\`, and \`Queue\` from \`algs4\`, and \`Iterator\`, \`NoSuchElementException\`, and the usual lists, stacks, and queues from \`java.util\`. \`TreeSet\` and \`TreeMap\` are not allowed.`,
  gates: [{
    test: "TreesTest", cls: "Trees", opens: ["Trees.java"],
    testing: `**First, tests for Trees.** \`Trees.java\` opens when they are good enough.

Your tests run on a correct \`Trees\`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.

\`TreesTest.java\` has one finished test for each kind: depth, balance, search trees, the three orders, and exceptions. It also draws the trees for the tests that are yours. Each one starts with \`YOUR TEST\`.

1. Read the finished test and the method that builds its tree, \`three()\`. The code for a tree has the same shape as its drawing.
2. Pick a \`YOUR TEST\`. Work out the answer on the drawing **before** you write any code.
3. Write a test with \`node\` and \`@Test\` under the drawing, and give it a name that says what it checks.
4. Run your tests after every two or three. The list of broken versions shows which kinds are still missing.`,
    building: `**Your Trees tests are accepted. Write Trees.**

1. \`depth\` first. A private method that returns -1 for null saves you a lot of checks.
2. \`isBalanced\` in one visit: a private method that returns the depth, or a special number if something under it is out of balance.
3. \`isBST\`: carry a lower and an upper limit down the tree. Start with null for no limit.
4. \`preorder\` is described in How it works. Write a private static class for it, with a stack.
5. \`inorder\`: write a small method that pushes a node and all of its left children. Where do you need it?
6. \`postorder\` is the hard one. When a node comes off the stack, look at the node now on top. Is the one you took out its left child?` }, {
    test: "SearchTreeTest", cls: "SearchTree", opens: ["SearchTree.java"],
    testing: `**Now, tests for SearchTree.** \`SearchTree.java\` opens when they are good enough.

There are 14 broken versions. Catch at least 10, with at least 8 tests.

\`SearchTreeTest.java\` works the same way: one finished test for each kind, and a drawing for each test that is yours.

1. \`of(6, 3, 8)\` adds those values in that order. Which order gives the tree in the drawing? The root comes first, and each parent comes before its children.
2. For \`remove\`, draw the tree afterward. Then check the size, and check with the iterator that **all** of the others are still there.
3. Run your tests after every two or three, and look at which kinds are still missing.`,
    building: `**Your SearchTree tests are accepted. Write SearchTree.**

1. Two instance variables: the root and the size.
2. \`add\` and \`contains\` follow one path. Compare once for each node, and keep the result.
3. \`iterator\` is one line, with \`Trees.inorder\`. What about an empty tree?
4. \`remove\` has three cases. Draw them first. With two children, put the biggest value of the left side in its place, and take that node out in place of it. It has at most one child.
5. Check \`remove\` for the root in each of the three cases.

When both sets of tests pass, press **Submit**. **Run main** shows a tree in three orders, and how deep a tree gets when the values come in order.` }],
  starters: {
    "TreesTest.java": treesTest,
    "Trees.java": `import java.util.Iterator;\nimport java.util.NoSuchElementException;\n\npublic class Trees {\n\n    public static <T> int depth(Node<T> root) {\n        return 0;\n    }\n\n    public static <T> boolean isBalanced(Node<T> root, int tolerance) {\n        return false;\n    }\n\n    public static <T extends Comparable<T>> boolean isBST(Node<T> root) {\n        return false;\n    }\n\n    public static <T> Iterator<T> preorder(Node<T> root) {\n        return null;\n    }\n\n    public static <T> Iterator<T> inorder(Node<T> root) {\n        return null;\n    }\n\n    public static <T> Iterator<T> postorder(Node<T> root) {\n        return null;\n    }\n}\n`,
    "SearchTreeTest.java": searchTreeTest,
    "SearchTree.java": `import java.util.Iterator;\nimport java.util.NoSuchElementException;\n\npublic class SearchTree<T extends Comparable<T>> implements Iterable<T> {\n\n    public SearchTree() {\n\n    }\n\n    public void add(T x) {\n\n    }\n\n    public boolean contains(T x) {\n        return false;\n    }\n\n    public boolean remove(T x) {\n        return false;\n    }\n\n    public int size() {\n        return 0;\n    }\n\n    public boolean isEmpty() {\n        return true;\n    }\n\n    public T min() {\n        return null;\n    }\n\n    public T max() {\n        return null;\n    }\n\n    public Node<T> root() {\n        return null;\n    }\n\n    public Iterator<T> iterator() {\n        return null;\n    }\n}\n` },
};
