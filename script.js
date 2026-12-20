/* =========================================================
   JATI WISNU PORTFOLIO, script
   Bagian yang sering diedit ada di paling atas: DATA PROJECT, SERTIFIKAT, TECH STACK.
   ========================================================= */

/* ===================== DATA ===================== */
const designTools = ["Picsart", "Canva", "Ibis Paint X"];

// Logo untuk pill "Tools used". Kunci = nama persis seperti di field "tools".
// src = file logo, fb = huruf cadangan kalau file belum ada, c = warna huruf cadangan.
const toolLogos = {
  "Unity": { src: "assets/tech/unity.png", fb: "U", c: "#222" },
  "C#": { src: "assets/tech/csharp.png", fb: "C#", c: "#5b46e0" },
  "C++": { src: "assets/tech/cpp.png", fb: "C+", c: "#00599c" },
  "Kotlin": { src: "assets/tech/kotlin.png", fb: "Kt", c: "#7f52ff" },
  "JavaScript": { src: "assets/tech/javascript.png", fb: "JS", c: "#b59800" },
  "Node.js": { src: "assets/tech/nodejs.png", fb: "No", c: "#3c873a" },
  "HTML": { src: "assets/tech/html.png", fb: "HT", c: "#e44d26" },
  "CSS": { src: "assets/tech/css.png", fb: "CS", c: "#2965f1" },
  "Google Apps Script": { src: "assets/tech/appsscript.png", fb: "GS", c: "#4285f4" },
  "Android Studio": { src: "assets/tech/androidstudio.png", fb: "AS", c: "#3ddc84" },
  "VS Code": { src: "assets/tools/vscode.png", fb: "VS", c: "#0a7acc" },
  "Antigravity": { src: "assets/tools/antigravity.png", fb: "AG", c: "#3b82f6" },
  "Canva": { src: "assets/tools/canva.png", fb: "Ca", c: "#00a3ad" },
  "Picsart": { src: "assets/tools/picsart.png", fb: "Pa", c: "#b3139b" },
  "PixelLab": { src: "assets/tools/pixellab.png", fb: "PL", c: "#e8590c" },
  "Pixelorama": { src: "", fb: "Px", c: "#e5001c" },
  "Alight Motion": { src: "assets/tools/alightmotion.png", fb: "AM", c: "#0a84c6" },
  "CapCut": { src: "assets/tools/capcut.png", fb: "CC", c: "#222222" },
  "Ibis Paint X": { src: "assets/tools/ibispaint.png", fb: "iP", c: "#e5383b" }
};

// Semua karya dalam satu daftar. "cat" menentukan filter (Game, Web, Graphic Design).
// Mau tambah karya? Salin satu blok { ... }, tempel di bawahnya, jangan lupa koma.
// gallery = beberapa gambar (popup bisa digeser). image = satu gambar saja. Tanpa keduanya = "Screenshots coming soon".
// thumb = gambar kartu (4:5), thumbSmall = gambar kecil di strip popup.
const projects = [
  {
    cat: "Game", title: "Ojol Rush", badge: "In development",
    desc: "A 2D top-down endless dodger: avoid obstacles for as long as you can.",
    tools: ["Unity", "C#"],
    thumb: "assets/ojol-rush.png",
    gallery: [
      { caption: "Logo", thumb: "assets/ojol-rush.png", src: "assets/ojol-rush.png" },
      { caption: "Gameplay", desc: "Weaving through highway traffic on a motorbike. Dodge the trucks, collect coins, and keep your score multiplier going.", thumb: "assets/game/gameplay-thumb.jpg", src: "assets/game/gameplay.gif" },
      { caption: "Main Menu", desc: "The main menu, with buttons for playing, the shop, credits, and exiting.", thumb: "assets/game/mainmenu-thumb.jpg", src: "assets/game/mainmenu.jpg" },
      { caption: "Garage", desc: "The garage, where you browse locked motorbikes and unlock new ones with the coins you've earned.", thumb: "assets/game/shopmenu-thumb.jpg", src: "assets/game/shopmenu.jpg" }
    ],
    features: [
      "Endless dodging down a multi-lane highway",
      "Score multiplier that climbs the longer you survive",
      "Collect Rp coins along the road",
      "Three helmets as lives, with a local highscore",
      "Garage shop to unlock new motorbikes and maps with your coins"
    ]
  },
  {
    cat: "Game", title: "Pandora: Fang", badge: "Early stage",
    desc: "A side-view pixel-art RPG starring Lino. It's still at the very beginning: the hero can already move and jump, and the world around him is slowly being built.",
    tools: ["Unity", "C#", "Pixelorama"],
    features: [
      "Hand-drawn pixel-art hero with idle, run, jump and defend animations",
      "Side-view movement and jumping in Unity",
      "Layered parallax world planned for the levels"
    ]
  },
  {
    cat: "Web", title: "Jadi Dev", badge: "Beta",
    desc: "A short quiz for Computer Science students who aren't sure which specialization group to pick. Twelve casual questions lead to a matching group, a specific role, career paths, and three first steps to try this week.",
    tools: ["HTML", "CSS", "JavaScript", "Google Apps Script"],
    thumb: "assets/Web/jadidev-cover.jpg",
    gallery: [
      { caption: "Start", desc: "The start screen introduces the quiz and the four specialization groups.", thumb: "assets/Web/jadidev-start-thumb.jpg", src: "assets/Web/jadidev-start.jpg" },
      { caption: "Result", desc: "The result shows the best-matching group, a specific role, possible careers, and a match score for every group.", thumb: "assets/Web/jadidev-result-thumb.jpg", src: "assets/Web/jadidev-result.jpg" }
    ],
    features: [
      "12 casual questions with no right or wrong answers",
      "Matches you to one of four specialization groups",
      "Narrows it down to a specific role out of 16",
      "Career paths and three first steps to try this week",
      "Suggestion form and public reviews, stored in Google Sheets"
    ],
    live: "https://jaticoder.github.io/Jadi-Dev/",
    github: "https://github.com/jaticoder/Jadi-Dev"
  },
  {
    cat: "Web", title: "Compile & Conquer", badge: "In development",
    desc: "A 2D pixel-art browser game for learning C++. Every level has one boss: write the program correctly and the boss goes down. Made for fellow Computer Science freshmen who are just starting to code.",
    tools: ["HTML", "CSS", "JavaScript"],
    thumb: "assets/Web/compile-cover.jpg",
    gallery: [
      { caption: "Main Menu", desc: "The start screen: the hero faces the first boss, the Print Slime, with buttons to continue, open settings, or go back to the portfolio.", thumb: "assets/Web/compile-menu-thumb.jpg", src: "assets/Web/compile-menu.jpg" },
      { caption: "Level 1", desc: "Level 1 teaches cout. The task and the expected output sit on the left, and the code editor with faded guide text sits on the right.", thumb: "assets/Web/compile-level-thumb.jpg", src: "assets/Web/compile-level.jpg" }
    ],
    features: [
      "One boss per concept, from cout all the way to loops",
      "Real C++ code, compiled online and checked against the expected output",
      "Grey ghost text that guides you, and you still type everything yourself",
      "Friendly error messages instead of raw compiler errors",
      "No lives, no timer, so you can retry as many times as you need",
      "Symbol buttons for typing code comfortably on a phone"
    ],
    live: "https://jaticoder.github.io/Compile-and-Conquer/",
    github: "https://github.com/jaticoder/Compile-and-Conquer"
  },
  {
    cat: "Graphic Design", title: "Thuram", badge: "Poster", tools: designTools,
    desc: "Thuram (Inter Milan) poster on a lavender background with a big dark-blue circle. A brush-style title across the top, with touches of the French flag colors in the corners.",
    thumb: "assets/desain/thuram-thumb.jpg", image: "assets/desain/thuram.jpg"
  },
  {
    cat: "Graphic Design", title: "Neymar", badge: "Poster", tools: designTools,
    desc: "Neymar poster in a Barcelona kit. A cream background with a halftone dot texture, slanted name letters striped in blue and red, and several photo cutouts layered together. The tagline reads 'The Last Jogo Bonito'.",
    thumb: "assets/desain/neymar-thumb.jpg", image: "assets/desain/neymar.jpg"
  },
  {
    cat: "Graphic Design", title: "Rashford", badge: "Poster", tools: designTools,
    desc: "Rashford poster in a Barcelona jersey. A deep dark-blue mood with a giant gradient name behind three photo cutouts, plus a glow effect along the edges.",
    thumb: "assets/desain/rashford-thumb.jpg", image: "assets/desain/rashford.jpg"
  },
  {
    cat: "Graphic Design", title: "Cristiano Ronaldo", badge: "Poster", tools: designTools,
    desc: "'The GOAT' poster for Cristiano Ronaldo at Al Nassr. Black-and-white photos with thick white outlines, paired with yellow kits that keep their color, over a stadium background and a large club logo.",
    thumb: "assets/desain/ronaldo-thumb.jpg", image: "assets/desain/ronaldo.jpg"
  },
  {
    cat: "Graphic Design", title: "Lionel Messi", badge: "Poster", tools: designTools,
    desc: "Messi poster in Inter Miami pink. A big close-up face meets a small figure running to celebrate a goal, complete with curved text reading 'The Greatest of All Time', the number 10, and a signature.",
    thumb: "assets/desain/messi-thumb.jpg", image: "assets/desain/messi.jpg"
  },
  {
    cat: "Graphic Design", title: "Bruno Fernandes", badge: "Poster", tools: designTools,
    desc: "Bruno Fernandes poster (Manchester United, number 8). Big 'FERNANDES' typography sits behind the player, with a faint giant number 8 and a brush-style handwritten 'Bruno' over a red grainy background.",
    thumb: "assets/desain/bruno-thumb.jpg", image: "assets/desain/bruno.jpg"
  }
];

