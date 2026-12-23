// Lab 5, Count the Bytes: what the student reads beside the code, and the file they start with. Each object has four versions. The server
// (algs-grader/labs/bytes) picks the same one and has the answers. After any change to OBJECTS, run labs/bytes/verify.mjs there.
import { hash } from "./counts-work.js";
export const ITEMS = ["1", "2", "3", "4", "5", "6"];
const one = (name, body) => ({ code: `class ${name} {\n${body.split("; ").map((l) => "    " + l.replace(/;?$/, ";")).join("\n")}\n}` });
const nodes = (outer, kind, body, n) => ({ code: `class ${outer} {\n    ${kind} {\n${body.split("; ").map((l) => "        " + l.replace(/;?$/, ";")).join("\n")}\n    }\n    // ...\n}`, ask: `${n} \`Node\` objects. Count only the nodes.` });
export const OBJECTS = [
  { title: "One object", ask: (v) => `One \`${v.code.match(/class (\w+)/)[1]}\` object.`, versions: [one("Date", "int day; int month"), one("Place", "double lat; double lon; boolean open"), one("Ticket", "long number; char row; int seat"), one("Pixel", "byte red; byte green; byte blue")] },
  { title: "References", ask: (v) => `One \`${v.code.match(/class (\w+)/)[1]}\` object. Do not count the things it refers to.`, versions: [one("Song", "String title; String artist; int seconds"), one("Edge", "Point from; Point to; double length; boolean open"), one("Player", "String name; int[] scores; int best; boolean active"), one("Level", "char[][] map; Level next; long seed; int number")] },
  { title: "An array", ask: () => "This array.", versions: [{ code: "new int[25]" }, { code: "new char[45]" }, { code: "new boolean[100]" }, { code: "new short[33]" }] },
  { title: "An object and its arrays", ask: (v) => `One \`${v.code.match(/class (\w+)/)[1]}\` object, and the arrays it makes.`, versions: [one("IntList", "int[] data = new int[100]; int size"), one("Hand", "char[] suits = new char[5]; int[] ranks = new int[5]"), one("Board", "boolean[] open = new boolean[64]; int n; int count"), one("Samples", "double[] values = new double[50]; long taken; boolean full")] },
  { title: "Linked nodes", ask: (v) => v.ask, versions: [nodes("Deque", "class Node", "int item; Node next; Node prev", 100), nodes("Stack", "static class Node", "int item; Node next", 100), nodes("Queue", "class Node", "double item; Node next", 50), nodes("Bag", "static class Node", "String item; Node next; boolean seen", 200)] },
  { title: "Two dimensions", ask: () => "This array, with its rows.", versions: [{ code: "new int[10][20]" }, { code: "new boolean[100][100]" }, { code: "new double[5][8]" }, { code: "new char[8][30]" }] },
];
/** The object a student has now. `round` is how many times this one was replaced. */
export const objectOf = (set, k, round = 0) => { const o = OBJECTS[k - 1], v = o.versions[(hash(`${set}/bytes/${k}`) + round) % 4]; return { title: o.title, code: v.code, ask: o.ask(v) }; };

