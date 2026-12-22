// A small code editor: a textarea over a highlighted copy of its text, with line numbers,
// four-space indents, and Enter that keeps the indent. Esc leaves the editor so Tab can move focus on.

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Python's keywords and comments differ, and // is division there.
const PY = /(#[^\n]*)|([rfbuRFBU]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:[^"\\\n]|\\.)*"?))|([rfbuRFBU]{0,2}'(?:[^'\\\n]|\\.)*'?)|\b(\d[\d_]*(?:\.\d+)?)\b|\b(False|None|True|and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b|\b(print|len|range|int|float|str|list|dict|bool|tuple|set|type|input|open|sum|min|max|sorted|enumerate|zip|round|self)\b/g;
export const langOf = (file) => (/\.py$/.test(file || "") ? "python" : "java");
export function hl(code, lang) {
  const re = lang === "python" ? new RegExp(PY.source, "g") : /(\/\/[^\n]*)|(\$?@?"(?:[^"\\\n]|\\.)*"?)|('(?:[^'\\\n]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b(public|private|protected|class|interface|extends|implements|package|import|final|boolean|super|this|throws|throw|try|catch|instanceof|int|string|bool|void|return|if|else|for|foreach|while|do|break|continue|new|true|false|var|double|char|in|null|const|static)\b|\b(List|Console|Math)\b/g;
  let out = "", last = 0, m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    const cls = m[1] ? "co" : m[2] || m[3] ? "st" : m[4] ? "nu" : m[5] ? "kw" : "ty";
    // A string over several lines is closed and opened again at each line, since the editor paints line by line.
    out += m[0].split("\n").map((part) => `<span class="${cls}">${esc(part)}</span>`).join("\n");
    last = re.lastIndex;
  }
  return out + esc(code.slice(last));
}

