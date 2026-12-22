// AP CSA review bank, Unit 4 part C: 2D arrays (4.11 to 4.13), searching and sorting (4.14, 4.15, 4.17), recursion (4.16).
// All items are new; none is on a practice form.
import { maker } from "../item.js";
const { mc, out } = maker((t) => ({ "4.11": "twod", "4.12": "twod", "4.13": "twod", "4.16": "recursion" }[t] || "search"));
const NOTE = "One point for each row. Award a row for what the code does; ignore small typing slips that do not change the logic.";
const BIN = `public static int find(int[] a, int target)
{
    int low = 0;
    int high = a.length - 1;
    while (low <= high)
    {
        int mid = (low + high) / 2;
        System.out.print(a[mid] + " ");
        if (a[mid] == target)
        {
            return mid;
        }
        else if (a[mid] < target)
        {
            low = mid + 1;
        }
        else
        {
            high = mid - 1;
        }
    }
    return -1;
}`;
const ORCH = `public static int bestRow(int[][] trees)
{
    int best = 0;
    int bestSum = -1;
    for (int r = 0; r < trees.length; r++)
    {
        int sum = 0;
        for (int c = 0; c < trees[r].length; c++)
        {
            sum += trees[r][c];
        }
        if (sum > bestSum)
        {
            bestSum = sum;
            best = r;
        }
    }
    return best;
}

public static int countBareColumns(int[][] trees)
{
    int bare = 0;
    for (int c = 0; c < trees[0].length; c++)
    {
        boolean empty = true;
        for (int r = 0; r < trees.length; r++)
        {
            if (trees[r][c] > 0)
            {
                empty = false;
            }
        }
        if (empty)
        {
            bare++;
        }
    }
    return bare;
}`;

