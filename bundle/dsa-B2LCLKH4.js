import{b as S}from"./chunk-KTPVONGI.js";import{a as f}from"./chunk-WWCOQPEC.js";import{b as I,c as x}from"./chunk-Z2TBITGK.js";var n=e=>{let s=f(()=>e);return{mc:(t,o,a)=>s.mc(t,void 0,o,a),out:(t,o,a)=>s.out(t,void 0,o,a)}},w=n("eff"),g=n("stackq"),A=n("generic"),h=n("linked"),q=n("compare"),r=n("trees"),N=n("heaps"),b=n("hash"),y=n("graphs"),B="One point for each row. Award a row for what the code does; ignore small typing slips that do not change the logic.",i=`class Node
{
    int value;
    Node next;

    Node(int v, Node n)
    {
        value = v;
        next = n;
    }
}`,v=`public static void show(Node n)
{
    while (n != null)
    {
        System.out.print(n.value + " ");
        n = n.next;
    }
    System.out.println();
}`,l=`class TreeNode
{
    int value;
    TreeNode left;
    TreeNode right;

    TreeNode(int v)
    {
        value = v;
    }
}`,E=`public static TreeNode insert(TreeNode t, int v)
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
}`,P=`public static Node removeAll(Node head, int v)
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
}`,j=`public static int height(TreeNode t)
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
}`,R=`public static boolean matches(String s)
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
}`,M=[w.mc("ds-01","easy",{stem:"The code segment is run with an `int` variable `n` that is large and positive.",code:`int count = 0;
for (int i = 0; i < n; i++)
{
    for (int j = 0; j < 10; j++)
    {
        count++;
    }
}`,q:"What is the running time in terms of `n`?",c:["O(n)","O(n\xB2)","O(1)","O(log n)"],mono:!0,w:["The inner loop always runs 10 times, so the total is 10n. Constant factors are dropped.","Nested loops give O(n\xB2) only when both loops depend on `n`.","The outer loop runs `n` times, so the work grows with `n`.","Nothing is being halved."],v:{cases:[{run:`int n = 300; int count = 0;
for (int i = 0; i < n; i++) { for (int j = 0; j < 10; j++) { count++; } }
System.out.println(count);`,out:"3000"}]}}),w.mc("ds-02","moderate",{code:`int steps = 0;
for (int i = 64; i > 0; i = i / 2)
{
    steps++;
}
System.out.println(steps);`,c:["7","6","32","64"],mono:!0,w:["`i` takes the values 64, 32, 16, 8, 4, 2, 1. That is 7 passes. Halving gives O(log n).","The pass with `i` equal to 1 counts too, because 1 is above 0.","This is the count if `i` went down by 2 each time.","This is the count if `i` went down by 1 each time."],v:"7"}),w.mc("ds-03","moderate",{stem:"An array of 2,000 random values is sorted in about 8 milliseconds by selection sort.",q:"About how long should selection sort take on 6,000 random values on the same computer?",c:["72 milliseconds","24 milliseconds","16 milliseconds","512 milliseconds"],mono:!0,w:["Selection sort is O(n\xB2). With 3 times the values, it does about 9 times the work.","This is 3 times as long, which would fit an O(n) algorithm.","This is only double. The size tripled.","This is 8 cubed. The growth depends on the size, not on the time."]}),w.mc("ds-04","moderate",{q:"Which sorting algorithm is O(n log n) in its worst case?",c:["Merge sort","Quicksort","Insertion sort","Selection sort"],w:["Merge sort always splits in half, about log n times, and each level of merging does n work.","Quicksort is O(n log n) on average. When every pivot is the smallest or largest value, it is O(n\xB2).","Insertion sort is O(n) on sorted data, but O(n\xB2) on data in reverse order.","Selection sort is O(n\xB2) on every input."]}),g.out("ds-05","easy",{code:`Stack<Integer> s = new Stack<Integer>();
s.push(4);
s.push(7);
s.push(1);
System.out.print(s.pop() + " ");
s.push(9);
System.out.print(s.pop() + " ");
System.out.print(s.pop() + " ");
System.out.println(s.size());`,a:"1 9 7 1",w:"A stack gives back the newest element first. 1 comes off, 9 goes on and comes off, then 7. Only 4 is left."}),g.out("ds-06","moderate",{code:`Queue<String> q = new LinkedList<String>();
q.add("a");
q.add("b");
q.add("c");
for (int i = 0; i < 4; i++)
{
    q.add(q.remove());
}
System.out.println(q);`,a:"[b, c, a]",w:"Each pass moves the front element to the back. Three passes bring the queue back to where it started, and the fourth moves a to the back."}),g.mc("ds-07","easy",{q:"Which task fits a queue better than a stack?",c:["Printing documents in the order they were sent","Undoing the most recent change in an editor","Checking that brackets in an expression match","Returning from a chain of method calls"],w:["First sent, first printed is first in, first out.","The newest change is undone first, which is last in, first out.","Each closing bracket must match the most recent open one, so a stack fits.","The most recent call returns first. Java itself uses a stack for this."]}),g.mc("ds-08","difficult",{stem:"A queue is stored in an array of length 5 used as a circle. `front` is the index of the first element and `size` is the number of elements.",q:"With `front` equal to 3 and `size` equal to 4, at which index does the next element go?",c:["2","7","4","0"],mono:!0,w:["The next place is `(front + size) % 5`, which is 7 % 5. The elements are at 3, 4, 0, and 1.","3 + 4 is 7, which is past the end. The remainder brings it back into the array.","Index 4 already holds the second element.","Index 0 already holds the third element."],v:{cases:[{run:"System.out.println((3 + 4) % 5);",out:"2"}]}}),A.mc("ds-09","easy",{stem:"The class `Box<T>` has the constructor `Box(T item)` and the method `T get()`.",classes:`class Box<T>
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
}`,q:"Which statement does NOT compile?",c:["`String s = new Box<Integer>(5).get();`","`int n = new Box<Integer>(5).get();`",'`Box<String> b = new Box<String>("5");`','`Object o = new Box<String>("5").get();`'],w:["For a `Box<Integer>`, `get` returns an `Integer`, which cannot be stored in a `String`. The compiler catches it.","The `Integer` is unwrapped into an `int`.","`T` is `String` on both sides, and the argument is a `String`.","Every object is an `Object`, so a `String` fits."],v:{cases:[{run:"String s = new Box<Integer>(5).get();",error:"incompatible types"},{run:`int n = new Box<Integer>(5).get();
Box<String> b = new Box<String>("5");
Object o = new Box<String>("5").get();
System.out.println(n + b.get() + o);`,out:"555"}]}}),A.out("ds-10","moderate",{methods:`public static int read(String s)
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
}`,code:`int sum = read("4") + read("x") + read("10");
System.out.println(sum);`,a:"ok bad ok 13",w:'`parseInt("x")` throws, so the rest of the `try` block is skipped and the `catch` block returns -1. The sum is 4 - 1 + 10.'}),A.mc("ds-11","moderate",{stem:"The `pop` method of a student's stack class should signal an error when the stack is empty.",q:"Which is the best first statement in `pop`?",c:['`if (size == 0) { throw new IllegalStateException("empty stack"); }`','`if (size == 0) { System.out.println("empty stack"); }`',"`if (size == 0) { return null; }`","`if (size == 0) { size = 1; }`"],w:["Throwing stops the method at the point of the mistake and tells the caller what went wrong.","The method goes on after printing and still tries to take an element that is not there.","The caller gets a `null` with no warning, and the failure shows up later somewhere else.","This hides the error and damages the stack."]}),h.out("ds-12","easy",{stem:"Consider the following class, method, and code segment.",classes:i,methods:v,code:`Node list = new Node(3, new Node(5, null));
list = new Node(8, list);
list.next.next = new Node(1, list.next.next);
show(list);`,a:"8 3 1 5",w:"8 goes in front of 3 and 5. `list.next` is the 3, so the new node goes after 3 and points on to 5."}),h.mc("ds-13","moderate",{stem:"`cur` refers to a node in the middle of a singly linked list, and `fresh` refers to a new node.",q:"Which statements insert `fresh` right after `cur`?",c:["`fresh.next = cur.next; cur.next = fresh;`","`cur.next = fresh; fresh.next = cur.next;`","`cur = fresh; fresh.next = cur.next;`","`fresh.next = cur; cur.next = fresh;`"],w:["The new node takes hold of the rest of the list first, and then `cur` is pointed at it.","After the first statement `cur.next` is `fresh`, so the second makes `fresh` point to itself and the rest is lost.","This moves the variable `cur`. No node in the list ever points to `fresh`.","The two nodes point to each other, which makes a loop and loses the rest."],v:{classes:i,cases:[{methods:v,run:`Node a = new Node(1, new Node(2, new Node(4, null)));
Node cur = a.next;
Node fresh = new Node(3, null);
fresh.next = cur.next; cur.next = fresh;
show(a);`,out:"1 2 3 4"},{run:`Node cur = new Node(2, new Node(4, null));
Node fresh = new Node(3, null);
cur.next = fresh; fresh.next = cur.next;
System.out.println(fresh.next == fresh);`,out:"true"}]}}),h.mc("ds-14","moderate",{stem:"The method is intended to return the last value in a singly linked list that has at least one node. `Node` has the variables `int value` and `Node next`.",methods:`public static int last(Node head)
{
    Node n = head;
    while (/* condition */)
    {
        n = n.next;
    }
    return n.value;
}`,q:"Which condition should replace `/* condition */`?",c:["`n.next != null`","`n != null`","`n.value != 0`","`n.next == null`"],w:["The loop stops at the node with nothing after it, which is the last one.","The loop would step off the end, and `n.value` would throw a NullPointerException.","A value of 0 is ordinary data. It does not mark the end.","This stops at once unless the list has one node, and then it steps off the end."],v:{classes:i,cases:[{run:`Node n = new Node(6, new Node(0, new Node(9, null)));
while (n.next != null) { n = n.next; }
System.out.println(n.value);`,out:"9"},{run:`Node n = new Node(6, null);
while (n != null) { n = n.next; }
System.out.println(n.value);`,throws:"NullPointerException"}]}}),h.mc("ds-15","moderate",{q:"Which operation is O(1) on a singly linked list that keeps only a `head` reference, and O(n) on an array-based list?",c:["Adding an element at the front","Reading the element at index `i`","Adding an element at the end","Finding whether a value is present"],w:["The linked list makes one node and moves `head`. The array has to shift every element over.","The array does this in O(1). The linked list has to walk `i` nodes.","With no reference to the last node, the linked list has to walk the whole list.","Both have to look at the elements one at a time."]}),h.out("ds-16","difficult",{stem:"Consider the following class, method, and code segment.",classes:i,methods:v,code:`Node list = new Node(1, new Node(2, new Node(3, null)));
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
show(list);`,a:`3 2 1
1`,w:"Each pass turns one link around, so `prev` ends at the front of the reversed list. `list` still refers to the node 1, which is now last."}),q.mc("ds-17","easy",{stem:"Consider the following interface and class.",classes:`interface Shape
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
}`,q:"Which statement does NOT compile?",c:["`Shape a = new Shape();`","`Shape b = new Square(2);`","`Square c = new Square(2);`","`Shape[] d = new Shape[3];`"],w:["An interface lists methods without bodies, so there is nothing to make an object from.","A `Square` is a `Shape`, so a `Shape` variable can refer to it.","`Square` is an ordinary class with a public constructor.","This makes an array of three `null` references. No `Shape` object is made."],v:{cases:[{run:"Shape a = new Shape();",error:"abstract"},{run:`Shape b = new Square(2);
Square c = new Square(2);
Shape[] d = new Shape[3];
System.out.println(b.area() + c.area() + d.length);`,out:"11.0"}]}}),q.mc("ds-18","moderate",{stem:"Books should sort from the fewest pages to the most. Consider the following class.",classes:`class Book implements Comparable<Book>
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
}`,q:"Which expression should replace `/* missing expression */`?",c:["`pages - other.pages`","`other.pages - pages`","`pages < other.pages`","`pages + other.pages`"],w:["The result is negative when this book has fewer pages, 0 in a tie, and positive when it has more.","This gives the opposite order, from the most pages to the fewest.","This is a `boolean`, and `compareTo` returns an `int`.","The sum is positive for any two books, so it says nothing about order."],v:{bare:!0,cases:[{classes:"class Book implements Comparable<Book> { int pages; public Book(int p) { pages = p; } public int compareTo(Book other) { return pages - other.pages; } }",run:`ArrayList<Book> b = new ArrayList<Book>();
b.add(new Book(300)); b.add(new Book(90)); b.add(new Book(120));
Collections.sort(b);
for (Book x : b) System.out.print(x.pages + " ");`,out:"90 120 300"}]}}),q.out("ds-19","moderate",{code:`String a = "maple";
String b = "mango";
System.out.println(a.compareTo(b) > 0);
System.out.println(b.compareTo("man") > 0);
System.out.println(a.compareTo("maple"));`,a:`true
true
0`,w:"The first difference is p and n, and p comes later. `mango` starts with all of `man` and is longer, so it comes after. Equal strings give 0."}),r.mc("ds-20","easy",{stem:"The values 50, 30, 70, 20, 40, 60 are inserted, in that order, into an empty binary search tree.",q:"Which value is the right child of 30?",c:["40","20","60","70"],mono:!0,w:["40 is less than 50, so it goes left to 30. It is greater than 30, so it goes right.","20 is less than 30, so it is the left child.","60 is greater than 50, so it is on the right side of the tree, under 70.","70 is the right child of 50."],v:{classes:l,cases:[{methods:E,run:`TreeNode t = null;
for (int v : new int[] {50, 30, 70, 20, 40, 60}) t = insert(t, v);
System.out.println(t.left.right.value);`,out:"40"}]}}),r.out("ds-21","moderate",{stem:"The `insert` method puts a value into a binary search tree. Consider the following class, methods, and code segment.",classes:l,methods:E+`

public static void walk(TreeNode t)
{
    if (t != null)
    {
        System.out.print(t.value + " ");
        walk(t.left);
        walk(t.right);
    }
}`,code:`TreeNode root = null;
int[] values = {8, 12, 3, 5, 10, 1};
for (int v : values)
{
    root = insert(root, v);
}
walk(root);`,a:"8 3 1 5 12 10",w:"`walk` prints a node before its subtrees, which is a preorder traversal: 8, then the left side (3, 1, 5), then the right side (12, 10)."}),r.mc("ds-22","moderate",{q:"Which traversal of a binary search tree visits the values from least to greatest?",c:["Inorder","Preorder","Postorder","Level order"],w:["It visits everything on the left, then the node, then everything on the right. In a search tree that is sorted order.","The node comes first, so the root is printed before the smaller values.","The node comes last, so the root is printed at the very end.","This goes across each level, starting with the root."]}),r.mc("ds-23","moderate",{stem:"The values 1, 2, 3, and so on up to 1000 are inserted in that order into an ordinary binary search tree with no balancing.",q:"How many nodes does a search for 1000 look at?",c:["1000","10","500","1"],mono:!0,w:["Each value goes to the right of the one before, so the tree is a single chain. This is why balanced trees such as AVL trees exist.","This is the count for a balanced tree, whose height is about log n.","Nothing on the chain can be skipped. The search passes every node.","The root is 1, and 1000 is at the far end."],v:{classes:l,cases:[{run:`TreeNode root = new TreeNode(1), t = root;
for (int v = 2; v <= 1000; v++) { t.right = new TreeNode(v); t = t.right; }
int n = 1;
for (t = root; t.value != 1000; t = t.right) n++;
System.out.println(n);`,out:"1000"}]}}),r.mc("ds-24","difficult",{stem:"The values 10, 20, and 30 are inserted, in that order, into an empty AVL tree.",q:"What does the tree look like at the end?",c:["20 is the root, with children 10 and 30.","10 is the root, with right child 20 and then 30.","30 is the root, with left child 20 and then 10.","10 is the root, with children 20 and 30."],w:["After 30 goes in, the right side of 10 is two levels deeper than the left. One left rotation brings 20 to the top.","This is what a plain binary search tree would do. An AVL tree does not leave a node this far out of balance.","This is a chain too, only leaning the other way.","20 is greater than 10, so it cannot be on the left."]}),r.mc("ds-25","difficult",{stem:"In a binary search tree, the node 40 has two children and is removed. The tree holds 10, 25, 40, 45, 60, and 70.",q:"Which pair lists the two values that could take its place without moving other values?",c:["25 and 45","10 and 70","45 and 60","10 and 25"],mono:!0,w:["The replacement must be larger than everything on the left and smaller than everything on the right. The next smaller and next larger values fit.","With 10 at the top, 25 would be on the wrong side. With 70, so would 45 and 60.","With 60 in its place, 45 would be on the wrong side.","With 10 in its place, 25 would be on the wrong side."]}),N.mc("ds-26","easy",{q:"Which array represents a valid min heap?",c:["`{2, 5, 3, 9, 6, 4}`","`{2, 5, 3, 4, 6, 9}`","`{9, 6, 5, 4, 3, 2}`","`{3, 2, 5, 9, 6, 4}`"],w:["The children of index `i` are at `2i + 1` and `2i + 2`. Every parent here is smaller than its children: 2 with 5 and 3, 5 with 9 and 6, 3 with 4.","5 is the parent of 4, at index 3, and 5 is larger.","This is a max heap. The largest value is at the top.","3 is at the top, and its child 2 is smaller."],v:{cases:[{run:`int[][] t = {{2, 5, 3, 9, 6, 4}, {2, 5, 3, 4, 6, 9}, {9, 6, 5, 4, 3, 2}, {3, 2, 5, 9, 6, 4}};
for (int[] a : t) { boolean ok = true; for (int i = 1; i < a.length; i++) if (a[(i - 1) / 2] > a[i]) ok = false; System.out.print(ok + " "); }`,out:"true false false false"}]}}),N.mc("ds-27","moderate",{stem:"The min heap `{3, 8, 5, 12, 9}` is stored in an array. The value 4 is added.",q:"What does the array hold afterward?",c:["`{3, 8, 4, 12, 9, 5}`","`{3, 8, 5, 12, 9, 4}`","`{3, 4, 5, 8, 9, 12}`","`{4, 3, 8, 5, 12, 9}`"],mono:!0,w:["4 goes at index 5. Its parent is index 2, which holds 5, so they trade places. The next parent is 3, which is smaller, so it stops.","This is the array before 4 moves up. Its parent 5 is larger.","A heap is not fully sorted. Only parents and children are in order.","New values are added at the end, not at the front."],v:{cases:[{run:`PriorityQueue<Integer> p = new PriorityQueue<Integer>();
for (int v : new int[] {3, 8, 5, 12, 9, 4}) p.add(v);
System.out.println(p);`,out:"[3, 8, 4, 12, 9, 5]"}]}}),N.out("ds-28","moderate",{code:`PriorityQueue<Integer> pq = new PriorityQueue<Integer>();
int[] jobs = {6, 2, 9, 4};
for (int j : jobs)
{
    pq.add(j);
}
System.out.print(pq.remove() + " ");
pq.add(1);
System.out.print(pq.remove() + " ");
System.out.println(pq.remove());`,a:"2 1 4",w:"A Java `PriorityQueue` always removes the smallest element left. 2 comes out, then the new 1, then 4."}),b.mc("ds-29","easy",{stem:"A hash table has 7 buckets and puts the key `k` in bucket `k % 7`.",q:"Which two keys collide?",c:["10 and 24","10 and 20","7 and 15","13 and 21"],mono:!0,w:["10 % 7 is 3 and 24 % 7 is 3, so both go in bucket 3.","10 % 7 is 3 and 20 % 7 is 6.","7 % 7 is 0 and 15 % 7 is 1.","13 % 7 is 6 and 21 % 7 is 0."],v:{cases:[{run:'System.out.println((10 % 7) + " " + (24 % 7) + " " + (20 % 7) + " " + (15 % 7) + " " + (13 % 7) + " " + (21 % 7));',out:"3 3 6 1 6 0"}]}}),b.out("ds-30","moderate",{code:`HashMap<String, Integer> m = new HashMap<String, Integer>();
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
System.out.println(m.get("cat") + " " + m.size() + " " + m.get("fox"));`,a:"3 3 null",w:"`put` with a key already in the map replaces its value, so there are 3 keys. `get` returns `null` for a key that is not there."}),b.mc("ds-31","moderate",{stem:"A hash table with separate chaining has 100 buckets. All 5,000 keys happen to land in the same bucket.",q:"What is the running time of a search in this table, in terms of the number of keys `n`?",c:["O(n)","O(1)","O(log n)","O(n\xB2)"],mono:!0,w:["The search walks one long chain, as in a linked list. Good hash functions and enough buckets keep chains short.","This is the usual case, when keys are spread out and chains are short.","The chain is not sorted or a tree, so nothing can be skipped.","One search looks at each key once at most."]}),b.mc("ds-32","difficult",{stem:"A class `Seat` overrides `equals` so that two seats with the same row and number are equal, but it does not override `hashCode`. A `Seat` is added to a `HashSet`, and then `contains` is called with a different `Seat` object that has the same row and number.",q:"What is the most likely result?",c:["`false`, because the two objects usually have different hash codes","`true`, because `HashSet` compares every element using `equals`","A compile error, because `hashCode` must be written with `equals`","An exception, because the two hash codes do not agree"],w:["The set looks only in the bucket picked by the hash code. Equal objects must have equal hash codes, or the set looks in the wrong place.","`equals` is used only inside the bucket that the hash code picks.","The compiler does not check this rule. It is the programmer's job.","Nothing goes wrong that Java can see. The set just does not find the seat."]}),y.mc("ds-33","easy",{q:"Which data structure is used to choose the next vertex in a breadth-first search?",c:["A queue","A stack","A hash table","A binary search tree"],w:["Vertices are visited in the order they were found, so those one step away come before those two steps away.","A stack gives depth-first search, which follows one path as far as it goes.","A hash table can record which vertices were visited, but it does not give an order.","Sorted order has no part in the search."]}),y.out("ds-34","difficult",{stem:"The array `adj` is an adjacency list: `adj[v]` holds the neighbors of vertex `v`. Consider the following code segment.",code:`int[][] adj = {{1, 2}, {0, 3}, {0, 3, 4}, {1, 2}, {2}};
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
}`,a:"0 1 2 3 4",w:"0 adds 1 and 2. Then 1 adds 3, and 2 adds 4 (3 is already seen). Marking a vertex when it is added keeps it from going in twice."}),y.mc("ds-35","difficult",{stem:"Dijkstra's algorithm starts at A. The edges, which go both ways, are A to B with weight 4, A to C with weight 1, C to B with weight 2, B to D with weight 5, and C to D with weight 8.",q:"What is the shortest distance from A to D?",c:["8","9","6","13"],mono:!0,w:["A to C to B costs 1 + 2 = 3, which beats the direct edge of 4. Then B to D adds 5.","Both A, B, D and A, C, D cost 9, but going through C and then B is shorter.","No path costs this little. Reaching B costs 3, and the edge to D costs 5.","This adds weights from more than one path."],v:{cases:[{run:`int I = 999;
int[][] d = {{0, 4, 1, I}, {4, 0, 2, 5}, {1, 2, 0, 8}, {I, 5, 8, 0}};
for (int k = 0; k < 4; k++) for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
System.out.println(d[0][3]);`,out:"8"}]}}),y.mc("ds-36","moderate",{stem:"A graph has 10,000 vertices, and each vertex has about 5 neighbors.",q:"Why is an adjacency list a better choice than an adjacency matrix?",c:["The matrix has 100 million entries, and nearly all are empty.","The matrix cannot store a graph that has weighted edges.","The list can tell whether two vertices are joined in O(1).","The list keeps the vertices sorted by number of neighbors."],w:["A matrix needs a place for every pair of vertices. The list stores only the edges that exist.","A matrix can hold each weight in place of `true` or 1.","That is the strength of the matrix. The list has to look through the neighbors.","Neither one sorts the vertices."]}),{id:"ds-f1",skill:"stackq",type:"code",title:"Matching brackets",prompt:"Write the static method `matches`, which returns `true` when every `(` and `[` in `s` is closed by the right bracket in the right order, and `false` otherwise. Other characters are ignored. An empty `String` matches.\n\nUse a stack. `Stack<String>` has the methods `push`, `pop`, `peek`, and `isEmpty`.",given:"public static boolean matches(String s)",sample:`matches("a[2] + (b)")    returns true
matches("([)]")          returns false
matches("((x)")          returns false
matches(")(")            returns false`,rows:[{name:"Visits each character",earns:"Goes through every character of `s` in order, within bounds."},{name:"Pushes open brackets",earns:"Pushes each `(` and `[`, and pushes nothing for other characters."},{name:"Empty stack",earns:"Returns `false` when a closing bracket is met and the stack is empty, without an exception."},{name:"Pops and compares",earns:"For a closing bracket, takes the top of the stack and checks that it is the same kind."},{name:"Returns false on a mismatch",earns:"Returns `false` for `([)]`."},{name:"Left over brackets",earns:"At the end, returns `true` only when the stack is empty, so `((x)` gives `false`."}],notes:B,solution:R,verify:{cases:[{methods:R,run:'System.out.println(matches("a[2] + (b)") + " " + matches("([)]") + " " + matches("((x)") + " " + matches(")(") + " " + matches(""));',out:"true false false false true"}]}},{id:"ds-f2",skill:"linked",type:"code",title:"Remove every match",prompt:"Write the static method `removeAll`, which removes every node whose value is `v` from the singly linked list that starts at `head`, and returns the first node of the resulting list. It returns `null` when no nodes are left. Do not make any new nodes.",given:i+`

public static Node removeAll(Node head, int v)`,sample:`4 4 7 4 2, v = 4    returns 7 2
5 5, v = 5          returns null
1 2, v = 9          returns 1 2`,rows:[{name:"Empty list",earns:"Works when `head` is `null`."},{name:"Matches at the front",earns:"Moves `head` past every matching node at the front, not only the first."},{name:"Walks the list",earns:"Visits the rest of the list and stops at the end without a NullPointerException."},{name:"Unlinks a node",earns:"Removes a node by pointing the node before it at the node after it."},{name:"Two in a row",earns:"Does not move forward after a removal, so matches next to each other are both removed."},{name:"Returns the front",earns:"Returns the first node that is left, or `null`, and makes no new nodes."}],notes:B+" A correct recursive solution earns all of the rows.",solution:P,verify:{classes:i,cases:[{methods:P+`

`+v,run:`show(removeAll(new Node(4, new Node(4, new Node(7, new Node(4, new Node(2, null))))), 4));
System.out.println(removeAll(new Node(5, new Node(5, null)), 5));
show(removeAll(new Node(1, new Node(2, null)), 9));
show(removeAll(new Node(1, new Node(3, new Node(3, new Node(6, null)))), 3));
System.out.println(removeAll(null, 1));`,out:`7 2
null
1 2
1 6
null`}]}},{id:"ds-f3",skill:"trees",type:"code",title:"Is it balanced?",prompt:"The height of an empty tree is -1, and the height of a tree with one node is 0.\n\n**(a)** Write the static method `height`, which returns the height of the tree with root `t`.\n\n**(b)** Write the static method `isBalanced`, which returns `true` when, at every node, the heights of the left and right subtrees differ by at most 1. This is the rule an AVL tree keeps. Call `height`.",given:l+`

public static int height(TreeNode t)

public static boolean isBalanced(TreeNode t)`,sample:`null                         height -1, balanced
5                            height 0, balanced
5 with right 8, with right 9 height 2, not balanced`,rows:[{name:"(a) Base case",earns:"Returns -1 for `null`."},{name:"(a) Recursive calls",earns:"Finds the heights of both the left and the right subtree."},{name:"(a) Combines them",earns:"Returns 1 more than the larger of the two."},{name:"(b) Base case",earns:"Returns `true` for `null`."},{name:"(b) The gap at this node",earns:"Compares the two heights in both directions, for example with `Math.abs`, and allows 0 or 1."},{name:"(b) Every node",earns:"Also requires both subtrees to be balanced, so an unbalanced node deep in the tree is found."}],notes:B,solution:j,verify:{classes:l,cases:[{methods:j,run:`System.out.println(height(null) + " " + isBalanced(null));
TreeNode t = new TreeNode(5);
System.out.println(height(t) + " " + isBalanced(t));
t.right = new TreeNode(8); t.right.right = new TreeNode(9);
System.out.println(height(t) + " " + isBalanced(t));
t.left = new TreeNode(2);
System.out.println(isBalanced(t));
t.left.left = new TreeNode(1); t.right.right.right = new TreeNode(12);
System.out.println(isBalanced(t));`,out:`-1 true
0 true
2 false
true
false`}]}}];var H=e=>{let s=f(()=>e);return{mc:(t,o,a)=>s.mc(t,void 0,o,a),out:(t,o,a)=>s.out(t,void 0,o,a)}},[O,d,D,W,c,m,C,T,k,u,p]=["p5","p6","p7","p8","p9","p10","p11","p12","p13","p14","p15"].map(H),L=`public static int root(int[] parent, int i)
{
    while (parent[i] != i)
    {
        i = parent[i];
    }
    return i;
}`,z=[O.mc("pr-501","easy",{stem:"A heap is stored in an array with the root at index 0.",q:"What is the index of the parent of the element at index 12?",c:["5","6","11","24"],mono:!0,w:["The children of 5 are at 2(5) + 1 = 11 and 2(5) + 2 = 12.","The children of 6 are at 13 and 14.","11 is the other child of the same parent.","24 is about where a child would be, not a parent."],v:{cases:[{run:"System.out.println((12 - 1) / 2);",out:"5"}]}}),O.out("pr-502","moderate",{code:`Comparator<String> byLength = (a, b) -> a.length() - b.length();
PriorityQueue<String> pq = new PriorityQueue<String>(byLength);
pq.add("maple");
pq.add("fir");
pq.add("birch tree");
pq.add("pine");
System.out.println(pq.remove() + " " + pq.remove());`,a:"fir pine",w:"The comparator decides what comes first, not the alphabet. The shortest strings have 3 and 4 letters."}),O.mc("pr-503","moderate",{stem:"The top of a heap with `n` elements is removed. The last element moves to the top and then sinks to its place.",q:"What is the most swaps the sinking can take?",c:["About log n","About n","About n / 2","Always 1"],mono:!0,w:["Each swap moves the element down one level, and a complete tree has about log n levels.","It passes one element on each level, not every element.","Half of the elements are leaves, but it ends at only one of them.","One swap may leave it above a child that should be higher."]}),d.out("pr-601","easy",{stem:"In a union-find array, `parent[i]` is the parent of `i`, and a root is its own parent. Consider the following method and code segment.",methods:L,code:`int[] parent = {0, 0, 1, 3, 3, 4};
System.out.println(root(parent, 2) + " " + root(parent, 5) + " " + (root(parent, 2) == root(parent, 5)));`,a:"0 3 false",w:"2 goes to 1 and then 0. 5 goes to 4 and then 3. The roots differ, so 2 and 5 are not connected."}),d.mc("pr-602","moderate",{stem:"Weighted union always hangs the smaller tree under the root of the larger one.",q:"What does this guarantee for `n` elements?",c:["No element is more than log n steps from its root.","Every element is exactly one step from its root.","The larger tree always has the smaller root number.","The two trees always have the same height."],w:["An element gets one step deeper only when its tree at least doubles in size, and that can happen at most log n times.","That needs path compression on every element. Weighting alone does not flatten a tree.","Sizes decide which root wins. The numbers do not matter.","Trees of any two sizes can be joined."]}),d.mc("pr-603","moderate",{stem:"A grid has `n` rows and `n` columns, with rows and columns numbered from 1. The sites are stored in a one-dimensional array that starts at index 0, one row after another.",q:"Which expression gives the index of the site at `(row, col)`?",c:["`(row - 1) * n + (col - 1)`","`row * n + col`","`(row - 1) * (col - 1)`","`(col - 1) * n + (row - 1)`"],w:["There are `row - 1` full rows before it, with `n` sites in each, and then `col - 1` sites in its own row.","Site (1, 1) would be at index n + 1, not 0.","Every site in row 1 would get index 0.","This stores one column after another."],v:{cases:[{run:`int n = 5, row = 2, col = 3;
System.out.println((row - 1) * n + (col - 1));`,out:"7"}]}}),d.mc("pr-604","difficult",{stem:"To ask whether any open site in the top row connects to any open site in the bottom row, a program can test every pair. Instead, one extra element is joined to every open site in the top row, and another to every open site in the bottom row.",q:"What does this change?",c:["One connected test replaces about n\xB2 tests.","The grid needs about n\xB2 more elements.","Sites in the top row no longer need to be open.","The answer becomes an estimate, not an exact one."],w:["The two extra elements are connected exactly when some top site is connected to some bottom site.","Only two elements are added.","Only open sites are joined to the extra element.","The answer is the same as testing all of the pairs."]}),d.mc("pr-605","moderate",{stem:"An experiment with random results is run 25 times and then 100 times. The spread of the single results stays the same.",q:"What happens to the width of the 95% confidence interval for the mean?",c:["It is cut in half.","It is cut to one fourth.","It stays the same.","It becomes twice as wide."],w:["The width depends on 1 / \u221A(number of trials). Four times the trials makes it half as wide.","This leaves out the square root.","More trials make the mean more certain, even when single results vary as much.","More data does not make the mean less certain."]}),D.mc("pr-701","moderate",{stem:"An array-based list doubles its array each time it fills up. `n` elements are added, one at a time.",q:"About how many element copies does all of the resizing take?",c:["Fewer than 2n","About n\xB2","About n log n","None, because the array is reused"],mono:!0,w:["The copies are 1 + 2 + 4 + ... up to at most n, which is less than 2n. That is constant time per add on average.","This is the cost when the array grows by one place at a time.","There are about log n resizes, but most of them are small.","A larger array is a new array, so the elements have to be copied."],v:{cases:[{run:`int cap = 1, copies = 0;
for (int n = 0; n < 1000; n++) { if (n == cap) { copies += cap; cap *= 2; } }
System.out.println(copies < 2000);`,out:"true"}]}}),D.mc("pr-702","difficult",{stem:"An array holds `n` items in its first `n` places. Order does not matter. One item at a random index `i` must be taken out in constant time, with no gaps left.",q:"Which plan works?",c:["Put the last item in place `i`, and clear the last place.","Move every item after `i` one place to the left.","Set place `i` to `null`, and skip it from then on.","Copy the other items into a new array of size n - 1."],w:["Only two places are touched, and the first `n - 1` places are full again.","This keeps the order, which is not needed, and takes time that grows with `n`.","This leaves a gap, and later random picks may land on it.","Copying takes time that grows with `n`."]}),W.mc("pr-801","easy",{stem:"Points P, Q, and R are different, and the slope from P to Q equals the slope from P to R.",q:"What must be true?",c:["P, Q, and R lie on one line.","Q is between P and R.","Q and R are the same distance from P.","The line through P and Q is horizontal."],w:["Two lines through P with the same slope are the same line.","R could be between P and Q, or on the other side of P.","Slope says nothing about distance.","Any slope is possible, not only 0."]}),W.mc("pr-802","moderate",{stem:"A program checks every group of 4 points out of `n`. Another sorts all the points by slope once for each point, using merge sort.",q:"What are the running times?",c:["n\u2074 and n\xB2 log n","n\u2074 and n log n","n\xB3 and n\xB2 log n","4n and n\xB2"],mono:!0,w:["There are about n\u2074 / 24 groups of 4. The second does `n` sorts of about n log n each.","One sort is n log n, but there is one for each of the `n` points.","Three points would give n\xB3. There are four.","The number of groups grows much faster than n."]}),W.out("pr-803","difficult",{stem:"Java's `Arrays.sort` on objects is stable: elements that tie keep the order they had. Consider the following code segment.",code:`String[] a = {"bb", "a", "cc", "d", "aa"};
Arrays.sort(a);
Arrays.sort(a, (x, y) -> x.length() - y.length());
System.out.println(String.join(" ", a));`,a:"a d aa bb cc",w:"The first sort is alphabetical. The second orders by length, and strings of the same length stay in alphabetical order."}),c.mc("pr-901","easy",{stem:"In a 3 by 3 sliding puzzle, tile 8 belongs in row 2, column 1, with rows and columns numbered from 0. It is now in row 0, column 2.",q:"What is its Manhattan distance?",c:["3","2","1","5"],mono:!0,w:["It is 2 rows and 1 column away, and 2 + 1 = 3.","This counts only the rows.","This counts only the columns.","This adds the row and column numbers, not the differences."]}),c.mc("pr-902","moderate",{stem:"A* takes the search node with the least priority from a priority queue. The priority is the moves made so far plus an estimate of the moves left.",q:"What must be true of the estimate for the first solution found to be the shortest?",c:["It is never more than the moves really left.","It is never less than the moves really left.","It is the same for every board at one depth.","It is larger than the number of moves so far."],w:["A priority is then never above the true total, so a longer solution cannot come out of the queue before a shorter one.","An estimate that is too high can hide the shortest path until after a longer one is found.","Boards at one depth can be near the goal or far from it.","How far the search has come says nothing about what is left."]}),c.mc("pr-903","moderate",{q:"Two estimates never overshoot, and estimate B is always at least as large as estimate A. Why is B the better choice?",c:["The search takes fewer nodes from the queue.","The search finds a solution with fewer moves.","Each estimate takes less time to work out.","The queue no longer needs to be in order."],w:["A higher estimate that is still safe pushes poor boards further back, so fewer of them are explored.","Both find a shortest solution. They differ in how much work it takes.","The better estimate often takes a little longer for each board.","A* depends on taking the least priority each time."]}),c.mc("pr-904","difficult",{stem:"The constructor of an immutable class `Grid` receives an `int[][]` and stores it with `this.cells = cells;`.",q:"Why is `Grid` not really immutable?",c:["The caller still has a reference to the same array and can change it.","The array's length can be changed after the object is made.","The variable `cells` has to be `public` for this line to work.","Any method of `Grid` that reads `cells` also changes it."],w:["Both names refer to one array. The constructor should copy every row.","The length of an array never changes. Its elements can.","The assignment works with a private variable.","Reading an array does not change it."]}),c.mc("pr-905","moderate",{stem:"Each search node keeps a reference to the node it came from. When the goal is reached, the program follows the references back to the start.",q:"Which structure turns that into a list from start to goal?",c:["A stack","A queue","A hash set","A min heap"],w:["The nodes are met from goal to start, and a stack gives them back in the opposite order.","A queue keeps the order, so the list would run from goal to start.","A hash set has no order.","A heap orders by priority, which is not the order of the moves in every case."]}),m.mc("pr-1001","easy",{stem:"A 2d-tree compares x-coordinates at the root, y-coordinates at the next level, then x again, and so on. The root is (5, 5). Its left child is (2, 7).",q:"Where does (3, 9) go?",c:["The right child of (2, 7)","The left child of (2, 7)","The right child of (5, 5)","It replaces (2, 7)"],w:["At the root, 3 is less than 5, so it goes left. At (2, 7) the y-coordinates are compared, and 9 is greater than 7.","This compares x-coordinates at the second level, and 3 is not less than 2 either.","3 is less than 5, so it goes left at the root.","Inserting adds a new node. It never replaces a different point."]}),m.mc("pr-1002","moderate",{stem:"Each node of a 2d-tree stands for a rectangle that holds every point in its subtree.",q:"In a search for the points inside a query rectangle, when can a subtree be skipped?",c:["When its rectangle does not meet the query rectangle","When its own point is not inside the query rectangle","When its rectangle is larger than the query rectangle","When its rectangle contains the query rectangle"],w:["No point in the subtree can be in the query rectangle if the two rectangles share nothing.","Points below it may still be inside.","A large rectangle may well hold points that are wanted.","Then every wanted point is in this subtree, so it must be searched."]}),m.mc("pr-1003","difficult",{stem:"A nearest-neighbor search has found a point at distance 4. The next subtree's rectangle is at distance 5 from the query point.",q:"What should the search do?",c:["Skip the subtree, because nothing in it can be nearer than 5","Search it, because the rectangle is close to the query point","Search only its root, because the root is the nearest point in it","Stop the whole search, because the answer has been found"],w:["Every point in the subtree is inside its rectangle, so each is at least 5 away.","Close is not enough. It has to be closer than the best so far.","The root of a subtree is not always its nearest point.","Other subtrees may still hold a point nearer than 4."]}),m.mc("pr-1004","moderate",{q:"To find which of many points is nearest, why compare squared distances instead of distances?",c:["The order is the same, and no square root is needed.","The squared distance is always the smaller number.","Squared distances can be stored as whole numbers only.","A distance cannot be worked out with `double` values."],w:["For distances, a is less than b exactly when a\xB2 is less than b\xB2. Leaving out the root saves time on every comparison.","It is larger whenever the distance is above 1.","Coordinates can have decimal parts, and so can their squares.","`Math.sqrt` works with `double` values. It is only slower."]}),m.mc("pr-1005","difficult",{stem:"Points are inserted into a 2d-tree in increasing order of both x and y.",q:"What is the shape of the tree?",c:["One long chain, because every point goes to the right","Balanced, because the levels take turns with x and y","A chain on the left, because each point is below the last","Two chains, one for x and one for y"],w:["Each new point is greater in both coordinates, so it goes right at every level.","Taking turns does not help when both comparisons give the same answer.","The new points are larger, not smaller.","Each comparison sends the point right, so there is only one path."]}),C.mc("pr-1101","moderate",{stem:"A directed graph has the edges 3\u21921, 4\u21921, 1\u21920, 5\u21922, and 2\u21920.",q:"What is the length of the shortest path from 3 and from 5 to a vertex both can reach?",c:["4","3","2","0"],mono:!0,w:["The only vertex both reach is 0. It is 2 edges from 3 and 2 edges from 5.","This counts one of the paths one edge short.","This is the length of one of the two paths.","3 and 5 are different vertices, so the length is not 0."],v:{cases:[{run:`int[] up = {-1, 0, 0, 1, 1, 2};
int best = 99;
int a = 0;
for (int v = 3; v != -1; v = up[v]) { int b = 0; for (int w = 5; w != -1; w = up[w]) { if (v == w) best = Math.min(best, a + b); b++; } a++; }
System.out.println(best);`,out:"4"}]}}),C.mc("pr-1102","moderate",{stem:"In a directed graph where each edge points from a specific word to a more general one, one vertex has no edges leaving it, and every other vertex can reach it.",q:"What else must be checked to be sure the graph is a rooted DAG?",c:["That it has no directed cycle","That no vertex has two edges leaving it","That every vertex has an edge entering it","That it has as many edges as vertices"],w:["DAG means directed acyclic graph. The facts given describe the root, but they do not rule out a cycle below it.","A word may have two more general words. The graph need not be a tree.","The most specific words have no edges entering them.","The number of edges can be anything from one fewer than the vertices on up."]}),C.mc("pr-1103","difficult",{q:"A breadth-first search has to start from a whole set of vertices, to find the distance from the nearest one. What is the simplest way?",c:["Put all of the starting vertices in the queue at distance 0.","Run one search from each and keep the smallest distance.","Start from the one with the most neighbors.","Use a stack in place of the queue."],w:["The search then spreads out from all of them at once, and the first to reach a vertex is the nearest. It takes one search.","This gives the right answer, but it runs a full search for every starting vertex.","The vertex with the most neighbors may not be the nearest.","A stack gives a depth-first search, which does not find shortest paths."]}),T.mc("pr-1201","moderate",{stem:`Each number is the cost of a cell. A path starts anywhere in the top row and moves down one row at a time, straight or one column to either side.

- Row 0: 3, 1, 4
- Row 1: 2, 8, 1
- Row 2: 5, 6, 2`,q:"What is the least total cost of a path to the bottom row?",c:["4","5","8","11"],mono:!0,w:["1 in row 0, then 1 in row 1 (column 2), then 2 in row 2: 1 + 1 + 2.","This is 1 + 2 + 2, but the last step moves over two columns.","This is 1 + 2 + 5, through the left column of rows 1 and 2.","This is 1 + 8 + 2, through the 8 in the middle."],v:{cases:[{run:`int[][] a = {{3,1,4},{2,8,1},{5,6,2}};
for (int r = 1; r < 3; r++) for (int c = 0; c < 3; c++) { int b = 99; for (int k = Math.max(0,c-1); k <= Math.min(2,c+1); k++) b = Math.min(b, a[r-1][k]); a[r][c] += b; }
System.out.println(Math.min(a[2][0], Math.min(a[2][1], a[2][2])));`,out:"4"}]}}),T.mc("pr-1202","moderate",{stem:"A table stores, for each cell, the least cost of any path that ends there.",q:"Why are the rows filled in from top to bottom?",c:["Each cell needs the finished costs of the cells above it.","The top row always holds the smallest costs.","Java stores the top row of an array first.","The bottom row is not needed for the answer."],w:["The best path to a cell is the cell's own cost plus the least of its neighbors above, so those must be done first.","Any row may hold the smallest cost.","The order in memory does not affect which values are ready.","The answer is the smallest value in the bottom row."]}),T.mc("pr-1203","difficult",{q:"A graph has no cycles, and its vertices are handled in topological order. What is the running time to find shortest paths from one vertex, with V vertices and E edges?",c:["V + E","E log V","V\xB2","V \xD7 E"],mono:!0,w:["Each edge is looked at once, when its starting vertex is finished. No priority queue is needed.","This is Dijkstra's algorithm, which needs a priority queue to choose the next vertex.","This is Dijkstra's algorithm with an array in place of a priority queue.","This is Bellman-Ford, which goes over every edge up to V times."]}),T.mc("pr-1204","moderate",{stem:"A class has a tested method that finds the best top-to-bottom path in a grid. It also needs the best left-to-right path.",q:"Which plan adds the least new code?",c:["Swap rows and columns, call the method, and swap back.","Copy the method and change every index by hand.","Call the method once for each column of the grid.","Turn the result of the method into negative numbers."],w:["In the swapped grid, left to right has become top to bottom, so the tested method does the work.","This works if every index is changed correctly, but there are now two methods to test and fix.","The method's paths run the wrong way, however often it is called.","Changing signs does not change the direction of a path."]}),k.mc("pr-1301","easy",{stem:"The Owls have 70 wins and 6 games left. The Bears have 77 wins and 2 games left.",q:"Can the Owls still finish with at least as many wins as the Bears?",c:["No, because 70 + 6 is less than 77","Yes, because the Owls have more games left","Yes, if the Bears lose both of their games","It depends on which teams the Owls play"],w:["The most the Owls can reach is 76, and the Bears already have 77.","More games left is not enough. They would need 7.","The Bears keep their 77 wins even if they lose.","Even winning all 6 games is not enough."]}),k.mc("pr-1302","moderate",{stem:"Water flows from S to T through pipes. S\u2192A has capacity 5, S\u2192B has 4, A\u2192T has 3, B\u2192T has 6, and A\u2192B has 1.",q:"What is the maximum flow from S to T?",c:["8","9","10","7"],mono:!0,w:["B can receive 4 + 1 = 5 and send it on. A sends 3 straight to T and 1 through B. The total is 3 + 5.","9 can leave S, but A can pass on only 3 + 1 = 4 of its 5.","This adds more than the pipes from S can carry.","This leaves out the pipe from A to B."],v:{cases:[{run:`int best = 0;
for (int at = 0; at <= 3; at++) for (int ab = 0; ab <= 1; ab++) for (int sb = 0; sb <= 4; sb++) if (at + ab <= 5 && sb + ab <= 6) best = Math.max(best, at + ab + sb);
System.out.println(best);`,out:"8"}]}}),k.mc("pr-1303","moderate",{q:"Which statement about the maximum flow and the minimum cut of a network is always true?",c:["The two values are equal.","The flow is less than the cut.","The cut is made of the largest pipes.","The flow fills every pipe."],w:["This is the max-flow min-cut theorem. The flow cannot be more than any cut, and it reaches the smallest one.","They are equal, not just close.","A minimum cut has the least total capacity, not the largest pipes.","Pipes away from the minimum cut often have room left."]}),k.mc("pr-1304","difficult",{stem:"A network models the games left among other teams. Each unit of flow is one win given to a team, and the pipe out of each team has a capacity of the wins it may still get without passing the team in question.",q:"What does it mean if the maximum flow cannot use every game?",c:["Some team must pass the team in question, so it is eliminated.","Some games will be canceled, so the season cannot finish.","The team in question can still win if it wins all its games.","The network has a cycle, so the flow is not correct."],w:["There is no way to share out the wins and keep every team at or below the limit.","Every game is played and has a winner. The network shows that there is no room for all of the wins.","The capacities already assume it wins all of its games.","Cycles do not make a maximum flow wrong."]}),u.mc("pr-1401","easy",{stem:"The words CAR, CARD, CAT, and DOG are stored in a trie, with one node for each letter and an empty root.",q:"How many nodes are there, not counting the root?",c:["8","13","4","10"],mono:!0,w:["C, A, R, D, and T for the first three words, which share CA and CAR. Then D, O, G. That is 5 + 3.","This counts every letter of every word. Words that begin the same way share nodes.","This is the number of words.","CARD shares all of CAR, so it adds only one node."],v:{cases:[{run:`HashSet<String> p = new HashSet<String>();
for (String w : new String[] {"CAR", "CARD", "CAT", "DOG"}) for (int i = 1; i <= w.length(); i++) p.add(w.substring(0, i));
System.out.println(p.size());`,out:"8"}]}}),u.mc("pr-1402","moderate",{stem:"A search builds strings one letter at a time from a grid of letters. The string so far is `XQ`, and no word in the dictionary begins with `XQ`.",q:"What should the search do?",c:["Go back, because no longer string can be a word","Go on, because a longer string may be a word","Add `XQ` to the results and then go back","Start again from the first letter of the grid"],w:["Every longer string on this path begins with `XQ`. Stopping here is what makes the search fast enough.","A longer string would still begin with `XQ`.","`XQ` is not a word in the dictionary.","Only this path is a dead end. Others from the same start may work."]}),u.mc("pr-1403","moderate",{stem:"A recursive search marks a cell as used, visits its neighbors, and then returns.",q:"Why must it unmark the cell before it returns?",c:["Other paths may still use the cell.","The same path may use the cell twice.","Marked cells take up more memory.","The recursion would never reach a base case."],w:["A cell is off limits only while it is on the current path. Leaving it marked would hide paths that reach it another way.","The mark is there to stop exactly that.","The array of marks has the same size either way.","The search still ends. It would just miss words."]}),u.mc("pr-1404","difficult",{q:"What can a trie do quickly that a `HashSet<String>` cannot?",c:["Tell whether any stored word begins with a given prefix","Tell whether a given word is stored in it","Add a new word without storing it twice","Tell how many words are stored in it"],w:["The trie follows the prefix one letter at a time. A hash set would have to look through its words.","Both do this quickly.","Both do this. Adding a word again changes nothing.","Both can keep a count."]}),u.out("pr-1405","moderate",{stem:"Consider the following method and code segment.",methods:`public static void build(String path, String left)
{
    if (path.length() == 2)
    {
        System.out.print(path + " ");
        return;
    }
    for (int i = 0; i < left.length(); i++)
    {
        build(path + left.substring(i, i + 1), left.substring(0, i) + left.substring(i + 1));
    }
}`,code:'build("", "ABC");',a:"AB AC BA BC CA CB",w:"Each call uses one letter and passes on the rest, so no letter is used twice. The path stops at two letters."}),p.mc("pr-1501","easy",{stem:"Move-to-front starts with the list A, B, C, D. For each letter it writes the letter's position in the list, starting from 0, and then moves the letter to the front.",q:"What is written for `CCCA`?",c:["2 0 0 1","2 2 2 0","2 0 0 0","3 1 1 2"],mono:!0,w:["C is at 2 and moves to the front, so the next two are 0. A was pushed to position 1.","This never moves C to the front.","After C moves to the front, A is at 1, not 0.","Positions start from 0, not 1."],v:{cases:[{run:`String l = "ABCD";
for (char c : "CCCA".toCharArray()) { int i = l.indexOf(c); System.out.print(i + " "); l = c + l.substring(0, i) + l.substring(i + 1); }`,out:"2 0 0 1"}]}}),p.mc("pr-1502","moderate",{q:"Why is a file easier to compress after steps that bring the same letters together and turn runs into small numbers?",c:["A few values become very common, and they get short codes.","The file has fewer characters after those steps.","Every value becomes equally common.","The letters end up in alphabetical order."],w:["Huffman coding gives short codes to common values. The more uneven the counts, the more it saves.","Those steps keep about the same number of characters. The saving comes from the coding step.","Equal counts are the worst case for Huffman coding.","They are grouped by what comes next to them. Alphabetical order alone could not be undone."]}),p.mc("pr-1503","moderate",{stem:"The circular suffixes of a string are all the strings made by moving letters from the front to the back. For `TOP` they are TOP, OPT, and PTO.",q:"In sorted order, what are the last letters of the circular suffixes of `TOP`?",c:["T O P","O P T","P T O","T P O"],mono:!0,w:["Sorted, they are OPT, PTO, TOP. The last letters are T, O, P.","These are the first letters of the sorted suffixes.","These are the last letters in the order the suffixes were made.","PTO ends in O and comes second, so O is in the middle."],v:{cases:[{run:`String[] s = {"TOP", "OPT", "PTO"};
Arrays.sort(s);
for (String x : s) System.out.print(x.charAt(2) + " ");`,out:"T O P"}]}}),p.mc("pr-1504","difficult",{stem:"A string has 1,000,000 characters. A program must sort its circular suffixes.",q:"Why should it sort starting positions, not the suffixes themselves?",c:["The suffixes together would hold 10\xB9\xB2 characters.","Strings cannot be compared in Java.","Two circular suffixes always tie.","Numbers sort in a different order from strings."],w:["There are a million suffixes of a million characters each. A starting position says the same thing in one `int`.","`compareTo` compares strings. The trouble is making so many of them.","Most differ within a few characters.","The positions are sorted by the suffixes they stand for, not as numbers."]}),p.mc("pr-1505","moderate",{stem:"In a Huffman code, A is `0`, B is `10`, and C is `11`.",q:"Which message does `0101100` stand for?",c:["A B C A A","A B A C A","B B C A","A C B A A"],mono:!0,w:["0 is A, 10 is B, 11 is C, and then 0 and 0. No code is the start of another, so there is only one way to read it.","After `0 10` the next bits are `11`, which is C.","The first bit is 0, which is A.","After the first 0 come `10`, which is B."],v:{cases:[{run:`String s = "0101100", c = "";
for (char b : s.toCharArray()) { c += b; if (c.equals("0")) { System.out.print("A "); c = ""; } else if (c.equals("10")) { System.out.print("B "); c = ""; } else if (c.equals("11")) { System.out.print("C "); c = ""; } }`,out:"A B C A A"}]}})];var Q={},F={p4:["ds-17","ds-20","ds-21","ds-22","ds-23","ds-24","ds-25","ds-f3"],p5:["ds-02","ds-26","ds-27","ds-28"],p6:["ds-01"],p7:["ds-05","ds-06","ds-07","ds-08","ds-09","ds-10","ds-11","ds-12","ds-13","ds-14","ds-15","ds-16","ds-f1","ds-f2"],p8:["ds-03","ds-04","ds-18","ds-19"],p11:["ds-29","ds-30","ds-31","ds-32","ds-33","ds-34","ds-36"],p12:["ds-35"]},G=Object.fromEntries(Object.entries(F).flatMap(([e,s])=>s.map(t=>[t,e]))),V=[...M.map(e=>({...e,skill:G[e.id]})),...z].map(e=>Q[e.skill]?{...e,opens:Q[e.skill]}:e).sort((e,s)=>+e.skill.slice(1)-+s.skill.slice(1)),ee={id:"dsa",course:"Post AP I",title:"Data Structures and Algorithms",dates:[...I.map(({name:e,date:s,note:t})=>({name:e+(t?` (${t.toLowerCase()})`:""),date:s})),...S.filter(e=>x[e.n]).map(e=>({name:`Project ${e.n}: ${e.title}`,date:x[e.n]}))],lang:"java",typeNames:{mcq:"Multiple choice",output:"Type the output",code:"Free response"},focus:[{id:"g1",name:"Trees and heaps (4, 5)",skills:["p4","p5"]},{id:"g2",name:"Union-find, queues, sorting (6, 7, 8)",skills:["p6","p7","p8"]},{id:"g3",name:"Search (9, 10)",skills:["p9","p10"]},{id:"g4",name:"Graphs (11, 12, 13)",skills:["p11","p12","p13"]},{id:"g5",name:"Strings (14, 15)",skills:["p14","p15"]},{id:"fr",name:"Free response",types:["code"],size:3}],skills:S.map(e=>({id:"p"+e.n,name:`${e.n}. ${e.title}`,from:e.topic,short:e.title})),items:V};export{ee as default};