let edCount = 0;
export function makeEditor(host, { code = "", label = "Code", onChange = null, minLines = 3, guard = null, watch = false, lang = "java" } = {}) {
  const id = "ed" + ++edCount + "-" + Math.random().toString(36).slice(2, 6);
  host.classList.add("ed");
  host.innerHTML = `<div class="ed-gutter" aria-hidden="true"></div>
    <div class="ed-main">
      <pre class="ed-hl" aria-hidden="true"><code></code></pre>
      <textarea class="ed-ta" id="${id}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${esc(label)}. Esc, then Tab, to leave the editor."></textarea>
    </div>`;
  const ta = host.querySelector("textarea"), pre = host.querySelector(".ed-hl code"), gut = host.querySelector(".ed-gutter"), main = host.querySelector(".ed-main");
  let marks = {};
  ta.value = code; ta.readOnly = watch;
  // guard (the workspace): text gets in by typing, or by moving code from inside the same workspace. guard.clip holds what was
  // cut or copied here; guard.blocked(kind, length) is told about anything stopped: paste, drop, or text from another program.
  let own = false, known = code;
  if (guard) {
    const sel = () => ta.value.slice(ta.selectionStart, ta.selectionEnd);
    ta.addEventListener("copy", (e) => { e.preventDefault(); e.stopPropagation(); if (sel()) guard.clip = sel(); });
    ta.addEventListener("cut", (e) => { e.preventDefault(); e.stopPropagation(); if (sel() && !watch) { guard.clip = sel(); insert(""); } });
    ta.addEventListener("paste", (e) => {
      e.preventDefault(); e.stopPropagation();
      const outside = (e.clipboardData?.getData("text/plain") || "").length;
      if (watch) return;
      if (guard.clip) insert(guard.clip); else guard.blocked("paste", outside);
    });
    for (const t of ["drop", "dragstart"]) ta.addEventListener(t, (e) => { e.preventDefault(); if (t === "drop") guard.blocked("drop", 0); });
    ta.addEventListener("beforeinput", (e) => {
      if (own || !e.inputType) return;
      const typed = e.inputType === "insertText" || e.inputType === "insertCompositionText" || e.inputType === "insertLineBreak";
      if (e.inputType.startsWith("delete") || e.inputType.startsWith("history") || (typed && (e.data || "").length <= 2)) return;
      e.preventDefault(); guard.blocked(e.inputType === "insertReplacementText" ? "replace" : "outside", (e.data || "").length);
    });
  }
  // The text changed without a key: put back what was there.
  function checkOutside() {
    if (!guard || ta.value === known) return false;
    const n = ta.value.length - known.length; ta.value = known; paint(); guard.blocked("outside", Math.max(n, 0)); return true;
  }
  function paint() {
    const v = ta.value;
    const lines = v.split("\n");
    const n = Math.max(lines.length, minLines);
    // highlight line by line so marked lines can carry a class
    const html = hl(v + (v.endsWith("\n") ? " " : ""), lang).split("\n");
    pre.innerHTML = html.map((l, i) => `<span class="ln${marks[i + 1] ? " " + marks[i + 1] : ""}">${l || " "}</span>`).join("\n");
    let g = "";
    for (let i = 1; i <= n; i++) g += `<span class="${marks[i] ? marks[i] : ""}">${i}</span>`;
    gut.innerHTML = g;
    ta.rows = n;
    ta.style.height = "auto";
    ta.style.height = Math.max(ta.scrollHeight, n * lineH() + pad()) + "px";
    main.style.height = ta.style.height;
  }
  const lineH = () => parseFloat(getComputedStyle(ta).lineHeight) || 21;
  const pad = () => { const cs = getComputedStyle(ta); return parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + 2; };
  ta.addEventListener("scroll", () => { pre.parentElement.scrollLeft = ta.scrollLeft; });
  ta.addEventListener("input", (e) => {
    if (guard && !own && !e.isTrusted) { checkOutside(); return; }
    known = ta.value; marks = {}; paint(); onChange?.(ta.value);
  });
  ta.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { ta.blur(); return; }
    if (watch) return;
    const s = ta.selectionStart, en = ta.selectionEnd, v = ta.value;
    if (e.key === "Tab") {
      e.preventDefault();
      const ls = v.lastIndexOf("\n", s - 1) + 1;
      if (e.shiftKey) {
        const lineEnd = v.indexOf("\n", en); const le = lineEnd < 0 ? v.length : lineEnd;
        const block = v.slice(ls, le).split("\n").map((l) => l.replace(/^ {1,4}/, "")).join("\n");
        setText(v.slice(0, ls) + block + v.slice(le), ls, ls + block.length);
      } else if (s !== en && v.slice(s, en).includes("\n")) {
        const lineEnd = v.indexOf("\n", en - 1); const le = lineEnd < 0 ? v.length : lineEnd;
        const block = v.slice(ls, le).split("\n").map((l) => "    " + l).join("\n");
        setText(v.slice(0, ls) + block + v.slice(le), ls, ls + block.length);
      } else insert("    ");
      return;
    }
    if (e.key === "Enter" && !e.shiftKey && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      const ls = v.lastIndexOf("\n", s - 1) + 1;
      const line = v.slice(ls, s);
      let indent = /^\s*/.exec(line)[0];
      if (lang === "python" ? /:\s*(#.*)?$/.test(line) : /\{\s*$/.test(line)) indent += "    ";
      insert("\n" + indent);
      return;
    }
    // In Python, Backspace takes out a whole indent.
    if (e.key === "Backspace" && lang === "python" && s === en && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const before = v.slice(v.lastIndexOf("\n", s - 1) + 1, s), k = before.length % 4 || 4;
      if (before.length > 1 && /^ +$/.test(before)) { e.preventDefault(); setText(v.slice(0, s - k) + v.slice(en), s - k, s - k); return; }
    }
    if (e.key === "}" && lang !== "python") {
      const ls = v.lastIndexOf("\n", s - 1) + 1;
      const before = v.slice(ls, s);
      if (/^ {4,}$/.test(before) && s === en) {
        e.preventDefault();
        setText(v.slice(0, s - 4) + "}" + v.slice(en), s - 3, s - 3);
      }
    }
  });
  function insert(t) { own = true; try { put(t); } finally { own = false; } }
  function put(t) {
    const s = ta.selectionStart, en = ta.selectionEnd;
    // execCommand keeps the browser's undo history where it is supported
    if (!document.execCommand || !(t ? document.execCommand("insertText", false, t) : document.execCommand("delete"))) {
      setText(ta.value.slice(0, s) + t + ta.value.slice(en), s + t.length, s + t.length);
    }
  }
  function setText(v, a, b) {
    ta.value = v; known = v; ta.setSelectionRange(a, b);
    marks = {}; paint(); onChange?.(ta.value);
  }
  paint();
  // paint again once fonts arrive, since the line height can change
  if (document.fonts?.ready) document.fonts.ready.then(paint);
  return {
    get value() { return ta.value; },
    checkOutside,
    set value(v) { ta.value = v; known = v; marks = {}; paint(); },
    mark(line, cls) { marks = line ? { [line]: cls } : {}; paint(); },
    clearMarks() { marks = {}; paint(); },
    focusLine(line) {
      const lines = ta.value.split("\n");
      let off = 0; for (let i = 0; i < line - 1 && i < lines.length; i++) off += lines[i].length + 1;
      ta.focus(); ta.setSelectionRange(off, off + (lines[line - 1] || "").length);
    },
    textarea: ta,
  };
}