export default [
  // ---------- 4.11 Creation and access ----------
  out("u4r-38", "4.11", "easy", {
    code: `int[][] g = new int[3][5];
g[2][1] = 7;
System.out.println(g.length + " " + g[0].length + " " + g[1][2] + " " + g[2][1]);`,
    a: "3 5 0 7",
    w: "The first size is the number of rows and the second the number of columns. `g[1][2]` is a different place from `g[2][1]`, and it still holds 0." }),
  mc("u4r-39", "4.11", "moderate", {
    code: `String[][] shelf = {{"tea", "jam"}, {"oil", "rice"}, {"salt", "corn"}};
System.out.println(shelf[1][0] + " " + shelf[2][1].length());`,
    c: ["oil 4", "jam 4", "oil 2", "jam 2"], mono: true,
    w: ["`shelf[1]` is the second row, and its first element is oil. `shelf[2][1]` is the `String` corn, which has 4 letters.",
      "Jam is at row 0, column 1. The row comes first.",
      "`shelf[2].length` would be 2. Here `length()` is called on one `String`.",
      "This swaps the row and column and also counts the row's elements."],
    v: "oil 4" }),
  mc("u4r-40", "4.11", "moderate", {
    stem: "The 2D array `lot` was made with `new int[4][6]`.",
    q: "Which expression throws an ArrayIndexOutOfBoundsException?",
    c: ["`lot[5][3]`", "`lot[3][5]`", "`lot[0][0]`", "`lot[3][3]`"], mono: true,
    w: ["The rows are 0 to 3, so there is no row 5.",
      "This is the last row and the last column.",
      "This is the first row and the first column.",
      "Row 3 and column 3 both exist."],
    v: { cases: [{ run: "int[][] lot = new int[4][6];\nint x = lot[3][5] + lot[0][0] + lot[3][3];\nSystem.out.println(x);", out: "0" }, { run: "int[][] lot = new int[4][6];\nint x = lot[5][3];", throws: "ArrayIndexOutOfBoundsException" }] } }),

  // ---------- 4.12 Traversals ----------
  out("u4r-41", "4.12", "moderate", {
    code: `int[][] m = {{1, 2, 3}, {4, 5, 6}};
for (int c = 0; c < m[0].length; c++)
{
    for (int r = 0; r < m.length; r++)
    {
        System.out.print(m[r][c]);
    }
}`,
    a: "142536",
    w: "The outer loop is on the columns, so this is column-major order: down column 0, then column 1, then column 2." }),
  mc("u4r-42", "4.12", "moderate", {
    stem: "The 2D array `seats` has 3 rows and 8 columns. The code segment is intended to print every element.",
    code: `for (int r = 0; r < seats.length; r++)
{
    for (int c = 0; c < seats.length; c++)
    {
        System.out.print(seats[r][c] + " ");
    }
}`,
    q: "What does the code segment do instead?",
    c: ["It prints only the first 3 columns of each row.", "It prints only the first row of the array.", "It throws an exception when `c` reaches 3.", "It prints the elements in column-major order."],
    w: ["`seats.length` is the number of rows, 3. The inner loop needs `seats[r].length`, which is 8.",
      "The outer loop does reach all 3 rows.",
      "The loop stops at 3, and the row has 8 columns, so every index used is valid.",
      "The outer loop is on the rows, so the order is row-major."],
    v: { cases: [{ run: "int[][] seats = new int[3][8];\nint n = 0;\nfor (int r = 0; r < seats.length; r++) for (int c = 0; c < seats.length; c++) { int x = seats[r][c]; n++; }\nSystem.out.println(n);", out: "9" }] } }),
  mc("u4r-43", "4.12", "difficult", {
    code: `int[][] p = {{2, 4}, {6, 8}};
for (int[] row : p)
{
    row[0] = 0;
    row = new int[] {9, 9};
}
System.out.println(p[0][0] + p[0][1] + p[1][0] + p[1][1]);`,
    c: ["12", "20", "36", "0"], mono: true,
    w: ["`row` refers to a real row, so `row[0] = 0` changes the 2D array. Pointing `row` at a new array changes only the variable. The sum is 0 + 4 + 0 + 8.",
      "This is the sum before the loop. The first statement in the loop does change the array.",
      "The new arrays of 9s are never stored in `p`.",
      "Only column 0 is set to 0."],
    v: "12" }),

  // ---------- 4.13 Algorithms ----------
  out("u4r-44", "4.13", "moderate", {
    code: `int[][] t = {{3, 8, 1}, {7, 2, 5}, {4, 6, 9}};
int sum = 0;
for (int i = 0; i < t.length; i++)
{
    sum += t[i][t.length - 1 - i];
}
System.out.println(sum);`,
    a: "7",
    w: "The columns go 2, 1, 0 as the rows go 0, 1, 2. That is the diagonal from the top right: 1 + 2 + 4." }),
  mc("u4r-45", "4.13", "moderate", {
    stem: "The code segment is intended to print the largest value in each row of `a`, one per line. Values can be negative.",
    code: `int big = a[0][0];
for (int r = 0; r < a.length; r++)
{
    for (int c = 0; c < a[r].length; c++)
    {
        if (a[r][c] > big)
        {
            big = a[r][c];
        }
    }
    System.out.println(big);
}`,
    q: "Which change makes it work as intended?",
    c: ["Set `big = a[r][0];` at the start of the outer loop.", "Set `big = 0;` at the start of the outer loop.", "Move the `println` into the inner loop.", "Change the outer loop to start with `r = 1`."],
    w: ["Each row needs a fresh start. Without it, the largest value of an earlier row carries over.",
      "A row of negative values would print 0, which is not in the row.",
      "This prints a line for every element, not one for each row.",
      "This skips row 0 and still carries `big` from row to row."],
    v: { cases: [{ run: "int[][] a = {{9, 1}, {-3, -7}};\nfor (int r = 0; r < a.length; r++) { int big = a[r][0]; for (int c = 0; c < a[r].length; c++) { if (a[r][c] > big) { big = a[r][c]; } } System.out.println(big); }", out: "9\n-3" }] } }),
  mc("u4r-46", "4.13", "difficult", {
    stem: "The code segment must count the elements of `z` that are greater than the element directly below them. `z` has at least two rows, and all rows have the same length.",
    q: "Which loop headers work with the body `if (z[r][c] > z[r + 1][c]) { count++; }`?",
    c: ["`for (int r = 0; r < z.length - 1; r++)` and `for (int c = 0; c < z[0].length; c++)`", "`for (int r = 0; r < z.length; r++)` and `for (int c = 0; c < z[0].length - 1; c++)`", "`for (int r = 0; r < z.length; r++)` and `for (int c = 0; c < z[0].length; c++)`", "`for (int r = 1; r < z.length; r++)` and `for (int c = 0; c < z[0].length; c++)`"],
    w: ["The last row has nothing below it, so the rows stop one early. Every column is used.",
      "This stops the columns early, not the rows, so `r + 1` goes past the last row.",
      "When `r` is the last row, `z[r + 1]` does not exist.",
      "Starting at 1 skips the first row, and the last pass still goes too far."],
    v: { cases: [{ run: "int[][] z = {{5, 1}, {2, 4}, {3, 0}};\nint count = 0;\nfor (int r = 0; r < z.length - 1; r++) for (int c = 0; c < z[0].length; c++) if (z[r][c] > z[r + 1][c]) { count++; }\nSystem.out.println(count);", out: "2" }] } }),

  // ---------- 4.14 Searching ----------
  mc("u4r-47", "4.14", "easy", {
    q: "Which of the following must be true before a binary search is used on an array?",
    c: ["The elements are in order.", "The elements are all different.", "The array has an even length.", "The target is in the array."],
    w: ["Binary search throws away half of the array after one comparison. That is safe only when the values are in order.",
      "Repeated values are fine. The search may find any one of them.",
      "The length can be anything. The middle index is found with integer division.",
      "A search can also report that the target is missing."] }),
  mc("u4r-48", "4.14", "moderate", {
    stem: "The method is a linear search on an array with 500 elements.",
    methods: `public static int where(int[] a, int target)
{
    for (int i = 0; i < a.length; i++)
    {
        if (a[i] == target)
        {
            return i;
        }
    }
    return -1;
}`,
    q: "How many elements are compared with `target` when it is not in the array?",
    c: ["500", "499", "250", "9"], mono: true,
    w: ["Only after every element has been checked can the method return -1.",
      "The last element, at index 499, is checked too.",
      "Half is the average when the target is somewhere in the array.",
      "About 9 is the count for a binary search of 500 sorted elements."],
    v: { cases: [{ run: "int[] a = new int[500];\nint n = 0;\nfor (int i = 0; i < a.length; i++) { n++; if (a[i] == 7) break; }\nSystem.out.println(n);", out: "500" }] } }),

  // ---------- 4.17 Binary search and merge sort ----------
  out("u4r-49", "4.17", "moderate", {
    stem: "Consider the following binary search, which prints each element it looks at, and the code segment that calls it.",
    methods: BIN,
    code: `int[] a = {2, 5, 7, 11, 13, 17, 19, 23, 29};
System.out.println(find(a, 17));`,
    a: "13 19 17 5",
    w: "The middle of indexes 0 to 8 is 4, which holds 13. Then 5 to 8 has middle 6 (19), and 5 to 5 has middle 5 (17). The method returns the index 5." }),
  mc("u4r-50", "4.17", "difficult", {
    stem: "The binary search below is called on the array `{4, 8, 15, 16, 23, 42}` with the target 10.",
    methods: BIN,
    q: "Which elements are printed before the method returns -1?",
    c: ["15 4 8", "15 8 4", "16 8 15", "15 8"], mono: true,
    w: ["The middle of 0 to 5 is index 2 (15), which is too large. The middle of 0 to 1 is index 0 (4), too small. Then only index 1 (8) is left.",
      "`(0 + 1) / 2` is 0 with integer division, so 4 is looked at before 8.",
      "`(0 + 5) / 2` is 2, not 3, so the first element is 15.",
      "After 15, the middle of indexes 0 and 1 is 0, so 4 is looked at too."],
    v: { cases: [{ methods: BIN, run: "int[] a = {4, 8, 15, 16, 23, 42};\nSystem.out.println(find(a, 10));", out: "15 4 8 -1" }] } }),
  mc("u4r-51", "4.17", "moderate", {
    stem: "A sorted array has 1,000 elements. A binary search looks for a value that is not in it.",
    q: "What is the greatest number of elements the search looks at?",
    c: ["10", "500", "100", "1,000"], mono: true,
    w: ["Each look cuts the part left at least in half: 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1. That is 10 looks.",
      "Only the first look leaves 500. The halving goes on.",
      "The count grows with the number of halvings, not with the size divided by 10.",
      "This is the count for a linear search."],
    v: { cases: [{ run: "int most = 0;\nfor (int t = -1; t <= 2001; t += 2) { int lo = 0, hi = 999, n = 0; while (lo <= hi) { int m = (lo + hi) / 2; n++; if (m * 2 < t) lo = m + 1; else hi = m - 1; } most = Math.max(most, n); }\nSystem.out.println(most);", out: "10" }] } }),
  mc("u4r-52", "4.17", "moderate", {
    stem: "The last step of a merge sort combines two sorted halves: `[3, 9, 14]` and `[5, 6, 20]`.",
    q: "In which order are the first four elements placed in the result?",
    c: ["3, 5, 6, 9", "3, 5, 9, 6", "3, 9, 14, 5", "5, 6, 3, 9"], mono: true,
    w: ["At each step the smaller of the two front elements is taken: 3, then 5, then 6, then 9.",
      "After 5 is taken, the fronts are 9 and 6, and 6 is smaller.",
      "This copies one half and then the other, with no comparing.",
      "The first comparison is 3 with 5, and 3 is smaller."] }),

  // ---------- 4.15 Sorting ----------
  mc("u4r-53", "4.15", "moderate", {
    stem: "Selection sort puts `{7, 3, 9, 1, 5}` in order from least to greatest. On each pass it finds the smallest element not yet placed and swaps it into position.",
    q: "What is the array after the second pass?",
    c: ["`{1, 3, 9, 7, 5}`", "`{1, 3, 7, 9, 5}`", "`{3, 7, 9, 1, 5}`", "`{1, 3, 5, 7, 9}`"], mono: true,
    w: ["Pass 1 swaps 1 with 7, giving `{1, 3, 9, 7, 5}`. In pass 2 the smallest left is 3, which is already in place.",
      "Selection sort swaps two elements. It does not slide the others over.",
      "This is insertion sort after one or two passes.",
      "The array is not fully sorted until later passes place 5 and 7."],
    v: { cases: [{ run: "int[] a = {7, 3, 9, 1, 5};\nfor (int i = 0; i < 2; i++) { int m = i; for (int j = i + 1; j < a.length; j++) if (a[j] < a[m]) m = j; int t = a[i]; a[i] = a[m]; a[m] = t; }\nSystem.out.println(Arrays.toString(a));", out: "[1, 3, 9, 7, 5]" }] } }),
  mc("u4r-54", "4.15", "moderate", {
    stem: "Insertion sort puts `{6, 2, 8, 4, 1}` in order from least to greatest. Each pass takes the next element and inserts it into the sorted part at the front.",
    q: "What is the array after the third pass, which inserts the 4?",
    c: ["`{2, 4, 6, 8, 1}`", "`{1, 2, 4, 8, 6}`", "`{2, 6, 8, 4, 1}`", "`{1, 2, 4, 6, 8}`"], mono: true,
    w: ["The first two passes make `{2, 6, 8, 4, 1}`. The third moves 6 and 8 over and puts 4 between 2 and 6. The 1 has not been touched.",
      "Insertion sort does not look ahead for the 1. That is selection sort.",
      "This is the array before the 4 is inserted.",
      "The 1 is inserted by the fourth pass."],
    v: { cases: [{ run: "int[] a = {6, 2, 8, 4, 1};\nfor (int i = 1; i <= 3; i++) { int v = a[i]; int j = i; while (j > 0 && a[j - 1] > v) { a[j] = a[j - 1]; j--; } a[j] = v; }\nSystem.out.println(Arrays.toString(a));", out: "[2, 4, 6, 8, 1]" }] } }),
  mc("u4r-55", "4.15", "difficult", {
    stem: "Insertion sort is run on an array of 100 elements that is already in order.",
    q: "How many comparisons of two elements does it make?",
    c: ["99", "0", "4,950", "10,000"], mono: true,
    w: ["Each of the 99 passes compares the new element with the one before it, finds them in order, and stops.",
      "The sort cannot know the array is in order without comparing.",
      "This is the count for selection sort, which always searches the whole unsorted part.",
      "No pass compares an element with every other element here."],
    v: { cases: [{ run: "int[] a = new int[100];\nfor (int i = 0; i < 100; i++) a[i] = i;\nint n = 0;\nfor (int i = 1; i < a.length; i++) { int v = a[i]; int j = i; while (j > 0) { n++; if (a[j - 1] > v) { a[j] = a[j - 1]; j--; } else break; } a[j] = v; }\nSystem.out.println(n);", out: "99" }] } }),

  // ---------- 4.16 Recursion ----------
  out("u4r-56", "4.16", "moderate", {
    methods: `public static int f(int n)
{
    if (n <= 1)
    {
        return 3;
    }
    return n + f(n - 2);
}`,
    code: "System.out.println(f(7) + \" \" + f(4));",
    a: "18 9",
    w: "`f(7)` is 7 + 5 + 3 + `f(1)`, which is 15 + 3. `f(4)` is 4 + 2 + `f(0)`, which is 6 + 3." }),
  out("u4r-57", "4.16", "difficult", {
    methods: `public static void show(String s)
{
    if (s.length() > 0)
    {
        show(s.substring(1));
        System.out.print(s.substring(0, 1));
    }
}`,
    code: "show(\"moat\");",
    a: "taom",
    w: "The recursive call comes before the print, so nothing prints until the calls reach the empty `String`. Then the letters print from the last call back to the first." }),
  mc("u4r-58", "4.16", "moderate", {
    methods: `public static int g(int n)
{
    if (n == 0)
    {
        return 1;
    }
    return 2 * g(n - 2);
}`,
    stem: "Consider the following method.",
    q: "What happens when `g(5)` is called?",
    c: ["The calls never stop on their own, and the program fails.", "The method returns 1.", "The method returns 8.", "The method returns 32."],
    w: ["The arguments go 5, 3, 1, -1, -3. They step over 0, so the base case is never reached.",
      "1 is returned only when `n` is exactly 0.",
      "This would take three doublings and then a base case, which odd numbers never reach.",
      "This is 2 to the power 5, which needs `g(n - 1)`."],
    v: { cases: [{ methods: "public static int g(int n) { if (n == 0) { return 1; } return 2 * g(n - 2); }", run: "g(5);", throws: "StackOverflowError" }] } }),
  mc("u4r-59", "4.16", "difficult", {
    methods: `public static int h(int a, int b)
{
    if (b == 0)
    {
        return a;
    }
    return h(b, a % b);
}`,
    stem: "Consider the following method.",
    q: "How many times is `h` called in all to work out `h(18, 12)`, and what is returned?",
    c: ["3 calls, and 6 is returned", "2 calls, and 6 is returned", "3 calls, and 0 is returned", "2 calls, and 12 is returned"], mono: true,
    w: ["The calls are `h(18, 12)`, `h(12, 6)`, and `h(6, 0)`. The last one returns 6.",
      "The call that reaches the base case, `h(6, 0)`, counts too.",
      "In the base case `b` is 0, but `a` is what is returned.",
      "`h(12, 6)` is not the base case. It makes one more call."],
    v: { cases: [{ methods: "static int n = 0;\npublic static int h(int a, int b) { n++; if (b == 0) { return a; } return h(b, a % b); }", run: "int x = h(18, 12);\nSystem.out.println(n + \" \" + x);", out: "3 6" }] } }),

  // ---------- free response ----------
  { id: "u4r-f4", skill: "twod", type: "code", topic: "4.13", title: "The orchard",
    prompt: "An orchard is stored in a 2D array. `trees[r][c]` is the number of baskets picked from the tree at row `r`, column `c`. It is 0 when there was no fruit. All rows have the same length, and there is at least one tree.\n\n**(a)** Write the static method `bestRow`, which returns the index of the row with the most baskets in all. In a tie it returns the smallest such index.\n\n**(b)** Write the static method `countBareColumns`, which returns the number of columns in which no tree had any fruit.",
    given: "public static int bestRow(int[][] trees)\n\npublic static int countBareColumns(int[][] trees)",
    sample: "trees:  2 0 3 0\n        4 0 1 0\n        0 0 1 2\n\nbestRow(trees)            returns 0   (rows 0 and 1 both have 5)\ncountBareColumns(trees)   returns 1",
    rows: [
      { name: "(a) Visits every tree", earns: "Goes through every row and every column with no index out of bounds." },
      { name: "(a) A sum for each row", earns: "Starts a new sum at 0 for each row and adds that row's elements." },
      { name: "(a) Keeps the best", earns: "Compares each row's sum with the best so far, and keeps the first row in a tie." },
      { name: "(a) Returns an index", earns: "Returns the row's index, not its sum. A row of all 0s can be the answer." },
      { name: "(b) Column by column", earns: "Has an outer loop on columns and an inner loop on rows, with the right bounds for each." },
      { name: "(b) Decides about a column", earns: "Calls a column bare only after every row of it was checked, and starts fresh for each column." },
      { name: "(b) Returns the count", earns: "Counts the bare columns and returns the count." },
    ], notes: NOTE, solution: ORCH,
    verify: { cases: [{ methods: ORCH, run: "int[][] t = {{2, 0, 3, 0}, {4, 0, 1, 0}, {0, 0, 1, 2}};\nSystem.out.println(bestRow(t) + \" \" + countBareColumns(t));\nSystem.out.println(bestRow(new int[2][3]) + \" \" + countBareColumns(new int[2][3]));", out: "0 1\n0 3" }] } },
];
