// Python for the lessons, in the browser (Pyodide: CPython built for WebAssembly). No server is needed. py-worker.js runs this
// in the page, and tools/verify-python.mjs runs the same thing in Node to check every program in the course.
export const PYODIDE = "314.0.8";
export const CDN = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE}/full/`;
export const ROOT = "/python-for-ai";

// The side of it that is written in Python. A run starts clean: no names, modules, or settings are left from the one before.
const HOST = String.raw`
import builtins, importlib, io, linecache, os, random, shlex, sys, traceback, types, warnings
ROOT = "/python-for-ai"
LIMIT = 200_000
sys.dont_write_bytecode = True
os.environ["MPLBACKEND"] = "Agg"
os.environ["NO_COLOR"] = "1"
os.environ["PYTHON_COLORS"] = "0"
os.environ["COLUMNS"] = "80"

# Matplotlib draws its text through code that warns about itself here. The warning is not about the student's program.
warnings.filterwarnings("ignore", message="The [xy] parameter as float was deprecated")
_FILTERS = list(warnings.filters)

class _NeedInput(BaseException):
    pass

class _Out(io.TextIOBase):
    def __init__(self, send):
        self.send, self.n = send, 0
    def writable(self):
        return True
    def write(self, s):
        # This system numbers the error 44. Everywhere else it is 2.
        s = s.replace("[Errno 44] No such file", "[Errno 2] No such file")
        if self.n < LIMIT:
            self.send(s)
            if self.n + len(s) >= LIMIT:
                self.send("\n... (too much output, so the rest is not shown)\n")
        self.n += len(s)
        return len(s)

def _clean():
    for name, m in list(sys.modules.items()):
        f = getattr(m, "__file__", None) or ""
        if f.startswith(ROOT + "/"):
            del sys.modules[name]
    importlib.invalidate_caches()
    linecache.clearcache()
    warnings.filters[:] = _FILTERS
    random.seed()
    if "pandas" in sys.modules:
        import pandas as pd
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            pd.reset_option("all")
    if "matplotlib.pyplot" in sys.modules:
        import matplotlib, matplotlib.pyplot as plt
        plt.close("all")
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            matplotlib.rcdefaults()
        matplotlib.use("Agg")
    if "numpy" in sys.modules:
        import numpy as np
        np.set_printoptions(edgeitems=3, infstr="inf", linewidth=75, nanstr="nan", precision=8, suppress=False, threshold=1000, formatter=None)

def _show(e, out):
    tb = e.__traceback__
    while tb is not None and not tb.tb_frame.f_code.co_filename.startswith(ROOT + "/"):
        tb = tb.tb_next
    out.write("".join(traceback.format_exception(type(e), e, tb)))

def _command(text):
    """What a command line asks for: ("file", argv), ("pytest", argv), or ("error", what to say)."""
    try:
        w = shlex.split(text)
    except ValueError:
        return "error", ["A quotation mark is missing in the command."]
    if w[:2] != ["uv", "run"] or len(w) < 3:
        return "error", ["The command starts with uv run, then the name of the file."]
    w = w[2:]
    if w[0] == "--with" and len(w) > 2:
        w = w[2:]
    if w[0] == "pytest":
        return "pytest", w[1:]
    if w[0] in ("python", "python3") and len(w) > 1:
        w = w[1:]
    if not w[0].endswith(".py"):
        return "error", [f"{w[0]} is not a Python file. The name ends in .py."]
    if not os.path.isfile(os.path.join(ROOT, w[0])):
        return "error", [f"There is no file named {w[0]} here."]
    return "file", w

