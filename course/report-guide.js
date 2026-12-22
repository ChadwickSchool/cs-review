// How to read a hidden test report. It shows under the score in the editor, and on the pages of the projects that have hidden tests.
export const reportGuide = `The summary is at the top. The details come after it, in the same order.

| Part | Points | What it checks |
|---|---|---|
| Compilation | 5 | Every file is there and compiles. |
| API | 5 | The public methods are exactly the ones in the assignment, and only the libraries on its list are used. |
| Style | 0 | SpotBugs, PMD, and Checkstyle look for common mistakes. They can be wrong, and they never change the score. |
| Correctness | 60 | The answers are right. |
| Memory | 10 | The objects are not too big. |
| Timing | 20 | The program is fast enough, or makes few enough calls. |

**Compilation and API come first.** If a file is missing or does not compile, or a public method is missing, extra, or misspelled, the score is 0 and no other test runs. Make your own helper methods \`private\`. Fix it and submit again. There is no limit.

**In each part**, the points are shared equally by the tests. If 34 of 41 correctness tests pass, that part is worth 34/41 of 60.

**A correctness test** ends with \`==> passed\` or \`==> FAILED\`. Under a failed one, look for the smallest case. Draw it, work out the answer by hand, and turn it into a test of your own. The report does not say everything, so your own tests have to find the rest.

**A line of memory or timing** starts with \`=> passed\` or \`=> FAILED\`. A number such as \`(2.6x)\` says how many times over the limit it is.

- If that number stays about the same as n grows, the idea is right and something small is wasted.
- If it grows with n, the idea has to change. Look for a loop that should not be there.

**\`Estimated memory\`** is a formula that fits the measurements. An \`R^2\` near 1 means that it fits well.

**Fix correctness first.** Times and counts from a wrong answer may mean nothing.`;