// Sertifikat dan prestasi. Mau tambah? Salin satu blok, jangan lupa koma.
const achievements = [
  { badge: "Finalist", title: "Artificial Intelligence Competition of Revolution", org: "Informers Ideathon : AI Core 2026, Universitas Tanjungpura", date: "10 October 2026", thumb: "assets/sertifikat/aicor-thumb.jpg", image: "assets/sertifikat/aicor.jpg" },
  { badge: "Participant", title: "UNTAN Programming Contest VI", org: "Computer Science Student Association (HMIF), Universitas Tanjungpura", date: "October 2026", thumb: "assets/sertifikat/upc-thumb.jpg", image: "assets/sertifikat/upc.jpg" },
  { badge: "Participant", title: "Powerful Persona Class", org: "UNTAN INSPIRE: Self-Development Training, LSP UNTAN & Empat Pilar Learning Centre", date: "21 November 2026", thumb: "assets/sertifikat/powerful-persona-thumb.jpg", image: "assets/sertifikat/powerful-persona.jpg" },
  { badge: "Jago Koding", title: "Programming Logic Fundamentals", org: "Kodingmu.id", date: "2 December 2026", thumb: "assets/sertifikat/jago-koding-thumb.jpg", image: "assets/sertifikat/jago-koding.jpg" }
];

// Tech stack. Mau tambah? Salin satu baris { n, s?, src, fb, c }.
const stackGroups = [
  { title: "Programming languages", items: [
    { n: "C#", s: "Main language", t: "C#" }, { n: "C++", t: "C++" }, { n: "Kotlin", t: "Kotlin" }, { n: "Python", src: "assets/tech/python.png", fb: "Py", c: "#3776ab" }, { n: "JavaScript", t: "JavaScript" }] },
  { title: "Game engine and runtime", items: [{ n: "Unity", s: "Main engine", t: "Unity" }, { n: "Node.js", t: "Node.js" }] },
  { title: "Web technologies", items: [{ n: "HTML", s: "Structure", t: "HTML" }, { n: "CSS", s: "Styling", t: "CSS" }, { n: "Apps Script", s: "by Google", t: "Google Apps Script" }] },
  { title: "Code editors and IDEs", items: [{ n: "Android Studio", t: "Android Studio" }, { n: "VS Code", t: "VS Code" }, { n: "Antigravity", t: "Antigravity" }] },
  { title: "Design and pixel art", items: [{ n: "Canva", t: "Canva" }, { n: "Picsart", t: "Picsart" }, { n: "Ibis Paint X", t: "Ibis Paint X" }, { n: "PixelLab", t: "PixelLab" }] },
  { title: "Video editing", items: [{ n: "Alight Motion", t: "Alight Motion" }, { n: "CapCut", t: "CapCut" }] }
];

/* ===================== UTIL ===================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } } };
const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const mulberry = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ===================== TEKS RANSOM ===================== */
// [nama font, skala ukuran, boleh huruf kecil]
const RANSOM_FONTS = [["Anton", 1, false], ["Abril Fatface", 1, true], ["Playfair Display", 1, true], ["Rubik Mono One", .8, false], ["Permanent Marker", 1, true], ["Special Elite", 1, true], ["Bungee", .88, false], ["Anton", 1, false]];
const RANSOM_STYLES = ["k", "w", "r", "k", "w", "n", "k", "w"];
function buildRansom(node, text) {
  const rnd = mulberry(hash(text));
  if (!node.getAttribute("aria-label") && !node.hasAttribute("aria-hidden")) node.setAttribute("aria-label", text);
  node.textContent = "";
  let i = 0, prev = "";
  for (const ch of text) {
    if (ch === " ") { node.append(el("span", "rs")); continue; }
    let st; do { st = RANSOM_STYLES[Math.floor(rnd() * RANSOM_STYLES.length)]; } while (st === prev && rnd() < .75);
    prev = st;
    const [ff, sc, lc] = RANSOM_FONTS[Math.floor(rnd() * RANSOM_FONTS.length)];
    const s = el("span", "rl " + st);
    s.setAttribute("aria-hidden", "true");
    s.textContent = lc && rnd() < .22 ? ch.toLowerCase() : ch;
    s.style.setProperty("--ff", `"${ff}", Impact, sans-serif`);
    s.style.setProperty("--r", (rnd() * 9 - 4.5).toFixed(1) + "deg");
    s.style.setProperty("--y", (rnd() * .16 - .08).toFixed(2) + "em");
    s.style.setProperty("--d", String(i * 45));
    s.style.fontSize = (sc * (.92 + rnd() * .22)).toFixed(2) + "em";
    node.append(s);
    i++;
  }
  node.style.setProperty("--n", String(i));
}
$$("[data-ransom]").forEach((n) => buildRansom(n, n.dataset.ransom));
$(".pl-center .ransom")?.classList.add("in");

