// AP CSA review bank, Unit 3: Class Creation, topics 3.1 to 3.9. All items are new; none is on a practice form.
import { maker } from "../item.js";
const { mc, out } = maker((t) => ({ "3.1": "design3", "3.2": "design3", "3.6": "refs", "3.7": "static", "3.8": "scope", "3.9": "scope" }[t] || "classes"));

// ---------- free responses ----------
const TOLL = `public class TollTag
{
    private String plate;
    private double balance;
    private int trips;

    public TollTag(String carPlate, double startBalance)
    {
        plate = carPlate;
        balance = startBalance;
        trips = 0;
    }

    public boolean payToll(double toll)
    {
        if (toll > balance)
        {
            return false;
        }
        balance -= toll;
        trips++;
        return true;
    }

    public void addMoney(double amount)
    {
        balance += amount;
    }

    public String getSummary()
    {
        return plate + ": " + trips + " trips, " + balance + " left";
    }
}`;
const STEP = `public class StepGoal
{
    private int goal;
    private int total;
    private int daysMet;
    private int streak;

    public StepGoal(int dailyGoal)
    {
        goal = dailyGoal;
        total = 0;
        daysMet = 0;
        streak = 0;
    }

    public void addDay(int steps)
    {
        total += steps;
        if (steps >= goal)
        {
            daysMet++;
            streak++;
        }
        else
        {
            streak = 0;
        }
    }

    public int getDaysMet()
    {
        return daysMet;
    }

    public int getStreak()
    {
        return streak;
    }

    public boolean isAhead(StepGoal other)
    {
        return total > other.total;
    }
}`;
const TICKET = `public class RaffleTicket
{
    private static int nextNumber = 1;
    private String owner;
    private int number;

    public RaffleTicket(String owner)
    {
        this.owner = owner;
        number = nextNumber;
        nextNumber++;
    }

    public static int getSold()
    {
        return nextNumber - 1;
    }

    public boolean isWinner(int drawn)
    {
        return number == drawn;
    }

    public void giveTo(RaffleTicket other)
    {
        owner = other.owner;
    }

    public String getLabel()
    {
        return "#" + number + " " + owner;
    }
}`;
const pub = (s) => s.replace("public class", "class");
const NOTE = "One point for each row. Award a row for what the code does; ignore small typing slips that do not change the logic.";

