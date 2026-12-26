// Generated from the course's specs by site.py in the course folder's _builder. Change the spec, not this file.
export const UNITS = [[1,"Python"],[2,"NumPy"],[3,"pandas"],[null,"Command Line Bridge"],[4,"Models"],[5,"The Project"],["after","After the Showcase"]];
export const lessons = [
 {
  "n": 1,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 0,
    "title": "The Setup",
    "pre": "The first program is one line. Type it in the editor. The box under the editor holds the command that runs it. Press **Run**.",
    "programs": [
     {
      "file": "ex00.py",
      "code": "print(\"Hello from Python.\")\n",
      "cmd": "uv run ex00.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex00.py",
      "expect": "Hello from Python."
     }
    ],
    "drills": [
     {
      "text": "Add a second line, `print(\"My name is Sam.\")`, with your own name.",
      "edit": true
     },
     {
      "text": "Change the first line to `print(\"Hello from Python.\" * 3)`.",
      "edit": true
     },
     {
      "text": "Change it to `print(\"Hello\", \"from\", \"Python.\")`.",
      "edit": true
     },
     {
      "text": "Put a `#` in front of the line.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `print` to `Print`.",
      "edit": true
     },
     {
      "text": "Delete the last `)`.",
      "edit": true
     },
     {
      "text": "Change `print` to `System.out.println`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Is there a semicolon?",
      "No. The end of the line is the end of the statement."
     ],
     [
      "Where is `main`?",
      "There isn't one. Python runs the file from the first line to the last."
     ],
     [
      "When do we use our own laptops?",
      "In B2. Until then, everything runs on the site."
     ]
    ],
    "after": "### In Java you wrote\n\n```\npublic class Hello {\n    public static void main(String[] args) {\n        System.out.println(\"Hello from Java.\");\n    }\n}\n```\n\nand ran it with two commands:\n\n```\njavac Hello.java\njava Hello\n```",
    "file": "ex00.py"
   }
  ],
  "reflect": [
   [
    "You ran two lines in Drill 1. Which one printed first, and what decided the order?",
    "swap the two lines and run it again."
   ],
   [
    "Delete the closing quotation mark in `ex00.py` and run it. What is the last line of the output, and which character does the `^` point at?",
    "run it, read the output, then put the quotation mark back and run it again."
   ],
   [
    "The Java program needed a class, a `main` method, and two commands. What did `ex00.py` need?",
    "count the lines in `ex00.py` and the commands you ran."
   ]
  ],
  "grading": [
   [
    "`ex00.py` runs and its output matches",
    3
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    0,
    "The Setup"
   ]
  ],
  "data": []
 },
 {
  "n": 2,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 1,
    "title": "A Good First Program",
    "pre": "",
    "programs": [
     {
      "file": "ex01.py",
      "code": "# ex01.py\n# A line that starts with a pound sign is a comment. Python skips it.\nprint(\"Hello from Python.\")\nprint(\"This file has no class and no main method.\")\nprint(\"Each line runs in order, top to bottom.\")\nprint('Single quotes work too.')\nprint(\"Use double quotes when the text has an apostrophe: it's fine.\")\nprint(\"A model\", \"is\", \"a function.\")  # commas put a space between the pieces\nprint(\"Lines printed:\", 7)\n",
      "cmd": "uv run ex01.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex01.py",
      "expect": "Hello from Python.\nThis file has no class and no main method.\nEach line runs in order, top to bottom.\nSingle quotes work too.\nUse double quotes when the text has an apostrophe: it's fine.\nA model is a function.\nLines printed: 7"
     }
    ],
    "drills": [
     {
      "text": "Add `print()` with nothing inside the parentheses, between any two lines.",
      "edit": true
     },
     {
      "text": "Add `, sep=\"-\"` after `\"a function.\"` and inside the parentheses.",
      "edit": true
     },
     {
      "text": "Add `, end=\"\"` after `\"Hello from Python.\"` and inside the parentheses.",
      "edit": true
     },
     {
      "text": "Put `# ` in front of the `print` that uses single quotes.",
      "edit": true
     },
     {
      "text": "Put a semicolon at the end of the last line.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Delete the closing parenthesis on any `print` line.",
      "edit": true
     },
     {
      "text": "Add four spaces in front of any `print` line.",
      "edit": true
     },
     {
      "text": "Change one `print` to `Print`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Do I need semicolons?",
      "No. The end of the line ends the statement."
     ],
     [
      "Single or double quotes?",
      "They mean the same thing. Pick the one the text does not contain."
     ],
     [
      "Why `uv run` and not `python`?",
      "`uv run` uses the Python that uv installed in Ex 0. The box under the editor takes the same commands as your laptop."
     ]
    ],
    "file": "ex01.py"
   },
   {
    "n": 2,
    "title": "Numbers, Math, and Names",
    "pre": "",
    "programs": [
     {
      "file": "ex02.py",
      "code": "# ex02.py\nquiz_1 = 18\nquiz_2 = 15\nquiz_3 = 20\npoints_possible = 20\n\ntotal = quiz_1 + quiz_2 + quiz_3\naverage = total / 3\n\nprint(\"Total:\", total)\nprint(\"Average:\", average)\nprint(\"Whole points in the average:\", total // 3)\nprint(\"Points left over:\", total % 3)\nprint(\"Quiz 1 as a fraction:\", quiz_1 / points_possible)\n\nprint(\"20 / 4 =\", 20 / 4)\nprint(\"20 // 4 =\", 20 // 4)\nprint(\"7 / 2 =\", 7 / 2)\nprint(\"7 // 2 =\", 7 // 2)\nprint(\"-7 // 2 =\", -7 // 2)\nprint(\"2 ** 10 =\", 2 ** 10)\nprint(\"Is quiz 3 a perfect score?\", quiz_3 == points_possible)\n\n# One name can hold three different types.\nscore = 18\nprint(score, type(score))\nscore = 18.5\nprint(score, type(score))\nscore = \"eighteen\"\nprint(score, type(score))\n",
      "cmd": "uv run ex02.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex02.py",
      "expect": "Total: 53\nAverage: 17.666666666666668\nWhole points in the average: 17\nPoints left over: 2\nQuiz 1 as a fraction: 0.9\n20 / 4 = 5.0\n20 // 4 = 5\n7 / 2 = 3.5\n7 // 2 = 3\n-7 // 2 = -4\n2 ** 10 = 1024\nIs quiz 3 a perfect score? True\n18 <class 'int'>\n18.5 <class 'float'>\neighteen <class 'str'>"
     }
    ],
    "drills": [
     {
      "text": "Change `quiz_2` to `16`. Predict the first four lines of output.",
      "edit": true
     },
     {
      "text": "Add `print(round(average, 2))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(7 % 2, 8 % 2)`.",
      "edit": true
     },
     {
      "text": "Add `print(int(17.9))`.",
      "edit": true
     },
     {
      "text": "Add these three lines:\n   ```python\n   x = 5\n   x += 1\n   print(x)\n   ```",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `total` to `totl` inside the first `print`.",
      "edit": true
     },
     {
      "text": "Add `print(\"18\" + 2)` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(10 / 0)` at the bottom.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Where do I declare the type?",
      "You do not. A name takes the type of whatever value it holds."
     ],
     [
      "Why is `20 / 4` equal to `5.0` and not `5`?",
      "`/` gives a float every time, even when the division comes out even."
     ],
     [
      "Where is `x++`?",
      "Python does not have it. Write `x += 1`."
     ],
     [
      "Why `quiz_1` and not `quiz1` or `quizOne`?",
      "Python names use lowercase words joined by underscores."
     ]
    ],
    "note": "**`/` always gives a decimal and `//` always rounds down.** `7 // 2` is `3` and `-7 // 2` is `-4`.",
    "drillOutro": "Change `quiz_2` back to `15` when you finish.",
    "file": "ex02.py"
   }
  ],
  "reflect": [
   [
    "Your `ex02.py` output shows the average as `17.666666666666668`. The last digit is 8. Run `print(0.1 + 0.2)` and write what it prints. What do the two outputs have in common?",
    "add the line at the bottom of `ex02.py` and run it."
   ],
   [
    "The average prints as `17.666666666666668` and the whole points print as `17`. Which operator produced each one?",
    "find the two lines in your output and the two lines of code that printed them."
   ],
   [
    "Add `print(int(-7 / 2))` and run it. It does not print what `-7 // 2` printed. What does each one do with -3.5?",
    "run it and compare the result with the `-7 // 2` line of your output."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    1,
    "A Good First Program"
   ],
   [
    2,
    "Numbers, Math, and Names"
   ]
  ],
  "data": []
 },
 {
  "n": 4,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 5,
    "title": "Truth",
    "pre": "Fill in the predictions first. The program does not run until all twenty are in. Write `True`, `False`, or the value for each of the twenty lines.",
    "programs": [
     {
      "file": "ex05.py",
      "code": "# ex05.py\nscore = 85\nname = \"Ada\"\nscores = []\n\nprint(1, True and False)\nprint(2, True or False)\nprint(3, not True)\nprint(4, not (True and False))\nprint(5, 3 == 3.0)\nprint(6, \"a\" == \"A\")\nprint(7, score != 85)\nprint(8, score >= 85)\nprint(9, 80 <= score < 90)\nprint(10, score > 90 or name == \"Ada\")\nprint(11, score > 90 and name == \"Ada\")\nprint(12, not score > 90)\nprint(13, \"d\" in name)\nprint(14, \"x\" not in name)\nprint(15, bool(0))\nprint(16, bool(\"\"))\nprint(17, bool(\"False\"))\nprint(18, bool(scores))\nprint(19, 1 == 1 and \"a\" < \"b\")\nprint(20, True and not False or False)\n",
      "cmd": "uv run ex05.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex05.py",
      "lines": 20
     }
    ],
    "predict": 20,
    "see": "*You should see* twenty numbered lines. 12 of them end in `True`. The full output is not printed here, because you predicted it first.",
    "drillOutro": "Change `score` back to `85` when you finish.",
    "drills": [
     {
      "text": "Change `score` to `90`. Predict lines 7 through 12.",
      "edit": true
     },
     {
      "text": "Add `print(0 or \"default\")` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(1 < 2 < 3 < 2)`.",
      "edit": true
     },
     {
      "text": "Add `print(None == False, bool(None))`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change the `and` on line 1 to `&&`.",
      "edit": true
     },
     {
      "text": "Change `True` to `true` on line 2.",
      "edit": true
     },
     {
      "text": "Change `not True` to `!True` on line 3.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Where are `&&`, `||`, and `!`?",
      "Python spells them `and`, `or`, and `not`."
     ],
     [
      "Which values count as false?",
      "`False`, `None`, `0`, `0.0`, the empty string, and empty collections such as `[]`. Everything else counts as true."
     ],
     [
      "Why is `True` capitalized?",
      "`True`, `False`, and `None` are the three capitalized keywords."
     ]
    ],
    "file": "ex05.py"
   }
  ],
  "reflect": [
   [
    "Line 17 prints `True` and line 16 prints `False`. Both are `bool` of a string. What is different about the two strings?",
    "read lines 16 and 17 of your code and your output."
   ],
   [
    "Which of your twenty predictions were wrong? For one of them, say what you expected and why Python printed something else.",
    "compare your predictions with your output."
   ],
   [
    "Change line 9 to `print(9, 80 <= score and score < 90)` and run it. Does the output change? Which form would you write?",
    "edit line 9, run `uv run ex05.py`, and compare line 9 with your output."
   ]
  ],
  "grading": [
   [
    "The program runs and its output matches",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    5,
    "Truth"
   ]
  ],
  "data": []
 },
 {
  "n": 3,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 3,
    "title": "Strings and f-strings",
    "pre": "",
    "programs": [
     {
      "file": "ex03.py",
      "code": "# ex03.py\nmodel = \"nearest neighbor\"\nrows = 344\naccuracy = 0.91279\nnote = \"\"\"Triple quotes\nkeep the line breaks\nyou type.\"\"\"\n\nprint(model)\nprint(len(model))\nprint(model.upper())\nprint(model.title())\nprint(model.split())\nprint(model.replace(\"nearest\", \"closest\"))\nprint(model[0], model[-1])\nprint(model + \" classifier\")\nprint(\"-\" * 30)\n\nprint('She said \"run it\" twice.')\nprint(note)\nprint(\"-\" * 30)\n\n# An f-string starts with f. Anything inside { } is Python code.\nprint(f\"The {model} model saw {rows} rows.\")\nprint(f\"Accuracy: {accuracy}\")\nprint(f\"Accuracy to two places: {accuracy:.2f}\")\nprint(f\"Accuracy as a percent: {accuracy:.1%}\")\nprint(f\"Rows times 1000: {rows * 1000:,}\")\nprint(f\"[{rows:>8}]\")\nprint(f\"[{model:<20}]\")\n",
      "cmd": "uv run ex03.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex03.py",
      "expect": "nearest neighbor\n16\nNEAREST NEIGHBOR\nNearest Neighbor\n['nearest', 'neighbor']\nclosest neighbor\nn r\nnearest neighbor classifier\n------------------------------\nShe said \"run it\" twice.\nTriple quotes\nkeep the line breaks\nyou type.\n------------------------------\nThe nearest neighbor model saw 344 rows.\nAccuracy: 0.91279\nAccuracy to two places: 0.91\nAccuracy as a percent: 91.3%\nRows times 1000: 344,000\n[     344]\n[nearest neighbor    ]"
     }
    ],
    "drills": [
     {
      "text": "Add `print(model[0:7])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(model.count(\"n\"))`.",
      "edit": true
     },
     {
      "text": "Add `print(\"neigh\" in model)`.",
      "edit": true
     },
     {
      "text": "Add `print(f\"{accuracy:.0%}\")`.",
      "edit": true
     },
     {
      "text": "Add `print(f\"{accuracy=}\")`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(\"Rows: \" + rows)` at the bottom.",
      "edit": true
     },
     {
      "text": "Delete the `f` in front of the first f-string. This one is not an error. Read the line that changed.",
      "edit": true
     },
     {
      "text": "Add `print(model[40])` at the bottom.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why is the length 16?",
      "The space counts."
     ],
     [
      "Can I change one character of a string?",
      "No. `model[0] = \"N\"` is an error. Build a new string with a method such as `replace`."
     ],
     [
      "What does `model.upper` print without the parentheses?",
      "The method itself, not its result. Add `()` to call it."
     ]
    ],
    "note": "**Python will not join a string and a number with `+`.** Use an f-string.",
    "file": "ex03.py"
   },
   {
    "n": 4,
    "title": "Asking Questions",
    "pre": "",
    "programs": [
     {
      "file": "ex04.py",
      "code": "# ex04.py\nimport sys\n\nprint(\"This file is\", sys.argv[0])\nprint(\"Everything after uv run:\", sys.argv)\n\nname = input(\"Name: \")\nclasses = int(input(\"Classes today: \"))\nminutes = float(input(\"Minutes per class: \"))\n\ntotal = classes * minutes\nprint(f\"{name} has {total} minutes of class today.\")\nprint(f\"That is {total / 60:.1f} hours.\")\nprint(type(name), type(classes), type(minutes))\n",
      "cmd": "uv run ex04.py first second"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex04.py first second",
      "typed": [
       "Sam",
       "4",
       "80"
      ],
      "expect": "This file is ex04.py\nEverything after uv run: ['ex04.py', 'first', 'second']\nName: Sam\nClasses today: 4\nMinutes per class: 80\nSam has 320.0 minutes of class today.\nThat is 5.3 hours.\n<class 'str'> <class 'int'> <class 'float'>"
     }
    ],
    "drills": [
     {
      "text": "Run it and enter `Sam`, `4`, and `45.5`. Predict the two lines that start `Sam has` and `That is`."
     },
     {
      "text": "Change `:.1f` to `:.3f`. Enter `Sam`, `4`, and `80`. Predict the line that starts `That is`.",
      "edit": true
     },
     {
      "text": "Add `print(name * 3)` at the bottom. Enter `Sam`, `4`, and `80`. Predict the new last line.",
      "edit": true
     },
     {
      "text": "Run `uv run ex04.py` with no extra words. Predict the line that starts `Everything after uv run:`."
     }
    ],
    "breaks": [
     {
      "text": "Change nothing. Run it and type `ten` for the number of classes."
     },
     {
      "text": "Change nothing. Run it and type `2.5` for the number of classes."
     },
     {
      "text": "Add `print(sys.argv[1])` at the bottom. Run `uv run ex04.py` with no extra words.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Does `int()` round?",
      "No. `int(4.9)` is `4`."
     ],
     [
      "Why does `int(\"4.0\")` fail when `float(\"4.0\")` works?",
      "`int()` reads only whole-number text. Use `float()`, or `int(float(\"4.0\"))`."
     ]
    ],
    "runNote": "Run it with two extra words after the file name. Type the whole command in the box under the editor:",
    "typeNote": "Type `Sam`, `4`, and `80` when it asks.",
    "note": "**`input()` always returns a string.** Convert it with `int()` or `float()` before you do math. `sys.argv[0]` is the file name, and the extra words start at `sys.argv[1]`.",
    "drillOutro": "Change `:.3f` back to `:.1f` when you finish.",
    "file": "ex04.py"
   }
  ],
  "reflect": [
   [
    "One line of your `ex03.py` output is `Rows times 1000: 344,000`. Delete the colon and the comma inside the braces on that line and run it. What prints now, and what did `:,` do?",
    "edit the line, run `uv run ex03.py`, then put the `:,` back."
   ],
   [
    "Remove `int(` and its closing `)` from the `classes` line of `ex04.py`. Run it and enter `Sam`, `4`, and `80`. Give the last line of the error. What type was `classes`?",
    "run it, read the error, then put `int( )` back."
   ],
   [
    "Run `uv run ex04.py one two three`. Copy out the line that starts `Everything after uv run:`. How many items are in the list, and what is item 0?",
    "run the command and read the second line of output."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    3,
    "Strings and f-strings"
   ],
   [
    4,
    "Asking Questions"
   ]
  ],
  "data": []
 },
 {
  "n": 5,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 6,
    "title": "If, Elif, Else",
    "pre": "",
    "programs": [
     {
      "file": "ex06.py",
      "code": "# ex06.py\nscore = int(input(\"Score: \"))\n\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 70:\n    grade = \"C\"\nelse:\n    grade = \"F\"\n\nprint(f\"Score {score}: grade {grade}\")\n\nif grade == \"A\" or grade == \"B\":\n    print(\"Honor roll.\")\n\nif score < 0 or score > 100:\n    print(\"That score is out of range.\")\nelif score == 100:\n    print(\"Perfect.\")\n\npassed = \"yes\" if score >= 70 else \"no\"\nprint(\"Passed:\", passed)\n",
      "cmd": "uv run ex06.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex06.py",
      "typed": [
       "85"
      ],
      "expect": "Score: 85\nScore 85: grade B\nHonor roll.\nPassed: yes"
     }
    ],
    "typeNote": "Type `85` when it asks.",
    "note": "**The indentation is the block.** Four spaces, no braces. A line that is not indented ends the block.",
    "drillOutro": "Put the two tests back in their first order when you finish.",
    "drills": [
     {
      "text": "Run it and enter `90`."
     },
     {
      "text": "Run it and enter `69`."
     },
     {
      "text": "Run it and enter `100`."
     },
     {
      "text": "Run it and enter `105`."
     },
     {
      "text": "Swap the first two tests so `score >= 80` comes first and gives `\"B\"`, and `score >= 90` comes second and gives `\"A\"`. Enter `95`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Delete the colon after `score >= 90`.",
      "edit": true
     },
     {
      "text": "Delete the four spaces in front of `grade = \"A\"`.",
      "edit": true
     },
     {
      "text": "Change `score == 100` to `score = 100`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Tabs or spaces?",
      "Four spaces. The editor types four spaces when you press Tab."
     ],
     [
      "Where is `else if`?",
      "It is one word: `elif`."
     ],
     [
      "Do I need parentheses around the test?",
      "No. `if score >= 90:` is the usual form."
     ]
    ],
    "file": "ex06.py"
   },
   {
    "n": 7,
    "title": "Loops",
    "pre": "",
    "programs": [
     {
      "file": "ex07.py",
      "code": "# ex07.py\ncount = 0\nwhile count < 3:\n    print(\"while\", count)\n    count += 1\n\nfor i in range(3):\n    print(\"for\", i)\n\nfor i in range(2, 11, 4):\n    print(\"step\", i)\n\nfor i in range(5, 0, -1):\n    print(\"down\", i)\n\ntotal = 0\nfor n in range(1, 101):\n    total += n\nprint(\"Sum of 1 to 100:\", total)\n\nfor n in range(1, 20):\n    if n % 2 == 0:\n        continue\n    if n > 7:\n        break\n    print(\"odd\", n)\n\nfor letter in \"AI\":\n    print(letter)\n",
      "cmd": "uv run ex07.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex07.py",
      "expect": "while 0\nwhile 1\nwhile 2\nfor 0\nfor 1\nfor 2\nstep 2\nstep 6\nstep 10\ndown 5\ndown 4\ndown 3\ndown 2\ndown 1\nSum of 1 to 100: 5050\nodd 1\nodd 3\nodd 5\nodd 7\nA\nI"
     }
    ],
    "note": "**`range(start, stop, step)` stops before `stop`.** `range(3)` is 0, 1, 2.",
    "drillOutro": "Undo drills 3 and 4 when you finish.",
    "drills": [
     {
      "text": "Add `print(list(range(4)))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(list(range(10, 0, -3)))`.",
      "edit": true
     },
     {
      "text": "Change `count < 3` to `count <= 3`.",
      "edit": true
     },
     {
      "text": "Change `n > 7` to `n > 11`. Predict how many lines start with `odd`.",
      "edit": true
     },
     {
      "text": "Add these lines at the bottom. Predict how many lines they print.\n   ```python\n   for row in range(2):\n       for col in range(3):\n           print(row, col)\n   ```",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Delete the line `count += 1`. The program does not stop. Press **Stop** and read the last line.",
      "edit": true
     },
     {
      "text": "Change `range(3)` to `3` in the first `for` loop.",
      "edit": true
     },
     {
      "text": "Change `range(3)` to `range(1.5)`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Where is `for (int i = 0; i < 3; i++)`?",
      "`for i in range(3):` does the same job."
     ],
     [
      "Is there a do-while loop?",
      "No. Use `while True:` with a `break`."
     ],
     [
      "Can I loop over a string?",
      "Yes. A `for` loop takes anything that holds a sequence of items, one item at a time."
     ]
    ],
    "file": "ex07.py"
   }
  ],
  "reflect": [
   [
    "In drill 5 of Ex 6, a 95 got a `B`. Why did Python never reach the `score >= 90` test?",
    "read your drill 5 output and the order of the tests you typed."
   ],
   [
    "Your `ex07.py` prints `step` lines from `range(2, 11, 4)`. Which numbers did it print, and why is 11 not one of them?",
    "find the lines that start with `step` in your output."
   ],
   [
    "Change `range(1, 101)` to `range(101)` and run it. Does the sum change? Why or why not?",
    "edit the line, run `uv run ex07.py`, and read the line that starts `Sum of 1 to 100:`."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    6,
    "If, Elif, Else"
   ],
   [
    7,
    "Loops"
   ]
  ],
  "data": []
 },
 {
  "n": 6,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 8,
    "title": "Lists",
    "pre": "",
    "programs": [
     {
      "file": "ex08.py",
      "code": "# ex08.py\ntemps = [68, 71, 75, 79, 74, 66]\n\nprint(temps)\nprint(len(temps))\nprint(temps[0], temps[1], temps[-1])\nprint(temps[1:4])\nprint(temps[:2], temps[4:])\n\ntemps.append(70)\nprint(temps)\nlast = temps.pop()\nprint(last, temps)\ntemps[0] = 69\nprint(temps)\ntemps.insert(1, 72)\nprint(temps)\ntemps.remove(79)\nprint(temps)\n\nprint(75 in temps, 100 in temps)\nprint(temps.index(75))\nprint(min(temps), max(temps), sum(temps))\nprint(sorted(temps))\nprint(temps)\n\nmixed = [1, \"two\", 3.0, [4, 5]]\nprint(mixed[3][0], len(mixed))\n\n# Two names, one list.\ncopy = temps\ncopy.append(0)\nprint(temps)\n",
      "cmd": "uv run ex08.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex08.py",
      "expect": "[68, 71, 75, 79, 74, 66]\n6\n68 71 66\n[71, 75, 79]\n[68, 71] [74, 66]\n[68, 71, 75, 79, 74, 66, 70]\n70 [68, 71, 75, 79, 74, 66]\n[69, 71, 75, 79, 74, 66]\n[69, 72, 71, 75, 79, 74, 66]\n[69, 72, 71, 75, 74, 66]\nTrue False\n3\n66 75 427\n[66, 69, 71, 72, 74, 75]\n[69, 72, 71, 75, 74, 66]\n4 4\n[69, 72, 71, 75, 74, 66, 0]"
     }
    ],
    "note": "**`copy = temps` does not copy.** Both names point at the same list. `temps[:]` or `list(temps)` makes a new one.",
    "drillOutro": "Change `temps[:]` back to `temps` when you finish.",
    "drills": [
     {
      "text": "Add `print(temps[-2])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(temps[::2])`.",
      "edit": true
     },
     {
      "text": "Add `print(temps + [1, 2])`.",
      "edit": true
     },
     {
      "text": "Add `print(len(temps * 2))`.",
      "edit": true
     },
     {
      "text": "Change `copy = temps` to `copy = temps[:]`. Predict the last line.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(temps[10])`.",
      "edit": true
     },
     {
      "text": "Add `temps.remove(999)`.",
      "edit": true
     },
     {
      "text": "Add `temps.push(5)`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Do I set the size of a list?",
      "No. It grows with `append` and shrinks with `pop` and `remove`."
     ],
     [
      "Does `sorted(temps)` change the list?",
      "No. It returns a new list. `temps.sort()` changes the list in place and returns `None`."
     ],
     [
      "Can one list hold different types?",
      "Yes."
     ]
    ],
    "file": "ex08.py"
   },
   {
    "n": 9,
    "title": "Looping Over Lists",
    "pre": "",
    "programs": [
     {
      "file": "ex09.py",
      "code": "# ex09.py\ntemps = [68, 71, 75, 79, 74, 66]\ndays = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\"]\n\nfor t in temps:\n    print(t)\n\nfor i, t in enumerate(temps):\n    print(i, t)\n\nfor day, t in zip(days, temps):\n    print(f\"{day}: {t}\")\n\ntotal = 0\nfor t in temps:\n    total += t\nprint(\"Total:\", total)\nprint(\"Average:\", total / len(temps))\n\nhighest = temps[0]\nfor t in temps:\n    if t > highest:\n        highest = t\nprint(\"Highest:\", highest)\n\nwarm = []\nfor day, t in zip(days, temps):\n    if t >= 74:\n        warm.append(day)\nprint(\"Warm days:\", warm)\n\nfor i in range(len(temps)):\n    temps[i] = temps[i] - 32\nprint(temps)\n",
      "cmd": "uv run ex09.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex09.py",
      "expect": "68\n71\n75\n79\n74\n66\n0 68\n1 71\n2 75\n3 79\n4 74\n5 66\nMon: 68\nTue: 71\nWed: 75\nThu: 79\nFri: 74\nSat: 66\nTotal: 433\nAverage: 72.16666666666667\nHighest: 79\nWarm days: ['Wed', 'Thu', 'Fri']\n[36, 39, 43, 47, 42, 34]"
     }
    ],
    "drillOutro": "Undo all four changes when you finish.",
    "drills": [
     {
      "text": "Change `enumerate(temps)` to `enumerate(temps, start=1)`. Predict the first of those lines.",
      "edit": true
     },
     {
      "text": "Change `t > highest` to `t < highest`. Predict the line that starts `Highest:`.",
      "edit": true
     },
     {
      "text": "Change `t >= 74` to `t < 70`. Predict the line that starts `Warm days:`.",
      "edit": true
     },
     {
      "text": "Delete `\"Sat\"` and the comma in front of it from `days`. Predict how many lines the `zip` loop prints.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change the last loop to the two lines below. This one is not an error. Read the last line of output.\n   ```python\n   for t in temps:\n       t = t - 32\n   ```",
      "edit": true
     },
     {
      "text": "Change `range(len(temps))` to `range(len(temps) + 1)`.",
      "edit": true
     },
     {
      "text": "Change `for i, t in enumerate(temps):` to `for i, t in temps:`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "When do I need the index?",
      "Only when you change the list or need the position. Otherwise loop over the items."
     ],
     [
      "What does `zip` do when the lists differ in length?",
      "It stops at the end of the shorter one."
     ],
     [
      "Is there a shortcut for the total?",
      "`sum(temps)`. This exercise writes the loop out once."
     ]
    ],
    "file": "ex09.py"
   }
  ],
  "reflect": [
   [
    "The last line of your `ex08.py` output ends in `0`, and the program never called `temps.append(0)`. Which line put the 0 there?",
    "read the last four lines of `ex08.py` and the last line of your output."
   ],
   [
    "In Break It 1 of Ex 9, the list printed unchanged. What did `t = t - 32` change instead?",
    "read what Break It 1 printed and the two lines you typed."
   ],
   [
    "Add `print(sum(temps) / len(temps))` right under the line that prints `Average:` in `ex09.py`. Do the two lines match?",
    "add the line, run `uv run ex09.py`, and compare the two lines."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    8,
    "Lists"
   ],
   [
    9,
    "Looping Over Lists"
   ]
  ],
  "data": []
 },
 {
  "n": "B1",
  "unit": 1,
  "where": "game",
  "points": 10,
  "laptop": "You are going to use the command line on your own laptop soon. Today you use it inside a game, on a computer that runs in the browser. If you delete the wrong thing here, `gsh reset` starts the mission again.\n\n## Step 1. Open the game\n\n1. Press **Open GameShell** at the top of this page.\n2. Open the game and wait for the line that ends in `$`. The first time takes longer.\n\n## Step 2. Play\n\nThree commands run the game.\n\n| Command | What it does |\n|---|---|\n| `gsh goal` | Shows what to do |\n| `gsh check` | Checks the mission and saves your game |\n| `gsh reset` | Starts the mission again |\n\nFinish Missions 1 to 8. If you have time, keep going. Mission 10 teaches `cp`, which you need in B2.\n\n**Run `gsh check` before you close the tab.** It saves even when the mission is not done.\n\nStop at these three missions and do the Reflection Question before you run `gsh check`:\n\n| Mission | Question |\n|---|---|\n| 3 | 1 |\n| 5 | 2 |\n| 8 | 3 |\n\n## Common Student Questions\n\n**What is a directory?** A folder. The two words mean the same thing.\n\n**I typed the name right and it says `No such file or directory`.** Capital letters count, and the name has to be in the place where you are. Run `ls`.\n\n**Do I have to type the whole name?** No. Type the first letters and press Tab.\n\n## Step 3. From memory\n\nClose the game. On paper, write what each command does. No notes.\n\n| Command | What it does |\n|---|---|\n| `pwd` | |\n| `ls -A` | |\n| `cd ..` | |\n| `mkdir Hut` | |\n| `mv coin_1 Hut` | |\n| `rm spider_1` | |\n\n## Reflection Questions\n\nAnswer on the same paper.\n\n**1.** Go to the cellar. Run `cd Castle/Main_building/Throne_room`, then run `cd ~/Castle/Main_building/Throne_room`. Which one fails, and what does the `~` change?\n*How to get it:* run both from the cellar during Mission 3. Run `cd` alone, then `pwd`, to see where `~` is.\n\n**2.** Delete `spider_1`, then run `rm spider_1` a second time. What does it print, and where did the file go?\n*How to get it:* do it in the cellar during Mission 5. Look for the file with `ls -A`.\n\n**3.** Run `ls spider*` in the cellar. There are 50 spiders, and it finds none. Why?\n*How to get it:* do it during Mission 8, before you delete anything. Compare the pattern to one spider's whole name.",
  "titles": [
   [
    null,
    "Practice Where Nothing Can Break"
   ]
  ],
  "grading": [
   [
    "Missions 1 to 8, half a point each",
    4
   ],
   [
    "From memory, half a point each",
    3
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 7,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 10,
    "title": "Functions",
    "pre": "",
    "programs": [
     {
      "file": "ex10.py",
      "code": "# ex10.py\ndef average(numbers):\n    \"\"\"Return the mean of a list of numbers.\"\"\"\n    return sum(numbers) / len(numbers)\n\n\ndef describe(numbers, label=\"scores\", places=1):\n    avg = average(numbers)\n    print(f\"{len(numbers)} {label}, average {avg:.{places}f}\")\n\n\ndef shout(text):\n    print(text.upper())\n\n\nquizzes = [18, 15, 20]\nprint(average(quizzes))\ndescribe(quizzes)\ndescribe(quizzes, \"quizzes\")\ndescribe(quizzes, places=3)\ndescribe(label=\"points\", numbers=[1, 2])\n\nresult = shout(\"no return here\")\nprint(result)\nprint(average.__doc__)\n",
      "cmd": "uv run ex10.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex10.py",
      "expect": "17.666666666666668\n3 scores, average 17.7\n3 quizzes, average 17.7\n3 scores, average 17.667\n2 points, average 1.5\nNO RETURN HERE\nNone\nReturn the mean of a list of numbers."
     }
    ],
    "note": "**A function with no `return` gives back `None`.** There is no return type and there are no parameter types.",
    "drills": [
     {
      "text": "Add `describe(quizzes, \"quizzes\", 0)` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(average([10]))`.",
      "edit": true
     },
     {
      "text": "Add `print(describe(quizzes))`. Predict both lines it prints.",
      "edit": true
     },
     {
      "text": "Add `print(average)` with no parentheses after `average`. Predict the first word of the output.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `average()` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `average([])`.",
      "edit": true
     },
     {
      "text": "Add `describe(places=2)`.",
      "edit": true
     },
     {
      "text": "Move the line `print(average(quizzes))` to the top of the file, above the first `def`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Where does the function go?",
      "Above the first line that calls it. Python reads the file from the top."
     ],
     [
      "What is the string under `def average`?",
      "A docstring. It is the function's description, and `help(average)` prints it."
     ],
     [
      "Can two functions have the same name with different parameters?",
      "No. The second `def` replaces the first. Use default values instead."
     ]
    ],
    "file": "ex10.py"
   }
  ],
  "reflect": [
   [
    "Your output has a line that says `None`. Which function produced it, and what is missing from that function?",
    "find `None` in your output and the `print` that produced it."
   ],
   [
    "`describe(quizzes, places=3)` skips `label`. What did `label` equal inside the function for that call?",
    "read the third `describe` line of your output."
   ],
   [
    "Change `return sum(numbers) / len(numbers)` to `sum(numbers) / len(numbers)` with no `return`. Run it. Give the last line of the error and say which line of the file it names.",
    "edit the line, run `uv run ex10.py`, read the error from the bottom up, then put `return` back."
   ]
  ],
  "grading": [
   [
    "The program runs and its output matches",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    10,
    "Functions"
   ]
  ],
  "data": []
 },
 {
  "n": 8,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 11,
    "title": "Tuples and Unpacking",
    "pre": "",
    "programs": [
     {
      "file": "ex11.py",
      "code": "# ex11.py\ndef low_high(numbers):\n    return min(numbers), max(numbers)\n\n\ntemps = [68, 71, 75, 79, 74, 66]\n\npair = low_high(temps)\nprint(pair, type(pair))\nprint(pair[0], pair[1])\n\nlow, high = low_high(temps)\nprint(low, high)\n\na = 1\nb = 2\na, b = b, a\nprint(a, b)\n\npoint = (3, 4)\nx, y = point\nprint(x + y)\n\nfirst, *rest = temps\nprint(first, rest)\n\nsingle = (5,)\nnot_a_tuple = (5)\nprint(type(single), type(not_a_tuple))\n\nprint(len(point), point + (5,), 4 in point)\n",
      "cmd": "uv run ex11.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex11.py",
      "expect": "(66, 79) <class 'tuple'>\n66 79\n66 79\n2 1\n7\n68 [71, 75, 79, 74, 66]\n<class 'tuple'> <class 'int'>\n2 (3, 4, 5) True"
     }
    ],
    "note": "**A function returns two values by returning one tuple.** The comma makes the tuple. The parentheses are optional.",
    "drills": [
     {
      "text": "Add `print(low_high([5]))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `*start, last = temps` and then `print(start, last)`.",
      "edit": true
     },
     {
      "text": "Add `name, score = \"Ada\", 90` and then `print(score, name)`.",
      "edit": true
     },
     {
      "text": "Add `print(tuple(temps)[:2], list(point))`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `point[0] = 10` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `low, high, middle = low_high(temps)`.",
      "edit": true
     },
     {
      "text": "Add `x, y = (1, 2, 3)`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "When do I use a tuple and when a list?",
      "A tuple for a fixed group of values that belong together, such as a pair. A list for a collection that grows or changes."
     ],
     [
      "Can I change a tuple?",
      "No. Make a new one."
     ],
     [
      "Why the comma in `(5,)`?",
      "Without it, `(5)` is the number 5 in parentheses."
     ]
    ],
    "file": "ex11.py"
   },
   {
    "n": 12,
    "title": "Dictionaries",
    "pre": "",
    "programs": [
     {
      "file": "ex12.py",
      "code": "# ex12.py\nscores = {\"quiz 1\": 18, \"quiz 2\": 15}\n\nprint(scores)\nprint(scores[\"quiz 1\"])\n\nscores[\"quiz 3\"] = 20\nscores[\"quiz 2\"] = 16\nprint(scores, len(scores))\n\nprint(\"quiz 4\" in scores)\nprint(scores.get(\"quiz 4\"))\nprint(scores.get(\"quiz 4\", 0))\n\ndel scores[\"quiz 1\"]\nprint(scores)\n\nfor name in scores:\n    print(name)\n\nfor name, points in scores.items():\n    print(f\"{name}: {points}\")\n\nprint(list(scores.keys()), list(scores.values()), sum(scores.values()))\n\n# Counting with a dictionary.\nword = \"mississippi\"\ncounts = {}\nfor letter in word:\n    counts[letter] = counts.get(letter, 0) + 1\nprint(counts)\n",
      "cmd": "uv run ex12.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex12.py",
      "expect": "{'quiz 1': 18, 'quiz 2': 15}\n18\n{'quiz 1': 18, 'quiz 2': 16, 'quiz 3': 20} 3\nFalse\nNone\n0\n{'quiz 2': 16, 'quiz 3': 20}\nquiz 2\nquiz 3\nquiz 2: 16\nquiz 3: 20\n['quiz 2', 'quiz 3'] [16, 20] 36\n{'m': 1, 'i': 4, 's': 4, 'p': 2}"
     }
    ],
    "note": "**`counts.get(letter, 0) + 1` is the counting line.** It reads the count so far, or 0 the first time, and stores one more.",
    "drillOutro": "Change `word` back to `\"mississippi\"` when you finish.",
    "drills": [
     {
      "text": "Add `print(counts[\"s\"], counts.get(\"z\", 0))` at the bottom.",
      "edit": true
     },
     {
      "text": "Change `word` to `\"banana\"`. Predict the last line.",
      "edit": true
     },
     {
      "text": "Add `print(20 in scores, 20 in scores.values())`.",
      "edit": true
     },
     {
      "text": "Add `print(max(counts, key=counts.get))`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(scores[\"quiz 9\"])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `scores[[1, 2]] = 5`.",
      "edit": true
     },
     {
      "text": "Change `counts.get(letter, 0) + 1` to `counts[letter] + 1`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "What is a dictionary for?",
      "Looking a value up by its key instead of by its position. Curly braces make one and square brackets read and write it."
     ],
     [
      "Does a dictionary keep its order?",
      "Yes. Items stay in the order they were added."
     ],
     [
      "What can be a key?",
      "Strings, numbers, and tuples. Not lists."
     ]
    ],
    "file": "ex12.py"
   }
  ],
  "reflect": [
   [
    "`low_high(temps)` has one `return` line and the program stores the result in two names. What type did the function return?",
    "read the first line of your `ex11.py` output."
   ],
   [
    "Your `counts` dictionary for `mississippi` has four keys. Why four, when the word has eleven letters?",
    "read the last line of your `ex12.py` output."
   ],
   [
    "In Break It 3 of Ex 12, which letter was Python on when it failed, and why does `.get(letter, 0)` not fail there?",
    "read the last line of what Break It 3 printed."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    11,
    "Tuples and Unpacking"
   ],
   [
    12,
    "Dictionaries"
   ]
  ],
  "data": []
 },
 {
  "n": 9,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 13,
    "title": "Reading Files",
    "pre": "`data/alice.txt` is ready for your program to open. It is the full text of *Alice's Adventures in Wonderland* from Project Gutenberg.",
    "programs": [
     {
      "file": "ex13.py",
      "code": "# ex13.py\nwith open(\"data/alice.txt\", encoding=\"utf-8\") as f:\n    text = f.read()\n\nprint(type(text), len(text))\nprint(text[:32])\n\nwith open(\"data/alice.txt\", encoding=\"utf-8\") as f:\n    lines = f.readlines()\n\nprint(type(lines), len(lines))\nprint(lines[0])\nprint(repr(lines[0]))\nprint(lines[0].strip())\n\ncount = 0\nwith open(\"data/alice.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        if \"Alice\" in line:\n            count += 1\nprint(\"Lines that mention Alice:\", count)\n\nlongest = \"\"\nfor line in lines:\n    if len(line) > len(longest):\n        longest = line\nprint(len(longest), longest.strip())\n\nwords = text.split()\nprint(len(words), words[:8])\n",
      "cmd": "uv run ex13.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex13.py",
      "expect": "<class 'str'> 144392\nALICE'S ADVENTURES IN WONDERLAND\n<class 'list'> 3334\nALICE'S ADVENTURES IN WONDERLAND\n\n\"ALICE'S ADVENTURES IN WONDERLAND\\n\"\nALICE'S ADVENTURES IN WONDERLAND\nLines that mention Alice: 393\n75 listen, the whole place around her became alive with the strange creatures\n26444 [\"ALICE'S\", 'ADVENTURES', 'IN', 'WONDERLAND', 'Lewis', 'Carroll', 'CHAPTER', 'I.']"
     }
    ],
    "note": "**`with open(...) as f:` closes the file when the block ends.** Every line read from a file ends in `\\n` until you `strip()` it.",
    "drills": [
     {
      "text": "Add `print(text.count(\"Alice\"))` at the bottom. Predict whether it is more or less than the number of lines that mention Alice.",
      "edit": true
     },
     {
      "text": "Add `print(text.lower().count(\"rabbit\"))`.",
      "edit": true
     },
     {
      "text": "Add `print(repr(lines[1]))`.",
      "edit": true
     },
     {
      "text": "Add `print(len([line for line in lines if line.strip() == \"\"]))`. It counts the blank lines. Predict whether it is more or less than 500.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change the first `\"data/alice.txt\"` to `\"data/alice.text\"`.",
      "edit": true
     },
     {
      "text": "Add `print(f.read())` at the bottom, with no indentation.",
      "edit": true
     },
     {
      "text": "Add `print(lines[99999])`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why `encoding=\"utf-8\"`?",
      "Windows picks a different default. Naming the encoding makes the file read the same on every computer."
     ],
     [
      "Where does Python look for `data/alice.txt`?",
      "In the folder the program runs in. Here that is the top folder, and `data` is inside it."
     ],
     [
      "`read()` or `readlines()` or a loop?",
      "`read()` gives one string, `readlines()` gives a list of lines, and the loop gives one line at a time without holding the whole file."
     ]
    ],
    "file": "ex13.py"
   },
   {
    "n": 14,
    "title": "Count the Words",
    "pre": "",
    "programs": [
     {
      "file": "ex14.py",
      "code": "# ex14.py\nimport string\n\nwith open(\"data/alice.txt\", encoding=\"utf-8\") as f:\n    text = f.read()\n\n# Step 1: split the text into lowercase words with the punctuation trimmed off.\nwords = []\nfor raw in text.split():\n    word = raw.strip(string.punctuation).lower()\n    if word != \"\":\n        words.append(word)\n\nprint(\"Words:\", len(words))\n\n# Step 2: count each word.\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\n\nprint(\"Different words:\", len(counts))\nprint(\"alice:\", counts[\"alice\"])\n\n# Step 3: find the most common word ten times.\n# Deleting each winner lets the next pass find the next one.\nprint(\"Top ten:\")\nfor rank in range(1, 11):\n    best_word = \"\"\n    best_count = 0\n    for word, count in counts.items():\n        if count > best_count:\n            best_word = word\n            best_count = count\n    print(f\"{rank:>2}. {best_word:<6} {best_count}\")\n    del counts[best_word]\n",
      "cmd": "uv run ex14.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex14.py",
      "expect": "Words: 26384\nDifferent words: 2775\nalice: 385\nTop ten:\n 1. the    1630\n 2. and    844\n 3. to     721\n 4. a      627\n 5. she    537\n 6. it     526\n 7. of     508\n 8. said   462\n 9. i      400\n10. alice  385"
     }
    ],
    "drillOutro": "Undo drills 2, 3, and 4 when you finish.",
    "drills": [
     {
      "text": "Add `print(string.punctuation)` at the bottom.",
      "edit": true
     },
     {
      "text": "Change `if word != \"\":` to `if len(word) > 3:`. Predict whether `alice` makes the top ten.",
      "edit": true
     },
     {
      "text": "Delete `.lower()` from Step 1 and change `counts[\"alice\"]` to `counts[\"Alice\"]`. Predict whether `Different words` goes up or down.",
      "edit": true
     },
     {
      "text": "Change `range(1, 11)` to `range(1, 4)`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `counts[\"alice\"]` to `counts[\"computer\"]`.",
      "edit": true
     },
     {
      "text": "Delete the line `import string`.",
      "edit": true
     },
     {
      "text": "Change `range(1, 11)` to `range(1, 100000)`. Read the last line of the error and the last rank that printed.",
      "edit": true
     }
    ],
    "csq": [
     [
      "What does `strip(string.punctuation)` do?",
      "It trims punctuation from both ends of the word and leaves the middle alone, so `don't` keeps its apostrophe."
     ],
     [
      "Why delete from `counts`?",
      "So the next pass through the loop finds the next most common word."
     ],
     [
      "Is there a shorter way?",
      "Yes, with `sorted` and a key function. That is Ex 19."
     ]
    ],
    "file": "ex14.py"
   }
  ],
  "reflect": [
   [
    "`repr(lines[0])` shows two characters at the end that `print(lines[0])` does not show as characters. What are they, and what did they do to the output of `print(lines[0])`?",
    "compare the `print(lines[0])` and `print(repr(lines[0]))` lines of your `ex13.py` output."
   ],
   [
    "`ex13.py` and `ex14.py` both count words in the same file and print different totals. Which is larger, and which step of `ex14.py` explains the difference?",
    "compare the last line of your `ex13.py` output with the `Words:` line of `ex14.py`."
   ],
   [
    "Add `print(counts.get(\"the\", 0))` as the last line of `ex14.py`. What does it print, and why is it not the count from rank 1?",
    "add the line, run `uv run ex14.py`, and compare with the first line under `Top ten:`."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    13,
    "Reading Files"
   ],
   [
    14,
    "Count the Words"
   ]
  ],
  "data": [
   "data/alice.txt"
  ]
 },
 {
  "n": 10,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 15,
    "title": "Lists of Dictionaries",
    "pre": "The ten rows are real penguins from `data/penguins.csv`. `mass` is in grams.",
    "programs": [
     {
      "file": "ex15.py",
      "code": "# ex15.py\npenguins = [\n    {\"species\": \"Adelie\", \"island\": \"Torgersen\", \"mass\": 3750},\n    {\"species\": \"Adelie\", \"island\": \"Torgersen\", \"mass\": 3800},\n    {\"species\": \"Adelie\", \"island\": \"Biscoe\", \"mass\": 3400},\n    {\"species\": \"Adelie\", \"island\": \"Dream\", \"mass\": 3250},\n    {\"species\": \"Gentoo\", \"island\": \"Biscoe\", \"mass\": 4500},\n    {\"species\": \"Gentoo\", \"island\": \"Biscoe\", \"mass\": 5700},\n    {\"species\": \"Gentoo\", \"island\": \"Biscoe\", \"mass\": 4450},\n    {\"species\": \"Chinstrap\", \"island\": \"Dream\", \"mass\": 3500},\n    {\"species\": \"Chinstrap\", \"island\": \"Dream\", \"mass\": 3900},\n    {\"species\": \"Chinstrap\", \"island\": \"Dream\", \"mass\": 3650},\n]\n\nprint(len(penguins))\nprint(penguins[0])\nprint(penguins[0][\"species\"], penguins[-1][\"mass\"])\n\ntotal = 0\nfor p in penguins:\n    total += p[\"mass\"]\nprint(\"Average mass:\", total / len(penguins))\n\nheaviest = penguins[0]\nfor p in penguins:\n    if p[\"mass\"] > heaviest[\"mass\"]:\n        heaviest = p\nprint(\"Heaviest:\", heaviest)\n\nbiscoe = []\nfor p in penguins:\n    if p[\"island\"] == \"Biscoe\":\n        biscoe.append(p)\nprint(\"On Biscoe:\", len(biscoe))\n\nby_species = {}\nfor p in penguins:\n    by_species[p[\"species\"]] = by_species.get(p[\"species\"], 0) + 1\nprint(by_species)\n\npenguins.append({\"species\": \"Gentoo\", \"island\": \"Biscoe\", \"mass\": 5000})\npenguins[0][\"mass\"] = 3800\nprint(len(penguins), penguins[0])\n",
      "cmd": "uv run ex15.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex15.py",
      "expect": "10\n{'species': 'Adelie', 'island': 'Torgersen', 'mass': 3750}\nAdelie 3650\nAverage mass: 3990.0\nHeaviest: {'species': 'Gentoo', 'island': 'Biscoe', 'mass': 5700}\nOn Biscoe: 4\n{'Adelie': 4, 'Gentoo': 3, 'Chinstrap': 3}\n11 {'species': 'Adelie', 'island': 'Torgersen', 'mass': 3800}"
     }
    ],
    "note": "**One dictionary is one row. The list is the table.** `penguins[0][\"species\"]` reads row 0, column `species`.",
    "drillOutro": "Undo drills 2, 3, and 4 when you finish.",
    "drills": [
     {
      "text": "Add `print(penguins[4][\"island\"], penguins[5][\"mass\"])` at the bottom.",
      "edit": true
     },
     {
      "text": "Change `p[\"island\"] == \"Biscoe\"` to `p[\"island\"] == \"Torgersen\"`. Predict the line that starts `On Biscoe:`.",
      "edit": true
     },
     {
      "text": "Change `p[\"mass\"] > heaviest[\"mass\"]` to `p[\"mass\"] < heaviest[\"mass\"]`. Predict the line that starts `Heaviest:`.",
      "edit": true
     },
     {
      "text": "Change `by_species[p[\"species\"]] = by_species.get(p[\"species\"], 0) + 1` so that both `\"species\"` say `\"island\"`. Predict the dictionary it prints.",
      "edit": true,
      "say": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(penguins[0][\"weight\"])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(penguins[\"species\"])`.",
      "edit": true
     },
     {
      "text": "Delete the comma at the end of the first row.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why not one class per row?",
      "A dictionary needs no class definition, and files such as CSV and JSON load straight into this shape. Classes come in Ex 22."
     ],
     [
      "Is the comma after the last row a mistake?",
      "No. Python allows a trailing comma, and it makes adding a row easier."
     ],
     [
      "Did `heaviest = p` copy the row?",
      "No. `heaviest` is another name for the same dictionary."
     ]
    ],
    "file": "ex15.py"
   }
  ],
  "reflect": [
   [
    "The last line of your output shows row 0 with a mass of 3800. Which line of the program changed it, and how many square brackets does that line use to reach the number?",
    "read the last three lines of `ex15.py`."
   ],
   [
    "Your `by_species` dictionary was built with the same counting line as `mississippi` in Ex 12. What plays the part of the letter here?",
    "compare the `by_species` loop with the counting loop in `ex12.py`."
   ],
   [
    "Add `print(heaviest is penguins[5])` as the last line. What does it print, and what does that say about `heaviest = p`?",
    "add the line and run `uv run ex15.py`."
   ]
  ],
  "grading": [
   [
    "The program runs and its output matches",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    15,
    "Lists of Dictionaries"
   ]
  ],
  "data": [
   "data/penguins.csv"
  ]
 },
 {
  "n": 11,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 16,
    "title": "Files and CSV by Hand",
    "pre": "`data/penguins.csv` has 344 penguins and a header row. Missing values are written `NA`.",
    "programs": [
     {
      "file": "ex16.py",
      "code": "# ex16.py\nrows = []\nskipped = 0\n\nwith open(\"data/penguins.csv\", encoding=\"utf-8\") as f:\n    header = f.readline().strip().split(\",\")\n    for line in f:\n        parts = line.strip().split(\",\")\n        if \"NA\" in parts:\n            skipped += 1\n            continue\n        row = {\n            \"species\": parts[0],\n            \"island\": parts[1],\n            \"bill_length_mm\": float(parts[2]),\n            \"bill_depth_mm\": float(parts[3]),\n            \"flipper_length_mm\": int(parts[4]),\n            \"body_mass_g\": int(parts[5]),\n            \"sex\": parts[6],\n            \"year\": int(parts[7]),\n        }\n        rows.append(row)\n\nprint(header)\nprint(\"Kept:\", len(rows), \"Skipped:\", skipped)\nprint(rows[0])\n\nwith open(\"data/penguins_clean.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\",\".join(header) + \"\\n\")\n    for row in rows:\n        values = []\n        for name in header:\n            values.append(str(row[name]))\n        f.write(\",\".join(values) + \"\\n\")\n\nwith open(\"data/penguins_clean.csv\", encoding=\"utf-8\") as f:\n    print(len(f.readlines()))\n",
      "cmd": "uv run ex16.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex16.py",
      "expect": "['species', 'island', 'bill_length_mm', 'bill_depth_mm', 'flipper_length_mm', 'body_mass_g', 'sex', 'year']\nKept: 333 Skipped: 11\n{'species': 'Adelie', 'island': 'Torgersen', 'bill_length_mm': 39.1, 'bill_depth_mm': 18.7, 'flipper_length_mm': 181, 'body_mass_g': 3750, 'sex': 'male', 'year': 2007}\n334"
     }
    ],
    "note": "**Everything read from a file is a string.** `float()` and `int()` turn the number columns into numbers, and `str()` turns them back for writing.",
    "drillOutro": "Undo drill 3 when you finish.",
    "breakOutro": "A failed run leaves `data/penguins_clean.csv` cut short. Undo the last change and run `uv run ex16.py` once more so the file is rebuilt.",
    "drills": [
     {
      "text": "Add `print(rows[0][\"body_mass_g\"] + rows[1][\"body_mass_g\"])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(\",\".join([\"a\", \"b\", \"c\"]), \"a,b,c\".split(\",\"))`.",
      "edit": true
     },
     {
      "text": "Change `int(parts[5])` to `parts[5]`. Predict what `rows[0]` shows for `body_mass_g`.",
      "edit": true
     },
     {
      "text": "Add `print(rows[-1][\"species\"], len(header), len(rows[-1]))`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Delete the three lines that start at `if \"NA\" in parts:`.",
      "edit": true
     },
     {
      "text": "Delete `, \"w\"` from the `open` that writes.",
      "edit": true
     },
     {
      "text": "Change `str(row[name])` to `row[name]`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "What does `\"w\"` do to a file that already exists?",
      "It empties it first. `\"a\"` adds to the end instead."
     ],
     [
      "Why not always split on commas?",
      "A value with a comma inside it, such as `\"Smith, Jane\"`, would split in two. The `csv` module in Ex 17 handles that."
     ]
    ],
    "file": "ex16.py"
   },
   {
    "n": 17,
    "title": "The csv and json Modules",
    "pre": "",
    "programs": [
     {
      "file": "ex17.py",
      "code": "# ex17.py\nimport csv\nimport json\n\nrows = []\nwith open(\"data/penguins.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        if \"NA\" in row.values():\n            continue\n        row[\"bill_length_mm\"] = float(row[\"bill_length_mm\"])\n        row[\"bill_depth_mm\"] = float(row[\"bill_depth_mm\"])\n        row[\"flipper_length_mm\"] = int(row[\"flipper_length_mm\"])\n        row[\"body_mass_g\"] = int(row[\"body_mass_g\"])\n        row[\"year\"] = int(row[\"year\"])\n        rows.append(row)\n\nprint(len(rows))\nprint(rows[0])\n\nwith open(\"data/penguins.json\", \"w\", encoding=\"utf-8\") as f:\n    json.dump(rows, f, indent=2)\n\nwith open(\"data/penguins.json\", encoding=\"utf-8\") as f:\n    loaded = json.load(f)\n\nprint(type(loaded), len(loaded))\nprint(loaded[0] == rows[0])\nprint(json.dumps(loaded[0]))\n\nwith open(\"data/penguins_small.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as f:\n    writer = csv.DictWriter(f, fieldnames=[\"species\", \"body_mass_g\"])\n    writer.writeheader()\n    for row in rows[:3]:\n        writer.writerow({\"species\": row[\"species\"], \"body_mass_g\": row[\"body_mass_g\"]})\n\nwith open(\"data/penguins_small.csv\", encoding=\"utf-8\") as f:\n    print(f.read())\n",
      "cmd": "uv run ex17.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex17.py",
      "expect": "333\n{'species': 'Adelie', 'island': 'Torgersen', 'bill_length_mm': 39.1, 'bill_depth_mm': 18.7, 'flipper_length_mm': 181, 'body_mass_g': 3750, 'sex': 'male', 'year': 2007}\n<class 'list'> 333\nTrue\n{\"species\": \"Adelie\", \"island\": \"Torgersen\", \"bill_length_mm\": 39.1, \"bill_depth_mm\": 18.7, \"flipper_length_mm\": 181, \"body_mass_g\": 3750, \"sex\": \"male\", \"year\": 2007}\nspecies,body_mass_g\nAdelie,3750\nAdelie,3800\nAdelie,3250"
     }
    ],
    "note": "**`csv.DictReader` gives one dictionary per row, keyed by the header.** The values are still strings. **JSON keeps the types:** a number saved with `json.dump` comes back as a number.",
    "drillOutro": "Put the `year` line back when you finish.",
    "breakOutro": "Undo the last change and run `uv run ex17.py` once more so the three data files are rebuilt.",
    "drills": [
     {
      "text": "Add `print(type(loaded[0][\"body_mass_g\"]), type(loaded[0][\"species\"]))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(json.dumps({\"ok\": True, \"none\": None, \"pair\": (1, 2)}))`. Predict how `True`, `None`, and the tuple are written.",
      "edit": true
     },
     {
      "text": "Add `print(json.loads(\"[1, 2.5, \\\"three\\\", null, false]\"))`.",
      "edit": true
     },
     {
      "text": "Delete the line `row[\"year\"] = int(row[\"year\"])`. Predict what `rows[0]` shows for `year`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `\"data/penguins.json\"` in the `json.load` block to `\"data/penguins.csv\"`.",
      "edit": true
     },
     {
      "text": "Change `row[\"body_mass_g\"] = int(row[\"body_mass_g\"])` so the second one says `row[\"body_mass\"]`.",
      "edit": true
     },
     {
      "text": "In `writer.writerow`, add `\"island\": row[\"island\"]` to the dictionary.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why `newline=\"\"`?",
      "The `csv` module handles line endings itself. Without it, Windows writes a blank line between rows."
     ],
     [
      "`dump` or `dumps`?",
      "`dump` writes to a file. `dumps` returns a string. `load` and `loads` are the same pair for reading."
     ],
     [
      "Is JSON the same as a Python dictionary?",
      "Close. JSON writes `true`, `false`, and `null`, uses double quotes only, and has no tuples."
     ]
    ],
    "file": "ex17.py"
   }
  ],
  "reflect": [
   [
    "`ex16.py` kept some rows and skipped others. Do the two numbers add up to 344, and what does the last line of the output count that makes it one more than `Kept`?",
    "read the `Kept:` line and the last line of your `ex16.py` output."
   ],
   [
    "`rows[0]` prints in both exercises. In which one did you write less code to get it, and which lines of `ex16.py` did `csv.DictReader` replace?",
    "put `ex16.py` and `ex17.py` side by side."
   ],
   [
    "Open `data/penguins.json` and `data/penguins_clean.csv`. How is `body_mass_g` for the first penguin written in each file, and which file tells you it is a number?",
    "run `ex16.py` and `ex17.py`. Under the output is a list of the files each one wrote. Open them there and read the first record of each."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    16,
    "Files and CSV by Hand"
   ],
   [
    17,
    "The csv and json Modules"
   ]
  ],
  "data": [
   "data/penguins.csv",
   "data/penguins.json",
   "data/penguins_clean.csv",
   "data/penguins_small.csv"
  ]
 },
 {
  "n": 12,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 18,
    "title": "Comprehensions",
    "pre": "Each numbered pair prints the same thing twice: once from a loop you have written before, once from a comprehension.",
    "programs": [
     {
      "file": "ex18.py",
      "code": "# ex18.py\ntemps = [68, 71, 75, 79, 74, 66]\ndays = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\"]\n\n# 1. Change every item.\ncelsius = []\nfor t in temps:\n    celsius.append(round((t - 32) * 5 / 9, 1))\nprint(celsius)\nprint([round((t - 32) * 5 / 9, 1) for t in temps])\n\n# 2. Keep some items.\nwarm = []\nfor t in temps:\n    if t >= 74:\n        warm.append(t)\nprint(warm)\nprint([t for t in temps if t >= 74])\n\n# 3. Loop over two lists at once.\nwarm_days = []\nfor day, t in zip(days, temps):\n    if t >= 74:\n        warm_days.append(day)\nprint(warm_days)\nprint([day for day, t in zip(days, temps) if t >= 74])\n\n# 4. Build a dictionary.\nby_day = {}\nfor day, t in zip(days, temps):\n    by_day[day] = t\nprint(by_day)\nprint({day: t for day, t in zip(days, temps)})\n\n# 5. Change and keep in one pass.\nraw = [\"The\", \"Rabbit-Hole.\", \"(Alice)\", \"--\"]\nwords = []\nfor r in raw:\n    w = r.strip(\".()-\").lower()\n    if w != \"\":\n        words.append(w)\nprint(words)\nprint([r.strip(\".()-\").lower() for r in raw if r.strip(\".()-\") != \"\"])\n\nprint(sum(t for t in temps if t >= 74))\nprint(len([t for t in temps if t < 70]))\n",
      "cmd": "uv run ex18.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex18.py",
      "expect": "[20.0, 21.7, 23.9, 26.1, 23.3, 18.9]\n[20.0, 21.7, 23.9, 26.1, 23.3, 18.9]\n[75, 79, 74]\n[75, 79, 74]\n['Wed', 'Thu', 'Fri']\n['Wed', 'Thu', 'Fri']\n{'Mon': 68, 'Tue': 71, 'Wed': 75, 'Thu': 79, 'Fri': 74, 'Sat': 66}\n{'Mon': 68, 'Tue': 71, 'Wed': 75, 'Thu': 79, 'Fri': 74, 'Sat': 66}\n['the', 'rabbit-hole', 'alice']\n['the', 'rabbit-hole', 'alice']\n228\n2"
     }
    ],
    "note": "**Read a comprehension from the middle.** `[t * 2 for t in temps if t > 70]`: for each `t` in `temps`, if `t > 70`, put `t * 2` in the new list.",
    "drills": [
     {
      "text": "Add `print([len(d) for d in days])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print([d.upper() for d in days if d.startswith(\"T\")])`.",
      "edit": true
     },
     {
      "text": "Add `print([i for i in range(10) if i % 3 == 0])`.",
      "edit": true
     },
     {
      "text": "Add `print({t: t >= 74 for t in temps})`.",
      "edit": true
     },
     {
      "text": "Add `print([[row, col] for row in range(2) for col in range(2)])`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print([t for t in temp])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print([for t in temps: t])`.",
      "edit": true
     },
     {
      "text": "Add `print([t if t >= 74 for t in temps])`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Is a comprehension faster?",
      "A little. The reason to use one is that it says change, keep, or both in one line."
     ],
     [
      "When should I keep the loop?",
      "When the body needs more than one step, or the line gets too long to read."
     ],
     [
      "Where does the `if` go?",
      "At the end, after the `for`."
     ]
    ],
    "file": "ex18.py"
   },
   {
    "n": 19,
    "title": "Sorting and Key Functions",
    "pre": "",
    "programs": [
     {
      "file": "ex19.py",
      "code": "# ex19.py\nimport csv\n\nlibraries = [\"pandas\", \"NumPy\", \"scikit-learn\", \"uv\", \"PyTorch\"]\n\nprint(sorted(libraries))\nprint(sorted(libraries, key=len))\nprint(sorted(libraries, key=str.lower))\nprint(sorted(libraries, key=len, reverse=True))\nprint(min(libraries, key=len), max(libraries, key=len))\n\n\ndef last_letter(word):\n    return word[-1]\n\n\nprint(sorted(libraries, key=last_letter))\nprint(sorted(libraries, key=lambda word: word[-1]))\n\nrows = []\nwith open(\"data/penguins.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        if \"NA\" not in row.values():\n            row[\"body_mass_g\"] = int(row[\"body_mass_g\"])\n            rows.append(row)\n\nby_mass = sorted(rows, key=lambda r: r[\"body_mass_g\"])\nprint(by_mass[0][\"species\"], by_mass[0][\"body_mass_g\"])\nprint(by_mass[-1][\"species\"], by_mass[-1][\"body_mass_g\"])\n\nheaviest = max(rows, key=lambda r: r[\"body_mass_g\"])\nprint(heaviest[\"species\"], heaviest[\"island\"], heaviest[\"body_mass_g\"])\n\nby_species_then_mass = sorted(rows, key=lambda r: (r[\"species\"], r[\"body_mass_g\"]))\nfor r in by_species_then_mass[:3]:\n    print(r[\"species\"], r[\"body_mass_g\"])\n\ntop3 = sorted(rows, key=lambda r: r[\"body_mass_g\"], reverse=True)[:3]\nprint([r[\"body_mass_g\"] for r in top3])\nprint(sum(r[\"body_mass_g\"] for r in rows) / len(rows))\n",
      "cmd": "uv run ex19.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex19.py",
      "expect": "['NumPy', 'PyTorch', 'pandas', 'scikit-learn', 'uv']\n['uv', 'NumPy', 'pandas', 'PyTorch', 'scikit-learn']\n['NumPy', 'pandas', 'PyTorch', 'scikit-learn', 'uv']\n['scikit-learn', 'PyTorch', 'pandas', 'NumPy', 'uv']\nuv scikit-learn\n['PyTorch', 'scikit-learn', 'pandas', 'uv', 'NumPy']\n['PyTorch', 'scikit-learn', 'pandas', 'uv', 'NumPy']\nChinstrap 2700\nGentoo 6300\nGentoo Biscoe 6300\nAdelie 2850\nAdelie 2850\nAdelie 2900\n[6300, 6050, 6000]\n4207.057057057057"
     }
    ],
    "note": "**`key=` takes a function.** Python calls it on every item and sorts by what it returns. `lambda r: r[\"body_mass_g\"]` is a function with no name: it takes `r` and returns `r[\"body_mass_g\"]`.",
    "drills": [
     {
      "text": "Add `print(sorted(libraries, key=lambda word: word.count(\"n\")))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(sorted([3, 1, 2], reverse=True), sorted(\"uv\"))`.",
      "edit": true
     },
     {
      "text": "Add `print(libraries.sort())`. Then add `print(libraries)` under it. Predict both lines.",
      "edit": true
     },
     {
      "text": "Add `lightest = min(rows, key=lambda r: r[\"body_mass_g\"])` and then `print(lightest[\"species\"], lightest[\"body_mass_g\"])`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(sorted(rows)[0])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(sorted([1, \"2\", 3]))`.",
      "edit": true
     },
     {
      "text": "Add `print(max(rows, key=lambda r: r[\"mass\"]))`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why does `PyTorch` sort before `pandas`?",
      "Capital letters sort before lowercase ones. `key=str.lower` ignores case."
     ],
     [
      "`sorted(x)` or `x.sort()`?",
      "`sorted` returns a new list and works on anything you can loop over. `.sort()` changes a list in place and returns `None`."
     ],
     [
      "When do I write a `def` and when a `lambda`?",
      "A `lambda` for one short expression used once. A `def` for anything longer or reused."
     ]
    ],
    "file": "ex19.py"
   }
  ],
  "reflect": [
   [
    "Pair 5 in `ex18.py` calls `r.strip(\".()-\")` twice in the comprehension and once in the loop. Which version would you keep in a real program, and why?",
    "read pair 5 of your `ex18.py`."
   ],
   [
    "`sorted(libraries, key=last_letter)` and the `lambda` line under it print the same list. What is the name of the function in the second one?",
    "read the two lines of code and the two lines of output."
   ],
   [
    "Change `(r[\"species\"], r[\"body_mass_g\"])` to `(r[\"body_mass_g\"], r[\"species\"])` and run it. What is the first of the three species lines now, and what does the order inside the tuple control?",
    "edit the line, run `uv run ex19.py`, compare with your output, then put it back."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    18,
    "Comprehensions"
   ],
   [
    19,
    "Sorting and Key Functions"
   ]
  ],
  "data": [
   "data/penguins.csv"
  ]
 },
 {
  "n": 13,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 20,
    "title": "Errors and Tracebacks",
    "pre": "",
    "programs": [
     {
      "file": "ex20.py",
      "code": "# ex20.py\nimport sys\n\n\ndef to_number(text):\n    return int(text)\n\n\ndef lookup(table, key):\n    return table[key]\n\n\ndef read_first_line(path):\n    with open(path, encoding=\"utf-8\") as f:\n        return f.readline()\n\n\ndef run(choice):\n    scores = {\"quiz 1\": 18}\n    temps = [68, 71]\n    if choice == 1:\n        return to_number(\"ten\")\n    if choice == 2:\n        return lookup(scores, \"quiz 9\")\n    if choice == 3:\n        return read_first_line(\"data/missing.txt\")\n    if choice == 4:\n        return temps[5]\n    if choice == 5:\n        return \"total: \" + 5\n    if choice == 6:\n        return temps.push(1)\n\n\nprint(run(int(sys.argv[1])))\n",
      "cmd": "uv run ex20.py 1",
      "head": "Part 1. Type this",
      "pre": "It fails on purpose, six different ways."
     },
     {
      "file": "ex20b.py",
      "code": "# ex20b.py\ndef to_number(text):\n    try:\n        return int(text)\n    except ValueError:\n        print(f\"{text!r} is not a whole number. Using 0.\")\n        return 0\n\n\ndef lookup(table, key):\n    try:\n        return table[key]\n    except KeyError as error:\n        print(\"No such key:\", error)\n        return None\n\n\ndef read_first_line(path):\n    try:\n        with open(path, encoding=\"utf-8\") as f:\n            return f.readline().strip()\n    except FileNotFoundError:\n        print(f\"{path} is not there.\")\n        return \"\"\n\n\nscores = {\"quiz 1\": 18}\nprint(to_number(\"10\") + to_number(\"ten\"))\nprint(lookup(scores, \"quiz 1\"), lookup(scores, \"quiz 9\"))\nprint(read_first_line(\"data/alice.txt\"))\nprint(read_first_line(\"data/missing.txt\"))\nprint(\"Still running.\")\n",
      "cmd": "uv run ex20b.py",
      "head": "Part 2. Type this"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex20.py 1",
      "fails": true,
      "after": "**Read a traceback from the bottom up.** The last line names the error. The `File` line above it is where the error happened. Each `File` line above that is the call that led there.\n\nRun it five more times, with `2`, `3`, `4`, `5`, and `6` in place of `1`. For each run, fill in one row of the table.",
      "table": {
       "id": "tb",
       "rows": 6,
       "cols": [
        "Last line of the traceback",
        "Line number in the bottom `File` line",
        "Function"
       ]
      },
      "expect": "Traceback (most recent call last):\n  File \"/python-for-ai/ex20.py\", line 35, in <module>\n    print(run(int(sys.argv[1])))\n          ~~~^^^^^^^^^^^^^^^^^^\n  File \"/python-for-ai/ex20.py\", line 22, in run\n    return to_number(\"ten\")\n  File \"/python-for-ai/ex20.py\", line 6, in to_number\n    return int(text)\nValueError: invalid literal for int() with base 10: 'ten'"
     },
     {
      "cmd": "uv run ex20b.py",
      "expect": "'ten' is not a whole number. Using 0.\n10\nNo such key: 'quiz 9'\n18 None\nALICE'S ADVENTURES IN WONDERLAND\ndata/missing.txt is not there.\n\nStill running."
     }
    ],
    "note": "**`except` catches only the error it names.** Any other error still stops the program.",
    "drills": [
     {
      "text": "Add `print(to_number(\"3.5\"))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(to_number(\" 42 \"))`.",
      "edit": true
     },
     {
      "text": "Add `print(lookup(scores, \"QUIZ 1\"))`.",
      "edit": true
     },
     {
      "text": "Add `print(lookup([10, 20], 1))`. The first argument is a list this time.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `except ValueError:` to `except KeyError:`.",
      "edit": true
     },
     {
      "text": "Add `print(to_number(None))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(lookup([10, 20], 5))`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Should I wrap everything in `try`?",
      "No. Catch the errors you expect and can do something about. Let the rest stop the program so you see them."
     ],
     [
      "Can I write `except:` with no name?",
      "It runs, and it also hides typos and every other mistake. Name the error."
     ],
     [
      "What is `as error`?",
      "The error object. Printing it shows the message from the last line of the traceback."
     ]
    ],
    "file": "ex20b.py"
   }
  ],
  "reflect": [
   [
    "In your table, runs 1, 2, and 3 name a line inside a small function, and runs 4, 5, and 6 name a line inside `run`. For run 1, which line called `to_number`, and where in the traceback did you find it?",
    "read the `File` lines of the run 1 traceback from the bottom up."
   ],
   [
    "`ex20b.py` prints `Still running.` and `ex20.py` never gets that far. What is different about what happens after the error in each file?",
    "compare the last line of each program's output."
   ],
   [
    "In Break It 1, `to_number(\"ten\")` crashed even though the call sits inside a `try`. Why did the `except` not catch it?",
    "read the last line of what Break It 1 printed and the `except` line you changed."
   ]
  ],
  "grading": [
   [
    "`ex20.py` table filled in for all six runs",
    3
   ],
   [
    "`ex20b.py` runs and its output matches",
    2
   ],
   [
    "Study Drills and Break It",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    20,
    "Errors and Tracebacks"
   ]
  ],
  "data": [
   "data/alice.txt"
  ]
 },
 {
  "n": 14,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 21,
    "title": "Modules and Main",
    "pre": "",
    "programs": [
     {
      "file": "stats.py",
      "code": "# stats.py\ndef mean(numbers):\n    \"\"\"Return the average of a list of numbers.\"\"\"\n    return sum(numbers) / len(numbers)\n\n\ndef median(numbers):\n    \"\"\"Return the middle value, or the mean of the two middle values.\"\"\"\n    ordered = sorted(numbers)\n    middle = len(ordered) // 2\n    if len(ordered) % 2 == 1:\n        return ordered[middle]\n    return (ordered[middle - 1] + ordered[middle]) / 2\n\n\ndef spread(numbers):\n    \"\"\"Return the largest value minus the smallest.\"\"\"\n    return max(numbers) - min(numbers)\n\n\nif __name__ == \"__main__\":\n    print(\"stats.py was run directly.\")\n    print(mean([1, 2, 3, 4]), median([1, 2, 3, 4]), spread([1, 2, 3, 4]))\n",
      "cmd": "uv run stats.py",
      "head": "Type this first",
      "pre": "Any `.py` file is a module that other files can import."
     },
     {
      "file": "ex21.py",
      "code": "# ex21.py\nimport math\nimport random\n\nimport stats\nfrom stats import median, spread\n\ntemps = [68, 71, 75, 79, 74, 66]\n\nprint(stats.mean(temps))\nprint(median(temps), spread(temps))\nprint(stats.__name__, __name__)\nprint(stats.mean.__doc__)\n\nprint(math.sqrt(16), math.pi)\nrandom.seed(7)\nprint(random.randint(1, 6), random.choice(temps))\n",
      "cmd": "uv run ex21.py",
      "head": "Type this second"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex21.py",
      "expect": "72.16666666666667\n72.5 13\nstats __main__\nReturn the average of a list of numbers.\n4.0 3.141592653589793\n3 71"
     },
     {
      "cmd": "uv run stats.py",
      "before": "Now run the module by itself. Change the command to:",
      "after": "**`__name__` is `\"__main__\"` in the file you run and the module's name in a file you import.** The last block of `stats.py` runs only when you run `stats.py` itself.",
      "expect": "stats.py was run directly.\n2.5 2.5 3"
     }
    ],
    "drillOutro": "Undo drills 3 and 4 when you finish.",
    "drills": [
     {
      "text": "Add `print(median([5, 1]), median([5]))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(math.floor(2.7), math.ceil(2.1))`.",
      "edit": true
     },
     {
      "text": "Change `random.seed(7)` to `random.seed(8)`. Predict whether the last line changes.",
      "edit": true
     },
     {
      "text": "Change `import stats` to `import stats as st` and `stats.mean(temps)` to `st.mean(temps)`. Leave the other `stats.` lines alone and predict the error.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `import stats` to `import statz`.",
      "edit": true
     },
     {
      "text": "Add `print(stats.mode(temps))` at the bottom.",
      "edit": true
     },
     {
      "text": "In `stats.py`, delete the line `if __name__ == \"__main__\":` and remove the indentation from the two lines under it. Run `uv run ex21.py`. This one is not an error. Read the first two lines of output, then put `stats.py` back.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Where does Python look for `stats`?",
      "First in the folder of the file you ran, then in the installed packages."
     ],
     [
      "`import stats` or `from stats import median`?",
      "Both work. The first keeps the module name in front of every call, which shows where a function came from."
     ],
     [
      "What happens if I name a file `random.py`?",
      "`import random` finds your file instead of Python's. Do not name a file after a module you use."
     ]
    ],
    "file": "ex21.py"
   },
   {
    "n": 22,
    "title": "Classes",
    "pre": "",
    "programs": [
     {
      "file": "ex22.py",
      "code": "# ex22.py\nclass Penguin:\n    \"\"\"One penguin from the data set.\"\"\"\n\n    count = 0\n\n    def __init__(self, species, island, mass):\n        self.species = species\n        self.island = island\n        self.mass = mass\n        Penguin.count += 1\n\n    def describe(self):\n        return f\"{self.species} from {self.island}, {self.mass} g\"\n\n    def is_heavier_than(self, other):\n        return self.mass > other.mass\n\n    def feed(self, grams):\n        self.mass += grams\n\n\na = Penguin(\"Adelie\", \"Torgersen\", 3750)\ng = Penguin(\"Gentoo\", \"Biscoe\", 5700)\n\nprint(a.describe())\nprint(g.describe())\nprint(g.is_heavier_than(a))\na.feed(200)\nprint(a.mass)\nprint(Penguin.count)\nprint(type(a), isinstance(a, Penguin))\nprint(Penguin.describe(g))\n\na.name = \"Pip\"\nprint(a.name, a.__dict__)\nprint(a)\n",
      "cmd": "uv run ex22.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex22.py",
      "expect": "Adelie from Torgersen, 3750 g\nGentoo from Biscoe, 5700 g\nTrue\n3950\n2\n<class '__main__.Penguin'> True\nGentoo from Biscoe, 5700 g\nPip {'species': 'Adelie', 'island': 'Torgersen', 'mass': 3950, 'name': 'Pip'}\n<__main__.Penguin object at 0xeebd40>"
     }
    ],
    "seeTail": "The number after `at` on the last line is a memory address. Yours will differ.",
    "note": "**`__init__` is the constructor and `self` is the object.** Every method lists `self` first, and every attribute is written `self.name`. There is no `new`, nothing is private, and a class has one `__init__`.",
    "drills": [
     {
      "text": "Add `print(g.mass - a.mass)` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `c = Penguin(\"Chinstrap\", \"Dream\", 3500)` and then `print(Penguin.count, c.count)`.",
      "edit": true
     },
     {
      "text": "Add `b = a`, then `b.feed(1000)`, then `print(a.mass)`.",
      "edit": true
     },
     {
      "text": "Add `print(a.is_heavier_than(a), g.describe().upper())`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `def describe(self):` to `def describe():`.",
      "edit": true
     },
     {
      "text": "Add `p = Penguin(\"Adelie\")` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(g.weight)`.",
      "edit": true
     },
     {
      "text": "Add `n = new Penguin(\"Adelie\", \"Dream\", 3000)`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why do I type `self` everywhere?",
      "Python passes the object to the method as the first argument and does not hide it. `a.describe()` is `Penguin.describe(a)`."
     ],
     [
      "How do I make an attribute private?",
      "You do not. A name that starts with one underscore, such as `_mass`, tells other programmers to leave it alone."
     ],
     [
      "Can I add an attribute after the object is made?",
      "Yes, as `a.name = \"Pip\"` shows. Set every attribute in `__init__` anyway, so every object has the same ones."
     ]
    ],
    "file": "ex22.py"
   }
  ],
  "reflect": [
   [
    "`print(stats.__name__, __name__)` printed two different words from the same variable name. Which file does each word describe?",
    "read the third line of your `ex21.py` output."
   ],
   [
    "In Break It 3 of Ex 21, two extra lines printed before the first line of `ex21.py`. Which statement in `ex21.py` caused them?",
    "read what Break It 3 printed and the top of `ex21.py`."
   ],
   [
    "`a.describe()` and `Penguin.describe(g)` both worked in `ex22.py`. In the second call, what did `self` equal?",
    "read the `Penguin.describe(g)` line of your output and the `def describe(self)` line."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    21,
    "Modules and Main"
   ],
   [
    22,
    "Classes"
   ]
  ],
  "data": []
 },
 {
  "n": 15,
  "unit": 1,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 23,
    "title": "More Classes",
    "pre": "",
    "programs": [
     {
      "file": "ex23.py",
      "code": "# ex23.py\nfrom dataclasses import dataclass\n\n\nclass Penguin:\n    def __init__(self, species, island, mass):\n        self.species = species\n        self.island = island\n        self.mass = mass\n\n    def __repr__(self):\n        return f\"Penguin({self.species!r}, {self.island!r}, {self.mass})\"\n\n    def __eq__(self, other):\n        return (self.species, self.island, self.mass) == (other.species, other.island, other.mass)\n\n\na = Penguin(\"Adelie\", \"Torgersen\", 3750)\nb = Penguin(\"Adelie\", \"Torgersen\", 3750)\nprint(a)\nprint([a, b])\nprint(a == b, a is b)\n\n\n# The same class as a dataclass. Python writes __init__, __repr__, and __eq__.\n@dataclass\nclass Bird:\n    species: str\n    island: str\n    mass: int = 0\n\n    def describe(self):\n        return f\"{self.species} from {self.island}, {self.mass} g\"\n\n\nc = Bird(\"Gentoo\", \"Biscoe\", 5700)\nd = Bird(\"Gentoo\", \"Biscoe\", 5700)\nprint(c)\nprint(c == d, c is d)\nprint(c.describe())\nprint(Bird(\"Chinstrap\", \"Dream\"))\n\nflock = [Bird(\"Adelie\", \"Dream\", 3250), c, Bird(\"Chinstrap\", \"Dream\", 3500)]\nprint(max(flock, key=lambda bird: bird.mass))\nprint(sorted(flock, key=lambda bird: bird.mass)[0].species)\n",
      "cmd": "uv run ex23.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex23.py",
      "expect": "Penguin('Adelie', 'Torgersen', 3750)\n[Penguin('Adelie', 'Torgersen', 3750), Penguin('Adelie', 'Torgersen', 3750)]\nTrue False\nBird(species='Gentoo', island='Biscoe', mass=5700)\nTrue False\nGentoo from Biscoe, 5700 g\nBird(species='Chinstrap', island='Dream', mass=0)\nBird(species='Gentoo', island='Biscoe', mass=5700)\nAdelie"
     }
    ],
    "note": "**`__repr__` is what `print` shows and `__eq__` is what `==` runs.** `is` asks a different question: are these two names the same object?",
    "drillOutro": "Put `__eq__` and `__repr__` back when you finish.",
    "drills": [
     {
      "text": "Delete the two lines of `__eq__` from `Penguin`. Predict the line that prints `a == b, a is b`.",
      "edit": true
     },
     {
      "text": "Delete the two lines of `__repr__` from `Penguin`. Predict the first word of the first line of output.",
      "edit": true
     },
     {
      "text": "Add `print(Bird(\"a\", \"b\", \"heavy\"))` at the bottom. `mass` is marked `int`. Predict whether this is an error.",
      "edit": true
     },
     {
      "text": "Add `c.mass = 6000` and then `print(c, c == d)`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(Bird(\"Gentoo\"))` at the bottom.",
      "edit": true
     },
     {
      "text": "Delete the line `@dataclass`.",
      "edit": true
     },
     {
      "text": "In `Bird`, move `mass: int = 0` above `species: str`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "What does `!r` do in the f-string?",
      "It shows the value the way you would type it in code, with quotation marks around a string."
     ],
     [
      "Do the type hints in a dataclass check anything?",
      "No. They are labels. Drill 3 shows a string stored in an `int` field."
     ],
     [
      "When do I write a class and when a dictionary?",
      "A dictionary for rows loaded from a file. A class when the data comes with its own functions."
     ]
    ],
    "file": "ex23.py"
   },
   {
    "n": 24,
    "title": "Tests with pytest",
    "pre": "`stats.py` from Ex 21 is the code under test. It is still here, in its own tab.",
    "programs": [
     {
      "file": "test_stats.py",
      "code": "# test_stats.py\nfrom stats import mean, median, spread\n\n\ndef test_mean():\n    assert mean([1, 2, 3, 4]) == 2.5\n\n\ndef test_median_odd():\n    assert median([5, 1, 3]) == 3\n\n\ndef test_median_even():\n    assert median([4, 1, 3, 2]) == 2.5\n\n\ndef test_spread():\n    assert spread([68, 71, 75, 79, 74, 66]) == 12\n\n\ndef test_mean_of_one():\n    assert mean([10]) == 10\n",
      "cmd": "uv run --with pytest pytest test_stats.py",
      "pre": "One of the five tests is wrong on purpose.",
      "uses": [
       "stats.py"
      ]
     }
    ],
    "runs": [
     {
      "cmd": "uv run --with pytest pytest test_stats.py",
      "last": "1 failed, 4 passed",
      "fails": true,
      "see": "A report whose last line says `1 failed, 4 passed`.",
      "after": "**A test is a function whose name starts with `test_`.** `assert` passes when the expression after it is true and fails when it is false. pytest finds every `test_` function in every file named `test_*.py` and runs them all."
     },
     {
      "cmd": "uv run --with pytest pytest test_stats.py",
      "last": "6 passed",
      "see": "A last line that says `6 passed`.",
      "before": "### Fix it\n\nRead the `E` line. The left number is what `spread` returned. Check it by hand: 79 minus 66. The code is right and the test is wrong. Change `12` to `13` in `test_spread` and run it again. The last line says `5 passed`.\n\n### Test for an error\n\nAdd `import pytest` as the first line under the comment. Add this test at the bottom, then run it once more:\n\n```\ndef test_mean_of_nothing():\n    with pytest.raises(ZeroDivisionError):\n        mean([])\n```"
     }
    ],
    "drills": [
     {
      "text": "Add ` -v` to the end of the command. Predict how many lines have the word `PASSED`."
     },
     {
      "text": "In `stats.py`, change the last line of `median` to `return ordered[middle]`. Predict which test fails. Put the line back when you finish.",
      "edit": true
     }
    ],
    "breakIntro": "Make one change, run the tests, and undo the change.",
    "breaks": [
     {
      "text": "In `test_stats.py`, change `spread` to `spred` in the `from stats import` line.",
      "edit": true
     },
     {
      "text": "Rename `test_mean` to `check_mean`. This one is not an error. Read the last line and write what is missing.",
      "edit": true,
      "say": true
     }
    ],
    "csq": [
     [
      "Why `--with pytest`?",
      "pytest is not part of Python. `--with pytest` tells uv to fetch it for this one command. Ex 25 installs it for good."
     ],
     [
      "Why `==` on a decimal like 2.5?",
      "It is safe here because 2.5 is stored exactly. For results such as `0.1 + 0.2`, compare with `pytest.approx(0.3)`."
     ],
     [
      "How many asserts go in one test?",
      "One idea per test. The name of a failing test should say what broke."
     ]
    ],
    "file": "test_stats.py"
   }
  ],
  "reflect": [
   [
    "`print(a == b, a is b)` and `print(c == d, c is d)` printed the same pair of words. You wrote `__eq__` for `Penguin`. Who wrote it for `Bird`?",
    "compare the two classes in `ex23.py`."
   ],
   [
    "The first pytest run said `assert 13 == 12`. Which number came from your code and which from the test, and which one was wrong?",
    "read the `E` line of your first run and check 79 minus 66 by hand."
   ],
   [
    "In Break It 2 of Ex 24 nothing failed. How would you notice in a real project that a test had stopped running?",
    "compare the number in the last line of what Break It 2 printed with your last run."
   ]
  ],
  "grading": [
   [
    "`ex23.py` runs and its output matches",
    2
   ],
   [
    "`test_stats.py` has six passing tests",
    2
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    23,
    "More Classes"
   ],
   [
    24,
    "Tests with pytest"
   ]
  ],
  "data": []
 },
 {
  "n": 18,
  "unit": 2,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 26,
    "title": "Symbol Review",
    "pre": "Type the program. Then fill in the predictions from memory, one for each numbered line. The program does not run until all of them are in.",
    "programs": [
     {
      "file": "ex26.py",
      "code": "# ex26.py\nnums = [3, 1, 2]\nword = \"python\"\nrow = {\"species\": \"Adelie\", \"mass\": 3750}\n\nprint(1, 7 // 2, 7 % 2, 7 / 2, 2 ** 3)\nprint(2, word[0], word[-1], word[1:3], word[::2])\nprint(3, len(word), word.upper(), \"th\" in word)\nprint(4, f\"{len(nums)} items, mean {sum(nums) / len(nums):.1f}\")\nprint(5, nums + [4], nums * 2)\nprint(6, sorted(nums), sorted(nums, reverse=True), nums)\nprint(7, [n * n for n in nums if n > 1])\nprint(8, row[\"mass\"], row.get(\"island\"), row.get(\"island\", \"unknown\"))\nprint(9, list(row.keys()), \"mass\" in row, 3750 in row)\nprint(10, {k: len(str(v)) for k, v in row.items()})\nprint(11, (1, 2) + (3,), type((5,)).__name__, type((5)).__name__)\nprint(12, 1 < 2 < 3, not 1 == 1.0, 0 or \"x\", 1 and \"y\")\nprint(13, bool([]), bool([0]), bool(\"0\"), None is None)\nprint(14, list(range(3)), list(range(1, 10, 3)), list(range(3, 0, -1)))\nprint(15, list(enumerate([\"a\", \"b\"])), list(zip(\"ab\", [1, 2])))\nprint(16, max(nums), min(word), sum(nums), round(2.567, 1))\nprint(17, int(\"42\") + 1, str(42) + \"1\", float(\"1.5\") * 2, int(3.9))\nprint(18, \"a,b,c\".split(\",\"), \"-\".join([\"a\", \"b\"]), \"  hi  \".strip())\nprint(19, max([\"uv\", \"numpy\", \"pandas\"], key=len))\nprint(20, (lambda x, y=10: x + y)(5))\n\nfirst, *rest = nums\nprint(21, first, rest)\n\n\ndef add_nine(items):\n    items.append(9)\n\n\nadd_nine(nums)\nprint(22, nums)\n\ntry:\n    print(23, row[\"island\"])\nexcept KeyError as error:\n    print(23, \"KeyError\", error)\n\nprint(24, type(nums).__name__, type(row).__name__, type(word).__name__, type(3.0).__name__)\nprint(25, __name__)\n",
      "cmd": "uv run ex26.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex26.py",
      "lines": 25
     }
    ],
    "predict": 25,
    "see": "*You should see* 25 numbered lines. The last one is `25 __main__`. The full output is not printed here, because you predicted it first.",
    "drills": [],
    "breaks": [],
    "csq": [],
    "file": "ex26.py"
   },
   {
    "n": 27,
    "title": "Arrays",
    "pre": "",
    "programs": [
     {
      "file": "ex27.py",
      "code": "# ex27.py\nimport time\n\nimport numpy as np\n\ntemps = [68, 71, 75, 79, 74, 66]\na = np.array(temps)\n\nprint(a, type(a))\nprint(a.shape, a.dtype, a.ndim, a.size)\nprint(np.array([1.5, 2, 3]).dtype, np.array([\"a\", \"b\"]).dtype)\nprint(np.zeros(3), np.ones(3), np.arange(5), np.linspace(0, 1, 5))\nprint(a[0], a[-1], a[1:4])\nprint(a + 1, a * 2, a / 2)\nprint((a - 32) * 5 / 9)\n\n# The same job twice: square a million numbers.\nn = 1_000_000\nnumbers = list(range(n))\nstart = time.perf_counter()\nsquares = [x * x for x in numbers]\nlist_seconds = time.perf_counter() - start\n\narr = np.arange(n)\nstart = time.perf_counter()\nsquares = arr * arr\narray_seconds = time.perf_counter() - start\n\nprint(f\"list:  {list_seconds:.4f} seconds\")\nprint(f\"array: {array_seconds:.4f} seconds\")\nprint(f\"The array was {list_seconds / array_seconds:.0f} times faster.\")\n",
      "cmd": "uv run ex27.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex27.py",
      "loose": "seconds|times faster",
      "expect": "[68 71 75 79 74 66] <class 'numpy.ndarray'>\n(6,) int32 1 6\nfloat64 <U1\n[0. 0. 0.] [1. 1. 1.] [0 1 2 3 4] [0.   0.25 0.5  0.75 1.  ]\n68 66 [71 75 79]\n[69 72 76 80 75 67] [136 142 150 158 148 132] [34.  35.5 37.5 39.5 37.  33. ]\n[20.         21.66666667 23.88888889 26.11111111 23.33333333 18.88888889]\nlist:  0.0522 seconds\narray: 0.0234 seconds\nThe array was 2 times faster."
     }
    ],
    "seeTail": "Your last three lines will show different times. The array should be several times faster.",
    "note": "**An array holds one type and does math on every item at once.** `a * 2` doubles each number with no loop.",
    "drills": [
     {
      "text": "Add `print(a.sum(), a.mean(), a.min(), a.argmax())` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(np.array([1, 2, 3]) + np.array([10, 20, 30]))`.",
      "edit": true
     },
     {
      "text": "Add `print(np.array([1, \"two\", 3.0]))`. Predict the type of all three items.",
      "edit": true
     },
     {
      "text": "Add `print(np.arange(0, 10, 2), np.arange(6).reshape(2, 3))`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `a.append(5)` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(np.array([1, 2]) + np.array([1, 2, 3]))`.",
      "edit": true
     },
     {
      "text": "Add `print(a[10])`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why is the array faster?",
      "The loop over the numbers runs inside NumPy, in compiled code, on numbers stored side by side."
     ],
     [
      "What is `int32`?",
      "A whole number stored in 32 bits. Every item of an array has the same type, and `dtype` names it. On your laptop the same line prints `int64`, because the Python there uses 64 bits."
     ],
     [
      "How do I add an item?",
      "Arrays have a fixed size. Build the list first and convert it, or make a new array with `np.append(a, 5)`."
     ]
    ],
    "file": "ex27.py"
   }
  ],
  "reflect": [
   [
    "Line 22 shows a 9 at the end of `nums`, and line 6 showed `nums` unchanged after two calls to `sorted`. What is the difference between what `sorted(nums)` and `add_nine(nums)` did to the list?",
    "read lines 6 and 22 of your output and the `add_nine` function."
   ],
   [
    "Your last three lines show two times and a ratio. How many times faster was the array here, and which line of the program did the same work as the whole list comprehension?",
    "read the last three lines of your output and the two timed blocks."
   ],
   [
    "`a * 2` doubled every number in the array, and `a + 1` added 1 to each. What do `temps * 2` and `temps + 1` do with the list?",
    "add `print(temps * 2)` at the bottom and run it. Then add `print(temps + 1)`."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    3
   ],
   [
    "Ex 26 prediction table filled in before the run",
    2
   ],
   [
    "Study Drills, each with a prediction written before the run",
    1
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    26,
    "Symbol Review"
   ],
   [
    27,
    "Arrays"
   ]
  ],
  "data": []
 },
 {
  "n": 17,
  "unit": 2,
  "where": "site",
  "points": 10,
  "test": true,
  "grading": [
   [
    "The Python Test: one sixth of the points for each passing test",
    10
   ]
  ],
  "titles": [
   [
    null,
    "Python Test"
   ]
  ],
  "data": []
 },
 {
  "n": 19,
  "unit": 2,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 28,
    "title": "Indexing in Two Dimensions",
    "pre": "`data/penguins_clean.csv` is the file your `ex16.py` wrote: 333 penguins, no missing values.",
    "programs": [
     {
      "file": "ex28.py",
      "code": "# ex28.py\nimport numpy as np\n\ndata = np.loadtxt(\"data/penguins_clean.csv\", delimiter=\",\", skiprows=1, usecols=(2, 3, 4, 5))\n# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).\n\nprint(data.shape, data.dtype, data.ndim)\nprint(data[0])\nprint(data[0, 3], data[0][3])\nprint(data[:3])\nprint(data[:3, 0])\nprint(data[:5, 3])\nprint(data[-1, :2])\nprint(data[[0, 10, 20], 3])\n\ncorner = data[:2, 2:]\nprint(corner, corner.shape)\nprint(data[:, 0].shape, data[:, [0]].shape)\nprint(data.T.shape, len(data))\n",
      "cmd": "uv run ex28.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex28.py",
      "expect": "(333, 4) float64 2\n[  39.1   18.7  181.  3750. ]\n3750.0 3750.0\n[[  39.1   18.7  181.  3750. ]\n [  39.5   17.4  186.  3800. ]\n [  40.3   18.   195.  3250. ]]\n[39.1 39.5 40.3]\n[3750. 3800. 3250. 3450. 3650.]\n[50.2 18.7]\n[3750. 3700. 3800.]\n[[ 181. 3750.]\n [ 186. 3800.]] (2, 2)\n(333,) (333, 1)\n(4, 333) 333"
     }
    ],
    "note": "**`data[row, column]`.** A colon means all of them: `data[:, 3]` is every row of column 3, and `data[0]` is all of row 0.",
    "drills": [
     {
      "text": "Add `print(data[1, 2], data[2, 1])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(data[::100, 3])`. Predict how many numbers print.",
      "edit": true
     },
     {
      "text": "Add `print(data[:2, [0, 3]])`.",
      "edit": true
     },
     {
      "text": "Add `print(data[:, 3].max(), data[:, 3].argmax())`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(data[0, 4])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(data[333])`.",
      "edit": true
     },
     {
      "text": "Change `usecols=(2, 3, 4, 5)` to `usecols=(0, 2, 3)`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why are the whole numbers printed with a dot, like `181.`?",
      "The array is `float64`, because two of the columns have decimals. One array, one type."
     ],
     [
      "`data[0, 3]` or `data[0][3]`?",
      "Both give the same number. `data[0, 3]` is the NumPy form, and it is the only one that works with slices on both sides."
     ],
     [
      "Does a slice copy the data?",
      "No. `corner` is a view of the same numbers. Changing `corner` changes `data`. Use `.copy()` for a separate array."
     ]
    ],
    "file": "ex28.py"
   },
   {
    "n": 29,
    "title": "Vectorized Math and Broadcasting",
    "pre": "",
    "programs": [
     {
      "file": "ex29.py",
      "code": "# ex29.py\nimport numpy as np\n\nnp.set_printoptions(suppress=True)  # print small and large numbers without e notation\n\ndata = np.loadtxt(\"data/penguins_clean.csv\", delimiter=\",\", skiprows=1, usecols=(2, 3, 4, 5))\n# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).\n\nflipper = data[:, 2]\nmass = data[:, 3]\n\nprint(flipper[:4])\nprint((flipper / 10)[:4])\nprint((mass / 1000)[:4])\nprint((mass / flipper)[:4].round(2))\n\n# Standardize one column: subtract its mean, divide by its standard deviation.\nz = (mass - mass.mean()) / mass.std()\nprint(round(mass.mean(), 2), round(mass.std(), 2))\nprint(z[:4].round(2))\nprint(abs(z.mean()) < 1e-9, round(z.std(), 6))\n\n# Broadcasting: one row of four numbers is applied to every row of data.\nto_cm_and_kg = np.array([0.1, 0.1, 0.1, 0.001])\nprint(data[:2] * to_cm_and_kg)\nprint(data.shape, to_cm_and_kg.shape, (data * to_cm_and_kg).shape)\n\ncolumn_means = data.mean(axis=0)\nprint(column_means.round(2))\nprint((data - column_means)[:2].round(2))\n",
      "cmd": "uv run ex29.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex29.py",
      "expect": "[181. 186. 195. 193.]\n[18.1 18.6 19.5 19.3]\n[3.75 3.8  3.25 3.45]\n[20.72 20.43 16.67 17.88]\n4207.06 804.01\n[-0.57 -0.51 -1.19 -0.94]\nTrue 1.0\n[[ 3.91  1.87 18.1   3.75]\n [ 3.95  1.74 18.6   3.8 ]]\n(333, 4) (4,) (333, 4)\n[  43.99   17.16  200.97 4207.06]\n[[  -4.89    1.54  -19.97 -457.06]\n [  -4.49    0.24  -14.97 -407.06]]"
     }
    ],
    "note": "**Broadcasting stretches the smaller array to fit the larger one.** A single number fits anything. A row of 4 fits an array with 4 columns. A row of 3 does not.",
    "drills": [
     {
      "text": "Add `print((flipper * 2 + 1)[:2])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print((mass > 5000)[:4], (mass > 5000).sum())`.",
      "edit": true
     },
     {
      "text": "Add `print(np.sqrt(np.array([4, 9, 16])), np.array([1, 2, 3]) ** 2)`.",
      "edit": true
     },
     {
      "text": "Add `print((data[:2] + np.array([[100], [200]])).round(1))`. The new array has 2 rows and 1 column.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(data * np.array([1, 2, 3]))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(flipper + mass[:10])`.",
      "edit": true
     },
     {
      "text": "Add `print(data + \"1\")`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "What is a standardized value?",
      "How many standard deviations a number sits above or below the mean of its column. Models in Unit 4 need columns on the same scale."
     ],
     [
      "Why `axis=0`?",
      "It takes the mean down each column, one result per column. Ex 31 covers it."
     ],
     [
      "When do two shapes fit?",
      "Line them up from the right. Each pair of sizes must match, or one of them must be 1."
     ]
    ],
    "file": "ex29.py"
   }
  ],
  "reflect": [
   [
    "`data[:, 0].shape` and `data[:, [0]].shape` printed two different shapes for the same column. What are they, and which one is still two-dimensional?",
    "read the second to last line of your `ex28.py` output."
   ],
   [
    "In `ex29.py`, `data` has shape `(333, 4)` and `to_cm_and_kg` has shape `(4,)`. In Break It 1 the second array had 3 items. Which number has to match, and what does it stand for in the penguin data?",
    "read the shapes line of your output and what Break It 1 printed."
   ],
   [
    "After standardizing, the first four `z` values are small numbers, some negative. What does a negative `z` say about that penguin's mass?",
    "read the `z[:4]` line of your `ex29.py` output and the mean above it."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    28,
    "Indexing in Two Dimensions"
   ],
   [
    29,
    "Vectorized Math and Broadcasting"
   ]
  ],
  "data": [
   "data/penguins_clean.csv"
  ]
 },
 {
  "n": 20,
  "unit": 2,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 30,
    "title": "Boolean Masks",
    "pre": "",
    "programs": [
     {
      "file": "ex30.py",
      "code": "# ex30.py\nimport numpy as np\n\ndata = np.loadtxt(\"data/penguins_clean.csv\", delimiter=\",\", skiprows=1, usecols=(2, 3, 4, 5))\n# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).\nspecies = np.loadtxt(\"data/penguins_clean.csv\", delimiter=\",\", skiprows=1, usecols=0, dtype=str)\n\nmass = data[:, 3]\nflipper = data[:, 2]\n\nheavy = mass > 5000\nprint(heavy[:5], heavy.dtype)\nprint(heavy.sum(), heavy.mean().round(3))\nprint(mass[heavy][:5])\nprint(data[heavy].shape)\n\nprint(np.unique(species))\ngentoo = species == \"Gentoo\"\nprint(gentoo.sum(), mass[gentoo].mean().round(1), mass[~gentoo].mean().round(1))\n\nboth = (mass > 5000) & (flipper < 215)\neither = (mass > 6000) | (flipper > 230)\nprint(both.sum(), either.sum())\nprint(species[both])\n\nprint(np.where(mass > 5000)[0][:5])\nlabels = np.where(mass > 4200, \"heavy\", \"light\")\nprint(labels[:5])\nprint(heavy.any(), heavy.all())\n",
      "cmd": "uv run ex30.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex30.py",
      "expect": "[False False False False False] bool\n61 0.183\n[5700. 5700. 5400. 5200. 5150.]\n(61, 4)\n['Adelie' 'Chinstrap' 'Gentoo']\n119 5092.4 3714.7\n7 3\n['Gentoo' 'Gentoo' 'Gentoo' 'Gentoo' 'Gentoo' 'Gentoo' 'Gentoo']\n[147 149 150 153 155]\n['light' 'light' 'light' 'light' 'light']\nTrue False"
     }
    ],
    "note": "**A comparison on an array gives an array of `True` and `False`.** Put it in square brackets to keep the rows where it is `True`. Use `&`, `|`, and `~` with parentheses, not `and`, `or`, and `not`.",
    "drills": [
     {
      "text": "Add `print((species == \"Adelie\").sum(), (species == \"Chinstrap\").sum())` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(mass[mass < 3000])`.",
      "edit": true
     },
     {
      "text": "Add `print(np.unique(species[mass > 5500]))`.",
      "edit": true
     },
     {
      "text": "Add `print((heavy & gentoo).sum(), (heavy & ~gentoo).sum())`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `(mass > 5000) & (flipper < 215)` to `(mass > 5000) and (flipper < 215)`.",
      "edit": true
     },
     {
      "text": "Change it to `mass > 5000 & flipper < 215` with no parentheses.",
      "edit": true
     },
     {
      "text": "Add `print(mass[heavy[:10]])` at the bottom.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why does `heavy.sum()` count?",
      "`True` counts as 1 and `False` as 0. The sum is the number of `True` values, and the mean is the fraction."
     ],
     [
      "Why not `and`?",
      "`and` asks whether a whole array is true, which has no single answer. `&` compares item by item."
     ],
     [
      "What does `np.where` do?",
      "With one argument it gives the positions where the test is true. With three it picks from the second or third argument, item by item."
     ]
    ],
    "file": "ex30.py"
   },
   {
    "n": 31,
    "title": "Aggregates and Axis",
    "pre": "",
    "programs": [
     {
      "file": "ex31.py",
      "code": "# ex31.py\nimport numpy as np\n\ndata = np.loadtxt(\"data/penguins_clean.csv\", delimiter=\",\", skiprows=1, usecols=(2, 3, 4, 5))\n# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).\n\nsmall = np.array([[1, 2, 3],\n                  [4, 5, 6]])\n\nprint(small.sum(), small.mean(), small.max())\nprint(small.sum(axis=0))\nprint(small.sum(axis=1))\nprint(small.max(axis=0), small.argmax(axis=1))\n\nprint(data.mean().round(2))\nprint(data.mean(axis=0).round(2))\nprint(data.std(axis=0).round(2))\nprint(data.min(axis=0), data.max(axis=0))\nprint(data.mean(axis=1)[:3].round(2))\n\nheaviest_row = data[:, 3].argmax()\nprint(heaviest_row, data[heaviest_row])\nprint(np.median(data[:, 3]), np.percentile(data[:, 3], 90).round(1))\nprint(np.sort(data[:, 3])[:3], np.argsort(data[:, 3])[:3])\nprint(np.cumsum(small, axis=1))\n",
      "cmd": "uv run ex31.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex31.py",
      "expect": "21 3.5 6\n[5 7 9]\n[ 6 15]\n[4 5 6] [2 2]\n1117.3\n[  43.99   17.16  200.97 4207.06]\n[  5.46   1.97  13.99 804.01]\n[  32.1   13.1  172.  2700. ] [  59.6   21.5  231.  6300. ]\n[ 997.2  1010.72  875.82]\n163 [  49.2   15.2  221.  6300. ]\n4050.0 5440.0\n[2700. 2850. 2850.] [303  52  58]\n[[ 1  3  6]\n [ 4  9 15]]"
     }
    ],
    "note": "**`axis=0` goes down the rows and gives one result per column. `axis=1` goes across the columns and gives one result per row.** With no axis, the whole array becomes one number.",
    "drills": [
     {
      "text": "Add `print(small.mean(axis=0), small.mean(axis=1))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(small.min(axis=1), small.T.sum(axis=0))`.",
      "edit": true
     },
     {
      "text": "Add `print(data[:, 2].argmin(), data[data[:, 2].argmin(), 2])`.",
      "edit": true
     },
     {
      "text": "Add `print((data.max(axis=0) - data.min(axis=0)).round(1))`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(small.sum(axis=2))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(small.mean(axis=0) + small.mean(axis=1))`.",
      "edit": true
     },
     {
      "text": "Add `print(np.array([[1, 2], [3]]))`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Is `data.mean()` useful here?",
      "No. It averages millimeters and grams together. The per-column means are the ones that mean something."
     ],
     [
      "`argmax` or `max`?",
      "`max` gives the largest value. `argmax` gives its position, which you can use to pull the whole row."
     ],
     [
      "How do I remember which axis is which?",
      "The axis you name is the one that disappears. `small` is 2 by 3: `axis=0` leaves 3 results and `axis=1` leaves 2."
     ]
    ],
    "file": "ex31.py"
   }
  ],
  "reflect": [
   [
    "`heavy.sum()` and `data[heavy].shape` both tell you how many penguins weigh more than 5000 g. Where does the number appear in each?",
    "read the second and fourth lines of your `ex30.py` output."
   ],
   [
    "`small.sum(axis=0)` gave three numbers and `small.sum(axis=1)` gave two. `small` has 2 rows and 3 columns. Which axis disappeared in each call?",
    "read the second and third lines of your `ex31.py` output."
   ],
   [
    "Use a mask and an aggregate together: add `print(data[species == \"Chinstrap\"].mean(axis=0).round(1))` to `ex30.py`. What are the four numbers, and which column separates Chinstrap from the Gentoo mean you printed earlier by the most grams?",
    "add the line and run `uv run ex30.py`."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    30,
    "Boolean Masks"
   ],
   [
    31,
    "Aggregates and Axis"
   ]
  ],
  "data": [
   "data/penguins_clean.csv"
  ]
 },
 {
  "n": 21,
  "unit": 2,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 32,
    "title": "Random Numbers and Seeds",
    "pre": "",
    "programs": [
     {
      "file": "ex32.py",
      "code": "# ex32.py\nimport numpy as np\n\nrng = np.random.default_rng(42)\nprint(rng.integers(1, 7, size=5))\nprint(rng.random(3).round(3))\nprint(rng.normal(loc=70, scale=5, size=4).round(1))\n\nagain = np.random.default_rng(42)\nprint(again.integers(1, 7, size=5))\n\nother = np.random.default_rng(7)\nprint(other.integers(1, 7, size=5))\n\nrng = np.random.default_rng(0)\ncards = np.arange(10)\nprint(rng.permutation(cards))\nprint(rng.choice(cards, size=4, replace=False))\nprint(cards)\nrng.shuffle(cards)\nprint(cards)\n\n# Shuffle 333 row numbers, then split them 80 / 20.\nrng = np.random.default_rng(1)\norder = rng.permutation(333)\ntrain_rows = order[:266]\ntest_rows = order[266:]\nprint(len(train_rows), len(test_rows), test_rows[:5])\n\nrolls = np.random.default_rng(3).integers(1, 7, size=60000)\nprint(np.bincount(rolls)[1:])\nprint(rolls.mean().round(2))\n",
      "cmd": "uv run ex32.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex32.py",
      "expect": "[1 5 4 3 3]\n[0.697 0.094 0.976]\n[70.6 68.4 69.9 65.7]\n[1 5 4 3 3]\n[6 4 5 6 4]\n[4 6 2 7 3 5 9 0 8 1]\n[3 7 4 8]\n[0 1 2 3 4 5 6 7 8 9]\n[6 4 2 5 1 3 9 8 0 7]\n266 67 [213 215 158 282 281]\n[10108  9951  9981 10008  9967  9985]\n3.5"
     }
    ],
    "note": "**A seed makes random numbers repeat.** The same seed gives the same numbers on every run and on every computer, so an experiment can be run again and checked.",
    "drillOutro": "Change the seed back to `42` when you finish.",
    "drills": [
     {
      "text": "Change the first seed from `42` to `43`. Predict whether the first line changes and whether the fourth line changes.",
      "edit": true
     },
     {
      "text": "Add `print(np.random.default_rng(5).integers(0, 2, size=10))` at the bottom. Predict the two values it can print.",
      "edit": true
     },
     {
      "text": "Add `print(len(set(order)), order.min(), order.max())`.",
      "edit": true
     },
     {
      "text": "Add `print(len(set(train_rows) & set(test_rows)))`. Predict the number.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(rng.choice(cards, size=20, replace=False))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(rng.integers(5, 1, size=3))`.",
      "edit": true
     },
     {
      "text": "Add `print(np.random.default_rng(1.5))`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Are these numbers random?",
      "They are computed from the seed by a formula, so they repeat. With no seed, `default_rng()` picks a different start each run."
     ],
     [
      "Why split the rows 80 / 20?",
      "Unit 4 fits a model on one part of the data and tests it on the part it never saw."
     ],
     [
      "Does `integers(1, 7)` include 7?",
      "No. Like `range`, it stops before the high end."
     ]
    ],
    "file": "ex32.py"
   }
  ],
  "reflect": [
   [
    "The first and fourth lines of your output are identical. Which two lines of code made that happen?",
    "read lines 1 and 4 of your output and the two `default_rng` calls above them."
   ],
   [
    "`rng.permutation(cards)` and `rng.shuffle(cards)` both mix ten numbers. Your output prints `cards` between them. Which one changed `cards` itself?",
    "read the three lines of output that come from `cards`."
   ],
   [
    "The die was rolled 60,000 times. How close is each of the six counts to 10,000, and what is the mean roll?",
    "read the last two lines of your output."
   ]
  ],
  "grading": [
   [
    "The program runs and its output matches",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    32,
    "Random Numbers and Seeds"
   ]
  ],
  "data": []
 },
 {
  "n": 22,
  "unit": 2,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 33,
    "title": "Dot Products and Distance",
    "pre": "",
    "programs": [
     {
      "file": "ex33.py",
      "code": "# ex33.py\nimport numpy as np\n\ndata = np.loadtxt(\"data/penguins_clean.csv\", delimiter=\",\", skiprows=1, usecols=(2, 3, 4, 5))\n# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).\n\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\n\n# The dot product: multiply matching items, then add.\ntotal = 0\nfor i in range(len(a)):\n    total += a[i] * b[i]\nprint(total, np.dot(a, b), a @ b, (a * b).sum())\n\n# Distance between two points: the square root of the summed squared differences.\np = data[0]\nq = data[1]\ntotal = 0\nfor i in range(len(p)):\n    total += (p[i] - q[i]) ** 2\nprint(round(total ** 0.5, 3))\nprint(np.sqrt(((p - q) ** 2).sum()).round(3), np.linalg.norm(p - q).round(3))\n\n# Distance from penguin 0 to every penguin, with no loop.\ndistances = np.sqrt(((data - p) ** 2).sum(axis=1))\nprint(distances.shape, distances[:4].round(1))\nnearest = np.argsort(distances)[:4]\nprint(nearest, distances[nearest].round(1))\n\n# A weighted score is a dot product.\nweights = np.array([0.2, 0.3, 0.5])\nscores = np.array([[90, 80, 70],\n                   [60, 90, 100]])\nprint(scores @ weights)\n",
      "cmd": "uv run ex33.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex33.py",
      "expect": "32 32 32 32\n50.268\n50.268 50.268\n(333,) [  0.   50.3 500.2 300.3]\n[  0 143  53 100] [ 0.  12.1 13.1 18.1]\n[77. 89.]"
     }
    ],
    "note": "**`(data - p)` subtracts one penguin from all 333 at once.** `sum(axis=1)` then adds across the four columns, one distance per penguin.",
    "drills": [
     {
      "text": "Add `print(np.dot(a, a), np.linalg.norm(a).round(3))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(np.linalg.norm(np.array([3, 4])))`.",
      "edit": true
     },
     {
      "text": "Add `print(distances[0], distances.argmin())`.",
      "edit": true
     },
     {
      "text": "Add `print(np.abs(p - q))`. Predict which of the four columns has the biggest difference.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(np.dot(a, np.array([1, 2])))` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(weights @ scores)`.",
      "edit": true
     },
     {
      "text": "Change `sum(axis=1)` to `sum(axis=2)` in the `distances` line.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why is the nearest penguin to penguin 0 itself?",
      "Its distance to itself is 0. Skip position 0 of the sorted list to get the nearest other penguin."
     ],
     [
      "Body mass is in grams and the bills are in millimeters. Does that matter?",
      "Yes. Mass differences are in the hundreds and swamp the other three columns. Ex 35 fixes that by standardizing first."
     ],
     [
      "What is `@`?",
      "The dot product operator. `a @ b` and `np.dot(a, b)` are the same."
     ]
    ],
    "file": "ex33.py"
   },
   {
    "n": 34,
    "title": "Plots with Matplotlib",
    "pre": "",
    "programs": [
     {
      "file": "ex34.py",
      "code": "# ex34.py\nimport matplotlib.pyplot as plt\nimport numpy as np\n\ndata = np.loadtxt(\"data/penguins_clean.csv\", delimiter=\",\", skiprows=1, usecols=(2, 3, 4, 5))\n# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).\nspecies = np.loadtxt(\"data/penguins_clean.csv\", delimiter=\",\", skiprows=1, usecols=0, dtype=str)\nflipper = data[:, 2]\nmass = data[:, 3]\n\n# 1. A line plot.\nx = np.linspace(0, 10, 50)\nplt.figure()\nplt.plot(x, x ** 2, label=\"x squared\")\nplt.plot(x, 10 * x, label=\"10 times x\")\nplt.xlabel(\"x\")\nplt.ylabel(\"y\")\nplt.title(\"Two curves\")\nplt.legend()\nplt.savefig(\"plots/ex34_line.png\")\nplt.close()\n\n# 2. A scatter plot, one color per species.\nplt.figure()\nfor name in np.unique(species):\n    rows = species == name\n    plt.scatter(flipper[rows], mass[rows], label=name, alpha=0.7)\nplt.xlabel(\"Flipper length (mm)\")\nplt.ylabel(\"Body mass (g)\")\nplt.title(\"Penguins: flipper length and body mass\")\nplt.legend()\nplt.savefig(\"plots/ex34_scatter.png\")\nplt.close()\n\n# 3. A histogram.\nplt.figure()\nplt.hist(mass, bins=20)\nplt.xlabel(\"Body mass (g)\")\nplt.ylabel(\"Number of penguins\")\nplt.title(\"Body mass of 333 penguins\")\nplt.savefig(\"plots/ex34_hist.png\")\nplt.close()\n\nprint(\"Saved 3 plots.\")\n",
      "cmd": "uv run ex34.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex34.py",
      "expect": "Saved 3 plots."
     }
    ],
    "seeTail": "The three pictures show under the output. The scatter plot shows three colored groups, with the heaviest group at the upper right. The histogram has a tall peak between 3,000 and 4,000 g and a long shoulder to the right.",
    "note": "**Every plot gets axis labels with units and a title.** `savefig` writes the picture to a file, and `close` ends that figure so the next one starts clean.",
    "drillIntro": "Write your prediction, make the change, and run it. Then look at the picture and write what you saw.",
    "drillOutro": "Undo all three changes when you finish and run it once more.",
    "drills": [
     {
      "text": "Change `bins=20` to `bins=5`, run it, and open the histogram. Predict whether you can still see the shoulder on the right.",
      "edit": true,
      "say": true
     },
     {
      "text": "Change `alpha=0.7` to `alpha=0.1`. Predict what changes in the scatter plot.",
      "edit": true,
      "say": true
     },
     {
      "text": "Add `plt.grid(True)` on the line before the first `plt.savefig`. Predict which of the three plots changes.",
      "edit": true,
      "say": true
     }
    ],
    "breaks": [
     {
      "text": "Change `plt.scatter(flipper[rows], mass[rows]` to `plt.scatter(flipper, mass[rows]`.",
      "edit": true
     },
     {
      "text": "Change `\"plots/ex34_hist.png\"` to `\"pictures/ex34_hist.png\"`.",
      "edit": true
     },
     {
      "text": "Delete the line `plt.legend()` under the scatter plot. This one is not an error. Open the scatter plot and write what is missing.",
      "edit": true,
      "say": true
     }
    ],
    "csq": [
     [
      "Why `savefig` and not `plt.show()`?",
      "`show` opens a window and waits. A saved file can be opened later, or put in a report."
     ],
     [
      "What is `plt`?",
      "The short name every Matplotlib program gives `matplotlib.pyplot`."
     ]
    ],
    "file": "ex34.py"
   }
  ],
  "reflect": [
   [
    "The loop and the NumPy line print the same distance between penguins 0 and 1. In Study Drill 4 you printed the four differences. Which column contributed almost all of that distance?",
    "read your drill 4 output and the distance line."
   ],
   [
    "Look at your scatter plot. Which species sits apart from the other two, and which two overlap?",
    "open `plots/ex34_scatter.png`."
   ],
   [
    "Your histogram of body mass has a tall peak and a long shoulder to the right. Using the scatter plot, which species makes up the shoulder?",
    "compare `plots/ex34_hist.png` with `plots/ex34_scatter.png`."
   ]
  ],
  "grading": [
   [
    "`ex33.py` runs and its output matches",
    2
   ],
   [
    "`ex34.py` saves three plots with labels and titles",
    2
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    33,
    "Dot Products and Distance"
   ],
   [
    34,
    "Plots with Matplotlib"
   ]
  ],
  "data": [
   "data/penguins_clean.csv"
  ]
 },
 {
  "n": 23,
  "unit": 2,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 35,
    "title": "Nearest Neighbors from Scratch",
    "pre": "A mini-project. The whole period is one program: a classifier that names a penguin's species from its four measurements, in NumPy only. Every line uses something from Ex 27 to Ex 33.",
    "programs": [
     {
      "file": "ex35.py",
      "code": "# ex35.py\nimport numpy as np\n\ndata = np.loadtxt(\"data/penguins_clean.csv\", delimiter=\",\", skiprows=1, usecols=(2, 3, 4, 5))\n# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).\nspecies = np.loadtxt(\"data/penguins_clean.csv\", delimiter=\",\", skiprows=1, usecols=0, dtype=str)\n\n# Step 1. Shuffle the rows and hold out 100 penguins the classifier never sees.\nrng = np.random.default_rng(0)\norder = rng.permutation(len(data))\ntest_rows = order[:100]\ntrain_rows = order[100:]\n\n# Step 2. Standardize every column, using the training rows only.\nmeans = data[train_rows].mean(axis=0)\nstds = data[train_rows].std(axis=0)\nscaled = (data - means) / stds\n\ntrain_x = scaled[train_rows]\ntrain_y = species[train_rows]\ntest_x = scaled[test_rows]\ntest_y = species[test_rows]\n\n\ndef predict(point, k):\n    \"\"\"Return the most common species among the k nearest training penguins.\"\"\"\n    distances = np.sqrt(((train_x - point) ** 2).sum(axis=1))\n    nearest = np.argsort(distances)[:k]\n    names, counts = np.unique(train_y[nearest], return_counts=True)\n    return names[counts.argmax()]\n\n\n# Step 3. Predict each held-out penguin and count the hits.\nk = 1\ncorrect = 0\nfor point, answer in zip(test_x, test_y):\n    guess = predict(point, k)\n    if guess == answer:\n        correct += 1\n    else:\n        print(\"Missed:\", answer, \"guessed\", guess)\n\nprint(f\"k = {k}: {correct} of {len(test_y)} correct ({correct / len(test_y):.0%})\")\n",
      "cmd": "uv run ex35.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex35.py",
      "expect": "Missed: Chinstrap guessed Adelie\nMissed: Chinstrap guessed Adelie\nMissed: Chinstrap guessed Adelie\nk = 1: 97 of 100 correct (97%)"
     }
    ],
    "note": "**This is a complete machine learning experiment.** Hold out test rows, learn from the rest, predict the held-out rows, count how many are right.",
    "drillIntro": "Make one change, predict, and run. These five runs are the experiment.",
    "drillOutro": "Put everything back when you finish. The last line of `uv run ex35.py` should match the first run.",
    "drills": [
     {
      "text": "Change `k = 1` to `k = 5`. Predict whether the score goes up, down, or stays the same.",
      "edit": true
     },
     {
      "text": "Change `k` to `150`. Predict the same.",
      "edit": true
     },
     {
      "text": "Put `k` back to `1`. Change `scaled = (data - means) / stds` to `scaled = data`, so nothing is standardized. Predict the same.",
      "edit": true
     },
     {
      "text": "Put the standardizing line back. Change `default_rng(0)` to `default_rng(1)`, so a different 100 penguins are held out. Predict whether the score is the same.",
      "edit": true
     },
     {
      "text": "Put the seed back to `0`. Change `usecols=(2, 3, 4, 5)` to `usecols=(4, 5)`, so the classifier sees only flipper length and body mass. Predict the same.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `train_rows = order[100:]` to `train_rows = order`. This one is not an error. Write the last line and say what is wrong with the experiment now.",
      "edit": true,
      "say": true
     },
     {
      "text": "Change `predict(point, k)` to `predict(point)`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why standardize with the training rows only?",
      "The test rows stand in for penguins nobody has measured yet. Nothing about them may leak into what the classifier learns, their mean included."
     ],
     [
      "What does `return_counts=True` do?",
      "`np.unique` then returns two arrays: the different names, and how many times each appeared."
     ],
     [
      "Is 100 test penguins enough?",
      "It is enough to see the method work. One miss moves the score by a whole point, and drill 4 shows that a different 100 penguins give a slightly different score."
     ]
    ],
    "file": "ex35.py"
   }
  ],
  "reflect": [
   [
    "Drill 3 turned off standardizing. What happened to the score, and which column took over the distance? Ex 33 has the reason.",
    "compare your drill 3 line with your first run, and reread your Ex 33 reflection."
   ],
   [
    "Break It 1 scored a perfect 100. Why is that score not something to trust?",
    "read your Break It 1 line and Step 1 of the program."
   ],
   [
    "Of your five drill runs, which change hurt the score most and which hurt it least? What does that tell you matters for this classifier?",
    "read the five drill results."
   ]
  ],
  "grading": [
   [
    "`ex35.py` runs and its output matches",
    3
   ],
   [
    "All five drill runs recorded, each with a prediction",
    3
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    35,
    "Nearest Neighbors from Scratch"
   ]
  ],
  "data": [
   "data/penguins_clean.csv"
  ]
 },
 {
  "n": 24,
  "unit": 3,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 36,
    "title": "DataFrames",
    "pre": "`data/penguins_raw.csv` is ready for your program to open. It is the same 344 penguins as the researchers recorded them, with 17 columns.",
    "programs": [
     {
      "file": "ex36.py",
      "code": "# ex36.py\nimport pandas as pd\n\npd.set_option(\"display.width\", 120)\npd.set_option(\"display.max_columns\", 20)\n\ndf = pd.read_csv(\"data/penguins.csv\")\nprint(type(df), df.shape)\nprint(df.head())\nprint(df.tail(3))\nprint(df.columns.tolist())\nprint(df.dtypes)\nprint(df.describe().round(1))\n\nmass = df[\"body_mass_g\"]\nprint(type(mass), mass.shape)\nprint(mass.head(3))\nprint(mass.mean().round(1), mass.max(), mass.count(), len(mass))\n\nraw = pd.read_csv(\"data/penguins_raw.csv\")\nprint(raw.shape)\nprint(raw.columns.tolist())\nprint(raw.iloc[0])\n",
      "cmd": "uv run ex36.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex36.py",
      "expect": "<class 'pandas.DataFrame'> (344, 8)\n  species     island  bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g     sex  year\n0  Adelie  Torgersen            39.1           18.7              181.0       3750.0    male  2007\n1  Adelie  Torgersen            39.5           17.4              186.0       3800.0  female  2007\n2  Adelie  Torgersen            40.3           18.0              195.0       3250.0  female  2007\n3  Adelie  Torgersen             NaN            NaN                NaN          NaN     NaN  2007\n4  Adelie  Torgersen            36.7           19.3              193.0       3450.0  female  2007\n       species island  bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g     sex  year\n341  Chinstrap  Dream            49.6           18.2              193.0       3775.0    male  2009\n342  Chinstrap  Dream            50.8           19.0              210.0       4100.0    male  2009\n343  Chinstrap  Dream            50.2           18.7              198.0       3775.0  female  2009\n['species', 'island', 'bill_length_mm', 'bill_depth_mm', 'flipper_length_mm', 'body_mass_g', 'sex', 'year']\nspecies                  str\nisland                   str\nbill_length_mm       float64\nbill_depth_mm        float64\nflipper_length_mm    float64\nbody_mass_g          float64\nsex                      str\nyear                   int64\ndtype: object\n       bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g    year\ncount           342.0          342.0              342.0        342.0   344.0\nmean             43.9           17.2              200.9       4201.8  2008.0\nstd               5.5            2.0               14.1        802.0     0.8\nmin              32.1           13.1              172.0       2700.0  2007.0\n25%              39.2           15.6              190.0       3550.0  2007.0\n50%              44.4           17.3              197.0       4050.0  2008.0\n75%              48.5           18.7              213.0       4750.0  2009.0\nmax              59.6           21.5              231.0       6300.0  2009.0\n<class 'pandas.Series'> (344,)\n0    3750.0\n1    3800.0\n2    3250.0\nName: body_mass_g, dtype: float64\n4201.8 6300.0 342 344\n(344, 17)\n['studyName', 'Sample Number', 'Species', 'Region', 'Island', 'Stage', 'Individual ID', 'Clutch Completion', 'Date Egg', 'Culmen Length (mm)', 'Culmen Depth (mm)', 'Flipper Length (mm)', 'Body Mass (g)', 'Sex', 'Delta 15 N (o/oo)', 'Delta 13 C (o/oo)', 'Comments']\nstudyName                                          PAL0708\nSample Number                                            1\nSpecies                Adelie Penguin (Pygoscelis adeliae)\nRegion                                              Anvers\nIsland                                           Torgersen\nStage                                   Adult, 1 Egg Stage\nIndividual ID                                         N1A1\nClutch Completion                                      Yes\nDate Egg                                        2007-11-11\nCulmen Length (mm)                                    39.1\nCulmen Depth (mm)                                     18.7\nFlipper Length (mm)                                  181.0\nBody Mass (g)                                       3750.0\nSex                                                   MALE\nDelta 15 N (o/oo)                                      NaN\nDelta 13 C (o/oo)                                      NaN\nComments                    Not enough blood for isotopes.\nName: 0, dtype: object"
     }
    ],
    "note": "**A DataFrame is a table with named columns. One column is a Series.** `read_csv` did everything `ex16.py` did by hand: it split the lines, read the header, converted the numbers, and marked `NA` as missing (`NaN`).",
    "drills": [
     {
      "text": "Add `print(df.head(2).T)` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(df[\"species\"].unique(), df[\"year\"].min(), df[\"year\"].max())`.",
      "edit": true
     },
     {
      "text": "`mass.count()` and `len(mass)` printed two different numbers. Add `print(len(mass) - mass.count(), mass.isna().sum())` and predict both.",
      "edit": true
     },
     {
      "text": "Add `print(df.describe(include=\"all\").loc[[\"count\", \"unique\", \"top\"]])`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `\"data/penguins.csv\"` to `\"data/penguin.csv\"`.",
      "edit": true
     },
     {
      "text": "Add `print(df[\"mass\"])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(df.head)` with no parentheses. This one is not an error. Write the first three words of the output.",
      "edit": true,
      "say": true
     }
    ],
    "csq": [
     [
      "What is `NaN`?",
      "Not a number. pandas uses it for a missing value, and most calculations skip it."
     ],
     [
      "Why are there two `set_option` lines?",
      "They fix the width of the printed table, so your output wraps the same way on every screen."
     ],
     [
      "What is the `str` type in `dtypes`?",
      "Text. pandas stores each column as one type, as NumPy does."
     ]
    ],
    "file": "ex36.py"
   }
  ],
  "reflect": [
   [
    "`ex16.py` needed about twenty lines to read `penguins.csv` into rows. Which single line of `ex36.py` did that job, and what did it do with the `NA` values that `ex16.py` skipped?",
    "compare the two programs and the `describe` table, whose `count` row is not 344 in every column."
   ],
   [
    "`df.shape` printed `(344, 8)` and `raw.shape` printed `(344, 17)`. Name two columns of `raw` that `df` does not have under any name.",
    "compare the two `columns.tolist()` lines of your output."
   ],
   [
    "`type(df)` and `type(mass)` printed two different types. Which is the table and which is one column, and what shape did the column have?",
    "read the first line of your output and the line that prints `type(mass)`."
   ]
  ],
  "grading": [
   [
    "The program runs and its output matches",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    36,
    "DataFrames"
   ]
  ],
  "data": [
   "data/penguins.csv",
   "data/penguins_raw.csv"
  ]
 },
 {
  "n": 25,
  "unit": 3,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 37,
    "title": "Selecting Rows and Columns",
    "pre": "",
    "programs": [
     {
      "file": "ex37.py",
      "code": "# ex37.py\nimport pandas as pd\n\npd.set_option(\"display.width\", 120)\npd.set_option(\"display.max_columns\", 20)\n\ndf = pd.read_csv(\"data/penguins.csv\")\n\nprint(df[[\"species\", \"body_mass_g\"]].head(3))\nprint(df.iloc[0, 0], df.iloc[0][\"island\"])\nprint(df.iloc[:3, :2])\nprint(df.loc[0, \"species\"])\nprint(df.loc[:2, [\"island\", \"sex\"]])\n\nheavy = df[\"body_mass_g\"] > 6000\nprint(heavy.sum())\nprint(df[heavy])\nprint(df.loc[heavy, [\"species\", \"body_mass_g\"]])\n\ngentoo_females = df[(df[\"species\"] == \"Gentoo\") & (df[\"sex\"] == \"female\")]\nprint(len(gentoo_females), gentoo_females[\"body_mass_g\"].mean().round(1))\nprint(df[df[\"island\"].isin([\"Dream\", \"Torgersen\"])].shape)\nprint(df.query(\"body_mass_g > 6000 and flipper_length_mm > 225\")[[\"species\", \"flipper_length_mm\"]])\n\ntop = df[\"body_mass_g\"].idxmax()\nprint(top, df.loc[top, \"species\"], df.loc[top, \"body_mass_g\"])\n",
      "cmd": "uv run ex37.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex37.py",
      "expect": "  species  body_mass_g\n0  Adelie       3750.0\n1  Adelie       3800.0\n2  Adelie       3250.0\nAdelie Torgersen\n  species     island\n0  Adelie  Torgersen\n1  Adelie  Torgersen\n2  Adelie  Torgersen\nAdelie\n      island     sex\n0  Torgersen    male\n1  Torgersen  female\n2  Torgersen  female\n2\n    species  island  bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g   sex  year\n169  Gentoo  Biscoe            49.2           15.2              221.0       6300.0  male  2007\n185  Gentoo  Biscoe            59.6           17.0              230.0       6050.0  male  2007\n    species  body_mass_g\n169  Gentoo       6300.0\n185  Gentoo       6050.0\n58 4679.7\n(176, 8)\n    species  flipper_length_mm\n185  Gentoo              230.0\n169 Gentoo 6300.0"
     }
    ],
    "note": "**`iloc` selects by position and `loc` selects by label or by a mask.** A mask works as it did in Ex 30: a column of `True` and `False` in square brackets keeps the `True` rows.",
    "drills": [
     {
      "text": "Add `print(df.iloc[-1, -1], df.iloc[1:3, 5].tolist())` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(len(df.iloc[:2]), len(df.loc[:2]))`. One of them stops before 2 and one includes it.",
      "edit": true
     },
     {
      "text": "Add `print(len(df[df[\"bill_length_mm\"] > 55]), df[df[\"bill_length_mm\"] > 55][\"species\"].unique())`.",
      "edit": true
     },
     {
      "text": "Add `print(df[(df[\"species\"] == \"Adelie\") | (df[\"island\"] == \"Dream\")].shape)`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(df[\"species\", \"island\"])` at the bottom, with one pair of square brackets.",
      "edit": true
     },
     {
      "text": "Add `print(df[df[\"species\"] == \"Gentoo\" & df[\"sex\"] == \"female\"])`, with no parentheses around the two tests.",
      "edit": true
     },
     {
      "text": "Add `print(df.iloc[344])`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why two pairs of square brackets in `df[[\"species\", \"body_mass_g\"]]`?",
      "The inner pair is a list of column names. One name gives a Series, and a list of names gives a DataFrame."
     ],
     [
      "Why does `df.loc[:2]` give three rows?",
      "`loc` uses labels and includes both ends. `iloc` uses positions and stops before the end, like a list slice."
     ],
     [
      "Mask or `query`?",
      "They do the same job. `query` reads more easily for long tests, and the mask form works everywhere."
     ]
    ],
    "file": "ex37.py"
   },
   {
    "n": 38,
    "title": "New Columns and Counts",
    "pre": "",
    "programs": [
     {
      "file": "ex38.py",
      "code": "# ex38.py\nimport pandas as pd\n\npd.set_option(\"display.width\", 120)\npd.set_option(\"display.max_columns\", 20)\n\ndf = pd.read_csv(\"data/penguins.csv\")\n\ndf[\"mass_kg\"] = df[\"body_mass_g\"] / 1000\ndf[\"bill_ratio\"] = (df[\"bill_length_mm\"] / df[\"bill_depth_mm\"]).round(2)\nprint(df[[\"body_mass_g\", \"mass_kg\", \"bill_ratio\"]].head(3))\n\nprint(df[\"species\"].value_counts())\nprint(df[\"species\"].value_counts(normalize=True).round(3))\nprint(df[\"island\"].unique(), df[\"island\"].nunique())\nprint(df[\"sex\"].value_counts(dropna=False))\n\n\ndef size_label(mass):\n    if mass > 4500:\n        return \"large\"\n    if mass > 3500:\n        return \"medium\"\n    return \"small\"\n\n\ndf[\"size\"] = df[\"body_mass_g\"].apply(size_label)\nprint(df[\"size\"].value_counts())\nprint(pd.crosstab(df[\"species\"], df[\"size\"]))\n\ndf[\"code\"] = df[\"species\"].str.upper().str[:3]\nprint(df[[\"species\", \"code\"]].drop_duplicates())\nprint(df.shape)\n",
      "cmd": "uv run ex38.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex38.py",
      "expect": "   body_mass_g  mass_kg  bill_ratio\n0       3750.0     3.75        2.09\n1       3800.0     3.80        2.27\n2       3250.0     3.25        2.24\nspecies\nAdelie       152\nGentoo       124\nChinstrap     68\nName: count, dtype: int64\nspecies\nAdelie       0.442\nGentoo       0.360\nChinstrap    0.198\nName: proportion, dtype: float64\n<StringArray>\n['Torgersen', 'Biscoe', 'Dream']\nLength: 3, dtype: str 3\nsex\nmale      168\nfemale    165\nNaN        11\nName: count, dtype: int64\nsize\nmedium    149\nlarge     115\nsmall      80\nName: count, dtype: int64\nsize       large  medium  small\nspecies\nAdelie         7      85     60\nChinstrap      2      47     19\nGentoo       106      17      1\n       species code\n0       Adelie  ADE\n152     Gentoo  GEN\n276  Chinstrap  CHI\n(344, 12)"
     }
    ],
    "note": "**Assigning to a new column name adds the column.** Math on columns works row by row with no loop, and `apply` runs one of your own functions on every value.",
    "drills": [
     {
      "text": "Add `print(df[\"island\"].value_counts().index[0], df[\"island\"].value_counts().iloc[0])` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(df[df[\"body_mass_g\"].isna()][[\"body_mass_g\", \"size\"]])`. Two penguins have no mass. Predict the size label they got.",
      "edit": true
     },
     {
      "text": "Add `print((df[\"mass_kg\"] > 5).sum(), (df[\"size\"] == \"large\").mean().round(3))`.",
      "edit": true
     },
     {
      "text": "Add `print(df[\"species\"].str.len().unique(), df[\"species\"].str.contains(\"e\").sum())`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `df[\"double\"] = df[\"species\"] * df[\"island\"]` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `df[\"short\"] = [1, 2, 3]`.",
      "edit": true
     },
     {
      "text": "Change `.apply(size_label)` to `.apply(size_label())`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why did the two penguins with no mass come out `small`?",
      "`NaN > 4500` and `NaN > 3500` are both `False`, so the function fell through to its last line. Ex 39 deals with missing values before they cause this."
     ],
     [
      "`apply` or column math?",
      "Column math when it can be written that way, because it is faster. `apply` when the rule needs an `if`."
     ],
     [
      "What is `.str`?",
      "It reaches the string methods for a whole column: `.str.upper()`, `.str.len()`, `.str.contains()`."
     ]
    ],
    "file": "ex38.py"
   }
  ],
  "reflect": [
   [
    "`df[heavy]` printed whole rows and `df.loc[heavy, [\"species\", \"body_mass_g\"]]` printed two columns of the same rows. How many rows, and what species are they?",
    "read those two blocks of your `ex37.py` output."
   ],
   [
    "The `crosstab` in `ex38.py` counts penguins by species and size. Which species has more than 100 `large` penguins, and how many `large` penguins do the other two species have together?",
    "read the `crosstab` table in your output."
   ],
   [
    "In Study Drill 2 of Ex 38, two penguins with no mass were labeled `small`. Why is that label wrong, and what should the function return for them?",
    "read your drill 2 output and the three `return` lines of `size_label`."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    37,
    "Selecting Rows and Columns"
   ],
   [
    38,
    "New Columns and Counts"
   ]
  ],
  "data": [
   "data/penguins.csv"
  ]
 },
 {
  "n": 26,
  "unit": 3,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 39,
    "title": "Missing and Dirty Data",
    "pre": "",
    "programs": [
     {
      "file": "ex39.py",
      "code": "# ex39.py\nimport pandas as pd\n\npd.set_option(\"display.width\", 120)\npd.set_option(\"display.max_columns\", 20)\n\nraw = pd.read_csv(\"data/penguins_raw.csv\")\nprint(raw.shape)\nprint(raw.isna().sum())\n\n# 1. Keep eight columns and give them names that are easy to type.\nnames = {\n    \"Species\": \"species\",\n    \"Island\": \"island\",\n    \"Culmen Length (mm)\": \"bill_length_mm\",\n    \"Culmen Depth (mm)\": \"bill_depth_mm\",\n    \"Flipper Length (mm)\": \"flipper_length_mm\",\n    \"Body Mass (g)\": \"body_mass_g\",\n    \"Sex\": \"sex\",\n    \"Date Egg\": \"date_egg\",\n}\nclean = raw.rename(columns=names)[list(names.values())]\nprint(clean[[\"species\", \"island\", \"sex\", \"date_egg\"]].head(2))\n\n# 2. Fix the text columns.\nclean[\"species\"] = clean[\"species\"].str.split().str[0]\nclean[\"sex\"] = clean[\"sex\"].str.lower()\nprint(clean[\"species\"].unique(), clean[\"sex\"].unique())\n\n# 3. Fix a column that was read as text.\nprint(clean[\"date_egg\"].dtype)\nclean[\"date_egg\"] = pd.to_datetime(clean[\"date_egg\"])\nprint(clean[\"date_egg\"].dtype, clean[\"date_egg\"].dt.year.value_counts().sort_index().to_dict())\n\n# 4. Decide what to do with the blanks.\nprint(clean[clean[\"body_mass_g\"].isna()])\ndropped = clean.dropna()\nfilled = clean.fillna({\"body_mass_g\": clean[\"body_mass_g\"].median()})\nprint(len(clean), len(clean.dropna(subset=[\"body_mass_g\"])), len(dropped))\nprint(clean[\"body_mass_g\"].median(), filled[\"body_mass_g\"].isna().sum())\n\n# 5. Find and remove repeated rows.\ndoubled = pd.concat([clean, clean.head(3)])\nprint(len(doubled), doubled.duplicated().sum(), len(doubled.drop_duplicates()))\n\ndropped.to_csv(\"data/penguins_tidy.csv\", index=False)\nprint(pd.read_csv(\"data/penguins_tidy.csv\").shape)\n",
      "cmd": "uv run ex39.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex39.py",
      "expect": "(344, 17)\nstudyName                0\nSample Number            0\nSpecies                  0\nRegion                   0\nIsland                   0\nStage                    0\nIndividual ID            0\nClutch Completion        0\nDate Egg                 0\nCulmen Length (mm)       2\nCulmen Depth (mm)        2\nFlipper Length (mm)      2\nBody Mass (g)            2\nSex                     11\nDelta 15 N (o/oo)       14\nDelta 13 C (o/oo)       13\nComments               290\ndtype: int64\n                               species     island     sex    date_egg\n0  Adelie Penguin (Pygoscelis adeliae)  Torgersen    MALE  2007-11-11\n1  Adelie Penguin (Pygoscelis adeliae)  Torgersen  FEMALE  2007-11-11\n['Adelie' 'Gentoo' 'Chinstrap'] <StringArray>\n['male', 'female', nan]\nLength: 3, dtype: str\nstr\ndatetime64[us] {2007: 110, 2008: 114, 2009: 120}\n    species     island  bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g  sex   date_egg\n3    Adelie  Torgersen             NaN            NaN                NaN          NaN  NaN 2007-11-16\n271  Gentoo     Biscoe             NaN            NaN                NaN          NaN  NaN 2009-12-01\n344 342 333\n4050.0 0\n347 3 344\n(333, 8)"
     }
    ],
    "note": "**Dropping and filling are both choices, and both change the answer.** `dropna()` throws away every row with any blank. `fillna()` keeps the row and invents a value for it. Say which one you did.",
    "breakOutro": "Undo the last change and run `uv run ex39.py` once more so `data/penguins_tidy.csv` is rebuilt.",
    "drills": [
     {
      "text": "Add `print(clean[\"sex\"].isna().sum(), dropped[\"sex\"].isna().sum())` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(clean[\"body_mass_g\"].mean().round(1), filled[\"body_mass_g\"].mean().round(1), dropped[\"body_mass_g\"].mean().round(1))`. Predict whether the three means are the same.",
      "edit": true
     },
     {
      "text": "Add `print(clean[\"date_egg\"].min().date(), clean[\"date_egg\"].max().date())`.",
      "edit": true
     },
     {
      "text": "Add `print(raw[\"Comments\"].notna().sum(), raw[\"Comments\"].dropna().iloc[0])`.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "In the `names` dictionary, change `\"Culmen Length (mm)\"` to `\"Culmen Length\"`.",
      "edit": true
     },
     {
      "text": "Add `print(clean[\"species\"].dt.year)` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(pd.to_datetime(raw[\"Species\"]))`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Drop or fill?",
      "Drop when few rows are affected and you can spare them. Fill when dropping would lose too much. Never fill the column you are trying to predict."
     ],
     [
      "Why `index=False` in `to_csv`?",
      "Without it pandas writes the row numbers as an extra first column."
     ],
     [
      "Did `rename` change `raw`?",
      "No. Most pandas methods return a new table and leave the old one alone."
     ]
    ],
    "file": "ex39.py"
   },
   {
    "n": 40,
    "title": "Group By",
    "pre": "",
    "programs": [
     {
      "file": "ex40.py",
      "code": "# ex40.py\nimport pandas as pd\n\npd.set_option(\"display.width\", 120)\npd.set_option(\"display.max_columns\", 20)\n\ndf = pd.read_csv(\"data/penguins_tidy.csv\")\n\nprint(df.groupby(\"species\")[\"body_mass_g\"].mean().round(1))\nprint(df.groupby(\"species\")[\"body_mass_g\"].agg([\"count\", \"mean\", \"min\", \"max\"]).round(1))\nprint(df.groupby([\"species\", \"island\"])[\"body_mass_g\"].mean().round(1))\nprint(df.groupby([\"species\", \"sex\"])[\"body_mass_g\"].mean().round(1).unstack())\nprint(df.groupby(\"island\").size())\nprint(df.groupby(\"species\")[[\"bill_length_mm\", \"flipper_length_mm\"]].median())\n\nsummary = df.groupby(\"sex\").agg(\n    penguins=(\"species\", \"count\"),\n    mean_mass=(\"body_mass_g\", \"mean\"),\n    longest_flipper=(\"flipper_length_mm\", \"max\"),\n).round(1)\nprint(summary)\n\nprint(df.pivot_table(values=\"body_mass_g\", index=\"species\", columns=\"island\", aggfunc=\"mean\").round(0))\n",
      "cmd": "uv run ex40.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex40.py",
      "expect": "species\nAdelie       3706.2\nChinstrap    3733.1\nGentoo       5092.4\nName: body_mass_g, dtype: float64\n           count    mean     min     max\nspecies\nAdelie       146  3706.2  2850.0  4775.0\nChinstrap     68  3733.1  2700.0  4800.0\nGentoo       119  5092.4  3950.0  6300.0\nspecies    island\nAdelie     Biscoe       3709.7\n           Dream        3701.4\n           Torgersen    3708.5\nChinstrap  Dream        3733.1\nGentoo     Biscoe       5092.4\nName: body_mass_g, dtype: float64\nsex        female    male\nspecies\nAdelie     3368.8  4043.5\nChinstrap  3527.2  3939.0\nGentoo     4679.7  5484.8\nisland\nBiscoe       163\nDream        123\nTorgersen     47\ndtype: int64\n           bill_length_mm  flipper_length_mm\nspecies\nAdelie              38.85              190.0\nChinstrap           49.55              196.0\nGentoo              47.40              216.0\n        penguins  mean_mass  longest_flipper\nsex\nfemale       165     3862.3            222.0\nmale         168     4545.7            231.0\nisland     Biscoe   Dream  Torgersen\nspecies\nAdelie     3710.0  3701.0     3709.0\nChinstrap     NaN  3733.0        NaN\nGentoo     5092.0     NaN        NaN"
     }
    ],
    "note": "**`groupby` splits the rows into groups, runs a calculation on each group, and puts the results in one table.** Read `df.groupby(\"species\")[\"body_mass_g\"].mean()` as: for each species, the mean body mass.",
    "drills": [
     {
      "text": "Add `print(df.groupby(\"island\")[\"body_mass_g\"].max())` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(df.groupby(\"species\")[\"island\"].nunique())`. Predict which species lives on the most islands.",
      "edit": true
     },
     {
      "text": "Add `print(df.groupby(\"species\")[\"body_mass_g\"].mean().idxmax())`.",
      "edit": true
     },
     {
      "text": "Add `print(df.groupby([\"island\", \"species\"]).size())`. Predict how many rows the result has.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Add `print(df.groupby(\"species\").mean())` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(df.groupby(\"spec\")[\"body_mass_g\"].mean())`.",
      "edit": true
     },
     {
      "text": "Add `print(df.groupby(\"species\")[\"body_mass_g\"].agg(\"middle\"))`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Which file is this reading?",
      "`data/penguins_tidy.csv`, the file your `ex39.py` wrote. It has no blanks."
     ],
     [
      "What does `unstack` do?",
      "It turns the inner group, here `sex`, into columns, so the result is a small table."
     ],
     [
      "`groupby` or `pivot_table`?",
      "`pivot_table` is `groupby` on two columns followed by `unstack`. Use whichever reads better."
     ]
    ],
    "file": "ex40.py"
   }
  ],
  "reflect": [
   [
    "`ex39.py` printed three row counts on one line: all rows, rows with a body mass, and rows with no blank in any column. How many rows did `dropna()` remove, and which column caused most of the loss?",
    "read that line and the `isna().sum()` table at the top of your output."
   ],
   [
    "Study Drill 2 printed the mean body mass three ways. Which of the three used an invented value, and did it move the mean?",
    "read your drill 2 output."
   ],
   [
    "The `unstack` table in `ex40.py` shows mean mass by species and sex. In which species is the gap between female and male the largest, and how many grams is it?",
    "read that table and subtract."
   ]
  ],
  "grading": [
   [
    "Both programs run and both outputs match",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    39,
    "Missing and Dirty Data"
   ],
   [
    40,
    "Group By"
   ]
  ],
  "data": [
   "data/penguins_raw.csv",
   "data/penguins_tidy.csv"
  ]
 },
 {
  "n": 27,
  "unit": 3,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 41,
    "title": "Sorting and Merging",
    "pre": "`data/mpg.csv` is ready for your program to open. It lists 398 cars from the 1970s and early 1980s, with fuel economy in miles per gallon.",
    "programs": [
     {
      "file": "ex41.py",
      "code": "# ex41.py\nimport pandas as pd\n\npd.set_option(\"display.width\", 120)\npd.set_option(\"display.max_columns\", 20)\n\ncars = pd.read_csv(\"data/mpg.csv\")\nprint(cars.shape)\nprint(cars.head(3))\n\nprint(cars.sort_values(\"mpg\", ascending=False)[[\"name\", \"mpg\", \"model_year\"]].head(3))\nprint(cars.sort_values([\"cylinders\", \"mpg\"], ascending=[True, False])[[\"name\", \"cylinders\", \"mpg\"]].head(3))\nprint(cars.nlargest(3, \"horsepower\")[[\"name\", \"horsepower\"]])\nprint(cars[\"origin\"].value_counts())\n\n# A second table that shares the origin column.\nregions = pd.DataFrame({\n    \"origin\": [\"usa\", \"japan\", \"korea\"],\n    \"continent\": [\"North America\", \"Asia\", \"Asia\"],\n})\nprint(regions)\n\nleft = cars.merge(regions, on=\"origin\", how=\"left\")\nprint(left.shape, left[\"continent\"].isna().sum())\nprint(left[[\"name\", \"origin\", \"continent\"]].head(3))\n\ninner = cars.merge(regions, on=\"origin\")\nprint(inner.shape)\n\nboth = cars.merge(regions, on=\"origin\", how=\"outer\", indicator=True)\nprint(both[\"_merge\"].value_counts())\nprint(left.groupby(\"continent\", dropna=False)[\"mpg\"].mean().round(1))\n",
      "cmd": "uv run ex41.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex41.py",
      "expect": "(398, 9)\n    mpg  cylinders  displacement  horsepower  weight  acceleration  model_year origin                       name\n0  18.0          8         307.0       130.0    3504          12.0          70    usa  chevrolet chevelle malibu\n1  15.0          8         350.0       165.0    3693          11.5          70    usa          buick skylark 320\n2  18.0          8         318.0       150.0    3436          11.0          70    usa         plymouth satellite\n                     name   mpg  model_year\n322             mazda glc  46.6          80\n329   honda civic 1500 gl  44.6          80\n325  vw rabbit c (diesel)  44.3          80\n                name  cylinders   mpg\n334    mazda rx-7 gs          3  23.7\n243       mazda rx-4          3  21.5\n71   mazda rx2 coupe          3  19.0\n                        name  horsepower\n116       pontiac grand prix       230.0\n8           pontiac catalina       225.0\n13   buick estate wagon (sw)       225.0\norigin\nusa       249\njapan      79\neurope     70\nName: count, dtype: int64\n  origin      continent\n0    usa  North America\n1  japan           Asia\n2  korea           Asia\n(398, 10) 70\n                        name origin      continent\n0  chevrolet chevelle malibu    usa  North America\n1          buick skylark 320    usa  North America\n2         plymouth satellite    usa  North America\n(328, 10)\n_merge\nboth          328\nleft_only      70\nright_only      1\nName: count, dtype: int64\ncontinent\nAsia             30.5\nNorth America    20.1\nNaN              27.9\nName: mpg, dtype: float64"
     }
    ],
    "note": "**`merge` matches rows by a shared column.** `how=\"left\"` keeps every car and leaves a blank where the second table has no match. The default, `how=\"inner\"`, keeps only the rows that match in both.",
    "drillOutro": "Undo drill 3 when you finish.",
    "drills": [
     {
      "text": "Add `print(cars.sort_values(\"weight\").iloc[0][\"name\"], cars[\"weight\"].min())` at the bottom.",
      "edit": true
     },
     {
      "text": "Add `print(cars.nsmallest(2, \"mpg\")[[\"name\", \"mpg\"]])`.",
      "edit": true
     },
     {
      "text": "In `regions`, change `\"korea\"` to `\"europe\"` and the last `\"Asia\"` to `\"Europe\"`. Predict the line that prints `left.shape` and the number of blanks.",
      "edit": true
     },
     {
      "text": "Add `print(len(cars.merge(regions, on=\"origin\", how=\"right\")))`. Predict whether it is more or less than 398.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `on=\"origin\"` to `on=\"country\"` in the first merge.",
      "edit": true
     },
     {
      "text": "Change `how=\"left\"` to `how=\"center\"`.",
      "edit": true
     },
     {
      "text": "Add `print(cars.sort_values(\"price\"))` at the bottom.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Did `sort_values` change `cars`?",
      "No. It returned a sorted copy."
     ],
     [
      "How do I know rows were lost in a merge?",
      "Compare `shape` before and after, and count the blanks in a column that came from the second table."
     ],
     [
      "What is `_merge`?",
      "The column `indicator=True` adds. It says whether each row was found in the left table, the right table, or both."
     ]
    ],
    "file": "ex41.py"
   }
  ],
  "reflect": [
   [
    "`left.shape` shows the same number of rows as `cars`, and `inner.shape` shows fewer. How many cars did the inner merge lose, and what do they have in common?",
    "read the two shape lines and the `origin` counts above them."
   ],
   [
    "The `_merge` counts show one row marked `right_only`. Which row of `regions` is it, and why did it match nothing?",
    "read the `_merge` counts and the `regions` table."
   ],
   [
    "The last table groups by `continent` with `dropna=False`. What does the `NaN` row stand for, and what would the table hide without `dropna=False`?",
    "read the last table of your output."
   ]
  ],
  "grading": [
   [
    "The program runs and its output matches",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    41,
    "Sorting and Merging"
   ]
  ],
  "data": [
   "data/mpg.csv"
  ]
 },
 {
  "n": 28,
  "unit": 3,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 42,
    "title": "Plots from a DataFrame",
    "pre": "",
    "programs": [
     {
      "file": "ex42.py",
      "code": "# ex42.py\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\npd.set_option(\"display.width\", 120)\npd.set_option(\"display.max_columns\", 20)\n\ncars = pd.read_csv(\"data/mpg.csv\")\n\n# Question 1. What mileage did most cars get?\ncars[\"mpg\"].plot.hist(bins=20)\nplt.xlabel(\"Miles per gallon\")\nplt.ylabel(\"Number of cars\")\nplt.title(\"Fuel economy of 398 cars\")\nplt.savefig(\"plots/ex42_hist.png\")\nplt.close()\n\n# Question 2. Do cars from different places get different mileage?\ncars.boxplot(column=\"mpg\", by=\"origin\")\nplt.ylabel(\"Miles per gallon\")\nplt.title(\"Fuel economy by origin\")\nplt.suptitle(\"\")\nplt.savefig(\"plots/ex42_box.png\")\nplt.close()\n\n# Question 3. Do heavier cars get worse mileage?\nfor origin, group in cars.groupby(\"origin\"):\n    plt.scatter(group[\"weight\"], group[\"mpg\"], label=origin, alpha=0.6)\nplt.xlabel(\"Weight (lb)\")\nplt.ylabel(\"Miles per gallon\")\nplt.title(\"Weight and fuel economy\")\nplt.legend()\nplt.savefig(\"plots/ex42_scatter.png\")\nplt.close()\n\nprint(cars[\"mpg\"].describe().round(1))\nprint(cars.groupby(\"origin\")[\"mpg\"].median())\nprint(cars[\"weight\"].corr(cars[\"mpg\"]).round(2))\n",
      "cmd": "uv run ex42.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex42.py",
      "expect": "count    398.0\nmean      23.5\nstd        7.8\nmin        9.0\n25%       17.5\n50%       23.0\n75%       29.0\nmax       46.6\nName: mpg, dtype: float64\norigin\neurope    26.5\njapan     31.6\nusa       18.5\nName: mpg, dtype: float64\n-0.83"
     }
    ],
    "seeTail": "The three pictures show under the output.",
    "note": "**Each plot answers one question, written above it as a comment.** The three numbers printed at the end are the same three answers in number form.",
    "drillIntro": "Write your prediction, make the change, and run it. Then look at the picture and write what you saw.",
    "drillOutro": "Undo drills 1 and 2 when you finish and run it once more.",
    "drills": [
     {
      "text": "Change `column=\"mpg\"` to `column=\"weight\"` in the box plot and the `ylabel` under it to `\"Weight (lb)\"`. Predict which origin has the heaviest cars.",
      "edit": true,
      "say": true
     },
     {
      "text": "Change `group[\"weight\"]` to `group[\"horsepower\"]` in the scatter plot and the `xlabel` to `\"Horsepower\"`. Predict whether the cloud of points still slopes down.",
      "edit": true,
      "say": true
     },
     {
      "text": "Add `print(cars[\"horsepower\"].corr(cars[\"mpg\"]).round(2), cars[\"model_year\"].corr(cars[\"mpg\"]).round(2))` at the bottom. Predict the sign of each.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `by=\"origin\"` to `by=\"country\"`.",
      "edit": true
     },
     {
      "text": "Change `cars[\"mpg\"].plot.hist(bins=20)` to `cars[\"name\"].plot.hist(bins=20)`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "What does a box plot show?",
      "The box runs from the 25th to the 75th percentile, the line inside it is the median, and the dots are unusual values."
     ],
     [
      "What does a correlation of -0.83 mean?",
      "The two columns move in opposite directions, and closely. 1 and -1 are perfect straight lines, and 0 is no straight-line pattern."
     ],
     [
      "Why `plt.suptitle(\"\")`?",
      "`boxplot` adds a second title of its own. This line clears it."
     ]
    ],
    "write": {
     "title": "Answer the three questions",
     "intro": "One sentence each, with a number from your output.",
     "items": [
      "What mileage did most cars get?",
      "Do cars from different places get different mileage?",
      "Do heavier cars get worse mileage?"
     ]
    },
    "file": "ex42.py"
   },
   {
    "n": 43,
    "title": "Explore a Dataset",
    "pre": "A first look at any dataset goes in the same five steps: shape, types, blanks, distributions, relationships. This program does all five. The two lines in capitals are the only ones that name the dataset.",
    "programs": [
     {
      "file": "ex43.py",
      "code": "# ex43.py\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\npd.set_option(\"display.width\", 120)\npd.set_option(\"display.max_columns\", 20)\n\nPATH = \"data/mpg.csv\"\nTARGET = \"mpg\"\n\ndf = pd.read_csv(PATH)\nnumbers = df.select_dtypes(\"number\")\ntext = df.select_dtypes(exclude=\"number\")\n\nprint(\"1. Shape\")\nprint(df.shape)\n\nprint(\"2. Types\")\nprint(df.dtypes)\n\nprint(\"3. Blanks\")\nprint(df.isna().sum()[df.isna().sum() > 0])\nprint(\"Rows with any blank:\", df.isna().any(axis=1).sum())\n\nprint(\"4. Distributions\")\nprint(numbers.describe().round(1))\nfor column in text.columns:\n    print(column, \"has\", df[column].nunique(), \"different values. Most common:\", df[column].mode()[0])\n\nprint(\"5. Relationships with\", TARGET)\nif TARGET in numbers.columns:\n    related = numbers.corr()[TARGET].drop(TARGET).round(2).sort_values()\n    print(related)\n    strongest = related.abs().idxmax()\n    print(\"Strongest:\", strongest)\n    df[TARGET].plot.hist(bins=20)\n    plt.xlabel(TARGET)\n    plt.title(f\"Distribution of {TARGET}\")\n    plt.savefig(\"plots/ex43_target.png\")\n    plt.close()\n    plt.scatter(df[strongest], df[TARGET], alpha=0.6)\n    plt.xlabel(strongest)\n    plt.ylabel(TARGET)\n    plt.title(f\"{strongest} and {TARGET}\")\n    plt.savefig(\"plots/ex43_relationship.png\")\n    plt.close()\nelse:\n    print(df[TARGET].value_counts())\n    print(df.groupby(TARGET)[numbers.columns.tolist()].mean().round(1))\n    df[TARGET].value_counts().plot.bar()\n    plt.ylabel(\"Rows\")\n    plt.title(f\"Rows in each {TARGET}\")\n    plt.savefig(\"plots/ex43_target.png\")\n    plt.close()\n    first = numbers.columns[0]\n    df.boxplot(column=first, by=TARGET)\n    plt.title(f\"{first} by {TARGET}\")\n    plt.suptitle(\"\")\n    plt.savefig(\"plots/ex43_relationship.png\")\n    plt.close()\n",
      "cmd": "uv run ex43.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex43.py",
      "expect": "1. Shape\n(398, 9)\n2. Types\nmpg             float64\ncylinders         int64\ndisplacement    float64\nhorsepower      float64\nweight            int64\nacceleration    float64\nmodel_year        int64\norigin              str\nname                str\ndtype: object\n3. Blanks\nhorsepower    6\ndtype: int64\nRows with any blank: 6\n4. Distributions\n         mpg  cylinders  displacement  horsepower  weight  acceleration  model_year\ncount  398.0      398.0         398.0       392.0   398.0         398.0       398.0\nmean    23.5        5.5         193.4       104.5  2970.4          15.6        76.0\nstd      7.8        1.7         104.3        38.5   846.8           2.8         3.7\nmin      9.0        3.0          68.0        46.0  1613.0           8.0        70.0\n25%     17.5        4.0         104.2        75.0  2223.8          13.8        73.0\n50%     23.0        4.0         148.5        93.5  2803.5          15.5        76.0\n75%     29.0        8.0         262.0       126.0  3608.0          17.2        79.0\nmax     46.6        8.0         455.0       230.0  5140.0          24.8        82.0\norigin has 3 different values. Most common: usa\nname has 305 different values. Most common: ford pinto\n5. Relationships with mpg\nweight         -0.83\ndisplacement   -0.80\ncylinders      -0.78\nhorsepower     -0.78\nacceleration    0.42\nmodel_year      0.58\nName: mpg, dtype: float64\nStrongest: weight"
     }
    ],
    "seeTail": "Two pictures are saved, `plots/ex43_target.png` and `plots/ex43_relationship.png`. They show under the output.",
    "note": "**`TARGET` is the column a model will predict.** The `if` handles a number target, such as `mpg`. The `else` handles a category target, such as `origin`.",
    "drillOutro": "Put `PATH` and `TARGET` back to `\"data/mpg.csv\"` and `\"mpg\"` when you finish and run it once more.",
    "drills": [
     {
      "text": "Change `TARGET` to `\"origin\"`. Predict which branch of the `if` runs, and which origin has the highest mean `mpg`.",
      "edit": true
     },
     {
      "text": "Change `PATH` to `\"data/penguins.csv\"` and `TARGET` to `\"body_mass_g\"`. Predict the column named on the `Strongest:` line.",
      "edit": true
     }
    ],
    "breaks": [
     {
      "text": "Change `TARGET` to `\"price\"`.",
      "edit": true
     }
    ],
    "csq": [
     [
      "Why look before modeling?",
      "A model fits whatever it is given. Blanks, a column read as the wrong type, or a target with one value will all produce a model, and it will be wrong."
     ],
     [
      "What does `select_dtypes(\"number\")` do?",
      "It keeps only the number columns, which are the ones `describe` and `corr` can work with."
     ],
     [
      "Is the strongest correlation the cause?",
      "No. It says the two columns move together in this data. It does not say why."
     ]
    ],
    "write": {
     "title": "Write it up",
     "intro": "One or two sentences each, with numbers from your output.",
     "items": [
      "Shape. How many rows and columns, and what is one row?",
      "Types. Which columns are numbers and which are text?",
      "Blanks. Which columns have blanks, and how many rows would `dropna()` remove?",
      "Distributions. What are the lowest, middle, and highest values of the target?",
      "Relationships. Which column is most strongly related to the target, and in which direction?"
     ]
    },
    "file": "ex43.py"
   }
  ],
  "reflect": [
   [
    "The scatter plot and the correlation both describe weight and mileage. What does the picture show that the single number does not?",
    "open `plots/ex42_scatter.png` beside the last line of your `ex42.py` output."
   ],
   [
    "In step 3 of `ex43.py`, one column has blanks. Which column, how many, and what share of the 398 rows is that?",
    "read the `3. Blanks` section of your output."
   ],
   [
    "Step 5 names the column most strongly related to `mpg`. Is the relationship positive or negative, and does the scatter plot in `plots/ex43_relationship.png` agree?",
    "read the `Strongest:` line and the number beside that column, then open the picture."
   ]
  ],
  "grading": [
   [
    "`ex42.py` saves three plots and the three answers are written",
    3
   ],
   [
    "`ex43.py` runs and the five-part write-up is filled in",
    3
   ],
   [
    "Study Drills and Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    42,
    "Plots from a DataFrame"
   ],
   [
    43,
    "Explore a Dataset"
   ]
  ],
  "data": [
   "data/mpg.csv",
   "data/penguins.csv"
  ]
 },
 {
  "n": "B2",
  "where": "vscode",
  "points": 10,
  "laptop": "Type every command. Do not paste, except for the install line in Step 2 and the address in Step 4. Every output and answer goes under its heading in `evidence/B2.md`, which arrives in Step 4. Keep the terminal open so that you can scroll back.\n\n**Before class:** VS Code is installed, Git is installed, and you can sign in to GitHub.\n\n- Windows: install Git for Windows. It brings Git Bash with it.\n- Mac: open the Terminal app and run `git --version`. If a window offers the developer tools, accept.\n\n## Step 1. Open a terminal\n\nOpen VS Code.\n\n**Windows, once:** press Control-Shift-p. Type `default profile` and choose **Terminal: Select Default Profile**. Choose **Git Bash**.\n\nChoose **Terminal > New Terminal**.\n\n*You should see* a prompt that ends in `%` on a Mac. On Windows, the line above the `$` has `UCRT64` or `MINGW64` in it.\n\n*If it broke:* `PS C:\\` at the start of the line means PowerShell is still open. Choose the default profile again, then open a new terminal.\n\n```\ngit --version\n```\n\n*You should see* one line that starts with `git version`.\n\n## Step 2. Install uv\n\nMac:\n\n```\ncurl -LsSf https://astral.sh/uv/install.sh | sh\n```\n\nWindows, in Git Bash:\n\n```\npowershell -ExecutionPolicy ByPass -c \"irm https://astral.sh/uv/install.ps1 | iex\"\n```\n\nClose VS Code. Open it again, and open a new terminal.\n\n```\nuv --version\n```\n\n*You should see* one line that starts with `uv`.\n\n*If it broke:* `command not found` means the terminal was open before the install. Close every VS Code window and try again.\n\n## Step 3. Install Python\n\n```\nuv python install 3.14\n```\n\n```\nuv run python --version\n```\n\n*You should see* a line like `Python 3.14.11`. The last number may differ. This is the same version the site uses.\n\n## Step 4. Make your repository\n\n1. Open the [template repository](https://github.com/ChadwickSchool/python-for-ai-template).\n2. Click **Use this template**, then **Create a new repository**.\n3. Name it `python-for-ai`. Choose **Private**. Click **Create repository**.\n4. Click **Code** and copy the HTTPS address.\n\n```\ngit clone PASTE-THE-ADDRESS-HERE\n```\n\nThe first time, a window asks you to sign in to GitHub.\n\nIn VS Code, choose **File > Open Folder** and open `python-for-ai`. Open a new terminal.\n\n```\ngit status\n```\n\n*You should see* `On branch main` and `nothing to commit, working tree clean`.\n\nOpen `.vscode/settings.json` and confirm this line is there. Copilot and chat assistants are off for this course.\n\n```\n\"chat.disableAIFeatures\": true\n```\n\n## Step 5. Find out where you are\n\n```\npwd\n```\n\n```\nls\n```\n\n*You should see* a path that ends in `python-for-ai`, and then the names in that folder. `README.md`, `data`, and `evidence` are three of them.\n\nOpen the same folder in Finder or File Explorer.\n\nMac:\n\n```\nopen .\n```\n\nWindows:\n\n```\nexplorer .\n```\n\n*You should see* the same names. The `.` means the folder you are in.\n\n```\nls -a\n```\n\n*You should see* more names. The new ones start with a dot.\n\n## Step 6. Leave and come back\n\n```\ncd ..\n```\n\n```\npwd\n```\n\nType `cd py` and press Tab. The terminal finishes the name. Press Enter.\n\n```\npwd\n```\n\n*If it broke:* if Tab does nothing, another name also starts with `py`. Type one more letter and press Tab again.\n\n## Step 7. Bring your programs home\n\n1. Press **Download my files** at the top of this page.\n2. Open the .zip file. On Windows, right-click it and choose **Extract All**.\n3. Move every `.py` file into the top folder of `python-for-ai`, beside `README.md`.\n\n```\nls\n```\n\n*You should see* `ex00.py`, `ex01.py`, and the rest of your programs.\n\n```\nuv run ex01.py\n```\n\n*You should see* the same seven lines it printed on the site.\n\n**On the site, your work saves by itself. Here, press Control-s (Mac: Command-s) before you run.**\n\n## Step 8. Break it on purpose\n\nWrite your prediction in the table before you run each one. Then run it and paste the first line it prints.\n\nRun these two from the folder above. Get there with `cd ..`.\n\n1. `uv run ex01.py`\n2. `uv run python-for-ai/ex01.py`\n\nGo back with `cd python-for-ai`. Then run these three.\n\n3. `uv run ex1.py`\n4. `cat evidence`\n5. `git status --short`\n\n**`Failed to spawn` with a file name after it means the file is not where you are looking.** Run `pwd`, then `ls`.\n\n## Step 9. Make, copy, and delete\n\n```\nmkdir practice\n```\n\n```\ncp ex01.py practice/copy.py\n```\n\n```\nuv run practice/copy.py\n```\n\n```\nrm practice\n```\n\n*You should see* an error. `rm` alone does not delete a folder.\n\n```\nrm -r practice\n```\n\n```\nls\n```\n\n**`rm` does not use the Trash or the Recycle Bin.** Read the line before you press Enter.\n\nNow delete a file that Git has a copy of.\n\n```\nrm README.md\n```\n\n```\ngit restore README.md\n```\n\n```\nls\n```\n\n*You should see* `README.md` in the list again.\n\n## Step 10. Stop a program\n\nMake `forever.py`.\n\n```\n# forever.py\nimport time\n\nn = 0\nwhile True:\n    n = n + 1\n    print(n)\n    time.sleep(1)\n```\n\n```\nuv run forever.py\n```\n\nIt does not stop. Press Control-c. On a Mac it is also Control, not Command.\n\n*You should see* a traceback that ends with `KeyboardInterrupt`.\n\n```\nrm forever.py\n```\n\n## Common Student Questions\n\n**Do I commit today?** No. That is B3. Save the evidence file and leave everything where it is.\n\n**Can I use the separate Git Bash window?** Use the terminal in VS Code. It opens in the right folder.\n\n**Where did `git clone` put the folder?** In the folder the terminal was in. For most people that is the home folder, which is `~`.\n\n## Reflection Questions\n\nAnswer in `evidence/B2.md`.\n\n**1.** Run `cd ~`, then `pwd`. What is the full path that `~` stands for on your laptop? What command takes you from there to your project?\n*How to get it:* run both commands, then get back to `python-for-ai` and run `pwd` again.\n\n**2.** `git restore` brought back `README.md`. It could not bring back `ex01.py` today. Why not?\n*How to get it:* run `git status --short` and read the mark beside `ex01.py`.\n\n**3.** Which names did `ls -a` show that `ls` did not? Pick one and say what is in it.\n*How to get it:* compare the two outputs from Step 5, then open the one you picked in VS Code.",
  "titles": [
   [
    null,
    "The Same Commands on Your Laptop"
   ]
  ],
  "grading": [
   [
    "Versions of Git, uv, and Python pasted, and `git status`",
    2
   ],
   [
    "`ex01.py` runs on your laptop",
    2
   ],
   [
    "The five predictions and what printed",
    2
   ],
   [
    "Steps 9 and 10 pasted",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": [],
  "zip": true
 },
 {
  "n": 30,
  "where": "site",
  "points": 10,
  "exercises": [
   {
    "n": 46,
    "title": "A Model Is a Guess",
    "pre": "A model takes what you know and guesses what you don't. Here it takes a penguin's flipper length and guesses its body mass. The model is a line, and a line has two numbers: a slope and an intercept. Today you pick both by hand.",
    "programs": [
     {
      "file": "ex46.py",
      "code": "# ex46.py\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna(subset=[\"body_mass_g\"])\nx = df[\"flipper_length_mm\"]\ny = df[\"body_mass_g\"]\nprint(len(df), \"penguins, average mass\", round(y.mean()))\n\n\ndef predict(flipper, slope, intercept):\n    return slope * flipper + intercept\n\n\ndef mse(slope, intercept):\n    errors = y - predict(x, slope, intercept)\n    return (errors ** 2).mean()\n\n\n# One penguin, one guess.\nguess = predict(x.iloc[0], 40, -4000)\nprint(\"flipper\", x.iloc[0], \"guess\", guess, \"real\", y.iloc[0], \"error\", y.iloc[0] - guess)\n\n# Four lines, scored on every penguin.\nguesses = [\n    (0, 4200),\n    (40, -4000),\n    (45, -5000),\n    (60, -8000),\n]\nresults = []\nprint(\"slope  intercept      score  typical miss\")\nfor slope, intercept in guesses:\n    score = mse(slope, intercept)\n    results.append((score, slope, intercept))\n    print(f\"{slope:5} {intercept:10} {score:10,.0f} {score ** 0.5:13,.0f}\")\n\nscore, slope, intercept = min(results)\nprint(\"best:\", slope, intercept)\n\nplt.scatter(x, y, s=12)\nplt.plot([170, 235], [predict(170, slope, intercept), predict(235, slope, intercept)], color=\"red\")\nplt.xlabel(\"flipper length (mm)\")\nplt.ylabel(\"body mass (g)\")\nplt.title(\"My best line so far\")\nplt.savefig(\"plots/ex46_line.png\")\n",
      "cmd": "uv run ex46.py"
     }
    ],
    "runs": [
     {
      "cmd": "uv run ex46.py",
      "expect": "342 penguins, average mass 4202\nflipper 181.0 guess 3240.0 real 3750.0 error 510.0\nslope  intercept      score  typical miss\n    0       4200    641,254           801\n   40      -4000    200,314           448\n   45      -5000    184,657           430\n   60      -8000    197,083           444\nbest: 45 -5000"
     }
    ],
    "seeTail": "One picture is saved: `plots/ex46_line.png`. The red line is the best of your guesses.",
    "note": "**The score is the mean squared error: square every miss, then take the average. Lower is better.** The score is in squared grams, which nobody can picture. Its square root is back in grams, so the last column is about how far off a guess usually is.",
    "drillIntro": "Write your prediction, make the change, and run it. In Drills 1, 3, and 5, new guesses go in the list, under `(60, -8000),`.",
    "drills": [
     {
      "text": "Add the guess `(45, -4900)`. It is the same slope, 100 grams higher. Predict whether it beats `(45, -5000)`.",
      "edit": true
     },
     {
      "text": "Add `print((y - predict(x, 0, 4200)).mean())` at the bottom. It is the average miss of the first line, with no squares. Predict whether it is near 0 or near 800.",
      "edit": true
     },
     {
      "text": "Take out the guess from Drill 1. Add `(46, -5000)` and `(45, -4999)`. Each one adds 1 to one number of `(45, -5000)`. Predict which one changes the score more.",
      "edit": true
     },
     {
      "text": "Add `print(predict(0, 45, -5000))` at the bottom. Predict the mass of a penguin with a flipper of 0 mm.",
      "edit": true
     },
     {
      "text": "Get the score under 156,000. Change the guesses and run it as many times as you need. Write your slope, your intercept, and your score. If you get there early, go for 155,000.",
      "edit": true,
      "say": true
     }
    ],
    "breaks": [
     {
      "text": "Change `x = df[\"flipper_length_mm\"]` to `x = df[\"flipper\"]`.",
      "edit": true
     },
     {
      "text": "Take the comma out of `(40, -4000)`, so that it says `(40 -4000)`.",
      "edit": true
     },
     {
      "text": "Change `min(results)` to `max(results)`. This one is not an error. Look at the picture and write what is wrong with the line.",
      "edit": true,
      "say": true
     }
    ],
    "csq": [
     [
      "How do I make a better guess?",
      "Look at the picture. Pick two points the line should go through. The slope is the change in mass divided by the change in flipper length. Then the intercept is the mass at one point, minus the slope times its flipper length."
     ],
     [
      "Why is the intercept negative?",
      "It is what the line says at a flipper of 0 mm, which is far to the left of every penguin. It sets the height of the line. It does not describe a real penguin."
     ],
     [
      "Is there one best line?",
      "Yes. Ex 47 finds it with a loop."
     ]
    ],
    "file": "ex46.py"
   }
  ],
  "reflect": [
   [
    "Use the slope from your best line. The line says that two penguins whose flippers are 10 mm apart differ by how many grams?",
    "read your best slope from Drill 5, and multiply."
   ],
   [
    "The first line, `(0, 4200)`, guesses 4,200 grams for every penguin and never looks at the flipper. What is its typical miss, what is yours, and what did the flipper length buy you?",
    "read the last column of the table."
   ],
   [
    "A line misses one penguin by 100 grams and another by 1,000 grams. How many times more does the second miss add to the score? What does that make the best line try hardest to avoid?",
    "square both numbers and divide."
   ]
  ],
  "grading": [
   [
    "`ex46.py` runs and its output matches",
    3
   ],
   [
    "Study Drills, each with a prediction written before the run",
    3
   ],
   [
    "Break It",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "titles": [
   [
    46,
    "A Model Is a Guess"
   ]
  ],
  "data": [
   "data/penguins.csv"
  ]
 },
 {
  "n": "B3",
  "where": "vscode",
  "points": 10,
  "laptop": "Type every command and every program. Do not paste. Every output and answer goes under its heading in `evidence/B3.md`.\n\n**With 35 minutes left in the period, stop and start the cold start, finished or not. Part 2 has to be merged first.**\n\nOpen the `python-for-ai` folder in VS Code. Open a new terminal. Run `pwd` and check that it ends in `python-for-ai`.\n\n## Part 1. Ex 25 · Packages with uv\n\n### Step A. Make the folder a project\n\n```\nuv init --bare\n```\n\n*You should see*\n\n```\nInitialized project `python-for-ai`\n```\n\nOpen the new file, `pyproject.toml`. The line `dependencies = []` means nothing is installed yet.\n\n### Step B. Type this\n\nMake `ex25.py`.\n\n```\n# ex25.py\nimport numpy as np\nimport requests\n\nprint(\"numpy\", np.__version__)\nprint(\"requests\", requests.__version__)\n\ntemps = np.array([68, 71, 75, 79, 74, 66])\nprint(temps.mean())\n```\n\n```\nuv run ex25.py\n```\n\n*You should see* an error that ends with `ModuleNotFoundError: No module named 'numpy'`. The site had NumPy ready for you. Your laptop does not. Paste that line.\n\n### Step C. Add the packages\n\n```\nuv add requests numpy\n```\n\n*You should see* lines that start with ` + `, one for each package. There are more than two, because `requests` needs other packages to work. Paste the ` + ` lines.\n\n```\nuv run ex25.py\n```\n\n### You should see\n\nYour two version numbers may differ.\n\n```\nnumpy 2.5.5\nrequests 2.34.2\n72.16666666666667\n```\n\n### Step D. Add pytest\n\n```\nuv add --dev pytest\n```\n\n```\nuv run pytest test_stats.py\n```\n\n*You should see* a last line that says `6 passed`. This is `test_stats.py` from Ex 24.\n\n### Step E. Delete `.venv`\n\n`.venv` is the folder that holds the installed packages. Predict what happens when you run `ex25.py` without it.\n\n```\nrm -r .venv\n```\n\n```\nuv run ex25.py\n```\n\n*You should see* uv build `.venv` again, and then the same three lines. uv reads `uv.lock` to know what to install.\n\n**This works for `.venv` because uv made it. It does not work for your own files.**\n\n## Part 2. Git\n\n### Step F. Tell Git who you are\n\nUse your own email and name.\n\n```\ngit config --global user.email \"you@example.com\"\n```\n\n```\ngit config --global user.name \"Your Name\"\n```\n\n*You should see* nothing. That is correct.\n\n### Step G. Branch and commit\n\n```\ngit switch -c b3\n```\n\n*You should see* `Switched to a new branch 'b3'`.\n\nTry to commit before you add anything:\n\n```\ngit commit -m \"B3: my programs and the uv project\"\n```\n\n*You should see* a last line that starts with `no changes added to commit`. Paste it. Now add the files and commit again:\n\n```\ngit add *.py pyproject.toml uv.lock evidence/B2.md evidence/B3.md\n```\n\n```\ngit commit -m \"B3: my programs and the uv project\"\n```\n\n*You should see* a line that starts with `[b3` and a line that counts the files changed.\n\n*Windows:* `LF will be replaced by CRLF` is a warning, not an error. Go on.\n\n### Step H. Push\n\n```\ngit push\n```\n\n*You should see* `fatal: The current branch b3 has no upstream branch.` Paste it. GitHub has no branch named `b3` yet. Make one:\n\n```\ngit push -u origin b3\n```\n\n### Step I. Pull request and merge\n\n1. Open the link GitHub prints and click **Create pull request**.\n2. Click **Merge pull request**, then **Confirm merge**.\n\nBack in the terminal:\n\n```\ngit switch main\n```\n\n```\nls\n```\n\nYour programs are gone from the list. Do not make them again.\n\n```\ngit pull\n```\n\n```\nls\n```\n\n*You should see* your programs again.\n\n**This is the loop for every assignment from here on: branch, work, add, commit, push, pull request, merge, pull.**\n\n## Part 3. The cold start\n\n**20 minutes. Closed notes. Graded on its own, out of 10.**\n\nClose this page, `evidence/B3.md`, and VS Code. The task goes on the screen.\n\n## Finish\n\nReopen this page. Answer the Reflection Questions in `evidence/B3.md`. You are still on your cold start branch, and it is already on GitHub, so the last command is short.\n\n```\ngit add evidence/B3.md\n```\n\n```\ngit commit -m \"B3: answers\"\n```\n\n```\ngit push\n```\n\nThe pull request from the cold start picks up the new commit. Do not merge it. A29 starts there.\n\n### Common Student Questions\n\n**Do I commit `.venv`?** No. `.gitignore` already lists it. Commit `pyproject.toml` and `uv.lock`, and anyone can build the same `.venv`.\n\n**Do I run `uv init` again for the next assignment?** No. Once per project.\n\n**Do I run `uv add numpy` again for the next program?** No. Once per project.\n\n## Reflection Questions\n\nAnswer in `evidence/B3.md`.\n\n**1.** You asked for two packages in Step C and uv installed more than two. Which file lists only the ones you asked for, and which file lists all of them?\n*How to get it:* open `pyproject.toml` and `uv.lock` and search each for `idna`.\n\n**2.** In Step I, your programs were missing after `git switch main` and back after `git pull`. Where were they in between?\n*How to get it:* read your two `ls` outputs, then look at the branch menu on GitHub.\n\n**3.** Run `git status --short`. `.venv` holds thousands of files and is not in the list. Which file keeps it out?\n*How to get it:* run the command, then open `.gitignore`.",
  "titles": [
   [
    25,
    "Packages with uv"
   ],
   [
    null,
    "The Cold Start"
   ]
  ],
  "grading": [
   [
    "Steps B, C, and E pasted",
    3
   ],
   [
    "Both errors in Part 2 pasted",
    1
   ],
   [
    "The `b3` pull request is merged, with `pyproject.toml` and `uv.lock` in it",
    3
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 29,
  "where": "vscode",
  "points": 10,
  "laptop": "From here on, the course is about your own data. The work is on your laptop, in VS Code. Every output and answer goes under its heading in `evidence/A29.md`, in your repository.\n\n## Step 1. Merge and branch\n\nOpen your cold start pull request from B3 on GitHub and click **Merge pull request**, then **Confirm merge**. If it is already merged, go on.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a29\n```\n\n*You should see* `Switched to a new branch 'a29'`.\n\n## Step 2. Add the packages\n\nYour programs from the site are already here, from B2. Add the packages the site had ready for you, and make a folder for the pictures:\n\n```\nuv add matplotlib pandas\n```\n\n```\nmkdir plots\n```\n\n```\nuv run ex43.py\n```\n\n*You should see* the same five sections as on the site.\n\n## Ex 44 · Choose Your Dataset\n\nNothing to type in this exercise. `check_dataset.py` and `Choosing a Dataset.md` are in your repository.\n\n## Step A. Read\n\nRead `Choosing a Dataset.md`.\n\n## Step B. Run the checker on a file that passes\n\n```\nuv run check_dataset.py data/mpg.csv mpg\n```\n\n*You should see*\n\n```\nPASS  read data/mpg.csv: 398 rows, 9 columns\nPASS  file size 0.0 MB (limit 50)\nPASS  398 rows (need at least 200)\nPASS  target column 'mpg' found\nPASS  0.0% of 'mpg' is blank (limit 5%)\nPASS  6 number columns besides the target (need at least 3): ['cylinders', 'displacement', 'horsepower', 'weight', 'acceleration', 'model_year']\nPASS  'mpg' is a number with 129 different values: a regression problem\nYour dataset passes. Problem type: regression.\n```\n\n## Step C. Run it on a target that fails\n\n```\nuv run check_dataset.py data/mpg.csv name\n```\n\n*You should see*\n\n```\nPASS  read data/mpg.csv: 398 rows, 9 columns\nPASS  file size 0.0 MB (limit 50)\nPASS  398 rows (need at least 200)\nPASS  target column 'name' found\nPASS  0.0% of 'name' is blank (limit 5%)\nPASS  7 number columns besides the target (need at least 3): ['mpg', 'cylinders', 'displacement', 'horsepower', 'weight', 'acceleration', 'model_year']\nFAIL  'name' has 305 classes (need 2 to 10): a classification problem\nFAIL  smallest class has 1 rows (need at least 20)\n2 check(s) failed.\n```\n\n## Step D. Find your file\n\nPick a dataset. Put the CSV file in `data/`. Give it a short lowercase name with no spaces, such as `data/nba_games.csv`.\n\n## Step E. Check it\n\n```\nuv run check_dataset.py data/YOUR-FILE.csv YOUR-TARGET\n```\n\nPaste the output under `## Ex 44 checker output`.\n\n*If it broke:* read each `FAIL` line and the table at the bottom of `Choosing a Dataset.md`. Change the target or change the file, and run the checker again. **The last line must say `Your dataset passes.` before you go on to Ex 45.**\n\n## Step F. Describe it\n\nFill in the five lines under `## Ex 44 my dataset` in the evidence file.\n\n## Common Student Questions\n\n**Can I change datasets later?** Until the end of this assignment. After that every exercise builds on it.\n\n**My file has 2 million rows.** Take a sample. Ex 45 shows `df.sample(5000, random_state=0)`.\n\n**What is a good target?** Something you would want to know before it happens, and that the other columns could plausibly hint at.\n\n## Ex 45 · Explore Your Dataset\n\n## Step A. Copy the program\n\n```\ncp ex43.py ex45.py\n```\n\n## Step B. Change six lines\n\nOpen `ex45.py` and make these changes. Type them.\n\n1. Line 1: `# ex43.py` becomes `# ex45.py`.\n2. `PATH` becomes the path of your file.\n3. `TARGET` becomes the name of your target column.\n4. All four `savefig` lines: `ex43_` becomes `ex45_`.\n\n## Step C. Run it\n\n```\nuv run ex45.py\n```\n\n*You should see* the same five numbered sections as Ex 43, about your data, and two new pictures in `plots/`. Paste the output under `## Ex 45 output`.\n\n*If it broke:*\n\n- A last line that starts with `UnicodeDecodeError` means the file is not saved as UTF-8. Change the `read_csv` line to `pd.read_csv(PATH, encoding=\"latin-1\")`.\n- A last line that starts with `KeyError` means `TARGET` does not match a column name. Column names are case sensitive. Copy the name from section 2 of the output.\n- If the file has more than 100,000 rows, add this line under `df = pd.read_csv(PATH)`:\n\n```\ndf = df.sample(5000, random_state=0)\n```\n\n## Step D. Write it up\n\nAnswer the five questions under `## Ex 45 write-up` in the evidence file, one or two sentences each, with numbers from your output.\n\n## Common Student Questions\n\n**My target is a category. Is the output different?** Yes. Section 5 prints the number of rows in each class and the mean of every number column for each class, and the pictures are a bar chart and a box plot.\n\n**A number column printed under text columns in section 4.** It was read as text, usually because of a symbol such as `$` or `,` in the values. Ex 39 has the fix: `.str.replace` and then `pd.to_numeric`.\n\n**Many columns have blanks.** Write down how many rows `dropna()` would remove. You will choose between dropping and filling in Unit 4.\n\n## Step 3. Commit, push, and open a pull request\n\n```\ngit add *.py pyproject.toml uv.lock data/YOUR-FILE.csv plots/ evidence/A29.md\n```\n\n```\ngit commit -m \"A29: my dataset\"\n```\n\n```\ngit push -u origin a29\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A29.md`.\n\n**1.** Which check did your first choice of file or target fail, if any, and what did you change? If it passed the first time, which check came closest to failing?\n*How to get it:* read your checker output, and any earlier run in your terminal history.\n\n**2.** Write one question a model could answer with your dataset, in this form: given (two or three columns), predict (your target). Which of the columns you named did section 5 of your output show to be related to the target?\n*How to get it:* read section 5 of your `ex45.py` output.\n\n**3.** Section 3 of your output lists the columns with blanks. If you dropped every row with a blank, how many rows would be left, and is that still at least 200?\n*How to get it:* subtract the `Rows with any blank` number from the row count in section 1.",
  "titles": [
   [
    44,
    "Choose Your Dataset"
   ],
   [
    45,
    "Explore Your Dataset"
   ]
  ],
  "grading": [
   [
    "Checker output pasted, ending in `Your dataset passes.`",
    2
   ],
   [
    "The five lines about your dataset",
    2
   ],
   [
    "`ex45.py` runs on your dataset and its output is pasted",
    2
   ],
   [
    "Five-part write-up with numbers from your output",
    2
   ],
   [
    "Reflection Questions",
    2
   ]
  ],
  "data": []
 },
 {
  "n": 38,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A38.md`, in your repository.\n\n**If `evidence/A38.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A29 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a38\n```\n\n*You should see* `Switched to a new branch 'a38'`.\n\n## Ex 59 · Categories as Numbers\n\nA model does arithmetic, so it needs numbers. `species` and `island` are words. This exercise turns words into numbers in two ways and scores both the way you scored your lines in Ex 46.\n\nAdd scikit-learn to the project:\n\n```\nuv add scikit-learn\n```\n\n## Type this\n\nMake `ex59.py`.\n\n```\n# ex59.py\nimport pandas as pd\nfrom sklearn.preprocessing import OneHotEncoder\n\npd.set_option(\"display.width\", 120)\npd.set_option(\"display.max_columns\", 20)\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna(subset=[\"body_mass_g\"])\ny = df[\"body_mass_g\"]\nprint(y.groupby(df[\"species\"]).mean().round())\n\ndef mse(guess):\n    return ((y - guess) ** 2).mean()\n\n# Way 1. One column, with a number for each species.\ncodes = {\"Adelie\": 1, \"Chinstrap\": 2, \"Gentoo\": 3}\ncode = df[\"species\"].map(codes)\nline = 674 * code + 2908  # the best line for these codes\nprint(\"guesses:\", sorted(line.unique().tolist()))\nprint(f\"codes score {mse(line):,.0f}\")\n\n# Way 2. One column for each species, with a 1 in the column that fits.\nencoder = OneHotEncoder(sparse_output=False).set_output(transform=\"pandas\")\nonehot = encoder.fit_transform(df[[\"species\"]])\nprint(onehot.shape)\nprint(onehot.drop_duplicates())\nprint(onehot.sum())\n\nguess = 3701 * onehot[\"species_Adelie\"] + 3733 * onehot[\"species_Chinstrap\"] + 5076 * onehot[\"species_Gentoo\"]\nprint(\"guesses:\", sorted(guess.unique().tolist()))\nprint(f\"one-hot score {mse(guess):,.0f}\")\n\n# New penguins get the same columns, in the same order.\nnew = pd.DataFrame({\"species\": [\"Gentoo\", \"Adelie\"]})\nprint(encoder.transform(new))\n```\n\n```\nuv run ex59.py\n```\n\n## You should see\n\n```\nspecies\nAdelie       3701.0\nChinstrap    3733.0\nGentoo       5076.0\nName: body_mass_g, dtype: float64\nguesses: [3582, 4256, 4930]\ncodes score 280,076\n(342, 3)\n     species_Adelie  species_Chinstrap  species_Gentoo\n0               1.0                0.0             0.0\n152             0.0                0.0             1.0\n276             0.0                1.0             0.0\nspecies_Adelie       151.0\nspecies_Chinstrap     68.0\nspecies_Gentoo       123.0\ndtype: float64\nguesses: [3701.0, 3733.0, 5076.0]\none-hot score 211,823\n   species_Adelie  species_Chinstrap  species_Gentoo\n0             0.0                0.0             1.0\n1             1.0                0.0             0.0\n```\n\nPaste your output under `## Ex 59 output`.\n\n**Codes 1, 2, 3 say that Chinstrap is halfway between Adelie and Gentoo. Nothing in the data says that.** A line has to go up by the same amount from 1 to 2 as from 2 to 3, so its guess for a Chinstrap is more than 500 grams above the Chinstrap average. One-hot encoding gives each species a column of its own, and each column gets its own number.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. The order 1, 2, 3 was only the alphabet. Change `codes` to `{\"Adelie\": 1, \"Gentoo\": 2, \"Chinstrap\": 3}`, and change the line to `220 * code + 3815`, the best line for the new order. The penguins are the same. Predict whether the codes score stays the same.\n2. Add `print(encoder.fit_transform(df[[\"species\", \"island\"]]).shape)` at the bottom. Predict the number of columns.\n3. Add `print(pd.get_dummies(new[\"species\"]))` at the bottom. pandas can one-hot too. Predict how many columns it makes for the two new penguins.\n4. Add `print(encoder.fit_transform(df[[\"sex\"]]).sum())` at the bottom. Some penguins have a blank for `sex`. Predict the number of columns.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `df[[\"species\"]]` to `df[\"species\"]`, with one pair of square brackets.\n2. In `new`, change `\"Adelie\"` to `\"Emperor\"`.\n\n## Common Student Questions\n\n**Is a code ever right?** Yes, when the order is real and the steps are about even: small, medium, large, or first, second, third.\n\n**What does `fit_transform` do?** `fit` learns the list of categories. `transform` makes the columns. `fit_transform` does both. For new data, use `transform` alone, so that the columns stay the same.\n\n**What is `sparse_output=False`?** It asks for an ordinary table. The default is a packed form that saves memory when there are thousands of categories.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex59.py pyproject.toml uv.lock evidence/A38.md\n```\n\n```\ngit commit -m \"A38: ex59\"\n```\n\n```\ngit push -u origin a38\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A38.md`.\n\n**1.** What did Way 1 guess for a Chinstrap, and what did Way 2 guess? Which one is closer to the Chinstrap average at the top of your output?\n*How to get it:* read the two `guesses:` lines. They are in the order Adelie, Chinstrap, Gentoo.\n\n**2.** In Drill 3, `get_dummies` made a different number of columns from the encoder. A model is trained on the encoder's columns. What goes wrong if the new penguins come from `get_dummies`?\n*How to get it:* compare the Drill 3 table with the last table of your output.\n\n**3.** Name one column of words in your dataset and how many different values it has. Would you use codes or one-hot for it, and why? If it has no column of words, answer for `origin` in `data/mpg.csv`.\n*How to get it:* run your `ex45.py` again and read the section on types. Count the values with `nunique()`.",
  "titles": [
   [
    59,
    "Categories as Numbers"
   ]
  ],
  "grading": [
   [
    "The program runs and its output is pasted",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It lines pasted",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 31,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A31.md`, in your repository.\n\n**If `evidence/A31.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A38 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a31\n```\n\n*You should see* `Switched to a new branch 'a31'`.\n\n## Ex 47 · Gradient Descent from Scratch\n\nIn Ex 46 you moved the slope and the intercept by hand and watched the score. Here a loop does it. At each step it works out which way to move each number to lower the score, and takes a small step that way.\n\n## Type this\n\nMake `ex47.py`.\n\n```\n# ex47.py\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna(subset=[\"body_mass_g\"])\nflipper = df[\"flipper_length_mm\"]\ny = df[\"body_mass_g\"]\n\n# Put the flippers on a scale where 0 is average and 1 is one standard deviation.\ncenter = flipper.mean()\nspread = flipper.std()\nx = (flipper - center) / spread\n\nslope = 0.0\nintercept = 0.0\nrate = 0.01\nhistory = []\n\nfor step in range(1001):\n    errors = y - (slope * x + intercept)\n    score = (errors ** 2).mean()\n    history.append(score)\n    if step % 100 == 0:\n        print(f\"{step:5} {score:12,.0f} {slope:9.3f} {intercept:10.3f}\")\n    slope_gradient = (-2 * errors * x).mean()\n    intercept_gradient = (-2 * errors).mean()\n    slope = slope - rate * slope_gradient\n    intercept = intercept - rate * intercept_gradient\n\n# Back to millimeters.\nprint(f\"slope {slope / spread:.3f}\")\nprint(f\"intercept {intercept - slope * center / spread:.3f}\")\n\nplt.plot(history[:300])\nplt.xlabel(\"step\")\nplt.ylabel(\"mean squared error\")\nplt.savefig(\"plots/ex47_error.png\")\n```\n\n```\nuv run ex47.py\n```\n\n## You should see\n\n```\n    0   18,295,990     0.000      0.000\n  100      473,720   605.453   3644.520\n  200      160,162   686.229   4127.854\n  300      154,645   697.005   4191.954\n  400      154,548   698.443   4200.455\n  500      154,546   698.635   4201.582\n  600      154,546   698.660   4201.732\n  700      154,546   698.664   4201.751\n  800      154,546   698.664   4201.754\n  900      154,546   698.664   4201.754\n 1000      154,546   698.664   4201.754\nslope 49.686\nintercept -5780.831\n```\n\nOpen `plots/ex47_error.png`. The score falls fast, then levels off.\n\nPaste your output under `## Ex 47 output`.\n\n**The gradient says how the score changes when a number goes up a little.** A positive gradient means the score would rise, so the loop moves that number down. `rate` sets the size of the step. This is gradient descent, and it is how neural networks learn too.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `rate` to `0.1`. Predict the score at step 100.\n2. Change `rate` to `1.01`. Predict whether the score still falls. Paste the first three lines.\n3. Start with `slope = 5000.0` and `intercept = -9000.0`. Predict the last two lines.\n\n## Break It\n\nMake one change, run it, paste what the line says, and undo the change.\n\n1. Change `slope - rate` to `slope + rate`. This one is not an error. Paste the last line of the table, step 1000.\n2. Change `x = (flipper - center) / spread` to `x = flipper`. Python prints warnings and some very long numbers. Write only the score at step 100 and at step 1000.\n\n## Common Student Questions\n\n**Where do the two gradient lines come from?** Calculus. They are the derivatives of the mean squared error. You can check one without calculus: add 0.001 to the slope, see how much the score changes, and divide by 0.001.\n\n**Why change the scale of the flippers?** Flippers are near 200 and the intercept is multiplied by 1. A step that is right for one is far too big for the other. On the new scale, one rate works for both.\n\n**What are `inf` and `nan`?** `inf` is a number too big to store. `nan` is not a number, which is what comes out of math on `inf`. In training, both usually mean the rate is too big.\n\n**How do I pick the rate?** Try a few. Too small and it is slow. Too big and the score goes up.\n\n## Ex 48 · Linear Regression in scikit-learn\n\nscikit-learn finds the same line in one call.\n\n## Type this\n\nMake `ex48.py`.\n\n```\n# ex48.py\nimport pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\nFILE = \"data/penguins.csv\"\nKNOWN = \"flipper_length_mm\"\nTARGET = \"body_mass_g\"\n\ndf = pd.read_csv(FILE).dropna(subset=[KNOWN, TARGET])\nX = df[[KNOWN]]\ny = df[TARGET]\nprint(X.shape, y.shape)\n\nmodel = LinearRegression()\nmodel.fit(X, y)\nprint(f\"slope {model.coef_[0]:.3f}\")\nprint(f\"intercept {model.intercept_:.3f}\")\n\nguesses = model.predict(X)\nmse = ((y - guesses) ** 2).mean()\nflat = ((y - y.mean()) ** 2).mean()\nprint(f\"mse {mse:,.3f}\")\nprint(f\"typical miss {mse ** 0.5:,.3f}\")\nprint(f\"score {model.score(X, y):.3f}\")\nprint(f\"by hand {1 - mse / flat:.3f}\")\n\nlow, high = X[KNOWN].min(), X[KNOWN].max()\nnew = pd.DataFrame({KNOWN: [low, (low + high) / 2, high]})\nnew[\"guess\"] = model.predict(new).round(1)\nprint(new)\n```\n\n```\nuv run ex48.py\n```\n\n## You should see\n\n```\n(342, 1) (342,)\nslope 49.686\nintercept -5780.831\nmse 154,546.186\ntypical miss 393.124\nscore 0.759\nby hand 0.759\n   flipper_length_mm   guess\n0              172.0  2765.1\n1              201.5  4230.8\n2              231.0  5696.5\n```\n\nPaste your output under `## Ex 48 output`.\n\n**Every model in scikit-learn works this way: make it, `fit` it, `predict` with it, `score` it.** For regression, `score` is R². It compares your line to guessing the average for everyone: 1 is perfect, and 0 is no better than the average.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste the `score` line and any other line that surprised you. Undo each change before the next one.\n\n1. Change `KNOWN` to `\"bill_length_mm\"`. Predict whether the score goes up or down.\n2. Trade the two columns: `KNOWN` is `\"body_mass_g\"` and `TARGET` is `\"flipper_length_mm\"`. Predict the score.\n3. Change `FILE` to `\"data/mpg.csv\"`, `KNOWN` to `\"weight\"`, and `TARGET` to `\"mpg\"`. Predict whether the slope is positive or negative.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `X = df[[KNOWN]]` to `X = df[KNOWN]`.\n2. Delete the line `model.fit(X, y)`.\n3. Delete `.dropna(subset=[KNOWN, TARGET])`. This error is long. Paste the line that starts with `ValueError`.\n\n## On your dataset\n\n```\ncp ex48.py ex48_mine.py\n```\n\nChange `FILE`, `KNOWN`, and `TARGET` in `ex48_mine.py` to your file and two of its number columns. If your target is a category, pick another number column to predict today.\n\n```\nuv run ex48_mine.py\n```\n\nPaste the output under `## My line`. Then finish this sentence: when (known) goes up by 1, the line's guess for (target) changes by (slope).\n\n## Common Student Questions\n\n**Why is `X` a capital letter?** Habit. `X` is a table with one or more columns, and `y` is one column.\n\n**Why two pairs of square brackets in `df[[KNOWN]]`?** `fit` wants a table, even when it has one column. One pair gives a Series.\n\n**Does scikit-learn use gradient descent here?** No. One line has an exact answer, and `LinearRegression` solves for it. Models with no exact answer use a loop like yours.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex47.py ex48.py ex48_mine.py plots/ evidence/A31.md\n```\n\n```\ngit commit -m \"A31: ex47, ex48, and a line on my data\"\n```\n\n```\ngit push -u origin a31\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A31.md`.\n\n**1.** Write the slope and intercept from your best guess in Ex 46, from the loop in Ex 47, and from scikit-learn in Ex 48. Which two agree to three decimals, and how far off was yours?\n*How to get it:* A30 on the review site has your Drill 5 answer. The other two are in your output.\n\n**2.** At `rate = 0.01` the score took hundreds of steps to settle. At `0.1` it settled before step 100. At `1.01` it rose. What is the loop doing wrong at `1.01`, if the direction of each step is right?\n*How to get it:* set `rate` to `1.01` again and change `step % 100 == 0` to `step < 5`. Watch the intercept, step by step. The best value is 4,201.754. Then undo both changes.\n\n**3.** In Drill 2 of Ex 48 you traded the two columns. The slope changed completely. What happened to the score, and what does that tell you about what R² measures?\n*How to get it:* compare the `score` line with the one from the first run.",
  "titles": [
   [
    47,
    "Gradient Descent from Scratch"
   ],
   [
    48,
    "Linear Regression in scikit-learn"
   ]
  ],
  "grading": [
   [
    "`ex47.py` and `ex48.py` run and both outputs are pasted",
    3
   ],
   [
    "The line on your dataset, with the sentence finished",
    2
   ],
   [
    "Study Drills and Break It",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 32,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A32.md`, in your repository.\n\n**If `evidence/A32.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A31 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a32\n```\n\n*You should see* `Switched to a new branch 'a32'`.\n\n## Ex 49 · Train and Test\n\nIn Ex 48 the line was scored on the same penguins it was fit to. That is a test with the answers handed out first. Here a quarter of the penguins are put away before the model sees them.\n\n## Type this\n\nMake `ex49.py`.\n\n```\n# ex49.py\nimport pandas as pd\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\n\nFEATURES = [\"flipper_length_mm\"]\nTARGET = \"body_mass_g\"\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna(subset=FEATURES + [TARGET])\nX = df[FEATURES]\ny = df[TARGET]\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\nprint(len(X), len(X_train), len(X_test))\nprint(\"test rows\", X_test.index[:5].tolist())\n\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\nprint(f\"train {model.score(X_train, y_train):.3f}\")\nprint(f\"test  {model.score(X_test, y_test):.3f}\")\n\n# The same model on ten different splits.\nscores = []\nfor seed in range(10):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=seed)\n    model.fit(X_train, y_train)\n    scores.append(model.score(X_test, y_test))\nprint([round(s, 3) for s in scores])\nprint(f\"lowest {min(scores):.3f} highest {max(scores):.3f} average {sum(scores) / len(scores):.3f}\")\n```\n\n```\nuv run ex49.py\n```\n\n## You should see\n\n```\n342 256 86\ntest rows [93, 282, 133, 281, 7]\ntrain 0.766\ntest  0.736\n[0.736, 0.681, 0.813, 0.715, 0.738, 0.795, 0.731, 0.737, 0.702, 0.69]\nlowest 0.681 highest 0.813 average 0.734\n```\n\nPaste your output under `## Ex 49 output`.\n\n**Only the test score says how the model does on something new.** `random_state` is the seed from Ex 32. The same seed puts the same penguins in the test set every time.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change both `test_size=0.25` to `test_size=0.05`. Predict whether the lowest and highest scores get closer together or farther apart.\n2. Meet a model that memorizes. Add `from sklearn.neighbors import KNeighborsRegressor` at the top, change `LinearRegression()` to `KNeighborsRegressor(n_neighbors=1)`, and change `FEATURES` to `[\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\"]`. Predict its train score and its test score.\n3. Keep the three features from Drill 2 and go back to `LinearRegression()`. Predict which model has the better test score.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `X_train, X_test, y_train, y_test` on the first split to `X_train, y_train, X_test, y_test`. The order is wrong.\n2. Take `random_state=0` out of the first split. This one is not an error. Run it three times and write the three test scores.\n\n## Common Student Questions\n\n**Can the test score be higher than the train score?** Yes. A small test set can happen to hold easy penguins. Look at the ten scores.\n\n**Which seed is right?** None of them. Pick one before you look at the score, and keep it. Picking the seed with the best score is cheating, even by accident.\n\n**Why is a memorizer bad if its train score is 1?** It has the answer to every penguin it saw and only a guess for the rest. The new ones are the ones you need it for.\n\n## Ex 50 · More Features and Scaling\n\nA model can use more than one column. This one guesses a car's fuel economy from four.\n\n## Type this\n\nMake `ex50.py`.\n\n```\n# ex50.py\nimport pandas as pd\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\nFILE = \"data/mpg.csv\"\nFEATURES = [\"horsepower\", \"weight\", \"acceleration\", \"model_year\"]\nTARGET = \"mpg\"\n\ndf = pd.read_csv(FILE).dropna(subset=FEATURES + [TARGET])\nX = df[FEATURES]\ny = df[TARGET]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\nprint(X_train.describe().loc[[\"mean\", \"std\"]].round(1))\n\nraw = LinearRegression()\nraw.fit(X_train, y_train)\n\n# Every column on the same scale: 0 is average, 1 is one standard deviation.\nscaler = StandardScaler()\nscaler.fit(X_train)\nscaled = LinearRegression()\nscaled.fit(scaler.transform(X_train), y_train)\n\ntable = pd.DataFrame({\"raw\": raw.coef_, \"scaled\": scaled.coef_}, index=FEATURES)\nprint(table.round(3))\nprint(f\"raw    train {raw.score(X_train, y_train):.3f} test {raw.score(X_test, y_test):.3f}\")\nprint(f\"scaled train {scaled.score(scaler.transform(X_train), y_train):.3f} test {scaled.score(scaler.transform(X_test), y_test):.3f}\")\n```\n\n```\nuv run ex50.py\n```\n\n## You should see\n\n```\n      horsepower  weight  acceleration  model_year\nmean       104.3  2982.0          15.5        76.0\nstd         38.0   849.5           2.8         3.7\n                raw  scaled\nhorsepower    0.007   0.251\nweight       -0.007  -5.810\nacceleration  0.142   0.395\nmodel_year    0.719   2.643\nraw    train 0.811 test 0.799\nscaled train 0.811 test 0.799\n```\n\nPaste your output under `## Ex 50 output`.\n\n**A raw coefficient depends on its units. A scaled one can be compared with the others.** Raw, weight looks like almost nothing, because it is the change for one pound. Scaled, it is the biggest of the four. The scores do not change, because it is the same model written in different units.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `FEATURES` to `[\"weight\"]`. Predict the test score.\n2. Before the line that makes `X`, add `df[\"weight\"] = df[\"weight\"] / 2000`, which turns pounds into tons. Predict which of the two weight coefficients changes.\n3. Add `\"displacement\"` to `FEATURES`. It is the size of the engine. Predict whether the test score goes up by more than 0.01.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `scaler.fit(X_train)` to `scaler.fit(y_train)`.\n2. Add `\"origin\"` to `FEATURES`.\n\n## On your dataset\n\n```\ncp ex50.py ex50_mine.py\n```\n\nChange `FILE`, `FEATURES`, and `TARGET` in `ex50_mine.py` to your file, two or more of its number columns, and a number to predict. If your target is a category, use the number you predicted in A31.\n\n```\nuv run ex50_mine.py\n```\n\nPaste the output under `## My model`. Then finish this sentence: the feature that matters most is (feature), because its scaled coefficient is (number).\n\n## Common Student Questions\n\n**Why is the scaler fit on the train rows only?** The test rows are supposed to be new. If the scaler sees them, a little of the test leaks into the training.\n\n**Does a minus sign mean the feature does not matter?** No. It means the guess goes down as the feature goes up. Size is the distance from 0, in either direction.\n\n**If the score is the same, why scale?** To compare coefficients here. For nearest neighbors and for gradient descent, scaling changes the result too.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex49.py ex50.py ex50_mine.py evidence/A32.md\n```\n\n```\ngit commit -m \"A32: ex49, ex50, and more features on my data\"\n```\n\n```\ngit push -u origin a32\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A32.md`.\n\n**1.** The model was the same on all ten splits. How far apart are the lowest and highest test scores? A friend says their model beats yours because it scored 0.02 higher on one split. What do you say?\n*How to get it:* read the last line of `ex49.py`.\n\n**2.** In Drill 2 of Ex 49, how far apart were the memorizer's train and test scores? How far apart were they for the line in Drill 3? What does a big gap tell you?\n*How to get it:* read the `train` and `test` lines you pasted.\n\n**3.** Which feature has the biggest raw coefficient in `ex50.py`, and which has the biggest scaled one? Which would you trust to say what matters most for fuel economy, and why?\n*How to get it:* read the two columns of the table. Ignore the minus signs.",
  "titles": [
   [
    49,
    "Train and Test"
   ],
   [
    50,
    "More Features and Scaling"
   ]
  ],
  "grading": [
   [
    "`ex49.py` and `ex50.py` run and both outputs are pasted",
    3
   ],
   [
    "The model on your dataset, with the sentence finished",
    2
   ],
   [
    "Study Drills and Break It",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 41,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A41.md`, in your repository.\n\n**If `evidence/A41.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A32 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a41\n```\n\n*You should see* `Switched to a new branch 'a41'`.\n\n## Ex 64 · Text as Numbers\n\nA message is not a number either. `CountVectorizer` makes one column for each word it has seen and counts how many times each message uses it. The first six messages here are spam. The last six are from friends.\n\n## Type this\n\nMake `ex64.py`.\n\n```\n# ex64.py\nimport pandas as pd\nfrom sklearn.feature_extraction.text import CountVectorizer\n\npd.set_option(\"display.width\", 120)\npd.set_option(\"display.max_columns\", 20)\n\nmessages = [\n    \"win a free prize now\",\n    \"free entry win cash\",\n    \"claim your free prize\",\n    \"call now to win cash\",\n    \"urgent claim your prize now\",\n    \"free free free call now\",\n    \"are you free tonight\",\n    \"call me after class\",\n    \"see you at practice\",\n    \"did you win the game\",\n    \"meet me after practice\",\n    \"your class is at ten\",\n]\n\nvectorizer = CountVectorizer()\ntable = vectorizer.fit_transform(messages)\nwords = vectorizer.get_feature_names_out()\ncounts = pd.DataFrame(table.toarray(), columns=words)\n\nprint(counts.shape)\nprint(words.tolist())\nprint(counts[[\"call\", \"free\", \"now\", \"win\", \"you\"]])\nprint(f\"share of zeros {(counts == 0).mean().mean():.2f}\")\n\ntotals = pd.DataFrame({\"spam\": counts[:6].sum(), \"friends\": counts[6:].sum()})\ntotals[\"difference\"] = totals[\"spam\"] - totals[\"friends\"]\nprint(totals.nlargest(4, \"difference\"))\nprint(totals.nsmallest(4, \"difference\"))\n\n# A new message gets the same columns.\nrow = vectorizer.transform([\"free pizza after class\"]).toarray()[0]\nprint(row.shape, row.sum())\nprint(words[row > 0].tolist())\n```\n\n```\nuv run ex64.py\n```\n\n## You should see\n\n```\n(12, 26)\n['after', 'are', 'at', 'call', 'cash', 'claim', 'class', 'did', 'entry', 'free', 'game', 'is', 'me', 'meet', 'now', 'practice', 'prize', 'see', 'ten', 'the', 'to', 'tonight', 'urgent', 'win', 'you', 'your']\n    call  free  now  win  you\n0      0     1    1    1    0\n1      0     1    0    1    0\n2      0     1    0    0    0\n3      1     0    1    1    0\n4      0     0    1    0    0\n5      1     3    1    0    0\n6      0     1    0    0    1\n7      1     0    0    0    0\n8      0     0    0    0    1\n9      0     0    0    1    1\n10     0     0    0    0    0\n11     0     0    0    0    0\nshare of zeros 0.84\n       spam  friends  difference\nfree      6        1           5\nnow       4        0           4\nprize     3        0           3\ncash      2        0           2\n       spam  friends  difference\nyou       0        3          -3\nafter     0        2          -2\nat        0        2          -2\nclass     0        2          -2\n(26,) 3\n['after', 'class', 'free']\n```\n\nPaste your output under `## Ex 64 output`.\n\n**Each message is now a row of 26 numbers, and a model can use it.** The table keeps which words were used and how often. It does not keep their order.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Add `print((vectorizer.transform([\"did you win the game\"]).toarray() == vectorizer.transform([\"the game did win you\"]).toarray()).all())` at the bottom. It prints `True` when the two rows are the same. Predict which it prints.\n2. Add `print(vectorizer.transform([\"FREE!!! Free, free.\"]).sum())`. Predict the number.\n3. `stop_words=\"english\"` leaves out common words such as \"the\" and \"is\". Add `print(CountVectorizer(stop_words=\"english\").fit_transform(messages).shape)`. Predict how many of the 26 columns are left.\n4. `ngram_range=(1, 2)` counts pairs of words too. Add `print(CountVectorizer(ngram_range=(1, 2)).fit_transform(messages).shape)`. Predict the number of columns, within 10.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `vectorizer.transform([\"free pizza after class\"])` to `vectorizer.transform(\"free pizza after class\")`, with no square brackets.\n2. Add `print(counts[\"pizza\"])` at the bottom.\n\n## Common Student Questions\n\n**Where did the word `a` go?** `CountVectorizer` skips words of one letter.\n\n**What happened to `pizza`?** It has no column. The vectorizer learned its words from the twelve messages, and `transform` ignores any word it has not seen.\n\n**What is `toarray()` for?** Most of the table is zeros, so scikit-learn stores only the numbers that are not. `toarray()` turns that into an ordinary table.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex64.py evidence/A41.md\n```\n\n```\ngit commit -m \"A41: ex64\"\n```\n\n```\ngit push -u origin a41\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A41.md`.\n\n**1.** Write out row 5 of the five-column table. Which message is it, and which number shows something that a list of its words would not?\n*How to get it:* count from 0 in `messages`, and compare the message with its row.\n\n**2.** Use the `difference` column as a score. Add up the differences for the words the table knows in `free pizza after class`. Does the score lean toward spam or toward friends, and do you agree?\n*How to get it:* add `print(totals.loc[words[row > 0]])` at the bottom.\n\n**3.** Write two short messages that get exactly the same row and mean different things. What did the table lose?\n*How to get it:* use Drill 1 as a model.",
  "titles": [
   [
    64,
    "Text as Numbers"
   ]
  ],
  "grading": [
   [
    "The program runs and its output is pasted",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It lines pasted",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 34,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A34.md`, in your repository.\n\n**If `evidence/A34.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A41 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a34\n```\n\n*You should see* `Switched to a new branch 'a34'`.\n\n## Ex 52 · Classification\n\nUntil now the target was a number. Here it is a word: which of two species is this penguin? The model gives a probability for each one and picks the bigger.\n\n## Type this\n\nMake `ex52.py`.\n\n```\n# ex52.py\nimport pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\nFEATURES = [\"bill_length_mm\"]\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna(subset=FEATURES)\ndf = df[df[\"species\"].isin([\"Adelie\", \"Chinstrap\"])]\nX = df[FEATURES]\ny = df[\"species\"]\nprint(y.value_counts())\nprint(X.groupby(y).mean().round(1))\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = LogisticRegression()\nmodel.fit(X_train, y_train)\nprint(model.classes_)\nprint(f\"train {model.score(X_train, y_train):.3f} test {model.score(X_test, y_test):.3f}\")\n\nnew = pd.DataFrame({\"bill_length_mm\": [38, 42, 43, 44, 48]})\nchances = model.predict_proba(new)\nnew[\"Adelie\"] = chances[:, 0].round(2)\nnew[\"Chinstrap\"] = chances[:, 1].round(2)\nnew[\"guess\"] = model.predict(new[FEATURES])\nprint(new)\n\n# The penguins it got wrong.\nguesses = model.predict(X_test)\nwrong = X_test[guesses != y_test].copy()\nwrong[\"real\"] = y_test\nprint(wrong)\n```\n\n```\nuv run ex52.py\n```\n\n## You should see\n\n```\nspecies\nAdelie       151\nChinstrap     68\nName: count, dtype: int64\n           bill_length_mm\nspecies                  \nAdelie               38.8\nChinstrap            48.8\n['Adelie' 'Chinstrap']\ntrain 0.967 test 0.939\n   bill_length_mm  Adelie  Chinstrap      guess\n0              38    1.00       0.00     Adelie\n1              42    0.91       0.09     Adelie\n2              43    0.78       0.22     Adelie\n3              44    0.58       0.42     Adelie\n4              48    0.03       0.97  Chinstrap\n     bill_length_mm       real\n19             46.0     Adelie\n298            43.2  Chinstrap\n308            42.5  Chinstrap\n340            43.5  Chinstrap\n```\n\nPaste your output under `## Ex 52 output`.\n\n**`predict` gives the answer and `predict_proba` says how sure the model is.** For a classifier, `score` is accuracy: the share of guesses that are right. In spite of its name, logistic regression is for categories.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. In `new`, change 38 to 20. No penguin has a bill that short. Predict how sure the model is.\n2. Change `FEATURES` to `[\"bill_length_mm\", \"bill_depth_mm\"]` and take out everything from `new = ` to `print(new)`. Predict whether the test score goes up.\n3. Go back to the first program. Change `\"Adelie\", \"Chinstrap\"` in the `isin` line to `\"Adelie\", \"Chinstrap\", \"Gentoo\"`. Predict how many numbers are in each row of `chances`. Add `print(chances.round(2))` at the bottom to see.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `isin([\"Adelie\", \"Chinstrap\"])` to `isin([\"Adelie\"])`.\n2. Change `LogisticRegression` to `LinearRegression` in both places.\n\n## Common Student Questions\n\n**What does `chances[:, 0]` mean?** Every row, first column. The columns are in the order of `model.classes_`.\n\n**Where does it switch from Adelie to Chinstrap?** Where both chances are 0.5. For this model that is a bill of about 44 mm.\n\n**What is `.copy()` for?** It makes a new table, so that adding a column does not touch `X_test`.\n\n## Ex 53 · Is It Any Good?\n\nTwo models can have the same accuracy when one of them is useless. This program counts the four things that can happen, by hand, and then asks scikit-learn.\n\n## Type this\n\nMake `ex53.py`.\n\n```\n# ex53.py\nimport pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\nfrom sklearn.model_selection import train_test_split\n\nFILE = \"data/penguins.csv\"\nFEATURES = [\"flipper_length_mm\"]\nTARGET = \"species\"\nFIND = \"Chinstrap\"  # the one we are looking for\n\ndf = pd.read_csv(FILE).dropna(subset=FEATURES + [TARGET])\ndf = df[df[\"species\"] != \"Gentoo\"]\nX = df[FEATURES]\ny = df[TARGET] == FIND\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = LogisticRegression(max_iter=1000)\nmodel.fit(X_train, y_train)\n\nchance = model.predict_proba(X_test)[:, 1]\nguess = chance >= 0.5\n\nfound = (guess & y_test).sum()          # said yes, and it was\nfalse_alarm = (guess & ~y_test).sum()   # said yes, and it was not\nmissed = (~guess & y_test).sum()        # said no, and it was\npassed = (~guess & ~y_test).sum()       # said no, and it was not\nprint(\"found\", found, \"false alarms\", false_alarm, \"missed\", missed, \"passed\", passed)\n\nprint(f\"accuracy  {(found + passed) / len(y_test):.3f}\")\nprint(f\"always no {(~y_test).mean():.3f}\")\nprint(f\"precision {found / max(found + false_alarm, 1):.3f}\")\nprint(f\"recall    {found / (found + missed):.3f}\")\n\nprint(confusion_matrix(y_test, guess))\nprint(f\"{precision_score(y_test, guess, zero_division=0):.3f} {recall_score(y_test, guess):.3f}\")\n```\n\n```\nuv run ex53.py\n```\n\n## You should see\n\n```\nfound 5 false alarms 5 missed 18 passed 38\naccuracy  0.652\nalways no 0.652\nprecision 0.500\nrecall    0.217\n[[38  5]\n [18  5]]\n0.500 0.217\n```\n\nPaste your output under `## Ex 53 output`.\n\n**Precision: of the ones it said yes to, how many were right? Recall: of the real ones, how many did it find?** This model is right about two times in three. So is a model that says no to every penguin.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `FEATURES` to `[\"body_mass_g\"]`. Predict the accuracy and the number found.\n2. Change `FEATURES` to `[\"bill_length_mm\"]`, the column from Ex 52. Predict the recall.\n3. Go back to flippers and change `0.5` to `0.3`, so that the model says yes more easily. Predict what happens to precision and to recall.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `FIND` to `\"Emperor\"`.\n2. Change `FIND` to `\"Adelie\"`. This one is not an error. Write the new recall, and say why it is so high.\n\n## On your dataset\n\n```\ncp ex53.py ex53_mine.py\n```\n\nChange `FILE`, `FEATURES`, `TARGET`, and `FIND` in `ex53_mine.py`, and delete the line with `\"Gentoo\"`. If your target is a number, make a category first. Leave `FIND` alone, and change the line that makes `y` to this one, which finds the top half:\n\n```\ny = df[TARGET] > df[TARGET].median()\n```\n\n```\nuv run ex53_mine.py\n```\n\nPaste the output under `## My classifier`. Then finish this sentence: the model beats always saying no by (number), and it finds (recall) of the real ones.\n\n## Common Student Questions\n\n**What do `&` and `~` do?** `&` is and, and `~` is not, for a whole column at a time. You used both kinds of mask in Ex 30.\n\n**How do I read `confusion_matrix`?** The rows are what was real and the columns are what the model said, with no before yes. So the top row is passed and false alarms, and the bottom row is missed and found.\n\n**Why `max(found + false_alarm, 1)`?** A model that never says yes would divide by 0. This way its precision is 0.\n\n**Is precision or recall more important?** It depends on which mistake costs more. A spam filter that hides a real message has a false alarm. A smoke detector that stays quiet in a fire has a miss.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex52.py ex53.py ex53_mine.py evidence/A34.md\n```\n\n```\ngit commit -m \"A34: ex52, ex53, and a classifier on my data\"\n```\n\n```\ngit push -u origin a34\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A34.md`.\n\n**1.** For which bill length in `new` is the model least sure, and what does it say? Look at the penguins it got wrong. Were their bills near that length or far from it?\n*How to get it:* read the two chance columns, then the last table of `ex52.py`.\n\n**2.** In Drill 1 of Ex 53 the accuracy was the same as with flippers. How many Chinstraps did that model find? Which line of the output warns you that its accuracy means nothing?\n*How to get it:* compare the `accuracy` line with the line under it.\n\n**3.** Name something a model could look for where a miss is much worse than a false alarm. Would you move the 0.5 up or down for it?\n*How to get it:* use Drill 3. Look at which way precision and recall moved.",
  "titles": [
   [
    52,
    "Classification"
   ],
   [
    53,
    "Is It Any Good?"
   ]
  ],
  "grading": [
   [
    "`ex52.py` and `ex53.py` run and both outputs are pasted",
    3
   ],
   [
    "The classifier on your dataset, with the sentence finished",
    2
   ],
   [
    "Study Drills and Break It",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 33,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A33.md`, in your repository.\n\n**If `evidence/A33.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A34 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a33\n```\n\n*You should see* `Switched to a new branch 'a33'`.\n\n## Ex 51 · Overfitting\n\nA straight line bends nowhere. A polynomial can bend: degree 3 has room for two bends, and degree 15 for fourteen. This program fits all three to the same thirty cars.\n\n## Type this\n\nMake `ex51.py`.\n\n```\n# ex51.py\nimport matplotlib.pyplot as plt\nimport pandas as pd\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import MinMaxScaler, PolynomialFeatures\n\nROWS = 30\nDEGREES = [1, 3, 15]\n\ndf = pd.read_csv(\"data/mpg.csv\").dropna()\ntrain = df.sample(ROWS, random_state=1)\ntest = df.drop(train.index)\nlow, high = train[\"horsepower\"].min(), train[\"horsepower\"].max()\ntest = test[test[\"horsepower\"].between(low, high)]\nprint(len(train), len(test), low, high)\n\ndef typical_miss(model, rows):\n    errors = rows[\"mpg\"] - model.predict(rows[[\"horsepower\"]])\n    return (errors ** 2).mean() ** 0.5\n\nplt.scatter(train[\"horsepower\"], train[\"mpg\"], color=\"black\")\nline = pd.DataFrame({\"horsepower\": range(int(low), int(high) + 1)})\nprint(\"degree  train   test\")\nfor degree in DEGREES:\n    model = make_pipeline(MinMaxScaler((-1, 1)), PolynomialFeatures(degree), LinearRegression())\n    model.fit(train[[\"horsepower\"]], train[\"mpg\"])\n    print(f\"{degree:6} {typical_miss(model, train):6.2f} {typical_miss(model, test):6.2f}\")\n    plt.plot(line[\"horsepower\"], model.predict(line), label=f\"degree {degree}\")\n\nplt.ylim(0, 50)\nplt.xlabel(\"horsepower\")\nplt.ylabel(\"mpg\")\nplt.legend()\nplt.savefig(\"plots/ex51_curves.png\")\n```\n\n```\nuv run ex51.py\n```\n\n## You should see\n\n```\n30 356 48.0 220.0\ndegree  train   test\n     1   4.89   5.25\n     3   3.61   4.82\n    15   2.84  40.78\n```\n\nOpen `plots/ex51_curves.png`. The black dots are the thirty cars the curves were fit to.\n\nPaste your output under `## Ex 51 output`.\n\n**Overfitting is learning the train rows instead of the pattern.** The train miss falls every time the curve gets more bends. The test miss falls, and then it climbs. The best model is the one with the lowest test miss, not the lowest train miss.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `DEGREES` to `[1, 2, 3, 4, 5, 6]`. Predict which degree has the lowest test miss.\n2. Change `ROWS` to `200`. Predict what happens to the test miss of degree 15.\n3. Change `random_state=1` to `random_state=2`, which picks thirty other cars. Predict which of the three test misses changes the most.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `train[[\"horsepower\"]]` in the `fit` line to `train[[\"weight\"]]`. Paste the line that starts with `ValueError`.\n2. Take out `plt.ylim(0, 50)`. This one is not an error. Look at the picture and write how high the axis goes now.\n\n## Common Student Questions\n\n**What does `make_pipeline` do?** It runs several steps as one model: scale, add the powers, fit a line. Ex 60 is about it.\n\n**How can a line fit bends?** `PolynomialFeatures` adds columns: the horsepower squared, cubed, and so on. The model gives each one a number, as in Ex 50, and the sum is a curve.\n\n**What do I do about overfitting?** Use a simpler model, or get more rows. Drill 2 shows what more rows do.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex51.py plots/ evidence/A33.md\n```\n\n```\ngit commit -m \"A33: ex51\"\n```\n\n```\ngit push -u origin a33\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A33.md`.\n\n**1.** Read the table from the top down. What happens to the train miss, and what happens to the test miss? If you could see only the train column, which degree would you pick?\n*How to get it:* read the three rows of your output.\n\n**2.** Find a place in the picture where the degree 15 curve is far from every car near it. About what horsepower is it, and what mileage does the curve guess there?\n*How to get it:* use the picture from Break It 2, and look between the dots, where there are few of them.\n\n**3.** Which model in A32 also had a much better score on the train rows than on the test rows? What do it and the degree 15 curve have in common?\n*How to get it:* look at Drill 2 of Ex 49 in `evidence/A32.md`.",
  "titles": [
   [
    51,
    "Overfitting"
   ]
  ],
  "grading": [
   [
    "The program runs and its output is pasted",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It lines pasted",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 36,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A36.md`, in your repository.\n\n**If `evidence/A36.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A33 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a36\n```\n\n*You should see* `Switched to a new branch 'a36'`.\n\n## Ex 55 · Decision Trees\n\nA decision tree asks yes or no questions, one after another, until it has an answer. You can read every step.\n\n## Type this\n\nMake `ex55.py`.\n\n```\n# ex55.py\nimport matplotlib.pyplot as plt\nimport pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier, export_text, plot_tree\n\nFEATURES = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\nDEPTH = 2\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna()\nX = df[FEATURES]\ny = df[\"species\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\ntree = DecisionTreeClassifier(max_depth=DEPTH, random_state=0)\ntree.fit(X_train, y_train)\nprint(f\"train {tree.score(X_train, y_train):.3f} test {tree.score(X_test, y_test):.3f} leaves {tree.get_n_leaves()}\")\nprint(export_text(tree, feature_names=FEATURES))\n\none = X_test.iloc[[2]]\nprint(one.T)\nprint(\"the tree says\", tree.predict(one)[0])\nprint(\"it really is \", y_test.iloc[2])\n\nplt.figure(figsize=(12, 7))\nplot_tree(tree, feature_names=FEATURES, class_names=tree.classes_, filled=True)\nplt.savefig(\"plots/ex55_tree.png\")\n```\n\n```\nuv run ex55.py\n```\n\n## You should see\n\n```\ntrain 0.953 test 0.980 leaves 4\n|--- flipper_length_mm <= 206.50\n|   |--- bill_length_mm <= 43.15\n|   |   |--- class: Adelie\n|   |--- bill_length_mm >  43.15\n|   |   |--- class: Chinstrap\n|--- flipper_length_mm >  206.50\n|   |--- bill_depth_mm <= 17.65\n|   |   |--- class: Gentoo\n|   |--- bill_depth_mm >  17.65\n|   |   |--- class: Chinstrap\n\n                      287\nbill_length_mm       51.7\nbill_depth_mm        20.3\nflipper_length_mm   194.0\nbody_mass_g        3775.0\nthe tree says Chinstrap\nit really is  Chinstrap\n```\n\nOpen `plots/ex55_tree.png`. It is the same tree. `value` counts the train penguins of each species that reached that box.\n\nPaste your output under `## Ex 55 output`.\n\n**`fit` chose the questions.** At each step it tried every column and every place to cut it, and kept the cut that separated the species best. A box with no more questions is called a leaf.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `DEPTH` to `1`. Predict how many species the tree can still name.\n2. Change `DEPTH` to `None`, which means no limit. Predict the train score and the number of leaves.\n3. Take `\"flipper_length_mm\"` out of `FEATURES`. The first question used it. Predict whether the test score falls by more than 0.05.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `DEPTH` to `0`.\n2. Change `X_test.iloc[[2]]` to `X_test.iloc[2]`, with one pair of square brackets.\n\n## Common Student Questions\n\n**Does a tree need scaled columns?** No. It only asks whether a number is above or below a cut, so the units do not matter.\n\n**Why is there a `random_state` in a tree?** Two cuts can be equally good. The seed breaks the tie the same way every time.\n\n**How do I pick the depth?** By a score on rows the tree has not seen. Ex 58 does it properly.\n\n## Ex 56 · Random Forests\n\nOne tree depends a lot on the rows it happened to get. A random forest grows a hundred trees, each on its own random draw of the rows, and lets them vote. The question here is harder: is a penguin female or male?\n\n## Type this\n\nMake `ex56.py`.\n\n```\n# ex56.py\nimport pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nFILE = \"data/penguins.csv\"\nFEATURES = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\nTARGET = \"sex\"\nTREES = 100\n\ndf = pd.read_csv(FILE).dropna(subset=FEATURES + [TARGET])\nX = df[FEATURES]\ny = df[TARGET]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\ntree = DecisionTreeClassifier(random_state=0)\ntree.fit(X_train, y_train)\nforest = RandomForestClassifier(n_estimators=TREES, random_state=0)\nforest.fit(X_train, y_train)\nprint(f\"tree   train {tree.score(X_train, y_train):.3f} test {tree.score(X_test, y_test):.3f}\")\nprint(f\"forest train {forest.score(X_train, y_train):.3f} test {forest.score(X_test, y_test):.3f}\")\n\n# The same contest on ten splits.\nwins = []\nfor seed in range(10):\n    a, b, c, d = train_test_split(X, y, test_size=0.3, random_state=seed)\n    one = DecisionTreeClassifier(random_state=0).fit(a, c).score(b, d)\n    many = RandomForestClassifier(n_estimators=TREES, random_state=0).fit(a, c).score(b, d)\n    wins.append(many > one)\nprint(\"the forest won\", sum(wins), \"of\", len(wins))\n\nimportance = pd.Series(forest.feature_importances_, index=X.columns)\nprint(importance.sort_values(ascending=False).round(3))\nprint(forest.classes_)\nprint(forest.predict_proba(X_test[:4]).round(2))\n```\n\n```\nuv run ex56.py\n```\n\n## You should see\n\n```\ntree   train 1.000 test 0.870\nforest train 1.000 test 0.920\nthe forest won 8 of 10\nbill_depth_mm        0.359\nbody_mass_g          0.329\nbill_length_mm       0.208\nflipper_length_mm    0.105\ndtype: float64\n['female' 'male']\n[[0.89 0.11]\n [1.   0.  ]\n [0.   1.  ]\n [0.02 0.98]]\n```\n\nPaste your output under `## Ex 56 output`.\n\n**Each tree overfits in its own way, so their mistakes do not agree. Their right answers do.** The vote keeps what they agree on. `predict_proba` is close to the share of trees that voted each way.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `TREES` to `1`. Predict how many of the ten splits the forest wins now.\n2. Add a column that means nothing. Under `X = df[FEATURES]`, add `X[\"noise\"] = X[\"body_mass_g\"].sample(frac=1, random_state=0).values`. It is the body masses, shuffled, so each penguin gets some other penguin's mass. Predict whether its importance is 0.\n3. Change `TARGET` to `\"species\"`. Predict whether the forest still beats the tree on most splits.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Add `\"island\"` to `FEATURES`.\n2. Move the `forest.fit` line below the two `print` lines that follow it.\n\n## On your dataset\n\n```\ncp ex56.py ex56_mine.py\n```\n\nChange `FILE`, `FEATURES`, and `TARGET` in `ex56_mine.py`. If your target is a number, change the line that makes `y` to `y = df[TARGET] > df[TARGET].median()`, as in A34.\n\n```\nuv run ex56_mine.py\n```\n\nPaste the output under `## My forest`. Then finish this sentence: the forest beat the tree on (number) of ten splits, and the feature it used most is (feature).\n\n## Common Student Questions\n\n**Does importance say whether a feature raises or lowers the answer?** No. It says how much the trees used it. For the direction, look at the averages with `groupby`.\n\n**Is a forest always better than a tree?** Usually, on new rows. But you can read a tree, and nobody reads a hundred.\n\n**What is random about it?** Two things. Each tree gets its own random draw of the rows, and at each question it may look at only some of the columns.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex55.py ex56.py ex56_mine.py plots/ evidence/A36.md\n```\n\n```\ngit commit -m \"A36: ex55, ex56, and a forest on my data\"\n```\n\n```\ngit push -u origin a36\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A36.md`.\n\n**1.** Follow the penguin in your `ex55.py` output down the tree. Write each question, its number, and which way it went. Do you end at the same species the tree said?\n*How to get it:* start at the first line of the printed tree and use the four numbers under it.\n\n**2.** In Drill 2 of Ex 55 the tree had no limit. What were its train score and its number of leaves? In `ex56.py` the tree has no limit either. How far apart are its train and test scores, and what is that called?\n*How to get it:* read your Drill 2 paste, then the `tree` line of `ex56.py`.\n\n**3.** In Drill 2 of Ex 56, what importance did `noise` get, and was it the lowest? What does that tell you about a feature with a small importance in your own dataset?\n*How to get it:* read the importance list you pasted.",
  "titles": [
   [
    55,
    "Decision Trees"
   ],
   [
    56,
    "Random Forests"
   ]
  ],
  "grading": [
   [
    "`ex55.py` and `ex56.py` run and both outputs are pasted",
    3
   ],
   [
    "The forest on your dataset, with the sentence finished",
    2
   ],
   [
    "Study Drills and Break It",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 37,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A37.md`, in your repository.\n\n**If `evidence/A37.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A36 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a37\n```\n\n*You should see* `Switched to a new branch 'a37'`.\n\n## Ex 57 · Cross-Validation\n\nIn Ex 49 the test score moved by 0.13 depending on the split. Cross-validation uses that. It cuts the rows into five parts, called folds, and tests on each part once while training on the other four.\n\n## Type this\n\nMake `ex57.py`.\n\n```\n# ex57.py\nimport pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import KFold, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\n\nFEATURES = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\nTARGET = \"sex\"\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna()\nX = df[FEATURES]\ny = df[TARGET]\n\nfolds = KFold(n_splits=5, shuffle=True, random_state=0)\nfor train_rows, test_rows in folds.split(X):\n    print(len(train_rows), len(test_rows), test_rows[:6])\n\nmodels = {\n    \"tree\": DecisionTreeClassifier(random_state=0),\n    \"short tree\": DecisionTreeClassifier(max_depth=3, random_state=0),\n    \"forest\": RandomForestClassifier(random_state=0),\n}\nfor name, model in models.items():\n    scores = cross_val_score(model, X, y, cv=folds)\n    print(f\"{name:10} {scores.round(3)} average {scores.mean():.3f}\")\n```\n\n```\nuv run ex57.py\n```\n\n## You should see\n\n```\n266 67 [ 6  7 12 15 17 21]\n266 67 [ 1  5  8 20 27 29]\n266 67 [ 3  4 13 16 18 19]\n267 66 [ 0  2 10 11 14 23]\n267 66 [ 9 25 28 31 32 38]\ntree       [0.806 0.896 0.821 0.864 0.894] average 0.856\nshort tree [0.881 0.866 0.896 0.894 0.924] average 0.892\nforest     [0.925 0.91  0.836 0.939 0.939] average 0.910\n```\n\nPaste your output under `## Ex 57 output`.\n\n**Every row is in a test fold exactly once.** Five scores say more than one: the average is steadier, and the spread shows how much luck is in a single split. All three models get the same folds, so the comparison is fair.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `n_splits=5` to `n_splits=10`. Predict whether the lowest and highest scores of the forest get closer together or farther apart.\n2. The file is sorted by species. Change `TARGET` to `\"species\"` and `folds` to `KFold(n_splits=5)`, with no shuffle. Predict the last fold of the tree.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `n_splits=5` to `n_splits=1`.\n2. Change `n_splits=5` to `n_splits=500`.\n\n## Common Student Questions\n\n**Which of the five models do I keep?** None of them. Cross-validation measures the recipe. When you have picked one, fit it once more on all the train rows.\n\n**Five folds or ten?** Five is the usual choice. Ten takes twice as long and gives each fold fewer rows.\n\n## Ex 58 · Tuning\n\nA model's settings, such as `max_depth`, are not learned by `fit`. You choose them. `GridSearchCV` tries every pair you list and cross-validates each one.\n\n## Type this\n\nMake `ex58.py`.\n\n```\n# ex58.py\nimport pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV, train_test_split\n\nFILE = \"data/penguins.csv\"\nFEATURES = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\nTARGET = \"sex\"\nGRID = {\"max_depth\": [2, 4, 8], \"n_estimators\": [10, 100, 300]}\n\ndf = pd.read_csv(FILE).dropna(subset=FEATURES + [TARGET])\nX = df[FEATURES]\ny = df[TARGET]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\nsearch = GridSearchCV(RandomForestClassifier(random_state=0), GRID, cv=5)\nsearch.fit(X_train, y_train)\n\nresults = pd.DataFrame(search.cv_results_)\nprint(len(results), \"pairs,\", len(results) * 5, \"forests\")\nprint(results.pivot(index=\"param_max_depth\", columns=\"param_n_estimators\", values=\"mean_test_score\").round(3))\nprint(\"best pair\", search.best_params_)\nprint(f\"best cross-validated score {search.best_score_:.3f}\")\n\n# The test rows have not been used until this line.\nprint(f\"tuned forest on the test rows {search.score(X_test, y_test):.3f}\")\nplain = RandomForestClassifier(random_state=0)\nplain.fit(X_train, y_train)\nprint(f\"plain forest on the test rows {plain.score(X_test, y_test):.3f}\")\n```\n\nIt grows dozens of forests, so it takes several seconds, and longer on some laptops.\n\n```\nuv run ex58.py\n```\n\n## You should see\n\n```\n9 pairs, 45 forests\nparam_n_estimators    10     100    300\nparam_max_depth                        \n2                   0.854  0.872  0.872\n4                   0.880  0.889  0.889\n8                   0.871  0.906  0.893\nbest pair {'max_depth': 8, 'n_estimators': 100}\nbest cross-validated score 0.906\ntuned forest on the test rows 0.910\nplain forest on the test rows 0.920\n```\n\nPaste your output under `## Ex 58 output`.\n\n**Choose the settings with cross-validation on the train rows. Use the test rows once, at the end.** If you try nine pairs on the test rows and keep the best, the test rows helped you choose, and their score is no longer about something new.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `GRID` to `{\"max_depth\": [1, 2, 3], \"n_estimators\": [1, 3, 10]}`. Predict whether 10 trees beat 3 trees at every depth.\n2. Change `FEATURES` to `[\"bill_depth_mm\", \"body_mass_g\"]`, the two most important in Ex 56. Predict the tuned forest's test score.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. In `GRID`, change `\"max_depth\"` to `\"depth\"`.\n2. Delete the line `search.fit(X_train, y_train)`.\n\n## On your dataset\n\n```\ncp ex58.py ex58_mine.py\n```\n\nChange `FILE`, `FEATURES`, and `TARGET` in `ex58_mine.py`, the way you did for `ex56_mine.py`. If your file has more than 5,000 rows, add this line under the `read_csv` line, or the search takes too long:\n\n```\ndf = df.sample(5000, random_state=0)\n```\n\n```\nuv run ex58_mine.py\n```\n\nPaste the output under `## My search`. Then finish this sentence: tuning changed my test score from (plain) to (tuned), and I would keep (which one) because (reason).\n\n## Common Student Questions\n\n**The best pair is at the edge of my grid. Is that all right?** Try more values past that edge. The best one may be outside the grid.\n\n**Tuning made my score worse. Did I do it wrong?** Not if you followed the steps. A forest's own settings are already good, and a small difference on one set of test rows is luck.\n\n**Can I tune again after I see the test score?** Then the test rows are part of your choice. Decide what to try first, and look once.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex57.py ex58.py ex58_mine.py evidence/A37.md\n```\n\n```\ngit commit -m \"A37: ex57, ex58, and a search on my data\"\n```\n\n```\ngit push -u origin a37\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A37.md`.\n\n**1.** The forest has the best average. Which fold would make the `short tree` look better than the forest, and by how much? What would you have believed if that were your only split?\n*How to get it:* compare the last two rows of `ex57.py`, fold by fold.\n\n**2.** In Drill 2 of Ex 57, what was the tree's score on the last fold? What was in that fold, and why was it so much harder?\n*How to get it:* make the Drill 2 changes again, and print `y.iloc[test_rows].unique()` and `y.iloc[train_rows].value_counts()` inside the first loop.\n\n**3.** How many forests did the search grow, and how much did tuning change the test score? The test set has 100 penguins. How many penguins is that change, and is it enough to say one forest is better?\n*How to get it:* read the first line and the last two lines of `ex58.py`.",
  "titles": [
   [
    57,
    "Cross-Validation"
   ],
   [
    58,
    "Tuning"
   ]
  ],
  "grading": [
   [
    "`ex57.py` and `ex58.py` run and both outputs are pasted",
    3
   ],
   [
    "The search on your dataset, with the sentence finished",
    2
   ],
   [
    "Study Drills and Break It",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 35,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A35.md`, in your repository.\n\n**If `evidence/A35.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A37 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a35\n```\n\n*You should see* `Switched to a new branch 'a35'`.\n\n## Ex 54 · Nearest Neighbors in scikit-learn\n\nYou wrote nearest neighbors by hand in Ex 35. Here it is two lines, so there is time for a question you could not ask before: how many neighbors should vote?\n\n## Type this\n\nMake `ex54.py`.\n\n```\n# ex54.py\nimport matplotlib.pyplot as plt\nimport pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\n\nFEATURES = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\nTARGET = \"species\"\nSHOW = [1, 3, 5, 10, 25]\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna()\nX_train, X_test, y_train, y_test = train_test_split(df[FEATURES], df[TARGET], test_size=0.3, random_state=0)\nscaler = StandardScaler().fit(X_train)\ntrain_scaled, test_scaled = scaler.transform(X_train), scaler.transform(X_test)\n\nraw, scaled = [], []\nfor k in range(1, 26):\n    model = KNeighborsClassifier(n_neighbors=k)\n    raw.append(model.fit(X_train, y_train).score(X_test, y_test))\n    scaled.append(model.fit(train_scaled, y_train).score(test_scaled, y_test))\n\nprint(\" k   raw scaled\")\nfor k in SHOW:\n    print(f\"{k:2} {raw[k - 1]:5.2f} {scaled[k - 1]:6.2f}\")\n\nplt.plot(range(1, 26), raw, label=\"raw\")\nplt.plot(range(1, 26), scaled, label=\"scaled\")\nplt.xlabel(\"neighbors that vote\")\nplt.ylabel(\"test accuracy\")\nplt.legend()\nplt.savefig(\"plots/ex54_k.png\")\n```\n\n```\nuv run ex54.py\n```\n\n## You should see\n\n```\n k   raw scaled\n 1  0.87   0.98\n 3  0.87   1.00\n 5  0.85   1.00\n10  0.81   1.00\n25  0.79   0.99\n```\n\nOpen `plots/ex54_k.png`. Each line is 25 models.\n\nPaste your output under `## Ex 54 output`.\n\n**Nearest neighbors measures distance, so the units matter.** A penguin's mass is in the thousands and its bill is under 60, so without scaling the mass decides who is near. A tree does not care about units. Nearest neighbors does.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `TARGET` to `\"sex\"`. Predict whether scaling still helps.\n2. Change `range(1, 26)` to `range(1, 234)` in all three places, and `SHOW` to `[1, 25, 100, 150, 233]`. There are 233 train penguins. Predict the scaled score when all 233 vote.\n3. Take `\"body_mass_g\"` out of `FEATURES`. Predict whether the raw scores go up or down.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `range(1, 26)` to `range(0, 26)` in the `for` line that makes the models.\n2. Take `.dropna()` off the `read_csv` line. Paste the line that starts with `ValueError`.\n\n## Common Student Questions\n\n**Why is the scaler fit on the train rows only?** The test rows stand for penguins nobody has measured yet. Their averages cannot be known in advance.\n\n**What does `fit` do here? Nothing is learned.** It keeps the train rows. All the work is in `predict`, which looks for the nearest ones.\n\n**What happens in a tie?** With 2 neighbors that disagree, scikit-learn takes the class that comes first in `classes_`. An odd number avoids most ties between two classes.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex54.py plots/ evidence/A35.md\n```\n\n```\ngit commit -m \"A35: ex54\"\n```\n\n```\ngit push -u origin a35\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A35.md`.\n\n**1.** In the picture, which line is higher at every k, and what happens to the other one as k grows?\n*How to get it:* open `plots/ex54_k.png`, or read the two columns of your output.\n\n**2.** In Drill 2, all 233 train penguins vote on every answer. What does the model say for every test penguin, and why is the score still not 0?\n*How to get it:* add `print(y_train.value_counts())` at the bottom.\n\n**3.** Your Ex 35 also scaled the measurements. What did it do about that, and which line of `ex54.py` does the same job?\n*How to get it:* open `ex35.py` and look for the mean and the standard deviation.",
  "titles": [
   [
    54,
    "Nearest Neighbors in scikit-learn"
   ]
  ],
  "grading": [
   [
    "The program runs and its output is pasted",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    2
   ],
   [
    "Break It lines pasted",
    1
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 39,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A39.md`, in your repository.\n\n**If `evidence/A39.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A35 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a39\n```\n\n*You should see* `Switched to a new branch 'a39'`.\n\n## Ex 60 · Pipelines\n\nReal rows have blanks, words, and numbers in different units. A pipeline does every repair in order and then fits the model, all from one `fit`.\n\n## Type this\n\nMake `ex60.py`.\n\n```\n# ex60.py\nimport pandas as pd\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score, train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nNUMBERS = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\nCATEGORIES = [\"species\", \"island\"]\nTARGET = \"sex\"\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna(subset=[TARGET])\ndf.loc[df.index[::10], \"body_mass_g\"] = None  # every tenth penguin was not weighed\nX_train, X_test, y_train, y_test = train_test_split(df[NUMBERS + CATEGORIES], df[TARGET], test_size=0.3, random_state=0)\nprint(\"blanks in train:\", X_train.isna().sum().sum(), \"in test:\", X_test.isna().sum().sum())\n\nnumbers = make_pipeline(SimpleImputer(strategy=\"median\"), StandardScaler())\ncolumns = ColumnTransformer([\n    (\"numbers\", numbers, NUMBERS),\n    (\"words\", OneHotEncoder(handle_unknown=\"ignore\"), CATEGORIES),\n])\nmodel = make_pipeline(columns, LogisticRegression())\nmodel.fit(X_train, y_train)\n\nprint(X_train.shape[1], \"columns in,\", columns.transform(X_train).shape[1], \"columns out\")\nprint(columns.get_feature_names_out().tolist())\nfilled = columns.named_transformers_[\"numbers\"][0].statistics_\nprint(\"a blank mass becomes\", filled[3])\nprint(f\"train {model.score(X_train, y_train):.3f} test {model.score(X_test, y_test):.3f}\")\nprint(\"five folds\", cross_val_score(model, X_train, y_train, cv=5).round(3))\n\n# A penguin nobody weighed, from an island that is not in the file.\nnew = pd.DataFrame([[45.0, 18.0, 200, None, \"Gentoo\", \"Deception\"]], columns=NUMBERS + CATEGORIES)\nprint(model.predict(new)[0], model.predict_proba(new).round(2))\n```\n\n```\nuv run ex60.py\n```\n\n## You should see\n\n```\nblanks in train: 24 in test: 10\n6 columns in, 10 columns out\n['numbers__bill_length_mm', 'numbers__bill_depth_mm', 'numbers__flipper_length_mm', 'numbers__body_mass_g', 'words__species_Adelie', 'words__species_Chinstrap', 'words__species_Gentoo', 'words__island_Biscoe', 'words__island_Dream', 'words__island_Torgersen']\na blank mass becomes 4075.0\ntrain 0.910 test 0.910\nfive folds [0.872 0.851 0.872 0.913 0.913]\nmale [[0.29 0.71]]\n```\n\nPaste your output under `## Ex 60 output`.\n\n**Everything a pipeline learns, it learns from the rows given to `fit`.** The median, the means, and the list of islands all come from the train rows. In cross-validation they are learned again for every fold, so no fold sees its own answers early.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `CATEGORIES` to `[\"species\"]`, and take `\"Deception\"` out of the `new` line. Predict how many columns come out.\n2. Change `strategy=\"median\"` to `strategy=\"mean\"`. Predict whether the test score changes.\n3. Add `print(model[-1].coef_.round(2))` at the bottom. `model[-1]` is the last step. Predict how many numbers it prints.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Take out `SimpleImputer(strategy=\"median\"), `. Paste the line that starts with `ValueError`.\n2. Take out `handle_unknown=\"ignore\"`. Paste the last line.\n\n## Common Student Questions\n\n**Why not fill the blanks in pandas first?** You could, but you would use the whole file, test rows included. You would also have to remember to do the same to every new row.\n\n**Why the median and not 0?** A penguin that weighs 0 grams would pull the model. The median is an ordinary penguin.\n\n**What are `numbers__` and `words__` in the names?** The names you gave the two parts of the `ColumnTransformer`, and then the column.\n\n## Ex 61 · A Baseline on Your Dataset\n\nEverything from here to the showcase uses your dataset. `mydata.py` holds it, so every later program can start with `from mydata import`. First you run it on the cars, to see it work.\n\n## Type this first\n\nMake `mydata.py`. It prints nothing by itself.\n\n```\n# mydata.py\nimport pandas as pd\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.model_selection import cross_val_score, train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nFILE = \"data/mpg.csv\"\nTARGET = \"mpg\"\nNUMBERS = [\"cylinders\", \"displacement\", \"horsepower\", \"weight\", \"acceleration\", \"model_year\"]\nCATEGORIES = [\"origin\"]\nMETRIC = \"neg_mean_absolute_error\"\n\ndf = pd.read_csv(FILE).dropna(subset=[TARGET])\nif len(df) > 5000:\n    df = df.sample(5000, random_state=0)\nX = df[NUMBERS + CATEGORIES]\ny = df[TARGET]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)\n\ndef prepare(model, numbers=NUMBERS, categories=CATEGORIES):\n    \"\"\"Put the repairs in front of a model.\"\"\"\n    fix_numbers = make_pipeline(SimpleImputer(strategy=\"median\"), StandardScaler())\n    fix_words = make_pipeline(SimpleImputer(strategy=\"most_frequent\"), OneHotEncoder(handle_unknown=\"ignore\"))\n    columns = ColumnTransformer([(\"numbers\", fix_numbers, numbers), (\"words\", fix_words, categories)])\n    return make_pipeline(columns, model)\n\ndef scores(model):\n    \"\"\"Five cross-validated scores on the train rows.\"\"\"\n    return abs(cross_val_score(model, X_train, y_train, cv=5, scoring=METRIC))\n```\n\n## Type this second\n\nMake `ex61.py`.\n\n```\n# ex61.py\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\n\nfrom mydata import METRIC, TARGET, X_test, X_train, prepare, scores\n\nprint(\"predict\", TARGET, \"scored by\", METRIC)\nprint(len(X_train), \"train rows,\", len(X_test), \"test rows put away\")\nfor name, model in [(\"simplest guess\", DummyRegressor()), (\"first model\", LinearRegression())]:\n    five = scores(prepare(model))\n    print(f\"{name:14} {five.mean():.3f}  lowest {five.min():.3f} highest {five.max():.3f}\")\n```\n\n```\nuv run ex61.py\n```\n\n## You should see\n\n```\npredict mpg scored by neg_mean_absolute_error\n318 train rows, 80 test rows put away\nsimplest guess 6.511  lowest 6.245 highest 6.867\nfirst model    2.539  lowest 2.093 highest 2.777\n```\n\n**A baseline is the score of a model that does not look.** `DummyRegressor` always answers the average mileage. A model that cannot beat it has learned nothing.\n\n## Now your dataset\n\n1. In `mydata.py`, change `FILE` and `TARGET`.\n2. Change `NUMBERS` to your number columns. Leave out the target, and leave out ID numbers and row numbers.\n3. Change `CATEGORIES` to your columns of words that have fewer than about 20 different values. Leave out names. If you have none, write `CATEGORIES = []`.\n4. Change `METRIC` with this table.\n\n| Your target is | Change `METRIC` to | It means | Better is |\n|---|---|---|---|\n| a number | `\"neg_mean_absolute_error\"` | the typical miss, in the units of the target | lower |\n| a category | `\"accuracy\"` | the share of right answers | higher |\n\n**If your target is a category,** also change `ex61.py`: `DummyRegressor` becomes `DummyClassifier`, and `LinearRegression` becomes `LogisticRegression`, in the `import` lines and in the `for` line. Write `LogisticRegression(max_iter=1000)` in the `for` line.\n\n```\nuv run ex61.py\n```\n\nPaste the output under `## My baseline`. Then finish this sentence: always guessing scores (number), my first model scores (number), so the columns tell it (something, or nothing) about (target).\n\n*If it broke:*\n\n- `KeyError` and a list of names means a column is spelled wrong. Copy the names from section 2 of your Ex 45 output.\n- `Cannot use median strategy with non-numeric data` means a column of words is in `NUMBERS`. Move it to `CATEGORIES`, or clean it with Ex 39.\n- `Unknown label type: continuous` means your target is a number and the model is for a category. `could not convert string to float` is the opposite.\n- A score of `nan` means `METRIC` is for the other kind of target.\n\n## Common Student Questions\n\n**Why does `scores` use `abs`?** scikit-learn makes every score higher for better, so it makes a miss negative. `abs` turns it back into a miss.\n\n**When do I use the test rows?** Once, in Project 4. Until then every score comes from cross-validation on the train rows.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex60.py ex61.py mydata.py evidence/A39.md\n```\n\n```\ngit commit -m \"A39: ex60, ex61, and a baseline on my data\"\n```\n\n```\ngit push -u origin a39\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A39.md`.\n\n**1.** In `ex60.py`, 6 columns went in and more came out. Which columns turned into several, and how many did each make?\n*How to get it:* count the names that start with `words__` in your output.\n\n**2.** A blank mass was filled with the number in your output. Which penguins was it computed from, and why not from all of them?\n*How to get it:* read the `model.fit` line and look at what it is given.\n\n**3.** Look at the lowest and highest of the five scores of your first model on your own dataset. Is every one of the five better than the average of the simplest guess?\n*How to get it:* read the last two lines of your `## My baseline` output.",
  "titles": [
   [
    60,
    "Pipelines"
   ],
   [
    61,
    "A Baseline on Your Dataset"
   ]
  ],
  "grading": [
   [
    "`ex60.py` and `ex61.py` run and both outputs are pasted",
    3
   ],
   [
    "The baseline on your dataset, with the sentence finished",
    2
   ],
   [
    "Study Drills and Break It",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 42,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A42.md`, in your repository.\n\n**If `evidence/A42.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A39 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a42\n```\n\n*You should see* `Switched to a new branch 'a42'`.\n\n## Ex 65 · A Spam Filter\n\nIn Ex 64 you turned twelve messages into counts by hand. `data/sms.csv` has 1,588 real text messages from the early 2000s, and each one is labeled `spam` or `ham`. Ham means not spam.\n\n## Type this\n\nMake `ex65.py`.\n\n```\n# ex65.py\nimport pandas as pd\nfrom sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.metrics import confusion_matrix\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import make_pipeline\n\ndf = pd.read_csv(\"data/sms.csv\")\nprint(df[\"label\"].value_counts().to_dict())\nX_train, X_test, y_train, y_test = train_test_split(df[\"message\"], df[\"label\"], test_size=0.25, random_state=0)\n\nmodel = make_pipeline(CountVectorizer(), MultinomialNB())\nmodel.fit(X_train, y_train)\npredicted = model.predict(X_test)\nprint(f\"always ham {(y_test == 'ham').mean():.3f} model {model.score(X_test, y_test):.3f}\")\nprint(pd.DataFrame(confusion_matrix(y_test, predicted), index=[\"is ham\", \"is spam\"], columns=[\"says ham\", \"says spam\"]))\n\n# How much more common is each word in spam than in ham?\nwords = model[0].get_feature_names_out()\npush = pd.Series(model[1].feature_log_prob_[1] - model[1].feature_log_prob_[0], index=words)\nprint(\"toward spam:\", push.nlargest(10).index.tolist())\nprint(\"toward ham: \", push.nsmallest(10).index.tolist())\n\nfor message in [\"Congratulations! Claim your free prize now\", \"are you coming to practice\", \"free at lunch?\"]:\n    print(f\"{model.predict_proba([message])[0, 1]:.3f} {message}\")\n```\n\n```\nuv run ex65.py\n```\n\n## You should see\n\n```\n{'ham': 1200, 'spam': 388}\nalways ham 0.778 model 0.972\n         says ham  says spam\nis ham        304          5\nis spam         6         82\ntoward spam: ['claim', 'prize', 'www', 'cash', 'urgent', 'contact', 'mobile', '500', 'guaranteed', 'nokia']\ntoward ham:  ['me', 'how', 'its', 'come', 'going', 'lor', 'my', 'da', 'he', 'day']\n1.000 Congratulations! Claim your free prize now\n0.018 are you coming to practice\n0.085 free at lunch?\n```\n\nPaste your output under `## Ex 65 output`.\n\n**Naive Bayes gives every word a push toward spam or toward ham and adds the pushes up.** It is called naive because it treats each word as if the others were not there.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Write a message of your own that you think will fool the filter, spam that looks like ham. Add it to the list in the `for` line. Predict its number.\n2. Add `print(model.predict_proba([\"xylophone\"])[0].round(3))` at the bottom. The word is not in the file. Predict the two numbers.\n3. Change `CountVectorizer()` to `CountVectorizer(ngram_range=(1, 2))`, so pairs of words count too. Predict whether more spam gets caught.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. In the last line, change `[message]` to `message`. Paste the line that starts with `ValueError`.\n2. Take `CountVectorizer(), ` out of the pipeline. Paste the line that starts with `ValueError`.\n\n## Common Student Questions\n\n**Which mistake is worse, a missed spam or a blocked friend?** You decide. Most filters are set to block fewer friends and let some spam through.\n\n**Where are these messages from?** The SMS Spam Collection, by Almeida and Hidalgo, in the UCI repository. This file is a part of it. Messages that do not belong in a classroom were taken out.\n\n**Would this work on spam today?** Not well. Nobody offers you a ringtone now. A filter has to be trained again as spam changes.\n\n## Ex 66 · How Models Lie\n\nThree experiments, each with a result that looks good. All three are broken. Type them, read the claims, and find what is wrong before you do the drills.\n\n## Type this\n\nMake `ex66.py`.\n\n```\n# ex66.py\nimport numpy as np\nimport pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeRegressor\n\ncars = pd.read_csv(\"data/mpg.csv\").dropna()\n\n# Experiment 1. Predict mileage from what is on the spec sheet.\ncars[\"fuel_for_100_miles\"] = (100 / cars[\"mpg\"]).round(2)\nFEATURES = [\"weight\", \"horsepower\", \"fuel_for_100_miles\"]\nX_train, X_test, y_train, y_test = train_test_split(cars[FEATURES], cars[\"mpg\"], random_state=0)\ntree = DecisionTreeRegressor(random_state=0).fit(X_train, y_train)\nprint(f\"1. R squared on test rows: {tree.score(X_test, y_test):.3f}\")\n\n# Experiment 2. Predict coin flips from five random numbers.\nrng = np.random.default_rng(0)\nX = rng.normal(size=(2200, 5))\nflips = rng.integers(0, 2, size=2200)\nbest = 0\nfor seed in range(200):\n    forest = RandomForestClassifier(n_estimators=3, random_state=seed).fit(X[:150], flips[:150])\n    score = forest.score(X[150:200], flips[150:200])\n    if score > best:\n        best, winner = score, forest\nprint(f\"2. Accuracy on 50 test flips: {best:.2f}\")\n\n# Experiment 3. Find the cars that get 37 miles per gallon or more.\ntarget = cars[\"mpg\"] >= 37\nX_train, X_test, y_train, y_test = train_test_split(cars[[\"acceleration\"]], target, random_state=0)\nfinder = LogisticRegression().fit(X_train, y_train)\nprint(f\"3. Accuracy on test rows: {finder.score(X_test, y_test):.3f}\")\n```\n\n```\nuv run ex66.py\n```\n\n## You should see\n\n```\n1. R squared on test rows: 0.994\n2. Accuracy on 50 test flips: 0.64\n3. Accuracy on test rows: 0.939\n```\n\nWrite what is wrong with each one under `## Ex 66 what is wrong`. Do it before the drills, because the drills show the answers.\n\nPaste your output under `## Ex 66 output`.\n\n**A score is only as honest as the way it was made.** When a result is better than you expected, look for these three before you celebrate.\n\n## Study Drills\n\nEach drill uncovers one lie. Write your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Experiment 1. Take `\"fuel_for_100_miles\"` out of `FEATURES`. Predict the new R squared.\n2. Experiment 2. Add `print(winner.score(X[200:], flips[200:]))` at the bottom. It tests the winner on 2,000 flips that nobody has used. Predict the accuracy.\n3. Experiment 3. Add `print(recall_score(y_test, finder.predict(X_test)), y_test.sum())` at the bottom. Predict how many of the high mileage cars it finds.\n\n## Common Student Questions\n\n**How would I notice a leaked column in my own data?** Ask when each column is known. If it is filled in after the thing you want to predict, or worked out from it, take it out.\n\n**Is trying many models cheating?** No. Choosing with the test rows is. Choose with cross-validation on the train rows, and use the test rows once.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex65.py ex66.py evidence/A42.md\n```\n\n```\ngit commit -m \"A42: ex65 and ex66\"\n```\n\n```\ngit push -u origin a42\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A42.md`.\n\n**1.** In the table from `ex65.py`, how many friends' messages were called spam, and how much spam got through? Which kind of mistake would you rather have?\n*How to get it:* read the two numbers that are not on the diagonal of the table.\n\n**2.** Your third message, \"free at lunch?\", has the word `free` in it. What number did it get? What does the number become when you add the word `prize`?\n*How to get it:* read the last line of your output, then change the message to `free at lunch? prize` and run it.\n\n**3.** Which of the three lies is most likely to happen with your own dataset? Name the column, the step, or the class that could cause it.\n*How to get it:* read `NUMBERS`, `CATEGORIES`, and `TARGET` in `mydata.py`.",
  "titles": [
   [
    65,
    "A Spam Filter"
   ],
   [
    66,
    "How Models Lie"
   ]
  ],
  "grading": [
   [
    "`ex65.py` and `ex66.py` run and both outputs are pasted",
    3
   ],
   [
    "What is wrong with each experiment, written before the drills",
    2
   ],
   [
    "Study Drills and Break It",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 43,
  "unit": 4,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A43.md`, in your repository.\n\n**If `evidence/A43.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A42 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a43\n```\n\n*You should see* `Switched to a new branch 'a43'`.\n\n## Ex 67 · Who Does the Model Fail?\n\nOne accuracy covers everyone at once. It can hide a group the model gets wrong much more often than the rest.\n\n## Type this\n\nMake `ex67.py`.\n\n```\n# ex67.py\nimport pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import KFold, cross_val_predict\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nFEATURES = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna()\nX = pd.get_dummies(df[FEATURES])\nfolds = KFold(n_splits=5, shuffle=True, random_state=0)\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\n\n# Every penguin is predicted once, by a model that never saw it.\ndf[\"predicted\"] = cross_val_predict(model, X, df[\"sex\"], cv=folds)\ndf[\"wrong\"] = df[\"predicted\"] != df[\"sex\"]\nprint(f\"accuracy {1 - df['wrong'].mean():.3f}\")\n\nfor group in [\"species\", \"sex\", [\"species\", \"sex\"]]:\n    table = df.groupby(group)[\"wrong\"].agg([\"size\", \"sum\", \"mean\"]).round(3)\n    table.columns = [\"penguins\", \"wrong\", \"error rate\"]\n    print(table)\n```\n\n```\nuv run ex67.py\n```\n\n## You should see\n\n```\naccuracy 0.892\n           penguins  wrong  error rate\nspecies                               \nAdelie          146     17       0.116\nChinstrap        68     10       0.147\nGentoo          119      9       0.076\n        penguins  wrong  error rate\nsex                                \nfemale       165     18       0.109\nmale         168     18       0.107\n                  penguins  wrong  error rate\nspecies   sex                                \nAdelie    female        73      5       0.068\n          male          73     12       0.164\nChinstrap female        34      8       0.235\n          male          34      2       0.059\nGentoo    female        58      5       0.086\n          male          61      4       0.066\n```\n\nPaste your output under `## Ex 67 output`.\n\n**The model looks fine overall and fails one small group.** It was never told the species, so it judges a small kind of penguin by rules that fit the others. When models judge people, a gap like this is not a detail.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `df[FEATURES]` to `df[FEATURES + [\"species\"]]`. Now the model knows the species. Predict which group changes most.\n2. Change `[\"species\", \"sex\", [\"species\", \"sex\"]]` to `[\"island\", \"year\"]`. Predict whether one island is much worse than the others.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Change `[\"species\", \"sex\", [\"species\", \"sex\"]]` to `[\"color\"]`.\n\n## Common Student Questions\n\n**Is a group of 34 enough to judge?** It is enough to look closer. One penguin moves its error rate by 3 points, so a small difference between small groups can be luck.\n\n**Should a model be told the group?** It helped here. With people it depends on the group, on the law, and on what the model decides. Ask before you add such a column.\n\n## Ex 68 · Save It and Ship It\n\nTraining happens once. Predicting happens whenever someone asks. So they are two programs, with a file between them.\n\n## Type this first\n\nMake `ex68.py`. It trains the model and saves it.\n\n```\n# ex68.py\nimport joblib\nimport pandas as pd\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nFEATURES = [\"horsepower\", \"weight\", \"model_year\"]\n\ncars = pd.read_csv(\"data/mpg.csv\").dropna()\nmodel = make_pipeline(StandardScaler(), RandomForestRegressor(random_state=0))\nmodel.fit(cars[FEATURES], cars[\"mpg\"])\njoblib.dump(model, \"cars.joblib\")\nprint(\"trained on\", len(cars), \"cars and saved\")\n```\n\n## Type this second\n\nMake `predict_car.py`. It loads the model and answers.\n\n```\n# predict_car.py\nimport sys\n\nimport joblib\nimport pandas as pd\n\nFEATURES = [\"horsepower\", \"weight\", \"model_year\"]\n\nif len(sys.argv) != 4:\n    print(\"Usage: uv run predict_car.py horsepower weight model_year\")\n    sys.exit(1)\n\nmodel = joblib.load(\"cars.joblib\")\ncar = pd.DataFrame([[float(x) for x in sys.argv[1:]]], columns=FEATURES)\nprint(f\"{model.predict(car)[0]:.1f} miles per gallon\")\n```\n\n## Run them in the wrong order\n\n```\nuv run predict_car.py 130 3500 70\n```\n\n*You should see* an error, because there is no model yet. Paste the last line under `## Ex 68 output`.\n\n## Now in the right order\n\n```\nuv run ex68.py\n```\n\n```\nuv run predict_car.py 130 3500 70\n```\n\n## You should see\n\n```\ntrained on 392 cars and saved\n17.6 miles per gallon\n```\n\nPaste both lines under `## Ex 68 output`.\n\n**The saved file holds the whole pipeline.** The scaler's means went into it with the forest, so `predict_car.py` does not have to know that scaling exists.\n\n## Keep the model out of Git\n\n```\necho \"*.joblib\" >> .gitignore\n```\n\n```\ngit status --short\n```\n\n*You should see* `.gitignore` and your two programs, and not `cars.joblib`. Anyone can make that file again by running `ex68.py`.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed.\n\n1. `uv run predict_car.py 65 2000 82`\n2. The same car, built in 1970: `uv run predict_car.py 65 2000 70`\n3. A car from 2027: `uv run predict_car.py 65 2000 2027`. The model has only seen cars from 1970 to 1982. Predict whether it complains.\n4. `uv run predict_car.py 900 9000 70`\n\n## Break It\n\nRun each one and paste the last line.\n\n1. `uv run predict_car.py 130 3500`\n2. `uv run predict_car.py fast 3500 70`\n\n## Common Student Questions\n\n**Can I send someone the `.joblib` file?** Yes, but only open one from a person you trust. Loading it can run code.\n\n**Why does it train on all the cars, with no test rows?** The testing is finished by now. The model you ship should learn from every row you have.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add .gitignore ex67.py ex68.py predict_car.py evidence/A43.md\n```\n\n```\ngit commit -m \"A43: ex67 and ex68\"\n```\n\n```\ngit push -u origin a43\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A43.md`.\n\n**1.** Which species and sex has the highest error rate, and how does it compare with the overall error rate? Would you have found it from the accuracy alone?\n*How to get it:* read the last table of your `ex67.py` output, and subtract the accuracy from 1.\n\n**2.** In Drill 3 of Ex 68, what did the model say about a car from 2027? Compare it with Drill 1, the same car from 1982. Why did it not warn you?\n*How to get it:* read the two lines you pasted.\n\n**3.** Which column of your own dataset would you use to check whether the model fails one group? Why that one?\n*How to get it:* read the names in `CATEGORIES` in `mydata.py`, and pick one where a mistake would matter. If you have none, pick a number column to split at its median.",
  "titles": [
   [
    67,
    "Who Does the Model Fail?"
   ],
   [
    68,
    "Save It and Ship It"
   ]
  ],
  "grading": [
   [
    "`ex67.py`, `ex68.py`, and `predict_car.py` run and their outputs are pasted",
    4
   ],
   [
    "Study Drills and Break It",
    3
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 46,
  "unit": 5,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A46.md`, in your repository.\n\n**If `evidence/A46.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A43 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a46\n```\n\n*You should see* `Switched to a new branch 'a46'`.\n\n## Project 1 · Question and Baseline\n\nThe project has five parts, one for each class, and then the showcase. Everything is about your dataset. The outputs shown here are from the cars, so that you can see the shape.\n\n## Step A. Write the question\n\nMake a file named `PROJECT.md` in the top folder. Type this into it.\n\n```\n# A title for your project\n\n## Question\n\nGiven (the columns), predict (the target), so that (who would use it, and for what).\n\n## Data\n\nWhere the file came from, how many rows it has, and what one row is.\n\n## Score\n\nHow the model is scored, why that fits, and the score to beat.\n\n## Features\n\n## Model\n\n## Mistakes\n```\n\nFill in **Question** and **Data**. Take your question from `evidence/A29.md` and make it better. *\"Given a car's weight, power, and year, predict its mileage, so that a buyer can check an ad\"* is a question. *\"Predict mpg\"* is not.\n\n## Step B. Choose the score\n\n| Your target | `METRIC` in `mydata.py` | Use it when |\n|---|---|---|\n| a number | `\"neg_mean_absolute_error\"` | always, for this project |\n| a category | `\"accuracy\"` | the classes are about the same size |\n| a category | `\"balanced_accuracy\"` | one class is more than about 70 percent of the rows |\n\nBalanced accuracy is the average of the recall of each class, so always giving the same answer cannot score well. It would have caught the third lie in Ex 66.\n\n## Step C. Type this\n\nMake `project1.py`.\n\n```\n# project1.py\nfrom sklearn.dummy import DummyClassifier, DummyRegressor\nfrom sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor\n\nfrom mydata import CATEGORIES, METRIC, NUMBERS, TARGET, X_test, X_train, prepare, scores, y_train\n\nNUMBER_TARGET = METRIC == \"neg_mean_absolute_error\"\nif NUMBER_TARGET:\n    guess, tree = DummyRegressor(), DecisionTreeRegressor(max_depth=3, random_state=0)\n    print(y_train.describe().round(2))\nelse:\n    guess, tree = DummyClassifier(), DecisionTreeClassifier(max_depth=3, random_state=0)\n    print(y_train.value_counts(normalize=True).round(3))\n\nprint(len(X_train), \"train rows,\", len(X_test), \"test rows\")\nprint(f\"score to beat {scores(prepare(guess)).mean():.3f}\")\n\nprint(\"one column at a time:\")\nalone = {}\nfor column in NUMBERS + CATEGORIES:\n    numbers = [column] if column in NUMBERS else []\n    words = [column] if column in CATEGORIES else []\n    alone[column] = scores(prepare(tree, numbers, words)).mean()\nfor column in sorted(alone, key=alone.get, reverse=not NUMBER_TARGET):\n    print(f\"{alone[column]:8.3f} {column}\")\n```\n\n```\nuv run project1.py\n```\n\n*You should see,* for the cars:\n\n```\ncount    318.00\nmean      23.57\nstd        7.78\nmin        9.00\n25%       17.50\n50%       23.00\n75%       29.00\nmax       46.60\nName: mpg, dtype: float64\n318 train rows, 80 test rows\nscore to beat 6.511\none column at a time:\n   3.144 horsepower\n   3.265 weight\n   3.302 displacement\n   3.603 cylinders\n   5.067 origin\n   5.171 model_year\n   5.686 acceleration\n```\n\nPaste yours under `## Project 1 output`.\n\n**The last list scores a small tree that sees one column and nothing else.** The best column is first.\n\n## Step D. Look for a leak\n\nA column that is nearly perfect by itself is a warning, not good news. Ask one question about each of your top three columns: would I know this before I know the target? If the answer is no, take it out of `mydata.py` and run `project1.py` again.\n\n## Step E. Write down the score to beat\n\nFill in **Score** in `PROJECT.md`, with your number.\n\n*If it broke:*\n\n- `KeyError` means a column name in `mydata.py` is spelled wrong.\n- A warning about `The least populated class in y` means a class has fewer than 5 rows. Drop its rows under the `df =` line in `mydata.py`: `df = df[df[TARGET] != \"the small class\"]`.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add PROJECT.md project1.py mydata.py evidence/A46.md\n```\n\n```\ngit commit -m \"A46: question, score, and baseline\"\n```\n\n```\ngit push -u origin a46\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A46.md`.\n\n**1.** Say your score to beat in a full sentence, with units or percent, to someone who has not taken this course. What would a model that scores exactly that be doing?\n*How to get it:* read the `score to beat` line of your output.\n\n**2.** Which single column does best alone, and how far is it past the score to beat? Did you expect that one?\n*How to get it:* read the first line of the list and the `score to beat` line.\n\n**3.** Is any column alone no better than the score to beat? Does that mean it is useless?\n*How to get it:* compare the bottom of the list with the `score to beat` line.",
  "titles": [
   [
    null,
    "Project 1, Question and Baseline"
   ]
  ],
  "grading": [
   [
    "`PROJECT.md` has the question, with a user, and the data",
    3
   ],
   [
    "`project1.py` runs on your dataset and its output is pasted",
    2
   ],
   [
    "The top three columns checked for leaks",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 47,
  "unit": 5,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A47.md`, in your repository.\n\n**If `evidence/A47.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A46 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a47\n```\n\n*You should see* `Switched to a new branch 'a47'`.\n\n## Project 2 · Features\n\nToday you find out which columns earn their place, and you make one new column of your own.\n\n## Type this\n\nMake `project2.py`.\n\n```\n# project2.py\nfrom sklearn.ensemble import RandomForestClassifier, RandomForestRegressor\n\nfrom mydata import CATEGORIES, METRIC, NUMBERS, prepare, scores\n\nif METRIC == \"neg_mean_absolute_error\":\n    forest = RandomForestRegressor(n_estimators=50, random_state=0)\nelse:\n    forest = RandomForestClassifier(n_estimators=50, random_state=0)\n\neverything = scores(prepare(forest)).mean()\nprint(f\"{everything:8.3f} with every column\")\nfor column in NUMBERS + CATEGORIES:\n    numbers = [c for c in NUMBERS if c != column]\n    words = [c for c in CATEGORIES if c != column]\n    without = scores(prepare(forest, numbers, words)).mean()\n    print(f\"{without:8.3f} without {column}\")\n```\n\n```\nuv run project2.py\n```\n\n*You should see,* for the cars:\n\n```\n   2.067 with every column\n   2.049 without cylinders\n   2.145 without displacement\n   2.025 without horsepower\n   2.101 without weight\n   2.006 without acceleration\n   2.759 without model_year\n   2.083 without origin\n```\n\nOn a Mac, a score from the forest can differ from these by about 0.02.\n\nPaste yours under `## Before the new column`.\n\n**Each line is a forest trained without one column.** If the score gets worse without it, the forest was using it. For the cars, `model_year` is the one that matters most. The others can cover for each other.\n\n## Make a new column\n\nThink of one column that says something the others do not say directly.\n\n| Idea | Example |\n|---|---|\n| a ratio | weight for each horsepower |\n| a difference | goals scored minus goals allowed |\n| a yes or no | is it a weekend |\n| a part of a date or a word | the month, or the length of a title |\n\n1. Write what you expect it to do in the evidence file.\n2. Add one line to `mydata.py`, above the line that starts with `X =`. For the cars it was this:\n\n```\ndf[\"pounds_per_horsepower\"] = df[\"weight\"] / df[\"horsepower\"]\n```\n\n3. Add its name to `NUMBERS`, or to `CATEGORIES` if it is a word.\n4. Run `project2.py` again and paste the output under `## After the new column`.\n\nFor the cars, the score went from 2.067 to 2.071. **The new column did nothing,** because the forest already had both of its parts. That is a common result, and it is worth writing down.\n\n*If it broke:* `Input X contains infinity` means you divided by 0. Add 1 to the bottom of the fraction.\n\n## Decide\n\nKeep a column only if you can say why. Take out any column that makes the score better when it is gone and that you cannot defend. Then fill in **Features** in `PROJECT.md`: the columns you use, the one that matters most, and what happened to your new one.\n\n**Commit before you tune anything.** From here on, the columns stay the same.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add PROJECT.md project2.py mydata.py evidence/A47.md\n```\n\n```\ngit commit -m \"A47: features\"\n```\n\n```\ngit push -u origin a47\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A47.md`.\n\n**1.** Which column hurt the score most when it was gone? Was it also the best one alone in Project 1?\n*How to get it:* compare your first output with the list in `evidence/A46.md`.\n\n**2.** Name a column whose removal changed almost nothing. Which other column might carry the same information?\n*How to get it:* find the line closest to the `with every column` line.\n\n**3.** Did your new column do what you expected? Say it with the two scores.\n*How to get it:* compare the `with every column` line before and after.",
  "titles": [
   [
    null,
    "Project 2, Features"
   ]
  ],
  "grading": [
   [
    "`project2.py` runs before and after, and both outputs are pasted",
    3
   ],
   [
    "The new column, with what you expected written first",
    2
   ],
   [
    "**Features** in `PROJECT.md`",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 48,
  "unit": 5,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A48.md`, in your repository.\n\n**If `evidence/A48.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A47 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a48\n```\n\n*You should see* `Switched to a new branch 'a48'`.\n\n## Project 3 · Three Models\n\nThree models that think in three different ways: a sum, a vote of the nearest rows, and a crowd of trees.\n\n## Step A. Predict\n\nBefore you type anything, write the order you expect in the evidence file, best to worst, with a reason.\n\n## Step B. Type this\n\nMake `project3.py`.\n\n```\n# project3.py\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import GridSearchCV\nfrom sklearn.neighbors import KNeighborsRegressor\n\nfrom mydata import METRIC, X_train, prepare, scores, y_train\n\nmodels = {\n    \"linear\": LinearRegression(),\n    \"neighbors\": KNeighborsRegressor(),\n    \"forest\": RandomForestRegressor(random_state=0),\n}\nfor name, model in models.items():\n    five = scores(prepare(model))\n    print(f\"{name:10} {five.mean():.3f}  lowest {five.min():.3f} highest {five.max():.3f}\")\n\n# Tune two of them. The names are the step, two underscores, and the setting.\ngrids = {\n    \"neighbors\": {\"kneighborsregressor__n_neighbors\": [3, 5, 10, 20]},\n    \"forest\": {\"randomforestregressor__max_depth\": [4, 8, None], \"randomforestregressor__min_samples_leaf\": [1, 3, 10]},\n}\nfor name, grid in grids.items():\n    search = GridSearchCV(prepare(models[name]), grid, scoring=METRIC, cv=5)\n    search.fit(X_train, y_train)\n    print(f\"{name:10} {abs(search.best_score_):.3f} with {search.best_params_}\")\n```\n\n**If your target is a category,** make these changes as you type:\n\n| For a number | For a category |\n|---|---|\n| `RandomForestRegressor` | `RandomForestClassifier` |\n| `KNeighborsRegressor` | `KNeighborsClassifier` |\n| `from sklearn.linear_model import LinearRegression` | `from sklearn.linear_model import LogisticRegression` |\n| `LinearRegression()` | `LogisticRegression(max_iter=1000)` |\n| `kneighborsregressor__` | `kneighborsclassifier__` |\n| `randomforestregressor__` | `randomforestclassifier__` |\n\n```\nuv run project3.py\n```\n\nIt trains more than 100 models. It can take a minute.\n\n*You should see,* for the cars:\n\n```\nlinear     2.539  lowest 2.093 highest 2.777\nneighbors  2.141  lowest 1.921 highest 2.492\nforest     2.061  lowest 1.840 highest 2.383\nneighbors  2.045 with {'kneighborsregressor__n_neighbors': 3}\nforest     2.061 with {'randomforestregressor__max_depth': None, 'randomforestregressor__min_samples_leaf': 1}\n```\n\nOn a Mac, a score from the forest can differ from these by about 0.02.\n\nPaste yours under `## Project 3 output`.\n\n## Step C. Choose\n\nPick one. The best average is a good reason. These are good reasons too: two models are tied and one is simpler, or one has a much worse lowest score.\n\nFor the cars, neighbors with 3 votes scored 2.045 and the forest scored 2.061. The folds of each one differ by about 0.5, so that is a tie.\n\n## Step D. Write it down as code\n\nMake `model.py`. It holds your choice, and every later program uses it. Put your model and its best settings inside `prepare(...)`.\n\n```\n# model.py\nfrom sklearn.ensemble import RandomForestRegressor\n\nfrom mydata import prepare\n\ndef build():\n    \"\"\"The model I chose in Project 3.\"\"\"\n    return prepare(RandomForestRegressor(random_state=0))\n```\n\nIf the best settings were `max_depth` 8 and `min_samples_leaf` 3, the last line is `return prepare(RandomForestRegressor(max_depth=8, min_samples_leaf=3, random_state=0))`.\n\n```\nuv run model.py\n```\n\n*You should see* nothing. An error here is a typing mistake.\n\nFill in **Model** in `PROJECT.md`: the three scores, the one you chose, and why.\n\n**Do not touch the test rows yet.** You get one look, in Project 4.\n\n*If it broke:* `Invalid parameter` means the name in `grids` does not match the model. It is the name of the class in lowercase, two underscores, and the setting.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add PROJECT.md project3.py model.py evidence/A48.md\n```\n\n```\ngit commit -m \"A48: three models and a choice\"\n```\n\n```\ngit push -u origin a48\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A48.md`.\n\n**1.** How far is your chosen model past the score to beat from Project 1? Say it in units or percent.\n*How to get it:* compare your best line with `evidence/A46.md`.\n\n**2.** Take your best two models. Is the gap between their averages bigger than the gap between the lowest and highest fold of either one? What does that tell you?\n*How to get it:* read the `lowest` and `highest` numbers.\n\n**3.** How much did tuning change the neighbors and the forest? Was it more or less than changing the kind of model?\n*How to get it:* compare the last two lines with the lines above them.",
  "titles": [
   [
    null,
    "Project 3, Three Models"
   ]
  ],
  "grading": [
   [
    "The order predicted, with a reason, before the run",
    1
   ],
   [
    "`project3.py` runs on your dataset and its output is pasted",
    3
   ],
   [
    "`model.py` and **Model** in `PROJECT.md`",
    3
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 49,
  "unit": 5,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A49.md`, in your repository.\n\n**If `evidence/A49.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A48 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a49\n```\n\n*You should see* `Switched to a new branch 'a49'`.\n\n## Project 4 · Error Analysis\n\n**This is the one time you use the test rows.** Whatever the score is, it goes in your report. Do not go back and change the model to improve it.\n\n## Step A. Type this\n\nMake `project4.py`. Set `GROUP` to the column you named in `evidence/A43.md`.\n\n**If your target is a number:**\n\n```\n# project4.py\nimport matplotlib.pyplot as plt\nimport pandas as pd\nfrom sklearn.metrics import get_scorer\n\nfrom model import build\nfrom mydata import METRIC, TARGET, X_test, X_train, y_test, y_train\n\nGROUP = \"origin\"\n\nmodel = build()\nmodel.fit(X_train, y_train)\npredicted = model.predict(X_test)\nprint(f\"test score {abs(get_scorer(METRIC)(model, X_test, y_test)):.3f}\")\n\nrows = X_test.copy()\nrows[TARGET] = y_test\nrows[\"predicted\"] = predicted\nrows[\"miss\"] = (rows[TARGET] - rows[\"predicted\"]).abs()\nprint(rows.groupby(GROUP)[\"miss\"].agg([\"size\", \"mean\"]).round(2))\n\nworst = rows.nlargest(20, \"miss\").round(1)\nworst.to_csv(\"worst.csv\")\nprint(worst.head(5).T)\n\nplt.scatter(rows[\"predicted\"], rows[TARGET])\nplt.axline((y_test.mean(), y_test.mean()), slope=1, color=\"black\")\nplt.xlabel(\"predicted \" + TARGET)\nplt.ylabel(\"real \" + TARGET)\nplt.savefig(\"plots/project4.png\")\n```\n\n**If your target is a category, type this one instead:**\n\n```\n# project4.py\nimport pandas as pd\nfrom sklearn.metrics import get_scorer\n\nfrom model import build\nfrom mydata import METRIC, TARGET, X_test, X_train, y_test, y_train\n\nGROUP = \"origin\"\n\nmodel = build()\nmodel.fit(X_train, y_train)\npredicted = model.predict(X_test)\nprint(f\"test score {get_scorer(METRIC)(model, X_test, y_test):.3f}\")\nprint(pd.crosstab(y_test, predicted, rownames=[\"really\"], colnames=[\"predicted\"]))\n\nrows = X_test.copy()\nrows[TARGET] = y_test\nrows[\"predicted\"] = predicted\nrows[\"wrong\"] = rows[TARGET] != rows[\"predicted\"]\nprint(rows.groupby(GROUP)[\"wrong\"].agg([\"size\", \"mean\"]).round(2))\n\nwrong = rows[rows[\"wrong\"]].head(20)\nwrong.to_csv(\"worst.csv\")\nprint(wrong.head(5).T)\n```\n\n*No column to group by?* Add `rows[\"half\"] = rows[\"YOUR COLUMN\"] > rows[\"YOUR COLUMN\"].median()` under the line that starts with `rows[\"miss\"]` or `rows[\"wrong\"]`, and set `GROUP = \"half\"`.\n\n```\nuv run project4.py\n```\n\n*You should see,* for the cars:\n\n```\ntest score 1.868\n        size  mean\norigin            \neurope    12  3.54\njapan     14  2.30\nusa       54  1.38\n                334     309     330   196    54 \ncylinders         3       4       4     4      4\ndisplacement   70.0    98.0    85.0  98.0   72.0\nhorsepower    100.0    76.0     NaN  60.0   69.0\nweight         2420    2144    1835  2164   1613\nacceleration   12.5    14.7    17.3  22.1   18.0\nmodel_year       80      80      80    76     71\norigin        japan  europe  europe   usa  japan\nmpg            23.7    41.5    40.9  24.5   35.0\npredicted      33.1    34.0    33.5  30.1   30.4\nmiss            9.4     7.5     7.4   5.6    4.6\n```\n\nOn a Mac, a score from the forest can differ from these by about 0.02.\n\nPaste yours under `## Project 4 output`. For a number target, open `plots/project4.png` too. A dot on the line is a perfect prediction.\n\n## Step B. Read the rows it got wrong\n\nOpen `worst.csv`. It has up to 20 rows. Read all of them, one at a time, and look for what they share. For the cars, the worst miss is a Mazda sports car with 3 cylinders, a kind of engine almost no other car in the file has. The next two are small European cars from 1980, and the model put both about 7 miles per gallon too low.\n\nWrite three things you noticed, each with the number of rows that show it.\n\n## Step C. Write it up\n\nFill in **Mistakes** in `PROJECT.md`: the test score, the group the model does worst on, and the one column you wish you had.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add PROJECT.md project4.py worst.csv plots/ evidence/A49.md\n```\n\n```\ngit commit -m \"A49: the test score and the mistakes\"\n```\n\n```\ngit push -u origin a49\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A49.md`.\n\n**1.** How does your test score compare with the cross-validated score from Project 3? Give one reason they can differ even when nothing is wrong.\n*How to get it:* read the first line of your output and `evidence/A48.md`.\n\n**2.** Which group does your model do worst on, and how many test rows are in it? Is that enough rows to be sure?\n*How to get it:* read the table under the test score.\n\n**3.** Pick one row from `worst.csv` that you will show at the showcase. What is it, what did the model say, and why do you think it was fooled?\n*How to get it:* read the row across, column by column.",
  "titles": [
   [
    null,
    "Project 4, Error Analysis"
   ]
  ],
  "grading": [
   [
    "`project4.py` runs on your dataset and its output is pasted",
    3
   ],
   [
    "Three things the wrong rows share, with counts",
    2
   ],
   [
    "**Mistakes** in `PROJECT.md`, with the test score",
    2
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 50,
  "unit": 5,
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A50.md`, in your repository.\n\n**If `evidence/A50.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A49 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a50\n```\n\n*You should see* `Switched to a new branch 'a50'`.\n\n## Project 5 · Clean Clone\n\nYour project works on your laptop. Today you prove that it works anywhere.\n\n## Step A. Two programs\n\nMake `train.py`. It trains your model on every row, test rows included, because the testing is over.\n\n```\n# train.py\nimport joblib\n\nfrom model import build\nfrom mydata import TARGET, X, y\n\nmodel = build()\nmodel.fit(X, y)\njoblib.dump(model, \"model.joblib\")\nprint(\"trained on\", len(X), \"rows to predict\", TARGET)\n```\n\nMake `predict.py`. It asks for the columns and answers.\n\n```\n# predict.py\nimport joblib\nimport pandas as pd\n\nfrom mydata import CATEGORIES, NUMBERS, TARGET\n\nmodel = joblib.load(\"model.joblib\")\nanswers = {}\nfor column in NUMBERS:\n    answers[column] = float(input(column + \"? \"))\nfor column in CATEGORIES:\n    answers[column] = input(column + \"? \")\nanswer = model.predict(pd.DataFrame([answers]))[0]\nif isinstance(answer, float):\n    answer = round(answer, 1)\nprint(TARGET, \"is probably\", answer)\n```\n\n```\nuv run train.py\n```\n\n```\nuv run predict.py\n```\n\n*You should see,* for the cars:\n\n```\ntrained on 398 rows to predict mpg\ncylinders? 4\ndisplacement? 100\nhorsepower? 75\nweight? 2300\nacceleration? 16\nmodel_year? 80\norigin? japan\nmpg is probably 33.0\n```\n\n## Step B. The README\n\n```\ncp PROJECT.md README.md\n```\n\nAdd this to the bottom of `README.md`, with one example of what to type.\n\n````\n## How to run it\n\n```\nuv run train.py\n```\n\n```\nuv run predict.py\n```\n````\n\n## Step C. Commit and push\n\n```\ngit add README.md train.py predict.py\n```\n\n```\ngit commit -m \"A50: train, predict, and a README\"\n```\n\n```\ngit push -u origin a50\n```\n\n## Step D. The clean clone\n\nGo up one folder and make a second copy, straight from GitHub. Use your own address.\n\n```\ncd ..\n```\n\n```\ngit clone --branch a50 PASTE-YOUR-ADDRESS-HERE check\n```\n\n```\ncd check\n```\n\n```\nuv run train.py\n```\n\n```\nuv run predict.py\n```\n\nPaste what both programs print under `## The clean clone`.\n\n*If it broke:*\n\n- `No such file or directory: 'data/...'` means your data file was never committed. Go back to `python-for-ai`, `git add` it, commit, and push. Then run `git pull` in `check`.\n- `ModuleNotFoundError: No module named 'mydata'` or `'model'` is the same problem with that file.\n- `No such file or directory: 'model.joblib'` means `predict.py` ran before `train.py`.\n\nGo back when it works, and delete the copy.\n\n```\ncd ../python-for-ai\n```\n\n```\nrm -rf ../check\n```\n\n**Read that last command twice before you press Enter.** `rm -rf` deletes a folder and everything in it, and does not ask.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add evidence/A50.md\n```\n\n```\ngit commit -m \"A50: the clean clone works\"\n```\n\n```\ngit push -u origin a50\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A50.md`.\n\n**1.** Open `ex02.py`, the second program you typed. What do you know now that would have surprised you then? Name one thing about Python and one about models.\n*How to get it:* run `uv run ex02.py`, or open it if you typed it on the site.\n\n**2.** Someone says, \"Our AI is 95 percent accurate.\" Write the three questions you would ask first.\n*How to get it:* read your answers in `evidence/A42.md` and `evidence/A43.md`.\n\n**3.** If you had two more weeks, what would you do first: more rows, a new column, or a different model? Use a number from your project to say why.\n*How to get it:* read **Features**, **Model**, and **Mistakes** in your `README.md`.",
  "titles": [
   [
    null,
    "Project 5, Clean Clone"
   ]
  ],
  "grading": [
   [
    "`train.py` and `predict.py` run",
    2
   ],
   [
    "`README.md` says what the project is, how good it is, where it fails, and how to run it",
    3
   ],
   [
    "The clean clone runs, and its output is pasted",
    2
   ],
   [
    "Course Reflection",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 45,
  "unit": 5,
  "where": "vscode",
  "points": 10,
  "laptop": "Five minutes each: about four to show your project, and one for questions. There are no slides. You need your terminal and one picture or table.\n\n## Before class\n\n1. Merge your A50 pull request.\n2. Run `uv run train.py`, so that `predict.py` is ready.\n3. Make the text in your terminal bigger. In VS Code, press Control and `=` (Mac: Command and `=`) three times.\n4. Write one line for each part below, on paper. Then say it out loud once, with a timer.\n\n## Your five minutes\n\n| Minutes | What | Where it is |\n|---|---|---|\n| 0 to 1 | **The question.** What you predict, from what, and who would use it. What one row of your data is | `README.md` |\n| 1 to 2 | **The score.** The score to beat, your model's score on the test rows, and what that means in plain words | `README.md` |\n| 2 to 3 | **Live.** Ask the class for the values, and run `predict.py` with them. Let them guess first | the terminal |\n| 3 to 4 | **A mistake.** One row the model got wrong, and why you think it was fooled | `worst.csv` |\n| 4 to 5 | **Questions** | |\n\nSay the score as a sentence. \"It misses by about 2 miles per gallon, and guessing the average misses by 6.5\" is better than \"the error is 1.868.\"\n\n*If it broke in front of everyone:* say what the error means and go on to the mistake. That counts as live.\n\n## While you listen\n\nFill in one row for each project, on paper. Hand it in at the end.\n\n| Project | One thing the model uses | One question I have |\n|---|---|---|\n| | | |\n| | | |\n| | | |\n\nAsk at least one of your questions out loud.",
  "titles": [
   [
    null,
    "Showcase"
   ]
  ],
  "grading": [
   [
    "The question, and who would use the answer",
    2
   ],
   [
    "The score and the score to beat, said in plain words",
    2
   ],
   [
    "A live prediction",
    2
   ],
   [
    "One mistake, with a reason",
    2
   ],
   [
    "The listening sheet, and one question asked",
    2
   ]
  ],
  "data": [],
  "inclass": true
 },
 {
  "n": 44,
  "unit": "after",
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A44.md`, in your repository.\n\n**If `evidence/A44.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A50 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a44\n```\n\n*You should see* `Switched to a new branch 'a44'`.\n\n## Ex 69 · A Small Neural Network\n\nA neural network is layers of small sums, like the sum in Ex 50, with a bend after each one. This one reads handwritten digits. Each picture is 8 by 8 pixels, so a digit is a row of 64 numbers.\n\n## Type this\n\nMake `ex69.py`.\n\n```\n# ex69.py\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\n\nHIDDEN = 30\n\ndigits = load_digits()\nX = digits.data / 16  # pixels go from 0 to 16\nX_train, X_test, y_train, y_test = train_test_split(X, digits.target, test_size=0.25, random_state=0)\nprint(X_train.shape, X_test.shape)\n\nnetwork = MLPClassifier(hidden_layer_sizes=(HIDDEN,), max_iter=1000, random_state=0)\nnetwork.fit(X_train, y_train)\nweights = sum(w.size for w in network.coefs_ + network.intercepts_)\nprint(\"numbers to learn\", weights, \"passes over the data\", network.n_iter_)\nprint(f\"train {network.score(X_train, y_train):.3f} test {network.score(X_test, y_test):.3f}\")\n\npredicted = network.predict(X_test)\nwrong = [i for i in range(len(y_test)) if predicted[i] != y_test[i]]\nprint(len(wrong), \"wrong of\", len(y_test))\n\nfig, axes = plt.subplots(2, 5, figsize=(10, 5))\nfor ax, i in zip(axes.flat, wrong):\n    ax.imshow(X_test[i].reshape(8, 8), cmap=\"gray_r\")\n    ax.set_title(f\"is {y_test[i]}, says {predicted[i]}\")\n    ax.axis(\"off\")\nplt.savefig(\"plots/ex69_wrong.png\")\n```\n\n```\nuv run ex69.py\n```\n\n## You should see\n\n```\n(1347, 64) (450, 64)\nnumbers to learn 2260 passes over the data 470\ntrain 0.999 test 0.964\n16 wrong of 450\n```\n\nOpen `plots/ex69_wrong.png`. These are ten digits the network got wrong. Would you have read all of them right?\n\nPaste your output under `## Ex 69 output`.\n\n**The network starts with random numbers and nudges them downhill.** That is gradient descent, the loop you wrote in Ex 47, with thousands of numbers in place of two. The models behind chatbots are built from the same parts, with billions of numbers.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `HIDDEN` to `2`. Predict the test score.\n2. Change `HIDDEN` to `200`. Predict the number of weights, within a thousand.\n3. Change `max_iter=1000` to `max_iter=5`. Predict the test score after only five passes. A warning prints too.\n\n## Common Student Questions\n\n**What does the hidden layer do?** It makes 30 new columns out of the 64 pixels. The network decides what they are, and they rarely mean anything to a person.\n\n**Why not always use a neural network?** On tables like the penguins and the cars, a forest usually does as well with less work. Networks do best on pictures, sound, and text.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex69.py plots/ evidence/A44.md\n```\n\n```\ngit commit -m \"A44: ex69\"\n```\n\n```\ngit push -u origin a44\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A44.md`.\n\n**1.** Pick one digit in the picture that you might also have read wrong. What is it, what did the network say, and what makes it hard?\n*How to get it:* open `plots/ex69_wrong.png`.\n\n**2.** Your network has 2,260 numbers to learn. Show where they come from: 64 pixels, 30 hidden, 10 digits.\n*How to get it:* multiply the sizes of the two layers, then add one number for each hidden unit and each digit.\n\n**3.** In Ex 47 you wrote the loop and you could say what each of the two numbers meant. What did you gain here, and what did you lose?\n*How to get it:* open `ex47.py` and compare it with `network.fit`.",
  "titles": [
   [
    69,
    "A Small Neural Network"
   ]
  ],
  "grading": [
   [
    "The program runs and its output is pasted",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    3
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 },
 {
  "n": 40,
  "unit": "after",
  "where": "vscode",
  "points": 10,
  "laptop": "This assignment is on your laptop, in VS Code. Type every program. Every paste, prediction, and answer goes under its heading in `evidence/A40.md`, in your repository.\n\n**If `evidence/A40.md` is not there,** make it and copy the headings from the [template repository](https://github.com/ChadwickSchool/python-for-ai-template/tree/main/evidence).\n\n## Step 1. Merge and branch\n\nOpen your A44 pull request on GitHub and click **Merge pull request**, then **Confirm merge**.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a40\n```\n\n*You should see* `Switched to a new branch 'a40'`.\n\n## Ex 62 · Clustering\n\nEvery model so far was given the answers. This one is not. `KMeans` gets the penguins' measurements and is told to find three groups. You check the groups against the species afterward.\n\n## Type this\n\nMake `ex62.py`.\n\n```\n# ex62.py\nimport pandas as pd\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\n\nFEATURES = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\nGROUPS = 3\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna()\nX = StandardScaler().fit_transform(df[FEATURES])\n\nmodel = KMeans(n_clusters=GROUPS, n_init=10, random_state=0)\ndf[\"group\"] = model.fit_predict(X)\nprint(df[\"group\"].value_counts().sort_index().to_dict())\nprint(df.groupby(\"group\")[FEATURES].mean().round(1))\n\n# The species was never given to the model.\nprint(pd.crosstab(df[\"species\"], df[\"group\"]))\n\n# How tight are the groups, for 1 to 6 groups?\nfor k in range(1, 7):\n    print(k, round(KMeans(n_clusters=k, n_init=10, random_state=0).fit(X).inertia_))\n```\n\n```\nuv run ex62.py\n```\n\n## You should see\n\n```\n{0: 129, 1: 119, 2: 85}\n       bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g\ngroup                                                               \n0                38.3           18.1              188.6       3593.8\n1                47.6           15.0              217.2       5092.4\n2                47.7           18.7              196.9       3898.2\ngroup        0    1   2\nspecies                \nAdelie     124    0  22\nChinstrap    5    0  63\nGentoo       0  119   0\n1 1332\n2 553\n3 371\n4 294\n5 229\n6 200\n```\n\nYour group numbers may be in another order. The numbers are only names.\n\nPaste your output under `## Ex 62 output`.\n\n**A cluster is a group of rows that are near each other. It has no name and no right answer.** The model did not find species. It found three crowds, and you noticed that they are almost the species.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `GROUPS` to `2`. Predict which two species end up together.\n2. Change `GROUPS` to `4`. Predict which species gets split.\n3. Take the scaling out: change the `X` line to `X = df[FEATURES]`. Predict which measurement decides the groups.\n\n## Common Student Questions\n\n**How do I choose the number of groups?** Look at the last six lines. The number always falls. Pick the place where it stops falling fast, which is 2 or 3 here.\n\n**What is `inertia_`?** Add up the squared distance from every penguin to the middle of its group. Small means tight groups.\n\n## Ex 63 · Two Dimensions with PCA\n\nYou cannot plot four measurements at once. `PCA` finds two new columns that keep as much of the spread as two columns can.\n\n## Type this\n\nMake `ex63.py`.\n\n```\n# ex63.py\nimport matplotlib.pyplot as plt\nimport pandas as pd\nfrom sklearn.cluster import KMeans\nfrom sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\n\nFEATURES = [\"bill_length_mm\", \"bill_depth_mm\", \"flipper_length_mm\", \"body_mass_g\"]\n\ndf = pd.read_csv(\"data/penguins.csv\").dropna()\nX = StandardScaler().fit_transform(df[FEATURES])\ngroups = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(X)\n\npca = PCA(n_components=2)\nflat = pca.fit_transform(X)\nprint(X.shape, \"becomes\", flat.shape)\nprint(\"spread kept\", pca.explained_variance_ratio_.round(2), \"total\", pca.explained_variance_ratio_.sum().round(2))\nprint(pd.DataFrame(pca.components_, columns=FEATURES, index=[\"first\", \"second\"]).round(2))\n\nfig, (left, right) = plt.subplots(1, 2, figsize=(12, 5))\nleft.scatter(flat[:, 0], flat[:, 1], c=groups)\nleft.set_title(\"colored by group\")\nfor species in sorted(df[\"species\"].unique()):\n    rows = (df[\"species\"] == species).to_numpy()\n    right.scatter(flat[rows, 0], flat[rows, 1], label=species)\nright.set_title(\"colored by species\")\nright.legend()\nplt.savefig(\"plots/ex63_pca.png\")\n```\n\n```\nuv run ex63.py\n```\n\n## You should see\n\n```\n(333, 4) becomes (333, 2)\nspread kept [0.69 0.19] total 0.88\n        bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g\nfirst             0.45           -0.4               0.58         0.55\nsecond            0.60            0.8               0.01         0.08\n```\n\nOpen `plots/ex63_pca.png`. It is the same penguins twice. Look for the ones whose color changes sides.\n\nPaste your output under `## Ex 63 output`.\n\n**Each new column is a mix of the old ones.** The two rows of numbers are the recipe. The picture has lost some of the spread, and the output says how much.\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed. Undo each change before the next one.\n\n1. Change `n_components=2` to `n_components=4`, and delete everything from the line `print(pd.DataFrame` to the end. Predict the total.\n2. Change the `X` line to `X = df[FEATURES].to_numpy()`, with no scaling. Predict how much the first column keeps.\n\n## Common Student Questions\n\n**Can I use the two new columns in a model?** Yes. Put `PCA` in a pipeline after the scaler. You can no longer say what each column means.\n\n**Your signs are the other way around from mine.** The picture is flipped, which changes nothing. A direction and its opposite are the same line.\n\n## Step 2. Commit, push, and open a pull request\n\n```\ngit add ex62.py ex63.py plots/ evidence/A40.md\n```\n\n```\ngit commit -m \"A40: ex62 and ex63\"\n```\n\n```\ngit push -u origin a40\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A40.md`.\n\n**1.** Which species matches one group exactly, and how many penguins of the other two ended up in the wrong crowd?\n*How to get it:* read the table of species and groups in your `ex62.py` output.\n\n**2.** How much of the spread did the two new columns keep, and how much is missing from the picture?\n*How to get it:* read the `spread kept` line of your `ex63.py` output.\n\n**3.** If you ran `KMeans` on your own dataset, there would be no species to check against. How would you decide whether the groups mean anything?\n*How to get it:* look at the averages `ex62.py` printed for each group, and think about which averages you would compare.",
  "titles": [
   [
    62,
    "Clustering"
   ],
   [
    63,
    "Two Dimensions with PCA"
   ]
  ],
  "grading": [
   [
    "`ex62.py` and `ex63.py` run and both outputs are pasted",
    4
   ],
   [
    "Study Drills, each with a prediction written before the run",
    3
   ],
   [
    "Reflection Questions",
    3
   ]
  ],
  "data": []
 }
];