/* ===================== SUARA (WebAudio, tanpa file) ===================== */
let ac = null, sfxOn = store.get("jw-sfx") !== "0";
const audio = () => {
  if (!sfxOn) return null;
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (ac.state === "suspended") ac.resume().catch(() => { });
  return ac;
};
function tone(f, d, type = "square", vol = .04, slide = 0, delay = 0) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .02);
}
function noise(d, vol = .05, delay = 0, hp = 1200) {
  const a = audio(); if (!a) return;
  const n = Math.floor(a.sampleRate * d), buf = a.createBuffer(1, n, a.sampleRate), data = buf.getChannelData(0);
  for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
  f.type = "highpass"; f.frequency.value = hp; s.buffer = buf; g.gain.value = vol;
  s.connect(f).connect(g).connect(a.destination); s.start(a.currentTime + delay);
}
// SFX asli (assets/sfx). Mau tukar suara? Cukup ganti nama file di SAMPLE_FILES,
// atau ubah "pakai suara apa" di objek sfx di bawahnya. Kalau file gagal dimuat, otomatis pakai suara sintetis.
const SAMPLE_FILES = { hover: "assets/sfx/hover.wav", tick: "assets/sfx/tick.wav", confirm: "assets/sfx/confirm.wav", whoosh: "assets/sfx/whoosh.wav" };
const samples = {}; let samplesLoading = false;
function loadSamples(a) {
  if (samplesLoading) return; samplesLoading = true;
  Object.entries(SAMPLE_FILES).forEach(([k, u]) => fetch(u).then((r) => r.arrayBuffer()).then((b) => a.decodeAudioData(b)).then((buf) => { samples[k] = buf; }).catch(() => { }));
}
let lastPlay = {};
function play(name, vol = 1, rate = 1, minGap = 0) {
  const a = audio(); if (!a) return true;                 // suara mati: anggap sudah "diputar"
  loadSamples(a);
  const buf = samples[name]; if (!buf) return false;      // belum siap: pakai suara sintetis
  const now = performance.now(); if (now - (lastPlay[name] || 0) < minGap) return true; lastPlay[name] = now;
  const src = a.createBufferSource(), g = a.createGain();
  src.buffer = buf; src.playbackRate.value = rate; g.gain.value = vol;
  src.connect(g).connect(a.destination); src.start(); return true;
}
const jitter = () => .96 + Math.random() * .08;
const sfx = {
  hover: () => play("hover", 1.9, jitter(), 70) || (tone(1040, .05, "square", .018), tone(1560, .05, "square", .012, 0, .03)),
  click: () => play("confirm", 1.6, 1, 120) || (tone(260, .12, "sawtooth", .05, -140), noise(.07, .035)),
  tab: () => play("tick", 2.2, jitter(), 80) || (tone(520, .07, "square", .035), tone(780, .09, "square", .035, 0, .06)),
  open: () => play("confirm", 1.8, 1.05, 120) || [523, 659, 784, 1047].forEach((f, i) => tone(f, .12, "square", .03, 0, i * .05)),
  close: () => play("tick", 2, .85, 80) || tone(600, .1, "square", .03, -300),
  page: () => play("whoosh", 2.2, 1, 200) || (noise(.35, .07, 0, 600), tone(180, .35, "sawtooth", .03, 320)),
  slam: () => { if (!play("whoosh", 2.6, .7, 200)) noise(.35, .09, 0, 300); tone(110, .3, "sine", .12, -70); },
  slam2: () => { play("tick", 2.4, .7, 0); tone(80, .28, "sine", .14, -40); noise(.1, .05, 0, 300); },
  thud: () => { tone(90, .4, "sine", .17, -45); noise(.14, .06, 0, 250); },
  step: (i) => play("tick", 1.5, 1 + i * .08, 0) || tone(700 + i * 90, .05, "square", .02),
  ok: () => play("confirm", 2, 1.15, 200) || [659, 784, 988, 1319].forEach((f, i) => tone(f, .14, "square", .035, 0, i * .07))
};
const sfxBtn = $("#sfx-btn");
const syncSfx = () => sfxBtn.setAttribute("aria-pressed", sfxOn ? "true" : "false");
syncSfx();
sfxBtn.addEventListener("click", () => { sfxOn = !sfxOn; store.set("jw-sfx", sfxOn ? "1" : "0"); syncSfx(); if (sfxOn) sfx.tab(); });

/* ===================== PARTIKEL + KURSOR ===================== */
const fx = $("#fx"), fctx = fx.getContext("2d");
let parts = [], fxRun = false, dpr = 1;
function sizeFx() { dpr = Math.min(devicePixelRatio || 1, 1.25); fx.width = innerWidth * dpr; fx.height = innerHeight * dpr; }
sizeFx(); addEventListener("resize", sizeFx);
function starPath(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); }
function emit(x, y, n, o = {}) {
  if (reduce || parts.length > 90) return;
  for (let i = 0; i < n; i++) {
    const a = o.angle != null ? o.angle + (Math.random() - .5) * 1.2 : Math.random() * Math.PI * 2, sp = (o.speed || 5) * (.4 + Math.random());
    parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (o.lift || 0), r: (o.size || 9) * (.5 + Math.random()), rot: Math.random() * 6, vr: (Math.random() - .5) * .4, life: 1, decay: o.decay || .022 + Math.random() * .02, kind: Math.random() < .72 ? "shard" : "dot", col: ["#e5001c", "#fff", "#e5001c", "#000"][Math.floor(Math.random() * 4)], g: o.g == null ? .22 : o.g });
  }
  if (!fxRun) { fxRun = true; requestAnimationFrame(tick); }
}
function tick() {
  fctx.setTransform(dpr, 0, 0, dpr, 0, 0); fctx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter((p) => p.life > 0);
  for (const p of parts) {
    p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.rot += p.vr; p.life -= p.decay;
    fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.rot); fctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
    fctx.fillStyle = p.col; fctx.strokeStyle = p.col === "#fff" ? "#000" : "#fff"; fctx.lineWidth = 2;
    if (p.kind === "dot") { fctx.beginPath(); fctx.arc(0, 0, p.r * .5, 0, 6.3); fctx.fill(); fctx.stroke(); }
    else { fctx.beginPath(); fctx.moveTo(-p.r, -p.r * .3); fctx.lineTo(p.r, 0); fctx.lineTo(-p.r * .2, p.r * .8); fctx.closePath(); fctx.fill(); }
    fctx.restore();
  }
  if (parts.length) requestAnimationFrame(tick); else { fxRun = false; fctx.clearRect(0, 0, innerWidth, innerHeight); }
}
const burst = (x, y, n = 14, o) => emit(x, y, n, Object.assign({ speed: 7, lift: 2 }, o));

