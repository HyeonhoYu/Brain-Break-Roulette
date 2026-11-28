/* Brain Break Roulette app logic */
(() => {
  "use strict";

  // ================= helpers =================
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (n) => Math.floor(Math.random() * n);
  const pick = (arr) => arr[rand(arr.length)];
  const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function el(tag, props = {}, kids = []) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "style") n.setAttribute("style", v);
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const c of [].concat(kids)) if (c !== null && c !== undefined && c !== false) n.append(c);
    return n;
  }

  // Browser storage is a convenience only; the app works without it.
  const store = {
    get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } }
  };

  const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const todayKey = () => dayKey(new Date());

  function toast(msg) {
    const tEl = $("#toast"); tEl.textContent = msg; tEl.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => (tEl.hidden = true), 2600);
  }

  // ================= language =================
  let LANG = store.get("bbr_lang", (navigator.language || "en").slice(0, 2));
  if (!["en", "ko", "es"].includes(LANG)) LANG = "en";
  const captured = {};
  function t(key, vars) {
    let s = (I18N[LANG] && I18N[LANG][key]) ?? I18N_EN[key] ?? captured[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(v);
    return s;
  }
  const isCustom = (a) => String(a.id).startsWith("my");
  const tr = (a) => (!isCustom(a) && ACT_I18N[LANG] && ACT_I18N[LANG][a.id]) || null;
  const aName = (a) => (tr(a) ? tr(a)[0] : a.name);
  const aSteps = (a) => (tr(a) ? tr(a)[1] : a.steps);
  const aSeated = (a) => (tr(a) ? tr(a)[2] : a.seated);
  const catLabel = (k) => (CAT_I18N[LANG] && CAT_I18N[LANG][k]) || (CATEGORIES[k] || {}).label || k;
  const twistText = (w) => (TWIST_I18N[LANG] && TWIST_I18N[LANG][w.id]) || w.text;
  const crewNameById = (id) => (CREW.find((c) => c.id === id) || {}).name || "";
  const LOCALE = () => ({ en: "en-US", ko: "ko-KR", es: "es-US" })[LANG];

  function applyLang() {
    document.documentElement.lang = LANG;
    $$("[data-i18n]").forEach((n) => {
      const k = n.dataset.i18n;
      if (!(k in captured)) captured[k] = n.textContent;
      n.textContent = t(k);
    });
    $$("[data-i18n-html]").forEach((n) => {
      const k = n.dataset.i18nHtml;
      if (!n.dataset.enHtml) n.dataset.enHtml = n.innerHTML;
      n.innerHTML = (I18N[LANG] && I18N[LANG][k]) || n.dataset.enHtml;
    });
    $$("[data-i18n-ph]").forEach((n) => (n.placeholder = t(n.dataset.i18nPh)));
    $("#langSelect").value = LANG;
  }

  // ================= characters =================
  const imgSrc = (pose) => `img/${pose}.webp`;
  const crewName = (pose) => crewNameById(pose.split("-")[0]);
  [...new Set(Object.values(POSES).flat().concat(SPIN_POSES, CHEER_POSES))].forEach((p) => { const i = new Image(); i.src = imgSrc(p); });

  function setHost(pose, line, bounce) {
    const img = $("#hostImg"); if (!img) return;
    img.src = imgSrc(pose); img.alt = crewName(pose);
    $("#hostName").textContent = crewName(pose);
    $("#hostBubble").textContent = line;
    if (bounce) { img.classList.remove("bounce"); void img.offsetWidth; img.classList.add("bounce"); }
  }
  function idleHost() { setHost(`${pick(CREW).id}-stand`, pick(t("idleLines").split("|")), true); }

  // ================= filters state =================
  const ALL_CATS = Object.keys(CATEGORIES);
  const saved = store.get("bbr_filters", {});
  const F = {
    grade: saved.grade || "all",
    time: saved.time || 120,
    energy: saved.energy || "any",
    voice: saved.voice ?? true,
    leader: saved.leader ?? false,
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
  const isSame = (a) => !a.seated || /^Same move/i.test(a.seated);

  // ================= classes & progress data =================
  let classes = store.get("bbr_classes", null);
  if (!classes) {
    classes = { list: [{ id: "c1", name: "My Class", roster: [] }], current: "c1" };
    const old = store.get("bbr_minutes", null); // migrate first version
    if (old) store.set("bbr_data_c1", { minutes: old, log: [], stickers: 0, badges: [], leaderRecent: [] });
    store.set("bbr_classes", classes);
  }
  const saveClasses = () => store.set("bbr_classes", classes);
  const curClass = () => classes.list.find((c) => c.id === classes.current) || classes.list[0];
  const blankData = () => ({ minutes: {}, log: [], stickers: 0, badges: [], leaderRecent: [] });
  const getData = (id = curClass().id) => Object.assign(blankData(), store.get("bbr_data_" + id, {}));
  const setData = (d, id = curClass().id) => store.set("bbr_data_" + id, d);
  const goal = () => Number(store.get("bbr_goal", 10));

  function streakOf(d) {
    const g = goal(); let streak = 0; const day = new Date();
    if ((d.minutes[todayKey()] || 0) < g) day.setDate(day.getDate() - 1);
    for (let i = 0; i < 400; i++) {
      // weekends without breaks do not end a school-week streak
      const wk = day.getDay() === 0 || day.getDay() === 6;
      const m = d.minutes[dayKey(day)] || 0;
      if (m >= g) { streak++; day.setDate(day.getDate() - 1); }
      else if (wk) day.setDate(day.getDate() - 1);
      else break;
    }
    return streak;
  }

  // ================= badges =================
  const BADGES = [
    { id: "first",    pose: "jordan-stand",  test: (s) => s.breaks >= 1 },
    { id: "ten",      pose: "kim-stand",     test: (s) => s.breaks >= 10 },
    { id: "fifty",    pose: "dan-highfive",  test: (s) => s.breaks >= 50 },
    { id: "hundred",  pose: "liam-run",      test: (s) => s.total >= 100 },
    { id: "goalDay",  pose: "nia-clap",      test: (s) => s.goalDays >= 1 },
    { id: "streak3",  pose: "raj-flag",      test: (s) => s.streak >= 3 },
    { id: "streak5",  pose: "sofia-kick",    test: (s) => s.streak >= 5 },
    { id: "explorer", pose: "ayla-board",    test: (s) => s.cats >= 8 },
    { id: "calm",     pose: "priya-yoga",    test: (s) => (s.byCat.calm || 0) >= 10 },
    { id: "mix",      pose: "mei-tennis",    test: (s) => s.twisted >= 10 },
    { id: "team",     pose: "mei-catch",     test: (s) => (s.byCat.team || 0) >= 10 },
    { id: "leaders",  pose: "kim-megaphone", test: (s) => s.led >= 10 }
  ];
  function statsOf(d) {
    const byCat = {};
    d.log.forEach((e) => (byCat[e.cat] = (byCat[e.cat] || 0) + 1));
    const total = Object.values(d.minutes).reduce((a, b) => a + b, 0);
    return {
      breaks: d.log.length, total, byCat, cats: Object.keys(byCat).length,
      twisted: d.log.filter((e) => e.twist).length, led: d.log.filter((e) => e.leader).length,
      goalDays: Object.values(d.minutes).filter((m) => m >= goal()).length, streak: streakOf(d)
    };
  }
  function checkBadges(d) {
    const s = statsOf(d); const fresh = [];
    BADGES.forEach((b) => { if (!d.badges.includes(b.id) && b.test(s)) { d.badges.push(b.id); fresh.push(b); } });
    return fresh;
  }

  // ================= pool & combos =================
  const allActivities = () => (F.mine ? ACTIVITIES.concat(mine) : ACTIVITIES);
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
  const themesFor = (a) => THEMES.filter((x) => x.cats.includes(a.cat) && !(x.excludeIds || []).includes(a.id));

  function makeTwist(a) {
    if (!F.mix) return [];
    const ws = waysFor(a), ts = themesFor(a), r = Math.random();
    if (ts.length && ws.length) {
      if (r < 0.15) return [];
      if (r < 0.5) return [pick(ts)];
      if (r < 0.8) return [pick(ws)];
      return [pick(ts), pick(ws)];
    }
    if (ts.length) return r < 0.7 ? [pick(ts)] : [];
    if (ws.length) return r < 0.7 ? [pick(ws)] : [];
    return [];
  }
  const comboCount = (list) => list.reduce((s, a) => s + (F.mix ? (1 + waysFor(a).length) * (1 + themesFor(a).length) : 1), 0);

  // ================= wheel =================
  const canvas = $("#wheel"), ctx = canvas.getContext("2d");
  let slices = [], rot = 0, spinning = false;

  function newWheel() {
    const p = pool();
    const fresh = p.filter((a) => !recent.includes(a.id));
    const base = fresh.length >= 8 ? fresh : p;
    const chosen = shuffle(base).slice(0, Math.min(10, base.length));
    chosen.sort((a, b) => ALL_CATS.indexOf(a.cat) - ALL_CATS.indexOf(b.cat));
    const half = Math.ceil(chosen.length / 2), left = chosen.slice(0, half), right = chosen.slice(half);
    slices = [];
    for (let i = 0; i < half; i++) { slices.push(left[i]); if (right[i]) slices.push(right[i]); }
    drawWheel(); updatePoolInfo(p);
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, v + amt));
    return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
  }
  function wrapName(name, maxW, size) {
    ctx.font = `600 ${size}px Fredoka, Nunito, sans-serif`;
    if (ctx.measureText(name).width <= maxW) return [name];
    const words = name.split(" "); let best = [name], bestW = Infinity;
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
    ctx.beginPath(); ctx.arc(c, c, R + 10, 0, Math.PI * 2); ctx.fillStyle = "#22223b"; ctx.fill();
    if (!slices.length) {
      ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2); ctx.fillStyle = "#eee6d6"; ctx.fill();
      ctx.fillStyle = "#6b6f8a"; ctx.font = "700 30px Nunito, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(t("noMatch1"), c, c - 110); ctx.fillText(t("noMatch2"), c, c - 70);
      return;
    }
    const n = slices.length, seg = (Math.PI * 2) / n;
    for (let i = 0; i < n; i++) {
      const a = slices[i], col = (CATEGORIES[a.cat] || {}).color || "#888";
      const start = rot + i * seg - Math.PI / 2, end = start + seg;
      ctx.beginPath(); ctx.moveTo(c, c); ctx.arc(c, c, R, start, end); ctx.closePath();
      const g = ctx.createRadialGradient(c, c, R * 0.2, c, c, R);
      g.addColorStop(0, shade(col, 40)); g.addColorStop(1, col);
      ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = "#fff"; ctx.stroke();

      ctx.save();
      const mid = start + seg / 2;
      const midN = ((mid % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const flip = midN > Math.PI / 2 && midN < Math.PI * 1.5;
      ctx.translate(c, c); ctx.rotate(flip ? mid + Math.PI : mid);
      ctx.textAlign = flip ? "left" : "right"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff";
      ctx.shadowColor = "rgba(0,0,0,.28)"; ctx.shadowBlur = 4; ctx.shadowOffsetY = 2;
      const maxW = R * 0.6; const label = aName(a);
      let size = n > 8 ? 30 : 34, lines = wrapName(label, maxW, size);
      while (size > 16 && lines.some((l) => ctx.measureText(l).width > maxW)) { size -= 2; lines = wrapName(label, maxW, size); }
      ctx.font = `600 ${size}px Fredoka, Nunito, sans-serif`;
      const lh = size * 1.05;
      lines.forEach((l, k) => ctx.fillText(l, flip ? -(R - 26) : R - 26, (k - (lines.length - 1) / 2) * lh));
      ctx.restore();
    }
    for (let i = 0; i < n; i++) {
      const ang = rot + i * seg - Math.PI / 2;
      ctx.beginPath(); ctx.arc(c + Math.cos(ang) * (R + 2), c + Math.sin(ang) * (R + 2), 7, 0, Math.PI * 2);
      ctx.fillStyle = "#ffd23f"; ctx.fill();
    }
  }

  function updatePoolInfo(p) {
    const info = $("#poolInfo");
    if (!p.length) { info.textContent = t("noMatchInfo"); return; }
    info.textContent = F.mix ? t("poolMix", { n: p.length, c: comboCount(p).toLocaleString(LOCALE()) }) : t("pool", { n: p.length });
  }

  function spin() {
    if (spinning || !$("#mission").hidden) return;
    if (!slices.length) { toast(t("needFilters")); return; }
    audio.init();
    spinning = true; $("#spinBtn").disabled = true;
    setHost(pick(SPIN_POSES), pick(t("spinLines").split("|")), true);
    const n = slices.length, seg = (Math.PI * 2) / n, idx = rand(n);
    const jitter = (Math.random() - 0.5) * seg * 0.7;
    const TAU = Math.PI * 2;
    const targetMod = ((-(idx + 0.5) * seg + jitter) % TAU + TAU) % TAU;
    const curMod = ((rot % TAU) + TAU) % TAU;
    const delta = (5 + rand(2)) * TAU + ((targetMod - curMod + TAU) % TAU);
    const from = rot, dur = reduceMotion() ? 1200 : 4200, t0 = performance.now();
    let lastTick = Math.floor(from / seg);
    const ease = (x) => 1 - Math.pow(1 - x, 4);
    function frame(now) {
      const p = Math.min(1, (now - t0) / dur);
      rot = from + delta * ease(p);
      const tk = Math.floor(rot / seg);
      if (tk !== lastTick) { lastTick = tk; audio.tick(); }
      drawWheel();
      if (p < 1) requestAnimationFrame(frame);
      else {
        spinning = false; $("#spinBtn").disabled = false;
        const a = slices[idx];
        recent = [a.id, ...recent].slice(0, 12);
        setTimeout(() => openMission(a, makeTwist(a)), 350);
      }
    }
    requestAnimationFrame(frame);
  }

  // ================= voice coach =================
  const voice = {
    ok: "speechSynthesis" in window,
    pickVoice() {
      if (!this.ok) return null;
      const vs = speechSynthesis.getVoices(); const want = LOCALE().slice(0, 2);
      return vs.find((v) => v.lang.replace("_", "-").startsWith(LOCALE())) || vs.find((v) => v.lang.startsWith(want)) || null;
    },
    say(text, interrupt = true, force = false) {
      if (!this.ok || (!F.voice && !force) || !text) return;
      try {
        if (interrupt) speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = LOCALE(); const v = this.pickVoice(); if (v) u.voice = v;
        u.rate = 0.95; u.pitch = 1.05;
        speechSynthesis.speak(u);
      } catch { /* ignore */ }
    },
    stop() { if (this.ok) try { speechSynthesis.cancel(); } catch { /* ignore */ } }
  };
  if (voice.ok) try { speechSynthesis.getVoices(); } catch { /* ignore */ }

  // ================= mission & timer =================
  let current = null, currentTwist = [], currentLeader = "";
  const T = { total: 120, left: 120, running: false, endAt: 0, iv: null, started: false, credited: false, warned: false, counting: false };
  const CIRC = 2 * Math.PI * 52;
  const LVL = (n) => t("lvl" + n), NOISE = (n) => t("noise" + n);

  function missionSpeech() {
    const a = current; if (!a) return "";
    const tw = currentTwist.length ? t("doIt", { x: currentTwist.map(twistText).join(", ") }) : "";
    const steps = F.seat && !isSame(a) ? aSeated(a) : aSteps(a);
    const lead = currentLeader ? t("leaderSay", { n: currentLeader }) + " " : "";
    return `${lead}${aName(a)}. ${tw} ${steps}`;
  }

  function pickLeader() {
    const roster = curClass().roster || [];
    if (!F.leader || !roster.length) return "";
    const d = getData();
    const avoid = (d.leaderRecent || []).slice(0, Math.floor(roster.length / 2));
    const cand = roster.filter((n) => !avoid.includes(n));
    const who = pick(cand.length ? cand : roster);
    d.leaderRecent = [who, ...(d.leaderRecent || []).filter((n) => n !== who)].slice(0, 40);
    setData(d);
    return who;
  }

  function openMission(a, twist) {
    current = a; currentTwist = twist || []; currentLeader = pickLeader();
    const cat = CATEGORIES[a.cat] || { color: "#888" };
    $(".mission-card").style.setProperty("--c", cat.color);
    $("#mCat").textContent = catLabel(a.cat) + (F.seat ? `  |  ${t("seatedVersion")}` : "");
    $("#mLeader").hidden = !currentLeader;
    $("#mLeader").textContent = currentLeader ? t("leaderBanner", { n: currentLeader }) : "";
    $("#mName").textContent = aName(a);
    $("#mTwist").textContent = currentTwist.length ? t("doItBang", { x: currentTwist.map(twistText).join(", ") }) : "";
    $("#mSteps").textContent = F.seat && !isSame(a) ? aSeated(a) : aSteps(a);
    $("#seatedShow").closest("label").hidden = F.seat || isSame(a);
    $("#seatedShow").checked = false;
    $("#mSeated").hidden = true;
    $("#mSeated").textContent = a.seated ? `${t("seatedOption")}: ${aSeated(a)}` : "";

    const tags = $("#mTags"); tags.replaceChildren();
    [LVL(a.lvl), NOISE(a.noise), `${t("grades")} ${a.grades}`, a.partner ? t("partner") : "", a.by ? t("ideaFrom", { n: a.by }) : ""]
      .filter(Boolean).forEach((x) => tags.append(el("span", { class: "tag", text: x })));

    const pose = pick(POSES[a.cat] || CHEER_POSES);
    const mc = $("#mChar");
    mc.src = imgSrc(pose); mc.alt = t("showsMove", { n: crewName(pose) });
    $(".m-char-wrap").className = "m-char-wrap m-" + a.cat;
    mc.style.animation = "none"; void mc.offsetWidth; mc.style.animation = "";

    resetTimer();
    $("#beatBtn").hidden = !(a.beat || a.cat === "rhythm");
    $("#beatBtn").textContent = t("playBeat");
    $("#mission").hidden = false;
    $("#tStart").focus();
    voice.say(missionSpeech());
  }

  function closeMission() {
    T.counting = false; clearTimeout(cdT);
    stopTimer(); audio.stopBeat(); voice.stop(); $("#freezeMsg").hidden = true; $("#countdown").hidden = true;
    $("#mission").hidden = true; current = null;
    newWheel(); idleHost();
  }

  const fmt = (s) => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  function renderTimer() {
    $("#tLeft").textContent = fmt(T.left);
    $("#ringFg").style.strokeDashoffset = String(CIRC * (1 - T.left / T.total));
  }
  function setMoving(on) { $(".m-char-wrap").classList.toggle("moving", on && !reduceMotion()); }

  function resetTimer() {
    stopTimer();
    T.total = Number(F.time); T.left = T.total; T.started = false; T.credited = false; T.warned = false;
    $("#tStart").textContent = t("start");
    renderTimer();
  }

  // 3-2-1 countdown before the timer starts
  let cdT = null;
  function countdownThenStart() {
    if (T.counting) return;
    audio.init(); T.counting = true;
    const cd = $("#countdown"); const seq = ["3", "2", "1", t("go")];
    let i = 0;
    $("#tStart").textContent = t("getReady");
    const step = () => {
      if (!T.counting) return;
      if (i < seq.length) {
        cd.hidden = false; cd.textContent = seq[i];
        cd.classList.remove("pop"); void cd.offsetWidth; cd.classList.add("pop");
        audio.beep(i < 3 ? 660 : 990);
        voice.say(seq[i], true);
        i++; cdT = setTimeout(step, 850);
      } else { cd.hidden = true; T.counting = false; startTimer(); }
    };
    step();
  }

  function startTimer() {
    audio.init();
    T.running = true; T.started = true; T.endAt = Date.now() + T.left * 1000;
    $("#tStart").textContent = t("pause");
    setMoving(true);
    if (current && current.id === "rd03") startFreezeDance();
    T.iv = setInterval(() => {
      T.left = (T.endAt - Date.now()) / 1000;
      if (!T.warned && T.total >= 30 && T.left <= 10) { T.warned = true; voice.say(t("tenLeft"), false); }
      if (T.left <= 0) { T.left = 0; renderTimer(); finish(true); return; }
      renderTimer();
    }, 200);
  }
  function stopTimer() {
    T.running = false; clearInterval(T.iv); T.iv = null; clearTimeout(freezeT);
    setMoving(false);
    if (!T.counting) $("#tStart").textContent = T.started && T.left > 0 ? t("resume") : t("start");
  }
  function toggleTimer() {
    if (T.counting) return;
    if (T.credited) { resetTimer(); countdownThenStart(); return; }
    if (T.left <= 0) { resetTimer(); return; }
    if (T.running) { stopTimer(); audio.stopBeat(); $("#beatBtn").textContent = t("playBeat"); }
    else if (!T.started) countdownThenStart();
    else startTimer();
  }

  function finish(fromTimer) {
    T.counting = false; clearTimeout(cdT); $("#countdown").hidden = true;
    stopTimer(); audio.stopBeat(); $("#freezeMsg").hidden = true; $("#beatBtn").textContent = t("playBeat");
    if (T.credited) { closeMission(); return; }
    T.credited = true;
    const mins = fromTimer || !T.started ? T.total / 60 : Math.max(0.5, Math.round(((T.total - T.left) / 60) * 2) / 2);
    const fresh = logBreak(mins);
    audio.chime();
    celebrate(mins, fresh);
    voice.say(fresh.length ? `${t("greatJob")} ${t("newBadgeSay", { b: t("badge_" + fresh[0].id) })}` : t("greatJob"));
    $("#tStart").textContent = t("restart");
  }

  function logBreak(mins) {
    const d = getData(), k = todayKey();
    d.minutes[k] = Math.round(((d.minutes[k] || 0) + mins) * 10) / 10;
    d.stickers = (d.stickers || 0) + 1;
    d.log.unshift({ t: new Date().toISOString(), id: current.id, name: current.name, cat: current.cat, mins, leader: currentLeader || "", twist: currentTwist.length > 0 });
    d.log = d.log.slice(0, 2000);
    const fresh = checkBadges(d);
    setData(d);
    renderMinutes();
    return fresh;
  }

  // Freeze Dance: the beat stops at random moments
  let freezeT = null;
  function startFreezeDance() {
    audio.startBeat(); $("#beatBtn").textContent = t("stopBeat");
    const cycle = () => {
      freezeT = setTimeout(() => {
        if (!T.running) return;
        audio.stopBeat(); $("#freezeMsg").hidden = false; setMoving(false); voice.say(t("freeze"));
        freezeT = setTimeout(() => {
          if (!T.running) return;
          $("#freezeMsg").hidden = true; audio.startBeat(); setMoving(true); cycle();
        }, 2500 + rand(1500));
      }, 5000 + rand(7000));
    };
    cycle();
  }

  function celebrate(mins, fresh) {
    $("#celebrateText").textContent = `${pick(t("cheers").split("|"))}  +${mins} ${t("minShort")}`;
    $("#celebrateImg").src = imgSrc(fresh.length ? fresh[0].pose : pick(CHEER_POSES));
    const cb = $("#celebrateBadge");
    cb.hidden = !fresh.length;
    cb.textContent = fresh.length ? t("newBadge", { b: fresh.map((b) => t("badge_" + b.id)).join(", ") }) : "";
    $("#celebrate").hidden = false;
    if (!reduceMotion()) {
      const cols = Object.values(CATEGORIES).map((c) => c.color);
      for (let i = 0; i < 70; i++) {
        const p = el("div", { class: "confetti" });
        p.style.left = Math.random() * 100 + "vw"; p.style.background = pick(cols);
        p.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; p.style.animationDelay = Math.random() * 0.4 + "s";
        document.body.append(p); setTimeout(() => p.remove(), 3800);
      }
    }
    setTimeout(() => ($("#celebrate").hidden = true), fresh.length ? 3200 : 1900);
  }

  // ================= minutes card =================
  function renderClassSelects() {
    ["#classSelectSpin", "#classSelect"].forEach((sel) => {
      const s = $(sel); s.replaceChildren();
      classes.list.forEach((c) => s.append(el("option", { value: c.id, text: c.name })));
      s.value = curClass().id;
    });
  }
  function switchClass(id) {
    classes.current = id; saveClasses(); renderClassSelects(); renderMinutes(); renderProgress(); updateLeaderHint();
  }
  function renderMinutes() {
    const d = getData(), g = goal(), today = d.minutes[todayKey()] || 0;
    $("#minToday").textContent = Number.isInteger(today) ? today : today.toFixed(1);
    $("#minGoal").textContent = g;
    $("#goalSelect").value = String(g);
    $("#meterFill").style.width = Math.min(100, (today / g) * 100) + "%";
    const streak = streakOf(d);
    $("#streakText").textContent = today >= g ? t("goalReached") + (streak > 1 ? ` ${t("streakN", { n: streak })}` : "") :
      streak > 0 ? t("streakKeep", { n: streak }) : t("spinToStart");
  }

  // ================= progress view =================
  function weekDays() {
    const now = new Date(); const day = (now.getDay() + 6) % 7; // Monday = 0
    const mon = new Date(now); mon.setDate(now.getDate() - day);
    return [...Array(7)].map((_, i) => { const d = new Date(mon); d.setDate(mon.getDate() + i); return d; });
  }
  function svgStar() {
    const ns = "http://www.w3.org/2000/svg";
    const s = document.createElementNS(ns, "svg"); s.setAttribute("viewBox", "0 0 24 24");
    const p = document.createElementNS(ns, "path");
    p.setAttribute("d", "M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z");
    s.append(p); return s;
  }
  function renderProgress() {
    const d = getData(), s = statsOf(d), g = goal(), days = weekDays();
    const week = days.reduce((sum, x) => sum + (d.minutes[dayKey(x)] || 0), 0);
    $("#stWeek").textContent = Math.round(week * 10) / 10;
    $("#stTotal").textContent = Math.round(s.total * 10) / 10;
    $("#stBreaks").textContent = s.breaks;
    $("#stStreak").textContent = s.streak;

    const chart = $("#weekChart"); chart.replaceChildren();
    const max = Math.max(g * 1.4, ...days.map((x) => d.minutes[dayKey(x)] || 0), 1);
    chart.append(el("div", { class: "goal-line", style: `bottom:${26 + (g / max) * 184}px` }, [el("span", { text: t("goalLine", { n: g }) })]));
    const dayNames = t("dayNames").split("|");
    days.forEach((x, i) => {
      const m = d.minutes[dayKey(x)] || 0;
      chart.append(el("div", { class: "bar-col" + (dayKey(x) === todayKey() ? " today" : "") }, [
        el("div", { class: "bar-area" }, [
          el("div", { class: "bar" + (m >= g ? " met" : ""), style: `height:${(m / max) * 100}%` }, [
            el("span", { class: "bar-val", text: m ? String(Math.round(m * 10) / 10) : "" })])
        ]),
        el("div", { class: "bar-lbl", text: dayNames[i] })
      ]));
    });

    const per = 30, n = d.stickers || 0;
    const boardNo = Math.floor(Math.max(0, n - 1) / per) + 1;
    const filled = n === 0 ? 0 : ((n - 1) % per) + 1;
    $("#stickerCount").textContent = t("boardN", { b: boardNo, f: filled, p: per });
    const sb = $("#stickerBoard"); sb.replaceChildren();
    const cols = Object.values(CATEGORIES).map((c) => c.color);
    for (let i = 0; i < per; i++) {
      const on = i < filled;
      sb.append(el("div", { class: "sticker" + (on ? " on" : ""), style: on ? `--sc:${cols[i % cols.length]}` : null }, [svgStar()]));
    }

    const bg = $("#badgeGrid"); bg.replaceChildren();
    BADGES.forEach((b) => {
      const got = d.badges.includes(b.id);
      bg.append(el("div", { class: "badge-item" + (got ? " got" : "") }, [
        el("div", { class: "badge-medal" }, [el("img", { src: imgSrc(b.pose), alt: "", loading: "lazy" })]),
        el("b", { text: t("badge_" + b.id) }),
        el("span", { class: "small muted", text: t("badgeD_" + b.id) })
      ]));
    });

    $("#rosterInput").value = (curClass().roster || []).join("\n");

    const tb = $("#logTable tbody"); tb.replaceChildren();
    if (!d.log.length) tb.append(el("tr", {}, [el("td", { colspan: "4", class: "muted", text: t("noLog") })]));
    d.log.slice(0, 60).forEach((e) => {
      const act = ACTIVITIES.find((a) => a.id === e.id) || mine.find((a) => a.id === e.id);
      const dt = new Date(e.t);
      tb.append(el("tr", {}, [
        el("td", { text: dt.toLocaleDateString(LOCALE(), { month: "short", day: "numeric" }) + " " + dt.toLocaleTimeString(LOCALE(), { hour: "numeric", minute: "2-digit" }) }),
        el("td", { text: act ? aName(act) : e.name }),
        el("td", { text: String(e.mins) }),
        el("td", { text: e.leader || "" })
      ]));
    });
  }

  function download(blob, name) {
    const url = URL.createObjectURL(blob);
    const link = el("a", { href: url, download: name });
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function csvExport() {
    const d = getData(); if (!d.log.length) { toast(t("noLog")); return; }
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = [["Date", "Time", "Class", "Activity", "Category", "Minutes", "Leader", "Mix-It-Up"]];
    d.log.slice().reverse().forEach((e) => {
      const dt = new Date(e.t);
      rows.push([dayKey(dt), dt.toTimeString().slice(0, 5), curClass().name, e.name, (CATEGORIES[e.cat] || {}).label || e.cat, e.mins, e.leader, e.twist ? "yes" : "no"]);
    });
    download(new Blob(["﻿" + rows.map((r) => r.map(esc).join(",")).join("\n")], { type: "text/csv" }),
      `brain-breaks-${curClass().name.replace(/[^\w-]+/g, "_")}-${todayKey()}.csv`);
  }

  function initProgress() {
    $("#classSelect").addEventListener("change", (e) => switchClass(e.target.value));
    $("#classSelectSpin").addEventListener("change", (e) => switchClass(e.target.value));
    $("#classAdd").addEventListener("click", () => {
      const name = (prompt(t("classNamePrompt"), "") || "").trim().slice(0, 30); if (!name) return;
      const id = "c" + Date.now().toString(36);
      classes.list.push({ id, name, roster: [] }); switchClass(id);
    });
    $("#classRename").addEventListener("click", () => {
      const c = curClass(); const name = (prompt(t("classNamePrompt"), c.name) || "").trim().slice(0, 30); if (!name) return;
      c.name = name; saveClasses(); renderClassSelects();
    });
    $("#classDelete").addEventListener("click", () => {
      if (classes.list.length === 1) { toast(t("keepOneClass")); return; }
      const c = curClass(); if (!confirm(t("confirmDeleteClass", { n: c.name }))) return;
      try { localStorage.removeItem("bbr_data_" + c.id); } catch { /* ignore */ }
      classes.list = classes.list.filter((x) => x.id !== c.id); switchClass(classes.list[0].id);
    });
    $("#rosterSave").addEventListener("click", () => {
      const names = [...new Set($("#rosterInput").value.split(/\n|,/).map((s) => s.trim().slice(0, 30)).filter(Boolean))].slice(0, 60);
      curClass().roster = names; saveClasses(); updateLeaderHint();
      toast(t("rosterSaved", { n: names.length }));
    });
    $("#csvBtn").addEventListener("click", csvExport);
    $("#clearLog").addEventListener("click", () => {
      if (!confirm(t("confirmClear", { n: curClass().name }))) return;
      setData(blankData()); renderProgress(); renderMinutes();
    });
  }
  function updateLeaderHint() { $("#leaderHint").hidden = !(F.leader && !(curClass().roster || []).length); }

  // ================= quick start =================
  const PRESETS = [
    { id: "wake",   pose: "raj-cones",    set: { energy: "3",   time: 120, cats: ALL_CATS, quiet: false } },
    { id: "lunch",  pose: "sofia-hoop",   set: { energy: "2",   time: 120, cats: ALL_CATS, quiet: false } },
    { id: "learn",  pose: "ayla-board",   set: { energy: "any", time: 120, cats: ["academic"], quiet: false } },
    { id: "recess", pose: "priya-yoga",   set: { energy: "1",   time: 120, cats: ["calm", "stretch", "balance"], quiet: false } },
    { id: "test",   pose: "mei-stand",    set: { energy: "1",   time: 60,  cats: ["calm", "stretch"], quiet: true } },
    { id: "long",   pose: "nia-jumprope", set: { energy: "any", time: 300, cats: ALL_CATS, quiet: false } }
  ];
  function renderQuick() {
    const wrap = $("#quickBtns"); wrap.replaceChildren();
    PRESETS.forEach((p) => wrap.append(el("button", { class: "quick-btn", onclick: () => applyPreset(p) }, [
      el("img", { src: imgSrc(p.pose), alt: "" }), el("span", { text: t("preset_" + p.id) })
    ])));
  }
  function applyPreset(p) {
    F.energy = p.set.energy; F.time = p.set.time; F.cats = new Set(p.set.cats); F.quiet = p.set.quiet;
    saveFilters(); syncFilterUI(); newWheel();
    toast(t("presetSet", { p: t("preset_" + p.id) }));
    setTimeout(spin, 300);
  }

  // ================= filters UI =================
  const TOGGLES = { voiceToggle: "voice", leaderToggle: "leader", mixToggle: "mix", quietToggle: "quiet", seatToggle: "seat", partnerToggle: "partner", mineToggle: "mine" };
  function syncFilterUI() {
    $$(".seg").forEach((seg) => $$("button", seg).forEach((b) => b.classList.toggle("on", String(F[seg.dataset.filter]) === b.dataset.v)));
    for (const [id, key] of Object.entries(TOGGLES)) document.getElementById(id).checked = !!F[key];
    renderCatChips();
  }
  function initFilters() {
    $$(".seg").forEach((seg) => {
      const key = seg.dataset.filter;
      $$("button", seg).forEach((b) => b.addEventListener("click", () => {
        F[key] = key === "time" ? Number(b.dataset.v) : b.dataset.v;
        saveFilters(); syncFilterUI(); newWheel();
      }));
    });
    for (const [id, key] of Object.entries(TOGGLES)) {
      document.getElementById(id).addEventListener("change", (e) => {
        F[key] = e.target.checked; saveFilters(); newWheel(); updateLeaderHint();
        if (key === "voice" && !F.voice) voice.stop();
      });
    }
    syncFilterUI();
  }
  function renderCatChips() {
    const wrap = $("#catChips"); wrap.replaceChildren();
    for (const k of ALL_CATS) {
      const chip = el("button", { class: "chip " + (F.cats.has(k) ? "on" : "off"), style: `--c:${CATEGORIES[k].color}`, text: catLabel(k), "aria-pressed": String(F.cats.has(k)) });
      chip.addEventListener("click", () => {
        if (F.cats.has(k)) { if (F.cats.size === 1) { toast(t("keepOneCat")); return; } F.cats.delete(k); }
        else F.cats.add(k);
        saveFilters(); renderCatChips(); newWheel();
      });
      wrap.append(chip);
    }
  }

  // ================= library =================
  let libCat = "all";
  const poseFor = (a) => { const pl = POSES[a.cat] || CHEER_POSES; return pl[[...String(a.id)].reduce((s, ch) => s + ch.charCodeAt(0), 0) % pl.length]; };
  function activityCard(a, opts = {}) {
    const c = CATEGORIES[a.cat] || { color: "#888" };
    const actions = el("div", { class: "card-actions" }, [
      el("button", { class: "btn sm primary", text: t("doItBtn"), onclick: () => openMission(a, opts.twist ? makeTwist(a) : []) })
    ]);
    if (opts.onDelete) actions.append(el("button", { class: "btn sm ghost", text: t("delete"), onclick: opts.onDelete }));
    return el("div", { class: "card has-avatar", style: `--c:${c.color}` }, [
      el("img", { class: "card-avatar", src: imgSrc(poseFor(a)), alt: "", loading: "lazy" }),
      el("h4", { text: aName(a) }),
      el("div", { class: "tags" }, [
        el("span", { class: "tag cat", text: catLabel(a.cat) }),
        el("span", { class: "tag", text: LVL(a.lvl) }),
        el("span", { class: "tag", text: NOISE(a.noise) }),
        el("span", { class: "tag", text: a.grades }),
        a.partner ? el("span", { class: "tag", text: t("partner") }) : null,
        a.by ? el("span", { class: "tag", text: t("ideaFrom", { n: a.by }) }) : null
      ]),
      el("p", { text: aSteps(a) }),
      a.seated && !isSame(a) ? el("p", { class: "small", text: `${t("seated")}: ${aSeated(a)}` }) : null,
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
    mk("all", t("all"), "#22223b");
    ALL_CATS.forEach((k) => mk(k, catLabel(k), CATEGORIES[k].color));
  }
  function renderLibrary() {
    const q = $("#libSearch").value.trim().toLowerCase();
    const list = ACTIVITIES.concat(mine).filter((a) =>
      (libCat === "all" || a.cat === libCat) &&
      (!q || (aName(a) + " " + aSteps(a) + " " + a.name).toLowerCase().includes(q)));
    $("#libCount").textContent = t("libCount", { n: ACTIVITIES.length, m: mine.length, s: list.length });
    const grid = $("#libGrid"); grid.replaceChildren();
    if (!list.length) grid.append(el("div", { class: "empty", text: t("noFound") }));
    list.forEach((a) => grid.append(activityCard(a)));
  }

  // ================= my activities =================
  const saveMine = () => store.set("bbr_mine", mine);
  function renderMine() {
    $("#mineCount").textContent = mine.length;
    const grid = $("#mineList"); grid.replaceChildren();
    if (!mine.length) grid.append(el("div", { class: "empty" }, [
      el("img", { src: imgSrc("ayla-board"), alt: "", style: "height:170px;display:block;margin:0 auto 8px" }),
      el("div", { text: t("noMine") })]));
    mine.forEach((a) => grid.append(activityCard(a, {
      twist: true,
      onDelete: () => { mine = mine.filter((x) => x.id !== a.id); saveMine(); renderMine(); newWheel(); toast(t("deleted")); }
    })));
  }
  const clean = (s, max) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
  function normalize(raw) {
    if (!raw || typeof raw !== "object") return null;
    const name = clean(raw.name, 40), steps = clean(raw.steps, 220);
    if (!name || !steps) return null;
    return {
      id: "my" + Date.now().toString(36) + rand(1e6).toString(36), name, steps,
      seated: clean(raw.seated, 160),
      cat: ALL_CATS.includes(raw.cat) ? raw.cat : "energy",
      lvl: [1, 2, 3].includes(Number(raw.lvl)) ? Number(raw.lvl) : 2,
      noise: [1, 2, 3].includes(Number(raw.noise)) ? Number(raw.noise) : 2,
      grades: ["K-5", "K-2", "3-5"].includes(raw.grades) ? raw.grades : "K-5",
      space: raw.space === "seat" ? "seat" : "desk",
      partner: !!raw.partner, by: clean(raw.by, 30), beat: raw.cat === "rhythm"
    };
  }
  function initMine() {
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
      toast(t("added", { n: a.name }));
    });
    $("#exportBtn").addEventListener("click", () => {
      if (!mine.length) { toast(t("nothingExport")); return; }
      const data = { app: "brain-break-roulette", version: 1, exported: new Date().toISOString(), activities: mine.map(({ id, ...rest }) => rest) };
      download(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }), "my-brain-breaks.json");
    });
    $("#importInput").addEventListener("change", async (e) => {
      const file = e.target.files[0]; if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        const list = Array.isArray(data) ? data : data.activities;
        if (!Array.isArray(list)) throw new Error("bad");
        const names = new Set(mine.map((m) => m.name.toLowerCase())); let added = 0;
        list.slice(0, 300).forEach((r) => { const a = normalize(r); if (a && !names.has(a.name.toLowerCase())) { mine.push(a); names.add(a.name.toLowerCase()); added++; } });
        saveMine(); renderMine(); newWheel(); toast(t("imported", { n: added }));
      } catch { toast(t("badFile")); }
      e.target.value = "";
    });
  }
  function renderCatSelects() {
    const f = $("#fCat"), keep = f.value; f.replaceChildren();
    ALL_CATS.forEach((k) => f.append(el("option", { value: k, text: catLabel(k) })));
    if (keep) f.value = keep;
    const p = $("#printCardsCat"), keepP = p.value; p.replaceChildren(el("option", { value: "all", text: t("allCats") }));
    ALL_CATS.forEach((k) => p.append(el("option", { value: k, text: catLabel(k) })));
    if (keepP) p.value = keepP;
  }

  // ================= printables =================
  function doPrint(nodes) {
    const area = $("#printArea"); area.replaceChildren(...nodes);
    document.body.classList.add("printing");
    const done = () => { document.body.classList.remove("printing"); area.replaceChildren(); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    const imgs = $$("img", area);
    Promise.all(imgs.map((i) => (i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; })))).then(() => setTimeout(() => window.print(), 150));
  }
  const printFooter = () => el("div", { class: "p-foot", text: "Brain Break Roulette  |  hyeonhoyu.github.io/brain-break-roulette" });
  const pHead = (l, title, sub, r) => el("div", { class: "p-head" }, [el("img", { src: imgSrc(l), alt: "" }), el("div", {}, [el("h1", { text: title }), el("h2", { text: sub })]), el("img", { src: imgSrc(r), alt: "" })]);

  function printCards() {
    const cat = $("#printCardsCat").value;
    const list = ACTIVITIES.concat(mine).filter((a) => cat === "all" || a.cat === cat);
    const pages = [];
    for (let i = 0; i < list.length; i += 6) {
      pages.push(el("div", { class: "p-page p-cards" }, list.slice(i, i + 6).map((a) => el("div", { class: "p-card", style: `--c:${CATEGORIES[a.cat].color}` }, [
        el("div", { class: "p-card-cat", text: catLabel(a.cat) }),
        el("img", { src: imgSrc(poseFor(a)), alt: "" }),
        el("h3", { text: aName(a) }),
        el("p", { text: aSteps(a) }),
        a.seated && !isSame(a) ? el("p", { class: "p-seat", text: `${t("seated")}: ${aSeated(a)}` }) : null,
        el("div", { class: "p-tags", text: `${LVL(a.lvl)}  |  ${NOISE(a.noise)}  |  ${a.grades}` })
      ]))));
    }
    doPrint(pages);
  }

  function printCalendar() {
    const val = $("#printMonth").value || todayKey().slice(0, 7);
    const [y, m] = val.split("-").map(Number);
    const first = new Date(y, m - 1, 1), last = new Date(y, m, 0);
    let seed = y * 100 + m; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const acts = ACTIVITIES.map((a) => [rnd(), a]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
    let ai = 0;
    const title = first.toLocaleDateString(LOCALE(), { month: "long", year: "numeric" });
    const grid = el("div", { class: "p-cal" });
    t("dayNames").split("|").slice(0, 5).forEach((dn) => grid.append(el("div", { class: "p-cal-h", text: dn })));
    const lead = (first.getDay() + 6) % 7;
    if (lead < 5) for (let i = 0; i < lead; i++) grid.append(el("div", { class: "p-cal-d empty" }));
    for (let d = 1; d <= last.getDate(); d++) {
      const wd = new Date(y, m - 1, d).getDay();
      if (wd === 0 || wd === 6) continue;
      const a = acts[ai++ % acts.length];
      grid.append(el("div", { class: "p-cal-d", style: `--c:${CATEGORIES[a.cat].color}` }, [
        el("b", { text: String(d) }), el("span", { class: "p-cal-a", text: aName(a) }), el("i", { text: catLabel(a.cat) })
      ]));
    }
    doPrint([el("div", { class: "p-page" }, [pHead("nia-jumprope", t("calTitle"), title, "raj-knee"), grid, el("p", { class: "p-note", text: t("calNote") }), printFooter()])]);
  }

  function printForm() {
    const line = (c) => el("div", { class: "p-line" + (c ? " " + c : "") });
    doPrint([el("div", { class: "p-page p-form" }, [
      pHead("ayla-board", t("formTitle"), t("formSub"), "nia-clap"),
      el("div", { class: "p-row" }, [el("span", { text: t("formName") }), line(), el("span", { text: t("formDate") }), line("short")]),
      el("div", { class: "p-row" }, [el("span", { text: t("formAct") }), line()]),
      el("p", { class: "p-q", text: t("formCat") }),
      el("div", { class: "p-checks" }, ALL_CATS.map((k) => el("span", { text: catLabel(k) }))),
      el("p", { class: "p-q", text: t("formDraw") }),
      el("div", { class: "p-draw" }),
      el("p", { class: "p-q", text: t("formSteps") }), line(), line(), line(),
      el("p", { class: "p-q", text: t("formSeat") }), line(), line(),
      el("p", { class: "p-q", text: t("formSafe") }),
      el("div", { class: "p-checks" }, t("formSafeItems").split("|").map((s) => el("span", { text: s }))),
      printFooter()
    ])]);
  }

  function printReport() {
    const d = getData(), s = statsOf(d), days = weekDays(), g = goal();
    const week = Math.round(days.reduce((sum, x) => sum + (d.minutes[dayKey(x)] || 0), 0) * 10) / 10;
    const range = `${days[0].toLocaleDateString(LOCALE(), { month: "short", day: "numeric" })} - ${days[6].toLocaleDateString(LOCALE(), { month: "short", day: "numeric", year: "numeric" })}`;
    const dayNames = t("dayNames").split("|");
    const keys = days.map(dayKey);
    const weekLog = d.log.filter((e) => keys.includes(dayKey(new Date(e.t))));
    const counts = {}; weekLog.forEach((e) => (counts[e.id] = (counts[e.id] || 0) + 1));
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, n]) => {
      const a = ACTIVITIES.find((x) => x.id === id) || mine.find((x) => x.id === id);
      return `${a ? aName(a) : id} (${n})`;
    });
    // school days, plus any weekend day that has minutes
    const shown = days.map((x, i) => [x, i]).filter(([x, i]) => i < 5 || (d.minutes[dayKey(x)] || 0) > 0);
    const tbl = el("table", { class: "p-table" }, [
      el("tr", {}, [el("th", { text: "" }), ...shown.map(([x, i]) => el("th", { text: `${dayNames[i]} ${x.getDate()}` }))]),
      el("tr", {}, [el("td", { text: t("thMin") }), ...shown.map(([x]) => el("td", { text: String(d.minutes[dayKey(x)] || 0) }))]),
      el("tr", {}, [el("td", { text: t("goalMet") }), ...shown.map(([x]) => el("td", { text: (d.minutes[dayKey(x)] || 0) >= g ? t("yes") : "" }))])
    ]);
    doPrint([el("div", { class: "p-page p-report" }, [
      pHead("dan-stopwatch", t("reportTitle"), `${curClass().name}  |  ${range}`, "kim-stand"),
      el("div", { class: "p-stats" }, [
        el("div", {}, [el("b", { text: String(week) }), el("span", { text: t("stWeek") })]),
        el("div", {}, [el("b", { text: String(weekLog.length) }), el("span", { text: t("breaksWeek") })]),
        el("div", {}, [el("b", { text: String(g) }), el("span", { text: t("dailyGoalMin") })]),
        el("div", {}, [el("b", { text: String(s.streak) }), el("span", { text: t("stStreak") })])
      ]),
      tbl,
      el("h3", { text: t("topActs") }), el("p", { text: top.length ? top.join(", ") : t("noLog") }),
      el("h3", { text: t("badgesTitle") }), el("p", { text: d.badges.length ? d.badges.map((b) => t("badge_" + b)).join(", ") : "-" }),
      el("h3", { text: t("leadersWeek") }), el("p", { text: String(weekLog.filter((e) => e.leader).length) }),
      el("p", { class: "p-note", text: t("reportNote") }),
      el("div", { class: "p-sign" }, [el("span", { text: t("teacherSign") }), el("div", { class: "p-line" })]),
      printFooter()
    ])]);
  }

  // ================= audio =================
  const audio = (() => {
    let ac = null, beatIv = null, nextT = 0, step = 0;
    const BPM = 112;
    function init() {
      if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { ac = null; } }
      if (ac && ac.state === "suspended") ac.resume();
    }
    function tone(freq, tm, dur, type = "sine", vol = 0.2) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, tm);
      g.gain.setValueAtTime(vol, tm); g.gain.exponentialRampToValueAtTime(0.001, tm + dur);
      o.connect(g).connect(ac.destination); o.start(tm); o.stop(tm + dur + 0.02);
    }
    let noiseBuf = null;
    function noise(tm, dur, freq, type, vol) {
      if (!noiseBuf) {
        noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
        const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = noiseBuf; f.type = type; f.frequency.value = freq;
      g.gain.setValueAtTime(vol, tm); g.gain.exponentialRampToValueAtTime(0.001, tm + dur);
      s.connect(f).connect(g).connect(ac.destination); s.start(tm); s.stop(tm + dur + 0.02);
    }
    function kick(tm) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(150, tm); o.frequency.exponentialRampToValueAtTime(45, tm + 0.15);
      g.gain.setValueAtTime(0.9, tm); g.gain.exponentialRampToValueAtTime(0.001, tm + 0.3);
      o.connect(g).connect(ac.destination); o.start(tm); o.stop(tm + 0.32);
    }
    const bassLine = [110, 110, 130.8, 146.8, 110, 110, 164.8, 146.8];
    function schedule() {
      const spb = 60 / BPM / 2;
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
      tick() { if (ac) tone(1400, ac.currentTime, 0.03, "square", 0.05); },
      beep(f) { if (ac) tone(f, ac.currentTime, 0.18, "sine", 0.18); },
      chime() { if (!ac) return; const tm = ac.currentTime; [523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(f, tm + i * 0.12, 0.5, "sine", 0.22)); },
      startBeat() { init(); if (!ac || beatIv) return; nextT = ac.currentTime + 0.05; step = 0; beatIv = setInterval(schedule, 25); },
      stopBeat() { clearInterval(beatIv); beatIv = null; },
      get playing() { return !!beatIv; }
    };
  })();

  // ================= settings =================
  const settings = Object.assign({ contrast: false, big: false, motion: false }, store.get("bbr_settings", {}));
  function reduceMotion() { return settings.motion || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function applySettings() {
    document.body.classList.toggle("hc", settings.contrast);
    document.documentElement.classList.toggle("big", settings.big);
    document.body.classList.toggle("rm", settings.motion);
    $("#contrastToggle").checked = settings.contrast; $("#bigTextToggle").checked = settings.big; $("#motionToggle").checked = settings.motion;
  }
  function initSettings() {
    const btn = $("#settingsBtn"), menu = $("#settingsMenu");
    btn.addEventListener("click", (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute("aria-expanded", String(!menu.hidden)); });
    document.addEventListener("click", (e) => { if (!menu.hidden && !menu.contains(e.target)) { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
    const bind = (id, key) => $(id).addEventListener("change", (e) => { settings[key] = e.target.checked; store.set("bbr_settings", settings); applySettings(); });
    bind("#contrastToggle", "contrast"); bind("#bigTextToggle", "big"); bind("#motionToggle", "motion");
    $("#langSelect").addEventListener("change", (e) => { LANG = e.target.value; store.set("bbr_lang", LANG); refreshLanguage(); });
    applySettings();
  }
  function refreshLanguage() {
    applyLang(); renderQuick(); renderCatChips(); renderCatSelects(); renderLibChips();
    newWheel(); renderMinutes(); idleHost(); renderCrew();
    if ($("#view-library").classList.contains("active")) renderLibrary();
    if ($("#view-mine").classList.contains("active")) renderMine();
    if ($("#view-progress").classList.contains("active")) renderProgress();
  }

  // ================= views & global controls =================
  function showView(v) {
    $$(".tab").forEach((x) => x.classList.toggle("active", x.dataset.view === v));
    $$(".view").forEach((s) => s.classList.toggle("active", s.id === "view-" + v));
    if (v === "library") renderLibrary();
    if (v === "mine") renderMine();
    if (v === "progress") renderProgress();
  }
  function toggleFullscreen() {
    try { if (!document.fullscreenElement) document.documentElement.requestFullscreen(); else document.exitFullscreen(); } catch { /* not supported */ }
  }
  function renderCrew() {
    const crewRow = $("#crewRow"); crewRow.replaceChildren();
    CREW.forEach((m) => crewRow.append(el("div", { class: "crew-member" }, [
      el("img", { src: imgSrc(`${m.id}-stand`), alt: m.name, loading: "lazy" }), el("span", { text: m.name })])));
  }

  function init() {
    applyLang();
    initSettings(); initFilters(); initMine(); initProgress();
    renderCatSelects(); renderQuick(); renderLibChips(); renderClassSelects(); renderMinutes(); renderCrew(); idleHost(); updateLeaderHint();
    $("#printMonth").value = todayKey().slice(0, 7);

    $$(".tab").forEach((x) => x.addEventListener("click", () => showView(x.dataset.view)));
    $("#spinBtn").addEventListener("click", spin);
    $("#mClose").addEventListener("click", closeMission);
    $("#mission").addEventListener("click", (e) => { if (e.target.id === "mission") closeMission(); });
    $("#tStart").addEventListener("click", toggleTimer);
    $("#tDone").addEventListener("click", () => finish(false));
    $("#tAgain").addEventListener("click", () => { closeMission(); setTimeout(spin, 150); });
    $("#speakBtn").addEventListener("click", () => voice.say(missionSpeech(), true, true));
    $("#beatBtn").addEventListener("click", () => {
      if (audio.playing) { audio.stopBeat(); $("#beatBtn").textContent = t("playBeat"); }
      else { audio.startBeat(); $("#beatBtn").textContent = t("stopBeat"); }
    });
    $("#seatedShow").addEventListener("change", (e) => ($("#mSeated").hidden = !e.target.checked));
    $("#goalSelect").addEventListener("change", (e) => { store.set("bbr_goal", Number(e.target.value)); renderMinutes(); });
    $("#libSearch").addEventListener("input", renderLibrary);
    $("#fullscreenBtn").addEventListener("click", toggleFullscreen);
    $("#printCards").addEventListener("click", printCards);
    $("#printCal").addEventListener("click", printCalendar);
    $("#printForm").addEventListener("click", printForm);
    $("#printReport").addEventListener("click", printReport);

    document.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      if (["input", "textarea", "select"].includes(tag)) return;
      const open = !$("#mission").hidden;
      if (e.key === "Escape" && open) closeMission();
      else if (e.code === "Space") {
        if (tag === "button" && !open) return;
        e.preventDefault();
        if (open) toggleTimer();
        else if ($("#view-spin").classList.contains("active")) spin();
      } else if (e.key.toLowerCase() === "f" && !e.metaKey && !e.ctrlKey) toggleFullscreen();
    });

    newWheel();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawWheel);

    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  init();
})();
