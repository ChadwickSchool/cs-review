// AP CSA review bank, Unit 4 part A: data (4.1, 4.2, 4.6) and arrays (4.3 to 4.5). All items are new; none is on a practice form.
import { maker } from "../item.js";
const { mc, out } = maker((t) => ({ "4.1": "files", "4.2": "files", "4.6": "files" }[t] || "arrays"));
const NOTE = "One point for each row. Award a row for what the code does; ignore small typing slips that do not change the logic.";
const DRY = `public static int longestDry(double[] rain)
{
    int longest = 0;
    int run = 0;
    for (int i = 0; i < rain.length; i++)
    {
        if (rain[i] == 0.0)
        {
            run++;
            if (run > longest)
            {
                longest = run;
            }
        }
        else
        {
            run = 0;
        }
    }
    return longest;
}`;
const GAPS = `public static int[] getGaps(int[] marks)
{
    int[] gaps = new int[marks.length - 1];
    for (int i = 0; i < gaps.length; i++)
    {
        gaps[i] = marks[i + 1] - marks[i];
    }
    return gaps;
}

public static boolean isEven(int[] marks)
{
    int[] gaps = getGaps(marks);
    for (int g : gaps)
    {
        if (g != gaps[0])
        {
            return false;
        }
    }
    return true;
}`;