const cursor = $("#cursor");
if (fine && !reduce) {
  document.body.classList.add("has-cursor");
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    cursor.classList.add("show"); cursor.style.transform = `translate3d(${e.clientX - 3}px,${e.clientY - 2}px,0)`;
    cursor.classList.toggle("hot", !!e.target.closest("a, button, [data-open], .pcard, input, textarea, label"));
  }, { passive: true });
  addEventListener("pointerdown", (e) => { cursor.classList.add("down"); burst(e.clientX, e.clientY, 10, { speed: 6, size: 8 }); });
  addEventListener("pointerup", () => cursor.classList.remove("down"));
}
// suara klik dan hover untuk semua elemen interaktif
document.addEventListener("click", (e) => { const t = e.target.closest("a, button, .pcard"); if (!t || t.closest(".tab, .filter, [data-go], .m-nav, .m-close, .lb-close, .m-strip, .card, .cert, .sfx-btn, #copy-mail")) return; sfx.click(); });
document.addEventListener("pointerover", (e) => {
  if (e.pointerType !== "mouse") return;
  const t = e.target.closest(".p5menu a, .nav a, .tab, .filter, .card, .cert, .tech, .btn, .social a");
  if (t && !t.contains(e.relatedTarget)) sfx.hover();
});

/* ===================== TRANSISI HALAMAN (gaya menu Persona 5) =====================
   1. menu lain terbang keluar, item yang ditekan menyala merah, halaman lama "menghantam"
   2. tiga lapis kertas robek (putih, merah, hitam) menyapu diagonal dari kiri
   3. nama tujuan ("PROJECTS", "ABOUT", ...) menghantam di tengah layar
   4. isi halaman diganti, kertas keluar ke kanan, halaman baru mendarat dengan pop */
const shutter = $("#shutter");
let busy = false;

/* Kertas transisi digambar SEKALI ke gambar (bintang + halftone + tepi robek tetap ada),
   lalu saat transisi cuma digeser. Jauh lebih ringan daripada clip-path + gradient yang digambar ulang. */
