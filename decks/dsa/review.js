// Post AP I: Data Structures and Algorithms, review bank. Follows the order of the course: sorting and efficiency, stacks and
// queues, generics and exceptions, linked lists, interfaces and Comparable, trees, heaps, hash tables, graphs.
import { maker } from "../item.js";
const by = (skill) => { const m = maker(() => skill); return { mc: (id, d, o) => m.mc(id, undefined, d, o), out: (id, d, o) => m.out(id, undefined, d, o) }; };
const eff = by("eff"), sq = by("stackq"), gen = by("generic"), ll = by("linked"), cmp = by("compare"), bst = by("trees"), heap = by("heaps"), hash = by("hash"), gr = by("graphs");
const NOTE = "One point for each row. Award a row for what the code does; ignore small typing slips that do not change the logic.";

const NODE = `class Node
{
    int value;
    Node next;

    Node(int v, Node n)
    {
        value = v;
        next = n;
    }
}`;
const SHOW = `public static void show(Node n)
{
    while (n != null)
    {
        System.out.print(n.value + " ");
        n = n.next;
    }
    System.out.println();
}`;
const TNODE = `class TreeNode
{
    int value;
    TreeNode left;
    TreeNode right;

    TreeNode(int v)
    {
        value = v;
    }
}`;
const INSERT = `public static TreeNode insert(TreeNode t, int v)
{
    if (t == null)
    {
        return new TreeNode(v);
    }
    if (v < t.value)
    {
        t.left = insert(t.left, v);
    }
    else if (v > t.value)
    {
        t.right = insert(t.right, v);
    }
    return t;
}`;
const REMOVE = `public static Node removeAll(Node head, int v)
{
    while (head != null && head.value == v)
    {
        head = head.next;
    }
    Node cur = head;
    while (cur != null && cur.next != null)
    {
        if (cur.next.value == v)
        {
            cur.next = cur.next.next;
        }
        else
        {
            cur = cur.next;
        }
    }
    return head;
}`;
const HEIGHT = `public static int height(TreeNode t)
{
    if (t == null)
    {
        return -1;
    }
    return 1 + Math.max(height(t.left), height(t.right));
}

public static boolean isBalanced(TreeNode t)
{
    if (t == null)
    {
        return true;
    }
    int gap = Math.abs(height(t.left) - height(t.right));
    return gap <= 1 && isBalanced(t.left) && isBalanced(t.right);
}`;
const BRACKETS = `public static boolean matches(String s)
{
    Stack<String> open = new Stack<String>();
    for (int i = 0; i < s.length(); i++)
    {
        String c = s.substring(i, i + 1);
        if (c.equals("(") || c.equals("["))
        {
            open.push(c);
        }
        else if (c.equals(")") || c.equals("]"))
        {
            if (open.isEmpty())
            {
                return false;
            }
            String top = open.pop();
            if (c.equals(")") && !top.equals("(") || c.equals("]") && !top.equals("["))
            {
                return false;
            }
        }
    }
    return open.isEmpty();
}`;