export default [
  // ---------- 4.1 Ethics of data collection ----------
  mc("u4r-01", "4.1", "easy", {
    stem: "A school club puts a sign-up form online. The form asks for a first name, a favorite snack, a home address, and a T-shirt size. The club only needs to order snacks and shirts.",
    q: "Which change best protects the people who sign up?",
    c: ["Stop asking for the home address.", "Ask for a last name as well as a first name.", "Post the answers so that members can check them.", "Keep every form in case the club needs it later."],
    w: ["The club has no use for the address, and it could be used to find a person. Data that is never collected cannot leak.",
      "This collects more personal data than before, not less.",
      "Posting the answers shows everyone's address to anyone who looks.",
      "Data kept without a reason is a risk with no benefit."] }),
  mc("u4r-02", "4.1", "moderate", {
    stem: "A program learns to pick out good singers from recordings. Nearly all of the recordings used to build it are of adults. It gives low scores to most children, including strong singers.",
    q: "What is the most likely cause?",
    c: ["The data set does not represent the people being scored.", "The program has too many recordings to work through.", "The recordings were stored without a password.", "The children did not give permission to be recorded."],
    w: ["This is bias in the data. The program learned what good adult singing sounds like and applies it to everyone.",
      "More recordings usually help. The trouble is which ones, not how many.",
      "Security matters, but it does not change the scores.",
      "Permission matters too, but it does not explain why strong singers score low."] }),
  // ---------- 4.2 Data sets ----------
  mc("u4r-03", "4.2", "moderate", {
    stem: "A bike shop has this data for each rental: the date, the bike's number, the minutes rented, and the price paid.",
    q: "Which question can NOT be answered with this data alone?",
    c: ["How many different people rented a bike?", "Which bike was rented for the most minutes?", "On which date did the shop earn the most?", "What is the average price of a rental?"],
    w: ["Nothing in the data says who rented. Two rentals may be one person or two.",
      "Add the minutes for each bike number and find the largest sum.",
      "Add the prices for each date and find the largest sum.",
      "Add the prices and divide by the number of rentals."] }),
  mc("u4r-04", "4.2", "moderate", {
    stem: "The table is part of a data set about a week at a pool. A program must find the day with the fewest swimmers for each lifeguard.\n\n- Mon, 40 swimmers, lifeguard Ito\n- Tue, 25 swimmers, lifeguard Cruz\n- Wed, 31 swimmers, lifeguard Ito\n- Thu, 28 swimmers, lifeguard Cruz",
    q: "Which plan works for data sets of any size with these columns?",
    c: ["For each lifeguard, look only at that lifeguard's rows and keep the smallest count seen.", "Find the smallest count in the whole data set and report that row's day for everyone.", "For each lifeguard, add the counts in that lifeguard's rows and report the sum.", "Sort the rows by day and report the first row found for each lifeguard."],
    w: ["The question is asked once per lifeguard, so the rows are filtered first and the minimum is found within them.",
      "That gives one answer, Tuesday. It is not a day Ito worked.",
      "A sum tells how many swimmers in all, not which day had the fewest.",
      "The first row by day is the earliest day. It has nothing to do with the count."] }),

  // ---------- 4.3 Creation and access ----------
  out("u4r-05", "4.3", "easy", {
    code: `int[] oars = new int[4];
oars[1] = 6;
oars[3] = oars[1] + oars.length;
System.out.println(oars[0] + " " + oars[3]);`,
    a: "0 10",
    w: "A new `int` array is filled with 0, so `oars[0]` is 0. The length is 4, so `oars[3]` gets 6 + 4." }),
  mc("u4r-06", "4.3", "easy", {
    code: `String[] days = {"Mon", "Tue", "Wed"};
System.out.println(days[days.length]);`,
    q: "What is the result of executing the code segment?",
    c: ["An ArrayIndexOutOfBoundsException is thrown.", "`Wed` is printed.", "`null` is printed.", "`3` is printed."],
    w: ["The length is 3 and the last index is 2. Index 3 does not exist.",
      "`Wed` is at `days.length - 1`.",
      "Java does not return `null` for a missing index. It throws an exception.",
      "`days.length` is 3, but here it is used as an index, not printed."],
    v: { throws: "ArrayIndexOutOfBoundsException" } }),
  mc("u4r-07", "4.3", "moderate", {
    code: `int[] a = {3, 5, 8};
int[] b = a;
b[0] = 9;
a = new int[] {1, 1, 1};
System.out.println(a[0] + " " + b[0]);`,
    c: ["1 9", "9 9", "1 3", "1 1"], mono: true,
    w: ["`b = a` makes both names refer to one array, so `b[0] = 9` changes it. Then `a` is pointed at a new array, and `b` still has the old one.",
      "`a` no longer refers to the array that was changed.",
      "`b[0]` was changed to 9 before `a` was reassigned.",
      "Reassigning `a` does not move `b`. They are two variables."],
    v: "1 9" }),
  mc("u4r-08", "4.3", "difficult", {
    code: `String[] crew = new String[3];
crew[0] = "Ada";
int letters = 0;
for (int i = 0; i < crew.length; i++)
{
    letters += crew[i].length();
}
System.out.println(letters);`,
    q: "What is the result of executing the code segment?",
    c: ["A NullPointerException is thrown when `i` is 1.", "An ArrayIndexOutOfBoundsException is thrown when `i` is 3.", "`3` is printed, because empty places add 0.", "`11` is printed, because `null` has 4 letters."],
    w: ["The places never filled hold `null`. Calling `length()` on `null` throws the exception.",
      "The loop stops before 3, so every index is valid.",
      "An unfilled place holds `null`, not an empty `String`.",
      "`null` is not text. It is the absence of an object."],
    v: { throws: "NullPointerException" } }),
  out("u4r-09", "4.3", "moderate", {
    code: `int[] map = {2, 0, 3, 1};
int at = 0;
for (int step = 0; step < 3; step++)
{
    at = map[at];
    System.out.print(at + " ");
}`,
    a: "2 3 1",
    w: "Each value is used as the next index: `map[0]` is 2, `map[2]` is 3, `map[3]` is 1." }),

  // ---------- 4.4 Traversals ----------
  mc("u4r-10", "4.4", "moderate", {
    code: `int[] tips = {4, 7, 2};
for (int t : tips)
{
    t = t * 10;
}
System.out.println(tips[0] + tips[1] + tips[2]);`,
    c: ["13", "130", "0", "4720"], mono: true,
    w: ["`t` is a copy of each element. Changing the copy does not change the array, so the sum is 4 + 7 + 2.",
      "This needs an indexed loop with `tips[i] = tips[i] * 10;`.",
      "Nothing sets the elements to 0.",
      "The `+` here adds three `int` values. No `String` is involved."],
    v: "13" }),
  out("u4r-11", "4.4", "moderate", {
    code: `int[] sand = {5, 1, 4, 2, 6};
int total = 0;
for (int i = sand.length - 1; i >= 0; i -= 2)
{
    total += sand[i];
}
System.out.println(total);`,
    a: "15",
    w: "The loop visits indexes 4, 2, and 0, and adds 6 + 4 + 5." }),
  mc("u4r-12", "4.4", "moderate", {
    stem: "The array `heights` holds at least two `int` values. A code segment must print each element except the last.",
    q: "Which loop header works with the body `System.out.println(heights[i]);`?",
    c: ["`for (int i = 0; i < heights.length - 1; i++)`", "`for (int i = 0; i <= heights.length - 1; i++)`", "`for (int i = 1; i < heights.length; i++)`", "`for (int i = 0; i < heights.length; i++)`"],
    w: ["The last index visited is `heights.length - 2`, one before the end.",
      "This visits `heights.length - 1`, which is the last element.",
      "This skips the first element, not the last.",
      "This is the usual full traversal, so the last element is printed too."],
    v: { cases: [{ run: "int[] heights = {3, 8, 5};\nfor (int i = 0; i < heights.length - 1; i++) System.out.println(heights[i]);", out: "3\n8" }] } }),
  mc("u4r-13", "4.4", "difficult", {
    stem: "The following code segment is intended to add 1 to every element that is smaller than the element after it. The comparison should use the original values.",
    code: `int[] v = {1, 2, 3, 3};
for (int i = 0; i < v.length; i++)
{
    if (v[i] < v[i + 1])
    {
        v[i]++;
    }
}`,
    q: "What is wrong with the code segment?",
    c: ["The last pass reads past the end of the array.", "The first pass reads the element before index 0.", "The change to `v[i]` is lost after each pass.", "The loop body never runs for this array."],
    w: ["When `i` is 3, `v[i + 1]` is `v[4]`, which does not exist. The loop has to stop at `v.length - 1`.",
      "The code looks ahead with `i + 1`, never behind.",
      "`v[i]++` changes the array itself. Only an enhanced `for` variable is a copy.",
      "The body runs for `i` from 0. The first two passes add 1."],
    v: { throws: "ArrayIndexOutOfBoundsException" } }),

  // ---------- 4.5 Algorithms ----------
  mc("u4r-14", "4.5", "moderate", {
    methods: `public static int mystery(int[] a)
{
    int spot = 0;
    for (int i = 1; i < a.length; i++)
    {
        if (a[i] >= a[spot])
        {
            spot = i;
        }
    }
    return spot;
}`,
    stem: "Consider the following method. The array `a` has at least one element.",
    q: "Which best describes what the method returns?",
    c: ["The index of the last place where the largest value appears", "The index of the first place where the largest value appears", "The largest value in the array", "The number of times the largest value appears"],
    w: ["`spot` holds an index, and `>=` moves it to a later element that ties the largest so far.",
      "This would need `>`, which leaves `spot` alone in a tie.",
      "The method returns `spot`, an index. The value would be `a[spot]`.",
      "Nothing in the method counts."],
    v: { cases: [{ methods: "public static int mystery(int[] a) { int spot = 0; for (int i = 1; i < a.length; i++) { if (a[i] >= a[spot]) { spot = i; } } return spot; }", run: "System.out.println(mystery(new int[] {4, 9, 2, 9, 1}));", out: "3" }] } }),
  out("u4r-15", "4.5", "moderate", {
    code: `int[] q = {1, 2, 3, 4};
int last = q[q.length - 1];
for (int i = q.length - 1; i > 0; i--)
{
    q[i] = q[i - 1];
}
q[0] = last;
for (int n : q)
{
    System.out.print(n);
}`,
    a: "4123",
    w: "The loop goes from the back, so each element is copied before it is overwritten. Every value moves one place right, and the saved last value goes to the front." }),
  mc("u4r-16", "4.5", "difficult", {
    stem: "The following code segment is intended to move each element one place to the right.",
    code: `int[] q = {1, 2, 3, 4};
for (int i = 1; i < q.length; i++)
{
    q[i] = q[i - 1];
}
System.out.println(q[1] + " " + q[2] + " " + q[3]);`,
    c: ["1 1 1", "1 2 3", "2 3 4", "4 4 4"], mono: true,
    w: ["`q[1]` becomes 1, and then that new 1 is copied into `q[2]`, and so on. The old values are gone before they can be moved.",
      "This is the result of a correct shift, which goes from the back to the front.",
      "The elements do change. Each pass overwrites one.",
      "The value copied along is the first one, not the last."],
    v: "1 1 1" }),
  mc("u4r-17", "4.5", "moderate", {
    stem: "The method `allPositive` is intended to return `true` when every element of `a` is above 0.",
    methods: `public static boolean allPositive(int[] a)
{
    for (int n : a)
    {
        if (n > 0)
        {
            return true;
        }
    }
    return false;
}`,
    q: "For which array does the method return the wrong value?",
    c: ["`{6, -2, 5}`", "`{6, 2, 5}`", "`{-6, -2, -5}`", "`{0, 0, 0}`"], mono: true,
    w: ["The method returns `true` at the first positive element, 6, and never sees -2.",
      "Every element is positive and the method returns `true`.",
      "No element is positive, so the loop ends and `false` is returned.",
      "0 is not above 0, so the loop ends and `false` is returned."],
    v: { cases: [{ methods: "public static boolean allPositive(int[] a) { for (int n : a) { if (n > 0) { return true; } } return false; }", run: "System.out.println(allPositive(new int[] {6, -2, 5}) + \" \" + allPositive(new int[] {6, 2, 5}) + \" \" + allPositive(new int[] {-6, -2, -5}) + \" \" + allPositive(new int[] {0, 0, 0}));", out: "true true false false" }] } }),
  mc("u4r-18", "4.5", "moderate", {
    stem: "The array `times` holds at least one race time, and every time is above 0. The following code segment is intended to print the fastest (smallest) time.",
    code: `int best = 0;
for (int t : times)
{
    if (t < best)
    {
        best = t;
    }
}
System.out.println(best);`,
    q: "Which change makes the code segment work as intended?",
    c: ["Start with `int best = times[0];`", "Start with `int best = times.length;`", "Change the condition to `t > best`", "Change the assignment to `t = best;`"],
    w: ["With `best` at 0, no time is ever smaller. A real element is a safe starting value.",
      "The length has nothing to do with the times. With 3 runners and times above 3, the answer would be 3.",
      "This finds the largest time, not the smallest.",
      "This changes only the loop variable, so `best` stays 0."],
    v: { cases: [{ run: "int[] times = {58, 51, 66};\nint best = times[0];\nfor (int t : times) { if (t < best) { best = t; } }\nSystem.out.println(best);\nbest = 0;\nfor (int t : times) { if (t < best) { best = t; } }\nSystem.out.println(best);", out: "51\n0" }] } }),
  out("u4r-19", "4.5", "difficult", {
    code: `int[] c = {3, 1, 3, 3, 1};
int pairs = 0;
for (int i = 0; i < c.length; i++)
{
    for (int j = i + 1; j < c.length; j++)
    {
        if (c[i] == c[j])
        {
            pairs++;
        }
    }
}
System.out.println(pairs);`,
    a: "4",
    w: "The three 3s make 3 pairs, and the two 1s make 1. Starting `j` at `i + 1` counts each pair once and never compares an element with itself." }),

  // ---------- 4.6 Text files ----------
  mc("u4r-20", "4.6", "moderate", {
    stem: "The file `trail.txt` has these two lines.\n\n`Pine Loop`\n`4`\n\nConsider the following code segment.",
    code: `Scanner in = new Scanner(new File("trail.txt"));
String a = in.next();
String b = in.nextLine();
int c = in.nextInt();
System.out.println(a + "," + b + "," + c);
in.close();`,
    c: ["`Pine, Loop,4`", "`Pine Loop,,4`", "`Pine,Loop,4`", "`Pine,4,4`"],
    w: ["`next` stops at the space after `Pine`. `nextLine` returns the rest of that line, and the rest begins with the space.",
      "`next` reads one word, not the whole line.",
      "`nextLine` does not skip the space in front of `Loop`.",
      "The rest of the first line has not been read yet, so `nextLine` returns it."],
    v: { files: { "trail.txt": "Pine Loop\n4\n" }, out: "Pine, Loop,4" } }),
  out("u4r-21", "4.6", "moderate", {
    stem: "The file `boxes.txt` has one line: `5 8 2 9`. Consider the following code segment.",
    code: `Scanner in = new Scanner(new File("boxes.txt"));
int total = 0;
while (in.hasNext())
{
    int n = in.nextInt();
    if (n > 4)
    {
        total += n;
    }
}
in.close();
System.out.println(total);`,
    a: "22",
    w: "The loop reads all four numbers and adds those above 4: 5 + 8 + 9.",
    v: { files: { "boxes.txt": "5 8 2 9\n" } } }),
  mc("u4r-22", "4.6", "moderate", {
    stem: "Each line of `birds.txt` holds a bird's name, a comma, and a count, as in `barn owl,3`. The variable `line` holds one line of the file.",
    q: "Which code segment stores the count in `n` for any such line?",
    c: ["`String[] p = line.split(\",\"); int n = Integer.parseInt(p[1]);`", "`String[] p = line.split(\" \"); int n = Integer.parseInt(p[1]);`", "`String[] p = line.split(\",\"); int n = p[1];`", "`String[] p = line.split(\",\"); int n = p.length;`"],
    w: ["Splitting at the comma gives the name and the count as text, and `parseInt` turns the text into an `int`.",
      "Splitting `barn owl,3` at the space gives `owl,3`, which is not a number.",
      "`p[1]` is a `String`, and it cannot be stored in an `int` without converting it.",
      "`p.length` is the number of parts, which is 2 for every line."],
    v: { cases: [{ run: "String line = \"barn owl,3\";\nString[] p = line.split(\",\"); int n = Integer.parseInt(p[1]);\nSystem.out.println(n);", out: "3" }, { run: "String line = \"barn owl,3\";\nString[] p = line.split(\" \"); int n = Integer.parseInt(p[1]);", throws: "NumberFormatException" }, { run: "String line = \"barn owl,3\";\nString[] p = line.split(\",\"); int n = p[1];", error: "incompatible types" }] } }),

  // ---------- free responses ----------
  { id: "u4r-f1", skill: "arrays", type: "code", topic: "4.5", title: "The dry spell",
    prompt: "The array `rain` holds the rainfall for each day of a season, in order. A dry spell is a run of days in a row with a rainfall of exactly 0.0.\n\nWrite the static method `longestDry`, which returns the length of the longest dry spell. If it rained every day, the method returns 0. The array is not changed.",
    given: "/** Returns the length of the longest run of 0.0 values in rain. */\npublic static int longestDry(double[] rain)",
    sample: "{0.0, 1.2, 0.0, 0.0, 0.3}    returns 2\n{0.5, 0.0, 0.0, 0.0}          returns 3\n{0.4, 2.0}                    returns 0",
    rows: [
      { name: "Visits every element", earns: "Goes through every day of `rain` with no index out of bounds." },
      { name: "Counts a dry day", earns: "Adds 1 to a count for the current run when the element is 0.0." },
      { name: "Ends a run", earns: "Sets the current run back to 0 on a day with rain." },
      { name: "Keeps the longest", earns: "Compares the current run with the longest so far and keeps the larger." },
      { name: "A run at the end counts", earns: "A dry spell that reaches the last day is included, as in the second example." },
      { name: "Returns the answer", earns: "Returns the longest length, and 0 when there is no dry day." },
    ], notes: NOTE, solution: DRY,
    verify: { cases: [{ methods: DRY, run: "System.out.println(longestDry(new double[] {0.0, 1.2, 0.0, 0.0, 0.3}));\nSystem.out.println(longestDry(new double[] {0.5, 0.0, 0.0, 0.0}));\nSystem.out.println(longestDry(new double[] {0.4, 2.0}));", out: "2\n3\n0" }] } },
  { id: "u4r-f2", skill: "arrays", type: "code", topic: "4.5", title: "Fence posts",
    prompt: "The array `marks` holds the positions of fence posts, in feet, from left to right. It has at least two elements.\n\n**(a)** Write the static method `getGaps`, which returns a new array with the distance between each post and the next. It has one element fewer than `marks`.\n\n**(b)** Write the static method `isEven`, which returns `true` when all of the gaps are the same, and `false` otherwise. Call `getGaps`. Assume it works as described, whatever you wrote in part (a).",
    given: "public static int[] getGaps(int[] marks)\n\npublic static boolean isEven(int[] marks)",
    sample: "getGaps({2, 10, 18, 25})    returns {8, 8, 7}\nisEven({2, 10, 18, 25})     returns false\nisEven({0, 6, 12, 18})      returns true",
    rows: [
      { name: "(a) New array", earns: "Creates an `int` array of length `marks.length - 1`." },
      { name: "(a) Loop bounds", earns: "Fills every element of the new array with no index out of bounds." },
      { name: "(a) Each gap", earns: "Stores the later mark minus the earlier one at the right index." },
      { name: "(a) Returns the array", earns: "Returns the new array and leaves `marks` unchanged." },
      { name: "(b) Calls getGaps", earns: "Calls `getGaps(marks)` and uses the array it returns." },
      { name: "(b) Compares the gaps", earns: "Compares every gap with the first one, or each gap with the next, within bounds." },
      { name: "(b) Returns at the right time", earns: "Returns `false` when any two gaps differ, and `true` only after all of them were checked." },
    ], notes: NOTE, solution: GAPS,
    verify: { cases: [{ methods: GAPS, run: "for (int g : getGaps(new int[] {2, 10, 18, 25})) System.out.print(g + \" \");\nSystem.out.println(isEven(new int[] {2, 10, 18, 25}) + \" \" + isEven(new int[] {0, 6, 12, 18}) + \" \" + isEven(new int[] {1, 4}));", out: "8 8 7 false true true" }] } },
];