const STAR_TILE = ["M40 6l9 21 23 2-17 15 5 22-20-12-20 12 5-22-17-15 23-2z", "M40 16l6 14 15 1-11 10 3 15-13-8-13 8 3-15-11-10 15-1z", "M120 86l9 21 23 2-17 15 5 22-20-12-20 12 5-22-17-15 23-2z", "M120 96l6 14 15 1-11 10 3 15-13-8-13 8 3-15-11-10 15-1z"].map((d) => new Path2D(d));
let bakeUrls = [], bakeTimer = 0;
function bakeShutter() {
  const layers = $$(".wp", shutter); if (layers.length !== 3) return;
  const cw = innerWidth * 1.5, ch = innerHeight * 1.24, sc = Math.min(1, 1500 / cw), w = Math.ceil(cw * sc), h = Math.ceil(ch * sc);
  const kinds = ["w", "r", "k"];
  kinds.forEach((kind, li) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d"); g.scale(sc, sc);
    // bentuk dengan tepi robek (sama dengan clip-path lama)
    const e = cw * .034; g.beginPath();
    for (let k = 0; k <= 25; k++) g.lineTo(k % 2 ? e : 0, ch * k * .04);
    g.lineTo(cw, ch);
    for (let k = 24; k >= 0; k--) g.lineTo(k % 2 ? cw : cw - e, ch * k * .04);
    g.closePath(); g.save(); g.clip();
    if (kind === "w") { g.fillStyle = "#fff"; g.fillRect(0, 0, cw, ch); }
    else if (kind === "r") {
      g.fillStyle = "#e5001c"; g.fillRect(0, 0, cw, ch); g.fillStyle = "rgba(0,0,0,.38)";
      g.beginPath(); for (let y = 7.5; y < ch + 15; y += 15) for (let x = 7.5; x < cw + 15; x += 15) { g.moveTo(x + 2.5, y); g.arc(x, y, 2.5, 0, 6.2832); } g.fill();
    } else {
      g.fillStyle = "#000"; g.fillRect(0, 0, cw, ch); g.strokeStyle = "#252529"; g.lineWidth = 3;
      for (let ty = 0; ty < ch; ty += 160) for (let tx = 0; tx < cw; tx += 160) { g.save(); g.translate(tx, ty); STAR_TILE.forEach((p) => g.stroke(p)); g.restore(); }
    }
    g.restore();
    c.toBlob((blob) => {
      if (!blob) return; const u = URL.createObjectURL(blob), old = bakeUrls[li]; bakeUrls[li] = u;
      layers[li].style.clipPath = "none"; layers[li].style.background = `url(${u}) 0 0 / 100% 100% no-repeat`;
      if (old) setTimeout(() => URL.revokeObjectURL(old), 3000);
    });
  });
}
if (!reduce) {
  if (window.requestIdleCallback) requestIdleCallback(bakeShutter, { timeout: 1500 }); else setTimeout(bakeShutter, 300);
  addEventListener("resize", () => { clearTimeout(bakeTimer); bakeTimer = setTimeout(bakeShutter, 400); });
  // muat font huruf gunting lebih awal supaya tidak tersendat saat kata tujuan muncul
  if (document.fonts && document.fonts.load) RANSOM_FONTS.forEach(([ff]) => document.fonts.load(`40px "${ff}"`, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz").catch(() => {}));
}
const POP = "cubic-bezier(.2,.9,.2,1.15)";
const WORDS = { home: "MENU", about: "ABOUT", portfolio: "PORTFOLIO", contact: "CONTACT", projects: "PROJECTS", certificates: "CERTIFICATES", stack: "TECH STACK" };
async function transition(mid, opts = {}) {
  if (reduce) { mid(); return; }
  if (busy) return; busy = true;
  const [pw, pr, pk] = $$(".wp", shutter), layers = [pw, pr, pk], word = $("#sh-word");
  const leaving = $(".section.open") || hero, kept = [];
  const sk = (x) => `translateX(${x}%) skewX(-20deg)`;
  try {
    const lbl = opts.label || "MENU"; buildRansom(word, lbl); word.style.setProperty("--fs", `min(9.5rem, ${(86 / (lbl.length * 1.02)).toFixed(1)}vw)`); word.classList.remove("in"); void word.offsetWidth;
    shutter.classList.add("run"); sfx.page();
    // 1. menu terbang keluar + halaman lama menghantam
    if (opts.menu) {
      const items = $$("#p5menu li"), me = opts.menu.closest("li"), mi = items.indexOf(me);
      opts.menu.classList.add("pressed");
      items.forEach((li, i) => { if (li !== me) kept.push(li.animate([{ translate: "0 0", opacity: 1 }, { translate: "130% 0", opacity: 0 }], { duration: 240, delay: Math.abs(i - mi) * 30, easing: "cubic-bezier(.6,0,.9,.5)", fill: "forwards" })); });
    }
    kept.push(leaving.animate([{ transform: "none" }, { transform: "scale(1.12) rotate(-1.6deg) skewX(3deg)" }], { duration: 300, delay: 60, easing: "cubic-bezier(.5,0,.9,.4)", fill: "forwards" }));
    // 2. kertas robek menyapu masuk
    const ins = layers.map((l, i) => l.animate([{ transform: sk(-112) }, { transform: sk(0) }], { duration: 250, delay: 70 + i * 55, easing: "cubic-bezier(.15,.85,.2,1)", fill: "forwards" }));
    // 3. kata tujuan menghantam
    word.classList.add("in");
    const wIn = word.animate([{ opacity: 0, transform: "translate(-50%,-50%) scale(2.6) rotate(-9deg)" }, { opacity: 1, transform: "translate(-50%,-50%) scale(1) rotate(-3deg)", offset: .7 }, { opacity: 1, transform: "translate(-50%,-50%) scale(1.04) rotate(-3deg)" }], { duration: 300, delay: 250, easing: POP, fill: "forwards" });
    await Promise.all([...ins, wIn].map((a) => a.finished));
    sfx.slam2();
    await wait(110);
    // 4. ganti isi di balik kertas
    mid();
    kept.forEach((a) => a.cancel()); kept.length = 0;
    $$("#p5menu a.pressed").forEach((a) => a.classList.remove("pressed"));
    const entering = $(".section.open") || hero;
    const outs = [pk, pr, pw].map((l, i) => l.animate([{ transform: sk(0) }, { transform: sk(112) }], { duration: 270, delay: i * 55, easing: "cubic-bezier(.7,0,.85,.3)", fill: "forwards" }));
    outs.push(word.animate([{ opacity: 1, transform: "translate(-50%,-50%) scale(1.04) rotate(-3deg)" }, { opacity: 0, transform: "translate(-50%,-50%) scale(1.7) rotate(4deg)" }], { duration: 230, easing: "cubic-bezier(.4,0,.9,.4)", fill: "forwards" }));
    // 5. halaman baru mendarat
    entering.animate([{ transform: "scale(.9) skewX(-5deg) rotate(1.2deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 520, delay: 90, easing: POP, fill: "backwards" });
    if (entering === hero) $$("#p5menu li").forEach((li, i) => li.animate([{ translate: "110px 0", opacity: 0 }, { translate: "0 0", opacity: 1 }], { duration: 480, delay: 240 + i * 70, easing: POP, fill: "backwards" }));
    await Promise.all(outs.map((a) => a.finished));
  } finally {
    [...layers, word].forEach((n) => n.getAnimations().forEach((a) => a.cancel()));
    kept.forEach((a) => a.cancel());
    shutter.classList.remove("run"); busy = false;
  }
}

const views = $$("main > .section"), viewMap = Object.fromEntries(views.map((v) => [v.id, v]));
let curView = null;
const syncLock = () => document.body.classList.toggle("lock", !!curView || !modal.hidden || !lightbox.hidden);
function showView(id, tab) {
  curView = viewMap[id] ? id : null;
  views.forEach((v) => v.classList.toggle("open", v.id === curView));
  document.body.classList.toggle("in-view", !!curView);
  syncLock();
  $$(".nav nav a").forEach((a) => a.classList.toggle("on", a.dataset.go === curView));
  if (curView) {
    const v = viewMap[curView]; v.scrollTop = 0; nav.classList.remove("hide");
    if (tab) setTab(tab, true);
    $$(".reveal, .ransom", v).forEach((n) => { n.classList.remove("in"); revealIO.observe(n); });
  }
  progress.style.transform = "scaleX(0)";
}
function goTo(id, tab, push = true, src = null) {
  const to = viewMap[id] ? id : "home";
  if (to === (curView || "home")) { if (tab) setTab(tab); return; }
  const lastTrigger2 = document.activeElement;
  transition(() => {
    closeModal(true); closeLightbox(true); showView(to, tab);
    if (push) history.pushState({ id: to }, "", to === "home" ? location.pathname + location.search : "#" + to);
    if (to === "home" && lastTrigger2 && lastTrigger2.closest && lastTrigger2.closest("#p5menu")) lastTrigger2.focus({ preventScroll: true });
  }, { menu: src && src.closest("#p5menu") ? src : null, label: WORDS[tab || to] });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-go]");
  if (!a) return;
  e.preventDefault();
  goTo(a.dataset.go, a.dataset.tab, true, a);
});
addEventListener("popstate", () => {
  const id = location.hash.slice(1);
  transition(() => { closeModal(true); closeLightbox(true); showView(viewMap[id] ? id : "home", null); });
});

/* ===================== SCROLL: progress, nav, spy, reveal ===================== */
const progress = $(".progress i"), nav = $("#nav");
views.forEach((v) => {
  let last = 0, tk = false;
  v.addEventListener("scroll", () => {
    if (tk) return; tk = true;
    requestAnimationFrame(() => {
      const y = v.scrollTop, max = v.scrollHeight - v.clientHeight;
      progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (y > 400 && y > last + 8) nav.classList.add("hide"); else if (y < last - 8 || y < 200) nav.classList.remove("hide");
      last = y; tk = false;
    });
  }, { passive: true });
  v.append(el("p", "view-foot", "© 2026 Jati Wisnu"));
});
const navLinks = $$(".nav nav a");

function countUp(node) {
  const to = +node.dataset.count; if (reduce || !to) { node.textContent = to; return; }
  const t0 = performance.now(), dur = 900;
  const step = (t) => { const p = Math.min(1, (t - t0) / dur); node.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
  node.textContent = "0"; requestAnimationFrame(step);
}
const revealIO = new IntersectionObserver((list) => list.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  $$("[data-count]", e.target).forEach(countUp);
  revealIO.unobserve(e.target);
}), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
$$(".reveal").forEach((n) => revealIO.observe(n));
$$(".ransom").filter((n) => !n.closest(".hero, .preloader")).forEach((n) => revealIO.observe(n));

/* ===================== HERO ===================== */
const hero = $("#home");
function setHeroShapes() {
  const mobile = matchMedia("(max-width: 900px)").matches, rnd = mulberry(11), N = 48, line = [];
  const jag = (a) => (rnd() - .5) * a;
  let white, red;
  if (!mobile) {
    for (let i = 0; i <= N; i++) { const t = i / N; line.push([70 - 30 * t + jag(1.7), 100 * t]); }
    white = [[0, 0], ...line, [0, 100]];
    red = [[0, 0], ...line.map(([x, y]) => [x - 2.6 + jag(.2), y]), [0, 100]];
  } else {
    for (let i = 0; i <= N; i++) { const t = i / N; line.push([100 * t, 50 - 12 * t + jag(1.4)]); }
    white = [[0, 0], [100, 0], ...line.slice().reverse().map(([x, y]) => [x, y])];
    red = [[0, 0], [100, 0], ...line.slice().reverse().map(([x, y]) => [x, y - 2.4 + jag(.15)])];
  }
  const poly = (pts) => "polygon(" + pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",") + ")";
  $(".hb-white").style.clipPath = poly(white);
  $(".hb-red").style.clipPath = poly(red);
}
setHeroShapes();

/* Teks berjalan: kelompok diulang sampai lebih lebar dari layar, lalu digandakan, jadi putarannya mulus (infinity loop) tanpa ruang kosong */
const TICKER = ["Game Developer", "Gameplay Programming", "Unity", "Pixel Art", "Web", "Graphic Design"];
function buildTicker() {
  const track = $("#tk-track"); if (!track) return;
  const box = track.parentElement, g = el("div", "tk-group");
  const add = () => TICKER.forEach((t) => { g.append(el("span", null, t), el("i", null, "★")); });
  track.replaceChildren(g); add();
  let guard = 0; while (g.offsetWidth < box.offsetWidth * 1.15 && guard++ < 10) add();
  track.append(g.cloneNode(true));
  track.style.animationDuration = Math.max(12, g.offsetWidth / 90).toFixed(1) + "s";
}
buildTicker();
let tkTimer = 0;
addEventListener("resize", () => { clearTimeout(tkTimer); tkTimer = setTimeout(buildTicker, 250); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildTicker);
matchMedia("(max-width: 900px)").addEventListener("change", setHeroShapes);

// robekan kertas putih di atas section: dipakai bersama lewat variabel CSS
(function () {
  const rnd = mulberry(5), top = [], bot = [];
  for (let x = 0; x <= 100.01; x += 1.6) top.push(`${x.toFixed(1)}% ${(8 + rnd() * 34).toFixed(0)}%`);
  for (let x = 100; x >= -.01; x -= 1.6) bot.push(`${Math.max(0, x).toFixed(1)}% ${(58 + rnd() * 34).toFixed(0)}%`);
  document.documentElement.style.setProperty("--tear", `polygon(${top.join(",")},${bot.join(",")})`);
})();

// menu P5: sorot item, ubah nomor dan teks Jepang di bawah
const menuLinks = $$("#p5menu a");
const select = (a) => {
  menuLinks.forEach((m) => m.classList.toggle("sel", m === a));
  $("#cmd-n").textContent = a.dataset.n; $("#cmd-sub").textContent = a.dataset.sub;
};
menuLinks.forEach((a) => { a.addEventListener("pointerenter", () => select(a)); a.addEventListener("focus", () => select(a)); });
$("#p5menu").addEventListener("keydown", (e) => {
  const i = menuLinks.indexOf(document.activeElement); if (i < 0) return;
  if (e.key === "ArrowDown") { e.preventDefault(); menuLinks[(i + 1) % menuLinks.length].focus(); }
  if (e.key === "ArrowUp") { e.preventDefault(); menuLinks[(i - 1 + menuLinks.length) % menuLinks.length].focus(); }
});
select(menuLinks[0]);

// klik foto: efek "1 MORE!"
const portrait = $("#portrait"), slamEl = $("#slam"), slamText = $("#slam span");
const SLAMS = ["1 MORE!", "NICE!", "WOW!", "TAKE THAT!"]; let slamI = 0, slamBusy = false;
async function slam(text) {
  if (slamBusy) return; slamBusy = true;
  slamText.className = "ransom in"; slamText.removeAttribute("aria-label"); slamText.setAttribute("aria-hidden", "true");
  buildRansom(slamText, text); slamEl.classList.add("on"); sfx.slam();
  burst(innerWidth / 2, innerHeight / 2, 28, { speed: 12, size: 14, lift: 3 });
  document.body.classList.remove("shake"); void document.body.offsetWidth; if (!reduce) document.body.classList.add("shake");
  if (!reduce) slamText.animate([{ transform: "rotate(-7deg) scale(3.2)", opacity: 0 }, { transform: "rotate(-7deg) scale(1)", opacity: 1, offset: .22 }, { transform: "rotate(-7deg) scale(1.04)", opacity: 1, offset: .8 }, { transform: "rotate(-7deg) scale(1.5)", opacity: 0 }], { duration: 1100, easing: "cubic-bezier(.2,.9,.2,1)" });
  await wait(reduce ? 700 : 1100);
  slamEl.classList.remove("on"); document.body.classList.remove("shake"); slamBusy = false;
}
portrait.addEventListener("click", () => { portrait.classList.toggle("bw"); slam(SLAMS[slamI++ % SLAMS.length]); });

/* ===================== PRELOADER ===================== */
const preloader = $("#preloader"), plBar = $(".pl-bar i");
let prog = .05;
const fake = setInterval(() => {
  prog = Math.min(.9, prog + (Math.random() * .08)); plBar.style.setProperty("--p", prog);
  if (sfxOn && ac && ac.state === "running") play("hover", 1, .8 + prog * .8, 120);
}, 180);
const pageLoaded = new Promise((r) => document.readyState === "complete" ? r() : addEventListener("load", r, { once: true }));
const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
// Browser melarang suara sebelum ada klik/tombol. Kalau suara masih terkunci, tampilkan "Press any key" (seperti layar title game).
async function audioGate() {
  if (!sfxOn || reduce) return;
  const a = audio(); if (!a) return; loadSamples(a);
  if (a.state === "running") return;
  const p = $("#pl-press"); p.classList.add("show");
  await new Promise((res) => {
    const done = () => { removeEventListener("pointerdown", done); removeEventListener("keydown", done); clearTimeout(t); audio(); res(); };
    const t = setTimeout(done, 7000);
    addEventListener("pointerdown", done); addEventListener("keydown", done);
  });
  p.classList.remove("show"); sfx.open();
  await wait(260);
}
function introSounds() {
  sfx.page();
  const at = (ms, fn) => setTimeout(fn, ms);
  at(430, sfx.thud);
  for (let i = 0; i < 5; i++) at(700 + i * 90, () => sfx.step(i));
  [1100, 1250, 1400].forEach((t, i) => at(t, () => play("hover", 1.8, 1.1 + i * .12, 0)));
  at(1500, () => play("confirm", 1.2, 1.3, 0));
}
Promise.race([Promise.all([pageLoaded, fontsReady, wait(reduce ? 200 : 1500)]), wait(5500)]).then(async () => {
  clearInterval(fake); plBar.style.setProperty("--p", 1); await wait(reduce ? 0 : 260);
  await audioGate();
  preloader.classList.add("done");
  hero.classList.add("go"); introSounds();
  $$(".hero .ransom").forEach((n, i) => setTimeout(() => n.classList.add("in"), 250 + i * 260));
  setTimeout(() => $$(".hero [data-count]").forEach(countUp), 1300);
  setTimeout(() => { if (!reduce) document.body.classList.add("shake"); setTimeout(() => document.body.classList.remove("shake"), 520); }, 700);
  setTimeout(() => { preloader.style.display = "none"; }, 1200);
});

/* ===================== ABOUT: tumpukan foto ===================== */
(function () {
  const stack = $("#photo-stack"), cards = $$(".pcard", stack);
  const cfg = [{ x: "0%", y: "0%", r: -2, s: 1 }, { x: "7%", y: "3%", r: 5, s: .97 }, { x: "-7%", y: "5%", r: -6, s: .94 }, { x: "4%", y: "8%", r: 3, s: .91 }];
  let order = cards.map((_, i) => i), timer = null, flying = false;
  const layout = () => order.forEach((ci, pos) => {
    const c = cards[ci], k = cfg[pos]; c.dataset.pos = pos;
    c.style.setProperty("--x", k.x); c.style.setProperty("--yy", k.y); c.style.setProperty("--rot", k.r + "deg"); c.style.setProperty("--s", k.s); c.style.setProperty("--z", 10 - pos);
  });
  const next = () => {
    if (flying) return; flying = true;
    const top = cards[order[0]]; top.style.setProperty("--x", "118%"); top.style.setProperty("--rot", "18deg");
    setTimeout(() => { order.push(order.shift()); layout(); flying = false; }, 340);
  };
  const prev = () => { if (flying) return; order.unshift(order.pop()); layout(); };
  layout();
  stack.addEventListener("click", next);
  let sx = null;
  stack.addEventListener("pointerdown", (e) => { sx = e.clientX; });
  stack.addEventListener("pointerup", (e) => { if (sx != null && Math.abs(e.clientX - sx) > 50) { e.clientX < sx ? next() : prev(); } sx = null; });
  stack.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); next(); } if (e.key === "ArrowLeft") { e.preventDefault(); prev(); } });
  const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(next, 4200); };
  stack.addEventListener("pointerenter", () => clearInterval(timer));
  stack.addEventListener("pointerleave", auto);
  new IntersectionObserver((l) => l.forEach((e) => e.isIntersecting ? auto() : clearInterval(timer))).observe(stack);
})();

