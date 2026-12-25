// The crawler quests. The words first came from the crawler project (tools/make-quests.mjs). They have been changed here since, so change them here, and do
// not run that tool again. The checker (algs-grader/crawler/tests) uses the same row names. date: the class it is started in. due: the class it is due.
export const quests = [
 {
  "n": 18,
  "title": "Your Monster",
  "date": "2027-01-06",
  "day": "Wed 1/6",
  "meeting": "Anatomy of a class",
  "ced": "3.3",
  "minutes": "15 + 5",
  "file": "src/mine/Monster.java",
  "intro": "A dungeon needs monsters. Write the class that every one of them is made from. When it works, every monster in the crawler is made from yours.",
  "write": "| | what it does |\n|---|---|\n| six `private` instance variables | a name, a health, the most health, an attack, a row and a column |\n| `new Monster(String monsterName, int startHealth, int attackPower, int startRow, int startCol)` | Health starts full: the health and the most health are both `startHealth`. The row comes before the column. |\n| `String getName()` | Returns the name. |\n| `int getHealth()` | Returns the health. |\n| `int getMaxHealth()` | Returns the health it started with. |\n| `int getAttack()` | Returns the attack. |\n| `int getRow()` | Returns the row. |\n| `int getCol()` | Returns the column. |",
  "steps": [
   "Open the `Monster.java` tab. Leave `package mine;` at the top: it keeps your classes apart from the game's.",
   "Inside the braces, declare the six instance variables, each one `private`. Press **Check**. The first row passes. The other rows say `FAIL` until you write the code they test.",
   "Write the constructor. Copy its header from the table exactly, and give every instance variable a value. Then write `getName` and `getAttack`. Press **Check**. The second row passes.",
   "Write `getHealth` and `getMaxHealth`. Press **Check**. The third row passes.",
   "Write `getRow` and `getCol`. Press **Check**. The last two rows above Yours pass.",
   "Do Yours, below. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "every instance variable is private",
   "new Monster(\"Grub\", 4, 2, 3, 5): the name and the attack",
   "health and the maximum both start at the health given",
   "the row comes first, then the column",
   "two monsters keep their own values"
  ],
  "start": [
   "An instance variable is declared inside the class and outside every method, as in `private int health;`. A variable declared inside the constructor disappears when the constructor ends.",
   "Five values come in and six variables need one. Two of the variables get the same parameter.",
   "If `getRow()` gives back the column, compare the order of the parameters in your header with the one you store in `row`."
  ],
  "stuck": "Breakpoint on the first line of your constructor, F5 (Mac: Fn+F5), **Check one quest**, `Quest18`. Step with F10 (Mac: Fn+F10) and watch `this` fill in, in the Variables pane.",
  "yours": {
   "title": "Its Own Line",
   "body": "Give your monster one more `private String` instance variable: a cry, a weakness, a smell, whatever it has. Give it a value in the constructor (it may use the name, as in `monsterName + \" hisses.\"`) and write a public getter for it with a name of your own, such as `getCry()`.\n\n- The getter has no parameters and returns your String.\n- Every monster gets a value from 1 to 60 characters long, on one line.\n- **In the game:** the first time the leader hits a monster, the monster says your line.",
   "rows": [
    "Yours: a private String of your own, with a getter",
    "Yours: its getter gives 1 to 60 characters for every monster"
   ]
  },
  "challenge": {
   "title": "The Chest",
   "file": "src/mine/Chest.java",
   "body": "A chest holds some gold and is locked or not.\n\n| | what it does |\n|---|---|\n| `new Chest(int startGold, boolean startLocked)` | A chest with that much gold, locked or not. |\n| `int getGold()` | Returns the gold. |\n| `boolean isLocked()` | Returns whether it is locked. |",
   "rows": [
    "new Chest(40, true): the gold, and locked",
    "two chests keep their own values",
    "every instance variable is private"
   ],
   "hints": [
    "`isLocked` returns a `boolean`, so the instance variable it returns is a `boolean` too.",
    "If making a second chest changes the first chest's gold, look for the word `static`."
   ]
  },
  "log": [
   "Why is every instance variable `private`, and what could code outside `Monster` do to a monster if `health` were public?",
   "Two monsters are made from one class. Where does each one keep its health, and which row of the table tests that?",
   "When does the line that gives your own String its value run, and what value does it get for a monster named Ogre?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 3,
  "section": "3",
  "due": "2027-01-11",
  "dueDay": "Mon 1/11"
 },
 {
  "n": 19,
  "title": "Two Ways to Make a Monster",
  "date": "2027-01-07",
  "day": "Thu 1/7",
  "meeting": "Constructors",
  "ced": "3.4",
  "minutes": "15 + 5",
  "file": "src/mine/Monster.java",
  "intro": "A level says how strong its monsters are, and not how much health they have. A second constructor takes the level and works out the rest.",
  "write": "| | what it does |\n|---|---|\n| `new Monster(String monsterName, int level)` | The monster stands at row 0, column 0. Its attack is `1 + level / 2`. Its health is your formula (Yours) and starts full. Its first statement calls the five-value constructor with `this(...)`. |",
  "steps": [
   "In `Monster.java`, under your first constructor, write the header `public Monster(String monsterName, int level)`.",
   "Make its first statement `this(...)` with five values: the name, 5 for the health, 1 for the attack, 0 and 0. Press **Check**. Three rows pass, and the row about the attack does not.",
   "Replace the 1 with the attack from the table. Press **Check**. The attack row passes.",
   "Replace the 5 with your own health formula (Yours, below). Press **Check**. Both rows of Yours pass.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "new Monster(\"Bat\", 4): the name, row 0 and column 0",
   "the attack is 1 + level / 2, levels 1 to 10",
   "health starts full at every level",
   "the two-value constructor starts with this(...)"
  ],
  "start": [
   "`this(...)` runs the other constructor. It must be the first statement, and it takes the same five values `new Monster(...)` would.",
   "At level 3 the attack is 2, not 2.5: `level / 2` is integer division.",
   "If health does not start full, look at what your five-value constructor does with its second value."
  ],
  "stuck": "Breakpoint on your `this(` line, F5 (Mac: Fn+F5), **Check one quest**, `Quest19`. F11 (Mac: Fn+F11) steps into the other constructor, and the Variables pane shows the values arriving.",
  "yours": {
   "title": "Your Formula",
   "body": "Health grows with the level. The formula is yours: `4 + level`, `level * 2`, `3 + level + level / 3`, or anything else that keeps to the rules.\n\n- Health is from 2 to 20 at every level from 1 to 10.\n- Health is never lower at a higher level, and level 10 has more than level 1.\n- **In the game:** every Grub, Bat and Ogre is made with your two-value constructor, so your formula decides their health.",
   "rows": [
    "Yours: health stays from 2 to 20 at levels 1 to 10",
    "Yours: health never drops as the level goes up, and level 10 has more than level 1"
   ]
  },
  "challenge": {
   "title": "Level One",
   "file": "src/mine/Monster.java",
   "body": "A third constructor, for a monster with only a name.\n\n| | what it does |\n|---|---|\n| `new Monster(String monsterName)` | The same monster as `new Monster(monsterName, 1)`. Its first statement is `this(...)`. |",
   "rows": [
    "new Monster(\"Imp\"): the name, the attack of level 1, row 0",
    "the same health as new Monster(\"Imp\", 1)",
    "it starts with this(...)"
   ],
   "hints": [
    "This constructor hands the work to the two-value one, which hands it to the five-value one.",
    "If the health differs from `new Monster(\"Imp\", 1)`, the level you pass on is not 1."
   ]
  },
  "log": [
   "What decides which constructor runs for `new Monster(\"Bat\", 4)`?",
   "If the rule for the most health changed, how many constructors would you edit, and why?",
   "What health does your formula give at level 7, and what keeps level 10 at 20 or below?"
  ],
  "points": 6,
  "yoursPoints": 2,
  "unit": 3,
  "section": "3",
  "due": "2027-01-14",
  "dueDay": "Thu 1/14"
 },
 {
  "n": 20,
  "title": "Hurt, Alive, Described",
  "date": "2027-01-07",
  "day": "Thu 1/7",
  "meeting": "Accessors, mutators, toString",
  "ced": "3.5",
  "minutes": "15 + 5",
  "file": "src/mine/Monster.java",
  "intro": "Getters read an object. Now write the methods that change one, and one that describes it. From here on, every hit in the game goes through your `takeDamage`.",
  "write": "| | what it does |\n|---|---|\n| `void takeDamage(int amount)` | Lowers the health by `amount`. Health never goes below 0. |\n| `boolean isAlive()` | True while the health is above 0. |\n| `String describe()` | One line about this monster, in your format (Yours). |\n\nOther classes call `describe()`. A `toString()` of your own also works in Java, and the AP subset scan flags it, because the exam never asks for one.",
  "steps": [
   "In `Monster.java`, write `takeDamage` so it takes the amount away from the health. Press **Check**. The first row passes.",
   "Stop the health at 0. Press **Check**. The row about two hits passes.",
   "Write `isAlive`. Press **Check**. The next two rows pass.",
   "Write `describe` in your own format (Yours, below). Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "takeDamage(3) on 10 health leaves 7, and the maximum stays 10",
   "two hits, 4 then 9, on 10 health leave 0, never below",
   "isAlive: true at 10 and at 1, false at 0",
   "a hit on one monster leaves another alone"
  ],
  "start": [
   "`takeDamage` changes the object and gives nothing back, so its return type is `void`.",
   "Subtract first. Then fix a health that went below 0.",
   "`isAlive` needs no `if`: a comparison is already true or false."
  ],
  "stuck": "Breakpoint inside `takeDamage`, F5 (Mac: Fn+F5), **Check one quest**, `Quest20`. Each stop is one hit: read `amount` and `health` before the line runs.",
  "yours": {
   "title": "Your Description",
   "body": "`describe()` returns one line in your format, such as `Grub 3/4, attack 2` or `Grub (hurt: 3 of 4)`.\n\n- It has the monster's name and its health right now, so it changes after a hit.\n- It is one line of at most 50 characters, and two monsters with different names get different lines.\n- **In the game:** press `M` and the game lists every monster with your `describe()`. Every hit goes through your `takeDamage`, and a monster falls when your `isAlive` says so.",
   "rows": [
    "Yours: describe() has the name and the health, and changes after a hit",
    "Yours: describe() is one line of at most 50 characters, different for different monsters"
   ]
  },
  "challenge": {
   "title": "Back from the Brink",
   "file": "src/mine/Monster.java",
   "body": "| | what it does |\n|---|---|\n| `int heal(int amount)` | Raises the health by `amount`, never above the most health. Returns how much the health really went up. |",
   "rows": [
    "heal(3) at 4 of 10 gives 7 and returns 3",
    "heal(9) at 7 of 10 stops at 10 and returns 3",
    "heal on full health returns 0"
   ],
   "hints": [
    "Keep the health from before you change it.",
    "The gain is the health after minus the health before, worked out after the cap."
   ]
  },
  "log": [
   "`takeDamage` is `void` and `isAlive` returns a `boolean`. What does each one do to the object, and what does each one hand back?",
   "Why does `Monster` keep the most health in an instance variable instead of working it out when someone asks?",
   "What does your `describe()` return for `new Monster(\"Grub\", 4, 2, 3, 5)` after `takeDamage(1)`?"
  ],
  "points": 6,
  "yoursPoints": 2,
  "unit": 3,
  "section": "3",
  "due": "2027-01-14",
  "dueDay": "Thu 1/14"
 },
 {
  "n": 21,
  "title": "A Hero from a Description",
  "date": "2027-01-14",
  "day": "Thu 1/14",
  "meeting": "A class from a spec",
  "ced": "3.3 to 3.5",
  "minutes": "30",
  "file": "src/mine/Hero.java",
  "intro": "This is the shape of free response question 2 on the AP exam: a description in words, and the whole class to write from it. Write `Hero` from the description below, start to finish.",
  "write": "A `Hero` is one member of the party. It has a name, a health, the most health it can have, and an attack.\n\nThe constructor `Hero(String heroName, int startHealth, int attackPower)` makes a hero at full health: the health and the most health both start at `startHealth`. `getName()`, `getHealth()`, `getMaxHealth()` and `getAttack()` return those values.\n\n`isAlive()` is true while the health is above 0. `takeDamage(int amount)` lowers the health by `amount`, never below 0. `heal(int amount)` raises the health by `amount`, never above the most health, and returns how much the health really went up. `setMaxHealth(int newMax)` changes the most health. If the health is then above it, the health is cut down to it.",
  "steps": [
   "Open the `Hero.java` tab. Read the description once and list the instance variables it needs. Declare them, `private`.",
   "Write the constructor, then the four getters. Press **Check**. The first row passes.",
   "Write `takeDamage`. Press **Check**. Its row passes.",
   "Write `heal`. Press **Check**. Its row passes.",
   "Write `isAlive`. Press **Check**. Its row passes.",
   "Write `setMaxHealth`. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "private fields, and new Hero(\"Rook\", 10, 4) gives back what it was given",
   "takeDamage: 3 on 10 leaves 7, and 15 more leaves 0",
   "heal: 3 at 4 of 10 returns 3, then 9 stops at 10 and returns 3",
   "isAlive: true above 0, false at 0",
   "setMaxHealth: 6 at 10 of 10 gives 6 of 6, then 12 gives 6 of 12"
  ],
  "start": [
   "Every value the description says a hero has is an instance variable. Every \"returns\" is a method that is not `void`.",
   "`heal` returns the gain after the cap, so keep the health from before you change it.",
   "`setMaxHealth` changes at most two things. Change the most health first, then check the health against it."
  ],
  "stuck": "Breakpoint on the first line of `heal`, F5 (Mac: Fn+F5), **Check one quest**, `Quest21`. Read `health` and `maxHealth` before each line runs.",
  "yours": {
   "title": "A Battle Cry",
   "body": "One more public method with a name of your own: no parameters, returns a String. It is what the hero says when stepping to the front, such as `battleCry()`.\n\n- The line has the hero's name in it.\n- It is one line of at most 60 characters.\n- **In the game:** your heroes are the party. When a hero steps to the front, it says your line, and so does the leader when a game starts.",
   "rows": [
    "Yours: a public method of your own with no parameters that returns a String",
    "Yours: its line has the hero's name and is at most 60 characters"
   ]
  },
  "challenge": {
   "title": "Badly Hurt",
   "file": "src/mine/Hero.java",
   "body": "| | what it does |\n|---|---|\n| `boolean isBadlyHurt()` | True when the health is below one third of the most health. |\n\nWith a most health of 10, a health of 3 is badly hurt and 4 is not. With 9, a health of 2 is and 3 is not.",
   "rows": [
    "max 10, health 3: badly hurt",
    "max 10, health 4: not badly hurt",
    "max 7, health 2: badly hurt",
    "max 7, health 3: not badly hurt",
    "max 9, health 2: badly hurt",
    "max 9, health 3: not badly hurt"
   ],
   "hints": [
    "`maxHealth / 3` is integer division: with 7 it is 2.",
    "Compare without dividing. Multiply the other side instead."
   ]
  },
  "log": [
   "Name one accessor and one mutator in `Hero`, and say how you can tell from the header.",
   "`heal` returns an `int`. What would a caller lose if `heal` were `void`?",
   "What does your own method do, and what does it return for `new Hero(\"Mote\", 7, 3)`?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 3,
  "section": "3",
  "due": "2027-01-21",
  "dueDay": "Thu 1/21"
 },
 {
  "n": 22,
  "title": "Hero Meets Monster",
  "date": null,
  "day": null,
  "meeting": "Objects as parameters and returns",
  "ced": "3.6",
  "minutes": "15 + 5",
  "file": "src/mine/Combat.java",
  "intro": "A method can take objects as parameters, change them, and hand one of them back. Your `Combat` now works on your `Hero` and your `Monster`.",
  "write": "| | what it does |\n|---|---|\n| `static int attack(Hero h, Monster m)` | The monster takes damage equal to the hero's attack. Returns how much health the monster really lost. The hero does not change. |\n| `static Monster strongerOf(Monster a, Monster b)` | Returns the one with more health right now. A tie returns `a`. It returns `a` or `b` itself, never a new `Monster`. |\n\nBoth are `static`, so they are called on the class: `Combat.attack(rook, grub)`.",
  "steps": [
   "Open the `Combat.java` tab.",
   "Write `attack`: keep the monster's health before, call its `takeDamage`, and return how much it went down. Press **Check**. The three `attack` rows pass.",
   "Write `strongerOf`. Press **Check**. Its two rows pass.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "attack(rook, ogre): the Ogre goes from 10 to 6, it returns 4, and rook is unchanged",
   "attack on a monster with 3 health left: it ends at 0 and attack returns 3",
   "attack on a monster at 0 returns 0",
   "strongerOf returns the very monster with more health, in either order",
   "strongerOf on a tie returns the first one"
  ],
  "start": [
   "`attack` calls a method on `m`. Because `m` refers to the caller's monster, not a copy, the caller sees the damage.",
   "What the monster really lost can be less than the attack: a monster at 3 health loses 3.",
   "`strongerOf` returns one of its parameters. Nothing new is made."
  ],
  "stuck": "Breakpoint on the `takeDamage` line inside `attack`, F5 (Mac: Fn+F5), **Check one quest**, `Quest22`. In the Variables pane, `m` has the same id as the monster the check made.",
  "yours": {
   "title": "Special Move",
   "body": "In `Combat`, a special move with this header exactly:\n\n```\npublic static int special(Hero h, Monster m)\n```\n\nThe rule is yours: double damage on a monster above half health, a finishing blow on a weak one, more from a stronger hero. The monster loses its health through its own `takeDamage`, and `special` returns what it really lost.\n\n- It never takes more than twice the hero's attack, and it returns exactly what the monster lost.\n- Two different situations give different damage: your rule depends on the hero, the monster, or both.\n- **In the game:** face a monster next to the leader and press `X` to use it, once per level.",
   "rows": [
    "Yours: special(hero, monster) returns what the monster lost, never more than twice the attack",
    "Yours: special does different damage in two different situations"
   ]
  },
  "challenge": {
   "title": "The Weakest of Three",
   "file": "src/mine/Combat.java",
   "body": "| | what it does |\n|---|---|\n| `static Monster weakestOf(Monster a, Monster b, Monster c)` | Returns the one with the least health. A tie goes to the one earliest in the list. |",
   "rows": [
    "the weakest is returned, wherever it is",
    "a tie goes to the earliest"
   ],
   "hints": [
    "Keep a variable for the weakest so far, and start it at `a`.",
    "A tie goes to the earliest, so replace the weakest only when another has strictly less."
   ]
  },
  "log": [
   "After `Combat.attack(rook, grub)`, the caller's `grub` has less health, though `attack` returned an `int`. Why?",
   "`strongerOf` returns `a` or `b`. What would go wrong if it returned a new `Monster` with the same values?",
   "In your special move, which situation does the most damage, and which values decide it?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 3,
  "section": "3",
  "due": null,
  "dueDay": null
 },
 {
  "n": 23,
  "title": "Static Combat",
  "date": null,
  "day": null,
  "meeting": "Static variables and methods",
  "ced": "3.7",
  "minutes": "15 + 5",
  "file": "src/mine/Combat.java and src/mine/Monster.java",
  "intro": "Your `Combat` takes over the game's arithmetic, and `Monster` keeps one count shared by every monster.",
  "write": "In `Combat`:\n\n| | what it does |\n|---|---|\n| `static int damage(int attackPower, int defense)` | The attack minus the defense, and always at least 1. |\n| `static int clamp(int value, int low, int high)` | `value`, kept from `low` to `high`, both ends included. |\n| `static int distance(int row1, int col1, int row2, int col2)` | How many squares apart two places are, across plus down. Never negative. |\n\nIn `Monster`:\n\n| | what it does |\n|---|---|\n| a `private static int` | how many monsters have been made, by either constructor |\n| `static int getMade()` | Returns that count. |",
  "steps": [
   "In `Combat.java`, write `damage`. Press **Check**. Its row passes.",
   "Write `clamp`. Press **Check**. Its row passes.",
   "Write `distance`. Press **Check**. Its row passes.",
   "In `Monster.java`, declare the static count and add 1 to it when a monster is made. Press **Check**. The row about the static field passes.",
   "Write `getMade`. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "damage: 4 against 1 is 3, 1 against 4 is 1, 3 against 3 is 1",
   "clamp keeps a value from low to high, both ends included",
   "distance counts across and down, never negative",
   "Monster.getMade() goes up by 1 for every new Monster, from either constructor",
   "the count is a private static field"
  ],
  "start": [
   "A static method has no object, so it can use only its parameters and static variables.",
   "Every monster must add 1 exactly once. One of your constructors already runs the other.",
   "`distance(4, 5, 1, 1)` must be 7, not -7."
  ],
  "stuck": "Breakpoint on the line that adds 1 to the count, F5 (Mac: Fn+F5), **Check one quest**, `Quest23`. Each stop is one new monster.",
  "yours": {
   "title": "Every Turn",
   "body": "In `Combat`, a method with this header exactly:\n\n```\npublic static String eachTurn(int turn)\n```\n\nIt returns a line to print at the end of that turn, or `\"\"` for nothing. What it says, and on which turns, is yours. It may use `Monster.getMade()`.\n\n- It gives `\"\"` on some turns from 1 to 12 and a line on others.\n- The same turn always gives the same line (no `Math.random`), at most 60 characters, on one line.\n- **In the game:** at the end of every turn, the game prints what your `eachTurn` returns.",
   "rows": [
    "Yours: Combat.eachTurn gives \"\" on some turns from 1 to 12 and a line on others",
    "Yours: the same turn gives the same line, at most 60 characters"
   ]
  },
  "challenge": {
   "title": "Percent",
   "file": "src/mine/Combat.java",
   "body": "| | what it does |\n|---|---|\n| `static int percent(int part, int whole)` | `part` out of `whole` as a whole percent, rounded down: 3 of 4 is 75. When `whole` is 0, it is 0. |",
   "rows": [
    "percent(3, 4) is 75",
    "percent(1, 3) is 33",
    "percent(7, 7) is 100",
    "percent(5, 0) is 0",
    "percent(0, 9) is 0"
   ],
   "hints": [
    "3 of 4 is 75: multiply before you divide.",
    "Dividing by 0 crashes, so check `whole` first."
   ]
  },
  "log": [
   "Why can a static method like `damage` not read a monster's health?",
   "`Monster.getMade()` is called on the class and `grub.getHealth()` on an object. Why the difference?",
   "On which turns does your `eachTurn` print something, and what decides it?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 3,
  "section": "3",
  "due": null,
  "dueDay": null
 },
 {
  "n": 25,
  "title": "This Monster, That Monster",
  "date": null,
  "day": null,
  "meeting": "Scope and this",
  "ced": "3.8, 3.9",
  "minutes": "15 + 5",
  "file": "src/mine/Monster.java",
  "intro": "Two monsters in one method: the one it was called on, and the one passed in. `this` tells them apart, and it fixes a bug that compiles without a word.",
  "write": "| | what it does |\n|---|---|\n| `new Monster(String name, int health, int attack, int row, int col)` | The same five-value constructor, with each parameter named after its instance variable. |\n| `boolean isStrongerThan(Monster other)` | True when this monster is stronger than `other`, by your rule (Yours). It changes neither monster. |",
  "steps": [
   "Rename the five-value constructor's parameters to `name`, `health`, `attack`, `row` and `col`, in the header and in the body.",
   "Press **Check**. The first row passes and the second does not. Read what the second one says before you change anything else.",
   "Fix the constructor with `this.`, as in `this.health = health;`. Press **Check**. The second row passes.",
   "Write `isStrongerThan` with your rule (Yours, below). Press **Check**. The rest of the rows test it.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "the five-value constructor's parameters are name, health, attack, row and col",
   "and every value still lands in its field",
   "isStrongerThan(Monster other) returns a boolean and changes neither monster",
   "never both ways, and never stronger than its own twin"
  ],
  "start": [
   "`health = health;` assigns the parameter to itself. The instance variable never changes.",
   "Inside `isStrongerThan`, `this` is the monster the method was called on and `other` is the one passed in. You may read `other`'s private variables: it is the same class.",
   "A monster is never stronger than its own twin. `>` and `>=` differ exactly there."
  ],
  "stuck": "Breakpoint in the constructor, F5 (Mac: Fn+F5), **Check one quest**, `Quest25`. The Variables pane shows the parameter `health` and, under `this`, the instance variable `health`.",
  "yours": {
   "title": "Your Rule for Stronger",
   "body": "What makes one monster stronger than another is yours: health, attack, a mix of both, the position.\n\n- Your rule looks at the other monster too: for the same monster, a different `other` can change the answer.\n- A monster with more health and more attack than another is always stronger.\n- **In the game:** at the start of each level, your `isStrongerThan` picks the pack leader among the ordinary monsters, and it hits 1 harder.",
   "rows": [
    "Yours: your rule looks at the other monster too",
    "Yours: more health and more attack is always stronger"
   ]
  },
  "challenge": {
   "title": "Side by Side",
   "file": "src/mine/Monster.java",
   "body": "| | what it does |\n|---|---|\n| `boolean isNextTo(Monster other)` | True when `other` is exactly one square away, across or down. Diagonal does not count. |",
   "rows": [
    "(3,5) and (3,6): next to",
    "(3,5) and (2,5): next to",
    "(3,5) and (4,6): not next to",
    "(3,5) and (3,5): not next to",
    "(0,0) and (0,2): not next to"
   ],
   "hints": [
    "Your `Combat.distance` already counts squares across and down.",
    "A monster is not next to itself: the distance is 0."
   ]
  },
  "log": [
   "In a constructor whose parameter is called `health`, what does `health = health;` do, and what does `this.health = health;` do?",
   "In the call `ogre.isStrongerThan(grub)`, which monster is `this` and which is `other`?",
   "State your rule for stronger in one sentence, and give two monsters where it does not just pick the one with more health."
  ],
  "points": 6,
  "yoursPoints": 2,
  "unit": 3,
  "section": "3",
  "due": null,
  "dueDay": null
 },
 {
  "n": 26,
  "title": "A Class of Your Own",
  "date": null,
  "day": null,
  "meeting": "Abstraction and program design",
  "ced": "3.1, 3.2",
  "minutes": "20 + 10",
  "file": "my/design26.txt, src/mine/YourClass.java and src/mine/Hook26.java",
  "intro": "Design a class of your own for a dungeon: a trap, a companion, a merchant, the weather, a lantern. Describe it first, the way an AP free response question would, then write it. `Hook26` uses it, turn by turn. A partner can answer your description as a free response.",
  "write": "| | |\n|---|---|\n| `my/design26.txt` | What your class is and keeps track of, then one line for each constructor and method: what it takes, what it returns, what it does. |\n| `src/mine/YourClass.java` | Your class, under a name of your own. At least two `private` instance variables, a constructor with a parameter, a method that returns a value, and a `void` method that changes an instance variable. |\n| `src/mine/Hook26.java` | Keeps one object of your class and uses it in `onTurn`, which is called at the end of every turn. |",
  "steps": [
   "Write `design26.txt` before any code.",
   "Press **+ your class**, above the editor, and give your class a name.",
   "Write its instance variables and its constructor.",
   "Open the `Hook26.java` tab. Above `onTurn`, keep one object of your class in a `private static` variable, made with `new`. Press **Check**. The first two rows pass.",
   "In your class, write the methods your description lists. Press **Check**. The third row passes.",
   "In `onTurn`, call your `void` method and return a line built from your other method. Return `\"\"` on turns with nothing to say. Press **Check**. The fourth row passes.",
   "Read the two rows of Yours. Fix `design26.txt` or `onTurn` if one of them fails.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "your class has at least two private instance variables, and no public ones",
   "it has a constructor with a parameter, and Hook26 makes one with new",
   "a method that returns a value, and a void method that changes a field",
   "Hook26.onTurn gives at least two different lines over turns 1 to 20"
  ],
  "start": [
   "`onTurn` is static and your object is not. A `private static` variable in `Hook26` keeps one object for the whole game.",
   "If `onTurn` gives the same line every time, your object is not changing: call your `void` method in `onTurn`.",
   "`my/design26.txt` names every method exactly as the code spells it."
  ],
  "stuck": "Breakpoint inside `onTurn`, F5 (Mac: Fn+F5), **Play the game**, then take a step. The Variables pane shows your object under the static variable.",
  "yours": {
   "title": "The Whole Design",
   "body": "The whole class is yours. Two rows check the parts other code and your partner depend on.\n\n- `my/design26.txt` names your class, and every constructor and public method in it.\n- `onTurn` returns `\"\"` on some turns, and no line longer than 60 characters.\n- **In the game:** at the end of every turn, the game prints what your `onTurn` returns.",
   "rows": [
    "Yours: my/design26.txt names your class, and every constructor and public method",
    "Yours: onTurn gives \"\" on some turn, and no line over 60 characters"
   ]
  },
  "challenge": {
   "title": "Two Ways to Make One",
   "file": "src/mine/YourClass.java",
   "body": "A second constructor for your class, with fewer values. It picks the rest itself, and its first statement is `this(...)`.",
   "rows": [
    "two constructors, one starting with this(...)"
   ],
   "hints": [
    "The second constructor takes fewer values and chooses the others.",
    "`this(...)` must be its first statement."
   ]
  },
  "log": [
   "Which of your class's values can change, and which method changes them?",
   "Your instance variables are private, though only `Hook26` uses your class. What does that protect?",
   "What does `onTurn` return on turn 10 with a party health of 20, and what in your object decides it?"
  ],
  "points": 6,
  "yoursPoints": 2,
  "unit": 3,
  "section": "3",
  "due": null,
  "dueDay": null
 },
 {
  "n": 27,
  "title": "Your Bestiary",
  "date": "2027-01-21",
  "day": "Thu 1/21",
  "meeting": "Array creation and access",
  "ced": "4.3",
  "minutes": "15 + 5",
  "file": "src/mine/Bestiary.java",
  "intro": "A bestiary is a book of monsters. Yours keeps its names, health and attack in three arrays of one fixed size, where index 2 in each array is the same monster.",
  "write": "| | what it does |\n|---|---|\n| three `private` arrays | a `String[]` of names, an `int[]` of health, an `int[]` of attack |\n| `new Bestiary(int size)` | Makes the three arrays, each `size` long. Nothing is in them yet. |\n| `int size()` | Returns how many slots there are. |\n| `void set(int index, String name, int hp, int atk)` | Puts one monster into slot `index` of all three arrays. |\n| `String getName(int index)`, `int getHealth(int index)`, `int getAttack(int index)` | Return what is in slot `index`. |",
  "steps": [
   "Open the `Bestiary.java` tab. Declare the three arrays, `private`. Do not give them a size here. Press **Check**. The first row passes.",
   "In the constructor, make each one with `new` and the size. Then write `size`. It uses `.length`, with no parentheses. Press **Check**. The second row passes.",
   "Write `set` and the three getters. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "three private arrays: a String[] and two int[]",
   "new Bestiary(5).size() is 5",
   "set(2, \"Wisp\", 6, 3), then the getters at index 2",
   "a slot nobody set holds null and 0",
   "two bestiaries keep their own arrays"
  ],
  "start": [
   "`names = new String[size];` makes an array of `size` slots, each holding `null`. An `int[]` starts with every slot at 0.",
   "An array's length is fixed when it is made. `size()` returns that length: `names.length`.",
   "`set` writes into all three arrays at the same index, so the three stay lined up."
  ],
  "stuck": "Breakpoint on the first line of `set`, F5 (Mac: Fn+F5), **Check one quest**, `Quest27`. Open the arrays in the Variables pane and watch slot 2 fill in.",
  "yours": {
   "title": "Your Monsters",
   "body": "A static method with this header exactly:\n\n```\npublic static Bestiary yours()\n```\n\nIt makes a bestiary of 4 to 6 slots, fills every one with a monster of your own, and returns it.\n\n- Every slot has a one-word name, and no name is used twice.\n- Every monster has health from 2 to 12 and attack from 1 to 4.\n- **In the game:** every Bat in the dungeon is one of your monsters, in the order of your bestiary.",
   "rows": [
    "Yours: Bestiary.yours() has 4 to 6 monsters, every slot filled, no name twice",
    "Yours: every one has health 2 to 12 and attack 1 to 4"
   ]
  },
  "challenge": {
   "title": "Every Slot Filled",
   "file": "src/mine/Bestiary.java",
   "body": "| | what it does |\n|---|---|\n| `boolean isFull()` | True when every slot has a name. |",
   "rows": [
    "a new Bestiary(3) is not full",
    "two of three set: not full. All three: full"
   ],
   "hints": [
    "A slot nobody set has a name of `null`.",
    "Return `false` the moment you find one. Return `true` only after the loop."
   ]
  },
  "log": [
   "Why is `size()` written with `.length` and no parentheses, when a String's length has them?",
   "What does `getName(4)` return on a `new Bestiary(5)` that nobody has set, and why?",
   "Which of your monsters is the strongest, and what makes it so?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4A",
  "due": "2027-01-22",
  "dueDay": "Fri 1/22"
 },
 {
  "n": 28,
  "title": "The Report Again",
  "date": "2027-01-22",
  "day": "Fri 1/22",
  "meeting": "Traversal: indexed for and enhanced for",
  "ced": "4.4",
  "minutes": "15 + 5",
  "file": "src/mine/Report.java",
  "intro": "The leader's swings on one level arrive in an array, so a method can go through them as often as it likes.",
  "write": "| | what it does |\n|---|---|\n| `static int hits(int[] swings)` | How many swings did more than 0. |\n| `static int total(int[] swings)` | All the damage added up. |\n| `static int biggest(int[] swings)` | The largest swing. No `Math.max`. |\n| `static double average(int[] swings)` | The total over the number of swings, misses included, as a `double`. |\n\nUse an indexed `for` in at least one of them and an enhanced `for` in at least one.",
  "steps": [
   "Open the `Report.java` tab. Write `hits` with an enhanced `for`: `for (int s : swings)`. Press **Check**. Its row passes.",
   "Write `total` with an indexed `for`: `for (int i = 0; i < swings.length; i++)`. Press **Check**. Its row passes, and so does the row about the two kinds of loop.",
   "Write `biggest`. Press **Check**. Its row passes.",
   "Write `average`. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "hits counts the swings above 0",
   "total adds them all",
   "biggest, wherever it is, without Math.max",
   "average is a double: total over the number of swings",
   "one indexed for and one enhanced for among the four"
  ],
  "start": [
   "An enhanced `for` gives you each value and no index. An indexed `for` gives you the index, and `swings[i]` is the value.",
   "Keep the biggest so far in a variable, and compare each swing with it.",
   "`average` can call `total`. Check what type both sides of the division are."
  ],
  "stuck": "Breakpoint inside the loop of `biggest`, F5 (Mac: Fn+F5), **Check one quest**, `Quest28`. Each stop is one swing: compare it with the biggest so far.",
  "yours": {
   "title": "Your Verdict, as a Method",
   "body": "Judge the level in your own words, in a method with this header exactly:\n\n```\npublic static String verdict(double average)\n```\n\nAn `if` and `else if` chain on the average picks it, with cutoffs you choose.\n\n- Averages from 0 to 9.5 give at least three verdicts, and each verdict covers one range of averages.\n- Every verdict is one line of at most 60 characters.\n- **In the game:** when the party leaves a level, the game reports the leader's swings with your four methods, then gives your verdict.",
   "rows": [
    "Yours: verdict(average) gives at least three verdicts, each one range of averages",
    "Yours: every verdict is one line of at most 60 characters"
   ]
  },
  "challenge": {
   "title": "The Weakest Hit Again",
   "file": "src/mine/Report.java",
   "body": "| | what it does |\n|---|---|\n| `static int smallestHit(int[] swings)` | The smallest swing above 0, or -1 when every swing missed. |",
   "rows": [
    "smallestHit({3, 0, 4, 6, 0}) is 3",
    "smallestHit({0, 0}) is -1",
    "smallestHit({0, 7, 2}) is 2"
   ],
   "hints": [
    "Starting the smallest at 0 cannot work: nothing above 0 is smaller.",
    "-1 already means \"none yet\". Replace it with the first hit you find."
   ]
  },
  "log": [
   "In `total`, what would change if the loop ran while `i <= swings.length`?",
   "Which of your methods could not be written with an enhanced `for`, if any, and why?",
   "What is the smallest average that gets the verdict your `if` chain tests first?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4A",
  "due": "2027-01-25",
  "dueDay": "Mon 1/25"
 },
 {
  "n": 29,
  "title": "Who Leads the Pack",
  "date": "2027-01-25",
  "day": "Mon 1/25",
  "meeting": "Standard array algorithms",
  "ced": "4.5",
  "minutes": "15 + 5",
  "file": "src/mine/Bestiary.java",
  "intro": "Four of the standard array algorithms, on your bestiary: the biggest, the smallest, a count, and a search.",
  "write": "| | what it does |\n|---|---|\n| `int strongestIndex()` | The index of the monster with the most health. A tie goes to the first. |\n| `int weakestIndex()` | The index of the monster with the least health. A tie goes to the first. |\n| `int countAbove(int hp)` | How many monsters have health above `hp`. |\n| `boolean contains(String name)` | True when a monster has that name. |",
  "steps": [
   "In `Bestiary.java`, write `strongestIndex`. Keep the index of the best so far, not its health. Press **Check**. Its row passes.",
   "Write `weakestIndex`. Press **Check**. Its row passes.",
   "Write `countAbove`. Press **Check**. Its row passes.",
   "Write `contains` with `.equals`. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "strongestIndex: the most health, a tie to the first",
   "weakestIndex: the least health, a tie to the first",
   "countAbove(hp) counts health strictly above hp",
   "contains(name), with equals"
  ],
  "start": [
   "Start the best index at 0 and the loop at 1.",
   "A tie goes to the first, so replace the best only when another is strictly more.",
   "A slot nobody set has a `null` name. Calling `.equals` on `null` crashes."
  ],
  "stuck": "Breakpoint inside the loop of `strongestIndex`, F5 (Mac: Fn+F5), **Check one quest**, `Quest29`. Watch the best index change.",
  "yours": {
   "title": "The Boss's Guard",
   "body": "Which monster guards the boss is yours to decide:\n\n```\npublic int bossIndex()\n```\n\nHealth, attack, a mix, the last slot: any rule that looks at the values.\n\n- It is always an index of one of the monsters.\n- The pick depends on the monsters' values: two bestiaries with the same places and different values can give different picks.\n- **In the game:** on a level with a boss, the first monster from your bestiary is your `bossIndex` one, guarding the boss.",
   "rows": [
    "Yours: bossIndex() is always one of the monsters",
    "Yours: the pick depends on the monsters' values, not only their places"
   ]
  },
  "challenge": {
   "title": "The Whole Pack",
   "file": "src/mine/Bestiary.java",
   "body": "| | what it does |\n|---|---|\n| `int totalHealth()` | Every monster's health, added up. |",
   "rows": [
    "totalHealth() adds every monster's health"
   ],
   "hints": [
    "An accumulator: a total that starts at 0 before the loop.",
    "An enhanced `for` over the health array is enough."
   ]
  },
  "log": [
   "Why does `strongestIndex` keep an index and not the biggest health?",
   "What does `countAbove(9)` return for a bestiary whose biggest health is 9, and why?",
   "State your `bossIndex` rule in one sentence."
  ],
  "points": 6,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4A",
  "due": "2027-01-26",
  "dueDay": "Tue 1/26"
 },
 {
  "n": 30,
  "title": "Turn Order",
  "date": "2027-01-26",
  "day": "Tue 1/26",
  "meeting": "Shift, reverse, swap",
  "ced": "4.5",
  "minutes": "15 + 5",
  "file": "src/mine/TurnOrder.java",
  "intro": "The party's marching order, in an array of names. Move it around without losing anyone.",
  "write": "| | what it does |\n|---|---|\n| a `private String[]` | the names, in order |\n| `new TurnOrder(String[] names)` | Keeps its own copy of the names, so the caller changing its array changes nothing here. |\n| `int size()`, `String get(int index)` | How many, and the name at an index. |\n| `void rotate()` | The first moves to the end. Everyone else moves up one. |\n| `void reverse()` | The order, back to front. |\n| `void swap(int i, int j)` | The names at `i` and `j` change places. |",
  "steps": [
   "Open the `TurnOrder.java` tab. Declare the array. In the constructor, make a new array and copy each name into it. Then write `size` and `get`. Press **Check**. The first row passes.",
   "Write `swap`. Press **Check**. Its row passes.",
   "Write `rotate`: keep the first, shift the rest up, put the first at the end. Press **Check**. Its two rows pass.",
   "Write `reverse`. `swap` can do the work. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "new TurnOrder({\"Rook\", \"Mote\", \"Ash\"}) keeps its own copy",
   "rotate(): the first goes to the end, the rest move up",
   "rotate() on one name changes nothing",
   "reverse(), odd and even length",
   "swap(i, j)"
  ],
  "start": [
   "`order = names;` keeps the caller's array, not a copy. Two names for one array.",
   "A swap needs a third variable to hold one value while the other moves.",
   "`reverse` swaps the first with the last and works inward. How many swaps, for 4 names and for 3?"
  ],
  "stuck": "Breakpoint on the first line of `rotate`, F5 (Mac: Fn+F5), **Check one quest**, `Quest30`. Open the array in the Variables pane and step through the shift.",
  "yours": {
   "title": "Who Goes First",
   "body": "A static method with this header exactly:\n\n```\npublic static int firstMover(int[] speeds)\n```\n\nIt returns the index of the fastest. When two or more tie for fastest, your rule picks: the first, the last, the one furthest back.\n\n- It always returns an index with the highest speed.\n- A comment right above it says how a tie is broken.\n- **In the game:** when a game starts, your `firstMover` on the heroes' attacks picks the leader, and `L` rotates your `TurnOrder` to the next one standing.",
   "rows": [
    "Yours: firstMover(speeds) is always an index with the highest speed",
    "Yours: a comment right above firstMover says how a tie is broken"
   ]
  },
  "challenge": {
   "title": "The Other Way Round",
   "file": "src/mine/TurnOrder.java",
   "body": "| | what it does |\n|---|---|\n| `void rotateBack()` | The last moves to the front. Everyone else moves back one. |",
   "rows": [
    "rotateBack(): the last comes to the front",
    "rotate() then rotateBack() is where it started"
   ],
   "hints": [
    "Keep the last, then shift from the back toward the front.",
    "Shifting from the front would copy one name over all the others."
   ]
  },
  "log": [
   "What goes wrong if the constructor says `order = names;`? Give a line of the caller's code that shows it.",
   "In `rotate`, why must the first name be kept in a variable before the loop?",
   "With speeds `{4, 9, 9, 2}`, which index does your `firstMover` return, and why?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4A",
  "due": "2027-01-28",
  "dueDay": "Thu 1/28"
 },
 {
  "n": 31,
  "title": "Your Inventory",
  "date": "2027-02-01",
  "day": "Mon 2/1",
  "meeting": "Wrapper classes, ArrayList",
  "ced": "4.7, 4.8",
  "minutes": "15 + 15",
  "file": "src/mine/Inventory.java",
  "intro": "What the party carries, as an `ArrayList<String>` that grows and shrinks. When yours works, the game keeps the party's things in it.",
  "write": "| | what it does |\n|---|---|\n| a `private ArrayList<String>` | one String for each item |\n| `new Inventory()` | An empty inventory. |\n| `void add(String item)` | One more of that item. |\n| `void addMany(String item, int count)` | `count` more of it. |\n| `int count(String item)` | How many of that item. |\n| `boolean remove(String item)` | Takes out ONE copy and returns true, or returns false when there is none. |\n| `int size()` | How many items in all. |",
  "steps": [
   "Open the `Inventory.java` tab. Under `package mine;`, add `import java.util.ArrayList;`.",
   "Declare the list and make it in the constructor. Press **Check**. The first row passes.",
   "Write `add`, `addMany` and `size`. Press **Check**. It compiles, and no new row passes yet: the next two rows need `count`, which you write next.",
   "Write `count`. Press **Check**. The rows about `add` and `addMany` pass.",
   "Write `remove`. It stops after the first copy. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "one private ArrayList<String>",
   "add, then count and size",
   "addMany(item, count)",
   "remove(item) takes one copy and returns true",
   "remove(item) with none returns false and changes nothing"
  ],
  "start": [
   "`items = new ArrayList<String>();` in the constructor. The list starts empty and grows with `add`.",
   "Items are Strings, so compare them with `.equals`.",
   "`remove` needs the index of the copy it takes out, so use an indexed loop, and return as soon as it is gone."
  ],
  "stuck": "Breakpoint inside the loop of `remove`, F5 (Mac: Fn+F5), **Check one quest**, `Quest31`. Watch `size()` drop by one.",
  "yours": {
   "title": "An Item of Your Own",
   "body": "Two static methods with these headers exactly:\n\n```\npublic static String yourItem()\npublic static int yourItemHeals()\n```\n\n`yourItem` is the name of something the party can eat or drink, and `yourItemHeals` is how much health it gives back.\n\n- The name is one lowercase word of 3 to 12 letters and none of these: potion, gold, shield, arrow, stone, key.\n- It heals from 1 to 4.\n- **In the game:** the first loot on every level also gives your item. Press `U` and the leader has it.",
   "rows": [
    "Yours: yourItem() is one new lowercase word",
    "Yours: yourItemHeals() is from 1 to 4"
   ]
  },
  "challenge": {
   "title": "How Many Kinds",
   "file": "src/mine/Inventory.java",
   "body": "| | what it does |\n|---|---|\n| `int kinds()` | How many different items, each counted once. Three arrows and a potion is 2. |",
   "rows": [
    "kinds() counts different items once each"
   ],
   "hints": [
    "Count an item only at its first copy in the list.",
    "For each item, look at the items before it. If none matches, it is the first."
   ]
  },
  "log": [
   "Why does `Inventory` use an `ArrayList` and not an array?",
   "In `remove`, what goes wrong if the loop keeps going after it removes a copy?",
   "What is your item, how much does it heal, and why that much?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4A",
  "due": "2027-02-02",
  "dueDay": "Tue 2/2"
 },
 {
  "n": 32,
  "title": "Your Party",
  "date": "2027-02-02",
  "day": "Tue 2/2",
  "meeting": "ArrayList traversal",
  "ced": "4.9",
  "minutes": "20 + 5",
  "file": "src/mine/Party.java",
  "intro": "Your heroes, in an `ArrayList<Hero>` of the `Hero` you wrote in Quest 21.",
  "write": "| | what it does |\n|---|---|\n| a `private ArrayList<Hero>` | the heroes, in order |\n| `new Party()` | An empty party. |\n| `void add(Hero hero)`, `int size()`, `Hero get(int index)` | Add one, count them, get one. |\n| `int totalHealth()` | Everyone's health right now, added up. |\n| `int strongestIndex()` | The index of the biggest attack. A tie goes to the first. |\n| `boolean anyAlive()` | True when at least one hero is still standing. |\n| `int find(String name)` | The index of the hero with that name, or -1. |",
  "steps": [
   "Open the `Party.java` tab and import `ArrayList`. Declare the list, make it in the constructor, and write `add`, `size` and `get`. Press **Check**. The first row passes.",
   "Write `totalHealth` with an enhanced `for` loop. Press **Check**. Its row passes.",
   "Write `anyAlive` with an enhanced `for` loop. Press **Check**. Its row passes.",
   "Write `strongestIndex` with an indexed loop. Press **Check**. Its row passes.",
   "Write `find` with an indexed loop. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "add, size and get(index) return the same heroes, in order",
   "totalHealth adds health now, not the maximum",
   "strongestIndex: the biggest attack, a tie to the first",
   "anyAlive: false only when every hero is at 0",
   "find(name): its index, or -1"
  ],
  "start": [
   "`heroes.get(i)` is a `Hero`, so `heroes.get(i).getAttack()` is that hero's attack.",
   "`anyAlive` can return true the moment it finds someone standing.",
   "`find` compares names with `.equals`, never `==`."
  ],
  "stuck": "Breakpoint inside the loop of `strongestIndex`, F5 (Mac: Fn+F5), **Check one quest**, `Quest32`. Expand `heroes` in the Variables pane: each element is one of your Hero objects.",
  "yours": {
   "title": "Who Steps Up",
   "body": "When the leader falls, who steps up is yours:\n\n```\npublic int nextLeader(int fallen)\n```\n\nThe healthiest, the strongest, the next in line: any rule.\n\n- It returns a living hero other than `fallen`, or -1 when nobody else is standing.\n- Your rule picks differently in two different parties.\n- **In the game:** when the leader falls, your `nextLeader` picks who steps to the front.",
   "rows": [
    "Yours: nextLeader(fallen) is a living hero, never the fallen one, or -1",
    "Yours: your rule picks differently in two different parties"
   ]
  },
  "challenge": {
   "title": "Roll Call",
   "file": "src/mine/Party.java",
   "body": "| | what it does |\n|---|---|\n| `String names()` | Every name, in order, separated by a comma and a space: `Rook, Mote, Ivy`. An empty party gives `\"\"`. |",
   "rows": [
    "names() lists every name, separated by a comma and a space",
    "an empty party gives \"\""
   ],
   "hints": [
    "Put the comma before every name but the first.",
    "An indexed loop knows which name is first."
   ]
  },
  "log": [
   "`totalHealth` adds `getHealth()`, not `getMaxHealth()`. When do the two give different totals?",
   "Your `Party` calls methods of your `Hero`. Which ones, and what would break if one of them were wrong?",
   "State your rule for who steps up, and say who it picks when the two left have the same health."
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4A",
  "due": "2027-02-04",
  "dueDay": "Thu 2/4"
 },
 {
  "n": 33,
  "title": "Wearing Off",
  "date": "2027-02-04",
  "day": "Thu 2/4",
  "meeting": "ArrayList algorithms; the remove-while-traversing trap",
  "ced": "4.10",
  "minutes": "15 + 5",
  "file": "src/mine/Powerups.java",
  "intro": "Each turn, every powerup loses a turn, and the ones at 0 come out of the list. Removing from a list while walking it is the trap of the day.",
  "write": "| | what it does |\n|---|---|\n| two `private` lists | an `ArrayList<String>` of names and an `ArrayList<Integer>` of turns left, lined up by index |\n| `new Powerups()` | None on. |\n| `void add(String name, int howLong)` | Switches one on. One you already have gets its turns set to `howLong`, with no second copy. |\n| `int size()`, `String getName(int index)`, `int getTurns(int index)` | How many are on, and each one's name and turns. |\n| `int bonus(String name, int amount)` | `amount` when that one is on, 0 when it is not. |\n| `String tick()` | One turn passes: each loses a turn, and every one at 0 is removed. Returns the names that wore off, separated by spaces. |",
  "steps": [
   "Open the `Powerups.java` tab and import `ArrayList`. Declare both lists and make them in the constructor. Write `size`, `getName` and `getTurns`.",
   "Write `add` so it puts a new name and its turns at the end of the lists. Press **Check**. The first row passes.",
   "Change `add` so a name you already have gets more turns, not a second copy. Press **Check**. The second row passes.",
   "Write `bonus`. Press **Check**. Its row passes.",
   "Write `tick`. When you remove index `i` from both lists, the next one moves into `i`. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "add, then size, getName and getTurns",
   "adding one you have tops up its turns, no second copy",
   "bonus(name, amount): the amount when it is on, 0 when not",
   "tick() takes a turn off each and returns what wore off",
   "two side by side wearing off are both removed"
  ],
  "start": [
   "`turns.get(i)` is an `Integer`. Java turns it into an `int` when you do arithmetic with it.",
   "Remove from both lists at the same index, or they stop lining up.",
   "After a remove at `i`, do not add 1 to `i`: the next one is at `i` now. A loop that runs backward avoids the problem."
  ],
  "stuck": "Breakpoint on the line in `tick` that removes, F5 (Mac: Fn+F5), **Check one quest**, `Quest33`. Watch `i` and `names.size()` after each remove.",
  "yours": {
   "title": "A Powerup of Your Own",
   "body": "Two static methods with these headers exactly:\n\n```\npublic static String yourPowerup()\npublic static int yourTurns()\n```\n\n- The name is one lowercase word of 3 to 12 letters and none of these: might, guard, regen.\n- It lasts from 3 to 15 turns.\n- **In the game:** the first powerup on every level also switches yours on, and while it lasts every hit is 1 stronger.",
   "rows": [
    "Yours: yourPowerup() is one new lowercase word",
    "Yours: yourTurns() is from 3 to 15"
   ]
  },
  "challenge": {
   "title": "Longest Left",
   "file": "src/mine/Powerups.java",
   "body": "| | what it does |\n|---|---|\n| `String longest()` | The name of the one with the most turns left. A tie goes to the first. `\"\"` when none are on. |",
   "rows": [
    "longest() names the one with the most turns left, \"\" when none"
   ],
   "hints": [
    "The standard maximum, on the turns list, keeping the name.",
    "Start with `\"\"` and 0, so an empty list returns `\"\"`."
   ]
  },
  "log": [
   "What goes wrong in `tick` if every pass of the loop adds 1 to `i`, even after a remove?",
   "Why are the turns an `ArrayList<Integer>` and not an `ArrayList<int>`?",
   "How long does your powerup last, and why that long?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4A",
  "due": "2027-02-09",
  "dueDay": "Tue 2/9"
 },
 {
  "n": 34,
  "title": "Find It",
  "date": "2027-02-16",
  "day": "Tue 2/16",
  "meeting": "Linear and binary search",
  "ced": "4.14",
  "minutes": "20",
  "file": "src/mine/Bestiary.java",
  "intro": "Two ways to find a name. Linear search checks every slot. Binary search halves a sorted array each time it looks.",
  "write": "| | what it does |\n|---|---|\n| `int linearSearch(String name)` | The index of the first monster with that name, or -1. |\n| `static int binarySearch(String[] sorted, String target)` | The index of `target` in an array sorted A to Z, or -1. Compares with `compareTo`. |\n| a `private static int` and `static int getProbes()`, `static void resetProbes()` | `binarySearch` adds 1 each time it looks at a middle. `getProbes` returns the count, and `resetProbes` sets it back to 0. |",
  "steps": [
   "In `Bestiary.java`, write `linearSearch`. Skip slots with a `null` name. Press **Check**. The first row passes.",
   "Declare the static probe count, and write `getProbes` and `resetProbes`.",
   "Trace one binary search by hand before you write it: 16 names, looking for the last one. Write down each `mid`.",
   "Write `binarySearch` with `low`, `high` and `mid`. Add 1 to the count each time it looks at `sorted[mid]`. Press **Check**. The last four rows pass."
  ],
  "rows": [
   "linearSearch(name): the index, or -1",
   "binarySearch finds every name in a sorted array of 16",
   "binarySearch returns -1 for names that are not there",
   "it never needs more than 5 probes for 16 names",
   "one array of one name, and an empty array"
  ],
  "start": [
   "`a.compareTo(b)` is negative when `a` comes first, 0 when they are equal, and positive when `a` comes after.",
   "When the middle comes before the target, the target can only be to the right: `low = mid + 1`.",
   "The loop runs while `low <= high`. With `<`, a one-name array is never looked at."
  ],
  "stuck": "Breakpoint on the `mid` line of `binarySearch`, F5 (Mac: Fn+F5), **Check one quest**, `Quest34`. Each stop is one probe: read `low`, `mid` and `high`.",
  "yours": null,
  "challenge": {
   "title": "Where It Would Go",
   "file": "src/mine/Bestiary.java",
   "body": "| | what it does |\n|---|---|\n| `static int insertAt(String[] sorted, String target)` | Where `target` would go to keep the array sorted: the index of the first name that does not come before it. A name already there gives its own index. |",
   "rows": [
    "insertAt(sorted, \"Aardvark\") is 0",
    "insertAt(sorted, \"Bear\") is 2",
    "insertAt(sorted, \"Goblin\") is 8",
    "insertAt(sorted, \"Zombie\") is 16",
    "insertAt(sorted, \"Grub\") is 8"
   ],
   "hints": [
    "The same halving as `binarySearch`, without stopping when it finds a match.",
    "When the loop ends, `low` is the answer."
   ]
  },
  "log": [
   "Why must the array be sorted before a binary search, and what can go wrong if it is not?",
   "How many probes does your `binarySearch` take to find the last of 16 names, and which middles does it look at?",
   "For 1,000 names, about how many probes does a binary search need, and how many might a linear search need?"
  ],
  "points": 5,
  "yoursPoints": 0,
  "unit": 4,
  "section": "4A",
  "due": "2027-02-18",
  "dueDay": "Thu 2/18"
 },
 {
  "n": 35,
  "title": "High Scores",
  "date": "2027-02-18",
  "day": "Thu 2/18",
  "meeting": "Selection sort and insertion sort",
  "ced": "4.15",
  "minutes": "20 + 5",
  "file": "src/mine/Scores.java",
  "intro": "A high-score table, highest first, sorted two ways. Trace each one on paper before you trust it.",
  "write": "| | what it does |\n|---|---|\n| `static void selectionSort(int[] scores)` | Sorts the array in place, highest first: for each place, find the best of the rest and swap it there. |\n| `static void insertionSort(int[] scores)` | The same order, by taking each score in turn and shifting the lower ones along until it fits. |\n\nNo `Arrays.sort`, and no second array.",
  "steps": [
   "Open the `Scores.java` tab. Write `selectionSort`: an outer loop for each place, an inner loop for the best of the rest, then a swap. Press **Check**. Its two rows pass.",
   "Trace `{40, 120, 75}` on paper, and write the array after each pass of the outer loop.",
   "Write `insertionSort`: take `scores[i]`, and while the one before it is lower, shift that one along. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "selectionSort puts the highest first",
   "selectionSort finds the best of the rest, then swaps it into place",
   "insertionSort puts the highest first",
   "insertionSort shifts with an inner while loop",
   "neither sort uses Arrays.sort or a second array"
  ],
  "start": [
   "The inner loop of selection sort keeps the index of the best, like `strongestIndex`.",
   "Insertion sort keeps the moving score in a variable, because shifting writes over its old place.",
   "Highest first means the comparisons point the other way from the usual A to Z: `>` where a lowest-first sort has `<`."
  ],
  "stuck": "Breakpoint on the swap in `selectionSort`, F5 (Mac: Fn+F5), **Check one quest**, `Quest35`. Each stop is one pass: expand `scores` and compare it with your trace.",
  "yours": {
   "title": "What Your Score Counts",
   "body": "How a game is scored is yours:\n\n```\npublic static int score(int gold, int steps, int monsters, int health)\n```\n\n`gold` collected, `steps` taken, `monsters` beaten, and the party's `health` left at the end.\n\n- It is never negative, and one more gold never lowers it.\n- It depends on at least two of the four.\n- **In the game:** when a game ends, the game shows your score and your high-score table, sorted by your `selectionSort`.",
   "rows": [
    "Yours: score(gold, steps, monsters, health) is never negative, and more gold never lowers it",
    "Yours: the score depends on at least two of the four"
   ]
  },
  "challenge": {
   "title": "Your Rank",
   "file": "src/mine/Scores.java",
   "body": "| | what it does |\n|---|---|\n| `static int rankOf(int[] sorted, int score)` | 1 plus how many scores in the sorted table are higher. A tie shares the rank. |",
   "rows": [
    "rankOf({120, 99, 75, 75, 40}, 130) is 1",
    "rankOf({120, 99, 75, 75, 40}, 99) is 2",
    "rankOf({120, 99, 75, 75, 40}, 80) is 3",
    "rankOf({120, 99, 75, 75, 40}, 75) is 3",
    "rankOf({120, 99, 75, 75, 40}, 10) is 6"
   ],
   "hints": [
    "Count the scores that are strictly higher.",
    "No score higher means rank 1."
   ]
  },
  "log": [
   "After two passes of your `selectionSort` on `{40, 120, 75, 10, 99}`, what is the array?",
   "Why does insertion sort keep the moving score in a variable before it shifts?",
   "What does your score reward, and what does it make a player do differently?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4A",
  "due": "2027-02-22",
  "dueDay": "Mon 2/22"
 },
 {
  "n": 36,
  "title": "The Level in 2D",
  "date": "2027-02-22",
  "day": "Mon 2/22",
  "meeting": "2D array creation and access",
  "ced": "4.11",
  "minutes": "15 + 5",
  "file": "src/mine/Level.java",
  "intro": "A level is rows of tiles. Your `Level` keeps them in a `String[][]`, row first.",
  "write": "| | what it does |\n|---|---|\n| a `private String[][]` | the tiles: `tiles[row][col]`, each a one-character String |\n| `new Level(String[] rows)` | One row of text per row, every row the same length. Each character becomes one tile. |\n| `int getRows()`, `int getCols()` | How many rows, and how many columns. |\n| `String tileAt(int row, int col)` | The tile there. Off the edge of the level is `\"#\"`, a wall. |\n| `void setTile(int row, int col, String tile)` | Changes one tile. Off the edge does nothing. |",
  "steps": [
   "Open the `Level.java` tab. Declare the 2D array, `private`. In the constructor, make it: as many rows as `rows.length`, as many columns as the first row's length.",
   "Fill it with a loop inside a loop: `rows[r].substring(c, c + 1)` is the tile at row `r`, column `c`. Press **Check**. The first row passes.",
   "Write `getRows` and `getCols`. Press **Check**. Their row passes.",
   "Write `tileAt`. Press **Check**. The two rows about reading a tile pass. If the first of them fails, look at the loops in your constructor.",
   "Write `setTile`. Press **Check**. Every row passes.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "one private String[][]",
   "getRows() and getCols()",
   "tileAt(row, col), row first, for every square",
   "off the edge is a wall",
   "setTile changes one square, and off the edge does nothing"
  ],
  "start": [
   "`tiles.length` is the number of rows. `tiles[0].length` is the number of columns.",
   "Check the row and the column before you touch the array. `tiles[-1][0]` crashes.",
   "Row first, always: `tiles[row][col]`."
  ],
  "stuck": "Breakpoint inside the inner loop of the constructor, F5 (Mac: Fn+F5), **Check one quest**, `Quest36`. Expand `tiles` in the Variables pane and watch one row fill.",
  "yours": {
   "title": "Your Level Is a Test Case",
   "body": "Two rows run your `Level` on your own level, `my/level.txt`. The notes at the top of that file say how to change it.\n\n- Every square of `new Level(...)` made from your level's rows is in place.\n- `setTile` on your level's `@` changes that square and no other.\n- **In the game:** every level, yours included, is held in your `Level`, so every step and every pickup goes through your `tileAt` and `setTile`.",
   "rows": [
    "Yours: your own my/level.txt, every square in place",
    "Yours: setTile on your level's @ changes that square and no other"
   ]
  },
  "challenge": {
   "title": "One Row as Text",
   "file": "src/mine/Level.java",
   "body": "| | what it does |\n|---|---|\n| `String rowText(int row)` | That row's tiles, joined into one String. |",
   "rows": [
    "rowText(row) gives that row back as one String"
   ],
   "hints": [
    "One loop over the columns of that row.",
    "Start with `\"\"` and add each tile."
   ]
  },
  "log": [
   "In `tiles[r][c]`, which number picks the row? How do you know?",
   "What does `tileAt(-1, 0)` return, and why is that better than an exception?",
   "How many rows and columns is your own level?"
  ],
  "points": 7,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4B",
  "due": "2027-02-23",
  "dueDay": "Tue 2/23"
 },
 {
  "n": 37,
  "title": "Count and Find",
  "date": "2027-02-23",
  "day": "Tue 2/23",
  "meeting": "Row-major and column-major traversal",
  "ced": "4.12",
  "minutes": "15 + 5",
  "file": "src/mine/Level.java",
  "intro": "Row by row is row-major. Column by column is column-major. You count and find tiles the first way, and your minimap draws the level your way.",
  "write": "| | what it does |\n|---|---|\n| `int countTiles(String tile)` | How many squares hold that tile. |\n| `int findRow(String tile)`, `int findCol(String tile)` | The row and the column of the first copy, row by row. -1 when there is none. |\n| `String column(int col)` | That column's tiles, top to bottom, as one String. |",
  "steps": [
   "In `Level.java`, write `countTiles` with a loop inside a loop. Press **Check**. Its row passes.",
   "Write `findRow` and `findCol`. Both search row by row and stop at the first copy. Press **Check**. Their two rows pass.",
   "Write `column`: one loop, down the rows. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "countTiles(tile) counts every copy",
   "findRow and findCol: the first copy, row by row",
   "findRow and findCol give -1 for a tile that is not there",
   "column(col) reads one column, top to bottom"
  ],
  "start": [
   "Row-major: the outer loop is the rows, the inner loop the columns.",
   "`findRow` and `findCol` can return from inside the inner loop.",
   "A whole row is `tiles[r]`, which an enhanced `for` can walk."
  ],
  "stuck": "Breakpoint on the `return` inside `findRow`, F5 (Mac: Fn+F5), **Check one quest**, `Quest37`. Read `r` and `c` when it stops.",
  "yours": {
   "title": "Your Minimap",
   "body": "A drawing of the level in symbols of your own:\n\n```\npublic String minimapRow(int row)\n```\n\nIt returns one row, one character for each square.\n\n- Walls and floor are drawn with characters other than `#` and `.`.\n- Each kind of tile gets its own character, the same one everywhere.\n- **In the game:** press `V` and the level is drawn row by row with your `minimapRow`, with the party where it stands.",
   "rows": [
    "Yours: minimapRow(row) is one character a square, with walls and floor redrawn",
    "Yours: each kind of tile gets its own character, the same one everywhere"
   ]
  },
  "challenge": {
   "title": "Column by Column",
   "file": "src/mine/Level.java",
   "body": "| | what it does |\n|---|---|\n| `int firstInColumn(String tile)` | The leftmost column that holds that tile, searching column by column. -1 when there is none. |",
   "rows": [
    "firstInColumn(tile): the leftmost column that has it"
   ],
   "hints": [
    "Column-major: the outer loop is the columns.",
    "Return the column the moment you find the tile."
   ]
  },
  "log": [
   "When there are two monsters, `findRow` and `firstInColumn` can find different ones. Draw a small level where they do.",
   "Which loop is on the outside in `column`, and why is there only one?",
   "Which character does your minimap use for a monster, and why?"
  ],
  "points": 6,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4B",
  "due": "2027-02-25",
  "dueDay": "Thu 2/25"
 },
 {
  "n": 38,
  "title": "Neighbors",
  "date": "2027-03-01",
  "day": "Mon 3/1",
  "meeting": "2D traces",
  "ced": "4.13",
  "minutes": "15 + 5",
  "file": "src/mine/Level.java",
  "intro": "The eight squares around a square, without falling off the edge of the level.",
  "write": "| | what it does |\n|---|---|\n| `int monstersAround(int row, int col)` | How many of the eight squares around (not counting the square itself) hold a monster, `M` or `B`. Squares off the edge count as nothing. |",
  "steps": [
   "In `Level.java`, write `monstersAround` with a loop from `row - 1` to `row + 1` and, inside it, a loop from `col - 1` to `col + 1`. Use `tileAt` for each square, so the edge is safe, and count the monsters. Press **Check**. The row about a level with no monsters passes.",
   "Skip the square itself. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "monstersAround in the middle counts all eight sides, M and B",
   "it never counts the square itself",
   "corners and edges count only what is inside, and never crash",
   "a level with no monsters gives 0 everywhere"
  ],
  "start": [
   "Two loops of three passes each visit nine squares. One of them is the square itself.",
   "`tileAt` already turns off-the-edge into `\"#\"`, which is not a monster.",
   "Trace `monstersAround(0, 0)` on paper first: which of the nine are off the edge?"
  ],
  "stuck": "Breakpoint inside the inner loop of `monstersAround`, F5 (Mac: Fn+F5), **Check one quest**, `Quest38`. Each stop is one neighbor: read `r`, `c` and the tile.",
  "yours": {
   "title": "Your Trap",
   "body": "Where traps are is yours:\n\n```\npublic boolean isTrap(int row, int col)\n```\n\nA rule built on the neighbors: a floor square with two monsters around it, a narrow passage between walls, a spot next to the boss.\n\n- It is never true on a wall, and it never crashes, on any square, edges included.\n- Your rule looks at the neighbors: on the checker's levels, some floor squares are traps and some are not.\n- **In the game:** stepping on one of your traps costs the leader 1 health. Two traps a level at most, and a trap never fells anyone.",
   "rows": [
    "Yours: isTrap never on a wall, and safe on every square, edges included",
    "Yours: your rule looks at the neighbors: some floor squares are traps and some are not"
   ]
  },
  "challenge": {
   "title": "Walls Around",
   "file": "src/mine/Level.java",
   "body": "| | what it does |\n|---|---|\n| `int wallsAround(int row, int col)` | How many of the four squares up, down, left and right are walls. Off the edge counts as a wall. |",
   "rows": [
    "wallsAround counts up, down, left and right only"
   ],
   "hints": [
    "Four `if` statements, no loop.",
    "`tileAt` already says off the edge is a wall."
   ]
  },
  "log": [
   "How many squares does `monstersAround` look at for a corner square, and how many of them are inside the level?",
   "What would go wrong if `monstersAround` read `tiles[r][c]` instead of calling `tileAt`?",
   "State your trap rule in one sentence, and say where your own level has a trap."
  ],
  "points": 6,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4B",
  "due": "2027-03-02",
  "dueDay": "Tue 3/2"
 },
 {
  "n": 39,
  "title": "Row by Row",
  "date": "2027-03-02",
  "day": "Tue 3/2",
  "meeting": "2D algorithms: row sums, column operations, search",
  "ced": "4.13",
  "minutes": "15 + 5",
  "file": "src/mine/Level.java",
  "intro": "An answer for every row, and the best column. Free response question 4 asks for exactly this kind of method.",
  "write": "| | what it does |\n|---|---|\n| `int[] goldPerRow()` | A new array, one count for each row: how many `$` that row holds. |\n| `int busiestColumn()` | The column with the most `M`. A tie goes to the leftmost. |",
  "steps": [
   "In `Level.java`, write `goldPerRow`. Make the array as long as the number of rows. Press **Check**. Its two rows pass.",
   "Write `busiestColumn`: for each column, count its `M`, and keep the best column so far. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play**, then **Play your own level**."
  ],
  "rows": [
   "goldPerRow() has one count for each row",
   "goldPerRow() on another level, gold in the last inside row",
   "busiestColumn(): the column with the most M",
   "busiestColumn() on a tie: the leftmost"
  ],
  "start": [
   "`new int[tiles.length]` starts every count at 0.",
   "`busiestColumn` needs the columns on the outside and a fresh count for each one.",
   "A tie goes to the leftmost, so replace the best only when a column has strictly more."
  ],
  "stuck": "Breakpoint at the end of the outer loop of `busiestColumn`, F5 (Mac: Fn+F5), **Check one quest**, `Quest39`. Each stop is one column: read its count and the best so far.",
  "yours": {
   "title": "Your Question",
   "body": "A question of your own about a level, and the code that answers it:\n\n```\npublic static String yourQuestion()\npublic String yourAnswer()\n```\n\nHow much gold for every monster? Which row is the most dangerous? How far is the door from the start?\n\n- The question ends with `?` and is at most 80 characters.\n- `yourAnswer` works the answer out from the tiles, at most 80 characters, so two different levels give two different answers.\n- **In the game:** when your own level starts, the game asks your question and gives your answer.",
   "rows": [
    "Yours: yourQuestion() is a question about a level, at most 80 characters",
    "Yours: yourAnswer() works it out: two different levels, two different answers"
   ]
  },
  "challenge": {
   "title": "Walls in Each Column",
   "file": "src/mine/Level.java",
   "body": "| | what it does |\n|---|---|\n| `int[] wallsPerColumn()` | A new array, one count for each column: how many `#` that column holds. |",
   "rows": [
    "wallsPerColumn() counts # in each column"
   ],
   "hints": [
    "As long as the number of columns.",
    "Either loop can be on the outside here. Each `#` adds 1 to its column's count."
   ]
  },
  "log": [
   "Why does `goldPerRow` make a new array instead of changing one of `Level`'s own?",
   "In `busiestColumn`, where does the count go back to 0, and what goes wrong if it does not?",
   "What does your question ask, and what is the answer for your own level?"
  ],
  "points": 6,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4B",
  "due": "2027-03-04",
  "dueDay": "Thu 3/4"
 },
 {
  "n": 40,
  "title": "Load It",
  "date": "2027-03-04",
  "day": "Thu 3/4",
  "meeting": "Text files with File and Scanner",
  "ced": "4.6",
  "minutes": "20 + 5",
  "file": "src/mine/Level.java and my/level.txt",
  "intro": "A level can come from a file. Now your `Level` reads `my/level.txt`.",
  "write": "| | what it does |\n|---|---|\n| `static Level load(String path) throws FileNotFoundException` | Reads the file with `new Scanner(new File(path))`, skips blank lines and lines that start with `//`, and returns a new `Level` of the rows that are left. |\n\nAt the top of `Level.java`, under `package mine;`:\n\n```\nimport java.io.File;\nimport java.io.FileNotFoundException;\nimport java.util.ArrayList;\nimport java.util.Scanner;\n```",
  "steps": [
   "Add the four imports.",
   "Write the header of `load` exactly, `throws` and all.",
   "Read the file a line at a time while `hasNext()` is true. Keep every line in an `ArrayList<String>`.",
   "Copy the list into a `String[]` and return `new Level(...)` of it. Press **Check**. Three rows pass, and the row about comment lines does not.",
   "Keep only the lines that are rows: skip blank lines and lines that start with `//`. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play**, then **Play your own level**."
  ],
  "rows": [
   "Level.load(path) reads a level file, row by row",
   "it skips // comment lines and blank lines",
   "one row is a level too",
   "load uses new Scanner(new File(path)) and declares throws FileNotFoundException"
  ],
  "start": [
   "`new Scanner(System.in)` reads the keyboard. `new Scanner(new File(path))` reads a file. Same methods.",
   "The number of rows is not known until the file is read, which is why the rows go into an `ArrayList` first.",
   "Trim each line before you test it, so spaces at the end do not become tiles."
  ],
  "stuck": "Breakpoint on the line that adds a row, F5 (Mac: Fn+F5), **Check one quest**, `Quest40`. Each stop is one line of the file.",
  "yours": {
   "title": "Your File Format",
   "body": "Make `my/level.txt` explain itself.\n\n- A comment line names each tile your level uses, as in `// # wall   . floor   @ start   M a rat`.\n- `Level.load(\"my/level.txt\")` gives a level that follows the rules: one `@`, at least one `+`, at most one `B`, and only the nine tiles.\n- **In the game:** when your level starts, your `load` reads `level.txt` too, and the game says whether it read the same level.",
   "rows": [
    "Yours: my/level.txt has a comment line that names each tile it uses",
    "Yours: Level.load(\"my/level.txt\") passes the game's level check"
   ]
  },
  "challenge": {
   "title": "Every Line",
   "file": "src/mine/Level.java",
   "body": "| | what it does |\n|---|---|\n| `static int countLines(String path) throws FileNotFoundException` | How many lines the file has, comments and blank lines included. |",
   "rows": [
    "countLines(path) counts every line, comments too"
   ],
   "hints": [
    "The same loop as `load`, with a counter and no tests.",
    "Close the Scanner when you are done."
   ]
  },
  "log": [
   "Why does `load` collect the rows in an `ArrayList` before it makes the `String[]`?",
   "What does `throws FileNotFoundException` tell a method that calls `load`?",
   "What does your legend say each tile is, and which tile in your level is there most?"
  ],
  "points": 6,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4B",
  "due": "2027-03-08",
  "dueDay": "Mon 3/8"
 },
 {
  "n": 41,
  "title": "The Play Log",
  "date": "2027-03-08",
  "day": "Mon 3/8",
  "meeting": "Data sets; ethical and social issues of data collection",
  "ced": "4.1, 4.2",
  "minutes": "15 + 10",
  "file": "src/mine/PlayLog.java and my/playlog.txt",
  "intro": "`my/playlog.txt` is the log of one game: one line a turn. Read it, and decide what a log should and should not record.",
  "write": "Each line of `my/playlog.txt` after the first is one turn, six values separated by spaces:\n\n```\nturn level row col health event\n12 2 3 5 17 hit\n```\n\n`event` is one word: `move`, `hit`, `hurt`, `loot`, `power`, `item`, `trap`, `level`, `won` or `lost`. The first line starts with `//`.\n\n| | what it does |\n|---|---|\n| a `private ArrayList<String>` | the lines, without the `//` line |\n| `new PlayLog(String path) throws FileNotFoundException` | Reads the file with `new Scanner(new File(path))`. |\n| `int turns()` | How many lines. |\n| `int count(String event)` | How many lines end with that event. |\n| `int deepestLevel()` | The biggest level number in the log. |",
  "steps": [
   "Open the `playlog.txt` tab and read it. It is given, and it is there to read.",
   "Open the `PlayLog.java` tab and add the imports from Quest 40. Declare the list and write the constructor. Press **Check**. The row about the list passes.",
   "Write `turns`. Press **Check**. The first row passes.",
   "Write `count`. `line.split(\" \")` gives the six values. Press **Check**. Its row passes.",
   "Write `deepestLevel`. `Integer.parseInt` makes one of the values a number. Press **Check**. Every row above Yours passes.",
   "Do Yours. Press **Check**.",
   "Press **Play** and find it in the game."
  ],
  "rows": [
   "new PlayLog(path) reads every line but the comment: turns()",
   "count(event) counts the lines with that last word",
   "deepestLevel() is the biggest level number",
   "the lines are kept in a private ArrayList<String>, read with Scanner and File"
  ],
  "start": [
   "`line.split(\" \")[5]` is the event and `[1]` is the level, both Strings.",
   "Skip the line that starts with `//` when you read the file, so the other methods never see it.",
   "`deepestLevel` is a maximum, so start it below any level."
  ],
  "stuck": "Breakpoint inside the loop of `count`, F5 (Mac: Fn+F5), **Check one quest**, `Quest41`. Each stop is one line: read its `split` in the Variables pane.",
  "yours": {
   "title": "A Question About Your Game",
   "body": "A question about a game, answered from its log:\n\n```\npublic static String yourQuestion()\npublic String yourAnswer()\n```\n\nHow many turns did each level take? How often was the party hurt? Where did the health drop lowest?\n\n- The question ends with `?` and is at most 80 characters.\n- `yourAnswer` works it out from the lines, at most 80 characters, so two different logs give two different answers.\n- **In the game:** when a game ends, the game asks your question and answers it from that game's log.",
   "rows": [
    "Yours: yourQuestion() is a question about a game, at most 80 characters",
    "Yours: yourAnswer() works it out: two different logs, two different answers"
   ]
  },
  "challenge": {
   "title": "The Closest Call",
   "file": "src/mine/PlayLog.java",
   "body": "| | what it does |\n|---|---|\n| `int lowestHealth()` | The smallest health in the log. |",
   "rows": [
    "lowestHealth() is the smallest health in the log"
   ],
   "hints": [
    "The health is `split(\" \")[4]`.",
    "A minimum: start it at the first line's health, or at a value no health can reach."
   ]
  },
  "log": [
   "The log records where the player was on every turn. Who could learn what from that, if a game sent it somewhere?",
   "Name one thing the log does not record that a game company might want, and say whether it should.",
   "What does your question ask, and what is the answer for the log in `my/playlog.txt`?"
  ],
  "points": 6,
  "yoursPoints": 2,
  "unit": 4,
  "section": "4B",
  "due": "2027-03-09",
  "dueDay": "Tue 3/9"
 },
 {
  "n": 42,
  "title": "Trace It",
  "date": "2027-03-15",
  "day": "Mon 3/15",
  "meeting": "Recursion, tracing only",
  "ced": "4.16, 4.17",
  "minutes": "25",
  "file": "src/mine/Reach.java and my/trace42.txt",
  "intro": "`Reach.java` is given: a recursive method that asks whether the door can be reached, and two small recursive methods. You never write a recursive method. You trace these on paper, and write what you find in `my/trace42.txt`.",
  "write": "`Reach.canReach(map, row, col)` marks each square it visits with `\"v\"` and tries up, right, down, then left. `||` stops at the first `true`. Trace it on this level, from the `@`. Rows and columns count from 0, so the `@` is at 1,1.\n\n```\n######\n#@.#.#\n##..+#\n######\n```\n\n`my/trace42.txt` holds your answers, one after each colon:\n\n| line | your answer |\n|---|---|\n| `reachable:` | `yes` or `no`: can `canReach`, started at the `@`, reach the door, `+`? |\n| `calls:` | How many times `canReach` was called in all, the first call included. |\n| `third:` | The third square it marked `\"v\"`, as `row,col`. |\n| `digits(40712):` | What `Reach.digits(40712)` returns. |\n| `fold(\"crawl\"):` | What `Reach.fold(\"crawl\")` returns. |",
  "steps": [
   "Open the `Reach.java` tab and read all of it. Do not change it.",
   "Trace `digits(40712)` on paper: one line per call, down to the base case, then back up with the values. Write your answer in `trace42.txt`. Press **Check**. Its row passes.",
   "Trace `fold(\"crawl\")` the same way, and write your answer. Press **Check**. Its row passes.",
   "Copy the level onto paper. Trace `canReach` from the `@`. Write one line for each call: the row, the column, and what it returns. Indent a line when it is called from the one above.",
   "Mark each square with a v as you go. Note the third one, and count the lines.",
   "Write your last three answers in `trace42.txt`. Press **Check**. Every row passes."
  ],
  "rows": [
   "reachable: canReach from the @ on the level above",
   "calls: how many calls that one canReach made in all",
   "third: the third square it marked v, as row,col",
   "digits(40712)",
   "fold(\"crawl\")"
  ],
  "start": [
   "Every call adds 1 to `calls`, even one that returns at once because it is off the edge or on a wall.",
   "`||` stops at the first `true`: once a call reaches the door, the directions after it are never tried.",
   "A square is marked `\"v\"` before the four calls from it, so the first square marked is the `@`."
  ],
  "stuck": "",
  "yours": null,
  "challenge": {
   "title": "The Middles",
   "file": "my/trace42.txt",
   "body": "`Reach.search` is a recursive binary search. Trace `search` for 45 in `{2, 5, 8, 12, 16, 23, 38, 56, 72, 91}`, from `low` 0 and `high` 9, and write the middle values it checks, in order, after `search(45):`, separated by spaces.",
   "rows": [
    "search(45): the middle values search checks, in order"
   ],
   "hints": [
    "`mid = (low + high) / 2` is integer division.",
    "45 is not in the array, so the search ends when `low` passes `high`."
   ]
  },
  "log": [
   "What is the base case of `digits`, and what would happen without it?",
   "Why does `canReach` mark a square before it makes the four calls, and not after?",
   "Which direction did `canReach` try first that led nowhere?"
  ],
  "points": 5,
  "yoursPoints": 0,
  "unit": 4,
  "section": "4B",
  "due": "2027-03-16",
  "dueDay": "Tue 3/16"
 }
];