export default [
  // ---------- 3.1 Abstraction and program design ----------
  mc("u3r-01", "3.1", "easy", {
    stem: "A program for a bakery prints a receipt in four places. Each place repeats the same nine lines of code. A programmer moves the nine lines into one method, `printReceipt`, and calls it in all four places.",
    q: "Which of the following is the best reason for the change?",
    c: ["A later change to the receipt is made in one place.", "The program uses fewer variables while it is running.", "The compiler can only check code that is inside a method.", "The receipt now prints in a shorter time than before."],
    w: ["This is procedural abstraction. The steps have one name and one home, so a fix or a change happens once.",
      "The same variables are still needed. They are now local to the method.",
      "All of the code was already inside some method. The compiler checks every line.",
      "The same statements run each time. The gain is in reading and changing the code, not in speed."] }),
  mc("u3r-02", "3.1", "moderate", {
    stem: "A class `PlayList` has the method `int getMinutes()`. In its first version the method adds up the songs each time it is called. In the second version the class keeps a running total and the method returns it. The method header and the value returned do not change.",
    q: "What has to change in the code of other classes that call `getMinutes`?",
    c: ["Nothing has to change in the classes that call it.", "Each call must now pass the running total as an argument.", "Each call must be replaced by direct use of the running total.", "Each calling class must keep a running total of its own."],
    w: ["Callers depend on what the method does, not on how. The name, the parameters, and the result are the same, so the calls still work.",
      "The header did not change, so there is still no parameter.",
      "The running total is a private detail of `PlayList`. Using it directly would break the abstraction.",
      "The total belongs to the `PlayList` object. Copies in other classes could disagree with it."] }),
  mc("u3r-03", "3.1", "moderate", {
    stem: "A museum app needs a class for an exhibit. For each exhibit the app stores the exhibit's name, the number of visitors today, whether it is open, and the average visit in minutes, such as 12.5.",
    q: "Which set of instance variables is the best choice?",
    c: ["`String name; int visitors; boolean open; double averageVisit;`", "`String name; double visitors; String open; double averageVisit;`", "`String name; int visitors; boolean open; int averageVisit;`", "`String name; String visitors; boolean open; String averageVisit;`"],
    w: ["Each type matches its data: text, a whole number, a yes or no value, and a number with a decimal part.",
      "Visitors are counted in whole numbers, and open or not is a `boolean`, not text.",
      "An `int` cannot hold 12.5. The decimal part of the average would be lost.",
      "Numbers stored as text cannot be added or averaged without converting them first."] }),

  // ---------- 3.2 Impact of program design ----------
  mc("u3r-04", "3.2", "easy", {
    stem: "A city uses a program to choose which potholes to repair first. The program ranks potholes by the number of reports sent from a phone app. Neighborhoods where few people own smartphones wait much longer for repairs.",
    q: "Which of the following best describes this result?",
    c: ["An unintended harm, although the program works as written", "A run-time error in the code that ranks the potholes", "A violation of the phone company's intellectual property", "A loss of privacy for the people who sent the reports"],
    w: ["The program ranks by reports, as designed. The harm comes from what the design left out: some neighborhoods cannot report as easily.",
      "Nothing crashes. The ranking runs and gives the order it was written to give.",
      "No one's code or creative work was copied.",
      "The scenario is about who waits for repairs. No personal data was exposed."] }),
  mc("u3r-05", "3.2", "moderate", {
    stem: "A student finds a method on a website that does exactly what her club's program needs. The page says nothing about how the code may be used.",
    q: "Which action is the most appropriate?",
    c: ["Ask the author for permission before using the method.", "Use it, because code on a public page belongs to everyone.", "Use it after renaming all of the variables in the method.", "Use it, and add a comment that says it came from a website."],
    w: ["Code belongs to the person who wrote it unless a license says otherwise. With no license shown, permission is needed.",
      "Being able to read code is not the same as having the right to use it.",
      "Renaming variables does not make it new code. It is still the author's work.",
      "Credit is good practice, but it does not replace permission."] }),
  mc("u3r-06", "3.2", "moderate", {
    stem: "A program controls the gates at a train crossing. It was tested only on dry, warm days. On the first icy morning, a sensor sends a value the program never expected and the gates stay up.",
    q: "Which of the following would have done the most to prevent the problem?",
    c: ["Testing with a wider range of conditions and sensor values", "Writing longer comments above each method in the program", "Making every instance variable in the program `public`", "Reducing the number of classes the program is made of"],
    w: ["System reliability means working as expected under all the conditions it will meet. Tests on unusual values find this kind of failure early.",
      "Comments help people read code. They do not change what happens on an icy day.",
      "Public variables make it easier for other code to put in bad values.",
      "The number of classes has no effect on how an unexpected value is handled."] }),

  // ---------- 3.3 Anatomy of a class ----------
  mc("u3r-07", "3.3", "easy", {
    stem: "Consider the following class. The statements in the choices appear in a method of another class, after `Candle c = new Candle(10);`.",
    classes: `class Candle
{
    private int hours;

    public Candle(int h)
    {
        hours = h;
    }

    public int getHours()
    {
        return hours;
    }

    private void melt()
    {
        hours--;
    }
}`,
    q: "Which statement compiles?",
    c: ["`int x = c.getHours();`", "`int x = c.hours;`", "`c.melt();`", "`c.hours = 9;`"],
    w: ["`getHours` is public, so any class can call it.",
      "`hours` is private. Only code inside `Candle` can use it by name.",
      "`melt` is private, so it can be called only from inside `Candle`.",
      "`hours` is private, so another class cannot read it or change it."],
    v: { cases: [{ run: "Candle c = new Candle(10);\nint x = c.getHours();\nSystem.out.println(x);", out: "10" }, { run: "Candle c = new Candle(10);\nint x = c.hours;", error: "private access" }, { run: "Candle c = new Candle(10);\nc.melt();", error: "private access" }, { run: "Candle c = new Candle(10);\nc.hours = 9;", error: "private access" }] } }),
  mc("u3r-08", "3.3", "moderate", {
    stem: "A `Vote` class must meet these rules.\n\n- Any class can read the number of votes.\n- The number of votes can go up only by one at a time.\n- No class can set the number of votes directly.",
    q: "Which design meets all of the rules?",
    c: ["A private `votes`, a public `getVotes`, and a public `addVote` with no parameters", "A public `votes`, a public `getVotes`, and a public `addVote` with no parameters", "A private `votes`, a public `getVotes`, and a public `setVotes(int n)`", "A private `votes`, a private `getVotes`, and a public `addVote` with no parameters"],
    w: ["The variable is hidden, the accessor lets everyone read it, and the only way to change it adds one.",
      "With a public variable, any class can write `v.votes = 500`.",
      "`setVotes` lets a class store any number at once.",
      "A private accessor cannot be called from other classes, so they cannot read the count."] }),
  mc("u3r-09", "3.3", "moderate", {
    stem: "The programmer of the `Oar` class decides that `length` should never change after an `Oar` is made. Other classes still need to read it.",
    classes: `class Oar
{
    private double length;

    public Oar(double len)
    {
        length = len;
    }

    public double getLength()
    {
        return length;
    }

    public void setLength(double len)
    {
        length = len;
    }
}`,
    q: "Which change does this?",
    c: ["Remove the method `setLength`.", "Remove the method `getLength`.", "Make the constructor `private`.", "Make the variable `length` `public`."],
    w: ["`setLength` is the only way to change the length after construction. Without it the class is read only from outside.",
      "This would stop other classes from reading the length, and they could still change it.",
      "Then other classes could not make an `Oar` at all.",
      "A public variable can be changed by any class with an assignment."],
    v: { cases: [{ run: "Oar o = new Oar(2.5);\nSystem.out.println(o.getLength());", out: "2.5" }] } }),

  // ---------- 3.4 Constructors ----------
  out("u3r-10", "3.4", "easy", {
    classes: `class Parcel
{
    private String city;
    private int weight;
    private boolean sent;

    public Parcel(String c)
    {
        city = c;
    }

    public String getInfo()
    {
        return city + " " + weight + " " + sent;
    }
}`,
    code: `Parcel p = new Parcel("Oslo");
System.out.println(p.getInfo());`,
    a: "Oslo 0 false",
    w: "The constructor gives a value to `city` only. An `int` instance variable with no value starts at 0, and a `boolean` starts at `false`." }),
  mc("u3r-11", "3.4", "moderate", {
    classes: `class Fence
{
    private int posts;
    private int rails;

    public Fence(int p, int r)
    {
        int posts = p;
        rails = r;
    }

    public int getTotal()
    {
        return posts + rails;
    }
}`,
    code: `Fence f = new Fence(8, 3);
System.out.println(f.getTotal());`,
    c: ["3", "11", "8", "0"], mono: true,
    w: ["`int posts = p;` declares a new local variable, which is gone when the constructor ends. The instance variable `posts` stays 0, so the total is 0 + 3.",
      "This would be the total if the constructor said `posts = p;` without `int`.",
      "`rails` is set correctly to 3, so the total cannot leave it out.",
      "`rails = r;` has no `int` in front, so it does set the instance variable."],
    v: "3" }),
  mc("u3r-12", "3.4", "moderate", {
    stem: "Consider the following class.",
    classes: `class Kiosk
{
    private String name;
    private int open;

    public Kiosk(String n, int o)
    {
        name = n;
        open = o;
    }

    public Kiosk(String n)
    {
        name = n;
        open = 9;
    }

    public String getSign()
    {
        return name + " " + open;
    }
}`,
    q: "Which statement, in another class, does NOT compile?",
    c: ["`Kiosk k = new Kiosk();`", "`Kiosk k = new Kiosk(\"Tea\");`", "`Kiosk k = new Kiosk(\"Tea\", 7);`", "`Kiosk k = new Kiosk(\"7\");`"],
    w: ["Java supplies a constructor with no parameters only when a class has no constructor at all. This class has two, and neither takes zero arguments.",
      "This matches the constructor with one `String` parameter.",
      "This matches the constructor with a `String` and an `int`.",
      "`\"7\"` is a `String`, so this matches the one with one `String` parameter."],
    v: { cases: [{ run: "Kiosk k = new Kiosk();", error: "no suitable constructor" }, { run: "Kiosk a = new Kiosk(\"Tea\");\nKiosk b = new Kiosk(\"Tea\", 7);\nKiosk c = new Kiosk(\"7\");\nSystem.out.println(a.getSign() + b.getSign() + c.getSign());", out: "Tea 9Tea 77 9" }] } }),
  mc("u3r-13", "3.4", "difficult", {
    stem: "Consider the following class, in which the constructor was written with `void`.",
    classes: `class Drum
{
    private int size;

    public void Drum(int s)
    {
        size = s;
    }

    public int getSize()
    {
        return size;
    }
}`,
    q: "What happens when another class uses `new Drum(14)`?",
    c: ["It does not compile: no constructor of `Drum` takes an `int`.", "It compiles, and `getSize()` returns 14 for the new object.", "It compiles, and `getSize()` returns 0 for the new object.", "It compiles, and an exception is thrown when it runs."],
    w: ["With a return type, `Drum(int s)` is an ordinary method that happens to share the class name. The class has no written constructor, so only `new Drum()` exists.",
      "The method would have to be called on an object that already exists. It is not a constructor.",
      "`new Drum()` would give a size of 0. `new Drum(14)` has no constructor to match.",
      "The mismatch is found by the compiler, so the program never runs."],
    v: { cases: [{ run: "Drum d = new Drum(14);", error: "cannot be applied" }, { run: "Drum d = new Drum();\nSystem.out.println(d.getSize());\nd.Drum(14);\nSystem.out.println(d.getSize());", out: "0\n14" }] } }),

  // ---------- 3.5 Methods ----------
  mc("u3r-14", "3.5", "easy", {
    stem: "The `Ladder` class has the instance variable `private int rungs`.",
    q: "Which of the following is a correct accessor for `rungs`?",
    c: ["`public int getRungs() { return rungs; }`", "`public void getRungs() { return rungs; }`", "`public int getRungs(int rungs) { return rungs; }`", "`public int getRungs() { System.out.println(rungs); }`"],
    w: ["An accessor takes no parameters, has the return type of the variable, and returns it.",
      "A `void` method cannot return a value, so this does not compile.",
      "This returns the argument it was given. It never looks at the instance variable.",
      "Printing is not returning. A method with return type `int` must return an `int`, so this does not compile."],
    v: { cases: [{ classes: "class Ladder { private int rungs = 6; public int getRungs() { return rungs; } }", run: "System.out.println(new Ladder().getRungs());", out: "6" }, { classes: "class Ladder { private int rungs = 6; public void getRungs() { return rungs; } }", run: "", error: "unexpected return value" }, { classes: "class Ladder { private int rungs = 6; public int getRungs() { System.out.println(rungs); } }", run: "", error: "missing return" }] } }),
  out("u3r-15", "3.5", "moderate", {
    classes: `class Kettle
{
    private int cups;

    public Kettle(int c)
    {
        cups = c;
    }

    public int pour(int n)
    {
        if (n > cups)
        {
            n = cups;
        }
        cups -= n;
        return n;
    }

    public int getCups()
    {
        return cups;
    }
}`,
    code: `Kettle k = new Kettle(5);
int a = k.pour(3);
int b = k.pour(4);
System.out.println(a + " " + b + " " + k.getCups());`,
    a: "3 2 0",
    w: "The first call pours 3 and leaves 2. The second asks for 4, but only 2 are left, so `n` becomes 2. The kettle ends with 0." }),
  mc("u3r-16", "3.5", "moderate", {
    stem: "The method `isFull` of the `Shuttle` class is intended to return `true` when every seat is taken, and `false` otherwise. The instance variables are `private int riders` and `private int seats`, and `riders` is never more than `seats`.",
    q: "Which body does NOT work as intended?",
    c: ["`if (riders == seats) { return true; }`", "`return riders == seats;`", "`return !(riders < seats);`", "`if (riders < seats) { return false; } return true;`"],
    w: ["When the seats are not all taken, no `return` runs. The compiler rejects a method that can end without returning its value.",
      "The comparison is already `true` or `false`, so it can be returned directly.",
      "`riders` is never above `seats`, so not less than means equal.",
      "The first return handles an open seat. The second runs only when the shuttle is full."],
    v: { cases: [{ classes: "class Shuttle { private int riders = 3; private int seats = 3; public boolean isFull() { if (riders == seats) { return true; } } }", run: "", error: "missing return" }, { classes: "class S { int riders; int seats = 3; S(int r) { riders = r; } boolean a() { return riders == seats; } boolean b() { return !(riders < seats); } boolean c() { if (riders < seats) { return false; } return true; } }", run: "for (int r = 2; r <= 3; r++) { S s = new S(r); System.out.println(s.a() + \" \" + s.b() + \" \" + s.c()); }", out: "false false false\ntrue true true" }] } }),
  mc("u3r-17", "3.5", "moderate", {
    classes: `class Pantry
{
    private int cans;

    public Pantry(int c)
    {
        cans = c;
    }

    public void add(int n)
    {
        cans + n;
    }

    public int getCans()
    {
        return cans;
    }
}`,
    code: `Pantry p = new Pantry(4);
p.add(6);
System.out.println(p.getCans());`,
    q: "What is the result?",
    c: ["The class does not compile, because `cans + n;` is not a statement.", "4 is printed, because the sum is worked out and then thrown away.", "10 is printed, because `add` changes the number of cans.", "An exception is thrown when the method `add` is called."],
    w: ["An expression by itself is not a statement in Java. The line has to store the sum, as in `cans = cans + n;`.",
      "The sum would be lost if this ran, but the compiler does not accept the line.",
      "This is the intended result. It needs `cans += n;`.",
      "The error is found when the class is compiled, before anything runs."],
    v: { error: "not a statement" } }),
  out("u3r-18", "3.5", "moderate", {
    classes: `class Spool
{
    private int feet;

    public Spool(int f)
    {
        feet = f;
    }

    public boolean cut(int f)
    {
        if (f <= feet)
        {
            feet -= f;
            return true;
        }
        return false;
    }

    public int getFeet()
    {
        return feet;
    }
}`,
    code: `Spool s = new Spool(20);
if (s.cut(12) && s.cut(12))
{
    System.out.println("two cuts");
}
System.out.println(s.getFeet());`,
    a: "8",
    w: "The first call cuts 12, leaves 8, and returns `true`. The second asks for 12 when 8 are left, so it returns `false` and changes nothing. The `if` body is skipped." }),
  mc("u3r-19", "3.5", "difficult", {
    stem: "The method `addScore` is intended to add `s` to the total, count it, and keep the highest score so far. Scores can be negative.",
    classes: `class Judge
{
    private int total = 0;
    private int count = 0;
    private int high = 0;

    public void addScore(int s)
    {
        total += s;
        count++;
        if (s > high)
        {
            high = s;
        }
    }

    public int getHigh()
    {
        return high;
    }
}`,
    q: "For which scores, added in this order to a new `Judge`, does `getHigh` return the wrong value?",
    c: ["-4, -9, -2", "5, -1, 3", "-3, 0, -8", "0, 7, 7"], mono: true,
    w: ["The highest score is -2, but `high` starts at 0 and no score is above 0, so `getHigh` returns 0.",
      "5 is above 0, so `high` becomes 5, which is right.",
      "The highest score is 0, and `high` is 0. The answer is right by luck.",
      "7 is above 0, so `high` becomes 7. The second 7 changes nothing."],
    v: { cases: [{ run: "int[][] t = {{-4, -9, -2}, {5, -1, 3}, {-3, 0, -8}, {0, 7, 7}};\nfor (int[] r : t) { Judge j = new Judge(); for (int s : r) j.addScore(s); System.out.println(j.getHigh()); }", out: "0\n5\n0\n7" }] } }),

  // ---------- 3.6 Passing and returning references ----------
  mc("u3r-20", "3.6", "moderate", {
    stem: "Consider the following class and method. The method and the code segment are in the same class, which is not `Bucket`.",
    classes: `class Bucket
{
    private int liters;

    public Bucket(int n)
    {
        liters = n;
    }

    public void fill(int n)
    {
        liters += n;
    }

    public int getLiters()
    {
        return liters;
    }
}`,
    methods: `public static void change(Bucket b, int n)
{
    b.fill(n);
    n = 100;
}`,
    code: `Bucket pail = new Bucket(2);
int amount = 5;
change(pail, amount);
System.out.println(pail.getLiters() + " " + amount);`,
    c: ["7 5", "7 100", "2 5", "2 100"], mono: true,
    w: ["`b` refers to the same object as `pail`, so the call to `fill` changes it. `n` is a copy of `amount`, so setting `n` to 100 changes nothing outside.",
      "`amount` is an `int`. The method has its own copy and cannot change the caller's.",
      "The reference is copied, but the object is shared. `fill` changes the one `Bucket` there is.",
      "This has both backward: the object changes and the `int` does not."],
    v: "7 5" }),
  mc("u3r-21", "3.6", "difficult", {
    stem: "Consider the following class and method. The method and the code segment are in the same class, which is not `Bell`.",
    classes: `class Bell
{
    private String tone;

    public Bell(String t)
    {
        tone = t;
    }

    public void setTone(String t)
    {
        tone = t;
    }

    public String getTone()
    {
        return tone;
    }
}`,
    methods: `public static void retune(Bell b)
{
    b.setTone("low");
    b = new Bell("high");
    b.setTone("soft");
}`,
    code: `Bell door = new Bell("clear");
retune(door);
System.out.println(door.getTone());`,
    c: ["low", "clear", "high", "soft"], mono: true,
    w: ["The first line changes the object `door` refers to. Then `b` is pointed at a new object, so the last line changes that one, not `door`'s.",
      "`setTone(\"low\")` runs while `b` still refers to the caller's object, so the tone does change once.",
      "This is the tone of the new object, which the caller never sees.",
      "`setTone(\"soft\")` runs after `b` was reassigned, so it changes only the new object."],
    v: "low" }),
  out("u3r-22", "3.6", "moderate", {
    classes: `class Runway
{
    private int planes;

    public Runway(int p)
    {
        planes = p;
    }

    public void take(Runway other)
    {
        planes += other.planes;
        other.planes = 0;
    }

    public int getPlanes()
    {
        return planes;
    }
}`,
    code: `Runway north = new Runway(3);
Runway south = new Runway(4);
north.take(south);
south.take(north);
System.out.println(north.getPlanes() + " " + south.getPlanes());`,
    a: "0 7",
    w: "After the first call `north` has 7 and `south` has 0. The second call gives all 7 to `south` and empties `north`. A method of `Runway` can use the private variables of any `Runway` object." }),
  mc("u3r-23", "3.6", "moderate", {
    stem: "The `Hiker` class has the accessor `int getMiles()`. The following method is intended to return the hiker who has gone farther, and `a` in a tie.",
    methods: `public static Hiker farther(Hiker a, Hiker b)
{
    if (/* condition */)
    {
        return b;
    }
    return a;
}`,
    q: "Which expression should replace `/* condition */`?",
    c: ["`b.getMiles() > a.getMiles()`", "`b.getMiles() >= a.getMiles()`", "`b > a`", "`getMiles(b) > getMiles(a)`"],
    w: ["The method returns `b` only when `b` has strictly more miles. A tie falls through to `return a`.",
      "In a tie this is `true`, so the method returns `b`.",
      "The operator `>` works on numbers. It cannot compare two objects.",
      "`getMiles` takes no parameter. It is called on an object, as in `b.getMiles()`."],
    v: { classes: "class Hiker { private int m; public Hiker(int x) { m = x; } public int getMiles() { return m; } }", cases: [{ methods: "public static Hiker farther(Hiker a, Hiker b) { if (b.getMiles() > a.getMiles()) { return b; } return a; }", run: "Hiker a = new Hiker(5);\nHiker b = new Hiker(5);\nSystem.out.println(farther(a, b) == a);\nSystem.out.println(farther(a, new Hiker(9)).getMiles());", out: "true\n9" }, { methods: "public static Hiker farther(Hiker a, Hiker b) { if (b > a) { return b; } return a; }", run: "", error: "bad operand types" }] } }),

  // ---------- 3.7 Class variables and methods ----------
  out("u3r-24", "3.7", "easy", {
    classes: `class Stamp
{
    private static int made = 0;
    private int id;

    public Stamp()
    {
        made++;
        id = made;
    }

    public int getId()
    {
        return id;
    }

    public static int getMade()
    {
        return made;
    }
}`,
    code: `Stamp a = new Stamp();
Stamp b = new Stamp();
Stamp c = b;
System.out.println(a.getId() + " " + c.getId() + " " + Stamp.getMade());`,
    a: "1 2 2",
    w: "`new` runs twice, so `made` is 2. `c = b` copies a reference and makes no new object, so `c.getId()` is the id of `b`." }),
  mc("u3r-25", "3.7", "moderate", {
    stem: "Consider the following class.",
    classes: `class Ferry
{
    private static int trips = 0;
    private int cars;

    public Ferry(int c)
    {
        cars = c;
        trips++;
    }

    public static int getCars()
    {
        return cars;
    }
}`,
    q: "Why does the class not compile?",
    c: ["A `static` method cannot use the instance variable `cars` by itself.", "A constructor cannot change the `static` variable `trips`.", "A `static` variable cannot be `private`.", "A class cannot have both `static` and instance variables."],
    w: ["`getCars` belongs to the class, so there is no object whose `cars` it could return. An accessor for an instance variable must not be `static`.",
      "A constructor may use class variables. Counting objects this way is common.",
      "Class variables are often private, with a `static` accessor.",
      "Most classes with a counter have both kinds."],
    v: { cases: [{ run: "", error: "non-static variable cars" }] } }),
  mc("u3r-26", "3.7", "moderate", {
    stem: "Every `Taxi` object charges the same rate per mile. When the rate changes, it must change for every `Taxi` at once. Each `Taxi` also has its own number of miles driven.",
    q: "Which declarations fit best?",
    c: ["`private static double rate;` and `private int miles;`", "`private double rate;` and `private static int miles;`", "`private static double rate;` and `private static int miles;`", "`private double rate;` and `private int miles;`"],
    w: ["One shared value belongs to the class, so `rate` is `static`. A value for each object is an instance variable.",
      "This has them backward: every taxi would share one mileage.",
      "With a `static` mileage, driving one taxi would add miles to all of them.",
      "Each taxi would keep its own copy of the rate, and all of them would need changing."] }),
  out("u3r-27", "3.7", "difficult", {
    classes: `class Hive
{
    private static int honey = 10;
    private int bees;

    public Hive(int b)
    {
        bees = b;
    }

    public void work()
    {
        honey += bees;
        bees++;
    }

    public String getState()
    {
        return bees + "/" + honey;
    }
}`,
    code: `Hive x = new Hive(2);
Hive y = new Hive(5);
x.work();
y.work();
x.work();
System.out.println(x.getState() + " " + y.getState());`,
    a: "4/20 6/20",
    w: "`honey` is shared: 10 + 2 is 12, then + 5 is 17, then + 3 is 20, because `x` had 3 bees by its second call. Each hive keeps its own `bees`: 4 for `x` and 6 for `y`." }),

  // ---------- 3.8 Scope and access ----------
  mc("u3r-28", "3.8", "moderate", {
    stem: "Consider the following method.",
    methods: `public static String rate(int stars)
{
    if (stars >= 4)
    {
        String word = "good";
    }
    else
    {
        String word = "poor";
    }
    return word;
}`,
    q: "Why does the method not compile?",
    c: ["`word` does not exist after the braces it is declared in.", "`word` is declared twice in one method.", "`word` might be changed by another method.", "`word` must be declared as an instance variable."],
    w: ["A local variable lives only inside the block where it is declared. Both blocks have ended when `return word;` is reached.",
      "The two declarations are in separate blocks, so they do not conflict.",
      "No other method can see a local variable.",
      "Declaring it once above the `if` is enough. It does not need to belong to the object."],
    v: { cases: [{ methods: "public static String rate(int stars) { if (stars >= 4) { String word = \"good\"; } else { String word = \"poor\"; } return word; }", run: "", error: "cannot find symbol" }, { methods: "public static String rate(int stars) { String word; if (stars >= 4) { word = \"good\"; } else { word = \"poor\"; } return word; }", run: "System.out.println(rate(4) + rate(3));", out: "goodpoor" }] } }),
  out("u3r-29", "3.8", "difficult", {
    classes: `class Dial
{
    private int level = 1;

    public void turn(int n)
    {
        int level = 10;
        level += n;
        bump(n);
    }

    private void bump(int n)
    {
        level += n;
    }

    public int getLevel()
    {
        return level;
    }
}`,
    code: `Dial d = new Dial();
d.turn(4);
d.turn(2);
System.out.println(d.getLevel());`,
    a: "7",
    w: "Inside `turn`, `level` means the local variable, which disappears when the method ends. `bump` has no local `level`, so it changes the instance variable: 1 + 4 + 2 is 7." }),

  // ---------- 3.9 this ----------
  mc("u3r-30", "3.9", "easy", {
    classes: `class Sail
{
    private int area;

    public Sail(int area)
    {
        area = area;
    }

    public int getArea()
    {
        return area;
    }
}`,
    code: `Sail s = new Sail(30);
System.out.println(s.getArea());`,
    q: "The code segment is intended to print 30. What is printed, and which change fixes it?",
    c: ["0 is printed. Use `this.area = area;` in the constructor.", "0 is printed. Use `area = this.area;` in the constructor.", "30 is printed, so the class needs no change.", "Nothing is printed. Use `int area = area;` in the constructor."],
    w: ["Both names in `area = area;` mean the parameter. `this.area` names the instance variable, so the value is stored in the object.",
      "This copies the instance variable, still 0, into the parameter. The object does not change.",
      "The parameter hides the instance variable, so the object never receives 30.",
      "The class compiles and prints 0. This change would not compile, because `area` is already the parameter's name."],
    v: "0" }),
  mc("u3r-31", "3.9", "moderate", {
    stem: "Consider the following class. The method `isTaller` is intended to return `true` when this tree is taller than `other`.",
    classes: `class Tree
{
    private int height;

    public Tree(int h)
    {
        height = h;
    }

    public boolean isTaller(Tree other)
    {
        return /* missing expression */;
    }
}`,
    q: "Which expression does NOT work as intended?",
    c: ["`this > other`", "`height > other.height`", "`this.height > other.height`", "`other.height < height`"],
    w: ["`this` is a reference to an object, and `>` compares numbers only. The heights have to be compared.",
      "`height` by itself means the height of the object the method was called on.",
      "`this.height` says the same thing in a longer way.",
      "The other tree being shorter is the same as this tree being taller."],
    v: { bare: true, cases: [{ classes: "class T { private int height; public T(int h) { height = h; } public boolean a(T o) { return this > o; } }", run: "", error: "bad operand types" }, { classes: "class T { private int height; public T(int h) { height = h; } public String a(T o) { return (height > o.height) + \" \" + (this.height > o.height) + \" \" + (o.height < height); } }", run: "System.out.println(new T(5).a(new T(3)));\nSystem.out.println(new T(3).a(new T(3)));", out: "true true true\nfalse false false" }] } }),
  out("u3r-32", "3.9", "difficult", {
    classes: `class Counter
{
    private int n = 0;

    public Counter up(int k)
    {
        n += k;
        return this;
    }

    public int get()
    {
        return n;
    }
}`,
    code: `Counter a = new Counter();
Counter b = a.up(3).up(4);
b.up(1);
System.out.println(a.get() + " " + (a == b));`,
    a: "8 true",
    w: "`up` returns `this`, the object it was called on, so both calls in the second line change the same object, and `b` refers to it too. The total is 3 + 4 + 1." }),

  // ---------- free response: writing a whole class ----------
  { id: "u3r-f1", skill: "frq3", type: "code", topic: "3.4", title: "The toll tag",
    prompt: "A `TollTag` is a card in a car that pays tolls. It stores the car's license plate, the money left, and the number of trips paid for.\n\nWrite the complete `TollTag` class: its instance variables, its constructor, and its methods.\n\n- The constructor takes the plate, a `String`, and the starting balance, a `double`. A new tag has no trips.\n- `payToll` takes a toll, a `double`. If the balance is at least the toll, it subtracts the toll, counts one trip, and returns `true`. If not, it changes nothing and returns `false`.\n- `addMoney` takes an amount and adds it to the balance.\n- `getSummary` returns a `String` in the form shown.",
    sample: "TollTag t = new TollTag(\"7KLM\", 10.0);\nt.payToll(6.5)     returns true\nt.payToll(6.5)     returns false\nt.addMoney(5.0)\nt.payToll(6.5)     returns true\nt.getSummary()     returns \"7KLM: 2 trips, 2.0 left\"",
    rows: [
      { name: "Class header and instance variables", earns: "Declares `public class TollTag` and private instance variables for the plate, the balance, and the trips, with fitting types." },
      { name: "Constructor", earns: "Has the header `TollTag(String, double)` with no return type, and stores both parameters in instance variables." },
      { name: "Trips start at 0", earns: "Each new tag starts with 0 trips, and the count is not `static`." },
      { name: "payToll compares", earns: "Compares the toll with the balance so that a toll equal to the balance is paid." },
      { name: "payToll changes the tag", earns: "When the toll is paid, subtracts it from the balance and adds 1 to the trips, and does neither when it is not paid." },
      { name: "payToll returns", earns: "Has return type `boolean` and returns `true` when paid and `false` when not." },
      { name: "addMoney and getSummary", earns: "`addMoney` is `void` and adds to the balance. `getSummary` returns, not prints, the `String` in the form shown." },
    ], notes: NOTE, solution: TOLL,
    verify: { classes: pub(TOLL), cases: [{ run: "TollTag t = new TollTag(\"7KLM\", 10.0);\nSystem.out.println(t.payToll(6.5));\nSystem.out.println(t.payToll(6.5));\nt.addMoney(5.0);\nSystem.out.println(t.payToll(6.5));\nSystem.out.println(t.getSummary());\nTollTag u = new TollTag(\"X\", 3.0);\nSystem.out.println(u.payToll(3.0) + \" \" + u.getSummary());", out: "true\nfalse\ntrue\n7KLM: 2 trips, 2.0 left\ntrue X: 1 trips, 0.0 left" }] } },
  { id: "u3r-f2", skill: "frq3", type: "code", topic: "3.5", title: "The step goal",
    prompt: "A `StepGoal` object follows one person's walking. It is made with a daily goal, a number of steps.\n\nWrite the complete `StepGoal` class.\n\n- `addDay` takes the number of steps walked in one day. A day meets the goal when the steps are at least the goal.\n- `getDaysMet` returns how many days so far met the goal.\n- `getStreak` returns the length of the current streak: how many days in a row, ending with the most recent day, met the goal.\n- `isAhead` takes another `StepGoal` and returns `true` when this person has walked more steps in total than the other person.",
    sample: "StepGoal ana = new StepGoal(8000);\nana.addDay(9000)\nana.addDay(8000)\nana.addDay(500)\nana.addDay(8100)\nana.getDaysMet()    returns 3\nana.getStreak()     returns 1",
    rows: [
      { name: "Class header and instance variables", earns: "Declares `public class StepGoal` and private instance variables that hold the goal, the total steps, the days met, and the streak." },
      { name: "Constructor", earns: "Has the header `StepGoal(int)` and stores the goal. The other values start at 0." },
      { name: "addDay keeps the total", earns: "Adds every day's steps to the total, whether or not the day met the goal." },
      { name: "addDay counts days met", earns: "Adds 1 to the days met when `steps >= goal`." },
      { name: "The streak", earns: "Adds 1 to the streak on a day that meets the goal and sets it back to 0 on a day that does not." },
      { name: "Accessors", earns: "`getDaysMet` and `getStreak` take no parameters and return the right `int`." },
      { name: "isAhead", earns: "Takes a `StepGoal` parameter and returns the result of comparing this total with the other object's total." },
    ], notes: NOTE + " In `isAhead`, `other.total` is allowed: a method can use the private variables of another object of its own class.", solution: STEP,
    verify: { classes: pub(STEP), cases: [{ run: "StepGoal ana = new StepGoal(8000);\nana.addDay(9000);\nana.addDay(8000);\nana.addDay(500);\nana.addDay(8100);\nSystem.out.println(ana.getDaysMet() + \" \" + ana.getStreak());\nStepGoal bo = new StepGoal(100);\nbo.addDay(25600);\nSystem.out.println(ana.isAhead(bo) + \" \" + bo.isAhead(ana));\nbo.addDay(1);\nSystem.out.println(bo.isAhead(ana) + \" \" + bo.getStreak());", out: "3 1\nfalse false\ntrue 0" }] } },
  { id: "u3r-f3", skill: "frq3", type: "code", topic: "3.7", title: "Numbered raffle tickets",
    prompt: "Raffle tickets are numbered 1, 2, 3, and so on, in the order they are made.\n\nWrite the complete `RaffleTicket` class.\n\n- The constructor takes the owner's name. It gives the ticket the next number.\n- `getSold` is called on the class, as in `RaffleTicket.getSold()`, and returns how many tickets have been made.\n- `isWinner` takes the number drawn and returns whether this ticket has that number.\n- `giveTo` takes another `RaffleTicket` and makes this ticket's owner the same as the other ticket's owner. The numbers do not change.\n- `getLabel` returns a `String` such as `\"#2 Mia\"`.",
    sample: "RaffleTicket a = new RaffleTicket(\"Leo\");\nRaffleTicket b = new RaffleTicket(\"Mia\");\nRaffleTicket.getSold()    returns 2\nb.isWinner(2)             returns true\na.giveTo(b)\na.getLabel()              returns \"#1 Mia\"",
    rows: [
      { name: "Class variable", earns: "Declares one `private static` variable that is used to number the tickets." },
      { name: "Instance variables", earns: "Declares private instance variables, not `static`, for the owner and the number." },
      { name: "Constructor stores the owner", earns: "Stores the parameter in the instance variable. If they have the same name, uses `this`." },
      { name: "Constructor numbers the ticket", earns: "Gives the first ticket 1, each later ticket the next number, and changes the class variable once for each ticket." },
      { name: "getSold", earns: "Is `public static`, returns the number of tickets made, and does not change it." },
      { name: "isWinner and getLabel", earns: "`isWinner` returns a `boolean` from a comparison of numbers. `getLabel` returns the `String` in the form shown." },
      { name: "giveTo", earns: "Is `void` and sets this ticket's owner from the parameter's owner. The other ticket is not changed." },
    ], notes: NOTE, solution: TICKET,
    verify: { classes: pub(TICKET), cases: [{ run: "RaffleTicket a = new RaffleTicket(\"Leo\");\nRaffleTicket b = new RaffleTicket(\"Mia\");\nSystem.out.println(RaffleTicket.getSold() + \" \" + b.isWinner(2) + \" \" + a.isWinner(2));\na.giveTo(b);\nSystem.out.println(a.getLabel() + \" \" + b.getLabel());", out: "2 true false\n#1 Mia #2 Mia" }] } },
];