// Experience: tampil 3, sisanya dibuka lewat tombol
$("#exp-toggle").addEventListener("click", (e) => {
  const list = $("#exp-list"), open = list.classList.toggle("open"), b = e.currentTarget;
  b.setAttribute("aria-expanded", open); b.firstElementChild.textContent = open ? "Show less" : "Show more";
});

/* ===================== PORTFOLIO: tab, filter, kartu ===================== */
const tabs = $$(".tab"), panels = $$(".panel");
function setTab(name, silent) {
  tabs.forEach((t) => { const on = t.dataset.tab === name; t.classList.toggle("on", on); t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
  panels.forEach((p) => {
    const on = p.id === "panel-" + name;
    if (on && p.hidden) { p.hidden = false; p.classList.remove("on"); void p.offsetWidth; p.classList.add("on"); }
    else if (!on) { p.hidden = true; p.classList.remove("on"); }
  });
  if (!silent) sfx.tab();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => setTab(t.dataset.tab));
  t.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); setTab(n.dataset.tab);
  });
});

const cards = $("#cards"), filters = $("#filters");
const cats = ["All", ...new Set(projects.map((p) => p.cat))];
let curCat = "All";
function renderFilters() {
  filters.innerHTML = "";
  cats.forEach((c) => {
    const n = c === "All" ? projects.length : projects.filter((p) => p.cat === c).length;
    const b = el("button", "filter" + (c === curCat ? " on" : ""), `${esc(c)}<b>${n}</b>`); b.type = "button"; b.setAttribute("aria-pressed", c === curCat);
    b.addEventListener("click", () => { curCat = c; renderFilters(); renderCards(); sfx.tab(); });
    filters.append(b);
  });
}
const rots = [-1.2, .9, -.6, 1.1];
function renderCards() {
  cards.innerHTML = "";
  projects.filter((p) => curCat === "All" || p.cat === curCat).forEach((p, i) => {
    const b = el("button", "card"); b.type = "button"; b.dataset.open = "1";
    b.style.setProperty("--i", i); b.style.setProperty("--rot", rots[i % 4] + "deg");
    const img = p.thumb ? `<img src="${esc(p.thumb)}" alt="" loading="lazy" decoding="async">` : `<div class="c-ph"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4l13 30 33 3-25 22 8 32-29-17-29 17 8-32-25-22 33-3z"/></svg><b>Coming soon</b></div>`;
    b.innerHTML = `<div class="c-wrap"><span class="c-badge">${esc(p.badge)}</span><div class="c-img">${img}</div></div><div class="c-info"><h3>${esc(p.title)}</h3><p>${esc(p.cat)}</p></div>`;
    b.setAttribute("aria-label", `${p.title}, ${p.cat}. Open details`);
    b.addEventListener("click", () => openModal(p, b));
    if (fine && !reduce) {
      b.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = b.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; b.style.setProperty("--ry", (px * 12).toFixed(1) + "deg"); b.style.setProperty("--rx", (-py * 10).toFixed(1) + "deg"); });
      b.addEventListener("pointerleave", () => { b.style.setProperty("--rx", "0deg"); b.style.setProperty("--ry", "0deg"); });
    }
    cards.append(b);
  });
}
renderFilters(); renderCards();

