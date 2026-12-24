// Playing the crawler on the site. The game runs on the server, on the student's own classes (algs-grader/server/Dungeon.java), and this file
// draws it. Each key is one command. The page keeps every command and the seed, so the server can always get back to the same place.
// The pictures and sounds, in game/, are the crawler project's own (CC0).
import { esc } from "./editor.js";

const $ = (s, r = document) => r.querySelector(s), PIC = {}, SND = {};
const pic = (n) => PIC[n] ||= new Promise((ok) => { const i = new Image(); i.onload = () => { PIC[n].img = i; ok(i); }; i.onerror = () => ok(null); i.src = `game/${n}.png`; });
const PICS = ["floor", "wall", "door", "loot", "player", "monster", "monster_grub", "monster_bat", "monster_ogre", "boss", "npc", "powerup", "sword", "arrow", "stone", "bolt"];
const STEP = { w: [-1, 0], s: [1, 0], a: [0, -1], d: [0, 1] }, KEYS = { ArrowUp: "w", ArrowDown: "s", ArrowLeft: "a", ArrowRight: "d" };
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let sound = false;
const play = (n, loop) => { if (!sound) return; const a = SND[n] ||= new Audio(`game/${n}.mp3`); a.loop = !!loop; a.volume = loop ? .35 : .6; a.currentTime = 0; a.play().catch(() => {}); };
const hush = () => Object.values(SND).forEach((a) => a.pause());
// Which sound goes with a line the game says. The same rules as the game's own window.
function soundOf(f) {
  const has = (l, ...w) => w.some((x) => l.includes(x)); if (f.mode === "talk") return "talk";
  for (const l of [...f.log].reverse()) { const s = has(l, "YOU WIN") ? "win" : has(l, "GAME OVER") ? "lose" : l.startsWith("----- LEVEL") || has(l, "door is open") ? "door" : has(l, "roars", "enraged") ? "roar" : has(l, "slams", "shakes") ? "quake" : has(l, "defeated") ? "defeat" : f.hurt ? "hurt" : has(l, " hits ") && f.hit !== undefined ? "hit" : l.startsWith("You found") ? "loot" : l.startsWith("Power up") ? "powerup" : has(l, "potion", "mended") ? "potion" : has(l, "burns", "fizzles") ? "cast" : has(l, "hits nothing") ? "shoot" : has(l, "bump", "sealed") ? "bump" : ""; if (s) return s; }
  return "";
}

/**
 * Puts the game in host. send(body) asks the server and gives back its answer. ended(scores) gets the table of high scores after a game.
 * stop: { label, go } is the button that leaves the game. broken(answer), if given, shows a compile error in the editor instead of here.
 * Gives back a function that closes the game.
 */
