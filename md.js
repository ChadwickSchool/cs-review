// A small Markdown: paragraphs, lists, tables, headings, fenced code, `code`, **bold**, *italic*, and links.
import { esc } from "./editor.js";
function inline(s) {
  // Code is set aside first, so that **bold** and links can have code inside them and nothing in the code is changed.
  const code = [], text = String(s).replace(/`([^`]*)`/g, (_, c) => `\u0001${code.push(c) - 1}\u0002`);
  return esc(text).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, "$1<em>$2</em>")
      .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+|#[\w-]+)\)/g, (_, t, u) => `<a href="${u}"${u.startsWith("#") ? "" : ' target="_blank" rel="noopener"'}>${t}</a>`)
      .replace(/\u0001(\d+)\u0002/g, (_, i) => `<code>${esc(code[i])}</code>`);
}
export function md(src) {
  const out = [];
  const text = String(src ?? "").replace(/\r\n/g, "\n");
  // fenced code first, so blank lines inside it stay
  const parts = text.split(/```\n?([\s\S]*?)```/g);
  parts.forEach((part, i) => {
    if (i % 2) { out.push(`<pre class="code ap"><code>${esc(part.replace(/\n$/, ""))}</code></pre>`); return; }
    for (const b of part.split(/\n{2,}/).map((x) => x.trim()).filter(Boolean)) {
      const lines = b.split("\n");
      if (/^###\s/.test(lines[0])) { out.push(`<h4>${inline(lines[0].replace(/^###\s+/, ""))}</h4>`); if (lines.length > 1) out.push(md(lines.slice(1).join("\n"))); continue; }
      if (/^##\s/.test(lines[0])) { out.push(`<h3>${inline(lines[0].replace(/^##\s+/, ""))}</h3>`); if (lines.length > 1) out.push(md(lines.slice(1).join("\n"))); continue; }
      if (lines.length >= 2 && lines.every((l) => /^\|.*\|$/.test(l.trim())) && /^\|[\s:|-]+\|$/.test(lines[1].trim())) {
        const cells = (l) => l.trim().slice(1, -1).split("|").map((c) => c.trim());
        out.push(`<div class="tablewrap"><table class="ctable"><thead><tr>${cells(lines[0]).map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${lines.slice(2).map((l) => `<tr>${cells(l).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
        continue;
      }
      if (lines.every((l) => /^\s*-\s/.test(l))) { out.push(`<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*-\s+/, ""))}</li>`).join("")}</ul>`); continue; }
      if (lines.every((l) => /^\s*\d+\.\s/.test(l))) { const from = parseInt(lines[0], 10); out.push(`<ol${from > 1 ? ` start="${from}"` : ""}>${lines.map((l) => `<li>${inline(l.replace(/^\s*\d+\.\s+/, ""))}</li>`).join("")}</ol>`); continue; }
      out.push(`<p>${lines.map(inline).join("<br>")}</p>`);
    }
  });
  return out.join("");
}