/* ===================== MODAL PROJECT ===================== */
const modal = $("#modal"), mImg = $("#m-img"), mSoon = $("#m-soon");
let curProj = null, curShot = 0, lastTrigger = null;
const shotsOf = (p) => p.gallery || (p.image ? [{ caption: p.title, src: p.image, thumb: p.thumb }] : []);
const pillHTML = (t) => { const l = toolLogos[t] || { fb: t.slice(0, 2), c: "#000" }; return `<span><i style="--c:${l.c}">${l.src ? `<img src="${esc(l.src)}" alt="" onerror="this.remove()">` : esc(l.fb)}</i>${esc(t)}</span>`; };
function openModal(p, trigger) {
  curProj = p; curShot = 0; lastTrigger = trigger;
  $("#m-badge").textContent = p.badge; $("#m-title").textContent = p.title; $("#m-desc").textContent = p.desc;
  const links = $("#m-links"); links.innerHTML = "";
  [["live", "Open live"], ["github", "GitHub"], ["itch", "itch.io"]].forEach(([k, label]) => { if (p[k]) { const a = el("a", "btn" + (k === "live" ? " solid" : ""), `<span>${label}</span>`); a.href = p[k]; a.target = "_blank"; a.rel = "noopener"; links.append(a); } });
  $("#m-tools").innerHTML = (p.tools || []).map(pillHTML).join(""); $("#m-tools-wrap").hidden = !(p.tools || []).length;
  $("#m-feat").innerHTML = (p.features || []).map((f) => `<li>${esc(f)}</li>`).join(""); $("#m-feat-wrap").hidden = !(p.features || []).length;
  const shots = shotsOf(p), strip = $("#m-strip"); strip.innerHTML = "";
  if (shots.length > 1) shots.forEach((s, i) => { const b = el("button", "", `<img src="${esc(s.thumb || s.src)}" alt="">`); b.type = "button"; b.setAttribute("aria-label", s.caption); b.addEventListener("click", () => showShot(i)); strip.append(b); });
  showShot(0, 0);
  modal.hidden = false; document.body.classList.add("lock"); sfx.open();
  $(".m-panel", modal).scrollTop = 0; $("#m-close").focus({ preventScroll: true });
}
function showShot(i, dir = 1) {
  const shots = shotsOf(curProj), n = shots.length;
  if (!n) { mImg.hidden = true; mSoon.hidden = false; $("#m-cap").textContent = "In progress"; $("#m-count").textContent = ""; $("#m-shot").textContent = ""; $("#m-prev").hidden = $("#m-next").hidden = true; return; }
  mSoon.hidden = true; mImg.hidden = false;
  curShot = (i + n) % n; const s = shots[curShot];
  mImg.style.setProperty("--dir", dir >= 0 ? "40px" : "-40px"); mImg.style.animation = "none"; void mImg.offsetWidth; mImg.style.animation = "";
  mImg.src = s.src; mImg.alt = `${curProj.title}: ${s.caption}`;
  $("#m-cap").textContent = s.caption; $("#m-count").textContent = n > 1 ? `${curShot + 1} / ${n}` : ""; $("#m-shot").textContent = s.desc || "";
  $("#m-prev").hidden = $("#m-next").hidden = n < 2;
  $$("#m-strip button").forEach((b, k) => b.classList.toggle("on", k === curShot));
}
function closeModal(quiet) {
  if (modal.hidden) return; modal.hidden = true; syncLock(); mImg.removeAttribute("src");
  if (!quiet) { sfx.close(); lastTrigger?.focus({ preventScroll: true }); }
}
$("#m-close").addEventListener("click", () => closeModal());
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
$("#m-prev").addEventListener("click", () => { showShot(curShot - 1, -1); sfx.tab(); });
$("#m-next").addEventListener("click", () => { showShot(curShot + 1, 1); sfx.tab(); });

