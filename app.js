/* Brain Break Roulette app logic */
(() => {
  "use strict";

  // ---------- helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (n) => Math.floor(Math.random() * n);
  const pick = (arr) => arr[rand(arr.length)];
  const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function el(tag, props = {}, kids = []) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "style") n.setAttribute("style", v);
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const c of [].concat(kids)) if (c) n.append(c);
    return n;
  }

  // Browser storage is a convenience only; the app works without it.
  const store = {
    get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } }
  };

  const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), 2400);
  }

  // ---------- characters ----------
  const imgSrc = (pose) => `img/${pose}.webp`;
  const crewName = (pose) => (CREW.find((c) => pose.startsWith(c.id + "-")) || {}).name || "";
  [...new Set(Object.values(POSES).flat().concat(SPIN_POSES, CHEER_POSES))].forEach((p) => { const i = new Image(); i.src = imgSrc(p); });
  const IDLE_LINES = ["Ready to move? Press SPIN!", "Time for a brain break!", "Let's wake up those brains!", "Stand up, stretch, and spin!", "Who's ready to move?"];
  const SPIN_LINES = ["Here we go!", "Round and round...", "Where will it land?", "Get ready!"];
  let host = "dan";
  function setHost(pose, line, bounce) {
    const img = $("#hostImg"); if (!img) return;
    img.src = imgSrc(pose); img.alt = crewName(pose);
    $("#hostName").textContent = crewName(pose);
    $("#hostBubble").textContent = line;
    if (bounce) { img.classList.remove("bounce"); void img.offsetWidth; img.classList.add("bounce"); }
  }
  function idleHost() { host = pick(CREW).id; setHost(`${host}-stand`, pick(IDLE_LINES), true); }

  // ---------- state ----------
  const ALL_CATS = Object.keys(CATEGORIES);
  const saved = store.get("bbr_filters", {});
  const F = {
    grade: saved.grade || "all",
    time: saved.time || 120,
    energy: saved.energy || "any",
    mix: saved.mix ?? true,
    quiet: saved.quiet ?? false,
    seat: saved.seat ?? false,
    partner: saved.partner ?? true,
    mine: saved.mine ?? true,
    cats: new Set(saved.cats && saved.cats.length ? saved.cats : ALL_CATS)
  };
  const saveFilters = () => store.set("bbr_filters", { ...F, cats: [...F.cats] });

  let mine = store.get("bbr_mine", []);
  let recent = [];

  const LVL = { 1: "Calm", 2: "Moderate", 3: "High energy" };
  const NOISE = { 1: "Quiet", 2: "Some noise", 3: "Loud" };
  const isSame = (a) => !a.seated || /^Same move/i.test(a.seated);

  // ---------- pool & combos ----------
  function allActivities() { return F.mine ? ACTIVITIES.concat(mine) : ACTIVITIES; }

  function matches(a) {
    if (!F.cats.has(a.cat)) return false;
    if (F.grade !== "all" && !(a.grades === "K-5" || a.grades === F.grade)) return false;
    if (F.energy !== "any" && String(a.lvl) !== String(F.energy)) return false;
    if (F.quiet && Number(a.noise) !== 1) return false;
    if (!F.partner && a.partner) return false;
    return true;
  }
  const pool = () => allActivities().filter(matches);

  const waysFor = (a) => WAYS.filter((w) => w.cats.includes(a.cat) && !(w.excludeIds || []).includes(a.id));
  const themesFor = (a) => THEMES.filter((t) => t.cats.includes(a.cat) && !(t.excludeIds || []).includes(a.id));

  function makeTwist(a) {
    if (!F.mix) return "";
    const ws = waysFor(a), ts = themesFor(a);
    const r = Math.random();
    let parts = [];
    if (ts.length && ws.length) {
      if (r < 0.15) parts = [];
      else if (r < 0.5) parts = [pick(ts).text];
      else if (r < 0.8) parts = [pick(ws).text];
      else parts = [pick(ts).text, pick(ws).text];
    } else if (ts.length) parts = r < 0.7 ? [pick(ts).text] : [];
    else if (ws.length) parts = r < 0.7 ? [pick(ws).text] : [];
    return parts.join(", ");
  }

  function comboCount(list) {
    return list.reduce((s, a) => s + (F.mix ? (1 + waysFor(a).length) * (1 + themesFor(a).length) : 1), 0);
  }

  // ---------- wheel ----------
  const canvas = $("#wheel");
  const ctx = canvas.getContext("2d");
  let slices = [];
  let rot = 0;
  let spinning = false;

  function newWheel() {
    const p = pool();
    const fresh = p.filter((a) => !recent.includes(a.id));
    const base = fresh.length >= 8 ? fresh : p;
    let chosen = shuffle(base).slice(0, Math.min(10, base.length));
    // avoid same-category neighbours where possible
    chosen.sort((a, b) => ALL_CATS.indexOf(a.cat) - ALL_CATS.indexOf(b.cat));
    const half = Math.ceil(chosen.length / 2);
    const left = chosen.slice(0, half), right = chosen.slice(half);
    slices = [];
    for (let i = 0; i < half; i++) { slices.push(left[i]); if (right[i]) slices.push(right[i]); }
    drawWheel();
    updatePoolInfo(p);
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return `rgb(${r},${g},${b})`;
  }

  function wrapName(name, maxW, size) {
    ctx.font = `600 ${size}px Fredoka, Nunito, sans-serif`;
    if (ctx.measureText(name).width <= maxW) return [name];
    const words = name.split(" ");
    let best = [name], bestW = Infinity;
    for (let i = 1; i < words.length; i++) {
      const l1 = words.slice(0, i).join(" "), l2 = words.slice(i).join(" ");
      const w = Math.max(ctx.measureText(l1).width, ctx.measureText(l2).width);
      if (w < bestW) { bestW = w; best = [l1, l2]; }
    }
    return best;
  }

  function drawWheel() {
    const W = canvas.width, c = W / 2, R = c - 14;
    ctx.clearRect(0, 0, W, W);
    // rim
    ctx.beginPath(); ctx.arc(c, c, R + 10, 0, Math.PI * 2); ctx.fillStyle = "#22223b"; ctx.fill();

    if (!slices.length) {
      ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2); ctx.fillStyle = "#eee6d6"; ctx.fill();
      ctx.fillStyle = "#6b6f8a"; ctx.font = "700 30px Nunito, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("No activities match.", c, c - 110); ctx.fillText("Try turning on more filters.", c, c - 70);
      return;
    }
    const n = slices.length, seg = (Math.PI * 2) / n;
    for (let i = 0; i < n; i++) {
      const a = slices[i], col = (CATEGORIES[a.cat] || {}).color || "#888";
      const start = rot + i * seg - Math.PI / 2, end = start + seg;
      ctx.beginPath(); ctx.moveTo(c, c); ctx.arc(c, c, R, start, end); ctx.closePath();
      const g = ctx.createRadialGradient(c, c, R * 0.2, c, c, R);
      g.addColorStop(0, shade(col, 40)); g.addColorStop(1, col);
      ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = "#fff"; ctx.stroke();

      // label
      ctx.save();
      const mid = start + seg / 2;
      const midN = ((mid % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const flip = midN > Math.PI / 2 && midN < Math.PI * 1.5; // left half: keep text upright
      ctx.translate(c, c); ctx.rotate(flip ? mid + Math.PI : mid);
      ctx.textAlign = flip ? "left" : "right"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff";
      ctx.shadowColor = "rgba(0,0,0,.28)"; ctx.shadowBlur = 4; ctx.shadowOffsetY = 2;
      const maxW = R * 0.6;
      let size = n > 8 ? 30 : 34;
      let lines = wrapName(a.name, maxW, size);
      while (size > 18 && lines.some((l) => ctx.measureText(l).width > maxW)) { size -= 2; lines = wrapName(a.name, maxW, size); }
      ctx.font = `600 ${size}px Fredoka, Nunito, sans-serif`;
      const lh = size * 1.05;
      lines.forEach((l, k) => ctx.fillText(l, flip ? -(R - 26) : R - 26, (k - (lines.length - 1) / 2) * lh));
      ctx.restore();
    }
    // pegs
    for (let i = 0; i < n; i++) {
      const ang = rot + i * seg - Math.PI / 2;
      ctx.beginPath(); ctx.arc(c + Math.cos(ang) * (R + 2), c + Math.sin(ang) * (R + 2), 7, 0, Math.PI * 2);
      ctx.fillStyle = "#ffd23f"; ctx.fill();
    }
  }

  function updatePoolInfo(p) {
    const info = $("#poolInfo");
    if (!p.length) { info.textContent = "No activities match your filters."; return; }
    const combos = comboCount(p);
    info.textContent = F.mix
      ? `${p.length} activities match. With Mix-It-Up that is ${combos.toLocaleString()} possible missions.`
      : `${p.length} activities match your filters.`;
  }

  function spin() {
    if (spinning || !$("#mission").hidden) return;
    if (!slices.length) { toast("Turn on more filters to spin."); return; }
    audio.init();
    spinning = true; $("#spinBtn").disabled = true;
    setHost(pick(SPIN_POSES), pick(SPIN_LINES), true);
    const n = slices.length, seg = (Math.PI * 2) / n;
    const idx = rand(n);
    const jitter = (Math.random() - 0.5) * seg * 0.7;
    const targetMod = ((-(idx + 0.5) * seg + jitter) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const curMod = ((rot % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const delta = (5 + rand(2)) * Math.PI * 2 + ((targetMod - curMod + Math.PI * 2) % (Math.PI * 2));
    const from = rot, dur = 4200, t0 = performance.now();
    let lastTick = Math.floor(from / seg);
    const ease = (t) => 1 - Math.pow(1 - t, 4);
    function frame(now) {
      const t = Math.min(1, (now - t0) / dur);
      rot = from + delta * ease(t);
      const tk = Math.floor(rot / seg);
      if (tk !== lastTick) { lastTick = tk; audio.tick(); }
      drawWheel();
      if (t < 1) requestAnimationFrame(frame);
      else {
        spinning = false; $("#spinBtn").disabled = false;
        const a = slices[idx];
        recent = [a.id, ...recent].slice(0, 12);
        setTimeout(() => openMission(a, makeTwist(a)), 350);
      }
    }
    requestAnimationFrame(frame);
  }

  // ---------- mission & timer ----------
  let current = null;
  const T = { total: 120, left: 120, running: false, endAt: 0, iv: null, started: false, credited: false };
  const CIRC = 2 * Math.PI * 52;

  function openMission(a, twist) {
    current = a;
    const cat = CATEGORIES[a.cat] || { label: "Activity", color: "#888" };
    const card = $(".mission-card");
    card.style.setProperty("--c", cat.color);
    $("#mCat").textContent = cat.label + (F.seat ? "  |  Seated version" : "");
    $("#mName").textContent = a.name;
    $("#mTwist").textContent = twist ? `Do it ${twist}!` : "";
    $("#mSteps").textContent = F.seat && !isSame(a) ? a.seated : a.steps;
    const seatRow = $("#seatedShow").closest("label");
    seatRow.hidden = F.seat || isSame(a);
    $("#seatedShow").checked = false;
    $("#mSeated").hidden = true;
    $("#mSeated").textContent = a.seated ? `Seated option: ${a.seated}` : "";

    const tags = $("#mTags"); tags.replaceChildren();
    [LVL[a.lvl], NOISE[a.noise], `Grades ${a.grades}`, a.partner ? "Partner" : "", a.by ? `Idea from ${a.by}` : ""]
      .filter(Boolean).forEach((t) => tags.append(el("span", { class: "tag", text: t })));

    const poses = POSES[a.cat] || CHEER_POSES;
    const pose = pick(poses);
    const mc = $("#mChar");
    mc.src = imgSrc(pose); mc.alt = `${crewName(pose)} showing a move`;
    mc.style.animation = "none"; void mc.offsetWidth; mc.style.animation = "";

    resetTimer();
    const beatable = a.beat || a.cat === "rhythm";
    $("#beatBtn").hidden = !beatable;
    $("#beatBtn").textContent = "Play beat";
    $("#mission").hidden = false;
    $("#tStart").focus();
  }

  function closeMission() {
    stopTimer(); audio.stopBeat(); $("#freezeMsg").hidden = true;
    $("#mission").hidden = true; current = null;
    newWheel(); idleHost();
  }

  function fmt(s) { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }

  function renderTimer() {
    $("#tLeft").textContent = fmt(T.left);
    $("#ringFg").style.strokeDashoffset = String(CIRC * (1 - T.left / T.total));
  }

  function resetTimer() {
    stopTimer();
    T.total = Number(F.time); T.left = T.total; T.started = false; T.credited = false;
    $("#tStart").textContent = "Start";
    renderTimer();
  }

  function startTimer() {
    audio.init();
    T.running = true; T.started = true; T.endAt = Date.now() + T.left * 1000;
    $("#tStart").textContent = "Pause";
    if (current && current.id === "rd03") startFreezeDance();
    T.iv = setInterval(() => {
      T.left = (T.endAt - Date.now()) / 1000;
      if (T.left <= 0) { T.left = 0; renderTimer(); finish(true); return; }
      renderTimer();
    }, 200);
  }

  function stopTimer() {
    T.running = false; clearInterval(T.iv); T.iv = null; clearTimeout(freezeT);
    if ($("#tStart")) $("#tStart").textContent = T.started && T.left > 0 ? "Resume" : "Start";
  }

  function toggleTimer() {
    if (T.left <= 0) { resetTimer(); return; }
    if (T.running) { stopTimer(); audio.stopBeat(); $("#beatBtn").textContent = "Play beat"; }
    else startTimer();
  }

  function finish(fromTimer) {
    stopTimer(); audio.stopBeat(); $("#freezeMsg").hidden = true; $("#beatBtn").textContent = "Play beat";
    if (T.credited) { closeMission(); return; }
    T.credited = true;
    let mins;
    if (fromTimer || !T.started) mins = T.total / 60;
    else mins = Math.max(0.5, Math.round(((T.total - T.left) / 60) * 2) / 2);
    addMinutes(mins);
    audio.chime();
    celebrate(mins);
    $("#tStart").textContent = "Restart";
  }

  // Freeze Dance: the beat stops at random moments
  let freezeT = null;
  function startFreezeDance() {
    audio.startBeat(); $("#beatBtn").textContent = "Stop beat";
    const cycle = () => {
      freezeT = setTimeout(() => {
        if (!T.running) return;
        audio.stopBeat(); $("#freezeMsg").hidden = false;
        freezeT = setTimeout(() => {
          if (!T.running) return;
          $("#freezeMsg").hidden = true; audio.startBeat(); cycle();
        }, 2500 + rand(1500));
      }, 5000 + rand(7000));
    };
    cycle();
  }

  function celebrate(mins) {
    const msgs = ["Great moving!", "Brains recharged!", "Awesome energy!", "You did it!", "Ready to learn!"];
    $("#celebrateText").textContent = `${pick(msgs)}  +${mins} min`;
    $("#celebrateImg").src = imgSrc(pick(CHEER_POSES));
    $("#celebrate").hidden = false;
    const cols = Object.values(CATEGORIES).map((c) => c.color);
    for (let i = 0; i < 70; i++) {
      const p = el("div", { class: "confetti" });
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = pick(cols);
      p.style.animationDuration = 1.6 + Math.random() * 1.6 + "s";
      p.style.animationDelay = Math.random() * 0.4 + "s";
      document.body.append(p);
      setTimeout(() => p.remove(), 3800);
    }
    setTimeout(() => ($("#celebrate").hidden = true), 1900);
  }

  // ---------- minutes tracker ----------
  function getMinutes() { return store.get("bbr_minutes", {}); }
  function addMinutes(m) {
    const d = getMinutes(), k = todayKey();
    d[k] = Math.round(((d[k] || 0) + m) * 10) / 10;
    store.set("bbr_minutes", d);
    renderMinutes();
  }
  function renderMinutes() {
    const d = getMinutes(), goal = Number(store.get("bbr_goal", 10));
    const today = d[todayKey()] || 0;
    $("#minToday").textContent = Number.isInteger(today) ? today : today.toFixed(1);
    $("#minGoal").textContent = goal;
    $("#goalSelect").value = String(goal);
    $("#meterFill").style.width = Math.min(100, (today / goal) * 100) + "%";
    // streak of days meeting the goal
    let streak = 0; const day = new Date();
    if ((d[todayKey()] || 0) < goal) day.setDate(day.getDate() - 1);
    for (let i = 0; i < 365; i++) {
      const k = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
      if ((d[k] || 0) >= goal) { streak++; day.setDate(day.getDate() - 1); } else break;
    }
    $("#streakText").textContent = today >= goal ? `Goal reached today!${streak > 1 ? ` ${streak}-day streak` : ""}` :
      streak > 0 ? `${streak}-day goal streak. Keep it going!` : "Spin to start today's minutes.";
  }

  // ---------- filters UI ----------
  function initFilters() {
    $$(".seg").forEach((seg) => {
      const key = seg.dataset.filter;
      $$("button", seg).forEach((b) => {
        b.classList.toggle("on", String(F[key]) === b.dataset.v);
        b.addEventListener("click", () => {
          $$("button", seg).forEach((x) => x.classList.remove("on"));
          b.classList.add("on");
          F[key] = key === "time" ? Number(b.dataset.v) : b.dataset.v;
          saveFilters(); newWheel();
        });
      });
    });
    const toggles = { mixToggle: "mix", quietToggle: "quiet", seatToggle: "seat", partnerToggle: "partner", mineToggle: "mine" };
    for (const [id, key] of Object.entries(toggles)) {
      const box = document.getElementById(id);
      box.checked = !!F[key];
      box.addEventListener("change", () => { F[key] = box.checked; saveFilters(); newWheel(); });
    }
    renderCatChips();
  }

  function renderCatChips() {
    const wrap = $("#catChips"); wrap.replaceChildren();
    for (const k of ALL_CATS) {
      const c = CATEGORIES[k];
      const chip = el("button", { class: "chip " + (F.cats.has(k) ? "on" : "off"), style: `--c:${c.color}`, text: c.label, "aria-pressed": F.cats.has(k) });
      chip.addEventListener("click", () => {
        if (F.cats.has(k)) { if (F.cats.size === 1) { toast("Keep at least one category."); return; } F.cats.delete(k); }
        else F.cats.add(k);
        saveFilters(); renderCatChips(); newWheel();
      });
      wrap.append(chip);
    }
  }

  // ---------- library ----------
  let libCat = "all";
  function activityCard(a, opts = {}) {
    const c = CATEGORIES[a.cat] || { label: "Activity", color: "#888" };
    const actions = el("div", { class: "card-actions" }, [
      el("button", { class: "btn sm primary", text: "Do it", onclick: () => openMission(a, opts.twist ? makeTwist(a) : "") })
    ]);
    if (opts.onDelete) actions.append(el("button", { class: "btn sm ghost", text: "Delete", onclick: opts.onDelete }));
    const pool = POSES[a.cat] || CHEER_POSES;
    const pose = pool[[...a.id].reduce((s, ch) => s + ch.charCodeAt(0), 0) % pool.length];
    return el("div", { class: "card has-avatar", style: `--c:${c.color}` }, [
      el("img", { class: "card-avatar", src: imgSrc(pose), alt: "", loading: "lazy" }),
      el("h4", { text: a.name }),
      el("div", { class: "tags" }, [
        el("span", { class: "tag cat", text: c.label }),
        el("span", { class: "tag", text: LVL[a.lvl] }),
        el("span", { class: "tag", text: NOISE[a.noise] }),
        el("span", { class: "tag", text: a.grades }),
        a.partner ? el("span", { class: "tag", text: "Partner" }) : null,
        a.by ? el("span", { class: "tag", text: `Idea from ${a.by}` }) : null
      ]),
      el("p", { text: a.steps }),
      a.seated && !isSame(a) ? el("p", { class: "small", text: `Seated: ${a.seated}` }) : null,
      actions
    ]);
  }

  function renderLibChips() {
    const wrap = $("#libChips"); wrap.replaceChildren();
    const mk = (key, label, color) => {
      const b = el("button", { class: "chip " + (libCat === key ? "on" : ""), style: `--c:${color}`, text: label });
      b.addEventListener("click", () => { libCat = key; renderLibChips(); renderLibrary(); });
      wrap.append(b);
    };
    mk("all", "All", "#22223b");
    ALL_CATS.forEach((k) => mk(k, CATEGORIES[k].label, CATEGORIES[k].color));
  }

  function renderLibrary() {
    const q = $("#libSearch").value.trim().toLowerCase();
    const list = ACTIVITIES.concat(mine).filter((a) =>
      (libCat === "all" || a.cat === libCat) &&
      (!q || (a.name + " " + a.steps).toLowerCase().includes(q)));
    $("#libCount").textContent = `${ACTIVITIES.length} built-in activities${mine.length ? ` + ${mine.length} of yours` : ""}. Showing ${list.length}.`;
    const grid = $("#libGrid"); grid.replaceChildren();
    if (!list.length) grid.append(el("div", { class: "empty", text: "No activities found." }));
    list.forEach((a) => grid.append(activityCard(a)));
  }

  // ---------- my activities ----------
  function saveMine() { store.set("bbr_mine", mine); }

  function renderMine() {
    $("#mineCount").textContent = mine.length;
    const grid = $("#mineList"); grid.replaceChildren();
    if (!mine.length) grid.append(el("div", { class: "empty" }, [
      el("img", { src: imgSrc("ayla-board"), alt: "", style: "height:170px;display:block;margin:0 auto 8px" }),
      el("div", { text: "No custom activities yet. Add one with the form, or import a file." })]));
    mine.forEach((a) => grid.append(activityCard(a, {
      twist: true,
      onDelete: () => { mine = mine.filter((x) => x.id !== a.id); saveMine(); renderMine(); newWheel(); toast("Activity deleted."); }
    })));
  }

  const clean = (s, max) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);

  function normalize(raw) {
    if (!raw || typeof raw !== "object") return null;
    const name = clean(raw.name, 40), steps = clean(raw.steps, 220);
    if (!name || !steps) return null;
    return {
      id: "my" + Date.now().toString(36) + rand(1e6).toString(36),
      name, steps,
      seated: clean(raw.seated, 160),
      cat: ALL_CATS.includes(raw.cat) ? raw.cat : "energy",
      lvl: [1, 2, 3].includes(Number(raw.lvl)) ? Number(raw.lvl) : 2,
      noise: [1, 2, 3].includes(Number(raw.noise)) ? Number(raw.noise) : 2,
      grades: ["K-5", "K-2", "3-5"].includes(raw.grades) ? raw.grades : "K-5",
      space: raw.space === "seat" ? "seat" : "desk",
      partner: !!raw.partner,
      by: clean(raw.by, 30),
      beat: raw.cat === "rhythm"
    };
  }

  function initMine() {
    const sel = $("#fCat");
    ALL_CATS.forEach((k) => sel.append(el("option", { value: k, text: CATEGORIES[k].label })));
    $("#mineForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const a = normalize({
        name: $("#fName").value, steps: $("#fSteps").value, seated: $("#fSeated").value, cat: $("#fCat").value,
        lvl: $("#fLvl").value, noise: $("#fNoise").value, grades: $("#fGrades").value, space: $("#fSpace").value,
        partner: $("#fPartner").checked, by: $("#fBy").value
      });
      if (!a) return;
      mine.push(a); saveMine(); renderMine(); newWheel();
      e.target.reset(); $("#fLvl").value = "2"; $("#fNoise").value = "2";
      toast(`"${a.name}" added to the wheel.`);
    });
    $("#exportBtn").addEventListener("click", () => {
      if (!mine.length) { toast("Nothing to export yet."); return; }
      const data = { app: "brain-break-roulette", version: 1, exported: new Date().toISOString(),
        activities: mine.map(({ id, ...rest }) => rest) };
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
      const link = el("a", { href: url, download: "my-brain-breaks.json" });
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    $("#importInput").addEventListener("change", async (e) => {
      const file = e.target.files[0]; if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        const list = Array.isArray(data) ? data : data.activities;
        if (!Array.isArray(list)) throw new Error("bad");
        const names = new Set(mine.map((m) => m.name.toLowerCase()));
        let added = 0;
        list.slice(0, 300).forEach((r) => {
          const a = normalize(r);
          if (a && !names.has(a.name.toLowerCase())) { mine.push(a); names.add(a.name.toLowerCase()); added++; }
        });
        saveMine(); renderMine(); newWheel();
        toast(`Imported ${added} activit${added === 1 ? "y" : "ies"}.`);
      } catch { toast("That file could not be read."); }
      e.target.value = "";
    });
  }

  // ---------- audio ----------
  const audio = (() => {
    let ac = null, beatIv = null, nextT = 0, step = 0;
    const BPM = 112;
    function init() {
      if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { ac = null; } }
      if (ac && ac.state === "suspended") ac.resume();
    }
    function tone(freq, t, dur, type = "sine", vol = 0.2) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
    }
    let noiseBuf = null;
    function noise(t, dur, freq, type, vol) {
      if (!noiseBuf) {
        noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
        const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = noiseBuf; f.type = type; f.frequency.value = freq;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      s.connect(f).connect(g).connect(ac.destination); s.start(t); s.stop(t + dur + 0.02);
    }
    function kick(t) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.15);
      g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.32);
    }
    const bassLine = [110, 110, 130.8, 146.8, 110, 110, 164.8, 146.8];
    function schedule() {
      const spb = 60 / BPM / 2; // eighth notes
      while (nextT < ac.currentTime + 0.12) {
        const s = step % 16;
        if (s % 4 === 0) kick(nextT);
        if (s % 8 === 4) noise(nextT, 0.18, 1500, "bandpass", 0.5);
        noise(nextT, 0.05, 7000, "highpass", s % 2 ? 0.12 : 0.2);
        if (s % 2 === 0) tone(bassLine[(s / 2) % 8], nextT, spb * 1.6, "triangle", 0.18);
        nextT += spb; step++;
      }
    }
    return {
      init,
      tick() { if (!ac) return; tone(1400, ac.currentTime, 0.03, "square", 0.05); },
      chime() { if (!ac) return; const t = ac.currentTime; [523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(f, t + i * 0.12, 0.5, "sine", 0.22)); },
      startBeat() { init(); if (!ac || beatIv) return; nextT = ac.currentTime + 0.05; step = 0; beatIv = setInterval(schedule, 25); },
      stopBeat() { clearInterval(beatIv); beatIv = null; },
      get playing() { return !!beatIv; }
    };
  })();

  // ---------- views & global controls ----------
  function showView(v) {
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.view === v));
    $$(".view").forEach((s) => s.classList.toggle("active", s.id === "view-" + v));
    if (v === "library") renderLibrary();
    if (v === "mine") renderMine();
  }

  function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen();
      else document.exitFullscreen();
    } catch { /* not supported */ }
  }

  function init() {
    initFilters(); initMine(); renderLibChips(); renderMinutes(); idleHost();
    const crewRow = $("#crewRow");
    CREW.forEach((m) => crewRow.append(el("div", { class: "crew-member" }, [
      el("img", { src: imgSrc(`${m.id}-stand`), alt: m.name, loading: "lazy" }), el("span", { text: m.name })])));
    $$(".tab").forEach((t) => t.addEventListener("click", () => showView(t.dataset.view)));
    $("#spinBtn").addEventListener("click", spin);
    $("#mClose").addEventListener("click", closeMission);
    $("#mission").addEventListener("click", (e) => { if (e.target.id === "mission") closeMission(); });
    $("#tStart").addEventListener("click", () => { if (T.credited) { resetTimer(); startTimer(); } else toggleTimer(); });
    $("#tDone").addEventListener("click", () => finish(false));
    $("#tAgain").addEventListener("click", () => { closeMission(); setTimeout(spin, 150); });
    $("#beatBtn").addEventListener("click", () => {
      if (audio.playing) { audio.stopBeat(); $("#beatBtn").textContent = "Play beat"; }
      else { audio.startBeat(); $("#beatBtn").textContent = "Stop beat"; }
    });
    $("#seatedShow").addEventListener("change", (e) => ($("#mSeated").hidden = !e.target.checked));
    $("#goalSelect").addEventListener("change", (e) => { store.set("bbr_goal", Number(e.target.value)); renderMinutes(); });
    $("#libSearch").addEventListener("input", renderLibrary);
    $("#fullscreenBtn").addEventListener("click", toggleFullscreen);

    document.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      if (["input", "textarea", "select"].includes(tag)) return;
      const open = !$("#mission").hidden;
      if (e.key === "Escape" && open) closeMission();
      else if (e.code === "Space") {
        if (tag === "button" && !open) return; // let buttons handle their own space press
        e.preventDefault();
        if (open) { if (T.credited) { resetTimer(); startTimer(); } else toggleTimer(); }
        else if ($("#view-spin").classList.contains("active")) spin();
      } else if (e.key.toLowerCase() === "f" && !e.metaKey && !e.ctrlKey) toggleFullscreen();
    });

    // redraw once web fonts are ready so wheel labels use Fredoka
    newWheel();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawWheel);
  }

  init();
})();