export function openGame(host, { send, ended = () => {}, stop = null, broken = null, level = 1, who = "Your" }) {
  let moves = [], seed = 0, start = level, got = 0, f = null, busy = false, seen = null, fx = {}, shut = false, raf = 0, game = 0, queue = [];
  host.innerHTML = `<div class="gm" role="region" aria-label="The crawler">
    <div class="gm-main"><div class="gm-stage" id="gmstage" tabindex="0" role="application" aria-label="The dungeon. Arrow keys move. The messages below say what happens."><canvas id="gmcanvas" aria-hidden="true"></canvas><div class="gm-over" id="gmover"></div></div>
      <div class="gm-log" id="gmlog" role="log" aria-label="Messages" tabindex="0"></div></div>
    <aside class="gm-side"><div class="row"><button class="btn small" id="gmnew">New game</button><button class="btn small ghost" id="gmsound" aria-pressed="false">Sound: off</button>${stop ? `<button class="btn small ghost" id="gmstop">${esc(stop.label)}</button>` : ""}</div>
      <div id="gmhud"></div></aside></div>`;
  const stage = $("#gmstage", host), cv = $("#gmcanvas", host), over = $("#gmover", host), log = $("#gmlog", host), hud = $("#gmhud", host), g = cv.getContext("2d");
  PICS.forEach((n) => pic(n).then(draw));
  $("#gmnew", host).onclick = () => menu(); if (stop) $("#gmstop", host).onclick = () => stop.go();
  $("#gmsound", host).onclick = (e) => { sound = !sound; e.target.textContent = "Sound: " + (sound ? "on" : "off"); e.target.setAttribute("aria-pressed", sound); if (sound) play("music", true); else hush(); stage.focus(); };

  const cover = (html) => { over.innerHTML = html ? `<div class="gm-card">${html}</div>` : ""; over.hidden = !html; };
  function menu() {
    game++; queue = []; busy = false;
    cover(`<h2>The crawler</h2><p>Find the door on each level. Walk into a monster to hit it, and into a person to talk.</p><div class="row"><button class="btn primary" id="gm1">Start at level 1</button><button class="btn" id="gm4">${who === "Your" ? "Play your own level" : "Play their own level"}</button></div>`);
    $("#gm1", over).onclick = () => begin(1); $("#gm4", over).onclick = () => begin(4); $(start === 4 ? "#gm4" : "#gm1", over).focus();
  }
  function begin(l) { game++; start = l; seed = Math.floor(Math.random() * 2 ** 31); moves = []; queue = []; got = -1; f = null; busy = false; log.innerHTML = ""; hud.innerHTML = ""; cover("<p>Building the game from " + (who === "Your" ? "your" : "their") + " classes...</p>"); stage.focus(); pump(); }

  // One request at a time. Keys pressed while it is out go together in the next one.
  async function pump() {
    if (busy || shut || !(queue.length || got < 0)) return; busy = true; const mine = game; moves.push(...queue); queue = [];
    let r; try { r = await send({ from: got, moves, seed, level: start }); } catch (e) { r = { error: "The server did not answer. Check the connection.", again: true }; }
    if (shut || mine !== game) return;
    for (const x of r.frames || []) { got++; show(x); }
    busy = false;
    if (r.compile) { if (broken) return broken(r); cover(`<h2>It does not compile</h2><p>${who} classes do not compile yet, so there is no game to play.</p><pre>${esc(r.compile)}</pre>`); return; }
    if (r.error) { moves.length = Math.max(0, got); seen = null; cover(`<h2>The game stopped</h2><p>${esc(r.error)}</p><div class="row">${r.again ? '<button class="btn primary" id="gmagain">Try again</button>' : ""}<button class="btn" id="gmmenu">Start a new game</button></div>`); const a = $("#gmagain", over); if (a) { a.onclick = () => { if (f) card(); else cover("<p>One moment...</p>"); pump(); stage.focus(); }; a.focus(); } $("#gmmenu", over).onclick = menu; return; }
    guess(); draw(); pump();
  }
  function command(c) {
    if (!f || shut || !over.hidden && f.mode !== "talk" || queue.length > 3) return; if (f.mode === "talk" ? !/^[12]?$/.test(c) : f.mode !== "play" || /^[12]?$/.test(c)) return;
    if (f.mode === "talk") { if (busy || queue.length) return; const two = f.talk.length > 2; if (two && !c) return; if (!two) c = ""; }
    queue.push(c); guess(); draw(); pump();
  }
  // Where the leader will be, for steps onto plain floor, so that a key is answered at once. The server's answer replaces it.
  function guess() {
    if (!f || f.mode !== "play") { seen = null; return; } let [r, c, d] = f.at; const wait = [...moves.slice(Math.max(0, got)), ...queue];
    for (const m of wait) { const s = STEP[m]; if (!s) { const t = m.match(/ ([wasd])$/); if (t) d = t[1]; continue; } d = m; const t = f.rows[r + s[0]]?.[c + s[1]]; if (/[.@MB]/.test(t || "") && !f.monsters.some((x) => x[6] && x[3] === r + s[0] && x[4] === c + s[1])) { r += s[0]; c += s[1]; } else if (t !== "#") break; }
    seen = [r, c, d];
  }

  function show(x) {
    const now = performance.now(); f = x; if (x.mode === "broken") f.monsters ||= [];
    if (x.hit !== undefined) fx.hit = [x.hit, now]; if (x.hurt) fx.hurt = now; if (x.shake && !calm()) fx.shake = now; if (x.shot) fx.shot = [x.shot, now]; if (x.hit !== undefined && !x.shot) fx.sword = now;
    const lines = (x.log || []).filter((l) => l.trim());
    log.insertAdjacentHTML("beforeend", lines.map((l) => `<p>${/^----- /.test(l) ? `<b>${esc(l.replace(/^-+ | -+$/g, ""))}</b>` : esc(l)}</p>`).join("") + (x.out ? (x.out.every((l) => /^[#.@M$+N*B^ \w]{3,}$/.test(l) && l.length === x.out[0].length) ? `<pre>${esc(x.out.join("\n"))}</pre>` : x.out.map((l) => `<p>${esc(l)}</p>`).join("")) : "") + (x.printed ? `<p class="small muted">Printed by ${who === "Your" ? "your" : "their"} code:</p><pre>${esc(x.printed)}</pre>` : ""));
    while (log.children.length > 200) log.firstChild.remove(); log.scrollTop = log.scrollHeight;
    const s = soundOf(x); if (s) play(s); if (x.rows) side(); card(); if (x.scores) ended(x.scores);
  }
  function card() {
    if (f.mode === "talk") { const [n, t, a, b] = f.talk; cover(`<h2>${esc(n)}</h2><p>${esc(t)}</p><div class="gm-say">${a ? `<button class="btn" data-c="1">1. ${esc(a)}</button><button class="btn" data-c="2">2. ${esc(b)}</button>` : '<button class="btn primary" data-c="">Go on (Enter)</button>'}</div>`); over.querySelectorAll("[data-c]").forEach((k) => (k.onclick = () => { command(k.dataset.c); stage.focus(); })); }
    else if (f.mode === "won" || f.mode === "lost") { cover(`<h2>${f.mode === "won" ? "You got out" : "The party has fallen"}</h2><p>${f.turns} turns.</p><div class="row"><button class="btn primary" id="gmre">Play again</button><button class="btn" id="gmmenu">Choose a level</button></div>`); $("#gmre", over).onclick = () => begin(start); $("#gmmenu", over).onclick = menu; if (host.contains(document.activeElement)) $("#gmre", over).focus(); }
    else if (f.mode === "broken") { cover("<h2>The level did not load</h2><p>The messages below say what to fix.</p>"); }
    else cover("");
  }
  const bar = (a, b, k) => `<span class="gm-bar ${k}"><i style="width:${Math.max(0, Math.min(100, (100 * a) / (b || 1)))}%"></i></span>`;
  function side() {
    const boss = f.monsters.find((m) => m[5] && m[6]), on = document.activeElement?.dataset?.c, key = (k, c, t, more = "") => `<button class="btn small" data-c="${c}" title="${esc(t)}"><kbd>${k}</kbd> ${esc(t)}${more}</button>`;
    hud.innerHTML = `<h2>Level ${f.level}${f.level === 4 ? (who === "Your" ? ", yours" : ", theirs") : ""}</h2><ul class="gm-party">${f.party.map(([n, h, m, lead]) => `<li class="${lead ? "lead" : ""}"><span>${lead ? "▸ " : ""}${esc(n)}</span>${bar(h, m, h * 3 <= m ? "low" : "")}<span class="num">${h}/${m}</span></li>`).join("")}<li><span>Mana</span>${bar(f.mana[0], f.mana[1], "mana")}<span class="num">${f.mana[0]}/${f.mana[1]}</span></li>${boss ? `<li><span>${esc(boss[0])}</span>${bar(boss[1], boss[2], "low")}<span class="num">${boss[1]}/${boss[2]}</span></li>` : ""}</ul>
      <p class="small">${esc(f.bag.replace(/ {2,}/g, " · "))}${f.powers.map(([n, t]) => ` · ${esc(n)} (${t} turns)`).join("")}${f.sealed ? "<br>The door is sealed until the boss falls." : ""}</p>
      <div class="gm-keys">${key("F", "fire", "Arrow")}${key("T", "throw", "Stone")}${f.spells.slice(0, 9).map(([n, c, aimed], i) => key(i + 1, `cast ${i + 1}${aimed ? " ?" : ""}`, n, ` <span class="muted">${c}</span>`)).join("")}${(f.choices || []).map((t, i) => (t ? key("HJK"[i], `choose ${i + 1}`, t) : "")).join("")}${key("P", "potion", "Potion")}${key("L", "lead", "Next leader")}${key("X", "special", "Special")}${key("U", "use", "Use item")}${key("M", "monsters", "Monsters")}${key("V", "minimap", "Minimap")}</div>
      <div class="gm-pad" aria-label="Move">${[["w", "▲", "Up"], ["a", "◀", "Left"], ["s", "▼", "Down"], ["d", "▶", "Right"]].map(([c, t, l]) => `<button class="btn small ${c}" data-c="${c}" aria-label="${l}">${t}</button>`).join("")}</div>
      <p class="small muted">${f.yours.length ? `${who} classes in this game: <b>${f.yours.map(esc).join(", ")}</b>.` : `None of ${who === "Your" ? "your" : "their"} classes are in the game yet. The first is Monster, from Quest 18.`}</p>`;
    hud.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => { act(b.dataset.c); stage.focus(); })); if (on) hud.querySelector(`[data-c="${on}"]`)?.focus();
  }
  // Fire, throw, special, and the aimed spells go the way the leader faces.
  function act(c) { const d = seen?.[2] || f?.at[2] || "d"; command(/^(fire|throw|special)$/.test(c) ? `${c} ${d}` : c.replace("?", d)); }

  function draw() {
    if (shut || !f?.rows) return; const now = performance.now(), rows = f.rows, R = rows.length, C = Math.max(...rows.map((r) => r.length)), w = stage.clientWidth, h = stage.clientHeight, dpr = window.devicePixelRatio || 1; if (!w || !h) return;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const [pr, pc, pd] = seen || f.at, T = Math.max(32, Math.min(72, Math.floor(Math.min(w / C, h / R)))), cam = (size, n, at) => (n * T <= size ? (size - n * T) / 2 : Math.min(0, Math.max(size - n * T, size / 2 - (at + .5) * T)));
    let ox = cam(w, C, pc), oy = cam(h, R, pr); const sh = fx.shake ? 1 - (now - fx.shake) / 350 : 0; if (sh > 0) { ox += Math.sin(now / 11) * 8 * sh; oy += Math.cos(now / 14) * 6 * sh; }
    const beat = calm() ? 0 : Math.floor(now / 450); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingEnabled = false; g.fillStyle = "#10141c"; g.fillRect(0, 0, w, h); ox = Math.round(ox); oy = Math.round(oy);
    const put = (n, r, c, turn = 0, size = 1, col = "#a55") => { const i = PIC[n]?.img, x = ox + c * T, y = oy + r * T, s = T * size; if (!i) { g.fillStyle = col; g.fillRect(x + 4, y + 4, T - 8, T - 8); return; } const four = i.height >= 2 * i.width, h = four ? i.height / 4 : i.height, many = Math.max(1, Math.floor(i.width / h)), w = many > 1 ? h : i.width, sx = many > 1 ? w * (beat % many) : 0, sy = four ? h * "sadw".indexOf(pd) : 0; if (!turn) return g.drawImage(i, sx, sy, w, h, x + (T - s) / 2, y + (T - s) / 2, s, s); g.save(); g.translate(x + T / 2, y + T / 2); g.rotate(turn); g.drawImage(i, sx, 0, w, h, -s / 2, -s / 2, s, s); g.restore(); };
    const blink = (t) => t && now - t < 300 && !calm() && Math.floor((now - t) / 50) % 2 === 0, turnOf = ([dr, dc]) => Math.atan2(dr, dc) || 0;
    for (let r = 0; r < R; r++) for (let c = 0; c < rows[r].length; c++) { const t = rows[r][c]; if (t === "#") { put("wall", r, c, 0, 1, "#605a70"); continue; } put("floor", r, c, 0, 1, "#5c544a"); const n = { "+": "door", $: "loot", "*": "powerup", N: "npc" }[t]; if (n) { if (t === "+" && f.sealed) g.globalAlpha = .45; put(n, r, c); g.globalAlpha = 1; } }
    f.monsters.forEach((m, i) => {
      const hit = fx.hit?.[0] === i ? fx.hit[1] : 0; if (!m[6] && !(hit && now - hit < 250)) return; if (blink(hit)) return;
      const n = "monster_" + m[0].toLowerCase(); put(m[5] ? "boss" : PIC[n]?.img ? n : "monster", m[3], m[4], 0, m[5] ? 1.25 : 1); const x = ox + m[4] * T, y = oy + m[3] * T; g.fillStyle = "#141414"; g.fillRect(x + 4, y - 4, T - 8, 6); g.fillStyle = "#e64646"; g.fillRect(x + 4, y - 4, ((T - 8) * Math.max(0, m[1])) / (m[2] || 1), 6);
    });
    for (const [r, c, t] of f.marks || []) { const x = ox + (c + .5) * T, y = oy + (r + .5) * T; g.fillStyle = "#f2c14e"; g.strokeStyle = "#141414"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, T * .32, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#141414"; g.font = `bold ${Math.round(T * .38)}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t, x, y + 1); }
    if (!blink(fx.hurt)) put("player", pr, pc, 0, 1, "#5c88e6");
    const [dr, dc] = STEP[pd], jab = fx.sword && now - fx.sword < 140 ? .85 : .5; if (f.mode !== "lost") put("sword", pr + dr * jab, pc + dc * jab, turnOf([dr, dc]), .55, "#ccd");
    if (fx.shot) { const [[kind, r, c, dy, dx, len], t] = fx.shot, k = (now - t) / 45; if (k < len) put(PICS.includes(kind) ? kind : "bolt", r + dy * k, c + dx * k, turnOf([dy, dx]), .8, "#7bf"); }
    if ([fx.hit?.[1], fx.hurt, fx.shake, fx.sword, fx.shot?.[1]].some((t) => t && now - t < 420)) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
  }

  const onKey = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; let c;
    if (f?.mode === "talk") { if (k === "Enter" || k === " ") c = ""; else if (k === "1" || k === "2") c = k; else return; }
    else if (over.hidden) c = KEYS[k] || (STEP[k] ? k : { f: "fire", t: "throw", p: "potion", l: "lead", x: "special", u: "use", h: "choose 1", j: "choose 2", k: "choose 3", m: "monsters", v: "minimap" }[k] || (/^[1-9]$/.test(k) && f?.spells?.[k - 1] ? `cast ${k}${f.spells[k - 1][2] ? " ?" : ""}` : undefined));
    if (c === undefined) return; if (e.target.closest("button") && (k === "Enter" || k === " ")) return; e.preventDefault(); act(c);
  };
  host.addEventListener("keydown", onKey); const size = new ResizeObserver(draw); size.observe(stage); const breathe = setInterval(draw, 450); menu();   // a picture wider than it is tall has more than one frame, and the player's has a row for each way it can face
  return () => { shut = true; game++; clearInterval(breathe); cancelAnimationFrame(raf); size.disconnect(); host.removeEventListener("keydown", onKey); hush(); host.innerHTML = ""; };
}