/* ===================== SERTIFIKAT + LIGHTBOX ===================== */
const lightbox = $("#lightbox"), lbImg = $("#lb-img");
function openLightbox(src, alt) { lbImg.src = src; lbImg.alt = alt; lightbox.hidden = false; document.body.classList.add("lock"); sfx.open(); $(".lb-close", lightbox).focus({ preventScroll: true }); }
function closeLightbox(quiet) { if (lightbox.hidden) return; lightbox.hidden = true; lbImg.removeAttribute("src"); syncLock(); if (!quiet) sfx.close(); }
lightbox.addEventListener("click", (e) => { if (e.target === lightbox || e.target.closest(".lb-close")) closeLightbox(); });
const certBox = $("#certs");
achievements.forEach((a, i) => {
  const b = el("button", "cert"); b.type = "button"; b.dataset.open = "1"; b.style.setProperty("--i", i); b.style.setProperty("--rot", rots[i % 4] + "deg");
  b.innerHTML = `<div class="cert-img"><img src="${esc(a.thumb)}" alt="" loading="lazy" decoding="async"></div><div class="cert-body"><span class="badge">${esc(a.badge)}</span><h3>${esc(a.title)}</h3><p>${esc(a.org)}</p><time>${esc(a.date)}</time></div>`;
  b.setAttribute("aria-label", `${a.title}. View certificate`);
  b.addEventListener("click", () => openLightbox(a.image, a.title));
  certBox.append(b);
});

/* ===================== TECH STACK ===================== */
const stackBox = $("#stack"); let ti = 0;
stackGroups.forEach((g) => {
  const blk = el("div", "tech-block", `<h3>${esc(g.title)}</h3>`), grid = el("ul", "tech-grid");
  g.items.forEach((it) => {
    const l = it.t ? toolLogos[it.t] : it, li = el("li", "tech");
    li.style.setProperty("--i", ti++);
    const lb = el("span", "logo-box"); lb.style.setProperty("--c", l.c);
    if (l.src) { const im = el("img"); im.src = l.src; im.alt = ""; im.addEventListener("error", () => { im.remove(); lb.textContent = l.fb; }); lb.append(im); } else lb.textContent = l.fb;
    const tx = el("div", "", `<b>${esc(it.n)}</b>${it.s ? `<small>${esc(it.s)}</small>` : ""}`);
    li.append(lb, tx); grid.append(li);
  });
  blk.append(grid); stackBox.append(blk);
});

/* ===================== KONTAK ===================== */
const form = $("#contact-form"), formMsg = $("#form-msg"), sendBtn = $("#send-btn");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  sendBtn.disabled = true; formMsg.className = "form-msg"; formMsg.textContent = "Sending...";
  try {
    const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !(data.success === true || data.success === "true")) throw new Error("fail");
    form.reset(); formMsg.className = "form-msg ok"; formMsg.textContent = "Message sent! I'll reply by email.";
    sfx.ok(); const r = sendBtn.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 30, { speed: 11, size: 13 }); slam("SENT!");
  } catch (err) {
    formMsg.className = "form-msg err"; formMsg.textContent = "Could not send. Please email me directly below.";
  } finally { sendBtn.disabled = false; }
});
const copyBtn = $("#copy-mail");
copyBtn.addEventListener("click", async () => {
  const mail = $("#mail-link").textContent.trim(), label = copyBtn.firstElementChild;
  try { await navigator.clipboard.writeText(mail); } catch (e) { const t = el("textarea"); t.value = mail; document.body.append(t); t.select(); try { document.execCommand("copy"); } catch (x) { } t.remove(); }
  label.textContent = "Copied!"; const r = copyBtn.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 14); sfx.ok();
  setTimeout(() => { label.textContent = "Copy email"; }, 1600);
});

/* ===================== KEYBOARD GLOBAL ===================== */
addEventListener("keydown", (e) => {
  if (e.key === "Escape") { if (!lightbox.hidden) closeLightbox(); else if (!modal.hidden) closeModal(); else if (curView) goTo("home"); }
  if (!modal.hidden && lightbox.hidden) {
    if (e.key === "ArrowRight" && !$("#m-next").hidden) $("#m-next").click();
    if (e.key === "ArrowLeft" && !$("#m-prev").hidden) $("#m-prev").click();
  }
});

// buka langsung dari link berhash, mis. /#contact
if (viewMap[location.hash.slice(1)]) showView(location.hash.slice(1));
else if (location.hash) history.replaceState(null, "", location.pathname + location.search);