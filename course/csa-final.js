// The AP CS A final project: a new part for the crawler. It opens in the editor as #work-final. The checker is FinalCheck.java and the
// methods are given/Dungeon.java, both in algs-grader/crawler/host. When a method changes there, change the table here too.
export const FINAL = {
  n: -1, final: true, title: "A new part for the crawler", file: "my/plan.txt src/mine/NewPart.java",
  dates: { plan: "2027-05-18", runs: "2027-05-27", show: "2027-06-03", show2: "2027-06-08" },
  body: `Design a new part for the crawler, write its classes, and put it in the game. Then show it to the class. 30 points.

## What it has to have

- A class of your own beside \`NewPart\`, with at least two private instance variables, a constructor with a parameter, and a method that takes a parameter and returns a value.
- An array, a 2D array, or an \`ArrayList\` that changes while the game is played.
- Something the player sees, something the player chooses, and something that changes in the game.

**Ideas.** A merchant with prices. Traps that wait on the map. A pet that finds things. Weather that moves from square to square. A list of jobs with prizes. A map that remembers where the player has been.

## Steps

1. Write \`plan.txt\`. It is due May 18, before the code.
2. Press **+ your class** and write your class.
3. In \`NewPart\`, declare your private instance variables, and make your objects in the constructor.
4. Get one small thing in the game first, such as one letter on the map. Press **Play** to see it.
5. Add the rest a little at a time. Press **Check** after each piece.
6. Have a version that runs by May 27. A partner plays it that day.
7. Fix what the partner found.

## When the game calls your part

| In \`NewPart\` | When |
|---|---|
| \`NewPart()\` | Once, when a game starts. |
| \`startLevel(Dungeon d)\` | When a level starts, before the first move. The marks from the last level are gone. |
| \`endTurn(Dungeon d)\` | At the end of every turn. |
| \`getLabel(int number)\` | To get the words on the player's three buttons, 1, 2, and 3. A button with \`""\` is not shown. |
| \`choose(Dungeon d, int number)\` | When the player presses a button. The keys are \`H\` for 1, \`J\` for 2, and \`K\` for 3. It does not use up a turn. |

## What a Dungeon can do

| Method | What it does |
|---|---|
| \`int getTurn()\` | The number of turns so far. |
| \`int getLevel()\` | The level, 1 to 4. |
| \`int getRows()\`, \`int getCols()\` | The size of the level. |
| \`int getRow()\`, \`int getCol()\` | Where the leader is. |
| \`String getTile(int row, int col)\` | What is on a square: \`"."\` floor, \`"#"\` wall, \`"$"\` loot, \`"*"\` power up, \`"N"\` person, \`"+"\` door, \`"M"\` living monster, \`"B"\` living boss. Outside the level it is \`"#"\`. |
| \`boolean setTile(int row, int col, String tile)\` | Puts floor, a wall, or loot where one of those three was. It returns \`false\` and changes nothing in the outer wall, where the leader is, or on any other square. |
| \`void mark(int row, int col, String letter)\` | Draws one letter on the map. \`""\` takes it away. |
| \`void say(String message)\` | Adds a line to the messages. |
| \`String getLeaderName()\` | The leader's name. |
| \`int getLeaderHealth()\`, \`int getLeaderMaxHealth()\` | The leader's health, and the most it can be. |
| \`void healLeader(int amount)\` | Gives health, up to the most it can be. |
| \`void hurtLeader(int amount)\` | Takes health. It always leaves at least 1. |
| \`int getMana()\`, \`void addMana(int amount)\` | The mana, and a way to change it. A negative amount takes mana away. |
| \`int countItem(String item)\` | How many of an item the party has, such as \`"gold"\`, \`"potion"\`, \`"arrow"\`, \`"stone"\`, or \`"shield"\`. |
| \`void addItem(String item)\` | Puts one in the bag. |
| \`boolean removeItem(String item)\` | Takes one out. It returns \`false\` if there is none. |
| \`int countMonsters()\` | How many monsters are alive. Their indices go from 0 to one less than that. |
| \`String getMonsterName(int index)\` | A living monster's name. |
| \`int getMonsterHealth(int index)\` | Its health. |
| \`int getMonsterRow(int index)\`, \`int getMonsterCol(int index)\` | Where it is. |
| \`void hurtMonster(int index, int amount)\` | Takes health from it. When a monster falls, the ones after it move down one index. |

## How it is graded

| Points | For |
|---|---|
| 4 | **The plan**, on May 18. It names each class, the data, and what each method takes, returns, and does. |
| 6 | **Your class.** Private instance variables, a constructor that sets them, and methods that are used in the game. |
| 6 | **The data.** An array, a 2D array, or an \`ArrayList\` that fits the job, and a loop you wrote that searches, counts, adds up, or changes it. |
| 6 | **In the game.** The player sees it, chooses something, and the game changes because of it. 2 points for each. |
| 4 | **It runs.** 2 points for a version that runs on May 27, and 2 for all four levels with no error at the end. |
| 4 | **You explain it.** You play it for the class, say what one method does line by line, and answer a question about your code. |

**Check** looks for some of this and plays the game by itself. It does not give the grade.`,
};