export const bytes = {
  task: "bytes", n: 5, lab: true, title: "Count the Bytes", gates: [],
  topic: "Memory: objects, arrays, padding",
  main: { file: "WeatherLog.java", args: "", label: "" },
  score: (lab) => Math.round((8 * Object.keys(lab?.done || {}).length + (lab?.part || 0)) * 10) / 10,
  read: `How much memory does an object take? You can work it out from its variables.

| Type | Bytes |
|---|---|
| \`boolean\`, \`byte\` | 1 |
| \`char\`, \`short\` | 2 |
| \`int\`, \`float\` | 4 |
| \`long\`, \`double\` | 8 |
| A reference: a \`String\`, an array, any object | 8 |

- **An object** takes 16 bytes of overhead, plus its variables.
- **An object of an inner class** takes 8 more, for a reference to the outer object. A \`static\` nested class does not.
- **An array** takes 24 bytes, plus its items. An array of objects or of arrays holds references, 8 bytes each. The things they refer to are extra.
- **Each** object and each array is rounded up to a multiple of 8. This is **padding**.

Step through a few:

[[fig memory]]

[[ask Why is anything rounded up to a multiple of 8? || The computer reads memory in pieces of 8 bytes. An object that starts at a multiple of 8 can be read faster.]]

[[ask What takes more memory: an int[1000], or 1,000 Integer objects in an array? || The int array is 24 + 4,000 = 4,024 bytes. Each Integer is 16 + 4 = 20, rounded up to 24, and its reference is 8 more. That is 24 + 32,000 = 32,024 bytes, about 8 times as much.]]

These are the numbers in the book. Your own Java can use less, because it can store references in 4 bytes.

For example, \`class Counter { String name; int count; }\` takes 16 + 8 + 4 = 28 bytes, rounded up to 32. The characters of the name are extra.

Lab 5 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read pages 200 to 204.`,
  part1: `How many bytes does each one take? Work it out on paper. You get one answer for each. If it is wrong, you see how to count it, and you get another one to try.`,
  part2: `\`WeatherLog\` keeps one reading for every hour. It works, and it is far too big. **Make it smaller without changing what it does.**

| | what it promises |
|---|---|
| \`new WeatherLog(int capacity)\` | Room for this many readings. An \`IllegalArgumentException\` if it is less than 1. |
| \`int size()\` | How many readings were added. |
| \`void add(double temperature, int humidity, boolean rain)\` | Adds one. The temperature is from -60.0 to 60.0, with one decimal. The humidity is from 0 to 100. Anything else is an \`IllegalArgumentException\`. A full log is an \`IllegalStateException\`. |
| \`double temperature(int i)\`, \`int humidity(int i)\`, \`boolean rain(int i)\` | Reading i, counting from 0, exactly as it was added. An \`IndexOutOfBoundsException\` if there is no reading i. |

**The limit:** a full log of n readings takes at most **8n + 200** bytes.

1. Count the bytes for one reading in the class you were given. Count everything it refers to.
2. Decide what one reading needs. How many different temperatures are there? What is the smallest type that can hold that many values?
3. Get rid of the object for each reading. Think of one array for each kind of number.
4. Press **Check my class**. Eight tests check that it still works, and eight check its size. Both have to pass for the points.

**Challenge, not graded:** 3n + 200 bytes.`,
  starters: {
    "WeatherLog.java": `import edu.princeton.cs.algs4.StdOut;
import java.util.ArrayList;

public class WeatherLog {

    private class Reading {
        private Double temperature;
        private Integer humidity;
        private String rain;    // "yes" or "no"
    }

    private final int capacity;
    private final ArrayList<Reading> readings;

    public WeatherLog(int capacity) {
        if (capacity < 1) {
            throw new IllegalArgumentException("capacity");
        }
        this.capacity = capacity;
        readings = new ArrayList<Reading>();
    }

    public int size() {
        return readings.size();
    }

    public void add(double temperature, int humidity, boolean rain) {
        if (temperature < -60 || temperature > 60) {
            throw new IllegalArgumentException("temperature");
        }
        if (humidity < 0 || humidity > 100) {
            throw new IllegalArgumentException("humidity");
        }
        if (readings.size() == capacity) {
            throw new IllegalStateException("The log is full");
        }
        Reading r = new Reading();
        r.temperature = temperature;
        r.humidity = humidity;
        r.rain = rain ? "yes" : "no";
        readings.add(r);
    }

    public double temperature(int i) {
        return readings.get(i).temperature;
    }

    public int humidity(int i) {
        return readings.get(i).humidity;
    }

    public boolean rain(int i) {
        return readings.get(i).rain.equals("yes");
    }

    public static void main(String[] args) {
        WeatherLog log = new WeatherLog(3);
        log.add(21.5, 40, false);
        log.add(-3.7, 95, true);
        for (int i = 0; i < log.size(); i++) {
            StdOut.println(log.temperature(i) + " " + log.humidity(i) + " " + log.rain(i));
        }
    }
}
`,
  },
};