def _go(command, typed, send):
    """Runs one command. Returns "ok", "error", "input" (it needs one more line), or "refused"."""
    kind, argv = _command(command)
    if kind == "error":
        send(argv[0] + "\n")
        return "refused"
    _clean()
    os.makedirs(ROOT + "/plots", exist_ok=True)
    os.chdir(ROOT)
    typed = list(typed)
    out = _Out(send)
    def _input(prompt=""):
        out.write(str(prompt))
        if not typed:
            raise _NeedInput
        line = typed.pop(0)
        out.write(line + "\n")
        return line
    keep = sys.stdout, sys.stderr, sys.argv, list(sys.path), builtins.input, sys.modules.get("__main__")
    sys.stdout = sys.stderr = out
    builtins.input = _input
    sys.path[:] = [ROOT] + [p for p in sys.path if p not in ("", ROOT)]
    try:
        if kind == "pytest":
            import pytest
            sys.argv = ["pytest", *argv]
            return "ok" if pytest.main([*argv, "-p", "no:cacheprovider", "--color=no"]) == 0 else "error"
        sys.argv = argv
        path = os.path.join(ROOT, argv[0])
        main = types.ModuleType("__main__")
        main.__file__ = path
        main.__builtins__ = builtins
        with open(path, "rb") as f:
            code = compile(f.read(), path, "exec", dont_inherit=True)
        sys.modules["__main__"] = main
        exec(code, main.__dict__)
        return "ok"
    except _NeedInput:
        return "input"
    except SystemExit as e:
        if e.code not in (None, 0):
            out.write(f"{e.code}\n" if isinstance(e.code, str) else "")
            return "error"
        return "ok"
    except BaseException as e:
        _show(e, out)
        return "error"
    finally:
        sys.stdout, sys.stderr, sys.argv, path_, builtins.input, was = keep
        sys.path[:] = path_
        if was is not None:
            sys.modules["__main__"] = was
        os.chdir(ROOT)
`;

const enc = new TextEncoder(), dec = new TextDecoder();

/** The modules a program imports: every name on an import line, wherever the line is. "import sys, numpy as np" gives sys and numpy. */
export function importsOf(src) {
  const out = new Set();
  for (const m of src.matchAll(/(?:^|[;:])[ \t]*(?:from[ \t]+(\w+)[\w.]*[ \t]+import\b|import[ \t]+([^\n;#]+))/gm))
    for (const n of m[1] ? [m[1]] : m[2].split(",").map((x) => x.trim().match(/^\w+/)?.[0])) if (n) out.add(n);
  return out;
}

/** Starts Python. load is Pyodide's loadPyodide. */
export async function startPython(load, options) {
  const py = await load(options), FS = py.FS;
  py.runPython(HOST); const go = py.globals.get("_go");
  const mk = (p) => { let d = ""; for (const x of p.split("/").slice(1, -1)) { d += "/" + x; if (!FS.analyzePath(d).exists) FS.mkdir(d); } };
  const list = (dir) => { const out = []; if (FS.analyzePath(dir).exists) for (const n of FS.readdir(dir)) { if (n === "." || n === ".." || n === "__pycache__") continue; const p = dir + "/" + n, s = FS.stat(p); if (FS.isDir(s.mode)) out.push(...list(p)); else out.push(p); } return out; };
  const stamp = (p) => +FS.stat(p).mtime;
  return {
    py,
    /** Puts files in the student's folder. Text or bytes. */
    put(files) { for (const [name, v] of Object.entries(files)) { const p = `${ROOT}/${name}`; mk(p); FS.writeFile(p, typeof v === "string" ? enc.encode(v) : v); } },
    /** Empties the folder. */
    empty() { for (const p of list(ROOT)) FS.unlink(p); },
    /** Runs a command. files: the student's own. typed: lines for input(). send gets the output as it prints. */
    async run({ command, files = {}, typed = [] }, send, note = () => {}) {
      this.put(files);
      const target = command.match(/([\w/.-]+\.py)\b/)?.[1], seen = new Set(), look = [target];
      const need = new Set(/\bpytest\b/.test(command) ? ["pytest"] : []);
      while (look.length) { const f = look.pop(); if (!f || seen.has(f) || files[f] === undefined) continue; seen.add(f); for (const m of importsOf(files[f])) { need.add(m); look.push(m + ".py"); } }
      for (const p of ["numpy", "pandas", "matplotlib", "pytest"]) if (need.has(p) && !py.loadedPackages[p]) { note(p); await py.loadPackage(p, { messageCallback() {}, errorCallback() {} }); }
      const had = new Map(list(ROOT).map((p) => { FS.utime(p, 1000, 1000); return [p, stamp(p)]; }));
      const status = go(command, py.toPy(typed), send), wrote = [];
      for (const p of list(ROOT)) { if (had.get(p) === stamp(p)) continue; const b = FS.readFile(p), name = p.slice(ROOT.length + 1); if (/\.png$/.test(name)) wrote.push({ name, png: b }); else if (!/\.py$/.test(name)) wrote.push({ name, size: b.length, text: dec.decode(b.slice(0, 4000)) }); }
      return { status, wrote };
    },
  };
}
