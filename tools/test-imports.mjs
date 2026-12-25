// Checks which modules the site finds in a program, since it loads NumPy, pandas, Matplotlib, and pytest only when a program imports them.
//   node tools/test-imports.mjs
import { importsOf } from "../py-core.js";
const cases = [["import numpy as np", "numpy"], ["import sys, numpy as np", "numpy sys"], ["import math, pandas as pd, os.path", "math os pandas"], ["from matplotlib.pyplot import plot", "matplotlib"],
  ["def f():\n    import numpy as np", "numpy"], ["x = 1; import numpy", "numpy"], ["try: import pandas\nexcept ImportError: pass", "pandas"], ["import stats  # not numpy", "stats"], ["print('import numpy')", ""], ["important = 5", ""]];
const bad = cases.filter(([src, want]) => [...importsOf(src)].sort().join(" ") !== want);
for (const [src, want] of bad) console.log("FAIL", JSON.stringify(src), "wanted", want, "got", [...importsOf(src)].sort().join(" "));
console.log(`imports: ${cases.length - bad.length} of ${cases.length} passed`); process.exitCode = bad.length ? 1 : 0;