export default [
  // ---------- sorting and efficiency ----------
  eff.mc("ds-01", "easy", {
    stem: "The code segment is run with an `int` variable `n` that is large and positive.",
    code: `int count = 0;
for (int i = 0; i < n; i++)
{
    for (int j = 0; j < 10; j++)
    {
        count++;
    }
}`,
    q: "What is the running time in terms of `n`?",
    c: ["O(n)", "O(n²)", "O(1)", "O(log n)"], mono: true,
    w: ["The inner loop always runs 10 times, so the total is 10n. Constant factors are dropped.",
      "Nested loops give O(n²) only when both loops depend on `n`.",
      "The outer loop runs `n` times, so the work grows with `n`.",
      "Nothing is being halved."],
    v: { cases: [{ run: "int n = 300; int count = 0;\nfor (int i = 0; i < n; i++) { for (int j = 0; j < 10; j++) { count++; } }\nSystem.out.println(count);", out: "3000" }] } }),
  eff.mc("ds-02", "moderate", {
    code: `int steps = 0;
for (int i = 64; i > 0; i = i / 2)
{
    steps++;
}
System.out.println(steps);`,
    c: ["7", "6", "32", "64"], mono: true,
    w: ["`i` takes the values 64, 32, 16, 8, 4, 2, 1. That is 7 passes. Halving gives O(log n).",
      "The pass with `i` equal to 1 counts too, because 1 is above 0.",
      "This is the count if `i` went down by 2 each time.",
      "This is the count if `i` went down by 1 each time."],
    v: "7" }),
  eff.mc("ds-03", "moderate", {
    stem: "An array of 2,000 random values is sorted in about 8 milliseconds by selection sort.",
    q: "About how long should selection sort take on 6,000 random values on the same computer?",
    c: ["72 milliseconds", "24 milliseconds", "16 milliseconds", "512 milliseconds"], mono: true,
    w: ["Selection sort is O(n²). With 3 times the values, it does about 9 times the work.",
      "This is 3 times as long, which would fit an O(n) algorithm.",
      "This is only double. The size tripled.",
      "This is 8 cubed. The growth depends on the size, not on the time."] }),
  eff.mc("ds-04", "moderate", {
    q: "Which sorting algorithm is O(n log n) in its worst case?",
    c: ["Merge sort", "Quicksort", "Insertion sort", "Selection sort"],
    w: ["Merge sort always splits in half, about log n times, and each level of merging does n work.",
      "Quicksort is O(n log n) on average. When every pivot is the smallest or largest value, it is O(n²).",
      "Insertion sort is O(n) on sorted data, but O(n²) on data in reverse order.",
      "Selection sort is O(n²) on every input."] }),

  // ---------- stacks and queues ----------
  sq.out("ds-05", "easy", {
    code: `Stack<Integer> s = new Stack<Integer>();
s.push(4);
s.push(7);
s.push(1);
System.out.print(s.pop() + " ");
s.push(9);
System.out.print(s.pop() + " ");
System.out.print(s.pop() + " ");
System.out.println(s.size());`,
    a: "1 9 7 1",
    w: "A stack gives back the newest element first. 1 comes off, 9 goes on and comes off, then 7. Only 4 is left." }),
  sq.out("ds-06", "moderate", {
    code: `Queue<String> q = new LinkedList<String>();
q.add("a");
q.add("b");
q.add("c");
for (int i = 0; i < 4; i++)
{
    q.add(q.remove());
}
System.out.println(q);`,
    a: "[b, c, a]",
    w: "Each pass moves the front element to the back. Three passes bring the queue back to where it started, and the fourth moves a to the back." }),
  sq.mc("ds-07", "easy", {
    q: "Which task fits a queue better than a stack?",
    c: ["Printing documents in the order they were sent", "Undoing the most recent change in an editor", "Checking that brackets in an expression match", "Returning from a chain of method calls"],
    w: ["First sent, first printed is first in, first out.",
      "The newest change is undone first, which is last in, first out.",
      "Each closing bracket must match the most recent open one, so a stack fits.",
      "The most recent call returns first. Java itself uses a stack for this."] }),
  sq.mc("ds-08", "difficult", {
    stem: "A queue is stored in an array of length 5 used as a circle. `front` is the index of the first element and `size` is the number of elements.",
    q: "With `front` equal to 3 and `size` equal to 4, at which index does the next element go?",
    c: ["2", "7", "4", "0"], mono: true,
    w: ["The next place is `(front + size) % 5`, which is 7 % 5. The elements are at 3, 4, 0, and 1.",
      "3 + 4 is 7, which is past the end. The remainder brings it back into the array.",
      "Index 4 already holds the second element.",
      "Index 0 already holds the third element."],
    v: { cases: [{ run: "System.out.println((3 + 4) % 5);", out: "2" }] } }),

  // ---------- generics and exceptions ----------
  gen.mc("ds-09", "easy", {
    stem: "The class `Box<T>` has the constructor `Box(T item)` and the method `T get()`.",
    classes: `class Box<T>
{
    private T item;

    public Box(T item)
    {
        this.item = item;
    }

    public T get()
    {
        return item;
    }
}`,
    q: "Which statement does NOT compile?",
    c: ["`String s = new Box<Integer>(5).get();`", "`int n = new Box<Integer>(5).get();`", "`Box<String> b = new Box<String>(\"5\");`", "`Object o = new Box<String>(\"5\").get();`"],
    w: ["For a `Box<Integer>`, `get` returns an `Integer`, which cannot be stored in a `String`. The compiler catches it.",
      "The `Integer` is unwrapped into an `int`.",
      "`T` is `String` on both sides, and the argument is a `String`.",
      "Every object is an `Object`, so a `String` fits."],
    v: { cases: [{ run: "String s = new Box<Integer>(5).get();", error: "incompatible types" }, { run: "int n = new Box<Integer>(5).get();\nBox<String> b = new Box<String>(\"5\");\nObject o = new Box<String>(\"5\").get();\nSystem.out.println(n + b.get() + o);", out: "555" }] } }),
  gen.out("ds-10", "moderate", {
    methods: `public static int read(String s)
{
    try
    {
        int n = Integer.parseInt(s);
        System.out.print("ok ");
        return n;
    }
    catch (NumberFormatException e)
    {
        System.out.print("bad ");
        return -1;
    }
}`,
    code: `int sum = read("4") + read("x") + read("10");
System.out.println(sum);`,
    a: "ok bad ok 13",
    w: "`parseInt(\"x\")` throws, so the rest of the `try` block is skipped and the `catch` block returns -1. The sum is 4 - 1 + 10." }),
  gen.mc("ds-11", "moderate", {
    stem: "The `pop` method of a student's stack class should signal an error when the stack is empty.",
    q: "Which is the best first statement in `pop`?",
    c: ["`if (size == 0) { throw new IllegalStateException(\"empty stack\"); }`", "`if (size == 0) { System.out.println(\"empty stack\"); }`", "`if (size == 0) { return null; }`", "`if (size == 0) { size = 1; }`"],
    w: ["Throwing stops the method at the point of the mistake and tells the caller what went wrong.",
      "The method goes on after printing and still tries to take an element that is not there.",
      "The caller gets a `null` with no warning, and the failure shows up later somewhere else.",
      "This hides the error and damages the stack."] }),

  // ---------- linked lists ----------
  ll.out("ds-12", "easy", {
    stem: "Consider the following class, method, and code segment.",
    classes: NODE, methods: SHOW,
    code: `Node list = new Node(3, new Node(5, null));
list = new Node(8, list);
list.next.next = new Node(1, list.next.next);
show(list);`,
    a: "8 3 1 5",
    w: "8 goes in front of 3 and 5. `list.next` is the 3, so the new node goes after 3 and points on to 5." }),
  ll.mc("ds-13", "moderate", {
    stem: "`cur` refers to a node in the middle of a singly linked list, and `fresh` refers to a new node.",
    q: "Which statements insert `fresh` right after `cur`?",
    c: ["`fresh.next = cur.next; cur.next = fresh;`", "`cur.next = fresh; fresh.next = cur.next;`", "`cur = fresh; fresh.next = cur.next;`", "`fresh.next = cur; cur.next = fresh;`"],
    w: ["The new node takes hold of the rest of the list first, and then `cur` is pointed at it.",
      "After the first statement `cur.next` is `fresh`, so the second makes `fresh` point to itself and the rest is lost.",
      "This moves the variable `cur`. No node in the list ever points to `fresh`.",
      "The two nodes point to each other, which makes a loop and loses the rest."],
    v: { classes: NODE, cases: [{ methods: SHOW, run: "Node a = new Node(1, new Node(2, new Node(4, null)));\nNode cur = a.next;\nNode fresh = new Node(3, null);\nfresh.next = cur.next; cur.next = fresh;\nshow(a);", out: "1 2 3 4" }, { run: "Node cur = new Node(2, new Node(4, null));\nNode fresh = new Node(3, null);\ncur.next = fresh; fresh.next = cur.next;\nSystem.out.println(fresh.next == fresh);", out: "true" }] } }),
  ll.mc("ds-14", "moderate", {
    stem: "The method is intended to return the last value in a singly linked list that has at least one node. `Node` has the variables `int value` and `Node next`.",
    methods: `public static int last(Node head)
{
    Node n = head;
    while (/* condition */)
    {
        n = n.next;
    }
    return n.value;
}`,
    q: "Which condition should replace `/* condition */`?",
    c: ["`n.next != null`", "`n != null`", "`n.value != 0`", "`n.next == null`"],
    w: ["The loop stops at the node with nothing after it, which is the last one.",
      "The loop would step off the end, and `n.value` would throw a NullPointerException.",
      "A value of 0 is ordinary data. It does not mark the end.",
      "This stops at once unless the list has one node, and then it steps off the end."],
    v: { classes: NODE, cases: [{ run: "Node n = new Node(6, new Node(0, new Node(9, null)));\nwhile (n.next != null) { n = n.next; }\nSystem.out.println(n.value);", out: "9" }, { run: "Node n = new Node(6, null);\nwhile (n != null) { n = n.next; }\nSystem.out.println(n.value);", throws: "NullPointerException" }] } }),
  ll.mc("ds-15", "moderate", {
    q: "Which operation is O(1) on a singly linked list that keeps only a `head` reference, and O(n) on an array-based list?",
    c: ["Adding an element at the front", "Reading the element at index `i`", "Adding an element at the end", "Finding whether a value is present"],
    w: ["The linked list makes one node and moves `head`. The array has to shift every element over.",
      "The array does this in O(1). The linked list has to walk `i` nodes.",
      "With no reference to the last node, the linked list has to walk the whole list.",
      "Both have to look at the elements one at a time."] }),
  ll.out("ds-16", "difficult", {
    stem: "Consider the following class, method, and code segment.",
    classes: NODE,
    methods: SHOW,
    code: `Node list = new Node(1, new Node(2, new Node(3, null)));
Node prev = null;
Node cur = list;
while (cur != null)
{
    Node after = cur.next;
    cur.next = prev;
    prev = cur;
    cur = after;
}
show(prev);
show(list);`,
    a: "3 2 1\n1",
    w: "Each pass turns one link around, so `prev` ends at the front of the reversed list. `list` still refers to the node 1, which is now last." }),

  // ---------- interfaces and Comparable ----------
  cmp.mc("ds-17", "easy", {
    stem: "Consider the following interface and class.",
    classes: `interface Shape
{
    double area();
}

class Square implements Shape
{
    private double side;

    public Square(double s)
    {
        side = s;
    }

    public double area()
    {
        return side * side;
    }
}`,
    q: "Which statement does NOT compile?",
    c: ["`Shape a = new Shape();`", "`Shape b = new Square(2);`", "`Square c = new Square(2);`", "`Shape[] d = new Shape[3];`"],
    w: ["An interface lists methods without bodies, so there is nothing to make an object from.",
      "A `Square` is a `Shape`, so a `Shape` variable can refer to it.",
      "`Square` is an ordinary class with a public constructor.",
      "This makes an array of three `null` references. No `Shape` object is made."],
    v: { cases: [{ run: "Shape a = new Shape();", error: "abstract" }, { run: "Shape b = new Square(2);\nSquare c = new Square(2);\nShape[] d = new Shape[3];\nSystem.out.println(b.area() + c.area() + d.length);", out: "11.0" }] } }),
  cmp.mc("ds-18", "moderate", {
    stem: "Books should sort from the fewest pages to the most. Consider the following class.",
    classes: `class Book implements Comparable<Book>
{
    private int pages;

    public Book(int p)
    {
        pages = p;
    }

    public int compareTo(Book other)
    {
        return /* missing expression */;
    }
}`,
    q: "Which expression should replace `/* missing expression */`?",
    c: ["`pages - other.pages`", "`other.pages - pages`", "`pages < other.pages`", "`pages + other.pages`"],
    w: ["The result is negative when this book has fewer pages, 0 in a tie, and positive when it has more.",
      "This gives the opposite order, from the most pages to the fewest.",
      "This is a `boolean`, and `compareTo` returns an `int`.",
      "The sum is positive for any two books, so it says nothing about order."],
    v: { bare: true, cases: [{ classes: "class Book implements Comparable<Book> { int pages; public Book(int p) { pages = p; } public int compareTo(Book other) { return pages - other.pages; } }", run: "ArrayList<Book> b = new ArrayList<Book>();\nb.add(new Book(300)); b.add(new Book(90)); b.add(new Book(120));\nCollections.sort(b);\nfor (Book x : b) System.out.print(x.pages + \" \");", out: "90 120 300" }] } }),
  cmp.out("ds-19", "moderate", {
    code: `String a = "maple";
String b = "mango";
System.out.println(a.compareTo(b) > 0);
System.out.println(b.compareTo("man") > 0);
System.out.println(a.compareTo("maple"));`,
    a: "true\ntrue\n0",
    w: "The first difference is p and n, and p comes later. `mango` starts with all of `man` and is longer, so it comes after. Equal strings give 0." }),

  // ---------- binary search trees and AVL ----------
  bst.mc("ds-20", "easy", {
    stem: "The values 50, 30, 70, 20, 40, 60 are inserted, in that order, into an empty binary search tree.",
    q: "Which value is the right child of 30?",
    c: ["40", "20", "60", "70"], mono: true,
    w: ["40 is less than 50, so it goes left to 30. It is greater than 30, so it goes right.",
      "20 is less than 30, so it is the left child.",
      "60 is greater than 50, so it is on the right side of the tree, under 70.",
      "70 is the right child of 50."],
    v: { classes: TNODE, cases: [{ methods: INSERT, run: "TreeNode t = null;\nfor (int v : new int[] {50, 30, 70, 20, 40, 60}) t = insert(t, v);\nSystem.out.println(t.left.right.value);", out: "40" }] } }),
  bst.out("ds-21", "moderate", {
    stem: "The `insert` method puts a value into a binary search tree. Consider the following class, methods, and code segment.",
    classes: TNODE,
    methods: INSERT + `

public static void walk(TreeNode t)
{
    if (t != null)
    {
        System.out.print(t.value + " ");
        walk(t.left);
        walk(t.right);
    }
}`,
    code: `TreeNode root = null;
int[] values = {8, 12, 3, 5, 10, 1};
for (int v : values)
{
    root = insert(root, v);
}
walk(root);`,
    a: "8 3 1 5 12 10",
    w: "`walk` prints a node before its subtrees, which is a preorder traversal: 8, then the left side (3, 1, 5), then the right side (12, 10)." }),
  bst.mc("ds-22", "moderate", {
    q: "Which traversal of a binary search tree visits the values from least to greatest?",
    c: ["Inorder", "Preorder", "Postorder", "Level order"],
    w: ["It visits everything on the left, then the node, then everything on the right. In a search tree that is sorted order.",
      "The node comes first, so the root is printed before the smaller values.",
      "The node comes last, so the root is printed at the very end.",
      "This goes across each level, starting with the root."] }),
  bst.mc("ds-23", "moderate", {
    stem: "The values 1, 2, 3, and so on up to 1000 are inserted in that order into an ordinary binary search tree with no balancing.",
    q: "How many nodes does a search for 1000 look at?",
    c: ["1000", "10", "500", "1"], mono: true,
    w: ["Each value goes to the right of the one before, so the tree is a single chain. This is why balanced trees such as AVL trees exist.",
      "This is the count for a balanced tree, whose height is about log n.",
      "Nothing on the chain can be skipped. The search passes every node.",
      "The root is 1, and 1000 is at the far end."],
    v: { classes: TNODE, cases: [{ run: "TreeNode root = new TreeNode(1), t = root;\nfor (int v = 2; v <= 1000; v++) { t.right = new TreeNode(v); t = t.right; }\nint n = 1;\nfor (t = root; t.value != 1000; t = t.right) n++;\nSystem.out.println(n);", out: "1000" }] } }),
  bst.mc("ds-24", "difficult", {
    stem: "The values 10, 20, and 30 are inserted, in that order, into an empty AVL tree.",
    q: "What does the tree look like at the end?",
    c: ["20 is the root, with children 10 and 30.", "10 is the root, with right child 20 and then 30.", "30 is the root, with left child 20 and then 10.", "10 is the root, with children 20 and 30."],
    w: ["After 30 goes in, the right side of 10 is two levels deeper than the left. One left rotation brings 20 to the top.",
      "This is what a plain binary search tree would do. An AVL tree does not leave a node this far out of balance.",
      "This is a chain too, only leaning the other way.",
      "20 is greater than 10, so it cannot be on the left."] }),
  bst.mc("ds-25", "difficult", {
    stem: "In a binary search tree, the node 40 has two children and is removed. The tree holds 10, 25, 40, 45, 60, and 70.",
    q: "Which pair lists the two values that could take its place without moving other values?",
    c: ["25 and 45", "10 and 70", "45 and 60", "10 and 25"], mono: true,
    w: ["The replacement must be larger than everything on the left and smaller than everything on the right. The next smaller and next larger values fit.",
      "With 10 at the top, 25 would be on the wrong side. With 70, so would 45 and 60.",
      "With 60 in its place, 45 would be on the wrong side.",
      "With 10 in its place, 25 would be on the wrong side."] }),

  // ---------- heaps ----------
  heap.mc("ds-26", "easy", {
    q: "Which array represents a valid min heap?",
    c: ["`{2, 5, 3, 9, 6, 4}`", "`{2, 5, 3, 4, 6, 9}`", "`{9, 6, 5, 4, 3, 2}`", "`{3, 2, 5, 9, 6, 4}`"],
    w: ["The children of index `i` are at `2i + 1` and `2i + 2`. Every parent here is smaller than its children: 2 with 5 and 3, 5 with 9 and 6, 3 with 4.",
      "5 is the parent of 4, at index 3, and 5 is larger.",
      "This is a max heap. The largest value is at the top.",
      "3 is at the top, and its child 2 is smaller."],
    v: { cases: [{ run: "int[][] t = {{2, 5, 3, 9, 6, 4}, {2, 5, 3, 4, 6, 9}, {9, 6, 5, 4, 3, 2}, {3, 2, 5, 9, 6, 4}};\nfor (int[] a : t) { boolean ok = true; for (int i = 1; i < a.length; i++) if (a[(i - 1) / 2] > a[i]) ok = false; System.out.print(ok + \" \"); }", out: "true false false false" }] } }),
  heap.mc("ds-27", "moderate", {
    stem: "The min heap `{3, 8, 5, 12, 9}` is stored in an array. The value 4 is added.",
    q: "What does the array hold afterward?",
    c: ["`{3, 8, 4, 12, 9, 5}`", "`{3, 8, 5, 12, 9, 4}`", "`{3, 4, 5, 8, 9, 12}`", "`{4, 3, 8, 5, 12, 9}`"], mono: true,
    w: ["4 goes at index 5. Its parent is index 2, which holds 5, so they trade places. The next parent is 3, which is smaller, so it stops.",
      "This is the array before 4 moves up. Its parent 5 is larger.",
      "A heap is not fully sorted. Only parents and children are in order.",
      "New values are added at the end, not at the front."],
    v: { cases: [{ run: "PriorityQueue<Integer> p = new PriorityQueue<Integer>();\nfor (int v : new int[] {3, 8, 5, 12, 9, 4}) p.add(v);\nSystem.out.println(p);", out: "[3, 8, 4, 12, 9, 5]" }] } }),
  heap.out("ds-28", "moderate", {
    code: `PriorityQueue<Integer> pq = new PriorityQueue<Integer>();
int[] jobs = {6, 2, 9, 4};
for (int j : jobs)
{
    pq.add(j);
}
System.out.print(pq.remove() + " ");
pq.add(1);
System.out.print(pq.remove() + " ");
System.out.println(pq.remove());`,
    a: "2 1 4",
    w: "A Java `PriorityQueue` always removes the smallest element left. 2 comes out, then the new 1, then 4." }),

  // ---------- hash tables ----------
  hash.mc("ds-29", "easy", {
    stem: "A hash table has 7 buckets and puts the key `k` in bucket `k % 7`.",
    q: "Which two keys collide?",
    c: ["10 and 24", "10 and 20", "7 and 15", "13 and 21"], mono: true,
    w: ["10 % 7 is 3 and 24 % 7 is 3, so both go in bucket 3.",
      "10 % 7 is 3 and 20 % 7 is 6.",
      "7 % 7 is 0 and 15 % 7 is 1.",
      "13 % 7 is 6 and 21 % 7 is 0."],
    v: { cases: [{ run: "System.out.println((10 % 7) + \" \" + (24 % 7) + \" \" + (20 % 7) + \" \" + (15 % 7) + \" \" + (13 % 7) + \" \" + (21 % 7));", out: "3 3 6 1 6 0" }] } }),
  hash.out("ds-30", "moderate", {
    code: `HashMap<String, Integer> m = new HashMap<String, Integer>();
String[] votes = {"cat", "dog", "cat", "owl", "cat"};
for (String v : votes)
{
    if (m.containsKey(v))
    {
        m.put(v, m.get(v) + 1);
    }
    else
    {
        m.put(v, 1);
    }
}
System.out.println(m.get("cat") + " " + m.size() + " " + m.get("fox"));`,
    a: "3 3 null",
    w: "`put` with a key already in the map replaces its value, so there are 3 keys. `get` returns `null` for a key that is not there." }),
  hash.mc("ds-31", "moderate", {
    stem: "A hash table with separate chaining has 100 buckets. All 5,000 keys happen to land in the same bucket.",
    q: "What is the running time of a search in this table, in terms of the number of keys `n`?",
    c: ["O(n)", "O(1)", "O(log n)", "O(n²)"], mono: true,
    w: ["The search walks one long chain, as in a linked list. Good hash functions and enough buckets keep chains short.",
      "This is the usual case, when keys are spread out and chains are short.",
      "The chain is not sorted or a tree, so nothing can be skipped.",
      "One search looks at each key once at most."] }),
  hash.mc("ds-32", "difficult", {
    stem: "A class `Seat` overrides `equals` so that two seats with the same row and number are equal, but it does not override `hashCode`. A `Seat` is added to a `HashSet`, and then `contains` is called with a different `Seat` object that has the same row and number.",
    q: "What is the most likely result?",
    c: ["`false`, because the two objects usually have different hash codes", "`true`, because `HashSet` compares every element using `equals`", "A compile error, because `hashCode` must be written with `equals`", "An exception, because the two hash codes do not agree"],
    w: ["The set looks only in the bucket picked by the hash code. Equal objects must have equal hash codes, or the set looks in the wrong place.",
      "`equals` is used only inside the bucket that the hash code picks.",
      "The compiler does not check this rule. It is the programmer's job.",
      "Nothing goes wrong that Java can see. The set just does not find the seat."] }),

  // ---------- graphs ----------
  gr.mc("ds-33", "easy", {
    q: "Which data structure is used to choose the next vertex in a breadth-first search?",
    c: ["A queue", "A stack", "A hash table", "A binary search tree"],
    w: ["Vertices are visited in the order they were found, so those one step away come before those two steps away.",
      "A stack gives depth-first search, which follows one path as far as it goes.",
      "A hash table can record which vertices were visited, but it does not give an order.",
      "Sorted order has no part in the search."] }),
  gr.out("ds-34", "difficult", {
    stem: "The array `adj` is an adjacency list: `adj[v]` holds the neighbors of vertex `v`. Consider the following code segment.",
    code: `int[][] adj = {{1, 2}, {0, 3}, {0, 3, 4}, {1, 2}, {2}};
boolean[] seen = new boolean[adj.length];
Queue<Integer> q = new LinkedList<Integer>();
q.add(0);
seen[0] = true;
while (!q.isEmpty())
{
    int v = q.remove();
    System.out.print(v + " ");
    for (int w : adj[v])
    {
        if (!seen[w])
        {
            seen[w] = true;
            q.add(w);
        }
    }
}`,
    a: "0 1 2 3 4",
    w: "0 adds 1 and 2. Then 1 adds 3, and 2 adds 4 (3 is already seen). Marking a vertex when it is added keeps it from going in twice." }),
  gr.mc("ds-35", "difficult", {
    stem: "Dijkstra's algorithm starts at A. The edges, which go both ways, are A to B with weight 4, A to C with weight 1, C to B with weight 2, B to D with weight 5, and C to D with weight 8.",
    q: "What is the shortest distance from A to D?",
    c: ["8", "9", "6", "13"], mono: true,
    w: ["A to C to B costs 1 + 2 = 3, which beats the direct edge of 4. Then B to D adds 5.",
      "Both A, B, D and A, C, D cost 9, but going through C and then B is shorter.",
      "No path costs this little. Reaching B costs 3, and the edge to D costs 5.",
      "This adds weights from more than one path."],
    v: { cases: [{ run: "int I = 999;\nint[][] d = {{0, 4, 1, I}, {4, 0, 2, 5}, {1, 2, 0, 8}, {I, 5, 8, 0}};\nfor (int k = 0; k < 4; k++) for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);\nSystem.out.println(d[0][3]);", out: "8" }] } }),
  gr.mc("ds-36", "moderate", {
    stem: "A graph has 10,000 vertices, and each vertex has about 5 neighbors.",
    q: "Why is an adjacency list a better choice than an adjacency matrix?",
    c: ["The matrix has 100 million entries, and nearly all are empty.", "The matrix cannot store a graph that has weighted edges.", "The list can tell whether two vertices are joined in O(1).", "The list keeps the vertices sorted by number of neighbors."],
    w: ["A matrix needs a place for every pair of vertices. The list stores only the edges that exist.",
      "A matrix can hold each weight in place of `true` or 1.",
      "That is the strength of the matrix. The list has to look through the neighbors.",
      "Neither one sorts the vertices."] }),

  // ---------- free responses ----------
  { id: "ds-f1", skill: "stackq", type: "code", title: "Matching brackets",
    prompt: "Write the static method `matches`, which returns `true` when every `(` and `[` in `s` is closed by the right bracket in the right order, and `false` otherwise. Other characters are ignored. An empty `String` matches.\n\nUse a stack. `Stack<String>` has the methods `push`, `pop`, `peek`, and `isEmpty`.",
    given: "public static boolean matches(String s)",
    sample: "matches(\"a[2] + (b)\")    returns true\nmatches(\"([)]\")          returns false\nmatches(\"((x)\")          returns false\nmatches(\")(\")            returns false",
    rows: [
      { name: "Visits each character", earns: "Goes through every character of `s` in order, within bounds." },
      { name: "Pushes open brackets", earns: "Pushes each `(` and `[`, and pushes nothing for other characters." },
      { name: "Empty stack", earns: "Returns `false` when a closing bracket is met and the stack is empty, without an exception." },
      { name: "Pops and compares", earns: "For a closing bracket, takes the top of the stack and checks that it is the same kind." },
      { name: "Returns false on a mismatch", earns: "Returns `false` for `([)]`." },
      { name: "Left over brackets", earns: "At the end, returns `true` only when the stack is empty, so `((x)` gives `false`." },
    ], notes: NOTE, solution: BRACKETS,
    verify: { cases: [{ methods: BRACKETS, run: "System.out.println(matches(\"a[2] + (b)\") + \" \" + matches(\"([)]\") + \" \" + matches(\"((x)\") + \" \" + matches(\")(\") + \" \" + matches(\"\"));", out: "true false false false true" }] } },
  { id: "ds-f2", skill: "linked", type: "code", title: "Remove every match",
    prompt: "Write the static method `removeAll`, which removes every node whose value is `v` from the singly linked list that starts at `head`, and returns the first node of the resulting list. It returns `null` when no nodes are left. Do not make any new nodes.",
    given: NODE + "\n\npublic static Node removeAll(Node head, int v)",
    sample: "4 4 7 4 2, v = 4    returns 7 2\n5 5, v = 5          returns null\n1 2, v = 9          returns 1 2",
    rows: [
      { name: "Empty list", earns: "Works when `head` is `null`." },
      { name: "Matches at the front", earns: "Moves `head` past every matching node at the front, not only the first." },
      { name: "Walks the list", earns: "Visits the rest of the list and stops at the end without a NullPointerException." },
      { name: "Unlinks a node", earns: "Removes a node by pointing the node before it at the node after it." },
      { name: "Two in a row", earns: "Does not move forward after a removal, so matches next to each other are both removed." },
      { name: "Returns the front", earns: "Returns the first node that is left, or `null`, and makes no new nodes." },
    ], notes: NOTE + " A correct recursive solution earns all of the rows.", solution: REMOVE,
    verify: { classes: NODE, cases: [{ methods: REMOVE + "\n\n" + SHOW, run: "show(removeAll(new Node(4, new Node(4, new Node(7, new Node(4, new Node(2, null))))), 4));\nSystem.out.println(removeAll(new Node(5, new Node(5, null)), 5));\nshow(removeAll(new Node(1, new Node(2, null)), 9));\nshow(removeAll(new Node(1, new Node(3, new Node(3, new Node(6, null)))), 3));\nSystem.out.println(removeAll(null, 1));", out: "7 2\nnull\n1 2\n1 6\nnull" }] } },
  { id: "ds-f3", skill: "trees", type: "code", title: "Is it balanced?",
    prompt: "The height of an empty tree is -1, and the height of a tree with one node is 0.\n\n**(a)** Write the static method `height`, which returns the height of the tree with root `t`.\n\n**(b)** Write the static method `isBalanced`, which returns `true` when, at every node, the heights of the left and right subtrees differ by at most 1. This is the rule an AVL tree keeps. Call `height`.",
    given: TNODE + "\n\npublic static int height(TreeNode t)\n\npublic static boolean isBalanced(TreeNode t)",
    sample: "null                         height -1, balanced\n5                            height 0, balanced\n5 with right 8, with right 9 height 2, not balanced",
    rows: [
      { name: "(a) Base case", earns: "Returns -1 for `null`." },
      { name: "(a) Recursive calls", earns: "Finds the heights of both the left and the right subtree." },
      { name: "(a) Combines them", earns: "Returns 1 more than the larger of the two." },
      { name: "(b) Base case", earns: "Returns `true` for `null`." },
      { name: "(b) The gap at this node", earns: "Compares the two heights in both directions, for example with `Math.abs`, and allows 0 or 1." },
      { name: "(b) Every node", earns: "Also requires both subtrees to be balanced, so an unbalanced node deep in the tree is found." },
    ], notes: NOTE, solution: HEIGHT,
    verify: { classes: TNODE, cases: [{ methods: HEIGHT, run: "System.out.println(height(null) + \" \" + isBalanced(null));\nTreeNode t = new TreeNode(5);\nSystem.out.println(height(t) + \" \" + isBalanced(t));\nt.right = new TreeNode(8); t.right.right = new TreeNode(9);\nSystem.out.println(height(t) + \" \" + isBalanced(t));\nt.left = new TreeNode(2);\nSystem.out.println(isBalanced(t));\nt.left.left = new TreeNode(1); t.right.right.right = new TreeNode(12);\nSystem.out.println(isBalanced(t));", out: "-1 true\n0 true\n2 false\ntrue\nfalse" }] } },
];
