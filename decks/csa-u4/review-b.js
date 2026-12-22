// AP CSA review bank, Unit 4 part B: ArrayList, topics 4.7 to 4.10. All items are new; none is on a practice form.
import { maker } from "../item.js";
const { mc, out } = maker(() => "arraylist");
const NOTE = "One point for each row. Award a row for what the code does; ignore small typing slips that do not change the logic.";
const PLANT = `class Plant
{
    private String name;
    private int days;

    public Plant(String n, int d)
    {
        name = n;
        days = d;
    }

    public String getName()
    {
        return name;
    }

    public int getDays()
    {
        return days;
    }
}`;
const GARDEN = `public static ArrayList<String> takeThirsty(ArrayList<Plant> plants, int limit)
{
    ArrayList<String> names = new ArrayList<String>();
    int i = 0;
    while (i < plants.size())
    {
        if (plants.get(i).getDays() > limit)
        {
            names.add(plants.get(i).getName());
            plants.remove(i);
        }
        else
        {
            i++;
        }
    }
    return names;
}`;

export default [
  // ---------- 4.7 Wrapper classes ----------
  mc("u4r-23", "4.7", "easy", {
    q: "Which declaration makes an empty list that can hold whole numbers?",
    c: ["`ArrayList<Integer> list = new ArrayList<Integer>();`", "`ArrayList<int> list = new ArrayList<int>();`", "`ArrayList<Integer> list = new Integer[0];`", "`Integer list = new ArrayList<Integer>();`"],
    w: ["An `ArrayList` holds objects, so the type in the brackets is the wrapper class `Integer`.",
      "`int` is a primitive type and cannot go in the brackets.",
      "`new Integer[0]` makes an array, which is a different type from an `ArrayList`.",
      "The variable must have the list's type, not the type of one element."],
    v: { cases: [{ run: "ArrayList<Integer> list = new ArrayList<Integer>();\nSystem.out.println(list.size());", out: "0" }, { run: "ArrayList<int> list = new ArrayList<int>();", error: "unexpected type" }, { run: "ArrayList<Integer> list = new Integer[0];", error: "incompatible types" }] } }),
  out("u4r-24", "4.7", "moderate", {
    code: `ArrayList<Integer> dips = new ArrayList<Integer>();
dips.add(Integer.parseInt("12"));
dips.add(5);
int sum = dips.get(0) + dips.get(1);
System.out.println(sum + " " + dips.get(0) + dips.get(1));`,
    a: "17 125",
    w: "`parseInt` gives the `int` 12, and Java wraps and unwraps the values as needed, so `sum` is 17. After the `String` `\" \"`, each `+` joins text, so 12 and 5 are written side by side." }),

  // ---------- 4.8 Methods ----------
  out("u4r-25", "4.8", "easy", {
    code: `ArrayList<String> line = new ArrayList<String>();
line.add("Ivy");
line.add("Sam");
line.add(1, "Kai");
line.set(0, "Noa");
System.out.println(line);`,
    a: "[Noa, Kai, Sam]",
    w: "`add(1, \"Kai\")` moves Sam to index 2. `set(0, \"Noa\")` replaces Ivy, so the size stays 3." }),
  mc("u4r-26", "4.8", "moderate", {
    code: `ArrayList<String> bag = new ArrayList<String>();
bag.add("rope");
bag.add("map");
bag.add("lamp");
String x = bag.remove(0);
String y = bag.set(0, "key");
System.out.println(x + " " + y + " " + bag.size());`,
    c: ["rope map 2", "rope key 2", "rope rope 3", "map key 2"], mono: true,
    w: ["`remove(0)` returns rope and moves map to index 0. `set(0, \"key\")` returns the element it replaced, map.",
      "`set` returns the old element, not the new one.",
      "`remove` takes the element out, so the size drops to 2 and index 0 holds map.",
      "`remove(0)` returns the element that was at index 0 when it was called, rope."],
    v: "rope map 2" }),
  mc("u4r-27", "4.8", "moderate", {
    code: `ArrayList<Integer> n = new ArrayList<Integer>();
n.add(10);
n.add(20);
n.add(2, 30);
n.add(4, 40);
System.out.println(n);`,
    q: "What is the result of executing the code segment?",
    c: ["An IndexOutOfBoundsException is thrown by `n.add(4, 40)`.", "An IndexOutOfBoundsException is thrown by `n.add(2, 30)`.", "`[10, 20, 30, 40]` is printed.", "`[10, 20, 30, null, 40]` is printed."],
    w: ["The size is 3 at that point, so the index may be 0 to 3. Index 4 would leave a hole.",
      "The size is 2, and adding at index 2 puts the element at the end, which is allowed.",
      "This would need `n.add(3, 40)` or `n.add(40)`.",
      "An `ArrayList` never fills in missing places. It throws an exception."],
    v: { throws: "IndexOutOfBoundsException" } }),
  mc("u4r-28", "4.8", "difficult", {
    stem: "The list `marks` is an `ArrayList<Integer>` that holds `[3, 1, 2, 1]`.",
    code: `marks.remove(1);
marks.remove(1);
System.out.println(marks);`,
    c: ["`[3, 1]`", "`[3, 2]`", "`[3, 2, 1]`", "`[2, 1]`"], mono: true,
    w: ["An `int` argument is an index. The first call removes the 1 at index 1, giving `[3, 2, 1]`. The second removes the 2 that moved into index 1.",
      "This would be the result if the calls removed the value 1 twice. `remove` with an `int` uses it as an index.",
      "This is the list after the first call only.",
      "Index 0 is never removed, so 3 stays."],
    v: { cases: [{ run: "ArrayList<Integer> marks = new ArrayList<Integer>();\nmarks.add(3); marks.add(1); marks.add(2); marks.add(1);\nmarks.remove(1);\nmarks.remove(1);\nSystem.out.println(marks);", out: "[3, 1]" }] } }),
  out("u4r-29", "4.8", "moderate", {
    code: `ArrayList<String> a = new ArrayList<String>();
a.add("fig");
ArrayList<String> b = a;
b.add("plum");
a.remove(0);
System.out.println(b.size() + " " + b.get(0));`,
    a: "1 plum",
    w: "`b = a` copies the reference, so there is one list with two names. It gains plum, then loses fig." }),

  // ---------- 4.9 Traversals ----------
  mc("u4r-30", "4.9", "moderate", {
    stem: "The list `w` is an `ArrayList<String>` that holds `[\"sun\", \"sea\", \"sky\", \"air\"]`. The code segment is intended to remove every word that starts with `s`.",
    code: `for (int i = 0; i < w.size(); i++)
{
    if (w.get(i).substring(0, 1).equals("s"))
    {
        w.remove(i);
    }
}
System.out.println(w);`,
    c: ["`[sea, air]`", "`[air]`", "`[sun, sky, air]`", "`[sky, air]`"], mono: true,
    w: ["After `sun` is removed, `sea` moves to index 0, but `i` goes on to 1, so `sea` is never checked. Then `sky`, now at index 1, is removed.",
      "This is the intended result. It needs `i--` after the removal, or a loop from the back.",
      "`sun` is at index 0 and is checked first, so it is removed.",
      "`sky` is at index 1 on the second pass, so it is checked and removed."],
    v: { cases: [{ run: "ArrayList<String> w = new ArrayList<String>();\nw.add(\"sun\"); w.add(\"sea\"); w.add(\"sky\"); w.add(\"air\");\nfor (int i = 0; i < w.size(); i++) { if (w.get(i).substring(0, 1).equals(\"s\")) { w.remove(i); } }\nSystem.out.println(w);", out: "[sea, air]" }] } }),
  mc("u4r-31", "4.9", "moderate", {
    stem: "The list `temps` is an `ArrayList<Integer>`. A code segment must remove every element below 0, wherever such elements are, including next to each other.",
    q: "Which loop works with the body `if (temps.get(i) < 0) { temps.remove(i); }`?",
    c: ["`for (int i = temps.size() - 1; i >= 0; i--)`", "`for (int i = 0; i < temps.size(); i++)`", "`for (int i = temps.size(); i > 0; i--)`", "`for (int i = 0; i < temps.size() - 1; i++)`"],
    w: ["Going from the back, a removal moves only elements that were already checked.",
      "After a removal the next element moves into index `i`, and `i++` steps over it.",
      "The first pass uses index `temps.size()`, which does not exist.",
      "This skips after a removal, and it never checks the last element."],
    v: { cases: [{ run: "ArrayList<Integer> temps = new ArrayList<Integer>();\nfor (int x : new int[] {-1, -2, 4, -3, -5}) temps.add(x);\nfor (int i = temps.size() - 1; i >= 0; i--) if (temps.get(i) < 0) { temps.remove(i); }\nSystem.out.println(temps);", out: "[4]" }, { run: "ArrayList<Integer> temps = new ArrayList<Integer>();\nfor (int x : new int[] {-1, -2, 4, -3, -5}) temps.add(x);\nfor (int i = 0; i < temps.size(); i++) if (temps.get(i) < 0) { temps.remove(i); }\nSystem.out.println(temps);", out: "[-2, 4, -5]" }] } }),
  mc("u4r-32", "4.9", "difficult", {
    stem: "The list `codes` is an `ArrayList<String>` that holds `[\"a\", \"b\", \"c\", \"d\"]`.",
    code: `for (String s : codes)
{
    if (s.equals("b"))
    {
        codes.remove(s);
    }
}`,
    q: "What is the result of executing the code segment?",
    c: ["A ConcurrentModificationException is thrown.", "The list becomes `[a, c, d]`.", "The list does not change.", "An IndexOutOfBoundsException is thrown."],
    w: ["An enhanced `for` loop does not allow the list to gain or lose elements while the loop is going. The next pass finds the change and stops the program.",
      "The element does leave the list, but the program stops with an exception on the next pass.",
      "`remove` changes the list itself, not a copy.",
      "The enhanced `for` loop uses no index, so this is not the exception thrown."],
    v: { cases: [{ run: "ArrayList<String> codes = new ArrayList<String>();\ncodes.add(\"a\"); codes.add(\"b\"); codes.add(\"c\"); codes.add(\"d\");\nfor (String s : codes) { if (s.equals(\"b\")) { codes.remove(s); } }", throws: "ConcurrentModificationException" }] } }),
  out("u4r-33", "4.9", "moderate", {
    code: `ArrayList<Integer> k = new ArrayList<Integer>();
for (int i = 1; i <= 4; i++)
{
    k.add(0, i * i);
}
for (int i = 0; i < k.size(); i++)
{
    k.set(i, k.get(i) - i);
}
System.out.println(k);`,
    a: "[16, 8, 2, -2]",
    w: "Adding at index 0 puts each new square in front, so the list is `[16, 9, 4, 1]`. Then 0, 1, 2, and 3 are subtracted in turn." }),

  // ---------- 4.10 Algorithms ----------
  mc("u4r-34", "4.10", "moderate", {
    stem: "The method is intended to return a new list with the elements of `a` in reverse order and to leave `a` unchanged.",
    methods: `public static ArrayList<String> flip(ArrayList<String> a)
{
    ArrayList<String> r = new ArrayList<String>();
    for (String s : a)
    {
        /* missing statement */
    }
    return r;
}`,
    q: "Which statement should replace `/* missing statement */`?",
    c: ["`r.add(0, s);`", "`r.add(s);`", "`r.set(0, s);`", "`r.add(r.size(), s);`"],
    w: ["Each element goes in front of those before it, so the last one ends up first.",
      "Adding at the end keeps the original order.",
      "`r` starts empty, so there is no element at index 0 to replace. An exception is thrown.",
      "Index `r.size()` is the end of the list, so this is the same as `r.add(s)`."],
    v: { cases: [{ run: "ArrayList<String> r = new ArrayList<String>();\nfor (String s : new String[] {\"x\", \"y\", \"z\"}) r.add(0, s);\nSystem.out.println(r);", out: "[z, y, x]" }, { run: "ArrayList<String> r = new ArrayList<String>();\nr.set(0, \"x\");", throws: "IndexOutOfBoundsException" }] } }),
  out("u4r-35", "4.10", "difficult", {
    code: `int[] deck = {4, 9, 6, 1};
ArrayList<Integer> hand = new ArrayList<Integer>();
for (int card : deck)
{
    int i = 0;
    while (i < hand.size() && hand.get(i) < card)
    {
        i++;
    }
    hand.add(i, card);
    System.out.println(hand);
}`,
    a: "[4]\n[4, 9]\n[4, 6, 9]\n[1, 4, 6, 9]",
    w: "The `while` loop finds the first element that is not smaller than the card, and the card goes in at that index. The list is in order after every pass." }),
  mc("u4r-36", "4.10", "moderate", {
    stem: "The `Plant` class has the accessors `String getName()` and `int getDays()`. The list `plants` is an `ArrayList<Plant>` with at least one element.",
    q: "Which expression is the name of the last plant in the list?",
    c: ["`plants.get(plants.size() - 1).getName()`", "`plants.get(plants.size()).getName()`", "`plants.getName(plants.size() - 1)`", "`plants[plants.size() - 1].getName()`"],
    w: ["`get` returns the `Plant` at the last index, and `getName` is called on it.",
      "The last index is one less than the size, so this throws an exception.",
      "`getName` is a method of `Plant`, not of the list.",
      "Square brackets work on arrays. A list uses `get`."],
    v: { classes: PLANT, cases: [{ run: "ArrayList<Plant> plants = new ArrayList<Plant>();\nplants.add(new Plant(\"fern\", 3)); plants.add(new Plant(\"moss\", 1));\nSystem.out.println(plants.get(plants.size() - 1).getName());", out: "moss" }, { run: "ArrayList<Plant> plants = new ArrayList<Plant>();\nString s = plants[plants.size() - 1].getName();", error: "array required" }] } }),
  mc("u4r-37", "4.10", "difficult", {
    stem: "The method `noneShared` is intended to return `true` when no `String` appears in both lists, and `false` otherwise.",
    methods: `public static boolean noneShared(ArrayList<String> a, ArrayList<String> b)
{
    for (String x : a)
    {
        for (String y : b)
        {
            if (!x.equals(y))
            {
                return true;
            }
        }
    }
    return false;
}`,
    q: "Which best describes the error?",
    c: ["It returns `true` at the first pair that differs, without checking the rest.", "It returns `false` at the first pair that matches, without checking the rest.", "It compares each `String` with itself, so some pair always matches.", "It stops at the end of the shorter list, so some pairs are missed."],
    w: ["One different pair does not show that all pairs differ. The method should return `false` when a pair matches, and `true` after both loops.",
      "Returning `false` at a match would be right. The code does the opposite.",
      "`x` comes from one list and `y` from the other.",
      "The nested loops would visit every pair if nothing returned early."],
    v: { cases: [{ methods: "public static boolean noneShared(ArrayList<String> a, ArrayList<String> b) { for (String x : a) { for (String y : b) { if (!x.equals(y)) { return true; } } } return false; }", run: "ArrayList<String> a = new ArrayList<String>(); a.add(\"p\"); a.add(\"q\");\nSystem.out.println(noneShared(a, a));", out: "true" }] } }),

  // ---------- free response ----------
  { id: "u4r-f3", skill: "arraylist", type: "code", topic: "4.10", title: "Thirsty plants",
    prompt: "The `Plant` class is shown. `getDays` returns how many days it has been since the plant was watered.\n\nWrite the static method `takeThirsty`. It removes from `plants` every plant whose days since watering are more than `limit`, and returns a new list of the names of the plants removed, in the order they were in. The plants that stay keep their order.",
    given: PLANT + `

/** Removes each plant with more than limit days and returns the names removed. */
public static ArrayList<String> takeThirsty(ArrayList<Plant> plants, int limit)`,
    sample: "plants: fern 5, moss 1, ivy 6, aloe 9, mint 2     limit: 4\nreturns [fern, ivy, aloe]\nplants is now: moss 1, mint 2",
    rows: [
      { name: "New list of names", earns: "Creates an empty `ArrayList<String>`." },
      { name: "Visits every plant", earns: "Checks each plant in `plants` with no index out of bounds." },
      { name: "The test", earns: "Uses `getDays()` and `>` with `limit`, so a plant at exactly the limit stays." },
      { name: "Collects the name", earns: "Adds `getName()` of each plant removed, and does so before it is removed or from the value `remove` returns." },
      { name: "Removes the plant", earns: "Calls `remove` on `plants` for each plant that passes the test." },
      { name: "Skips no one", earns: "Handles two thirsty plants in a row: the index does not move after a removal, or the loop goes from the back." },
      { name: "Order and return", earns: "Returns the list of names in their original order. A loop from the back must add at index 0." },
    ], notes: NOTE + " Removing inside an enhanced `for` loop loses rows 5 and 6.", solution: GARDEN,
    verify: { classes: PLANT, cases: [{ methods: GARDEN, run: "ArrayList<Plant> p = new ArrayList<Plant>();\np.add(new Plant(\"fern\", 5)); p.add(new Plant(\"moss\", 1)); p.add(new Plant(\"ivy\", 6)); p.add(new Plant(\"aloe\", 9)); p.add(new Plant(\"mint\", 2));\nSystem.out.println(takeThirsty(p, 4));\nfor (Plant x : p) System.out.print(x.getName() + \" \" + x.getDays() + \" \");\nSystem.out.println(takeThirsty(p, 2));", out: "[fern, ivy, aloe]\nmoss 1 mint 2 []" }] } },
];
