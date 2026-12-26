function asset(src){
 const bytes=Uint8Array.from(atob(src.split(',')[1]),c=>c.charCodeAt(0))
 return URL.createObjectURL(new Blob([bytes],{type:'image/png'}))
}
const artwork='files/front/cover.png'
document.documentElement.style.setProperty('--cover','url('+artwork+')')
const cityUrl='files/front/map.png'
document.documentElement.style.setProperty('--city','url('+cityUrl+')')
const icons={Map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',Phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2',Life:'M12 21S2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1q0 6-10 13Z',Bag:'M4 8h16l1 13H3zM8 9V6a4 4 0 0 1 8 0v3',Home:'M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7',Go:'M4 12h16m-7-7 7 7-7 7',Menu:'M3 6h18M3 12h18M3 18h18',Close:'M5 5l14 14M19 5L5 19',Diner:'M3 5h14v9a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 6h2a3 3 0 0 1 0 6h-2M3 22h16',Wait:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',Talk:'M3 4h18v13H9l-6 4zM7 9h10M7 13h6'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')

var Sim = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // dev/crimson/engine-entry.mjs
  var engine_entry_exports = {};
  __export(engine_entry_exports, {
    FORM_KINDS: () => FORM_KINDS,
    GAMES: () => GAMES,
    KIND_IDS: () => KIND_IDS,
    LADDER: () => LADDER,
    LIMIT_KINDS: () => LIMIT_KINDS,
    LINES: () => LINES,
    MOVE_LABELS: () => MOVE_LABELS,
    PACES: () => PACES,
    STAKES: () => STAKES2,
    TONES: () => TONES,
    UPGRADES: () => UPGRADES,
    addHeat: () => addHeat,
    addTime: () => addTime,
    askForWork: () => askForWork,
    backProposal: () => backProposal,
    baseOf: () => baseOf,
    boardOf: () => boardOf,
    boxIn: () => boxIn,
    boxOut: () => boxOut,
    bump: () => bump2,
    chanceToHit: () => chanceToHit,
    compact: () => compact,
    coolHeat: () => coolHeat,
    driftOf: () => driftOf,
    driftWords: () => driftWords,
    ease: () => ease,
    endShift: () => endShift,
    ensureRent: () => ensureRent,
    exposeTo: () => exposeTo,
    fadeHeat: () => fadeHeat,
    feelTowards: () => feelTowards,
    fighter: () => fighter,
    formStrength: () => formStrength,
    formsOf: () => formsOf,
    heatOf: () => heatOf,
    hoursLeft: () => hoursLeft,
    jobsOf: () => jobsOf,
    ledgerAdd: () => ledgerAdd,
    ledgerOf: () => ledgerOf,
    levelFrom: () => levelFrom,
    limitsFor: () => limitsFor,
    look: () => look,
    lostTonight: () => lostTonight,
    mendUpgrade: () => mendUpgrade,
    metHere: () => metHere,
    moneyFactor: () => moneyFactor,
    movesFor: () => movesFor,
    newMemory: () => newMemory,
    offersFor: () => offersFor,
    paceOf: () => paceOf,
    payRent: () => payRent,
    playRound: () => playRound,
    quit: () => quit,
    remember: () => remember,
    rentDue: () => rentDue,
    round: () => round2,
    setLimit: () => setLimit,
    setPace: () => setPace,
    setTone: () => setTone,
    shiftOn: () => shiftOn,
    stake: () => stake,
    startShift: () => startShift,
    startUpgrade: () => startUpgrade,
    strainNow: () => strainNow,
    strainPenalty: () => strainPenalty,
    takeOffer: () => takeOffer,
    tickBase: () => tickBase,
    tilt: () => tilt,
    tiltWords: () => tiltWords,
    titleOf: () => titleOf,
    toneOf: () => toneOf,
    turnDays: () => turnDays,
    turnWeek: () => turnWeek,
    useTalisman: () => useTalisman,
    venturesOf: () => venturesOf,
    withDoing: () => withDoing,
    workHour: () => workHour,
    working: () => working
  });

  // world/ledger.mjs
  var LEDGER_KEY = "obscuraLedger";
  var MONEY_KINDS = ["work", "sales", "gifts", "rent", "food", "clothes", "home", "arms", "fights", "crime", "projects", "family", "health", "other"];
  var TIME_KINDS = ["sleep", "work", "study", "training", "people", "sex", "fighting", "getting about", "other"];
  var KEEP_DAYS = 42;
  var RECENT = 12;
  var PASSAGE_TIME = {
    ObscuraShift: "work",
    ObscuraFight: "fighting",
    EncounterRound: "sex",
    Aftercare: "sex",
    ObscuraDate: "people",
    InPersonDialogue: "people",
    ObscuraTalk: "people",
    ObscuraEvening: "people",
    ObscuraClass: "study"
  };
  var day = (V) => Number(V && V.gameday) || 0;
  var stateOf = (V) => {
    const l = V[LEDGER_KEY];
    if (l && l.v === 1) return l;
    return V[LEDGER_KEY] = { v: 1, last: null, doing: null, where: null, days: {}, all: { in: {}, out: {}, time: {} }, recent: [] };
  };
  var dayOf = (l, d) => l.days[d] || (l.days[d] = { in: {}, out: {}, time: {} });
  var bump = (o, k, n) => {
    o[k] = (o[k] || 0) + n;
  };
  var fold = (l, today8) => {
    for (const d of Object.keys(l.days)) if (Number(d) <= today8 - KEEP_DAYS) delete l.days[d];
  };
  function record(V, amount, kind, what) {
    const l = stateOf(V);
    const k = MONEY_KINDS.includes(kind) ? kind : "other";
    const n = Math.round(Number(amount) || 0);
    if (!n) return false;
    const side = n > 0 ? "in" : "out";
    bump(dayOf(l, day(V))[side], k, Math.abs(n));
    bump(l.all[side], k, Math.abs(n));
    l.recent.unshift({ day: day(V), amount: n, kind: k, what: String(what || "") });
    l.recent.length = Math.min(l.recent.length, RECENT);
    fold(l, day(V));
    return true;
  }
  function ledgerAdd(V, { amount = 0, kind = "other", what = "" } = {}) {
    if (!V) return false;
    const l = stateOf(V);
    if (l.last != null) l.last += Math.round(Number(amount) || 0);
    return record(V, amount, kind, what);
  }
  function addTime(V, minutes, passage = "") {
    if (!V) return;
    const m = Math.round(Number(minutes) || 0);
    if (m <= 0) return;
    const l = stateOf(V);
    const k = TIME_KINDS.includes(l.doing) ? l.doing : PASSAGE_TIME[passage] || "other";
    bump(dayOf(l, day(V)).time, k, m);
    bump(l.all.time, k, m);
    fold(l, day(V));
  }
  function withDoing(V, kind, fn) {
    const l = stateOf(V);
    const was = l.doing;
    l.doing = kind;
    try {
      return fn();
    } finally {
      l.doing = was ?? null;
    }
  }
  function ledgerOf(V, { period = "all" } = {}) {
    const l = stateOf(V);
    const today8 = day(V);
    const pick = period === "all" ? [l.all] : Object.entries(l.days).filter(([d]) => period === "today" ? Number(d) === today8 : Number(d) > today8 - 7).map(([, v]) => v);
    const sum = (side) => {
      const out = {};
      for (const p of pick) for (const [k, n] of Object.entries(p[side] || {})) out[k] = (out[k] || 0) + n;
      return out;
    };
    const income = sum("in");
    const spent = sum("out");
    const total = (o) => Object.values(o).reduce((t, n) => t + n, 0);
    return { in: income, out: spent, time: sum("time"), net: total(income) - total(spent), recent: l.recent.slice(), start: l.start ?? null, last: l.last };
  }

  // world/work.mjs
  var WORK_KEY = "obscuraWork";
  var SHIFT_KEY = "obscuraShift";
  var MAX_JOBS = 2;
  var LINES = {
    serving: { kinds: ["food"], skill: "Charisma", tips: [2, 6], start: 17, end: 23, tire: 0 },
    shopwork: { kinds: ["shop"], skill: "Charisma", tips: null, start: 9, end: 15, tire: 0 },
    service: { kinds: ["lodging", "bath", "healer"], skill: "Physical", tips: [0, 2], start: 7, end: 12, tire: 40 },
    performing: { kinds: ["entertainment"], skill: "Dancing", tips: [3, 9], start: 20, end: 25, tire: 60 }
  };
  var LADDER = [
    { standard: 7, tipped: 2, days: 0, perf: 0 },
    { standard: 9, tipped: 3, days: 7, perf: 100 },
    { standard: 11, tipped: 4, days: 14, perf: 250 },
    { standard: 15, tipped: 7, days: 14, perf: 500 },
    { standard: 18, tipped: 9, days: 14, perf: 750 }
  ];
  var PLAIN_TITLES = ["new hand", "hand", "senior hand", "head", "keeper"];
  var LINE_OF = {};
  for (const [id, line] of Object.entries(LINES)) for (const kind of line.kinds) LINE_OF[kind] = id;
  var OWN_HIRING = ["RiverRat", "QuickieBurger"];
  var lineFor = (place) => place && !place.ownHiring && !OWN_HIRING.includes(place.key) && LINE_OF[place.kind] || null;
  var stateOf2 = (V) => {
    const s = V[WORK_KEY] || (V[WORK_KEY] = {});
    s.jobs = s.jobs || {};
    s.refused = s.refused || {};
    return s;
  };
  var jobsOf = (V) => V && V[WORK_KEY] && V[WORK_KEY].jobs || {};
  function titleOf(job, ranks) {
    const rank = job && job.rank || 0;
    return Array.isArray(ranks) && ranks.length === LADDER.length && ranks[rank] || PLAIN_TITLES[rank] || PLAIN_TITLES[0];
  }
  var pcOf = (setup, V) => (setup && typeof setup.pc === "function" ? setup.pc() : V && V.pc) || null;
  var levelOf = (pc, skill) => pc && typeof pc.skill_level === "function" ? Number(pc.skill_level(skill)) || 0 : 0;
  function askForWork(setup, V, place) {
    const line = lineFor(place);
    if (!line) return { hired: false, line: "Nobody here is hiring." };
    const state = stateOf2(V);
    if (state.jobs[place.key]) return { hired: false, line: "You already work here." };
    if (Object.keys(state.jobs).length >= MAX_JOBS) {
      return { hired: false, line: "You already hold two jobs, and have no hours left for a third." };
    }
    if (state.refused[place.key] === V.gameday) return { hired: false, line: "They turned you away today. Try again tomorrow." };
    const pc = pcOf(setup, V);
    const passed = pc && typeof pc.skillcheck === "function" ? pc.skillcheck(LINES[line].skill, 1) : true;
    if (!passed) {
      state.refused[place.key] = V.gameday;
      return { hired: false, line: "They have nothing for you today. Try again tomorrow." };
    }
    delete state.refused[place.key];
    state.jobs[place.key] = { line, rank: 0, perf: 0, days: 0, since: V.gameday, lastDay: null, shifts: 0, hours: 0, pay: 0, tips: 0 };
    return { hired: true, line: `You are taken on at ${place.name}.` };
  }
  var shiftHour = (V, line) => {
    const h = Number(V && V.hour) || 0;
    return h < line.start && line.end > 24 ? h + 24 : h;
  };
  function shiftOn(V, lineId) {
    const line = LINES[lineId];
    if (!line) return false;
    const h = shiftHour(V, line);
    return h >= line.start && h <= line.end - 1;
  }
  function hoursLeft(V, lineId) {
    const line = LINES[lineId];
    if (!line) return 0;
    const h = shiftHour(V, line);
    return h >= line.start && h < line.end ? line.end - h : 0;
  }
  function startShift(V, place) {
    const job = jobsOf(V)[place && place.key];
    if (!job) return null;
    V[SHIFT_KEY] = { place: place.key, line: job.line, hours: 0, tips: 0, perf: 0, moment: null, recent: [] };
    return V[SHIFT_KEY];
  }
  function workHour(setup, V, rng = Math.random) {
    const s = V[SHIFT_KEY];
    const line = s && LINES[s.line];
    if (!line) return null;
    const job = jobsOf(V)[s.place];
    const pc = pcOf(setup, V);
    const level2 = levelOf(pc, line.skill);
    setup.ob_time.advance_time(60);
    if (line.tire && setup.ob_needs && typeof setup.ob_needs.tire === "function") setup.ob_needs.tire(line.tire);
    s.hours += 1;
    s.perf += 4 + level2;
    if (line.tips) {
      const [lo, hi] = line.tips;
      s.tips += Math.round((lo + rng() * (hi - lo)) * (1 + 0.1 * level2));
    }
    if (pc && typeof pc.raise_skill === "function") pc.raise_skill(line.skill, Math.min(10, (job && job.rank || 0) * 2));
    return s;
  }
  function endShift(setup, V, { ranks } = {}) {
    const s = V[SHIFT_KEY];
    if (!s) return null;
    delete V[SHIFT_KEY];
    const job = jobsOf(V)[s.place];
    const hours = s.hours || 0;
    if (!job || !hours && !(s.tips > 0)) return { hours: 0, pay: 0, wages: 0, tips: 0, promoted: null, title: job ? titleOf(job, ranks) : "" };
    const rung = LADDER[job.rank] || LADDER[0];
    const adjust = (x) => setup && typeof setup.ob_adjust_income === "function" ? setup.ob_adjust_income(x, "regular job") : x;
    const tips = s.tips || 0;
    const pay = Math.round(Math.max(hours * adjust(rung.standard), hours * adjust(rung.tipped) + tips));
    V.pcmoney = (Number(V.pcmoney) || 0) + pay;
    ledgerAdd(V, { amount: pay, kind: "work", what: "a shift" });
    job.pay = (job.pay || 0) + pay;
    job.tips = (job.tips || 0) + tips;
    job.perf = (job.perf || 0) + (s.perf || 0);
    if (!hours) return { hours: 0, pay, wages: pay - tips, tips, promoted: null, title: titleOf(job, ranks) };
    job.shifts = (job.shifts || 0) + 1;
    job.hours = (job.hours || 0) + hours;
    if (job.lastDay !== V.gameday) {
      job.days = (job.days || 0) + 1;
      job.lastDay = V.gameday;
    }
    let promoted = null;
    const next = LADDER[job.rank + 1];
    if (next && job.days >= next.days && job.perf >= next.perf) {
      job.rank += 1;
      job.days = 0;
      promoted = titleOf(job, ranks);
    }
    return { hours, pay, wages: pay - tips, tips, promoted, title: titleOf(job, ranks) };
  }
  function quit(V, key) {
    const jobs = jobsOf(V);
    if (!jobs[key]) return false;
    delete jobs[key];
    return true;
  }

  // world/strain.mjs
  var STRAIN_KEY = "obscuraStrain";
  var STRAINED = 60;
  var BREAKING = 100;
  var AFTER_BREAKING = 60;
  var HALF_LIFE = 12 * 60;
  var clamp = (n) => Math.max(0, Math.min(100, Math.round(Number(n) || 0)));
  var minuteOf = (V) => (Number(V && V.gameday) || 0) * 1440 + (Number(V && V.hour) || 0) * 60 + (Number(V && V.minute) || 0);
  var need = (V, n) => {
    const v = Number(V && V.pcneeds && V.pcneeds[n]);
    return Number.isFinite(v) ? v : 500;
  };
  var safe = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  function strainOf(V) {
    const s = V && V[STRAIN_KEY];
    if (s && s.bumps && s.dayMax) return s;
    return V[STRAIN_KEY] = { bumps: { stress: 0, fatigue: 0, at: minuteOf(V) }, day: Number(V && V.gameday) || 0, dayMax: { stress: 0, fatigue: 0 }, strain: 0, broke: null, tonicDay: null };
  }
  var faded = (V, what) => {
    const s = strainOf(V);
    const dt = Math.max(0, minuteOf(V) - (Number(s.bumps.at) || 0));
    return (Number(s.bumps[what]) || 0) * 0.5 ** (dt / HALF_LIFE);
  };
  function bump2(V, what, n) {
    const s = strainOf(V);
    s.bumps = { stress: faded(V, "stress"), fatigue: faded(V, "fatigue"), at: minuteOf(V) };
    s.bumps[what] = (Number(s.bumps[what]) || 0) + (Number(n) || 0);
    return s;
  }
  var weight = (V) => strainOf(V).strain >= STRAINED ? 1.25 : 1;
  var stressOf = (V) => clamp(clamp((0.06 * (1e3 - need(V, "Composure")) + 0.04 * (1e3 - need(V, "Relaxation"))) * weight(V)) + faded(V, "stress"));
  function fatigueOf(V) {
    const t = safe(() => ledgerOf(V, { period: "today" }).time, {}) || {};
    const hours = ((Number(t.work) || 0) + (Number(t.fighting) || 0)) / 60;
    return clamp(clamp((0.08 * (1e3 - need(V, "Rest")) + 3 * hours) * weight(V)) + faded(V, "fatigue"));
  }
  function look(V) {
    const s = strainOf(V);
    s.dayMax = { stress: Math.max(Number(s.dayMax.stress) || 0, stressOf(V)), fatigue: Math.max(Number(s.dayMax.fatigue) || 0, fatigueOf(V)) };
    return s;
  }
  var worked = (V, d) => {
    const t = safe(() => V[LEDGER_KEY].days[d].time, {}) || {};
    return (Number(t.work) || 0) + (Number(t.fighting) || 0) > 0;
  };
  function turnDays(V) {
    const s = strainOf(V);
    const today8 = Number(V && V.gameday) || 0;
    const broke = [];
    while ((Number(s.day) || 0) < today8) {
      const d = Number(s.day) || 0;
      const load = ((Number(s.dayMax.stress) || 0) + (Number(s.dayMax.fatigue) || 0)) / 10 - 6;
      let next = s.strain + (s.strain >= STRAINED && load > 0 ? load * 2 : load);
      if (!worked(V, d)) next -= 12;
      s.strain = clamp(next);
      if (s.strain >= BREAKING) {
        s.strain = AFTER_BREAKING;
        s.broke = { day: d + 1, told: false };
        broke.push(d + 1);
      }
      s.dayMax = { stress: 0, fatigue: 0 };
      s.day = d + 1;
    }
    return broke;
  }
  function strainNow(V) {
    return { stress: stressOf(V), fatigue: fatigueOf(V), strain: clamp(strainOf(V).strain) };
  }
  var strainPenalty = (V) => {
    const n = strainOf(V).strain;
    return n >= 90 ? 0.15 : n >= 75 ? 0.1 : n >= STRAINED ? 0.05 : 0;
  };
  function ease(V, n) {
    const s = strainOf(V);
    s.strain = clamp(s.strain - (Number(n) || 0));
    return s;
  }

  // world/drift.mjs
  var DRIFT_KEY = "obscuraDrift";
  var MEASURES = ["order", "money", "openness"];
  var clamp2 = (n) => Math.max(-100, Math.min(100, Math.round(Number(n) || 0)));
  function driftOf(V) {
    const d = V && V[DRIFT_KEY];
    if (d && typeof d === "object" && MEASURES.every((m) => m in d)) return d;
    if (!V) return { order: 0, money: 0, openness: 0 };
    return V[DRIFT_KEY] = { order: 0, money: 0, openness: 0, week: Math.floor((Number(V.gameday) || 0) / 7), decided: [], stakes: [], backed: {} };
  }
  var measureOf = (V, m) => V && V[DRIFT_KEY] ? Number(V[DRIFT_KEY][m]) || 0 : 0;
  function tilt(V, measure, n) {
    if (!MEASURES.includes(measure)) return null;
    const d = driftOf(V);
    d[measure] = clamp2((Number(d[measure]) || 0) + (Number(n) || 0));
    return d[measure];
  }
  var moneyFactor = (V) => 1 + measureOf(V, "money") / 500;
  var orderFade = (V) => 0.8 + measureOf(V, "order") / 1e3;
  function driftWords(V) {
    const say = (n, up, down, still) => n >= 40 ? up[1] : n >= 15 ? up[0] : n <= -40 ? down[1] : n <= -15 ? down[0] : still;
    return {
      order: say(measureOf(V, "order"), ["tightening", "held hard"], ["loosening", "lawless"], "as it was"),
      money: say(measureOf(V, "money"), ["dearer", "dear, and paying well"], ["cheaper", "cheap, and paying badly"], "as it was"),
      openness: say(measureOf(V, "openness"), ["easier", "anything goes"], ["stiffer", "buttoned up"], "as it was")
    };
  }

  // world/heat.mjs
  var HEAT_KEY = "obscuraHeat";
  var HEAT_KINDS = ["theft", "breaking", "violence"];
  var HEAT_TIERS = [
    { id: "none", from: -Infinity, label: "not looking for you" },
    { id: "noticed", from: 20, label: "noticed" },
    { id: "sought", from: 50, label: "looked for" },
    { id: "wanted", from: 100, label: "wanted" }
  ];
  var MASKED_SHARE = 0.25;
  var FORGET = 0.5;
  var day2 = (V) => Number(V && V.gameday) || 0;
  var round = (n) => Math.round(n * 100) / 100;
  var tierOfHeat = (n) => HEAT_TIERS.reduce((t, x) => (Number(n) || 0) >= x.from ? x : t, HEAT_TIERS[0]);
  var stateOf3 = (V) => {
    const h = V[HEAT_KEY];
    if (h && h.kinds && h.areas) return h;
    return V[HEAT_KEY] = { kinds: { theft: 0, breaking: 0, violence: 0 }, areas: {}, day: day2(V) };
  };
  function heatOf(V) {
    const h = V && V[HEAT_KEY];
    const f = h ? orderFade(V) ** Math.max(0, day2(V) - (Number(h.day) || 0)) : 1;
    const kinds = {};
    for (const k of HEAT_KINDS) {
      const n = round((h && h.kinds && Number(h.kinds[k]) || 0) * f);
      kinds[k] = n < FORGET ? 0 : n;
    }
    const areas = {};
    for (const [a, v] of Object.entries(h && h.areas || {})) {
      const n = round((Number(v) || 0) * f);
      if (n >= FORGET) areas[a] = n;
    }
    const total = round(HEAT_KINDS.reduce((s, k) => s + kinds[k], 0));
    return { total, kinds, areas, tier: tierOfHeat(total) };
  }
  function fadeHeat(V) {
    if (!V) return null;
    const now = heatOf(V);
    const h = stateOf3(V);
    h.kinds = { ...now.kinds };
    h.areas = { ...now.areas };
    h.day = day2(V);
    return h;
  }
  function addHeat(V, kind, amount, { area = null, masked = false } = {}) {
    if (!V || !HEAT_KINDS.includes(kind) || !(Number(amount) > 0)) return heatOf(V);
    const h = fadeHeat(V);
    const n = Number(amount) * (masked ? MASKED_SHARE : 1);
    h.kinds[kind] = round((h.kinds[kind] || 0) + n);
    if (area) h.areas[area] = round((h.areas[area] || 0) + n);
    return heatOf(V);
  }
  function coolHeat(V, share) {
    if (!V) return heatOf(V);
    const keep = 1 - Math.min(1, Math.max(0, Number(share) || 0));
    const h = fadeHeat(V);
    for (const k of HEAT_KINDS) h.kinds[k] = round((h.kinds[k] || 0) * keep);
    for (const a of Object.keys(h.areas)) {
      h.areas[a] = round(h.areas[a] * keep);
      if (h.areas[a] < FORGET) delete h.areas[a];
    }
    return heatOf(V);
  }

  // world/base.mjs
  var BASE_KEY = "obscuraBase";
  var RAID_KEY = "obscuraRaid";
  var UPGRADES = [
    { id: "strongbox", name: "a strongbox", the: "the strongbox", says: "keeps money safe at home", price: 120, days: 1 },
    { id: "locks", name: "locks and bars", the: "the locks", says: "raids come less often and take less", price: 200, days: 2 },
    { id: "dog", name: "a dog", the: "the dog", says: "hears trouble coming", price: 150, days: 1 },
    { id: "garden", name: "a garden plot", the: "the garden plot", says: "fruit for the stores every other day", price: 90, days: 3, weathers: true },
    { id: "lodger", name: "a spare bed to let", the: "the spare bed", says: "a lodger's rent each day", price: 400, days: 4, pays: 15 },
    { id: "workbench", name: "a workbench", the: "the workbench", says: "something made to sell each day", price: 250, days: 2, pays: 10, weathers: true },
    { id: "tub", name: "a tub", the: "the tub", says: "a wash at home", price: 160, days: 2 },
    // v64: hens, fed each day for eggs (world/wilds.mjs)
    { id: "coop", name: "a hen coop", the: "the coop", says: "eggs each day the hens are fed", price: 120, days: 2 }
  ];
  var BY_ID = new Map(UPGRADES.map((u) => [u.id, u]));
  var upgradeById = (id) => BY_ID.get(id) || null;
  var MEND_SHARE = 1 / 3;
  var FRUIT = "fruit";
  var KEEP_RAIDS = 8;
  var today = (V) => Number(V && V.gameday) || 0;
  var money = (V) => Number(V && V.pcmoney) || 0;
  function baseOf(V) {
    const b = V && V[BASE_KEY];
    if (b && b.built && b.building) return b;
    return V[BASE_KEY] = { built: {}, building: {}, box: 0, raids: [], day: today(V), told: [] };
  }
  var built = (V, id) => {
    const b = V && V[BASE_KEY];
    return !!(b && b.built && b.built[id]);
  };
  var working = (V, id) => built(V, id) && !V[BASE_KEY].built[id].broken;
  function startUpgrade(V, id) {
    const u = upgradeById(id);
    if (!u) return { ok: false, line: "That cannot be built here." };
    const b = baseOf(V);
    if (b.built[id]) return { ok: false, line: `You already have ${u.name}.` };
    if (b.building[id] != null) return { ok: false, line: `${cap(u.name)} is already being built.` };
    if (money(V) < u.price) return { ok: false, line: `You cannot afford ${u.name} ($${u.price}).` };
    V.pcmoney = money(V) - u.price;
    ledgerAdd(V, { amount: -u.price, kind: "home", what: u.name });
    b.building[id] = today(V) + u.days;
    return { ok: true, line: `You pay $${u.price} for ${u.name}. It will be done in ${u.days === 1 ? "a day" : `${u.days} days`}.` };
  }
  var cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  function mendUpgrade(V, id) {
    const u = upgradeById(id);
    const b = baseOf(V);
    if (!u || !b.built[id] || !b.built[id].broken) return { ok: false, line: "Nothing there needs mending." };
    const cost = Math.ceil(u.price * MEND_SHARE);
    if (money(V) < cost) return { ok: false, line: `Mending ${u.name} would cost $${cost}.` };
    V.pcmoney = money(V) - cost;
    ledgerAdd(V, { amount: -cost, kind: "home", what: `${u.name}, mended` });
    b.built[id].broken = false;
    if (id === "coop") b.coopFed = today(V);
    return { ok: true, line: `You pay $${cost}, and ${u.name} is as good as new.` };
  }
  function boxIn(V, n, { atHome: atHome2 = true } = {}) {
    const b = baseOf(V);
    const amt = Math.floor(Number(n) || 0);
    if (!atHome2 || !working(V, "strongbox") || amt <= 0 || amt > money(V)) return false;
    V.pcmoney = money(V) - amt;
    b.box = (Number(b.box) || 0) + amt;
    return true;
  }
  function boxOut(V, n, { atHome: atHome2 = true } = {}) {
    const b = baseOf(V);
    const amt = Math.floor(Number(n) || 0);
    if (!atHome2 || !built(V, "strongbox") || amt <= 0 || amt > (Number(b.box) || 0)) return false;
    b.box -= amt;
    V.pcmoney = money(V) + amt;
    return true;
  }
  function raidChance({ danger: danger2 = 0, heatTier = 0, locks = false, dog = false } = {}) {
    const c = 0.01 + 0.025 * Math.max(0, Number(danger2) || 0) + 0.03 * Math.max(0, Number(heatTier) || 0);
    return Math.max(0, c * (locks ? 0.5 : 1) * (dog ? 0.7 : 1));
  }
  function raidedAway(V, rng = Math.random) {
    const b = baseOf(V);
    const locks = working(V, "locks");
    const lost = { food: 0, garment: null, broke: null };
    const stash = V.dormfoodstash && typeof V.dormfoodstash === "object" ? V.dormfoodstash : {};
    for (const item of Object.keys(stash)) {
      const n = Number(stash[item]) || 0;
      const take = Math.floor(n * (locks ? 0.25 : 0.5));
      if (take > 0) {
        stash[item] = n - take;
        lost.food += take;
        if (stash[item] <= 0) delete stash[item];
      }
    }
    const closet = Array.isArray(V.clothingStorage_dormcloset) ? V.clothingStorage_dormcloset : [];
    if (!locks && closet.length) {
      const i = Math.min(closet.length - 1, Math.floor(rng() * closet.length));
      lost.garment = String(closet[i] && (closet[i].name || closet[i].item) || "a garment");
      closet.splice(i, 1);
    }
    const breakable = Object.keys(b.built).filter((id) => id !== "strongbox" && id !== "dog" && !b.built[id].broken);
    if (breakable.length && rng() < 0.5) {
      const id = breakable[Math.min(breakable.length - 1, Math.floor(rng() * breakable.length))];
      b.built[id].broken = true;
      lost.broke = id;
    }
    return lost;
  }
  function tickBase(V, ctx = {}) {
    const b = baseOf(V);
    const rng = ctx.rng || Math.random;
    const now = today(V);
    const events = [];
    for (let d = (Number(b.day) || now) + 1; d <= now; d += 1) {
      for (const [id, doneDay] of Object.entries(b.building)) {
        if (doneDay <= d) {
          b.built[id] = { day: d, broken: false };
          delete b.building[id];
          events.push({ what: "built", id });
        }
      }
      for (const u of UPGRADES) {
        if (!u.pays || !working(V, u.id)) continue;
        const amt = u.id === "workbench" ? u.pays + 3 * Math.max(0, Number(ctx.artistic) || 0) : u.pays;
        if (working(V, "strongbox")) b.box = (Number(b.box) || 0) + amt;
        else V.pcmoney = money(V) + amt;
        ledgerAdd(V, { amount: amt, kind: "home", what: u.id === "lodger" ? "a lodger's rent" : "something from the workbench, sold" });
        events.push({ what: "paid", id: u.id, amount: amt });
      }
      if (working(V, "coop")) {
        const fed = Number.isFinite(Number(b.coopFed)) ? Number(b.coopFed) : Number(b.built.coop.day) || d;
        if (fed >= d - 1) {
          const fridge = V.dormfridge && typeof V.dormfridge === "object" ? V.dormfridge : V.dormfridge = {};
          fridge.eggs = (Number(fridge.eggs) || 0) + 1;
          events.push({ what: "eggs", id: "coop" });
        } else if (d - fed >= 3) {
          b.built.coop.broken = true;
          events.push({ what: "hens", id: "coop" });
        }
      }
      if (working(V, "garden") && d % 2 === 0) {
        const stash = V.dormfoodstash && typeof V.dormfoodstash === "object" ? V.dormfoodstash : V.dormfoodstash = {};
        stash[FRUIT] = (Number(stash[FRUIT]) || 0) + 2;
        events.push({ what: "fruit", id: "garden" });
      }
      if (ctx.raining) {
        for (const u of UPGRADES) {
          if (u.weathers && working(V, u.id) && rng() < 0.15) {
            b.built[u.id].broken = true;
            events.push({ what: "weathered", id: u.id });
          }
        }
      }
      if (ctx.fights && !V[RAID_KEY] && rng() < raidChance({ danger: ctx.danger, heatTier: ctx.heatTier, locks: working(V, "locks"), dog: working(V, "dog") })) {
        if (ctx.home) {
          V[RAID_KEY] = { day: d, dog: working(V, "dog") };
          events.push({ what: "raid", home: true });
        } else {
          const lost = working(V, "dog") && rng() < 0.4 ? null : raidedAway(V, rng);
          b.raids = [...b.raids || [], { day: d, home: false, lost }].slice(-KEEP_RAIDS);
          events.push({ what: "raid", home: false, lost });
        }
      }
    }
    b.day = now;
    for (const e of events) {
      b.seq = (Number(b.seq) || 0) + 1;
      e.seq = b.seq;
    }
    b.told = [...b.told || [], ...events].slice(-12);
    return events;
  }

  // world/memory.mjs
  var MEMORY_KEEP_RECENT = 40;
  var MEMORY_WEIGHT_KEEP = 5;
  function newMemory(name) {
    return { name, events: [], feeling: {} };
  }
  function remember(memory, event) {
    return { ...memory, events: [...memory.events, event] };
  }
  function feelTowards(memory, other, delta) {
    const current = memory.feeling[other] ?? 0;
    return { ...memory, feeling: { ...memory.feeling, [other]: current + delta } };
  }
  function compact(memory, opts = {}) {
    const keep = opts.keepRecent ?? MEMORY_KEEP_RECENT;
    const heavy = opts.weightKeep ?? MEMORY_WEIGHT_KEEP;
    const events = memory.events;
    if (events.length <= keep) return memory;
    const reserve = Math.max(1, Math.floor(keep / 4));
    const older = events.slice(0, -keep);
    const formative = older.filter((e) => (e.weight ?? 0) >= heavy).sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0) || (b.day ?? 0) - (a.day ?? 0)).slice(0, reserve);
    const recent = events.slice(-(keep - formative.length));
    const merged = [...formative, ...recent].sort((a, b) => (a.day ?? 0) - (b.day ?? 0));
    return { ...memory, events: merged, compactedAt: events.length };
  }

  // world/places.mjs
  var STATE_KEY = "obscuraPlaceNames";

  // world/geography.mjs
  var GEO_KEY = "obscuraGeo";
  var EXCLUDED_BLOCKS = /* @__PURE__ */ new Set(["GreekUnderwearRaid"]);
  var KINDS = {
    home: ["YourDorm"],
    lodging: [
      "MainHall",
      "ResidentsLounge",
      "HelleborineHall",
      "RiversideMotel",
      "RiversideMotelRoom",
      "BFFDorm",
      "HouseAXAMainRoom",
      "HouseDDRMainRoom",
      "HouseSOTMainRoom",
      "HouseZKXMainRoom"
    ],
    privy: [
      "ResidenceRestroom",
      "RiversidePlazaRestroom",
      "RiversidePlazaRestroomWomens",
      "RiversidePlazaRestroomMens",
      "HouseAXABathroom",
      "HouseDDRBathroom",
      "HouseSOTBathroom"
    ],
    bath: [
      "ResidenceShowers",
      "BlodgettGymUnisexLocker",
      "BlodgettGymWomensLocker",
      "BlodgettGymMensLocker",
      "ChamberlainHallChangingRoom",
      "ResidenceLaundry"
    ],
    food: [
      "RiverRat",
      "ChamberlainHallInterior",
      "QuickieBurger",
      "BangCoffee",
      "HouseAXAKitchen",
      "HouseDDRKitchen",
      "HouseSOTKitchen",
      "HouseZKXKitchen"
    ],
    shop: [
      "SummitMarketInterior",
      "RiversideCommunityThrift",
      "MrGables",
      "SportsDrip",
      "JTUlt",
      "HowlingJigoku",
      "DrCuttlefish",
      "Bootlicker",
      "NobblyBarns",
      "BoldCuts",
      "FamilyJewels",
      "TattooShop",
      "CostumeShop",
      "StickySteve"
    ],
    learning: [
      "ThoreauBuilding",
      "HallowellBuilding",
      "EmersonBuilding",
      "SmithLibrary",
      "LibraryMezzanine",
      "LibraryBasement",
      "ComputerLab",
      "MediaProductionLab",
      "PhotoStudio",
      "Greenhouse",
      "Observatory"
    ],
    training: ["BlodgettGymInterior", "GymPool"],
    healer: ["CampusClinic", "RecoveryRoom"],
    entertainment: ["Arcade", "Cinema", "Licketysplits"],
    gathering: ["CommunityCenter", "MunicipalCenter", "MailCenter", "QuadTabletop"],
    outdoors: [
      "HannaRdN",
      "HannaRdS",
      "ThoreauRd",
      "UniMall",
      "EmersonRd",
      "HallowellRd",
      "Library",
      "ChamberlainHall",
      "SummitMarket",
      "BlodgettGym",
      "StudentParking",
      "LongfellowRd",
      "PrescottRd",
      "BancroftLn",
      "HelleborineTrilliumQuad",
      "RiversidePlaza",
      "NutmegSt",
      "YohimbeSt",
      "FadogiaSt",
      "GinsengSt",
      "SaffronSt",
      "DatePalmSt",
      "PembletonWay",
      "RiverPeninsula",
      "Bus"
    ]
  };
  var KIND_MAX = Object.fromEntries(Object.keys(KINDS).map((k) => [k, k === "home" ? 1 : KINDS[k].length]));
  var KIND_OF = {};
  for (const [kind, keys] of Object.entries(KINDS)) for (const k of keys) KIND_OF[k] = kind;
  var kindOf = (key, outdoor = false) => KIND_OF[key] || (outdoor ? "outdoors" : "lodging");
  function placesIn(setup) {
    const out = /* @__PURE__ */ new Map();
    const maps = setup && setup.ob_maps;
    if (!maps || typeof maps !== "object") return out;
    for (const [mapName, map] of Object.entries(maps)) {
      const nodes = map && map.nodes;
      if (!nodes || typeof nodes !== "object") continue;
      for (const [key, node] of Object.entries(nodes)) {
        if (!node || typeof node !== "object") continue;
        if (!out.has(key)) out.set(key, { ...node, key, map: mapName });
      }
    }
    return out;
  }
  function startingPlace(setup) {
    const maps = setup && setup.ob_maps || {};
    let best = null;
    for (const [mapName, map] of Object.entries(maps)) {
      const nodes = map && map.nodes || {};
      const keys = Object.keys(nodes).filter((k) => nodes[k] && typeof nodes[k] === "object");
      if (!keys.length) continue;
      if (!best || keys.length > best.count) best = { key: keys[0], map: mapName, count: keys.length };
    }
    return best ? best.key : null;
  }
  var DOORS = {
    ResidenceHall: "HannaRdN",
    SummitMarket: "SummitMarket",
    CampusClinic: "LongfellowRd",
    GreekHouseAXA: "PrescottRd",
    GreekHouseDDR: "PrescottRd",
    GreekHouseSOT: "PrescottRd",
    GreekHouseZKX: "PrescottRd",
    CommunityCenter: "CommunityCenter",
    FamilyJewels: "GinsengSt",
    QuickieBurger: "NutmegSt",
    RiverRat: "YohimbeSt",
    Arcade: "RiversidePlaza",
    Licketysplits: "FadogiaSt",
    Cinema: "RiversidePlaza"
  };
  var LINKS = [
    ["HelleborineTrilliumQuad", "HannaRdS"],
    ["HelleborineHall", "HelleborineTrilliumQuad"],
    ["QuadTabletop", "HelleborineTrilliumQuad"],
    ["StickySteve", "FadogiaSt"],
    ["TattooShop", "NutmegSt"],
    ["CostumeShop", "GinsengSt"],
    ["MunicipalCenter", "CommunityCenter"],
    ["RiversideMotel", "SaffronSt"],
    ["RiversideMotelRoom", "RiversideMotel"],
    ["StudentParking", "Bus"],
    ["Bus", "RiversidePlaza"],
    ["RiversidePlaza", "PembletonWay"],
    ["PembletonWay", "RiverPeninsula"],
    ["MrGables", "PembletonWay"],
    ["HowlingJigoku", "PembletonWay"],
    ["SportsDrip", "PembletonWay"],
    ["BoldCuts", "PembletonWay"],
    ["JTUlt", "PembletonWay"],
    ["DrCuttlefish", "PembletonWay"],
    ["Bootlicker", "PembletonWay"],
    ["NobblyBarns", "PembletonWay"],
    ["RiversidePlazaRestroom", "PembletonWay"],
    ["RiversidePlazaRestroomMens", "RiversidePlazaRestroom"],
    ["RiversidePlazaRestroomWomens", "RiversidePlazaRestroom"]
  ];
  function link(geo, a, b) {
    const pa = geo.places[a];
    const pb = geo.places[b];
    if (!pa || !pb || a === b) return false;
    if (!pa.exits.includes(b)) pa.exits.push(b);
    if (!pb.exits.includes(a)) pb.exits.push(a);
    return true;
  }
  function reachableFrom(geo, start) {
    const seen = /* @__PURE__ */ new Set();
    if (!geo || !geo.places || !geo.places[start]) return seen;
    const queue = [start];
    seen.add(start);
    while (queue.length) {
      const k = queue.shift();
      for (const e of geo.places[k].exits) if (geo.places[e] && !seen.has(e)) {
        seen.add(e);
        queue.push(e);
      }
    }
    return seen;
  }
  function joinUnreached(geo, anchor) {
    for (let guard = Object.keys(geo.places).length; guard > 0; guard--) {
      const seen = reachableFrom(geo, geo.start);
      const lost = Object.keys(geo.places).find((k) => !seen.has(k));
      if (!lost) return;
      const to = anchor(lost, seen);
      link(geo, lost, to && seen.has(to) ? to : geo.start);
    }
  }
  function fallbackGeo(setup, names = {}) {
    const maps = setup && setup.ob_maps || {};
    const nodes = placesIn(setup);
    const geo = { v: 1, source: "fallback", start: null, areas: [], places: {} };
    const areaOf = (block) => {
      const m = maps[block] || {};
      if (m.outdoors) return block === "Bus" && maps.Town ? "Town" : block;
      return m.defaultmaptab && maps[m.defaultmaptab] ? m.defaultmaptab : block;
    };
    for (const [key, p] of nodes) {
      if (EXCLUDED_BLOCKS.has(p.map)) continue;
      const outdoor = !!(maps[p.map] && maps[p.map].outdoors);
      geo.places[key] = {
        name: String(names && names[key] || p.name || key),
        kind: kindOf(key, outdoor),
        area: areaOf(p.map),
        indoor: !outdoor,
        exits: []
      };
    }
    for (const [key, p] of nodes) for (const e of Array.isArray(p.exits) ? p.exits : []) link(geo, key, e);
    for (const [block, m] of Object.entries(maps)) {
      if (EXCLUDED_BLOCKS.has(block) || !m || m.outdoors || !m.nodes || typeof m.nodes !== "object") continue;
      const rooms = Object.keys(m.nodes).filter((k) => geo.places[k] && nodes.get(k).map === block);
      if (!rooms.length) continue;
      const door = m.outside || DOORS[block];
      if (door) link(geo, rooms[0], door);
      for (const r of rooms.slice(1)) link(geo, r, rooms[0]);
    }
    for (const [a, b] of LINKS) link(geo, a, b);
    geo.start = geo.places.YourDorm ? "YourDorm" : startingPlace(setup);
    if (!geo.places[geo.start]) geo.start = Object.keys(geo.places)[0] || null;
    if (geo.start) {
      joinUnreached(geo, (lost, seen) => Object.keys(geo.places).find((k) => seen.has(k) && geo.places[k].area === geo.places[lost].area));
    }
    geo.areas = [...new Set(Object.values(geo.places).map((p) => p.area))].map((id) => ({ id, name: String(maps[id] && maps[id].name || id), look: "" }));
    return geo;
  }
  var fallbacks = /* @__PURE__ */ new WeakMap();
  function geoOf(V, setup) {
    const own = V && V[GEO_KEY];
    if (own && own.places && typeof own.places === "object" && Object.keys(own.places).length) return own;
    const maps = setup && setup.ob_maps;
    const names = V && V[STATE_KEY] || {};
    const sig = JSON.stringify(names);
    const hit = maps && typeof maps === "object" ? fallbacks.get(maps) : null;
    if (hit && hit.sig === sig) return hit.geo;
    const geo = fallbackGeo(setup, names);
    if (maps && typeof maps === "object") fallbacks.set(maps, { sig, geo });
    return geo;
  }

  // world/timetable.mjs
  var ALL_ON = { timetable: true, grades: true, sports: true, divisions: true };
  function systemsOf(V) {
    const s = V && V.obscuraWorld && V.obscuraWorld.systems;
    return s && typeof s === "object" ? { ...ALL_ON, combat: false, ...s } : { ...ALL_ON, combat: false };
  }

  // world/rent.mjs
  var RENT = 60;
  function ensureRent(V) {
    if (!V) return;
    if (!(Number(V.weeklydebt) > 0)) V.weeklydebt = RENT;
    if (V.backdebt == null) V.backdebt = 0;
  }
  function rentDue(V) {
    const mult = Number(V && V.optdebtpaymentmultiplier) || 1;
    return Math.round((Number(V && V.weeklydebt) || RENT) * mult) + (Number(V && V.backdebt) || 0);
  }
  function houseDues(V, setup, { bill = false } = {}) {
    const houses = setup && setup.ob_houses;
    if (!V || !V.pchouse || !houses || !systemsOf(V).divisions) return { now: 0, next: 0 };
    const mult = Number(V.optdebtpaymentmultiplier) || 1;
    const dues = Math.round((Number(houses.dues) || 0) * mult);
    const both = Math.round(((Number(houses.dues) || 0) + (Number(houses.housing) || 0)) * mult);
    const first = V.firsttime || {};
    let now;
    let next;
    if (V.greekroomunlocked) {
      next = both;
      now = !first.greekduespaid && !first.greekroompaid ? 0 : !first.greekroompaid ? dues : both;
    } else {
      next = dues;
      now = first.greekduespaid ? dues : 0;
    }
    if (bill) {
      V.firsttime = V.firsttime || {};
      V.firsttime.greekduespaid = true;
      if (V.greekroomunlocked) V.firsttime.greekroompaid = true;
    }
    return { now, next };
  }
  function payRent(V, setup = null) {
    const dues = houseDues(V, setup, { bill: true });
    const due = rentDue(V) + dues.now;
    const have = Math.max(0, Number(V.pcmoney) || 0);
    const paid = Math.min(have, due);
    V.pcmoney = (Number(V.pcmoney) || 0) - paid;
    ledgerAdd(V, { amount: -paid, kind: "rent", what: dues.now ? "the week's rent and your house's dues" : "the week's rent" });
    V.backdebt = due - paid;
    V.lastpaymentday = V.gameday;
    return { due, paid, owed: V.backdebt, dues };
  }

  // world/forms.mjs
  var FORMS_KEY = "obscuraForms";
  var TALISMAN_KEY = "obscuraTalisman";
  var STAGE_MARKS = [20, 50, 90, 140];
  var EXPOSURE = 10;
  var night = (h) => h >= 21 || h < 5;
  var dusk = (h) => h >= 17 && h < 21;
  var day3 = (h) => h >= 7 && h < 17;
  var FORM_KINDS = {
    beast: {
      where: ["outdoors"],
      when: night,
      choose: "Run under the open sky",
      stages: ["sharper senses, and a coarser edge to your hair", "ears that turn on their own, and eyes that catch the light", "a tail, and fur down your spine", "more beast than not"],
      skills: ["Physical"],
      strength: [0, 1, 2, 3]
    },
    fae: {
      where: ["outdoors", "gathering"],
      when: dusk,
      choose: "Follow the lights",
      stages: ["a shimmer when the light catches you", "ears gone to points", "eyes like colored glass", "wings, thin as paper"],
      skills: ["Charisma"],
      strength: [0, 0, 0, 0]
    },
    demon: {
      where: ["entertainment", "food"],
      when: night,
      choose: "Make a bargain",
      stages: ["a heat under your skin that does not go away", "small horns at your hairline", "a tail with a mind of its own", "skin the color of embers"],
      skills: ["Dominance", "Disinhibition"],
      strength: [0, 0, 1, 1]
    },
    sea: {
      where: ["bath", "outdoors"],
      when: (h) => h >= 6 && h < 22,
      choose: "Swim out past the light",
      stages: ["salt on your skin that will not wash off", "gills behind your ears", "webbing between your fingers", "scales down your back"],
      skills: ["Physical"],
      strength: [0, 0, 1, 1]
    },
    machine: {
      where: ["healer", "shop"],
      when: day3,
      choose: "Let them fit something",
      stages: ["a port behind one ear", "one eye that glows in the dark", "a hand that is not yours, and stronger", "more metal than meat"],
      skills: ["Intellectual"],
      strength: [0, 0, 2, 3]
    },
    plant: {
      where: ["outdoors"],
      when: day3,
      choose: "Sleep in the roots",
      stages: ["green in your veins", "flowers in your hair", "bark along your arms", "roots for feet, when you stand still too long"],
      skills: ["Willpower"],
      strength: [0, 0, 1, 1]
    }
  };
  var KIND_IDS = Object.keys(FORM_KINDS);
  var safe2 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var worldForms = (V) => (Array.isArray(V && V.obscuraWorld && V.obscuraWorld.forms) ? V.obscuraWorld.forms : []).filter((f) => f && FORM_KINDS[f.kind] && typeof f.name === "string" && f.name.trim());
  var stageFor = (points) => STAGE_MARKS.filter((m) => (Number(points) || 0) >= m).length;
  function formsOf(V) {
    const own = V && V[FORMS_KEY] || {};
    return worldForms(V).map((f) => {
      const st = own[f.kind] || {};
      const points = Number(st.points) || 0;
      const stage = Number(st.stage) || 0;
      return { ...f, points, stage, next: STAGE_MARKS[stage] == null ? null : STAGE_MARKS[stage] };
    });
  }
  function metHere(V, place) {
    if (!place) return [];
    const h = Number(V && V.hour) || 0;
    return worldForms(V).filter((f) => FORM_KINDS[f.kind].where.includes(place.kind) && FORM_KINDS[f.kind].when(h));
  }
  var talismanOf = (V) => V && V[TALISMAN_KEY] || { have: false, held: false };
  function exposeTo(V, setup, kind, amount = EXPOSURE) {
    if (!worldForms(V).some((f) => f.kind === kind)) return { ok: false, stages: [] };
    if (talismanOf(V).held) return { ok: true, held: true, stages: [] };
    const all = V[FORMS_KEY] || (V[FORMS_KEY] = {});
    const st = all[kind] || (all[kind] = { points: 0, stage: 0 });
    st.points = (Number(st.points) || 0) + Math.max(0, Number(amount) || 0);
    const stages = [];
    const reach = stageFor(st.points);
    while ((Number(st.stage) || 0) < reach) {
      st.stage = (Number(st.stage) || 0) + 1;
      stages.push(st.stage);
      for (const skill of FORM_KINDS[kind].skills) safe2(() => setup.pc().raise_skill(skill, 2 + st.stage), null);
    }
    return { ok: true, stages };
  }
  function useTalisman(V, kind) {
    const t = talismanOf(V);
    const st = V && V[FORMS_KEY] && V[FORMS_KEY][kind];
    if (!t.have || !st || !(Number(st.stage) > 0)) return false;
    st.stage -= 1;
    st.points = st.stage > 0 ? STAGE_MARKS[st.stage - 1] : 0;
    V[TALISMAN_KEY] = { have: false, held: false };
    return true;
  }
  function formStrength(V) {
    return formsOf(V).reduce((t, f) => t + (f.stage > 0 ? FORM_KINDS[f.kind].strength[f.stage - 1] || 0 : 0), 0);
  }

  // world/skilllevel.mjs
  var safe3 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  function levelFrom(pc, skill, rng = Math.random, most = 10) {
    if (pc && typeof pc.skillcheck_rate === "function") {
      const roll = Number(rng()) || 0;
      for (let d = most; d > 0; d -= 1) if ((Number(safe3(() => pc.skillcheck_rate(skill, d), 0)) || 0) >= roll) return d;
      return 0;
    }
    for (let d = most; d > 0; d -= 1) if (safe3(() => pc.skillcheck(skill, d), false)) return d;
    return 0;
  }

  // world/relations.mjs
  var OFFERS = ["spouse", "fuckbuddy"];
  var safe4 = (fn, fallback) => {
    try {
      const v = fn();
      return v == null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  function offersFor(setup, V, name) {
    const R = setup && setup.ob_relationships;
    if (!R || typeof R.qualified !== "function" || !R.db) return [];
    const current = safe4(() => R.relationship_with(name), null);
    const theirs2 = safe4(() => R.relationship_type_with(name), null) === "romantic";
    const spokenFor = !theirs2 && !!safe4(() => R.in_exclusive_relationship(), false);
    return OFFERS.filter((rel) => rel !== current && R.db[rel] && !(spokenFor && R.db[rel].exclusive) && !!safe4(() => R.qualified(name, rel), false));
  }
  function takeOffer(setup, V, name, rel) {
    if (!offersFor(setup, V, name).includes(rel)) return false;
    try {
      setup.ob_relationships.set(name, rel);
    } catch (err) {
      console.warn("Obscura: the relationship could not be set", err);
      return false;
    }
    return true;
  }

  // world/limits.mjs
  var LIMITS_KEY = "obscuraLimits";
  var LIMIT_KINDS = [
    { id: "anal", label: "Anal", says: "nothing with anyone's ass" },
    { id: "oral", label: "Oral", says: "no mouth on anyone's cock, pussy or ass" },
    { id: "inside", label: "Penetration", says: "nothing inside anyone's pussy or ass" },
    { id: "rough", label: "Rough", says: "no spanking, slapping, biting, choking or clamps" },
    { id: "feet", label: "Feet", says: "feet left out of it" },
    { id: "toys", label: "Toys", says: "no toys" },
    { id: "watersports", label: "Piss", says: "no piss" }
  ];
  var KIND_IDS2 = LIMIT_KINDS.map((k) => k.id);
  function limitsOf(V) {
    const l = V && V[LIMITS_KEY];
    return {
      all: Array.isArray(l && l.all) ? l.all.filter((k) => KIND_IDS2.includes(k)) : [],
      people: l && l.people && typeof l.people === "object" ? l.people : {}
    };
  }
  function limitsFor(V, name) {
    const l = limitsOf(V);
    const theirs2 = name && Array.isArray(l.people[name]) ? l.people[name] : [];
    return /* @__PURE__ */ new Set([...l.all, ...theirs2.filter((k) => KIND_IDS2.includes(k))]);
  }
  function setLimit(V, kind, on, { name = null } = {}) {
    if (!V || !KIND_IDS2.includes(kind)) return null;
    const l = limitsOf(V);
    const now = name ? Array.isArray(l.people[name]) ? l.people[name] : [] : l.all;
    const next = on ? [.../* @__PURE__ */ new Set([...now, kind])] : now.filter((k) => k !== kind);
    const people2 = { ...l.people };
    if (name) {
      if (next.length) people2[name] = next;
      else delete people2[name];
    }
    V[LIMITS_KEY] = { all: name ? l.all : next, people: people2 };
    return next;
  }

  // world/lexicon.mjs
  var IDIOMS = [
    "of course",
    "in due course",
    "course of action",
    "courses of action",
    "main course",
    "golf course",
    "to some degree",
    "to a degree",
    "by degrees",
    "third degree",
    "first class",
    "first-class",
    "world class",
    "world-class",
    "middle class",
    "working class",
    "upper class",
    "lower class",
    "high-class",
    "low-class",
    "old school",
    "old-school",
    "school of thought",
    "schools of thought",
    "major league",
    "major-league",
    // v88: a pool that is no water to swim in
    "pool table",
    "pool tables",
    "pool cue",
    "pool cues",
    "car pool",
    "gene pool",
    "betting pool",
    "motor pool",
    "typing pool",
    "pool of blood"
  ];
  var IDIOM_RE = new RegExp(`\\b(?:${IDIOMS.map((i) => i.replace(/[-]/g, "\\-").replace(/ /g, "\\s+")).join("|")})\\b`, "gi");

  // world/describers.mjs
  var BODY = [
    "first",
    "name",
    "noun",
    "hair",
    "eyes",
    "skin",
    "build",
    "height",
    "breasts",
    "tits",
    "chest",
    "cock",
    "dick",
    "pussy",
    "ass",
    "top",
    "bottom",
    "under",
    "bra",
    "feet",
    "wearing"
  ];
  var SLOTS = [
    ...BODY.map((s) => `them.${s}`),
    "them.they",
    "them.them",
    "them.their",
    "them.theirs",
    "them.themself",
    "them.theyre",
    "them.s",
    "them.es",
    "them.is",
    "them.has",
    "them.was",
    "them.job",
    "them.mood",
    ...BODY.filter((s) => s !== "noun").map((s) => `you.${s}`),
    "place",
    "place.kind",
    "place.area",
    "place.detail",
    "hour",
    "daypart",
    "weather",
    "season",
    "world"
  ];

  // world/voice.mjs
  var BANNED = [
    "a testament to",
    "sends shivers",
    "shivers down",
    "shiver down",
    "mischievous glint",
    "a glint in",
    "twinkle in",
    "i was hoping you'd ask",
    "i was hoping you would ask",
    "hoping you'd say that",
    "hoping you would say that",
    "thought you'd never ask",
    "thought you would never ask",
    "i might start to believe it",
    "the air thick with",
    "the air is thick with",
    "can't help but",
    "cannot help but",
    "was electric",
    "electric touch",
    "electricity between",
    "palpable",
    "barely above a whisper",
    "a hint of a smile",
    "a hint of mischief",
    "smirk playing",
    "playful smirk",
    "skips a beat",
    "skipped a beat",
    "heart skip",
    "butterflies in",
    "weak in the knees",
    "take my breath away",
    "took my breath away",
    "breath hitch",
    "breath catches",
    "you're something else",
    "you are something else",
    "full of surprises",
    "i don't bite",
    "unless you want me to",
    "the night is young",
    "a force to be reckoned with",
    "rich tapestry",
    "tapestry of life",
    "symphony of",
    "intoxicating",
    "undeniable",
    "chemistry between us",
    "well, well, well",
    "what do we have here",
    "fancy meeting you here",
    "play your cards right",
    "the feeling is mutual",
    "take that as a compliment",
    "ministrations",
    "a dance of",
    "not like the others",
    "i could get used to this",
    "eyes darken",
    "darkened with desire",
    "pools of desire",
    "deep pools",
    "lips curl",
    "a beat of silence"
  ];
  var escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  var PATTERNS = BANNED.map((p) => [p, new RegExp(`(?:^|[^a-z'])${escape(p)}(?:$|[^a-z])`)]);

  // world/tones.mjs
  var TONES = ["gentle", "teasing", "eager", "rough"];
  var PACES = { slow: 0.6, steady: 1, quick: 1.5 };

  // world/tastes.mjs
  var TASTES_KEY = "obscuraTastes";
  var YOUR_MARKS = [10, 30, 60];
  var tasteLevel = (n) => YOUR_MARKS.filter((m) => (Number(n) || 0) >= m).length;

  // world/arc.mjs
  var ARC_KEY = "obscuraArc";
  var STAGES = [
    { id: "untouched", label: "Untouched", says: "Nothing has changed you yet.", at: 0 },
    { id: "curious", label: "Curious", says: "You have started to wonder what else there is.", at: 2 },
    { id: "bold", label: "Bold", says: "You go looking for it now.", at: 6 },
    { id: "wanton", label: "Wanton", says: "You want it more than you hide it.", at: 11 },
    { id: "shameless", label: "Shameless", says: "Nothing about it embarrasses you any more.", at: 17 }
  ];
  var level = (V, skill) => Math.floor((Number(V && V.pcskills && V.pcskills[skill]) || 0) / 100);
  var pointsOf = (V) => {
    const tastes = V && V[TASTES_KEY] && V[TASTES_KEY].you || {};
    return level(V, "Disinhibition") + level(V, "Exhibitionism") + Object.values(tastes).reduce((t, n) => t + tasteLevel(n), 0);
  };
  var indexAt = (points) => STAGES.reduce((i, s, k) => points >= s.at ? k : i, 0);
  function arcOf(V = {}) {
    const points = pointsOf(V);
    const kept = Number(V && V[ARC_KEY] && V[ARC_KEY].index) || 0;
    const index = Math.max(kept, indexAt(points));
    const next = STAGES[index + 1] ? { id: STAGES[index + 1].id, at: STAGES[index + 1].at } : null;
    return { stage: STAGES[index], index, points, next };
  }

  // world/conditions.mjs
  var safe5 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var PART = { breasts: "breasts", cock: "penis", pussy: "vagina" };
  var PRIVATE = ["home", "lodging"];
  var att = (c, a) => Number(safe5(() => c.setup.people.get_attitude(c.them, a), 0)) || 0;
  var people = (c, fn) => !!safe5(() => c.setup.people[fn](c.them), false);
  var need2 = (c, n) => Number(safe5(() => c.V.pcneeds[n], 0)) || 0;
  var hour = (c) => Number(safe5(() => c.V.hour, 12));
  var here = (c) => Array.isArray(c.V && c.V.peopleatlocation) ? c.V.peopleatlocation.length : 0;
  var weather = (c, fn) => !!safe5(() => c.setup.ob_weather[fn](), false);
  var theirs = (c) => safe5(() => typeof c.Person === "function" ? new c.Person({ person: c.them }) : null, null);
  var yours = (c) => safe5(() => typeof c.setup.pc === "function" ? c.setup.pc() : c.V.pc, null);
  var has = (p, part) => !!safe5(() => p.has_part(part), false);
  var placeKind = (c) => safe5(() => {
    const g = c.geo || geoOf(c.V, c.setup);
    return g.places[c.V.location].kind;
  }, "");
  var fights = (c) => !!safe5(() => systemsOf(c.V).combat, false);
  var danger = (c) => safe5(() => {
    const g = c.geo || geoOf(c.V, c.setup);
    const area = g.areas.find((a) => a.id === g.places[c.V.location].area);
    const h = hour(c);
    return Number(h >= 21 || h < 5 ? area.danger.night : area.danger.day) || 0;
  }, 0);
  var CONDITIONS = {
    // v59: the weight of it (world/strain.mjs)
    stressed: (c) => stressOf(c.V) >= 60,
    exhausted: (c) => fatigueOf(c.V) >= 70,
    strained: (c) => strainOf(c.V).strain >= STRAINED,
    aroused: (c) => att(c, "lust") >= 400,
    very_aroused: (c) => att(c, "lust") >= 750,
    angry: (c) => att(c, "anger") >= 300 || people(c, "is_hater"),
    happy: (c) => att(c, "friendship") >= 400 && att(c, "anger") < 100,
    sad: (c) => people(c, "needs_cheering_up"),
    close: (c) => att(c, "friendship") >= 500 || att(c, "romance") >= 400,
    first_meeting: (c) => !people(c, "is_known"),
    known: (c) => people(c, "is_known"),
    lover: (c) => people(c, "is_romantic_partner") || people(c, "is_sexpartner"),
    rival: (c) => people(c, "is_rival") || people(c, "is_hater"),
    you_aroused: (c) => need2(c, "Arousal") >= 500,
    drunk: (c) => need2(c, "Drunkenness") >= 300,
    tired: (c) => need2(c, "Rest") <= 250,
    morning: (c) => hour(c) >= 5 && hour(c) < 12,
    day: (c) => hour(c) >= 7 && hour(c) < 19,
    evening: (c) => hour(c) >= 17 && hour(c) < 22,
    night: (c) => hour(c) >= 22 || hour(c) < 5,
    raining: (c) => weather(c, "is_raining"),
    cold: (c) => weather(c, "is_cold") || weather(c, "is_snowing"),
    hot: (c) => weather(c, "is_hot"),
    you_naked: (c) => {
      const p = yours(c);
      return !!p && !!safe5(() => p.topless() && p.bottomless(), false);
    },
    you_exposed: (c) => {
      const p = yours(c);
      return !!p && !!safe5(() => p.chest_exposed() || p.crotch_exposed(), false);
    },
    them_naked: (c) => {
      const p = theirs(c);
      return !!p && !!safe5(() => p.topless() && p.bottomless(), false);
    },
    in_public: (c) => !PRIVATE.includes(placeKind(c)) && here(c) >= 3,
    alone: (c) => here(c) <= 1,
    crowded: (c) => here(c) >= 6,
    quiet: (c) => here(c) <= 2,
    fights,
    dangerous: (c) => fights(c) && danger(c) >= 2
  };
  var WITH_ARG = {
    likes: {
      breasts: (c) => people(c, "likes_breasts"),
      ass: (c) => people(c, "likes_butt"),
      // the engine says only whether they are drawn to you: that, and you have it
      cock: (c) => people(c, "attracted_to_pc") && has(yours(c), PART.cock),
      pussy: (c) => people(c, "attracted_to_pc") && has(yours(c), PART.pussy)
    },
    you_have: Object.fromEntries(Object.entries(PART).map(([k, part]) => [k, (c) => has(yours(c), part)])),
    they_have: Object.fromEntries(Object.entries(PART).map(([k, part]) => [k, (c) => has(theirs(c), part)])),
    // v51: the tone of the scene you are in (world/intimacy.mjs)
    tone: Object.fromEntries(TONES.map((t) => [t, (c) => safe5(() => c.V.encounter.obscuraTone === t, false)])),
    // v53: where your desire has come to, that stage or beyond (world/arc.mjs)
    desire: Object.fromEntries(STAGES.map((s, i) => [s.id, (c) => safe5(() => arcOf(c.V).index >= i, false)]))
  };
  var CONDITION_NAMES = [
    ...Object.keys(CONDITIONS),
    ...Object.entries(WITH_ARG).flatMap(([name, args]) => Object.keys(args).map((a) => `${name}:${a}`))
  ];

  // world/making.mjs
  var safe6 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var startsOf = (setup) => safe6(() => setup.ob_creating.available_actions(), []).filter((a) => a && a.action);
  var begunOf = (V) => (Array.isArray(V && V.createdart) ? V.createdart : []).map((art, i) => ({ art, i })).filter(({ art }) => art && !art.finished && art.name);
  var canMake = (V, setup) => startsOf(setup).length > 0 || begunOf(V).length > 0;

  // world/pregnancy.mjs
  var pregnancyOn = (V) => Array.isArray(V && V.kinkcontent) && V.kinkcontent.includes("pregnancy");
  var breedingOn = (V) => Array.isArray(V && V.kinkcontent) && V.kinkcontent.includes("breeding");
  var safe7 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var P_ = (setup) => setup && setup.ob_pregnancy || null;
  var ask = (setup, fn, ...args) => !!safe7(() => P_(setup)[fn](...args), false);
  var known = (setup) => ask(setup, "known", "PC");
  var CLINIC = [
    {
      id: "birthcontrol",
      page: "CampusClinicBirthControl",
      label: "Ask about birth control",
      minutes: 20,
      when: (V, setup) => (breedingOn(V) || pregnancyOn(V)) && !known(setup)
    },
    // the page takes the $50 itself; shown, as the original's is, only to someone who has it
    {
      id: "pillrefill",
      page: "CampusClinicBirthControlPillRefill",
      label: "Refill your birth control pills ($50)",
      minutes: 0,
      when: (V, setup) => (breedingOn(V) || pregnancyOn(V)) && !!V.bcpillday && !known(setup) && (Number(V.pcmoney) || 0) >= 50 && Number(safe7(() => setup.miscinventory_count("birth control pill"), 99)) <= 7
    },
    {
      id: "abortion",
      page: "CampusClinicAbortion",
      label: "Ask about ending the pregnancy",
      minutes: 30,
      when: (V, setup) => pregnancyOn(V) && known(setup) && ask(setup, "abortion_allowed", "PC")
    },
    {
      id: "clinictest",
      page: "PregnancyTestClinic",
      label: "Get tested for pregnancy",
      minutes: 5,
      when: (V, setup) => pregnancyOn(V) && !known(setup) && ask(setup, "can_get_pregnant", "PC") && !!V.lastcreampietaken && (Number(V.gameday) || 0) - Number(V.lastcreampietaken) <= 28
    },
    {
      id: "checkup",
      page: "CampusClinicPregnancyCheckup",
      label: "Have a prenatal checkup",
      minutes: 0,
      when: (V, setup) => pregnancyOn(V) && known(setup) && ask(setup, "prenatal_cooldown_up", "PC")
    }
  ];
  var TEST_ITEM = "pregnancy test";
  var carriesTest = (setup) => Number(safe7(() => setup.miscinventory_count(TEST_ITEM), 0)) > 0;

  // world/family.mjs
  var CHILDREN_SWITCH = "children";
  var GROWN = 18;
  var WEEKLY = Object.freeze({ home: 200, raisedBaby: 150, raisedChild: 120, raisedTeen: 160, support: 100 });
  var MILESTONES = Object.freeze([
    [0.25, "smile", "{first} smiled at you today. Really smiled, at you, on purpose."],
    [1, "steps", "{first} took three wobbling steps today and sat down hard, delighted with {themself}."],
    [1.5, "word", "{first} said a word today. You are almost sure it was meant for you."],
    [5, "school", "It was {first}'s first day of school. {They} let go of your hand without looking back."],
    [10, "ten", "{first} turned ten today, and has opinions about everything now."],
    [13, "teen", "{first} is thirteen now, and mostly a closed door with music behind it."],
    [16, "sixteen", "{first} turned sixteen, borrowed your things without asking, and gave half of them back."],
    [18, "grown", "{first} is eighteen and moving out. The place is quieter than you expected."]
  ]);
  var safe8 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var childrenOn = (V) => Array.isArray(V && V.kinkcontent) && V.kinkcontent.includes(CHILDREN_SWITCH);
  function yearDays(setup) {
    const T = setup && setup.ob_time;
    const months = Array.isArray(T && T.months) ? T.months.length : 12;
    const len = Number(T && T.month_length) || 30;
    return Math.max(1, months * len);
  }
  var isPC = (V, who) => !who || who === "PC" || !!safe8(() => V.pc.equals(who), false);
  function childrenOf(V, setup) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const year = yearDays(setup);
    const today8 = Number(V && V.gameday) || 0;
    const add = (name, c, carriedByYou) => {
      if (!c || seen.has(name) || c.status === "unborn") return;
      const status = String(c.status || "born");
      if (carriedByYou && status === "born") return;
      seen.add(name);
      const born = Number(c.birthGameDay);
      const day4 = Number.isFinite(born) ? born : today8;
      out.push({
        name,
        sex: c.sex,
        born: day4,
        status,
        other: carriedByYou ? c.presumedDonor || c.donor || null : c.deliverer,
        with: status === "adopted" ? "adopted" : status === "sent home" ? "home" : status === "raised" ? "you" : "other",
        age: Math.max(0, (today8 - day4) / year)
      });
    };
    for (const [who, p] of Object.entries(V && V.people || {})) {
      for (const [name, c] of Object.entries(p && p.offspring || {})) {
        if (c && isPC(V, c.presumedDonor || c.donor) && !isPC(V, who)) add(name, c, false);
      }
    }
    for (const [name, c] of Object.entries(V && V.offspring || {})) add(name, c, isPC(V, c && c.deliverer));
    return out;
  }
  var atHome = (V, setup) => childrenOf(V, setup).filter((c) => c.with === "you" && c.age < GROWN);

  // world/strippoker.mjs
  var POKER_WHERE = ["food", "gathering", "entertainment"];
  var peopleHere = (V) => (Array.isArray(V && V.peopleatlocation) ? V.peopleatlocation : []).map((p) => typeof p === "string" ? p : p && (p.person || p.name)).filter(Boolean);

  // world/wilds.mjs
  var SATCHEL_KEY = "obscuraSatchel";
  var TOOLS_KEY = "obscuraTools";
  var FINDS = ["herbs", "mushrooms", "berries", "flowers", "wood"];
  var WATER = /river|harbou?r|lake|\bsea\b|shore|beach|dock|pier|wharf|\bbay\b|pond|canal|waterfront|quay|marsh|creek|brook|falls|coast|lagoon|\bport\b|jetty|ferry|landing/i;
  var today2 = (V) => Number(V && V.gameday) || 0;
  function satchelOf(V) {
    const s = V && V[SATCHEL_KEY] && typeof V[SATCHEL_KEY] === "object" ? V[SATCHEL_KEY] : {};
    const out = {};
    for (const k of [...FINDS, "fish"]) out[k] = Math.max(0, Number(s[k]) || 0);
    return out;
  }
  var hasRod = (V) => !!(V && V[TOOLS_KEY] && V[TOOLS_KEY].rod);
  var byWater = (place, key = "") => WATER.test(String(place && place.name || "")) || /river|lake|harbor|harbour|pier|dock|beach|bay/i.test(String(key || place && place.key || ""));
  var coopWorking = (V) => built(V, "coop") && !baseOf(V).built.coop.broken;
  var fedToday = (V) => coopWorking(V) && baseOf(V).coopFed === today2(V);

  // world/combatbank.mjs
  var cellOf = (who, move, outcome) => `${who}|${move}|${outcome}`;
  var CELLS = [
    ["you", "strike", "hit"],
    ["you", "strike", "miss"],
    ["you", "strike", "blocked"],
    ["you", "strike", "dodged"],
    ["you", "heavy", "heavy hit"],
    ["you", "heavy", "miss"],
    ["you", "heavy", "blocked"],
    ["you", "heavy", "dodged"],
    ["you", "guard", "ready"],
    ["you", "dodge", "ready"],
    ["you", "grapple", "pinned"],
    ["you", "grapple", "miss"],
    ["you", "grapple", "blocked"],
    ["you", "grapple", "dodged"],
    ["you", "item", "healed"],
    ["you", "item", "nothing"],
    ["you", "talk", "calmed"],
    ["you", "talk", "unmoved"],
    ["you", "run", "escaped"],
    ["you", "run", "caught"],
    ["them", "strike", "hit"],
    ["them", "strike", "miss"],
    ["them", "strike", "blocked"],
    ["them", "strike", "dodged"],
    ["them", "heavy", "heavy hit"],
    ["them", "heavy", "miss"],
    ["them", "heavy", "blocked"],
    ["them", "heavy", "dodged"],
    ["them", "guard", "ready"],
    ["them", "dodge", "ready"],
    ["them", "grapple", "pinned"],
    ["them", "grapple", "miss"],
    ["them", "grapple", "blocked"],
    ["them", "grapple", "dodged"],
    ["them", "run", "escaped"],
    ["them", "run", "caught"],
    ["them", "pinned", "struggle"],
    // v50
    ["you", "aim", "hit"],
    ["you", "aim", "miss"],
    ["you", "aim", "blocked"],
    ["you", "aim", "dodged"],
    ["you", "feint", "opened"],
    ["you", "feint", "read"],
    ["you", "brace", "braced"],
    ["you", "pin", "pinned"],
    ["you", "pin", "miss"],
    ["you", "throw", "thrown"],
    ["you", "throw", "miss"],
    ["you", "free", "freed"],
    ["you", "free", "held"],
    ["you", "taunt", "enraged"],
    ["you", "taunt", "ignored"],
    ["you", "yield", "yielded"],
    ["you", "posture", "aggressive"],
    ["you", "posture", "balanced"],
    ["you", "posture", "defensive"],
    ["you", "art:range", "hit"],
    ["you", "art:range", "miss"],
    ["you", "art:range", "blocked"],
    ["you", "art:range", "dodged"],
    ["you", "art:daze", "dazed"],
    ["you", "art:daze", "miss"],
    ["you", "art:rally", "rallied"],
    ["you", "allure:distract", "distracted"],
    ["you", "allure:distract", "unmoved"],
    ["you", "allure:tease", "teased"],
    ["you", "allure:tease", "unmoved"],
    ["them", "feint", "opened"],
    ["them", "feint", "read"],
    ["them", "pin", "pinned"],
    ["them", "pin", "miss"],
    ["them", "throw", "thrown"],
    ["them", "throw", "miss"],
    ["them", "free", "freed"],
    ["them", "free", "held"],
    ["them", "distracted", "lost"],
    ["them", "tear", "torn"],
    ["them", "tear", "ruined"],
    ["you", "bleeding", "starts"],
    ["you", "bleeding", "bleeds"],
    ["you", "bleeding", "ends"],
    ["them", "bleeding", "starts"],
    ["them", "bleeding", "bleeds"],
    ["them", "bleeding", "ends"],
    ["you", "dazed", "starts"],
    ["you", "dazed", "ends"],
    ["them", "dazed", "starts"],
    ["them", "dazed", "ends"],
    ["you", "winded", "starts"],
    ["you", "winded", "ends"],
    ["them", "winded", "starts"],
    ["them", "winded", "ends"],
    ["you", "down", "starts"],
    ["you", "down", "ends"],
    ["them", "down", "starts"],
    ["them", "down", "ends"],
    ["them", "enraged", "starts"],
    ["them", "enraged", "ends"]
  ].map(([who, move, outcome]) => ({ who, move, outcome, id: cellOf(who, move, outcome) }));
  var ENDINGS = ["won", "down", "dead", "escaped", "fled", "calmed", "yielded", "surrendered"];
  var BANK_CELLS = [...CELLS.map((c) => c.id), ...ENDINGS.map((e) => `end|${e}`)];
  var emptyFightLog = () => ({ v: 1, cells: {} });
  var fights2 = { worldId: null, log: emptyFightLog() };

  // world/combat.mjs
  var MOVE_GROUPS = {
    attack: ["strike", "heavy", "aim:head", "aim:body", "aim:legs", "feint"],
    defend: ["guard", "dodge", "brace", "posture:aggressive", "posture:balanced", "posture:defensive"],
    hold: ["grapple", "pin", "throw", "free"],
    use: ["item", "art:range", "art:daze", "art:rally"],
    talk: ["talk", "taunt", "yield"],
    flee: ["run"],
    // v50: only with the option on, where people fight; only the player's
    allure: ["allure:distract", "allure:tease"]
  };
  var MOVES = Object.values(MOVE_GROUPS).flat();
  var MOVE_LABELS = {
    strike: "Strike",
    heavy: "Put everything into a blow",
    guard: "Guard",
    dodge: "Dodge",
    grapple: "Grapple",
    item: "Use something",
    talk: "Talk them down",
    run: "Run",
    // v50
    "aim:head": "Aim for the head",
    "aim:body": "Aim for the body",
    "aim:legs": "Aim for the legs",
    feint: "Feint",
    brace: "Brace yourself",
    pin: "Pin them down",
    throw: "Throw them",
    free: "Break free",
    taunt: "Taunt them",
    yield: "Yield",
    "posture:aggressive": "Go on the attack",
    "posture:balanced": "Steady yourself",
    "posture:defensive": "Close up",
    "art:range": "Hurl something at them",
    "art:daze": "Throw grit in their eyes",
    "art:rally": "Dig deep",
    "allure:distract": "Distract them",
    "allure:tease": "Tease them"
  };
  var STAMINA = {
    strike: -8,
    heavy: -18,
    guard: 12,
    dodge: -6,
    grapple: -14,
    item: 0,
    talk: 4,
    run: -20,
    // v50
    "aim:head": -10,
    "aim:body": -10,
    "aim:legs": -10,
    feint: -6,
    brace: 15,
    pin: -10,
    throw: -16,
    free: -12,
    taunt: 2,
    yield: 0,
    "posture:aggressive": 0,
    "posture:balanced": 0,
    "posture:defensive": 0,
    "art:range": -10,
    "art:daze": -8,
    "art:rally": 0,
    "allure:distract": -4,
    "allure:tease": -4
  };
  var AIMED = { "aim:head": { part: "head", condition: "dazed" }, "aim:body": { part: "ribs", condition: "winded" }, "aim:legs": { part: "leg", condition: "down" } };
  var FISTS = { name: "bare hands", damage: 3, reach: 0 };
  var NO_ARMOUR = { name: "nothing", protection: 0 };
  var INJURIES = {
    head: { kind: "a split brow", days: 3, weakens: "talk" },
    arm: { kind: "a wrenched wrist", days: 4, weakens: "strike" },
    ribs: { kind: "cracked ribs", days: 6, weakens: "heavy" },
    leg: { kind: "a twisted knee", days: 4, weakens: "run" }
  };
  var PARTS = Object.keys(INJURIES);
  var clamp3 = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  var num = (v, d = 0) => Number.isFinite(Number(v)) ? Number(v) : d;
  var POSTURES = ["aggressive", "balanced", "defensive"];
  var POSTURE = {
    aggressive: { hit: 5, hitBy: 10, damage: 1.25 },
    balanced: {},
    defensive: { hitBy: -10, damage: 0.8 }
  };
  var CONDITIONS2 = {
    bleeding: { rounds: 3, harm: 3, label: "bleeding" },
    dazed: { rounds: 2, hit: -15, first: -15, label: "dazed" },
    winded: { rounds: 2, stamina: 0.5, label: "winded" },
    down: { rounds: 1, hit: -20, hitBy: 20, label: "down" },
    enraged: { rounds: 3, hit: 5, hitBy: 10, damage: 1.25, label: "enraged" },
    shaken: { rounds: 2, hit: -5, talkBy: 20, label: "shaken" }
  };
  var hasCondition = (f, id) => !!(f && Array.isArray(f.conditions) && f.conditions.some((c) => c.id === id));
  var effects = (f, key) => [POSTURE[f && f.posture || "balanced"] || {}, ...(f && f.conditions || []).map((c) => CONDITIONS2[c.id] || {})].map((e) => e[key]).filter((v) => v != null);
  var plus = (f, key) => effects(f, key).reduce((a, b) => a + b, 0);
  var times = (f, key) => effects(f, key).reduce((a, b) => a * b, 1);
  function addCondition(f, id, { who = "you" } = {}) {
    const c = CONDITIONS2[id];
    if (!c || !f) return null;
    if (!Array.isArray(f.conditions)) f.conditions = [];
    const now = f.conditions.find((x) => x.id === id);
    if (now) {
      now.rounds = Math.max(now.rounds, c.rounds);
      return null;
    }
    f.conditions.push({ id, rounds: c.rounds });
    return { who, move: id, outcome: "starts", damage: 0, injury: null };
  }
  function tick(f, who = "you") {
    const out = [];
    if (!f || !Array.isArray(f.conditions)) return out;
    for (const c of f.conditions) {
      const harm = num(CONDITIONS2[c.id] && CONDITIONS2[c.id].harm, 0);
      if (harm && f.health > 0) {
        f.health = clamp3(f.health - harm, 0, f.max);
        out.push({ who, move: c.id, outcome: "bleeds", damage: harm, injury: null });
      }
    }
    for (const c of f.conditions) c.rounds -= 1;
    for (const c of f.conditions.filter((x) => x.rounds <= 0)) out.push({ who, move: c.id, outcome: "ends", damage: 0, injury: null });
    f.conditions = f.conditions.filter((x) => x.rounds > 0);
    return out;
  }
  function fighter(f = {}) {
    const max = num(f.max, 100);
    return {
      name: String(f.name || "someone"),
      health: clamp3(num(f.health, max), 0, max),
      max,
      stamina: clamp3(num(f.stamina, 100), 0, 100),
      skill: clamp3(num(f.skill, 0), 0, 10),
      strength: clamp3(num(f.strength, 0), 0, 10),
      will: clamp3(num(f.will, 0), 0, 10),
      charm: clamp3(num(f.charm, 0), 0, 10),
      temper: clamp3(num(f.temper, 5), 0, 10),
      weapon: f.weapon && typeof f.weapon === "object" ? { ...FISTS, ...f.weapon } : { ...FISTS },
      armour: f.armour && typeof f.armour === "object" ? { ...NO_ARMOUR, ...f.armour } : { ...NO_ARMOUR },
      injuries: Array.isArray(f.injuries) ? f.injuries.map((i) => ({ ...i })) : [],
      style: f.style || "brawler",
      kills: !!f.kills,
      stance: null,
      pinned: false,
      // v50: held from round to round
      posture: POSTURES.includes(f.posture) ? f.posture : "balanced",
      // how much they want you (0-100): what allure works on (the engine's own lust, where it is a person)
      wanting: clamp3(num(f.wanting, 0), 0, 100),
      conditions: Array.isArray(f.conditions) ? f.conditions.filter((c) => c && CONDITIONS2[c.id]).map((c) => ({ id: c.id, rounds: num(c.rounds, 1) })) : []
    };
  }
  var weakened = (f, move) => f.injuries.filter((i) => INJURIES[i.part] && INJURIES[i.part].weakens === move).length;
  function chanceToHit(att2, def, move) {
    let c = 60 + (att2.skill - def.skill) * 4 + (att2.weapon.reach - def.weapon.reach) * 4;
    if (move === "heavy") c -= 15;
    if (AIMED[move]) c -= 15;
    if (move === "art:range") c += 10 - (att2.weapon.reach - def.weapon.reach) * 4;
    if (def.opened) c += 20;
    if (move === "grapple") c += (att2.strength - def.strength) * 4 - 5;
    if (def.stance === "guard") c -= 15;
    if (def.stance === "dodge") c -= 30;
    if (def.pinned) c += 30;
    if (att2.stamina < 20) c -= 15;
    c -= 10 * weakened(att2, move === "heavy" ? "heavy" : "strike");
    c += plus(att2, "hit") + plus(def, "hitBy");
    return clamp3(Math.round(c), 5, 95);
  }
  function damageOf(att2, def, move, roll) {
    const base = (att2.weapon.damage + att2.strength) * (move === "heavy" ? 1.7 : move === "art:range" ? 0.8 : 1) * (0.75 + roll * 0.5) * times(att2, "damage");
    const soak = def.armour.protection * (def.stance === "guard" ? 1.5 : 1);
    return Math.max(1, Math.round((base - soak) * (def.braced ? 0.6 : 1)));
  }
  var spend = (f, move) => {
    const d = STAMINA[move] || 0;
    f.stamina = clamp3(f.stamina + (d > 0 ? d * times(f, "stamina") : d), 0, 100);
  };
  function act(att2, def, move, random, opts = {}) {
    const who = opts.who || "you";
    const entry = { who, move, outcome: "miss", damage: 0, injury: null };
    att2.stance = null;
    if (move === "guard" || move === "dodge") {
      att2.stance = move;
      spend(att2, move);
      entry.outcome = "ready";
      return entry;
    }
    if (move === "item") {
      const heal = num(opts.heal, 0);
      if (heal > 0) {
        att2.health = clamp3(att2.health + heal, 0, att2.max);
        entry.outcome = "healed";
        entry.damage = -heal;
      } else entry.outcome = "nothing";
      return entry;
    }
    if (move === "talk") {
      spend(att2, move);
      const hurt = 1 - def.health / def.max;
      const c2 = clamp3(Math.round(25 + (att2.charm - def.temper) * 6 + hurt * 40 + num(opts.liking, 0) - 15 * weakened(att2, "talk")), 5, 90);
      entry.outcome = random() * 100 < c2 ? "calmed" : "unmoved";
      return entry;
    }
    if (move === "run") {
      spend(att2, move);
      const c2 = clamp3(Math.round(45 + (att2.stamina - def.stamina) / 2 - 20 * weakened(att2, "run") + (def.pinned ? 30 : 0)), 5, 95);
      entry.outcome = random() * 100 < c2 ? "escaped" : "caught";
      return entry;
    }
    const other = who === "you" ? "them" : "you";
    const also = (e) => {
      if (e) (entry.also = entry.also || []).push(e);
    };
    if (move.startsWith("posture:")) {
      att2.posture = POSTURES.includes(move.slice(8)) ? move.slice(8) : att2.posture;
      entry.move = "posture";
      entry.outcome = att2.posture;
      return entry;
    }
    if (move === "brace") {
      spend(att2, move);
      att2.braced = true;
      entry.outcome = "braced";
      return entry;
    }
    if (move === "yield") {
      entry.outcome = "yielded";
      return entry;
    }
    if (move === "allure:distract" || move === "allure:tease") {
      spend(att2, move);
      const c2 = clamp3(Math.round(15 + def.wanting * 0.8 + att2.charm * 3), 5, 95);
      if (random() * 100 >= c2) {
        entry.outcome = "unmoved";
        return entry;
      }
      if (move === "allure:distract") {
        def.distracted = true;
        entry.outcome = "distracted";
      } else {
        def.stance = null;
        def.opened = true;
        entry.outcome = "teased";
      }
      return entry;
    }
    if (move === "art:rally") {
      att2.health = clamp3(att2.health + 12, 0, att2.max);
      att2.stamina = clamp3(att2.stamina + 20, 0, 100);
      att2.rallied = true;
      entry.outcome = "rallied";
      return entry;
    }
    if (move === "art:daze") {
      spend(att2, move);
      if (random() * 100 < chanceToHit(att2, def, "strike")) {
        entry.outcome = "dazed";
        also(addCondition(def, "dazed", { who: other }));
      } else entry.outcome = "miss";
      return entry;
    }
    if (move === "taunt") {
      spend(att2, move);
      const c2 = clamp3(Math.round(35 + def.temper * 5 + att2.charm * 2 + plus(def, "talkBy")), 5, 90);
      if (random() * 100 < c2) {
        entry.outcome = "enraged";
        also(addCondition(def, "enraged", { who: other }));
      } else entry.outcome = "ignored";
      return entry;
    }
    if (move === "feint") {
      spend(att2, move);
      const c2 = clamp3(Math.round(55 + (att2.skill - def.skill) * 5), 5, 95);
      if (random() * 100 < c2) {
        def.stance = null;
        def.opened = true;
        entry.outcome = "opened";
      } else entry.outcome = "read";
      return entry;
    }
    if (move === "pin" || move === "throw" || move === "free") {
      spend(att2, move);
      const edge = (att2.strength - def.strength) * 6;
      if (move === "pin") {
        const c2 = clamp3(50 + edge + (hasCondition(def, "down") ? 20 : 0), 5, 95);
        if (random() * 100 < c2) {
          def.pinned = true;
          entry.outcome = "pinned";
        } else entry.outcome = "miss";
      } else if (move === "throw") {
        const c2 = clamp3(55 + edge, 5, 95);
        if (random() * 100 < c2) {
          def.pinned = false;
          const d2 = Math.max(1, Math.round(att2.strength / 2 + 2));
          def.health = clamp3(def.health - d2, 0, def.max);
          entry.outcome = "thrown";
          entry.damage = d2;
          also(addCondition(def, "down", { who: other }));
        } else entry.outcome = "miss";
      } else {
        const c2 = clamp3(Math.round(40 + edge + (att2.stamina - def.stamina) / 4), 5, 95);
        if (random() * 100 < c2) {
          att2.pinned = false;
          entry.outcome = "freed";
        } else entry.outcome = "held";
      }
      return entry;
    }
    if (move === "heavy" && att2.stamina < 18) move = "strike";
    entry.move = move;
    spend(att2, move);
    const c = chanceToHit(att2, def, move);
    def.opened = false;
    if (random() * 100 >= c) {
      entry.outcome = def.stance === "dodge" ? "dodged" : def.stance === "guard" ? "blocked" : "miss";
      return entry;
    }
    if (move === "grapple") {
      def.pinned = true;
      const d2 = Math.max(1, Math.round(att2.strength / 2 + 2));
      def.health = clamp3(def.health - d2, 0, def.max);
      entry.outcome = "pinned";
      entry.damage = d2;
      return entry;
    }
    const d = damageOf(att2, def, move, random());
    def.health = clamp3(def.health - d, 0, def.max);
    def.pinned = false;
    def.braced = false;
    entry.outcome = move === "heavy" ? "heavy hit" : "hit";
    entry.damage = d;
    const aimed = AIMED[move];
    if (aimed && def.health > 0) {
      const injury = { part: aimed.part, kind: INJURIES[aimed.part].kind, days: INJURIES[aimed.part].days };
      def.injuries.push(injury);
      entry.injury = injury;
      also(addCondition(def, aimed.condition, { who: other }));
      return entry;
    }
    if (d >= 12 && def.health > 0) also(addCondition(def, "bleeding", { who: other }));
    if (d >= 14 || def.health > 0 && def.health < def.max * 0.3 && random() < 0.35) {
      const part = PARTS[Math.floor(random() * PARTS.length) % PARTS.length];
      const injury = { part, kind: INJURIES[part].kind, days: INJURIES[part].days };
      def.injuries.push(injury);
      entry.injury = injury;
    }
    return entry;
  }
  function movesFor(you, them, { items = true, allure = false } = {}) {
    return MOVES.filter((m) => {
      if (m.startsWith("allure:")) return !!allure;
      if (m === "pin") return hasCondition(them, "down") && !them.pinned;
      if (m === "throw") return !!them.pinned;
      if (m === "free") return !!you.pinned;
      if (m === "grapple") return !you.pinned;
      if (m === "yield") return !them.kills;
      if (m === "item") return !!items;
      if (m.startsWith("posture:")) return m.slice(8) !== you.posture;
      if (m === "art:rally") return !you.rallied;
      return true;
    });
  }
  function chooseMove(self, foe, random) {
    const hurt = 1 - self.health / self.max;
    const r = random();
    if (self.pinned) return r < 0.7 ? "free" : "strike";
    if (foe && foe.pinned && self.style !== "beast") return r < 0.5 ? "throw" : "strike";
    if (foe && hasCondition(foe, "down") && !foe.pinned && r < 0.3) return self.style === "beast" ? "heavy" : "pin";
    if (self.style !== "beast" && hurt > 0.75 && r < 0.4) return "run";
    if (self.stamina < 18) return r < 0.6 ? "guard" : "strike";
    switch (self.style) {
      case "beast":
        return r < 0.55 ? "strike" : r < 0.85 ? "heavy" : "grapple";
      case "cautious":
        return hurt > 0.4 && r < 0.4 ? "guard" : r < 0.75 ? "strike" : "heavy";
      case "wild":
        return r < 0.5 ? "heavy" : r < 0.8 ? "strike" : "grapple";
      case "cunning":
        return r < 0.2 ? "dodge" : r < 0.3 ? "feint" : r < 0.8 ? "strike" : "heavy";
      default:
        return r < 0.55 ? "strike" : r < 0.8 ? "heavy" : r < 0.9 ? "grapple" : "guard";
    }
  }
  function endOf(you, them, entries) {
    const last = (who, outcome) => entries.some((e) => e.who === who && e.outcome === outcome);
    if (you.health <= 0) return them.kills ? "dead" : "down";
    if (them.health <= 0) return "won";
    if (last("you", "escaped")) return "escaped";
    if (last("them", "escaped")) return "fled";
    if (last("you", "calmed")) return "calmed";
    if (last("you", "yielded")) return "surrendered";
    if (them.style !== "beast" && them.health < them.max * 0.2 && them.temper < 8) return "yielded";
    return null;
  }
  function round2(you, them, move, random, opts = {}) {
    const theirs2 = chooseMove(them, you, random);
    const youFirst = you.stamina + you.skill * 5 + plus(you, "first") + random() * 20 >= them.stamina + them.skill * 5 + plus(them, "first") + random() * 20 || them.pinned;
    const entries = [];
    const told = (e) => {
      entries.push(e);
      for (const x of e.also || []) if (!(x.outcome === "starts" && x.move === e.outcome)) entries.push(x);
      delete e.also;
    };
    const mine = () => told(act(you, them, move, random, { who: "you", heal: opts.heal, liking: opts.liking }));
    const yours2 = () => {
      if (them.distracted) {
        them.distracted = false;
        entries.push({ who: "them", move: "distracted", outcome: "lost", damage: 0, injury: null });
        return;
      }
      told(act(them, you, theirs2, random, { who: "them" }));
    };
    if (them.pinned && youFirst) {
      mine();
      if (them.pinned) {
        them.pinned = false;
        entries.push({ who: "them", move: "pinned", outcome: "struggle", damage: 0, injury: null });
      }
    } else if (youFirst) {
      mine();
      if (!endOf(you, them, entries)) yours2();
    } else {
      yours2();
      if (!endOf(you, them, entries)) mine();
    }
    if (entries.some((e) => e.who === "you" && e.outcome === "caught") && !endOf(you, them, entries)) told(act(them, you, "strike", random, { who: "them" }));
    if (!endOf(you, them, entries)) entries.push(...tick(you, "you"), ...tick(them, "them"));
    return { entries, end: endOf(you, them, entries) };
  }

  // world/crafting.mjs
  var benchHere = (V) => built(V, "workbench") && !baseOf(V).built.workbench.broken;

  // world/reputation.mjs
  var REP_KINDS = ["popularity", "kindness", "meanness", "exhibitionism", "promiscuity", "studiousness", "reservedness"];
  var POPULATIONS = ["student", "townie", "faculty"];
  var TIERS = [
    { id: "unknown", from: -Infinity, label: "unknown" },
    { id: "talked", from: 100, label: "talked about" },
    { id: "known", from: 300, label: "known for it" },
    { id: "notorious", from: 600, label: "notorious" }
  ];
  var SPIN_KEY = "obscuraSpin";
  var safe9 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var tierOf = (value) => TIERS.reduce((t, x) => (Number(value) || 0) >= x.from ? x : t, TIERS[0]);
  var tierIndex = (tier) => TIERS.findIndex((t) => t.id === (tier && tier.id));
  function spinOf(V, kind) {
    const s = V && V[SPIN_KEY] && V[SPIN_KEY][kind];
    if (!s) return 0;
    const weeks = Math.max(0, ((Number(V.gameday) || 0) - (Number(s.day) || 0)) / 7);
    return Math.round((Number(s.amount) || 0) * 0.5 ** weeks);
  }
  var isMasked = (V, setup) => !!safe9(() => setup.pc().is_anonymous(), safe9(() => V.pc.is_anonymous(), false));
  function standingOf(V = {}, setup = {}) {
    const masked = isMasked(V, setup);
    const kinds = {};
    for (const kind of REP_KINDS) {
      const row = {};
      let top = null;
      for (const pop of POPULATIONS) {
        const base = Number(safe9(() => V.reputation[kind][pop], 0)) || 0;
        const value = masked ? 0 : base + spinOf(V, kind);
        row[pop] = { value, tier: tierOf(value) };
        if (!top || value > top.value) top = { pop, value, tier: tierOf(value) };
      }
      row.top = top;
      kinds[kind] = row;
    }
    return { masked, kinds };
  }

  // world/performing.mjs
  var PERFORM_WHERE = ["food", "gathering", "entertainment", "outdoors"];
  var PERFORMED_KEY = "obscuraPerformed";
  var safe10 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var today3 = (V) => Number(V && V.gameday) || 0;
  var performedHere = (V) => {
    const p = V && V[PERFORMED_KEY];
    return !!p && p.day === today3(V) && (p.places || []).includes(V.location);
  };
  function performHere(V, setup, place) {
    if (!place || !PERFORM_WHERE.includes(place.kind)) return false;
    if (place.kind === "outdoors" && safe10(() => setup.ob_weather_is_wet(), false)) return false;
    return !performedHere(V);
  }

  // world/photography.mjs
  var CLIENT_WHERE = ["learning", "gathering"];
  var safe11 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var cameraOf = (setup) => safe11(() => setup.ob_creating.best_camera(), null);
  var clientsHere = (setup, place) => !!place && CLIENT_WHERE.includes(place.kind) && !!cameraOf(setup);

  // world/goods.mjs
  var GOODS_KEY = "obscuraGoods";
  var role = (id, what, type, item) => ({ id, what, type, item });
  var MENU_ROLES = [
    role(1, "a filling hot meal", "food", "shepherd's pie"),
    role(2, "a hearty stew or soup", "food", "spicy chili"),
    role(3, "roast or fried meat", "food", "pork chop"),
    role(4, "a fish dish", "food", "fish taco"),
    role(5, "bread with something on or in it", "food", "sandwich"),
    role(6, "a light meal", "food", "salad"),
    role(7, "a big breakfast", "food", "full breakfast"),
    role(8, "a vegetable dish", "food", "ratatouille"),
    role(9, "a fine, costly dish", "food", "steak"),
    role(10, "a sweet treat", "food", "slice of apple pie"),
    role(11, "a cheap snack", "food", "pretzels"),
    role(12, "water", "food", "cup of water"),
    role(13, "a hot drink that wakes you up", "food", "cup of coffee"),
    role(14, "a soothing hot drink", "food", "hot chocolate"),
    role(15, "a sweet cold drink", "food", "cup of fruit punch"),
    role(16, "a mild alcoholic drink", "alcohol", "beer"),
    role(17, "wine", "alcohol", "wine"),
    role(18, "a strong spirit", "alcohol", "rum")
  ];
  var SHOP_ROLES = {
    food: [
      role(19, "a travel snack", "food", "granola bar"),
      role(20, "a filling ration", "food", "ham paste and crackers"),
      role(21, "nuts or seeds", "food", "bag of mixed nuts"),
      role(22, "fresh fruit", "food", "fruit"),
      role(23, "biscuits or cookies", "food", "bag of cookies"),
      role(24, "something sweet", "food", "candy bar"),
      role(25, "a pastry", "food", "chocolate croissant"),
      role(26, "a sweet bun", "food", "melonpan"),
      role(27, "crackers", "food", "bag of rice crackers"),
      role(28, "bottled water", "food", "bottle of water"),
      role(29, "a drink that keeps you awake", "food", "can of energy drink")
    ],
    clothes: [
      role(30, "a shirt", "clothes", "T-shirt"),
      role(31, "trousers", "clothes", "Plain Pants"),
      role(32, "sturdy work trousers", "clothes", "Cargo Pants"),
      role(33, "a dress", "clothes", "Sundress"),
      role(34, "a coat or jacket", "clothes", "Rustic Jacket"),
      role(35, "a warm hooded top", "clothes", "Warm Hoodie"),
      role(36, "plain shoes", "clothes", "Flats"),
      role(37, "sturdy boots", "clothes", "Work Boots"),
      role(38, "sandals", "clothes", "Sandals"),
      role(39, "a hat", "clothes", "Flat Cap"),
      role(40, "a bag", "clothes", "Messenger Bag")
    ],
    goods: [
      { ...role(41, "a better bed", "home", "bed"), slot: "bed", rest: 120, price: 600 },
      { ...role(42, "a fine bed", "home", "bed"), slot: "bed", rest: 130, price: 1200 },
      { ...role(43, "the best bed there is", "home", "bed"), slot: "bed", rest: 150, price: 3e3 },
      { ...role(44, "a painting for the wall", "home", "wall"), slot: "wall", relax: 1, price: 120 },
      { ...role(45, "a portrait for the wall", "home", "wall"), slot: "wall", relax: 1, price: 80 },
      { ...role(46, "a lamp or a light", "home", "light"), slot: "light", study: 1.25, price: 40 },
      { ...role(47, "a fine lamp", "home", "light"), slot: "light", study: 1.4, price: 150 },
      { ...role(48, "a chair, a stool or a bench", "home", "seat"), slot: "seat", relax: 1, price: 60 },
      { ...role(49, "a fine seat", "home", "seat"), slot: "seat", relax: 2, price: 250 }
    ]
  };
  var ARMS_ROLES = [
    { ...role(50, "a knife or a dagger", "arms", "weapon"), slot: "weapon", damage: 4, reach: 0, price: 40 },
    { ...role(51, "a club, a cudgel or a staff", "arms", "weapon"), slot: "weapon", damage: 6, reach: 1, price: 60 },
    { ...role(52, "a spear or a long-hafted weapon", "arms", "weapon"), slot: "weapon", damage: 7, reach: 2, price: 150 },
    { ...role(53, "a sword or a long blade", "arms", "weapon"), slot: "weapon", damage: 8, reach: 1, price: 220 },
    { ...role(54, "a heavy weapon: an axe, a hammer or a mace", "arms", "weapon"), slot: "weapon", damage: 10, reach: 1, price: 320 },
    { ...role(55, "light armour: padding or leather", "arms", "armour"), slot: "armour", protection: 2, price: 90 },
    { ...role(56, "medium armour: mail or scale", "arms", "armour"), slot: "armour", protection: 4, price: 350 },
    { ...role(57, "heavy armour: plate", "arms", "armour"), slot: "armour", protection: 6, price: 900 },
    { ...role(58, "bandages, salves or a healing draught", "arms", "bandages"), slot: "bandages", bandages: 2, price: 15 }
  ];
  var ARMS_IDS = new Set(ARMS_ROLES.map((r) => r.id));
  var GIFT_ROLES = [
    { ...role(60, "flowers or a potted plant", "gift", "plant"), name: "Flowers in a pot", price: 15 },
    { ...role(61, "a soft blanket", "gift", "fleece blanket"), name: "A soft blanket", price: 40 },
    { ...role(62, "a cushion", "gift", "throw pillow"), name: "A cushion", price: 30 },
    { ...role(63, "a reading lamp", "gift", "reading lamp"), name: "A reading lamp", price: 60 },
    { ...role(64, "a small painting", "gift", "landscape art"), name: "A small painting", price: 80 },
    { ...role(65, "a soft toy", "gift", "plushie collection"), name: "A soft toy", price: 12 },
    { ...role(66, "a charm on a cord", "gift", "Leather String Necklace With Charm"), name: "A charm on a cord", price: 24 },
    { ...role(67, "a pearl necklace", "gift", "Pearl Necklace"), name: "A pearl necklace", price: 200 },
    { ...role(68, "a ring", "gift", "Solid Ring"), name: "A plain ring", price: 120 },
    { ...role(69, "a velvet choker", "gift", "Velvet Choker"), name: "A velvet choker", price: 39 }
  ];
  var ROLES = [...MENU_ROLES, ...SHOP_ROLES.food, ...SHOP_ROLES.clothes, ...SHOP_ROLES.goods];
  var ROLE = new Map([...ROLES, ...ARMS_ROLES].map((r) => [r.id, r]));
  var SELLS = ["food", "clothes", "goods"];
  var SELLS_ARMED = [...SELLS, "arms"];
  var MENU_IDS = new Set(MENU_ROLES.map((r) => r.id));
  var SHOP_IDS = new Set(SELLS.flatMap((s) => SHOP_ROLES[s].map((r) => r.id)));
  var SHOP_IDS_ARMED = /* @__PURE__ */ new Set([...SHOP_IDS, ...ARMS_IDS]);
  var TRADE_OF = new Map([...SELLS.flatMap((s) => SHOP_ROLES[s].map((r) => [r.id, s])), ...ARMS_ROLES.map((r) => [r.id, "arms"])]);
  var STOP = /* @__PURE__ */ new Set([
    "a",
    "an",
    "the",
    "or",
    "and",
    "of",
    "on",
    "in",
    "it",
    "with",
    "for",
    "that",
    "you",
    "up",
    "there",
    "is",
    "something",
    "to",
    "keep",
    "home"
  ]);
  var wordsOf = (s) => String(s || "").toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/).filter((w) => w && !STOP.has(w));
  var GLOSS_WORDS = [...ROLES, ...ARMS_ROLES].map((r) => [r.id, wordsOf(r.what)]);
  var FALLBACK_MENU = [
    ["Hot meal", 1],
    ["Stew", 2],
    ["Bread and filling", 5],
    ["Something sweet", 10],
    ["Water", 12],
    ["Hot drink", 13],
    ["Strong drink", 18]
  ];
  var FALLBACK_SHOP = {
    food: [["Travel biscuits", 19], ["Nuts", 21], ["Fruit", 22], ["Something sweet", 24], ["Water", 28]],
    clothes: [["Shirt", 30], ["Trousers", 31], ["Coat", 34], ["Shoes", 36], ["Boots", 37], ["Hat", 39]],
    goods: [["A better bed", 41], ["A fine bed", 42], ["A painting", 44], ["A lamp", 46], ["A stool", 48]],
    arms: [["A knife", 50], ["A cudgel", 51], ["A spear", 52], ["A blade", 53], ["A padded jacket", 55], ["A mail shirt", 56], ["Bandages", 58]]
  };
  var ARMS_WORDS = /smith|forge|armou?r|weapon|blade|sword|steel|anvil|quartermaster|outfitter|bowyer|fletcher|cutler|arsenal|arms\b/i;
  var CLOTHES_WORDS = /cloth|tailor|dress|wear|boot|shoe|cobbler|\bhat|rag|silk|weav|thread|garment|coat|stitch|linen|wool|leather|fashion|apparel|boutique|seam|needle|loom|\bfur|hide/i;
  var FOOD_WORDS = /bak|bread|market|grocer|fish|meat|butcher|stall|pantry|food|fruit|cheese|provision|larder|deli|spice|mill|grain|sweet|candy|confection|salt|smok|cellar|granary|harvest|produce/i;
  function sellsByName(name, { combat = false } = {}) {
    if (combat && ARMS_WORDS.test(name)) return "arms";
    if (CLOTHES_WORDS.test(name)) return "clothes";
    if (FOOD_WORDS.test(name)) return "food";
    return "goods";
  }
  function fallbackFor(place, { combat = false } = {}) {
    const listOf = (pairs) => pairs.map(([name, id]) => ({ name, role: id }));
    if (place && place.kind === "food") return { sells: "menu", items: listOf(FALLBACK_MENU) };
    const sells = sellsByName(place && place.name || "", { combat });
    return { sells, items: listOf(FALLBACK_SHOP[sells]) };
  }
  function ownGoodsFor(V, place) {
    const own = V && V[GOODS_KEY] && V[GOODS_KEY].places && place && V[GOODS_KEY].places[place.key];
    if (own && Array.isArray(own.items) && own.items.length) return own;
    return fallbackFor(place, { combat: !!systemsOf(V).combat });
  }
  function goodsFor(V, place) {
    const entry = ownGoodsFor(V, place);
    return place && place.key && furnitureSeller(V) === place.key ? { ...entry, furniture: true } : entry;
  }
  var FURNITURE_KEY = "JTUlt";
  var FURNITURE_WORDS = /furnitur|furnish|\bbeds?\b|carpent|joiner|cabinet|upholster|housewares?|homewares?|home goods|\bchairs?\b|\bsofas?\b|\bcouch/i;
  function furnitureSeller(V) {
    const places = V && V[GEO_KEY] && V[GEO_KEY].places;
    if (!places || !Object.keys(places).length) return FURNITURE_KEY;
    const shops = Object.entries(places).filter(([, p]) => p && p.kind === "shop").map(([key, p]) => ({ key, ...p }));
    const goods = (p) => ownGoodsFor(V, p).sells === "goods";
    const pick = shops.find((p) => FURNITURE_WORDS.test(String(p.name || ""))) || shops.find((p) => p.key === FURNITURE_KEY && goods(p)) || [...shops].reverse().find(goods) || shops.find((p) => p.key === FURNITURE_KEY) || shops[shops.length - 1];
    return pick ? pick.key : null;
  }

  // world/modelling.mjs
  var DONE_KEY = "obscuraModelled";
  var safe12 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var today4 = (V) => Number(V && V.gameday) || 0;
  var whereOf = (V, setup, place) => {
    if (!place) return null;
    if (place.kind === "learning") return "class";
    if (place.kind === "shop" && safe12(() => goodsFor(V, { ...place, key: place.key || V && V.location }).sells, "") === "clothes") return "shop";
    return null;
  };
  var doneHere = (V) => {
    const d = V && V[DONE_KEY];
    return !!d && d.day === today4(V) && (d.places || []).includes(V.location);
  };
  var modelHere = (V, setup, place) => !!whereOf(V, setup, place) && !doneHere(V);

  // world/artmodel.mjs
  var DONE_KEY2 = "obscuraArtModelled";
  var today5 = (V) => Number(V && V.gameday) || 0;
  var keyOf = (V, place) => place && place.key || V && V.location || "";
  function sitHere(V, setup, place) {
    if (!place || place.kind !== "learning" || !setup || !setup.ob_events) return false;
    const d = V && V[DONE_KEY2];
    return !(d && d.day === today5(V) && d.place === keyOf(V, place));
  }

  // world/observatory.mjs
  var OBSERVATORY = "Observatory";
  var DONE_KEY3 = "obscuraObservatoryNight";
  var NAME = /\b(observatory|planetarium|telescope|star ?tower)\b/i;
  var today6 = (V) => Number(V && V.gameday) || 0;
  var keyOf2 = (V, place) => place && place.key || V && V.location || "";
  function isObservatory(place, key) {
    if (!place) return false;
    if (key === OBSERVATORY) return true;
    return place.kind === "learning" && NAME.test(String(place.name || ""));
  }
  var nightHours = (V) => {
    const h = Number(V && V.hour);
    return h >= 3 && h < 5;
  };
  function watchHere(V, setup, place) {
    if (!setup || !setup.ob_events || !isObservatory(place, keyOf2(V, place)) || !nightHours(V)) return false;
    const d = V && V[DONE_KEY3];
    return !(d && d.day === today6(V));
  }
  var showHours = (V) => {
    const h = Number(V && V.hour);
    return h >= 10 && h < 22;
  };
  var showHere = (V, setup, place) => !!setup && !!setup.ob_events && isObservatory(place, keyOf2(V, place)) && showHours(V);

  // world/cinema.mjs
  var CINEMA_KEY = "Cinema";
  var CINEMA_WORDS = /\b(cinemas?|cinema(?:tograph)?|movies?|movie ?house|picture ?(?:house|palace)|pictures|picturehouse|films?|flicks|multiplex|drive-?in|screens?|nickelodeon)\b/i;
  var safe13 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var isCinema = (place, key) => !!place && place.kind === "entertainment" && ((key || place.key) === CINEMA_KEY || CINEMA_WORDS.test(String(place.name || "")));
  var filmHere = (V, setup, place) => isCinema(place, place && place.key || V && V.location) && !safe13(() => setup.ob_is_closed(place && place.key || V.location), false);

  // world/dining.mjs
  var DINING_KEY = "ChamberlainHallInterior";
  var DINING_WORDS = /\b(dining|canteen|mess|refectory|cafeteria|commissary|hall)\b/i;
  var safe14 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  function diningKey(geo) {
    const places = geo && geo.places || {};
    if (places[DINING_KEY] && places[DINING_KEY].kind === "food") return DINING_KEY;
    const named = Object.entries(places).filter(([, p]) => p && p.kind === "food" && DINING_WORDS.test(String(p.name || ""))).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)[0];
    return named ? named[0] : null;
  }
  var eatHere = (V, setup, place) => !!place && place.kind === "food" && (place.key || V && V.location) === safe14(() => diningKey(geoOf(V, setup)), null);

  // world/actions.mjs
  var ACTIONS_BY_KIND = {
    home: ["sleep", "nap", "basin", "makeup", "stores", "make", "bench", "write", "cookcatch", "feedhens", "study", "homework", "family", "pregtest"],
    lodging: ["rentbed", "rest", "holiday"],
    privy: ["privy", "pregtest"],
    bath: ["wash", "makeup"],
    food: ["menu", "dininghall", "drink", "gamble", "poker", "perform", "sellcatch"],
    shop: ["wares", "model"],
    learning: ["study", "homework", "make", "write", "clients", "model", "artmodel", "observatory", "planetarium"],
    training: ["train", "cardio", "spar", "signup"],
    healer: ["healer", "mend", "potions", "tonic", ...CLINIC.map((r) => r.id)],
    entertainment: ["fun", "film", "dance", "drink", "gamble", "poker", "perform"],
    gathering: ["company", "poker", "perform", "clients"],
    outdoors: ["sit", "forage", "fish", "perform"]
  };
  var ACTIONS = {
    sleep: { label: "Sleep" },
    nap: { label: "Nap for an hour", minutes: 60 },
    basin: { label: "Wash at the basin", minutes: 10 },
    stores: { label: "Eat from your stores", screen: "stores" },
    // v62: the engine's makeup, once you own some (world/makeup.mjs)
    // v62: a game where people drink, gather or are entertained, with someone here to ask (world/strippoker.mjs)
    poker: { label: "Play strip poker", when: (V, setup, place) => !!place && POKER_WHERE.includes(place.kind) && peopleHere(V).length > 0 && !!setup && typeof setup.ob_poker_open === "function" },
    // v75: a test you carry, taken at home or in a privy, on the original's own page (world/pregnancy.mjs)
    pregtest: { label: "Take one of your pregnancy tests", when: (V, setup) => pregnancyOn(V) && !!setup && carriesTest(setup) },
    // v75: the healers' rows, as the original's clinic has them, each opening its page; the pages take their own prices
    ...Object.fromEntries(CLINIC.map((r) => [r.id, { label: r.label, clinic: true, when: (V, setup) => !!setup && r.when(V, setup) }])),
    // v75: an hour with the children you raise (world/family.mjs)
    family: { label: "Spend time with your children", minutes: 60, when: (V, setup) => childrenOn(V) && atHome(V, setup).length > 0 },
    // v63: a table against the house (world/gambling.mjs)
    gamble: { label: "Try your luck at the tables", screen: "gambling" },
    // v95: a meal in the world's dining hall, sat down to as the original's menu does (world/dining.mjs)
    dininghall: { label: "Eat in the dining hall", when: (V, setup, place) => eatHere(V, setup, place) },
    // v91: sitting for the drawing class where the institution is, the original's own sittings (world/artmodel.mjs)
    artmodel: { label: "Sit for the drawing class", when: (V, setup, place) => sitHere(V, setup, place) },
    // v127: the team sign-up desk, the original's own, while the world keeps its sports (world/sports.mjs)
    signup: { label: "Visit the team sign-up desk", when: (V) => systemsOf(V).sports },
    // v114: a night's work beside the astronomer, the original's own nights (world/observatory.mjs)
    observatory: { label: "Help the astronomer log the night sky", when: (V, setup, place) => watchHere(V, setup, place) },
    // v137: a show in the planetarium, in the day (world/observatory.mjs)
    planetarium: { label: "Watch a show in the planetarium", price: 6, when: (V, setup, place) => showHere(V, setup, place) },
    // v65: modelling by choice (world/modelling.mjs)
    model: { label: "Model for pay", screen: "model", when: (V, setup, place) => modelHere(V, setup, place) },
    // v65: photography for the engine's own clients (world/photography.mjs)
    clients: { label: "See your clients", screen: "clients", when: (V, setup, place) => clientsHere(setup, place) },
    // v64: a crowd to play to (world/performing.mjs)
    perform: { label: "Perform for an hour", screen: "perform", when: (V, setup, place) => performHere(V, setup, place) },
    // v64: making and brewing at the workbench (world/crafting.mjs)
    bench: { label: "Work at the bench", screen: "bench", when: (V) => benchHere(V) },
    // v64: a life out of doors (world/wilds.mjs)
    forage: { label: "Forage for an hour", minutes: 60 },
    fish: { label: "Fish for an hour", minutes: 60, when: (V, setup, place) => !!place && place.kind === "outdoors" && hasRod(V) && byWater(place, place.key || V && V.location) },
    sellcatch: { label: "Sell your catch", when: (V) => satchelOf(V).fish > 0 },
    cookcatch: { label: "Cook your catch", minutes: 30, when: (V) => satchelOf(V).fish > 0 },
    feedhens: { label: "Feed the hens", minutes: 10, when: (V) => coopWorking(V) && !fedToday(V) },
    // v63: books of the engine's own, written a sitting at a time (world/books.mjs)
    write: { label: "Write", screen: "books", when: (V, setup) => !!setup && !!setup.ob_creating && !!setup.ob_creating.bookTypes },
    // v62: art of the engine's own, something new or a piece you began (world/making.mjs)
    make: { label: "Make something", screen: "making", when: (V, setup) => !!setup && canMake(V, setup) },
    makeup: { label: "Do your makeup", screen: "makeup", when: (V) => !!V && !!V.makeup && typeof V.makeup === "object" && Object.keys(V.makeup).length > 0 },
    rentbed: { label: "Rent a bed for the night", price: 30 },
    rest: { label: "Rest a while", minutes: 60 },
    privy: { label: "Relieve yourself", minutes: 5 },
    wash: { label: "Wash", minutes: 20, price: 5 },
    menu: { label: "See what they serve", screen: "menu" },
    wares: { label: "See what they sell", screen: "wares" },
    // v58: what the healers brew (world/potions.mjs)
    potions: { label: "See what they brew", screen: "potions" },
    // v59: recovery that costs something (world/strain.mjs)
    tonic: { label: "Something for your nerves", minutes: 10, price: 25, when: (V) => !V.obscuraStrain || V.obscuraStrain.tonicDay !== (Number(V.gameday) || 0) },
    drink: { label: "Drink the night away", minutes: 120, price: 20, when: (V) => {
      if (V.hour === void 0 || V.hour === null || V.hour === "") return false;
      const h = Number(V.hour) || 0;
      return h >= 20 || h < 3;
    } },
    holiday: { label: "Take two days away", minutes: 2880, price: 140 },
    healer: { label: "Be seen to", minutes: 30, price: 25 },
    fun: { label: "Spend an hour here", minutes: 60, price: 12 },
    // v142: a film at the world's cinema, the original's own pages (world/cinema.mjs)
    film: { label: "Catch a film", price: 7, when: (V, setup, place) => filmHere(V, setup, place) },
    company: { label: "Spend time among people", minutes: 60 },
    sit: { label: "Sit a while", minutes: 30 },
    study: { label: "Study for an hour" },
    // only with homework set (the engine's own check)
    homework: {
      label: "Do homework for an hour",
      when: (V, setup) => {
        try {
          return !!(setup && setup.School && setup.School.has_homework());
        } catch {
          return false;
        }
      }
    },
    // v62: strength or stamina, by the engine's own fitness (world/study.mjs)
    train: { label: "Build your strength for an hour" },
    cardio: { label: "Build your stamina for an hour" },
    dance: { label: "Dance for an hour" },
    // v44: a world where people fight (world/combat.mjs): wounds mended for what
    // they cost, sparring, and a purse where fights are watched
    mend: {
      label: "Have your wounds seen to",
      minutes: 60,
      priceOf: (V, setup) => woundsPrice(setup),
      when: (V, setup) => fightsIn(V, setup) && typeof setup.ob_fight_mend === "function" && woundsPrice(setup) > 0
    },
    spar: {
      label: "Spar for an hour",
      minutes: 60,
      when: (V, setup) => fightsIn(V, setup) && typeof setup.ob_fight_spar === "function"
    },
    purse: {
      label: "Fight for a purse",
      when: (V, setup, place) => !!(place && place.fights) && !!systemsOf(V).combat && !!setup && typeof setup.ob_fight_purse === "function"
    }
  };
  function fightsIn(V, setup) {
    return !!systemsOf(V).combat && !!setup && typeof setup.ob_fight_start === "function";
  }
  function woundsPrice(setup) {
    try {
      return Math.max(0, Number(setup.ob_fight_mend_price()) || 0);
    } catch {
      return 0;
    }
  }

  // world/gambling.mjs
  var GAMBLE_KEY = "obscuraGambling";
  var STAKES = [5, 20, 50];
  var NIGHT_LIMIT = 200;
  var GAMES = {
    dice: { label: "Dice", says: "Two dice each, high total wins, ties go to the house. A win pays six to five; you win a little under half the time.", pays: 1.2 },
    cards: { label: "High card", says: "A card each, high card wins, ties go to the house. A win pays even; you win a little under half the time.", pays: 1 }
  };
  var money2 = (V) => Number(V && V.pcmoney) || 0;
  var today7 = (V) => Number(V && V.gameday) || 0;
  var CARD = ["a two", "a three", "a four", "a five", "a six", "a seven", "an eight", "a nine", "a ten", "a jack", "a queen", "a king", "an ace"];
  function lostTonight(V) {
    const g = V && V[GAMBLE_KEY];
    return g && g.day === today7(V) ? Math.max(0, Number(g.lost) || 0) : 0;
  }
  function playRound(V, game, stake2, rng = Math.random) {
    const G = GAMES[game];
    const n = Number(stake2) || 0;
    if (!G || !STAKES.includes(n)) return { refused: true, line: "That is not a game here." };
    if (money2(V) < n) return { refused: true, line: "You do not have that much on you." };
    if (lostTonight(V) + n > NIGHT_LIMIT) return { refused: true, line: "You have lost enough for one night. The table will take your money again tomorrow." };
    let mine;
    let theirs2;
    let said;
    if (game === "dice") {
      const d = () => 1 + Math.floor(rng() * 6);
      const a = [d(), d()];
      const b = [d(), d()];
      mine = a[0] + a[1];
      theirs2 = b[0] + b[1];
      said = `You roll ${a[0]} and ${a[1]}; the house rolls ${b[0]} and ${b[1]}.`;
    } else {
      mine = Math.floor(rng() * 13);
      theirs2 = Math.floor(rng() * 13);
      said = `You draw ${CARD[mine]}; the house draws ${CARD[theirs2]}.`;
    }
    const g = V[GAMBLE_KEY] && V[GAMBLE_KEY].day === today7(V) ? V[GAMBLE_KEY] : V[GAMBLE_KEY] = { day: today7(V), lost: 0 };
    if (mine > theirs2) {
      const win = Math.round(n * G.pays);
      V.pcmoney = money2(V) + win;
      ledgerAdd(V, { amount: win, kind: "other", what: `winnings at ${G.label.toLowerCase()}` });
      g.lost = Math.max(0, (Number(g.lost) || 0) - win);
      return { won: true, paid: win, line: `${said} You win $${win}.` };
    }
    V.pcmoney = Math.max(0, money2(V) - n);
    ledgerAdd(V, { amount: -n, kind: "other", what: `losses at ${G.label.toLowerCase()}` });
    g.lost = (Number(g.lost) || 0) + n;
    return { won: false, paid: -n, line: `${said} ${mine === theirs2 ? "A tie, and ties go to the house." : "The house wins."} You lose $${n}.` };
  }

  // world/intimacy.mjs
  var safe15 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var ROUGHNESS = { gentle: -1, teasing: 0, eager: 0, rough: 1 };
  var PACE_OF_TONE = { teasing: "slow", eager: "quick" };
  var toneOf = (enc) => enc && TONES.includes(enc.obscuraTone) ? enc.obscuraTone : null;
  var paceOf = (enc) => enc && Object.prototype.hasOwnProperty.call(PACES, enc.obscuraPace) ? enc.obscuraPace : "steady";
  function setPace(enc, pace) {
    if (!enc || !Object.prototype.hasOwnProperty.call(PACES, pace)) return null;
    enc.obscuraPace = pace;
    return pace;
  }
  function setTone(enc, pc, partner, tone) {
    if (!enc || !TONES.includes(tone)) return null;
    const level2 = ROUGHNESS[tone];
    if (level2) {
      safe15(() => pc.request_roughness(level2, partner), null);
      if (enc.roughness_level !== level2) return { tone: toneOf(enc), pace: paceOf(enc), refused: true };
    } else if (enc.roughness_level) {
      enc.roughness_level = 0;
    }
    enc.obscuraTone = tone;
    if (PACE_OF_TONE[tone]) enc.obscuraPace = PACE_OF_TONE[tone];
    return { tone, pace: paceOf(enc), refused: false };
  }

  // world/notices.mjs
  var ON_BOARD = 3;
  var VENTURES_ON_BOARD = 2;
  var BACK_PRICE = 40;
  var STAKES2 = [100, 250, 500];
  var SEED_PROPOSALS = [
    { key: "seed:guards", title: "More guards on the streets", measure: "order", way: 1 },
    { key: "seed:curfew", title: "A curfew after dark", measure: "order", way: 1 },
    { key: "seed:fees", title: "Lower the market fees", measure: "money", way: -1 },
    { key: "seed:drink", title: "A tax on drink", measure: "money", way: 1 },
    { key: "seed:bathing", title: "Bathing allowed in the open", measure: "openness", way: 1 },
    { key: "seed:cover", title: "Cover up in public", measure: "openness", way: -1 }
  ];
  var SEED_VENTURES = [
    { key: "seed:tavern", title: "a new tavern" },
    { key: "seed:bathhouse", title: "a bathhouse" },
    { key: "seed:stable", title: "a stable for hire" },
    { key: "seed:printer", title: "a printer's shop" }
  ];
  var WAYS = {
    order: { 1: "the law holds harder", "-1": "the law eases off" },
    money: { 1: "everything costs more, and work pays more", "-1": "everything costs less, and work pays less" },
    openness: { 1: "people let more pass", "-1": "people mind more what they see" }
  };
  var tiltWords = (p) => `If it passes: ${WAYS[p.measure][p.way]}.`;
  var safe16 = (fn, fallback) => {
    try {
      const v = fn();
      return v === void 0 || v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };
  var weekOf = (V) => Math.floor((Number(V && V.gameday) || 0) / 7);
  var hash = (s) => {
    let h = 2166136261;
    for (const ch of String(s)) {
      h ^= ch.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };
  var grown = (V, task) => (Array.isArray(V && V.obscuraGrowth) ? V.obscuraGrowth : []).filter((e) => e && e.task === task && typeof e.key === "string");
  function proposalsOf(V, setup) {
    const table = safe16(() => setup.ob_petitions.db, {}) || {};
    const own = grown(V, "petition").map((e) => {
      const h = hash(e.key);
      const rec = table[e.key] || {};
      return { key: e.key, title: String(rec.title || e.fields && e.fields.title || e.key), measure: MEASURES[h % 3], way: (h >> 3) % 2 ? 1 : -1 };
    });
    return [...own, ...SEED_PROPOSALS];
  }
  function venturesOf(V) {
    return [...grown(V, "business").map((e) => ({ key: e.key, title: e.key })), ...SEED_VENTURES];
  }
  function boardOf(V, setup) {
    const d = driftOf(V);
    const decided = new Set((d.decided || []).map((x) => x.key));
    const proposals = proposalsOf(V, setup).filter((p) => !decided.has(p.key)).slice(0, ON_BOARD);
    const staked = new Set((d.stakes || []).map((s) => s.key));
    const ventures = venturesOf(V).filter((v) => !staked.has(v.key)).slice(0, VENTURES_ON_BOARD);
    return { proposals, ventures };
  }
  function backProposal(V, setup, key, way) {
    const d = driftOf(V);
    d.backed = d.backed || {};
    const p = boardOf(V, setup).proposals.find((x) => x.key === key);
    if (!p || d.backed[key] != null) return { ok: false, line: "You have already had your say on that." };
    if ((Number(V.pcmoney) || 0) < BACK_PRICE) return { ok: false, line: `It takes $${BACK_PRICE} to be heard.` };
    V.pcmoney = (Number(V.pcmoney) || 0) - BACK_PRICE;
    ledgerAdd(V, { amount: -BACK_PRICE, kind: "projects", what: `${way > 0 ? "backing" : "speaking against"} ${p.title}` });
    const charmed = !!safe16(() => setup.pc().skillcheck("Charisma", 3), false);
    d.backed[key] = (way > 0 ? 1 : -1) * (charmed ? 30 : 15);
    return { ok: true, charmed, line: `You put money and your name ${way > 0 ? "behind" : "against"} it${charmed ? ", and people listen" : ""}.` };
  }
  function stake(V, key, amount) {
    const d = driftOf(V);
    const n = Math.round(Number(amount) || 0);
    if (!STAKES2.includes(n)) return { ok: false, line: "That is not a stake they take." };
    if (!venturesOf(V).some((v) => v.key === key) || (d.stakes || []).some((s) => s.key === key)) return { ok: false, line: "You already have a stake in that." };
    if ((Number(V.pcmoney) || 0) < n) return { ok: false, line: `You do not have $${n} to put in.` };
    V.pcmoney = (Number(V.pcmoney) || 0) - n;
    ledgerAdd(V, { amount: -n, kind: "projects", what: `a stake in ${venturesOf(V).find((v) => v.key === key).title}` });
    d.stakes = [...d.stakes || [], { key, amount: n, since: weekOf(V), failed: null, paid: 0 }];
    return { ok: true, line: `You put in $${n}. Each week it should pay you an eighth of that, if it holds.` };
  }
  function turnWeek(V, setup, { rng = Math.random, danger: danger2 = 0 } = {}) {
    const d = driftOf(V);
    const now = weekOf(V);
    const told = [];
    while ((Number(d.week) || 0) < now) {
      const week = Number(d.week) || 0;
      for (const p of boardOf(V, setup).proposals) {
        const support = 50 + (Number((d.backed || {})[p.key]) || 0) + (rng() * 40 - 20);
        const passed = support >= 50;
        if (passed) tilt(V, p.measure, 15 * p.way);
        d.decided = [...d.decided || [], { key: p.key, title: p.title, passed, measure: p.measure, way: p.way, week }].slice(-24);
        told.push({ what: "decided", title: p.title, passed });
      }
      d.backed = {};
      for (const s of d.stakes || []) {
        if (s.failed != null) continue;
        const fail = 0.08 + Math.max(0, -(Number(d.money) || 0)) / 500 + 0.02 * Math.max(0, Number(danger2) || 0);
        if (rng() < fail) {
          s.failed = week;
          told.push({ what: "failed", key: s.key, amount: s.amount });
          continue;
        }
        const pay = Math.max(1, Math.round(s.amount / 8 * moneyFactor(V)));
        V.pcmoney = (Number(V.pcmoney) || 0) + pay;
        s.paid = (Number(s.paid) || 0) + pay;
        ledgerAdd(V, { amount: pay, kind: "projects", what: "a share of a venture" });
        told.push({ what: "paid", key: s.key, amount: pay });
      }
      const heat = Number(safe16(() => heatOf(V).total, 0)) || 0;
      if (heat > 0) tilt(V, "order", Math.min(5, Math.round(heat / 20)));
      if (tierIndex(safe16(() => standingOf(V, setup).kinds.exhibitionism.top.tier, null)) >= 2) tilt(V, "openness", 2);
      d.week = week + 1;
    }
    return told;
  }
  return __toCommonJS(engine_entry_exports);
})();

const defaultCity=document.documentElement.style.getPropertyValue('--city')
const root=document.querySelector('main'),box=document.querySelector('dialog')
const storeKey='obscura.crimson.1'
const base={id:'red',name:'Redwater',story:'A late train, an apartment above the canal and a diner short of hands. Ask at the counter for an evening shift.',places:[
{name:'Canal Apartment',x:22,y:26,description:'The last of the rain taps against the kitchen window. A red sign flickers on across the canal. Someone has taped a handwritten note beneath it. Evening help wanted.',act:'Sleep'},
{name:'Ruby Diner',x:78,y:46,description:'A pot of coffee sits on the warmer. The chalkboard lists dinner hours from five to eleven and an opening on the evening shift.',act:'Work'},
{name:'West Station',x:26,y:76,description:'A train pulls out just as you reach the platform. A vending machine hums beside the ticket gate.',act:'Shop'},
{name:'Glasshouse Park',x:51,y:19,description:'Rainwater collects in a cracked stone basin beneath the old greenhouse. Footpaths wind toward the canal.',act:'Park'},
{name:'Southside Gym',x:78,y:79,description:'A timer buzzes beside the boxing ring. The free weights are open.',act:'Gym'},
{name:'Lantern Library',x:48,y:54,description:'A reading lamp burns over a pile of local histories. Someone has left a sketchbook on the windowsill.',act:'Library'},
{name:'Nightshade',x:12,y:51,description:'A mirror runs along the dance floor. A staff notice lists the late shift.',act:'Club'},
{name:'Harbor Clinic',x:53,y:86,description:'A nurse sorts the day’s appointment cards. There is a bowl of free condoms at reception.',act:'Clinic'}],people:[{name:'Rin',age:28,at:1},{name:'Sol',age:31,at:2},{name:'Mara',age:34,at:4},{name:'Kieran',age:26,at:5},{name:'Iris',age:29,at:6},{name:'Dorian',age:39,at:7},{name:'Jade',age:25,at:3}]}
let db={worlds:[base],lives:[],size:19},life,wi=0,temporary=false
const btn=(label,call,k='',cls='')=>'<button class="'+cls+'" onclick="'+call+'">'+(k?icon(k):'')+label+'</button>'
const mainBtn=(t,f,k='Go')=>btn(t,f,k,'action')
const logo='<button class="logo" onclick="opening()" aria-label="Title screen"></button>'
const topbar=()=>'<header>'+logo+btn('Main menu','enterHub()','Menu','quiet')+'</header>'
function modal(title,html){box.classList.remove("handset");box.scrollTop=0;box.innerHTML='<div class="split"><h2>'+esc(title)+'</h2>'+btn('Close','box.close()','Close','quiet')+'</div>'+html;if(!box.open)box.showModal()}
function opening(intro=false){leaveRoom();
 box.close()
 root.innerHTML='<div id="opening" class="'+(intro&&!db.skip?'intro':'')+'"><div class="splash"><img alt="Obscura, Text-Based Life Sim by Nohbdy"><div class="dock">'+btn('Enter','enterWithIdentity()','','action')+'<small>By entering, you confirm you are 18 or older. Worlds and lives may contain adult content.</small></div></div></div>'
 root.querySelector('img').src=artwork
}
function stage(content){box.close();window.scrollTo(0,0);root.innerHTML=topbar()+'<div class="stage"><div class="art" style="background-image:linear-gradient(transparent 55%,#080408ea),url('+esc(artFor(db.worlds[wi]))+')" ><div><small class="eyebrow">Local world</small><h1>'+esc(db.worlds[wi].name)+'</h1></div></div><div class="sheet glass stack">'+content+'</div></div>'}
function setupLife(){studio()}
function loadLife(i){leaveRoom();db.last=i;life=db.lives[i];play()}
function clock(a=life){
 let h=Math.floor(a.time/60)%24
 return 'Day '+(1+Math.floor(a.time/1440))+' · '+(db.military?(h%12||12):String(h).padStart(2,'0'))+':'+String(a.time%60).padStart(2,'0')+(db.military?(h>=12?' PM':' AM'):'')
}
function applyPrefs(){
 const html=document.documentElement
 html.style.setProperty('--defaultMap',defaultCity)
 html.style.setProperty('--story',db.size+'px')
 html.style.setProperty('--leading',(db.spacing||165)/100)
 html.style.setProperty('--measure',(db.measure||69)+'ch')
 for(const k of ['contrast','dense','noTime','hideArt','dimLights'])html.classList.toggle(k,!!db[k])

 document.documentElement.classList.toggle('flat',!!db.flat)
 document.documentElement.classList.toggle('still',!!db.still)
 document.documentElement.classList.toggle('plain',!!db.plain)
}
applyPrefs()
function preference(key,value){db[key]=value;applyPrefs();save()}
const choice=(t,h,f)=>btn('<span>'+t+'</span><small>'+h+'</small>',f,'','choice split')
function tick(minutes,msg,kind='other',elapsed=minutes){
 if(shared&&elapsed>0)transmit({op:'tick',minutes:elapsed,at:life.at})
 advance(life,minutes,kind);normalize(life)
 if(msg)addNote(life,msg)
 play()
}
function act(){
 const a=life,k=a.world.places[a.at].act
 if(k==='Sleep')return tick(480,'You slept for eight hours.','sleep')
 if(k==='Work')return jobsPanel()
 if(k==='Shop')return simPanel('Shop',callBtn('Buy a snack','buySnack()','$4',a.money>=4)+callBtn('Market','market()','Supplies')+callBtn('Ask about work','jobsPanel()','09:00 – 15:00'))
 if(k==='Clinic')return simPanel('Clinic',callBtn('Treatment','treatment()','$15',a.money>=15)+callBtn('Free condoms','supplies()','Three per day',a.sim.flags.clinic!==a.sim.gameday)+callBtn('Ask about work','jobsPanel()','07:00 – 12:00'))
 if(k==='Gym')return simPanel('Gym',taskButtons(['stretch','train','wash'])+callBtn('Sparring','spar()','2 min per round',a.energy>=20&&a.sim.health>=20)+callBtn('Fight circuit','circuit()','Ranked bouts & equipment'))
 if(k==='Club')return simPanel('Nightshade',taskButtons(['dance','practice'])+callBtn('Game tables','tables()','High card & dice')+callBtn('Perform for pay','jobsPanel()','20:00 – 01:00'))
 if(k==='Library')return simPanel('Library',taskButtons(['read','study','draw']))
 if(k==='Park')return simPanel('Park',taskButtons(['forage','breathe','stretch'])+callBtn('Transformations','formsPanel()','Optional'))
 doTask('forage')
}
function buySnack(){if(life.money>=4){recordPayment(life,-4,'Snack','food');life.bag++;tick(2,'You packed a snack.')}}
function treatment(){if(life.money>=15){recordPayment(life,-15,'Treatment','health');life.sim.health=100;tick(30,'You received treatment.')}}
function supplies(){const s=life.sim;if(s.flags.clinic!==s.gameday){s.flags.clinic=s.gameday;s.bag.condoms+=3;tick(3,'You picked up three condoms.')}}
function walk(i){
 if(!life.world.places[i]||i===life.at)return
 life.at=i;const s=life.sim
 if(['Rain','Snow'].includes(s.weather)&&(!life.kit?.Outerwear||life.kit.Outerwear.item==='None'))s.mood=capStat(s.mood-2)
 tick(journey(),'Arrived at '+life.world.places[i].name+'.','getting about')
}
const drawer='toggleRail()'
function play(){
 box.close();initLife(life);save();backdrop(life.world)
 const a=life,w=a.world,p=w.places[a.at],info={Sleep:'8 hours',Work:'Jobs & shifts',Shop:'Buy & sell',Explore:'30 min',Club:'Dance & work',Library:'Study & read',Gym:'Train & spar',Clinic:'Health',Park:'Outdoors'}
 const stats=[['Energy',a.energy,'#ffb36e'],['Food',a.food,'#ff6478']].map(([k,v,c])=>'<div><div class="split"><small>'+k+'</small>'+v+'</div><meter aria-label="'+k+'" max="100" value="'+v+'" style="--bar:'+c+'"></meter></div>').join('')
 const links=[['Character','profile()','Person'],['Outfit','outfit()','Shirt'],['Inventory','bag()','Bag'],['Phone','phone()','Phone'],['Map','mapView()','Map'],['History','journal()','Wait'],['Saves','library()','Archive'],['Settings','settings()','Tune'],['Main menu','enterHub()','Menu']]
 const residents=w.people.map((r,i)=>whereNPC(a,i)===a.at?choice('Talk to '+esc(r.name),'In person','personPanel('+i+')'):'').join('')
 window.scrollTo(0,0);root.innerHTML='<div class="layout"><header class="mobile">'+btn('Menu',drawer,'Menu')+'<b>'+clock()+'</b><span>$'+a.money+'</span></header><aside><div class="split">'+logo+btn('Close',drawer,'Close','mobile')+'</div><hr><div class="split"><h2>'+esc(a.name)+'</h2><b>$'+a.money+'</b></div><small>'+clock()+' · '+esc(a.look)+'</small><div class="stats">'+stats+'</div><hr><nav>'+links.map(l=>btn(...l)).join('')+'</nav><small>'+(temporary?'Temporary session':'Saved on this device')+'</small></aside><article class="story glass"><div class="scene"><div><span class="eyebrow">'+esc(w.name)+'</span><h1>'+esc(p.name)+'</h1></div></div><div class="read"><p>'+esc(p.description)+'</p>'+(a.log.length?'<div class="result" role="status">'+esc(a.log.at(-1))+'</div>':'')+'<div class="pair">'+choice(p.act,info[p.act],'act()')+residents+choice('Wait','15 min',"tick(15,\'You waited.\')")+'</div><hr><div class="split"><span class="eyebrow">Travel</span>'+btn('Map','mapView()','Map','quiet')+'</div><div class="pair">'+w.places.map((q,i)=>a.at===i?'':choice(esc(q.name),journey()+' min','walk('+i+')')).join('')+'</div><form id="intent" class="compose"><input name="what" required maxlength="300" aria-label="Free action" placeholder="Type an action or journal entry"><button>Enter</button></form><small>Try wait, a listed action or a place name. Other text goes to your journal.</small></div></article></div>'
 const scene=root.querySelector('.scene')
 scene.style.setProperty('--east',p.x+'%')
 scene.style.setProperty('--south',Math.max(0,Math.min(100,(p.y-8)/.84))+'%')
 enhancePlay();lifeExtras();freeForm();gardenBar();roomBar()
}

document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return
 const b=e.target.closest('button');if(!b)return
 const r=b.getBoundingClientRect()
 b.style.setProperty('--x',e.clientX-r.left+'px')
 b.style.setProperty('--y',e.clientY-r.top+'px')
})
function journal(){modal('History','<div class="stack">'+(life.log.slice().reverse().map(l=>'<p>'+esc(l)+'</p>').join('')||'Your life has just begun.')+'</div>')}
function eat(){if(life.bag){life.bag--;life.food=Math.min(100,life.food+25);tick(2,'You ate a snack.')}}
function mapView(){
 const pins=life.world.places.map((p,i)=>'<button class="pin '+(life.at===i?'action':'')+'" style="left:'+p.x+'%;top:'+p.y+'%" onclick="walk('+i+')" aria-label="'+esc(p.name)+'" '+(i===life.at?'disabled':'')+'>'+(i+1)+'</button>').join('')
 modal('Map','<div class="atlas">'+pins+'</div><div class="stack">'+life.world.places.map((p,i)=>i===life.at?'<b>'+ (i+1)+'. '+esc(p.name)+' · Here</b>':choice((i+1)+'. '+esc(p.name),journey()+' min','walk('+i+')')).join('')+'</div>')
}
function chat(i,here=false){
 const r=life.world.people[i],rows=life.chats[i]??=[]
 if(here&&whereNPC(life,i)!==life.at)return personPanel(i)
 modal(r.name,'<div class="split">'+btn('Contacts','phone(&quot;Messages&quot;)' ,'Phone','quiet')+'<small>'+(here?'In person':'Text')+' · '+esc(life.sim.people[i].status)+'</small></div><div class="thread" role="log">'+rows.map(m=>'<div class="bubble '+(m.mine?'mine':'')+'">'+esc(m.line)+'<br><small>'+esc(m.stamp)+'</small></div>').join('')+'</div><form id="compose" class="compose"><input required aria-label="Message" maxlength="500" placeholder="Say something…" value="'+esc(life.drafts[i]||'')+'"><button class="action">Send</button></form>')
 if(!here){
 const conversation=[...box.children].slice(1)
 phone('Messages')
 const view=box.querySelector('.appsView')
 view.replaceChildren(...conversation)
 view.querySelector('.split').insertAdjacentHTML('afterbegin','<b>'+esc(r.name)+'</b>')
 }
 const social=document.createElement('div')
 social.className='chatActions'
 social.innerHTML=btn('Profile','personPanel('+i+')')+btn('Plans','planPanel('+i+')')+btn('Where are you?','suggestText(&quot;Where are you?&quot;)')
 box.querySelector('.thread').before(social)
 const input=box.querySelector('input'),thread=box.querySelector('.thread')
 input.focus();thread.scrollTop=thread.scrollHeight
 input.oninput=()=>{life.drafts[i]=input.value;save()}
 box.querySelector('form').onsubmit=async e=>{
 e.preventDefault();const line=input.value.trim();if(!line)return
 const stamp=clock()+(here?' · Talk':' · Text')
 const reply=localReply(life,i,line,here),n=life.sim.people[i]
 rows.push({mine:true,line,stamp},{line:reply,stamp})
 life.chats[i]=rows.slice(-80);life.drafts[i]=''
 if(n.lastGain.message!==life.sim.gameday){
 n.lastGain.message=life.sim.gameday;connectNPC(life,i,here?'You talked in person.':'You checked in by text.',3)
 }
 life.sim.social=capStat(life.sim.social+3)
 tick(here?5:2,'','people')
 chat(i,here)}
}
function suggestText(t){const f=box.querySelector('#compose');f.querySelector('input').value=t;f.requestSubmit()}
function freeForm(){
 const form=document.querySelector('#intent')
 form.elements.what.value=life.actionDraft||''
 form.elements.what.oninput=()=>{life.actionDraft=form.elements.what.value;save()}
 form.onsubmit=e=>{
 e.preventDefault();let text=form.elements.what.value.trim()
 if(!text)return
 life.actionDraft=""
 const lower=text.toLowerCase(),p=life.world.places[life.at]
 const to=life.world.places.findIndex(x=>x.name.toLowerCase()===lower.replace(/^(go to|walk to) /,''))
 if(to>=0&&to!==life.at)return walk(to)
 if(lower===p.act.toLowerCase())return act()
 if(lower==='wait')return tick(15,'You waited.')
 if(['market','people','skills','planner','town','home','phone','map'].includes(lower))return ({market,people:peopleBook,skills:progressBook,planner,town,home:()=>life.at===life.sim.home?residence():walk(life.sim.home),phone,map:mapView})[lower]()
 const task=Object.keys(tasks).find(k=>k===lower||tasks[k][0].toLowerCase()===lower)
 if(task)return allowedTask(task)?doTask(task):routine()
 const i=life.world.people.findIndex((r,i)=>whereNPC(life,i)===life.at&&lower==='talk to '+r.name.toLowerCase())
 if(i>=0)return chat(i,true)
 if(db.noJournal){life.actionDraft=text;return modal('Unknown action','Choose a listed action or enter a place name.')}
 tick(0,'Journal · '+text)}
}
let draftWorld
function editor(copy=false){
 backdrop(null);draftWorld={name:'',story:'',places:[],people:[]}
 if(copy){
 draftWorld=structuredClone(db.worlds[wi]);delete draftWorld.published;delete draftWorld.id
 draftWorld.name=draftWorld.name.slice(0,37)+' (copy)'
 backdrop(draftWorld)
 }
 window.scrollTo(0,0)
 root.innerHTML=topbar()+'<div class="stage creator"><section><div class="split"><h2>Place a pin</h2>'+btn('Back','worlds()')+'</div><label>Map artwork<input type="file" accept="image/png,image/jpeg,image/webp" onchange="attachMap(this)"></label><div class="atlas" id="canvas"></div><small>Click the map or enter coordinates. The first location is the default start.</small><div id="pins"></div></section><article class="glass sheet"><span class="eyebrow">World editor · Local</span><form id="author"><label>World name<input name="world" required maxlength="45"></label><label>Premise<textarea name="story" maxlength="600" required></textarea></label></form><form id="point"><label>Location<input name="label" required maxlength="36"></label><div class="pair"><label>East %<input name="x" type="number" required min="10" max="90" value="50"></label><label>South %<input name="y" type="number" required min="10" max="90" value="50"></label></div><label>Activity<select name="act"><option>Explore</option><option>Sleep</option><option>Shop</option><option>Work</option><option>Clinic</option><option>Gym</option><option>Library</option><option>Park</option><option>Club</option></select></label><label>Description<input name="desc" maxlength="300" required></label><div class="pair"><label>Resident (optional)<input name="resident" maxlength="36"></label><label>Age<input name="age" type="number" required min="18" max="120" value="28"></label></div><button>Add place</button></form><div role="status" id="issue"></div><hr><button class="action" form="author">Save draft</button><small>Private draft. Publishing requires 140 characters and three tags to publish.</small></article></div>'
 const forge=root.querySelector('.creator'),left=forge.querySelector('section'),right=forge.querySelector('article')
 const controls=document.createElement('div')
 controls.className='split';controls.innerHTML='<h2>World details</h2>'+btn('Back','worlds()')
 left.querySelector('button').remove()
 right.querySelector('.eyebrow').remove()
 right.prepend(controls)
 left.append(root.querySelector('#point'),root.querySelector('#issue'),root.querySelector('[form=author]'))
 forge.prepend(right)
 posterForm()
 const map=document.querySelector('#canvas'),f=document.querySelector('#point'),form=document.querySelector('#author'),issue=document.querySelector('#issue')
 const refreshForge=forgeTools(forge,draftWorld,form,f,issue)
 const fields=f.elements
 form.elements.world.value=draftWorld.name
 form.elements.story.value=draftWorld.story
 let editing=-1
 function resetPlace(){
 editing=-1;f.reset();delete f.dataset.photo;f.querySelector('#pictureState').textContent='';f.querySelector('button').textContent='Add place'
 }
 function paint(){
 refreshForge()
 map.innerHTML=draftWorld.places.map((p,i)=>'<b class="pin" style="left:'+p.x+'%;top:'+p.y+'%">'+(i+1)+'</b>').join('')+'<b class="pin action" style="left:'+fields.x.value+'%;top:'+fields.y.value+'%">+</b>'
 document.querySelector('#pins').innerHTML=draftWorld.places.map((p,i)=>'<div class="split"><span>'+(i+1)+'. '+esc(p.name)+'</span><button data-edit="'+i+'">Edit</button><button data-index="'+i+'">Remove</button></div>').join('')
 }
 document.querySelector('#pins').onclick=e=>{
 const idx=e.target.dataset.edit
 if(idx!=null){
 resetPlace();editing=+idx
 const p=draftWorld.places[editing],r=draftWorld.people.find(r=>r.at===editing)
 for(const [k,v] of Object.entries({label:p.name,desc:p.description,x:p.x,y:p.y,act:p.act,resident:r?.name||'',age:r?.age||28}))fields[k].value=v
 f.querySelector('button').textContent='Update place'
 fields.label.focus();paint();return
 }
 const n=e.target.dataset.index;if(n==null)return
 if(editing===+n)resetPlace()
 else if(editing>+n)editing--
 draftWorld.places.splice(+n,1);draftWorld.people=draftWorld.people.filter(r=>r.at!==+n)
 for(const r of draftWorld.people)if(r.at>+n)r.at--
 paint()}
 fields.x.oninput=fields.y.oninput=paint
 map.onclick=e=>{
 const r=map.getBoundingClientRect(),pct=x=>Math.max(10,Math.min(90,Math.round(x*100)))
 fields.x.value=pct((e.clientX-r.left)/r.width);fields.y.value=pct((e.clientY-r.top)/r.height);paint()}
 f.onsubmit=e=>{
 e.preventDefault();const name=fields.label.value.trim(),description=fields.desc.value.trim(),x=+fields.x.value,y=+fields.y.value
 if(!name||!description||draftWorld.places.some((p,i)=>editing!==i&&(p.name.toLowerCase()===name.toLowerCase()||Math.hypot(p.x-x,p.y-y)<14))){issue.textContent='Use a unique name, a description and a separate pin.';return}
 const at=editing===-1?draftWorld.places.length:editing
 const existing=draftWorld.people.findIndex(r=>r.at===at)
 if(fields.resident.value.trim())draftWorld.people[existing<0?draftWorld.people.length:existing]={...draftWorld.people[existing],name:fields.resident.value.trim(),age:+fields.age.value,at}
 else if(existing>=0)draftWorld.people.splice(existing,1)
 draftWorld.places[at]={name,description,x,y,act:fields.act.value,photo:f.dataset.photo||draftWorld.places[at]?.photo};resetPlace();issue.textContent=name+' saved.';paint()}
 form.onsubmit=e=>{
 e.preventDefault();const w=draftWorld
 w.opening=form.elements.opening.value.trim();w.name=form.elements.world.value.trim();w.story=form.elements.story.value.trim()
 if(f.querySelector('button').disabled){issue.textContent='Wait for the picture to finish loading.';return}
 if(!w.places.length||!w.name||!w.story||fields.label.value.trim()){issue.textContent='Fill out the world and add each location before saving.';return}
 const previousArt=w.art,hasUpload=!!w.pendingImage
 if(w.pendingImage){
 const id=String(Date.now())
 db.art??={};db.art[id]=w.pendingImage;delete w.pendingImage;w.art=id
 }
 db.worlds.push(w);save()
 if(temporary){db.worlds.pop();if(hasUpload){w.pendingImage=db.art[w.art];delete db.art[w.art];w.art=previousArt}
 issue.textContent='Storage full or unavailable. Choose a smaller map or free browser storage.';return}
 worlds(db.worlds.length-1)}
 paint()
}

// Artwork is stored once per world. Lives keep the artwork ID, never another copy.
function backdrop(w){
 const src=db.art?.[w?.art]
 if(src)document.documentElement.style.setProperty('--city','url('+src+')')
 else document.documentElement.style.setProperty('--city',defaultCity)
}
async function attachMap(input){
 const f=input.files[0],w=draftWorld
 if(!f)return
 const msg=document.querySelector('#issue'),submit=document.querySelector('[form=author]')
 submit.disabled=true
 try{
 if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>12000000)throw Error()
 const img=await createImageBitmap(f)
 const c=document.createElement('canvas'),ratio=Math.min(1,1024/Math.max(img.width,img.height))
 c.width=Math.round(img.width*ratio);c.height=Math.round(img.height*ratio)
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close()
 const url=c.toDataURL('image/jpeg',.85)
 if(w!==draftWorld||!input.isConnected)return
 w.pendingImage=url;document.documentElement.style.setProperty('--city','url('+url+')')
 msg.textContent='Map loaded. Existing pins kept.'
 }catch{msg.textContent='Choose a valid PNG, WebP or JPEG under 12 MB.'}
 finally{submit.disabled=false}
}
function toggleRail(){
 const rail=document.querySelector('aside'),open=rail.classList.toggle('open')
 document.querySelector('.story').inert=open
 document.querySelector('header.mobile').inert=open
 if(open)rail.querySelector('button.mobile').focus()
 else document.querySelector('header.mobile button').focus()
}
document.addEventListener('keydown',e=>{
 if(!box.open&&e.key==='Escape'&&document.querySelector('aside.open'))toggleRail()
})
matchMedia('(max-width:760px)').addEventListener('change',()=>{if(document.querySelector('aside.open'))toggleRail()})

// Add cosmetic choices here. Saved lives store the selected text, not its index.
const features={
 'Hair style':['Short bob','Waves','Braids','Buzz cut','Long straight','Ponytail'],
 'Hair color':['Black','Silver','Auburn','Chestnut','Copper','White','Rose'],
 Eyes:['Brown','Green','Blue','Hazel','Ruby','Gold'],
 Build:['Slender','Athletic','Broad','Petite','Curvy'],
 'Skin tone':['Porcelain','Olive','Bronze','Umber','Ebony','Rose'],
 'Distinctive detail':['None','Freckles','Beauty mark','Nose ring','Brow scar','Ink sleeve']
}
const slots={
 Underwear:['None','Briefs','Boxers','Lace panties','Thong'],
 Hosiery:['None','Lace stockings','Tights','Socks'],
 Outerwear:['None','Leather jacket','Trench coat','Cardigan'],
 Head:['Uncovered','Silk scarf','Fitted cap','Split brim hat'],
 Top:['Denim','Crimson satin','Black linen','Ribbed knit','Velvet blazer'],
 Bottom:['Straight jeans','Pleated skirt','Tailored trousers','Shorts'],
 Shoes:['Trainers','Heels','Ankle boots','Loafers','None'],
 Accessory:['None','Ruby pendant','Chain bracelet','Silver hoops']
}
const colors={Original:'#ead9bc',Scarlet:'#e32a47',Onyx:'#181621',Jade:'#26896e',Lilac:'#b491d2',Ocean:'#4273a3'}
function selectField(label,choices,current){
 return '<label>'+esc(label)+'<select name="'+esc(label)+'">'+choices.map(c=>'<option'+(c===current?' selected':'')+'>'+esc(c)+'</option>').join('')+'</select></label>'
}
function currentKit(){
 return Object.fromEntries(Object.entries(slots).map(([k,v])=>[k,life.kit?.[k]||{item:k==='Top'?life.coat:v[0],dye:'Original'}]))
}
function outfit(){
 const kit=currentKit()
 const rows=Object.entries(slots).map(([slot,items])=>'<div class="gear">'+selectField(slot,items,kit[slot].item)+selectField(slot+' dye',Object.keys(colors),kit[slot].dye)+'<i aria-hidden="true"></i></div>').join('')
 const presets=(life.presets||[]).map((v,i)=>btn(esc(v.name),'restoreKit('+i+')','Bag')).join('')
 modal('Outfit','<div class="stack"><small>'+esc(life.look)+' · '+(life.look==='Human'?'Standard fit':'Leave room for ears')+'</small><div class="row">'+presets+'</div><form id="kit">'+rows+'<div role="alert"></div><label>Save as preset (optional)<input name="preset" maxlength="28" placeholder="Evening look"></label><button class="action">Equip outfit</button></form></div>')
 const f=box.querySelector('form')
 for(const row of f.querySelectorAll('.gear')){
 const [item,dye]=row.querySelectorAll('select')
 const picks=document.createElement('div')
 picks.className='picks'
 picks.innerHTML=Array.from(item.options,o=>'<button type="button">'+esc(o.value)+'</button>').join('')
 picks.querySelectorAll('button').forEach(b=>b.onclick=()=>{item.value=b.textContent;f.onchange()})
 item.hidden=true
 row.insertBefore(picks,row.querySelector('i'))
 const palette=document.createElement('div');palette.className='dyes'
 palette.innerHTML=Object.entries(colors).map(([name,hex])=>'<button type="button" aria-label="'+esc(dye.name+' '+name)+'" title="'+name+'" style="--dye:'+hex+'"></button>').join('')
 palette.querySelectorAll('button').forEach(b=>b.onclick=()=>{dye.value=b.title;f.onchange()})
 row.append(palette)
 }
 f.onchange=()=>{
 for(const row of f.querySelectorAll('.gear')){
 const [item,dye]=row.querySelectorAll('select')
 dye.disabled=['Uncovered','None'].includes(item.value)
 if(dye.disabled)dye.value='Original'
 row.querySelectorAll('.picks button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===item.value))
 row.querySelectorAll('.dyes button').forEach(b=>{b.disabled=dye.disabled;b.setAttribute('aria-pressed',b.title===dye.value)})
 row.querySelector('i').style.background=colors[dye.value]
 }
 }
 f.onchange()
 f.onsubmit=e=>{
 e.preventDefault()
 const next=Object.fromEntries(Object.keys(slots).map(s=>[s,{item:f.elements[s].value,dye:f.elements[s+' dye'].value}]))
 if(life.look!=='Human'&&next.Head.item==='Fitted cap'){
 f.querySelector('[role=alert]').textContent='The cap covers your ears. Try the split brim hat.'
 f.elements.Head.closest('.gear').querySelector('.picks button').focus();return
 }
 const name=f.elements.preset.value.trim()
 if(name)life.presets=[{name,kit:next},...(life.presets||[]).filter(v=>v.name!==name)]
 life.kit=next;life.coat=next.Top.item
 tick(0,'Equipped '+Object.values(next).map(v=>v.item).filter(s=>!['None','Uncovered'].includes(s)).join(', ')+'.')
 }
}
function restoreKit(i){
 const form=box.querySelector('#kit')
 for(const [slot,v] of Object.entries(life.presets[i].kit)){
 form.elements[slot].value=v.item
 form.elements[slot+' dye'].value=v.dye
 }
 form.onchange()
}

Object.assign(icons,{
 Plus:'M12 4v16M4 12h16',Play:'M6 3l14 9-14 9z',Archive:'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
 World:'M12 2a10 10 0 1 0 .01 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2',
 Temple:'M2 8l10-6 10 6H2M5 11v7m5-7v7m4-7v7m5-7v7M2 21h20',
 Pen:'M4 16L17 3l4 4-13 13-5 1zM14 6l4 4',Tune:'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 4v4h4V4zM14 10v4h4v-4zM6 16v4h4v-4z',
 Person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a8 6 0 0 1 16 0v2',
 Exit:'M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5',Book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 Shirt:'M8 3l-6 4 3 5 2-1v10h10V11l2 1 3-5-6-4q-4 6-8 0',
 External:'M14 3h7v7m0-7L10 14M9 5H4v15h15v-5'
})
const chatURL='https://perchance.org/global-chat-plugin'
const panURL='https://perchance.org/pantheon-hub'
const external=(title,url,k)=>'<a class="out" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+icon(k)+esc(title)+icon('External')+'</a>'
function directory(page,content){
 box.close()
 root.innerHTML=topbar()+'<section class="workspace"><div class="paper"><h1 tabindex="-1">'+esc(page)+'</h1>'+content+'</div></section>'
 window.scrollTo(0,0)
 root.querySelector('h1').focus({preventScroll:true})
}
function worlds(i){
 if(i===undefined)return directory('Explore worlds',worldList()+btn('Community worlds','catalog()','World'))
 wi=i;const w=db.worlds[wi];backdrop(w)
 directory('My worlds','<div class="strip" style="background-image:url('+esc(artFor(w))+')" ></div><h2>'+esc(w.name)+'</h2><p>'+esc(w.story)+'</p><div class="stack">'+mainBtn('Create character','setupLife()')+btn('Edit a copy','editor(true)','Pen')+btn('World library','manage()','Book')+(i>0?(w.published?external('View listing',panURL+'#item='+encodeURIComponent(w.published),'Temple'):'<small>Public under your creator name. Includes poster, premise, places and residents.</small><button onclick="publishWorld('+i+',this)">Review &amp; publish</button><span role="status" id="postStatus"></span>'):'')+'</div>')
}
function lifeCard(a,i,character=false){
 return '<button class="lifeCard" onclick="loadLife('+i+')'+(character?';profile()':'')+'"><span class="avatar">'+(a.portrait?'<img alt="" src="'+esc(a.portrait)+'">':portraitSVG({...defaults(),...a.features}))+'</span><span><strong>'+esc(a.name)+'</strong><small>'+esc(a.world.name)+' · '+esc(a.world.places[a.at].name)+'</small><small>'+(character?a.age+' · '+esc(a.look):clock(a)+' · $'+a.money)+'</small></span>'+icon('Go')+'</button>'
}
function library(){
 directory('Saved lives','<div class="stack">'+(db.lives.length?db.lives.map((a,i)=>lifeCard(a,i)).join(''):'<small>No saved lives on this device.</small>')+mainBtn('New life','worlds()','Plus')+'</div>')
}
// A character is reusable across worlds. Keep schedules, money and relationship state in the life.
function characterCopy(source){
 const features={}
 for(const [key,spec] of Object.entries(specs)){
   if(key in pages.Arrival)continue
   const val=source.features?.[key]
   if(Array.isArray(spec)?spec.includes(val):Number.isFinite(val)&&val>=spec.min&&val<=spec.max)features[key]=val
 }
 return {name:String(source.name||'').trim().slice(0,40),age:Math.max(18,Math.min(120,Math.floor(Number(source.age)||18))),features,
 portrait:typeof source.portrait==='string'&&source.portrait.startsWith('data:image/jpeg;base64,')?source.portrait:'',
 campaign:source.campaign?structuredClone(source.campaign):null}
}
window.obTemplates={
 slot:i=>libraryOwner?memberSlot(libraryOwner)+'.look.'+i:'obscura.look.v1.'+i,
 list:()=> (db.characters||[]).map(characterCopy),
 save(source){
   const saved=characterCopy(source)
   if(!saved.name)return 'Enter a name first.'
   if(storageLocked)return 'Storage is locked. Your existing characters are safe.'
   const wasTemporary=temporary
   const list=db.characters??=[]
   if(list.length>=60)return 'Your library has 60 characters. Remove one to make room.'
   list.push(saved);save()
   if(temporary){list.pop();temporary=wasTemporary;return 'Out of storage. Your character was not saved.'}
   return ''
 }
}
function characters(){
 const list=window.obTemplates.list()
 const cards=list.map((c,i)=>'<article class="templateCard"><span class="avatar">'+(c.portrait?'<img alt="" src="'+esc(c.portrait)+'">':portraitSVG({...defaults(),...c.features}))+'</span><div><strong>'+esc(c.name)+'</strong><small>'+c.age+' years old · '+esc(c.features.Build||'Human')+'</small></div>'+btn('Start a life','chooseCharacter('+i+')')+btn('Remove','removeCharacter('+i+')','','quiet')+'</article>').join('')
 directory('Characters','<div class="stack">'+(cards||'<p>Save a character during creation to use their appearance in another world.</p>')+mainBtn('Create character','worlds()','Person')+(db.lives.length?'<h2>Current lives</h2>'+db.lives.map((a,i)=>lifeCard(a,i,true)).join(''):'')+'</div>')
}
function removeCharacter(i){
 const c=db.characters?.[i];if(!c)return
 modal('Remove '+c.name+'?','<p>Existing lives will stay on this device.</p>'+btn('Cancel','box.close()')+btn('Remove character','confirmRemoval('+i+')'))
}
function confirmRemoval(i){
 const wasTemporary=temporary,removed=db.characters.splice(i,1);save()
 if(temporary){temporary=wasTemporary;db.characters.splice(i,0,...removed);return modal('Storage unavailable','Your character is still in the library.')}
 characters()
}
function chooseCharacter(i){
 const c=window.obTemplates.list()[i];if(!c)return
 modal(c.name,'<p>Choose a world. This starts a new life with fresh progress.</p>'+btn('Redwater College','startTemplate('+i+',0)')+db.worlds.slice(1).map((w,j)=>btn(esc(w.name),'startTemplate('+i+','+(j+1)+')')).join(''))
}
function startTemplate(i,j){
 const c=window.obTemplates.list()[i];if(!c||!db.worlds[j])return
 box.close()
 if(!j){window.nextTemplate=c;return launchStory('new')}
 wi=j;studio(false,c)
}
function logs(){
 directory('Journal',db.lives.length?db.lives.map(a=>'<details><summary>'+esc(a.name)+' · '+esc(a.world.name)+'</summary>'+a.log.slice().reverse().map(v=>'<p>'+esc(v)+'</p>').join('')+'</details>').join(''):mainBtn('New life','worlds()','Plus'))
}
function settings(){
 const fromGame=!!root.querySelector('.layout')
 const toggles={plain:'Sans serif story text',contrast:'High contrast',dense:'Compact controls',flat:'Solid panels',still:'Reduce motion',skip:'Skip opening animation',hideArt:'Hide location artwork',military:'12-hour clock',noTime:'Hide message times',noJournal:'Keep unmatched actions out of the journal',dimLights:'Disable ambient lighting'}
 const toggle=k=>'<label class="switchLine"><span>'+toggles[k]+'</span><input type="checkbox" data-pref="'+k+'" '+(db[k]?'checked':'')+'></label>'
 function range(k,title,min,max,val,unit){
 return '<label class="scaleLine"><span>'+title+'</span><output>'+(db[k]??val)+' '+unit+'</output><input type="range" data-pref="'+k+'" data-unit="'+unit+'" min="'+min+'" max="'+max+'" value="'+(db[k]??val)+'"></label>'
 }
 const groups=[['Reading','Book'],['Appearance','Tune'],['Scenery','World'],['Gameplay','Life']]
 directory('Settings','<div class="prefs"><nav aria-label="Settings sections">'+groups.map(([name,k],i)=>'<button data-group="'+i+'">'+icon(k)+name+'</button>').join('')+'</nav><section id="prefBody"></section></div><div class="prefFooter">'+(fromGame?btn('Return to game','play()','Go'):btn('Replay opening','opening(true)','Play'))+'<small role="status" id="prefStatus"></small></div>')
 const wrap=root.querySelector('.prefs'),out=wrap.querySelector('section'),status=root.querySelector('#prefStatus')
 const state=()=>status.textContent=temporary?'Storage unavailable. Changes are temporary.':'Saved on this device'
 function group(i){
 wrap.querySelectorAll('nav button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 let html=''
 if(i===0)html='<div class="previewText"><p>The library is two blocks from campus. I can walk there in ten minutes.</p></div>'+range('size','Text size',16,28,19,'px')+range('spacing','Line spacing',130,210,165,'%')+range('measure','Reading width',36,80,69,'ch')+toggle('plain')
 if(i===1)html=['contrast','dense','flat','still','dimLights','skip'].map(toggle).join('')
 if(i===2){
 const opts=[['Random','Random scene'],['Seasonal','Local season and time'],...menuScenes.map((v,j)=>[String(16+j),v]),...seasonNames.flatMap((s,j)=>dayNames.map((v,n)=>[String(j*4+n),s+' · '+v]))]
 html='<div class="scenerySample"></div><label>Directory background<select data-pref="scenery">'+opts.map(([k,v])=>'<option value="'+k+'" '+((db.scenery||'Random')===k?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+range('blur','Background blur',0,28,13,'px')+btn('Reset background','void(0)','Wait','resetScene')
 }
 if(i===3)html=['hideArt','military','noTime','noJournal'].map(toggle).join('')
 out.innerHTML='<h2>'+groups[i][0]+'</h2>'+html
 if(i===2)out.querySelector('.resetScene').onclick=()=>{delete db.scenery;delete db.blur;save();atmosphere();state();group(2)}
 }
 wrap.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>group(i))
 out.oninput=e=>{
 const t=e.target,k=t.dataset.pref
 if(!k)return
 const v=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value
 if(t.type==='range')t.previousElementSibling.textContent=v+' '+t.dataset.unit
 preference(k,v);atmosphere();state()
 }
 group(0)
}
let records=[]
async function catalog(){
 directory('Explore Worlds','<div class="split"><h3>Community worlds</h3>'+'</div><input type="search" aria-label="Search worlds" placeholder="Search worlds, tags or creators"><small role="status" id="count">Loading worlds…</small><div id="records"></div>')
 const output=root.querySelector('#records'),status=root.querySelector('#count'),input=root.querySelector('input')
 if(catalogReady)return showCatalog()
 output.innerHTML=skeleton()
 async function get(path){
 for(const base of ['https://cdn.jsdelivr.net/gh/NohbdyGH/pantheon-index@main/index/','https://raw.githubusercontent.com/NohbdyGH/pantheon-index/main/index/']){
 try{const response=await fetch(base+path,{credentials:'omit',signal:AbortSignal.timeout(11000)})
 if(response.ok)return await response.json()}catch{}
 }
 throw Error()
 }
 try{
 const m=await get('manifest.json')
 const paths=m.sources.mno.recs.filter(s=>/^mno\/rec-\d+\.json$/.test(s))
 const batches=await Promise.allSettled(paths.map(get))
 records=batches.flatMap(b=>b.value||[]).filter(r=>r.nsfw===false&&r.k==='scenario'&&r.n)
 if(!records.length)throw Error()
 catalogReady=true;if(output.isConnected)showCatalog()
 }catch{status.textContent='Catalog unavailable. Please try again.';output.innerHTML=btn('Retry','catalog()')}
}
function usePremise(i){
 const r=records[i]
 editor()
 draftWorld.tags=(r.t||[]).slice(0,8)
 const tagsInput=document.querySelector('[name=tags]')
 tagsInput.value=draftWorld.tags.join(', ');tagsInput.oninput()
 document.querySelector('[name=world]').value=r.n.slice(0,45)
 document.querySelector('[name=story]').value=[r.b,'By '+(r.cr||r.n)].join('\n').slice(0,600)
 document.querySelector('#issue').textContent='Imported title and summary. Add your own places before saving.'
}

const logoArt='files/front/logo.png',scenery='files/front/scenery.png'
const styleRoot=document.documentElement.style
styleRoot.setProperty('--mark','url('+logoArt+')')
styleRoot.setProperty('--scenery','url('+scenery+')')
const seasonNames=['Spring','Summer','Autumn','Winter'],dayNames=['Dawn','Day','Sunset','Night']
const menuScenes=['Café','Rain','Apartment','Waterfront']
const menuChoice=Math.floor(Math.random()*4)
function atmosphere(){
 const now=new Date(),season=Math.floor(((now.getMonth()+9)%12)/3),h=now.getHours()
 const time=h>=5&&h<9?0:h>=9&&h<17?1:h>=17&&h<20?2:3
 const scene=db.scenery==='Seasonal'?season*4+time:db.scenery==='Random'||!db.scenery?16+menuChoice:Number(db.scenery)
 const offsets=[0,210,421,606,793,992]
 const row=Math.floor(scene/4),height=offsets[row+1]-offsets[row]
 styleRoot.setProperty('--sx',(scene%4)*100/3+'%')
 styleRoot.setProperty('--sy',100*offsets[row]/(992-height)+'%')
 styleRoot.setProperty('--sh',99200/height+'%')
 styleRoot.setProperty('--blur',(db.blur??13)+'px')
}

atmosphere()
function utility(name,call,key){return '<button aria-label="'+name+'" title="'+name+'" onclick="'+call+'">'+icon(key)+'</button>'}
function enterHub(){return window.openCurrentHub?.()}
function posterForm(){
 const form=document.querySelector('#author')
 form.insertAdjacentHTML('afterbegin','<div class="posterInput"><div id="posterSample"></div><div><label>World poster<input type="file" accept="image/png,image/jpeg,image/webp" id="coverFile"></label><label>Tags<input name="tags" maxlength="160" placeholder="Fantasy, romance, mystery"></label></div></div><div class="tags">'+['Fantasy','Modern','Mystery','Romance','Sci-fi','Slice of life'].map(t=>'<button type="button">'+t+'</button>').join('')+'</div>')
 const field=form.elements.tags
 field.value=(draftWorld.tags||[]).join(', ')
 const sync=()=>{draftWorld.tags=[...new Set(field.value.split(',').map(t=>t.trim().toLowerCase()).filter(Boolean))].slice(0,8)
 form.querySelectorAll('.tags button').forEach(b=>b.setAttribute('aria-pressed',draftWorld.tags.includes(b.innerText.toLowerCase())))}
 field.oninput=sync;sync()
 form.querySelector('.tags').onclick=e=>{
 if(e.target.tagName!=='BUTTON')return
 const tag=e.target.innerText.toLowerCase()
 field.value=(draftWorld.tags.includes(tag)?draftWorld.tags.filter(t=>t!==tag):[...draftWorld.tags,tag].slice(0,8)).join(', ');sync()}
 const preview=form.querySelector('#posterSample')
 function paint(){preview.style.backgroundImage=draftWorld.poster?'url('+draftWorld.poster+')':'var(--city)'}
 paint()
 form.querySelector('#coverFile').onchange=async e=>{
 const file=e.target.files[0],w=draftWorld,submit=root.querySelector('[form=author]')
 if(!file)return
 submit.disabled=true
 try{
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>12000000)throw Error()
 const img=await createImageBitmap(file)
 const c=document.createElement('canvas'),scale=Math.max(360/img.width,540/img.height)
 c.width=360;c.height=540;c.getContext('2d').drawImage(img,(360-img.width*scale)/2,(540-img.height*scale)/2,img.width*scale,img.height*scale)
 img.close();w.poster=c.toDataURL('image/jpeg',.82);paint()
 }catch{root.querySelector('#issue').textContent='Choose a PNG, JPEG or WebP under 12 MB.'}
 finally{submit.disabled=false}
 }
}
const artFor=w=>w.poster||db.art?.[w.art]||cityUrl
function tile(name,by,src,call){
 return '<button class="tile" onclick="'+call+'"><span class="jacket"><img alt="" referrerpolicy="no-referrer" loading="lazy" src="'+esc(src)+'" onerror="this.parentNode.classList.add(&quot;missing&quot;);this.remove()"></span><strong>'+esc(name)+'</strong><small>'+esc(by)+'</small></button>'
}
function worldList(){
 return '<div class="split"><h3>Choose a world</h3>'+btn('Build a world','editor()','Plus','quiet')+'</div><div class="posters">'+db.worlds.map((w,i)=>tile(w.name,w.places.length+(w.places.length===1?' place · ':' places · ')+w.people.length+(w.people.length===1?' resident':' residents'),artFor(w),'worlds('+i+')')).join('')+'</div>'
}
let query='',tag='',order='Recent',pg=0
const safeCover=r=>/^https:\/\/user\.uploads\.dev\/file\/[a-z0-9.-]+$/i.test(r.c||'')?r.c:cityUrl
function showCatalog(){
 const tags=new Map()
 for(const r of records)for(const t of r.t||[])tags.set(t,(tags.get(t)||0)+1)
 const popular=[...tags.keys()].sort((a,b)=>tags.get(b)-tags.get(a)).slice(0,60)
 const area=document.querySelector('#records')
 if(!area)return
 area.innerHTML='<div class="filters"><select aria-label="Filter by tag"><option value="">All tags</option>'+popular.map(t=>'<option>'+esc(t)+'</option>').join('')+'</select><select aria-label="Sort worlds"><option>Recent</option><option>Title</option><option>Creator</option></select></div><div class="posters"></div><div class="pages"></div>'
 const input=root.querySelector('[type=search]'),[tagsEl,orderEl]=area.querySelectorAll('select')
 tagsEl.value=tag;orderEl.value=order;input.value=query
 function draw(){
 const matches=records.filter(r=>(!tag||r.t?.includes(tag))&&[r.n,r.cr,...(r.t||[])].join(' ').toLowerCase().includes(query.toLowerCase()))
 matches.sort((a,b)=>order==='Recent'?b.ts-a.ts:String(order==='Title'?a.n:a.cr).localeCompare(String(order==='Title'?b.n:b.cr)))
 const per=8,pages=Math.max(1,Math.ceil(matches.length/per));pg=Math.min(pg,pages-1)
 document.querySelector('#count').textContent=matches.length+' worlds'
 area.querySelector('.posters').innerHTML=matches.slice(pg*per,(pg+1)*per).map(r=>tile(r.n,r.cr||'MNO',safeCover(r),'detail('+records.indexOf(r)+')')).join('')||'<p>No matching worlds.</p>'
 area.querySelector('.pages').innerHTML='<button '+(!pg?'disabled':'')+'>Previous</button><small>'+(pg+1)+' / '+pages+'</small><button '+(pg+1>=pages?'disabled':'')+'>Next</button>'
 const [prev,next]=area.querySelectorAll('.pages button')
 prev.onclick=()=>{pg--;draw();input.scrollIntoView()};next.onclick=()=>{pg++;draw();input.scrollIntoView()}
 }
 input.oninput=()=>{query=input.value;pg=0;draw()}
 tagsEl.onchange=()=>{tag=tagsEl.value;pg=0;draw()}
 orderEl.onchange=()=>{order=orderEl.value;pg=0;draw()}
 draw()
}
function detail(i){
 const r=records[i]
 directory('World details',btn('Explore Worlds','catalog()','World','quiet')+'<section class="bookDetail"><img referrerpolicy="no-referrer" alt="" src="'+esc(safeCover(r))+'"><div class="stack"><h2>'+esc(r.n)+'</h2><small>'+esc(r.cr||'')+'</small><p>'+esc(r.b||'')+'</p><small>'+esc((r.t||[]).join(' · '))+'</small>'+mainBtn('Use premise','usePremise('+i+')','Pen')+btn((db.favorites||[]).some(x=>x.id===r.id)?'Remove bookmark':'Bookmark','markWorld('+i+')','Book')+(String(r.o).startsWith('https://perchance.org/mnoengine#explore/')?external('Open original',r.o,'World'):'')+'</div></section>')
}
function markWorld(i){
 const r=records[i],saved=db.favorites??=[]
 if(saved.some(v=>v.id===r.id))db.favorites=saved.filter(v=>v.id!==r.id)
 else saved.push(r)
 save();detail(i)
}
function manage(){
 const favorites=db.favorites||[]
 directory('My worlds',worldList(true)+btn('Published worlds','published()','World')+btn('Browse community worlds','catalog()','Temple')+(favorites.length?'<h3>Bookmarks</h3><div class="posters">'+favorites.map((r,i)=>tile(r.n,r.cr||'MNO',safeCover(r),'openSaved('+i+')')).join('')+'</div>':''))
}
function openSaved(i){
 const saved=db.favorites[i]
 let idx=records.findIndex(v=>v.id===saved.id)
 if(idx<0){idx=records.push(saved)-1;catalogReady=false}
 detail(idx)
}
let catalogReady=false

// One creator identity. Only the official plugin sees the creator code.
let provider,member=null,loginEpoch=0
const emptyLibrary=()=>({worlds:[structuredClone(base)],lives:[],size:19})
function getProvider(){
 if(provider)return provider
 const factory=typeof pantheon==='function'?pantheon:window.root?.pantheon
 if(typeof factory!=='function')return null
 provider=factory({host:'obscura',kinds:['scenario'],nsfw:'off'})
 return provider
}
const memberSlot=name=>storeKey+'.creator.'+encodeURIComponent(name.toLowerCase())
let libraryOwner=null,storageLocked=false,pendingWorld=null
function save(){
 if(storageLocked){temporary=true;return}
 try{localStorage.setItem(libraryOwner?memberSlot(libraryOwner):storeKey,JSON.stringify(db));temporary=false}
 catch{temporary=true}
}
function useLibrary(owner){
 leaveRoom()
 let data=emptyLibrary()
 storageLocked=false
 try{
 const raw=localStorage.getItem(owner?memberSlot(owner):storeKey)
 if(raw){
 const saved=JSON.parse(raw)
 if(!Array.isArray(saved.worlds)||!Array.isArray(saved.lives)||(saved.characters!=null&&(!Array.isArray(saved.characters)||saved.characters.some(c=>!c||typeof c.name!=='string'))))throw Error()
 data={...data,...saved}
 }
 }catch{storageLocked=true}
 const starter=data.worlds[0]
 if(starter?.id==='red'&&starter.name===base.name&&starter.places?.length===3&&starter.places.every((p,i)=>p.name===base.places[i].name)&&!starter.art)
   data.worlds[0]=structuredClone(base)
 db=data;libraryOwner=owner;life=null;wi=0;draftWorld=null;temporary=storageLocked
 applyPrefs();atmosphere()
}
function become(name){
 member=name
 if(name||libraryOwner)useLibrary(name)
}
function switchLibrary(){
 useLibrary(libraryOwner?null:member)
 accountPage()
}
async function identify(connect=false){
 const attempt=++loginEpoch
 const pan=getProvider()
 if(!pan)throw Error('Open Obscura on Perchance to use your account. This local file cannot sign in.')
 await pan.ready
 const result=connect?await pan.creator.connect():null
 const st=await pan.creator.status()
 if(attempt!==loginEpoch)return false
 if(st?.unreachable)throw Error('Sign-in is unavailable. Try again in a moment.')
 if(!st?.connected||!st.name){
 if(member)become(null)
 if(connect)throw Error('Finish signing in to continue.')
 return false
 }
 if(result?.name&&result.name!==st.name)throw Error('The active account changed. Please reconnect.')
 if(st.name!==member)become(st.name)
 return true
}
async function enterAccount(){
 const page=root.querySelector('#accountStatus')
 if(!page)return
 try{if(await identify(true)&&page.isConnected){
 if(pendingWorld!==null){
 const i=pendingWorld;pendingWorld=null;useLibrary(null)
 if(db.worlds[i])return worlds(i)
 }
 accountPage()
 }}
 catch(e){page.textContent=e.code==='cancelled'?'Sign-in cancelled.':e.message||'Sign-in failed.'}
}
async function leaveAccount(){
 try{await provider.creator.disconnect();loginEpoch++;become(null);accountPage()}
 catch{document.querySelector('#accountStatus').textContent='Could not disconnect. Try again.'}
}
function accountPage(request=null){
 pendingWorld=request
 const local=!getProvider()
 const intro=member?'<h2>'+esc(member)+'</h2><small>Signed in · '+db.lives.length+' saved lives in '+(libraryOwner?'your creator library':'this device library')+'</small>'+btn(libraryOwner?'Open device library':'Open creator library','switchLibrary()','Book')+btn('Published worlds','published()','World')+btn('Disconnect this device','leaveAccount()','Exit'):
 '<p>Play solo or join multiplayer as a guest.</p><small>Sign in to publish or share. Your local library stays on this device.</small>'+(local?external('Sign in',panURL,'Person')+'<small>Sign-in is available online.</small>':mainBtn('Create account or sign in','enterAccount()','Person'))
 directory('Obscura account','<section class="account stack">'+intro+'<div id="accountStatus" role="status"></div><small>Obscura and Pantheon use the same account.</small></section>')
}
function requireMember(){
 if(member)return true
 accountPage();return false
}
async function published(page=0){
 if(!requireMember())return
 directory('Published worlds','<div id="published">Loading…</div>')
 const out=root.querySelector('#published'),who=member
 try{
 if(!await identify()||who!==member)throw Error()
 const r=await provider.creator.items({kind:'scenario',world:true,page})
 if(!out.isConnected||who!==member)return
 out.innerHTML=r.items.map(v=>external(v.n||v.name||'World',panURL+'#item='+encodeURIComponent(v.id),'World')+'<small>'+esc(v.label||v.state||'')+'</small>').join('')||'<p>No published worlds yet.</p>'
 if(page)out.appendChild(pageButton('Previous',page-1))
 if(Number.isInteger(r.next))out.appendChild(pageButton('Next',r.next))
 }catch{out.textContent='Could not load published worlds. Check your connection and account.'}
}
function pageButton(title,page){const b=document.createElement('button');b.textContent=title;b.onclick=()=>published(page);return b}
// Public world definition only. Never serialize the private database or a live session here.
async function publicWorld(w){
 const cast=w.people.map(r=>({name:r.name,age:r.age,role:w.places[r.at]?.name||''}))
 if(cast.some(r=>!Number.isInteger(r.age)||r.age<18))throw Error('Check the ages in the cast.')
 const item={k:'scenario',n:w.name,b:w.story.slice(0,180),t:w.tags||[],nsfw:true,
 payload:{title:w.name,blurb:w.story,overview:w.story,from:{app:'obscura'},world:{opening:{note:w.opening||w.story},cast},
 lorePieces:w.places.map(p=>({title:p.name,triggers:[p.name],content:p.description+' · '+p.act+' · '+p.x+'%, '+p.y+'%'}))}}
 if(w.poster?.startsWith('data:image/jpeg;base64,'))item.cover=await (await fetch(w.poster)).blob()
 return item
}
async function publishWorld(i,button){
 if(!member)return accountPage(i)
 const who=member,w=db.worlds[i]
 const note=root.querySelector('#postStatus')
 if(w.story.replace(/\s+/g,' ').trim().length<140||(w.tags||[]).filter(t=>t&&t!=='world').length<3){
 note.textContent='Publishing requires a description of at least 140 characters and three tags. Use Edit a copy to finish this draft.'
 return
 }
 button.disabled=true
 try{
 if(!await identify()||member!==who||db.worlds[i]!==w)throw Error()
 const item=await publicWorld(w)
 if(!button.isConnected||who!==member)return
 const response=await provider.publish(item)
 if(!response?.id||response.creator&&response.creator!==who||member!==who)throw Error()
 w.published=response.id;save()
 note.textContent='Published as '+who+'.'
 button.hidden=true
 }catch(e){note.textContent=e.code==='cancelled'?'Publication cancelled.':'Publication not confirmed. Check your account.'}
 finally{button.disabled=false}
}
async function enterWithIdentity(){
 if(getProvider()){
 try{await identify()}catch{if(member)become(null)}
 }
 enterHub()
 if(storageLocked)modal('Storage unavailable','Existing saves are protected. Changes in this session cannot be saved.')
}

const balcony='files/front/balcony.png'
let chatHandle,beacon,feedbackDraft={text:'',cat:'idea',from:''}
function plugin(name){return window.root?.[name]||window[name]}
function chatRoom(){
 try{
   const open=plugin('openRoom')
   if(!open)throw Error()
   open()
 }catch{modal('Chatroom','<p>Connect through the online game to join the chatroom.</p>')}
}
function feedback(){
 modal('Feedback','<form id="feedback"><label>Category<select name="category"><option value="idea">Idea</option><option value="bug">Bug report</option><option value="other">Other</option></select></label><label>Message<textarea name="body" maxlength="1000" rows="6" required></textarea></label><label>Contact (optional)<input name="contact" maxlength="80"></label><div role="status"></div><button class="action">Send to Nohbdy Hub</button></form>')
 const f=box.querySelector('form'),fields=f.elements,status=f.querySelector('[role=status]')
 fields.category.value=feedbackDraft.cat;fields.body.value=feedbackDraft.text;fields.contact.value=feedbackDraft.from
 f.oninput=()=>{feedbackDraft={text:fields.body.value,cat:fields.category.value,from:fields.contact.value}}
 f.onsubmit=async e=>{
 e.preventDefault()
 const d=feedbackDraft
 if(!d.text.trim()){fields.body.focus();return}
 const button=f.querySelector('button');button.disabled=true;status.textContent='Sending…'
 try{
 beacon??=plugin('nohbdy')?.({host:'obscura'})
 if(!beacon?.feedback)throw Error()
 await beacon.ready
 const result=await beacon.feedback(d.text.trim(),{cat:d.cat,from:d.from.trim()})
 if(result===false||result?.ok===false)throw Error()
 if(d===feedbackDraft)feedbackDraft={text:'',cat:'idea',from:''}
 if(f.isConnected&&fields.body.value===d.text)modal('Feedback','<p>Sent to Nohbdy Hub.</p>')
 }catch{status.textContent='Delivery not confirmed. Your draft is still here.'}
 finally{button.disabled=false}
 }
}
function menuHelp(){
 const links=document.querySelector('.utilities')
 const hints={Fullscreen:'Enter or leave fullscreen',Account:'Sign in or manage your creator profile',Journal:'Read the history of your lives',Settings:'Change appearance and controls','Nohbdy Hub':'Open the hub in a new tab','Title screen':'Return to the cover',Feedback:'Send an idea, bug report or other note'}
 const info=document.createElement('small');info.id='hint';info.setAttribute('aria-live','polite');links.after(info)
 for(const el of links.children){
 const label=el.getAttribute('aria-label')
 const reveal=()=>info.textContent=label+' · '+hints[label]
 el.onpointerenter=reveal;el.onfocus=reveal
 el.removeAttribute('title')
 el.setAttribute('aria-description',hints[label])
 el.onpointerleave=()=>{if(document.activeElement!==el)info.textContent=''}
 el.onblur=()=>{info.textContent=''}
 }
}
function skeleton(n=4){return '<div class="posters loading" aria-hidden="true">'+('<div></div>'.repeat(n))+'</div>'}
new MutationObserver(()=>{
 const page=root.firstElementChild
 if(!page||page===lastPage)return
 lastPage=page
 if(!db.still&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 root.getAnimations().forEach(a=>a.cancel())
 root.animate([{opacity:.15},{opacity:1}],{duration:260,easing:'ease-out'})
 }
}).observe(root,{childList:true})
let lastPage

let socket,shared,arrival
function leaveRoom(){
 const old=socket;socket=shared=arrival=null
 old?.close?.()
}
function transmit(msg){if(socket)socket.send(JSON.stringify(msg))}
function multiplayer(){
 leaveRoom()
 modal('Multiplayer','<p role="status">Connecting…</p>'+skeleton(2))
 try{
 const s=socket=plugin('server')()
 s.onclose=s.onerror=()=>{if(s===socket){leaveRoom();modal('Disconnected','The shared session ended. Return to the menu to reconnect.');if(life&&root.querySelector('.read'))play()}}
 s.onmessage=e=>{if(s===socket&&(box.open||shared))receive(JSON.parse(e.data))}
 s.onopen=()=>{if(s===socket)transmit({op:'list'})}
 if(s.readyState===1)s.onopen()
 }catch{modal('Multiplayer','Shared worlds require the hosted server.')}
}
function receive(d){
 const edit=box.querySelector('#placeEdit')
 if(d.accepted==='change'){if(edit){edit.querySelector('button').disabled=false;edit.querySelector('output').textContent='Saved';edit.dataset.rev=shared.world.places[life.at].version||0}return}
 if(d.error&&shared){
   const notice=box.querySelector('#roomNotice')
   if(edit){edit.querySelector('button').disabled=false;edit.dataset.rev=shared.world.places[life.at].version||0}
   if(notice)notice.textContent=d.error
   else modal('Shared world',esc(d.error))
   return
 }
 if(d.error)return modal('Multiplayer',esc(d.error)+btn('Back to worlds','multiplayer()'))
 if(d.list){
 modal('Multiplayer','<h3>Public worlds</h3>'+(d.list.map((r,i)=>btn(esc(r.name)+' · '+r.count+'/30','inspectRoom('+i+')')).join('')||'<p>No public worlds are open.</p>')+'<label>Invitation code<input id="invite" maxlength="24"></label>'+btn('Join by code','inspectRoom()')+'<hr><label>Host a world<select id="worldPick">'+db.worlds.map((w,i)=>'<option value="'+i+'">'+esc(w.name)+'</option>').join('')+'</select></label>'+btn('Host public','arrive(true)')+btn('Host invite only','arrive(false)'))
 window.inspectRoom=i=>transmit({op:'inspect',code:d.list[i]?.code||box.querySelector('#invite').value.trim()})
 return
 }
 if(d.preview)return arrive(null,d)
 if(d.type!=='state')return
 if(!shared){
 life={world:d.world,...arrival,at:0,time:d.time,look:'Human',money:60,energy:80,food:65,bag:0,coat:'Denim',log:[d.log.at(-1)],chats:{},drafts:{}}
 db.last=db.lives.push(life)-1;temporary=false;shared=d;play()
 }else{
 const previous=shared.world.places[life.at],current=d.world.places[life.at]
 shared=d;life.world=d.world
 if(previous.description!==current.description||previous.garden?.work!==current.garden?.work)addNote(life,d.log.at(-1))
 advance(life,Math.max(0,d.time-life.time));initLife(life)
 save()
 if(!root.querySelector('.read'))return
 root.querySelector('.read > p').textContent=d.world.places[life.at].description
 root.querySelector('.mobile b').textContent=clock()
 root.querySelector('aside .split+small').textContent=clock()+' · '+life.look
 save()
 }
 gardenBar();roomBar()
}
function arrive(visible,d){
 const w=d?.preview||db.worlds[box.querySelector('#worldPick').value],place=w.places[0]
 const code=d?.code||crypto.randomUUID().replaceAll('-','').slice(0,24)
 modal(w.name,'<p>'+esc(w.story)+'</p><p>The last bus pulls away. You check the address on the folded note. '+esc(place.name)+'. '+esc(place.description)+'</p>'+(d?'<small>'+esc(d.last)+'</small>':'')+'<form><label>Name<input required maxlength="30" name="person"></label><label>Age<input type="number" min="18" max="150" required name="age" value="28"></label><label>Why did you come?<select name="reason"><option value="work">Follow a job lead</option><option value="visit">Meet an old friend</option></select></label><button class="action">Step inside</button></form>')
 box.querySelector('form').onsubmit=e=>{
 e.preventDefault();const f=e.target.elements
 arrival={name:f.person.value.trim(),age:+f.age.value}
 e.target.querySelector('button').disabled=true
 transmit({op:d?'join':'create',visible,code,...arrival,reason:f.reason.value,world:d?undefined:{name:w.name,story:w.story,places:w.places.map(({name,act,description,x,y})=>({name,act,description,x,y})),people:w.people.map(({name,at,age})=>({name,at,age}))}})
 }
}
function roomBar(){
 if(!shared)return
 const area=root.querySelector('.read')
 if(!area.querySelector('#roomBar'))area.insertAdjacentHTML('afterbegin','<div id="roomBar"></div>')
 area.querySelector('#roomBar').innerHTML=btn('Players · '+shared.players.length+'/30','roomPanel()')+btn('Personal event','personalEvent()')+'<p id="latest"></p>'
 area.querySelector('#latest').textContent=shared.log.at(-1)
 if(box.open&&box.querySelector('#feed')){
 box.querySelector('#currentPlace').textContent=life.world.places[life.at].description
 box.querySelector('#roster').textContent=shared.players.map(p=>p.name+' at '+shared.world.places[p.at].name).join(' · ')
 const feed=box.querySelector('#feed');feed.textContent=shared.log.join('\n');feed.scrollTop=feed.scrollHeight
 }
}
function gardenBar(){
 const area=root.querySelector('.read'),garden=life.world.places[life.at].garden
 if(!area||(!garden&&!shared))return
 let row=area.querySelector('#garden')
 if(!row){row=document.createElement('section');row.id='garden';area.querySelector(':scope > p').after(row)}
 const work=garden?.work||0
 const next=['Clear the ground','Build the beds','Plant vegetables','Install irrigation']
 const waiting=garden?.last===life.name
 const remaining=Math.max(0,(garden?.ready||0)-life.time)
 row.innerHTML='<strong>Community garden</strong><progress max="4" value="'+work+'"></progress><small></small>'
 const status=row.querySelector('small')
 if(work<4){
   status.textContent=work+' of 4 shifts complete. '+(!shared?'Work continues in multiplayer.':waiting?'Another player takes the next shift.':'Each shift advances the world by 30 minutes.')
   if(shared&&!waiting)row.insertAdjacentHTML('beforeend',btn(next[work],'workGarden()'))
 }else{
   status.textContent='Grown by '+garden.crew.join(' and ')+'. '+(remaining?'First harvest in '+Math.ceil(remaining/60)+' hours.':'One meal per person each day.')
   if(!remaining&&life.sim.flags['harvest'+life.at]!==life.sim.gameday)row.insertAdjacentHTML('beforeend',btn('Pick a meal · 10 min','pickMeal()'))
 }
}
function workGarden(){if(shared)transmit({op:'garden',at:life.at})}
function pickMeal(){
 const g=life.world.places[life.at].garden,k='harvest'+life.at
 if(g?.work!==4||g.ready>life.time||life.sim.flags[k]===life.sim.gameday)return
 life.sim.flags[k]=life.sim.gameday;life.food=capStat(life.food+28)
 tick(10,'You picked tomatoes and cucumbers from the community garden and made lunch.')
}
function roomPanel(){
 const place=shared.world.places[life.at]
 modal('Shared world','<small>Invite · '+shared.code+'</small><p id="roster"></p><div id="feed" role="log" style="max-height:25vh;overflow:auto;white-space:pre-wrap"></div><form id="roomSay"><label>Share with everyone<input name="line" required maxlength="300"></label><button>Send message</button></form><details><summary>Edit '+esc(place.name)+'</summary><p id="currentPlace"></p><form id="placeEdit"><textarea aria-label="New description" required maxlength="300"></textarea><button>Save description</button><output></output></form></details><p id="roomNotice" role="status"></p>'+btn('Leave world','enterHub()'))
 roomBar()
 const f=box.querySelector('#roomSay'),edit=box.querySelector('#placeEdit')
 f.onsubmit=e=>{e.preventDefault();const text=f.elements.line.value.trim();if(text){transmit({op:'say',text});f.reset()}}
 edit.dataset.rev=place.version||0
 edit.querySelector('textarea').value=place.description
 edit.onsubmit=e=>{
   e.preventDefault()
   const text=edit.querySelector('textarea').value.trim()
   if(!text)return
   edit.querySelector('button').disabled=true
   box.querySelector('#roomNotice').textContent=edit.querySelector('output').textContent=''
   transmit({op:'change',at:life.at,text,rev:Number(edit.dataset.rev)})
 }
}
function personalEvent(){
 const a=life,s=a.sim
 if(s.flags.encounter===s.gameday)return modal('Personal event','You already handled today’s encounter.')
 const line=['A courier left a parcel at the wrong address.','A stallholder needs someone to carry a box.','A street painter asks for help packing up.'][s.gameday%3]
 modal('Personal event','<p>'+line+'</p>'+btn('Help out','helpLocal()')+btn('Walk away','box.close()'))
}
function helpLocal(){
 const s=life.sim;if(s.flags.encounter===s.gameday)return
 s.flags.encounter=s.gameday;s.reputation++;s.bag.coffee++
 tick(15,'You helped out and got coffee in return.','people')
}

const leather='files/front/leather.png',locations='files/front/locations.png'
const sceneCache=new Image();sceneCache.src=locations
styleRoot.setProperty('--hide','url('+leather+')')
styleRoot.setProperty('--places','url('+locations+')')
const palettes={Black:'#191419',Silver:'#bcc4cd',Auburn:'#892f24',Chestnut:'#693d31',Copper:'#bc5d2a',White:'#fff5e3',Rose:'#da7796',Brown:'#703d23',Green:'#4b895d',Blue:'#568eca',Hazel:'#88703a',Ruby:'#bb1639',Gold:'#edad31',Porcelain:'#ffe1ca',Olive:'#b99265',Bronze:'#995738',Umber:'#673d31',Ebony:'#39241d'}
const cm=(initial,min,max,step=1,unit='cm')=>({initial,min,max,step,unit})
const pages={
 Identity:{Pronouns:['She/her','He/him','They/them'],Species:['Human','Feline','Fox','Wolf','Elf','Demon','Angel','Dragon'],Voice:['Low','Warm','Clear','Husky','Bright']},
 Body:{Height:cm(168,130,240),Build:features.Build,Muscle:['Soft','Toned','Defined','Muscular'],'Skin tone':features['Skin tone'],Shoulders:['Narrow','Average','Broad'],Waist:cm(74,45,200),Hips:cm(94,55,220),Thighs:['Slim','Average','Full','Powerful'],Buttocks:['Flat','Small','Round','Large']},
 Face:{'Face shape':['Oval','Angular','Heart','Round','Square'],Eyes:features.Eyes,'Eye shape':['Almond','Round','Hooded','Upturned'],Lips:['Thin','Medium','Full'],'Hair style':features['Hair style'],'Hair color':features['Hair color'],'Hair length':cm(28,0,180),'Facial hair':['None','Stubble','Mustache','Beard'],'Distinctive detail':features['Distinctive detail']},
 Traits:{Ears:['Human','Pointed','Cat','Fox','Wolf'],Tail:['None','Cat','Fox','Wolf','Spade','Scaled'],Horns:['None','Short','Swept','Curled'],Wings:['None','Feathered','Leathery'],Fangs:['None','Short','Long'],Claws:['None','Retractable','Fixed'],Piercings:['None','Ears','Nose','Lip','Nipples','Navel']},
 Anatomy:{'Breast size':['Flat','AA','A','B','C','D','DD','E','F','G','H'],'Breast shape':['Round','Teardrop','Wide set','Pendulous'],'Nipple size':cm(8,2,40,1,'mm'),'Areola diameter':cm(35,10,110,1,'mm'),Penis:['Absent','Present'],'Penis length':cm(15,3,50,.5),'Penis girth':cm(12,3,32,.5),Foreskin:['Intact','Circumcised'],Testicles:['Absent','Present'],'Testicle size':['Small','Medium','Large'],Vagina:['Absent','Present'],'Vaginal depth':cm(10,4,35,.5),'Clitoris length':cm(1,.5,12,.5),Labia:['Small','Average','Prominent'],'Pubic hair':['Natural','Trimmed','Shaved','Strip']},
 Arrival:{Background:['New arrival','Local','Traveler'],'Starting time':['Morning','Afternoon','Evening','Night']}
}
const pageKeys=Object.keys(pages),specs=Object.assign({},...Object.values(pages))
const defaults=()=>Object.fromEntries(Object.entries(specs).map(([k,v])=>[k,v.initial??v[0]]))
const activeField=(k,v)=>!((['Penis length','Penis girth','Foreskin'].includes(k)&&v.Penis!=='Present')||(k==='Testicle size'&&v.Testicles!=='Present')||(['Vaginal depth','Clitoris length','Labia'].includes(k)&&v.Vagina!=='Present')||(k==='Breast shape'&&v['Breast size']==='Flat'))
const displayValue=(k,v)=>esc(v)+(specs[k]?.unit?' '+specs[k].unit:'')
function optionButtons(k,options,value){
 return '<div class="picks">'+options.map((o,i)=>'<button type="button" style="--choice:'+ (palettes[o]?'color-mix(in srgb,'+palettes[o]+' 50%,white)':['#91cefa','#93e3c1','#f3db93','#ffbb79','#ffa3ae','#d1abfa'][i%6])+'" data-pick="'+esc(k)+'" data-opt="'+esc(o)+'" aria-pressed="'+(o===value)+'">'+(palettes[o]?'<i style="background:'+palettes[o]+'"></i>':'')+esc(o)+'</button>').join('')+'</div>'
}
function propertyRow(k,v){
 const s=specs[k]
 return '<fieldset class="prop"><legend>'+k+'</legend>'+(Array.isArray(s)?optionButtons(k,s,v):'<div class="measure">'+[-10,-1,1,10].map((n,i)=>(i===2?'<output>'+displayValue(k,v)+'</output>':'')+'<button type="button" data-step="'+n+'" data-key="'+k+'" aria-label="'+k+' '+(n>0?'plus ':'minus ')+Math.abs(n*s.step)+'" '+((n<0?v<=s.min:v>=s.max)?'disabled':'')+'>'+(n>0?'+':'')+n*s.step+'</button>').join('')+'</div>')+'</fieldset>'
}
function valuesList(v,keys){
 return keys.filter(k=>activeField(k,v)).map(k=>'<div class="fact"><small>'+k+'</small><span>'+displayValue(k,v[k])+'</span></div>').join('')
}
function studio(edit=false,template=null){
 const w=edit?life.world:db.worlds[wi],a=edit?life:template
 const v={...defaults(),...a?.features,Species:a?.look||a?.features?.Species||'Human'}
 let name=a?.name||'',age=a?.age||28,place=a?.at||0,picture=a?.portrait||'',page=0
 const species=pages.Identity.Species.filter(k=>Array.isArray(w.species)&&w.species.includes(k))
 const multi=species.length>1
 if(multi&&!species.includes(v.Species))v.Species=species[0]
 if(!multi)Object.assign(v,{Species:'Human',Ears:'Human',Tail:'None',Horns:'None',Wings:'None',Fangs:'None',Claws:'None'})
 const tabs=edit?pageKeys.slice(0,-1):pageKeys
 const scaffold='<div class="studio"><section class="passport"><div class="likeness"></div><h2></h2><small></small><label class="portraitFile">Choose portrait<input type="file" accept="image/png,image/jpeg,image/webp"></label><div class="facts"></div></section><section class="custom"><div class="steps"></div><form id="design"></form></section></div>'
 if(edit)modal('Edit character',scaffold)
 else{backdrop(w);directory('Create character',scaffold)}
 const panel=(edit?box:root).querySelector('.studio'),form=panel.querySelector('form'),card=panel.querySelector('.passport')
 card.append(panel.querySelector('.steps'))
 const shelf=document.createElement('div')
 shelf.className='templateShelf'
 const items=window.obTemplates.list()
 shelf.innerHTML='<label>Saved characters<select aria-label="Saved characters"><option value="">Choose a character</option></select></label><button type="button">Save character</button><small role="status"></small>'
 const picker=shelf.querySelector('select'),note=shelf.querySelector('small')
 items.forEach((c,i)=>picker.add(new Option(c.name,String(i))))
 picker.disabled=!items.length
 let inherited=a?.campaign
 picker.onchange=()=>{
   const selected=items[picker.value];if(!selected)return
   Object.assign(v,defaults(),selected.features)
   if(!multi)Object.assign(v,{Species:'Human',Ears:'Human',Tail:'None',Horns:'None',Wings:'None',Fangs:'None',Claws:'None'})
   else if(!species.includes(v.Species))v.Species=species[0]
   name=selected.name;age=selected.age;picture=selected.portrait;inherited=selected.campaign
   page=0;render();note.textContent='Loaded '+name+'.'
 }
 shelf.querySelector('button').onclick=()=>{
   if(!valid())return
   const error=window.obTemplates.save({name,age,features:v,portrait:picture,campaign:inherited})
   note.textContent=error||'Saved '+name+' on this device.'
   if(!error){items.push(window.obTemplates.list().at(-1));picker.add(new Option(name,String(items.length-1)));picker.disabled=false}
 }
 card.append(shelf)
 const input=card.querySelector('input')
 input.onchange=async()=>{if(!input.files[0])return
 try{picture=await thumbnail(input.files[0],360,440);preview()}catch{input.parentNode.firstChild.nodeValue='Invalid image. Try again'}}
 function preview(){
 card.querySelector('h2').textContent=name||'New character'
 card.querySelector('small').textContent=age+' years old · '+(multi?v.Species+' · ':'')+v.Pronouns
 const pic=card.querySelector('.likeness')
 pic.style.backgroundImage=picture?'url('+picture+')':''
 pic.innerHTML=picture?'':portraitSVG(v)
 card.querySelector('.facts').innerHTML=valuesList(v,['Height','Build','Hair color','Eyes','Skin tone'])
 }
 function render(){
 preview()
 const key=tabs[page]
 form.dataset.chapter=key
 panel.querySelector('.steps').innerHTML=tabs.map((k,i)=>'<button type="button" data-tab="'+i+'" aria-pressed="'+(i===page)+'">'+k+'</button>').join('')
 const identity='<div class="pair"><label>Name<input name="who" autocomplete="off" value="'+esc(name)+'" maxlength="40" required></label><label>Age<input name="age" type="number" min="18" max="120" value="'+age+'" required></label></div>'
 const review='<p>'+esc(arrivalPaths[v.Background].title+' · '+arrivalPaths[v.Background].skill)+'</p><h3>'+esc(w.name)+'</h3><p>'+esc(w.story)+'</p><fieldset class="prop"><legend>Starting place</legend>'+optionButtons('Place',w.places.map(p=>p.name),w.places[place].name)+'</fieldset><p>'+esc(w.places[place].description)+'</p>'
 form.innerHTML='<div class="split"><h2>'+key+'</h2><small>'+(page+1)+' / '+tabs.length+'</small></div>'+(key==='Identity'?identity:'')+(key==='Arrival'?review:'')+Object.keys(pages[key]).filter(k=>activeField(k,v)&&(multi||k!=='Species'&&(key!=='Traits'||k==='Piercings'))).map(k=>k==='Species'?optionButtons(k,species,v[k]):propertyRow(k,v[k])).join('')+'<div class="foot">'+(page?'<button type="button" data-tab="'+(page-1)+'">Back</button>':'<button type="button" data-cancel>Cancel</button>')+(edit?'<button class="action">Apply changes</button>':'')+(page<tabs.length-1?'<button class="action" type="button" data-tab="'+(page+1)+'">Next '+icon('Go')+'</button>':edit?'':'<button class="action">Begin life</button>')+'</div>'
 }
 form.oninput=()=>{if(page===0){name=form.elements.who.value;age=+form.elements.age.value;form.elements.who.setCustomValidity('');preview()}}
 function valid(){
 if(page===0&&!name.trim())form.elements.who.setCustomValidity('Enter a name.')
 return form.reportValidity()
 }
 panel.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if('cancel'in d)return edit?profile():worlds(wi)
 if('tab'in d){if(!valid())return;page=+d.tab;render();if(edit)box.scrollTop=0;else panel.querySelector('.steps').scrollIntoView({block:'nearest'});return}
 if(d.step){
 const k=d.key,s=specs[k]
 v[k]=Math.min(s.max,Math.max(s.min,v[k]+s.step*Number(d.step)))
 }else if(d.pick){
 if(d.pick==='Place')place=w.places.findIndex(p=>p.name===d.opt)
 else v[d.pick]=d.opt
 if(d.pick==='Species'){
 const kind={Feline:'Cat',Fox:'Fox',Wolf:'Wolf'}[d.opt]
 v.Ears=kind||(d.opt==='Elf'?'Pointed':'Human');v.Tail=kind||(d.opt==='Dragon'?'Scaled':d.opt==='Demon'?'Spade':'None')
 v.Horns=['Demon','Dragon'].includes(d.opt)?'Swept':'None';v.Wings=d.opt==='Angel'?'Feathered':['Demon','Dragon'].includes(d.opt)?'Leathery':'None'
 }
 }else return
 const selector=d.step?'[data-key="'+d.key+'"][data-step="'+d.step+'"]':'[data-pick="'+d.pick+'"][aria-pressed=true]'
 render();form.querySelector(selector)?.focus({preventScroll:true})
 }
 form.onsubmit=e=>{
 e.preventDefault();if(!valid())return
 if(!edit&&page<tabs.length-1){page++;render();return}
 const changes={name:name.trim(),age,features:{...v},look:v.Species,portrait:picture,campaign:inherited}
 if(edit){Object.assign(a,changes);play();profile();return}
 const time=[480,840,1200,1320][pages.Arrival['Starting time'].indexOf(v['Starting time'])]
 const entry={'New arrival':'You follow the address on your lease to ','Local':'You take the familiar shortcut to ',Traveler:'You leave the last stop behind and head for '}[v.Background]
 db.lives.push({...changes,world:structuredClone(w),at:place,time,money:60,energy:80,food:65,bag:0,coat:'Denim',log:[w.opening||entry+w.places[place].name+'.'],chats:{},drafts:{}})
 loadLife(db.lives.length-1)
 }
 render()
}
async function thumbnail(file,width,height){
 if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>12000000)throw Error()
 const image=await createImageBitmap(file),c=document.createElement('canvas')
 c.width=width;c.height=height
 const scale=Math.max(width/image.width,height/image.height)
 c.getContext('2d').drawImage(image,(width-image.width*scale)/2,(height-image.height*scale)/2,image.width*scale,image.height*scale)
 image.close();return c.toDataURL('image/jpeg',.78)
}
function profile(){
 const v={...defaults(),...life.features,Species:life.look}
 modal(life.name,'<div class="stack">'+(life.portrait?'<img class="headshot" alt="" src="'+esc(life.portrait)+'">':'')+'<p>'+life.age+' years old · '+esc(life.look)+'</p>'+btn('Edit appearance','studio(true)','Pen')+pageKeys.slice(0,-1).map(k=>'<details '+(k==='Identity'?'open':'')+'><summary>'+k+'</summary>'+valuesList(v,Object.keys(pages[k]).filter(field=>life.world.species?.length>1||field!=='Species'&&(k!=='Traits'||field==='Piercings')))+'</details>').join('')+btn('Change outfit','outfit()','Shirt')+btn('History','journal()','Book')+'</div>')
}
// The portrait is drawn from saved choices. An uploaded portrait takes precedence.
function portraitSVG(v){
 const hair=palettes[v['Hair color']]||'#302129',skin=palettes[v['Skin tone']]||'#d49174',eyes=palettes[v.Eyes]||'#4a764e'
 const style=v['Hair style'],length=Math.min(94,Number(v['Hair length'])||0)
 const tip=style==='Buzz cut'?91:style==='Short bob'?133:112+length
 const ear=['Cat','Fox','Wolf'].includes(v.Ears),point=v.Ears==='Pointed'
 const side=flip=>'<g transform="'+(flip?'translate(200 0) scale(-1 1)':'')+'">'+
 (ear?'<path fill="'+hair+'" d="M40 67 Q26 32 33 7 Q62 17 78 43Z"/><path fill="#c47e79" d="M46 54 39 21 65 42Z"/>':'')+
 (v.Horns&&v.Horns!=='None'?'<path fill="#664b52" d="M60 56Q23 43 53 6Q44 30 83 34Z"/>':'')+
 '<path fill="'+skin+'" d="M55 98Q'+(point?'9 64':'24 84')+' 27 99Q39 132 58 127Z"/></g>'
 const eye=flip=>'<g transform="'+(flip?'translate(200 0) scale(-1 1)':'')+'"><path d="M57 90Q73 81 89 90" stroke="'+hair+'" stroke-width="3" fill="none"/><path fill="#f8e6d8" d="M58 100Q74 93 88 104Q72 116 58 100Z"/><ellipse cx="74" cy="104" rx="6" ry="6.5" fill="'+eyes+'"/><circle cx="74" cy="104" r="2.6"/><circle cx="76" cy="102" r="1.7" fill="white" stroke="none"/><path d="M54 96 Q74 91 89 105 Q72 95 60 103Z"/></g>'
 return '<svg role="img" aria-label="Character portrait" viewBox="0 0 200 240" fill="#28161b" stroke="#28161b" stroke-width="1.4" stroke-linejoin="round">'+
 (style==='Ponytail'?'<path fill="'+hair+'" d="M117 45 Q188 3 177 101 T197 210 Q135 212 117 45Z"/>':'')+
 '<path fill="'+hair+'" d="M39 99 Q30 20 102 26 Q170 24 161 109 L172 '+tip+' Q97 '+(tip+12)+' 28 '+tip+'Z"/>'+side(false)+side(true)+
 '<path fill="'+skin+'" d="M80 142 L80 171 Q76 182 35 192 L22 240 H178 L165 192 Q122 183 120 171 L120 142Z"/><path fill="#8b3a37" opacity=".36" stroke="none" d="M80 148H120V162L80 179Z"/>'+
 '<path fill="#681930" d="M-4 244Q2 193 52 184L100 229L148 184Q198 193 204 244Z"/><path stroke="#d89c74" fill="none" d="M65 183L100 209L135 183"/><path fill="#e24b57" d="M100 206L105 213L100 220L95 213Z"/>'+
 '<path fill="'+skin+'" d="M46 82Q49 38 100 38Q151 38 154 82L146 128Q141 146 100 164Q59 146 54 128Z"/>'+eye(false)+eye(true)+
 '<path d="M98 111L95 122L102 124" fill="none" stroke="#9f5855"/><path fill="#af4153" d="M84 135Q98 139 116 133Q102 148 84 135Z"/>'+
 (v['Distinctive detail']==='Freckles'?'<path d="M61 117h2m4 2h1m6-4h2m63 2h-2m-4 2h-1m-6-4h-2"/>':v['Distinctive detail']==='Beauty mark'?'<circle cx="133" cy="117" r="2"/>':'')+
 (v['Facial hair']==='Beard'?'<path fill="'+hair+'" d="M53 118Q83 157 100 150Q121 157 147 118L136 153L100 175L64 153Z"/>':'')+
 '<path fill="'+hair+'" d="'+(style==='Buzz cut'?'M42 90Q29 23 101 25Q170 25 158 90L135 56L64 56Z':'M40 132Q9 28 85 25Q151 8 168 73L156 134Q149 76 120 62L132 89Q104 76 92 52Q77 90 49 93Z')+'"/>'+
 (style==='Braids'?Array.from({length:6},(_,i)=>'<ellipse fill="'+hair+'" cx="43" cy="'+(119+i*13)+'" rx="10" ry="11"/><ellipse fill="'+hair+'" cx="157" cy="'+(119+i*13)+'" rx="10" ry="11"/>').join(''):'')+
 (style==='Waves'?'<path fill="'+hair+'" d="M42 73Q14 98 35 133T19 191Q69 177 48 126T56 68M158 73Q186 98 165 133T181 191Q131 177 152 126T144 68"/>':'')+'</svg>'
}

Object.assign(icons,{
 Wallet:'M3 7h17v14H3zM3 7V5l14-3v5M21 12h-7v5h7z',
 Lens:'M3 6h5l2-3h4l2 3h5v14H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 Clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 Messages:'M22 11c0 5-4 9-10 9l-8 2 1-5A9 9 0 1 1 22 11ZM8 10h8m-8 4h5',
 Note:'M5 2h14v20H5ZM5 8h14M9 12h6m-6 4h4',
 Route:'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 Food:'M2 10C3 1 21 1 22 10ZM2 13h20M3 16h18v2l-2 2H5l-2-2Z'
})
function address(i){
 const r=life.world.people[i],last=life.chats[i]?.at(-1)
 return '<button class="contact" onclick="chat('+i+')"><b>'+esc(r.name[0])+'</b><span>'+esc(r.name)+'<small>'+esc(life.drafts[i]?'Draft · '+life.drafts[i]:last?.line||(life.world.places[whereNPC(life,i)]?.name||'Away'))+'</small></span>'+icon('Go')+'</button>'
}
const apps=[
 ['Messages','Messages','#25b66b'],['People','Person','#ad624c'],['Maps','Route','#168ca8'],['Wallet','Wallet','#544965'],
 ['Notes','Note','#db8b22'],['Clock','Clock','#383442'],['Photos','Lens','#b54b89'],['Journal','Book','#6f5ac6'],
 ['Wardrobe','Shirt','#b02b50'],['Bag','Bag','#b86e36'],['Profile','Life','#d33343'],['Display','Tune','#697793']]
function phone(app='Home'){
 const a=life,w=a.world,now=clock().split(' · '),wall=a.wall||0
 const home=apps.map(([title,key,color],i)=>'<button onclick="openApp('+i+')"><span style="--app:'+color+'">'+icon(key)+'</span>'+title+'</button>').join('')
 const people=w.people.map((r,i)=>app==='People'?'<div class="contactCard">'+address(i)+'<small>'+r.age+' · '+esc((w.places[whereNPC(a,i)]?.name||'Away'))+'</small></div>':address(i)).join('')||'<p>No contacts yet.</p>'
 const views={
 Home:'<div class="widget"><small>'+now[0]+' · '+esc(w.name)+'</small><strong>'+now[1]+'</strong>'+esc(w.places[a.at].name)+'</div><div class="apps">'+home+'</div>',
 Messages:people,People:people,
 Wallet:'<div class="bank"><small>Cash on hand</small><h1>$'+a.money+'</h1>'+esc(a.name)+'</div>'+((a.ledger||[]).slice().reverse().map(t=>'<div class="fact"><small>'+esc(t.when)+'</small>'+esc(t.reason)+' <b>'+(t.amount>0?'+':'')+'$'+t.amount+'</b></div>').join('')||'<small>No transactions yet.</small>'),
 Notes:'<label>Private notes<textarea maxlength="4000" rows="12" oninput="life.notes=this.value;save()">'+esc(a.notes||'')+'</textarea></label>',
 Clock:btn('Planner','planner()','Book')+'<h1>'+now[1]+'</h1><p>'+now[0]+'</p><h3>Wait</h3>'+[5,15,30,60].map(n=>btn(n+' min','tick('+n+',&quot;You waited.&quot;)','Clock')).join(''),
 Photos:'<div class="stack">'+[a.portrait,w.poster,...w.places.map(p=>p.photo)].filter(Boolean).map(src=>'<img class="photo" src="'+esc(src)+'" alt="">').join('')+'<label>Add a photo<input type="file" accept="image/png,image/jpeg,image/webp" id="album"></label>'+(a.photos||[]).map((src,i)=>'<img class="photo" src="'+esc(src)+'" alt="Photo '+(i+1)+'">'+btn('Use as wallpaper','life.wall='+(i+2)+';save();phone()')).join('')+'</div>',
 Journal:a.log.slice().reverse().map(x=>'<p>'+esc(x)+'</p>').join('')||'<small>No entries yet.</small>',
 Display:'<h3>Wallpaper</h3>'+btn('City lights','life.wall=0;save();phone()')+btn('Leather','life.wall=1;save();phone()')+btn('Choose a photo','phone(&quot;Photos&quot;)','Lens')+btn(db.military?'Use 24-hour time':'Use 12-hour time','preference(&quot;military&quot;,!db.military);phone(&quot;Display&quot;)')
 }
 const src=wall>=2?a.photos?.[wall-2]:null
 modal('Phone','<div class="device"><div class="screen '+(app==='Home'?'homeScreen':'')+'"><div class="signal"><b>'+now[1]+'</b><i></i><span>▂▄▆ ▰</span></div><div class="appsView">'+(app==='Home'?'':'<h2>'+app+'</h2>')+views[app]+'</div><div class="dockbar">'+btn('Home','phone()','Home')+btn('Close','box.close()','Close')+'</div></div></div>')
 box.classList.add('handset')
 box.querySelector('.screen').style.setProperty('--wall',src?'url('+src+')':wall===1?'var(--hide)':'var(--places)')
 const album=box.querySelector('#album')
 if(album)album.onchange=async()=>{
 const file=album.files[0];if(!file)return
 try{const src=await thumbnail(file,360,640)
 if(a!==life||!album.isConnected)return
 a.photos??=[];a.photos.push(src);save()
 if(temporary){a.photos.pop();throw Error()}
 phone('Photos')
 }catch{album.after('Image could not be saved. Check file size and storage.')}}
}
function openApp(i){
 const actions={Maps:mapView,Wardrobe:outfit,Bag:bag,Profile:profile}
 const name=apps[i][0]
 if(actions[name])actions[name]();else phone(name)
}
function bag(){
 modal('Inventory','<div class="split"><small>'+life.bag+' snacks</small><b>$'+life.money+'</b></div><div class="stack">'+(life.bag?choice(icon('Food')+' Eat a snack','+25 food · 2 min','eat()'):btn('Find a shop','mapView()','Map'))+'<h3>Supplies</h3>'+Object.entries(life.sim.bag).filter(([,n])=>n>0).map(([k,n])=>panelRow(k,n)).join('')+taskButtons(['coffee','meal','medicine'])+btn('Market','market()','Bag')+'<h3>Equipped</h3>'+Object.entries(currentKit()).map(([k,v])=>'<div class="fact"><small>'+k+'</small>'+esc(v.item)+' · '+esc(v.dye)+'</div>').join('')+btn('Change outfit','outfit()','Shirt')+'</div>')
}
function enhancePlay(){
 const a=life,p=a.world.places[a.at],scene=root.querySelector('.scene')
 if(p.photo){scene.classList.add('photoScene');scene.style.setProperty('--photo','url('+p.photo+')')}
 else if(a.world.id==='red'&&a.at<3){scene.classList.add('redwater');scene.style.setProperty('--view',a.at*50+'%')}
 const rail=root.querySelector('aside')
 const row=rail.querySelectorAll('.split')[1]
 row.classList.add('identity')
 row.insertAdjacentHTML('afterbegin','<button aria-label="View character" class="avatar" onclick="profile()">'+(a.portrait?'<img src="'+esc(a.portrait)+'" alt="">':portraitSVG({...defaults(),...a.features}))+'</button>')
 root.querySelector('.read>.pair').insertAdjacentHTML('beforebegin','<div class="eyebrow">Here &amp; now</div>')
 const quick=document.createElement('div')
 quick.className='quick'
 quick.innerHTML=btn('Phone','phone()','Phone')+btn('Map','mapView()','Map')+btn('Bag','bag()','Bag')+btn('Outfit','outfit()','Shirt')
 root.querySelector('.layout').append(quick)
}

function forgeTools(forge,w,form,f,issue){
 const right=forge.querySelector('article'),left=forge.querySelector('section')
 const bar=document.createElement('div')
 bar.className='forgeBar'
 bar.innerHTML='<h1>World studio</h1><nav>'+['Details','Locations','Cast','Preview'].map((k,i)=>'<button data-chapter="'+i+'">'+k+'</button>').join('')+'</nav>'
 forge.before(bar)
 const extra=document.createElement('div')
 extra.className='chapter stack';extra.hidden=true
 right.append(extra)
 const open=document.createElement('label')
 open.innerHTML='Opening scene<textarea name="opening" maxlength="900" placeholder="What happens when someone arrives?"></textarea>'
 form.append(open);form.elements.opening.value=w.opening||''
 f.insertAdjacentHTML('afterbegin','<label>Location picture<input name="photo" type="file" accept="image/png,image/webp,image/jpeg"></label><small id="pictureState"></small>')
 f.elements.photo.onchange=async()=>{
 const file=f.elements.photo.files[0];if(!file)return
 const b=f.querySelector('button')
 b.disabled=true
 try{const result=await thumbnail(file,900,300);if(f.elements.photo.files[0]===file){f.dataset.photo=result;f.querySelector('#pictureState').textContent='Picture ready.'}}
 catch{issue.textContent='Choose a PNG, JPEG or WebP under 12 MB.'}
 finally{b.disabled=false}}
 const select=n=>{
 bar.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',n===i+''))
 }
 function tab(n){
 select(String(n))
 form.hidden=n>1;extra.hidden=n<2
 right.querySelector('h2').textContent=['World details','World details','Residents','World preview'][n]
 if(n===2){
 extra.innerHTML=w.people.map((r,i)=>'<div class="fact"><b>'+esc(r.name)+' · '+r.age+'</b><small>'+esc(w.places[r.at].name)+'</small><button data-delete="'+i+'">Remove</button></div>').join('')+(w.places.length?'<form id="residentForm"><label>Name<input name="who" maxlength="36" required></label><label>Age<input name="age" type="number" min="18" max="120" required value="28"></label><label>Home<select name="home">'+w.places.map((p,i)=>'<option value="'+i+'">'+esc(p.name)+'</option>').join('')+'</select></label><label>Arrives (hour)<input name="start" type="number" required min="6" max="22" value="9"></label><label>Leaves (hour)<input name="end" type="number" required min="7" max="23" value="17"></label><label>Personality<select name="trait"><option>Outgoing</option><option>Reserved</option><option>Ambitious</option><option>Creative</option></select></label><label>Favorite gift<select name="favorite"><option>coffee</option><option>flowers</option><option>meal</option><option>scarf</option><option>sketch</option></select></label><button>Add resident</button></form>':'<p>Add a location first.</p>')
 const cast=extra.querySelector('form')
 if(cast)cast.onsubmit=e=>{e.preventDefault();const q=cast.elements;if(!q.who.value.trim())return;if(+q.start.value>=+q.end.value){q.end.setCustomValidity('Choose an hour after arrival.');q.end.reportValidity();cast.oninput=()=>q.end.setCustomValidity('');return}w.people.push({start:+q.start.value,end:+q.end.value,trait:q.trait.value,favorite:q.favorite.value,name:q.who.value.trim(),age:+q.age.value,at:+q.home.value});tab(2)}
 extra.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{w.people.splice(+b.dataset.delete,1);tab(2)})
 }
 if(n===3)extra.innerHTML=(w.poster?'<img class="headshot" src="'+esc(w.poster)+'" alt="">':'')+'<h2>'+esc(form.elements.world.value||'Untitled')+'</h2><small>'+esc((w.tags||[]).join(' · '))+'</small><p>'+esc(form.elements.story.value)+'</p><p>'+esc(form.elements.opening.value)+'</p>'+w.places.map(p=>'<div class="fact"><b>'+esc(p.name)+'</b><small>'+esc(p.act)+'</small></div>').join('')
 }
 bar.onclick=e=>{if(!e.target.hasAttribute('data-chapter'))return;const n=+e.target.dataset.chapter;tab(n);(n===1?left:right).scrollIntoView({block:'start'})}
 form.oninvalid=()=>tab(0)
 form.addEventListener('invalid',()=>tab(0),true)
 select('0')
 return ()=>{if(!extra.hidden)tab(+(bar.querySelector('[aria-pressed=true]').dataset.chapter))}
}

// The life is the persisted owner. No functions, timers or network handles go into a save.
const calendarDays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
const skills=['Charisma','Physical','Intellectual','Artistic','Cooking','Dancing','Willpower','Stealth','Dominance','Disinhibition']
const capStat=n=>Math.max(0,Math.min(100,Math.round(n)))
const pickAt=(a,act)=>a.world.places.findIndex(p=>p.act===act)
const level=(a,k)=>Math.min(10,Math.floor((a.sim.xp[k]||0)/10))
function practice(a,k,n=2){a.sim.xp[k]=Math.min(100,(a.sim.xp[k]||0)+n)}
function roll(a){
 const s=a.sim;s.seed=(Math.imul(1664525,s.seed)+1013904223)>>>0
 return s.seed/4294967296
}
function syncClock(a){
 const s=a.sim
 s.gameday=1+Math.floor(a.time/1440);s.hour=Math.floor(a.time/60)%24;s.minute=a.time%60
 s.pcmoney=a.money
 s.pcneeds={Rest:a.energy*10,Composure:s.mood*10,Relaxation:s.social*10}
}
function initLife(a){
 if(!a.sim){
 const home=pickAt(a,'Sleep')
 a.sim={version:1,seed:((a.age+1)*18391+a.time+a.name.length)>>>0,home:home<0?0:home,health:100,mood:72,social:65,hygiene:90,water:82,bladder:95,
 xp:{},bag:{coffee:1,groceries:2,flowers:1,condoms:3,cloth:0,medicine:0},weather:'Rain',season:'Spring',people:[],events:[],news:[],plans:[],flags:{},discoveries:[],reputation:0,project:0,weeklydebt:a.world.rent??60,
 obscuraWorld:{forms:Sim.KIND_IDS.map(kind=>({kind,name:kind[0].toUpperCase()+kind.slice(1)}))}}
 const v=a.features||{}
 if(v.Build==='Athletic')practice(a,'Physical',10)
 if(v.Background==='Local')practice(a,'Charisma',10)
 if(v.Background==='Traveler')practice(a,'Willpower',10)
 syncClock(a);Sim.baseOf(a.sim);Sim.ensureRent(a.sim);Sim.driftOf(a.sim)
 }
 syncClock(a)
 const s=a.sim
 a.world.people.forEach((r,i)=>{
 s.people[i]??={anchor:r.at,trust:0,romance:0,dates:0,status:'Acquaintance',last:-1,mood:55,met:false,trait:r.trait||['Outgoing','Reserved','Ambitious','Creative'][i%4],favorite:r.favorite||['coffee','flowers','meal','scarf'][i%4],memory:Sim.newMemory(r.name),friends:{},lastGain:{},refused:[],penis:r.penis??(i%2===1),vagina:r.vagina??(i%2===0)}
 })
 if(!s.discoveries.includes(a.at))s.discoveries.push(a.at)
 Sim.look(s)
 return s
}
function pcAccess(a){
 const pc={skill_level:k=>level(a,k),raise_skill:(k,n)=>practice(a,k,Math.max(2,n)),skillcheck_rate:(k,d)=>Math.max(.04,Math.min(.98,.72+(level(a,k)-d)*.09-Sim.strainPenalty(a.sim)))}
 pc.skillcheck=(k,d)=>Sim.levelFrom(pc,k,()=>roll(a))>=d
 return pc
}
function whereNPC(a,i,t=a.time){
 const s=a.sim,n=s.people[i],r=a.world.people[i],h=Math.floor(t/60)%24
 const date=s.plans.find(x=>x.i===i&&t>=x.time&&t<x.time+60)
 if(date)return date.at
 if(n.visiting>t)return s.home
 if(h<6||h>=23)return n.status==='Spouse'?s.home:-1
 const start=r.start??(i%2?7:14),end=r.end??(i%2?15:23)
 if(start<end?h>=start&&h<end:h>=start||h<end)return n.anchor
 const open=a.world.places.map((p,j)=>j).filter(j=>j!==s.home&&j!==n.anchor)
 return open.length?open[(Math.floor(t/1440)+Math.floor(h/3)+i)%open.length]:n.anchor
}
function placeFor(a,i=a.at){
 const p=a.world.places[i]
 return {key:'location'+i,name:p.name,kind:p.kind||({Work:'food',Shop:'shop',Sleep:'lodging',Explore:'outdoors',Clinic:'healer',Gym:'gathering',Club:'entertainment',Library:'gathering',Park:'outdoors'}[p.act]||'outdoors')}
}
function addNote(a,text){
 a.log.push(clock(a)+' — '+text)
 if(a.log.length>300)a.log.splice(0,a.log.length-300)
}
function bulletin(a,text){
 a.sim.news.unshift({day:a.sim.gameday,text});a.sim.news.length=Math.min(36,a.sim.news.length)
 addNote(a,text)
}
function recordPayment(a,amount,reason,kind,already=false){
 if(!amount)return
 a.money+=amount;a.sim.pcmoney=a.money
 if(!already)Sim.ledgerAdd(a.sim,{amount,kind,what:reason})
 a.ledger??=[];a.ledger.push({when:clock(a),amount,reason});a.ledger=a.ledger.slice(-100)
}
function reconcile(a,reason){
 const change=a.sim.pcmoney-a.money
 if(change)recordPayment(a,change,reason,'other',true)
}
function connectNPC(a,i,reason,change,romance=0,weight=1){
 const s=a.sim,n=s.people[i]
 n.trust=capStat(n.trust+change);n.romance=capStat(n.romance+romance)
 n.memory=Sim.compact(Sim.remember(Sim.feelTowards(n.memory,'player',change),{day:s.gameday,text:reason,weight}))
 n.last=s.gameday;n.met=true
 if(['Friend','Acquaintance'].includes(n.status))n.status=n.trust>=20?'Friend':'Acquaintance'
}
function dailyLife(a){
 const s=a.sim
 s.season=['Spring','Summer','Autumn','Winter'][Math.floor((s.gameday-1)/28)%4]
 s.weather=roll(a)<.33?(s.season==='Winter'?'Snow':'Rain'):roll(a)<.4?'Cloudy':'Clear'
 if(Sim.turnDays(s).length){s.mood=20;bulletin(a,'Burnout caught up with you. Take a day away from work.')}
 Sim.fadeHeat(s)
 for(const vote of Sim.turnWeek(s,{pc:()=>pcAccess(a)},{rng:()=>roll(a)})){
 bulletin(a,vote.what==='decided'?vote.title+(vote.passed?' passed.':' failed.'):vote.what==='paid'?'Venture dividend: $'+vote.amount+'.':'An investment failed.')
 }
 reconcile(a,'Venture dividend')
 for(const ev of Sim.tickBase(s,{artistic:level(a,'Artistic'),raining:s.weather==='Rain',rng:()=>roll(a)})){
 const name=Sim.UPGRADES.find(x=>x.id===ev.id)?.the
 const text={built:'Finished building '+name+'.',paid:'Earned $'+ev.amount+' from '+name+'.',weathered:'The rain damaged '+name+'.',fruit:'Two pieces of fruit ripened.',eggs:'Fresh eggs in the fridge.',hens:'The unfed hens wandered off.'}[ev.what]
 if(text)bulletin(a,text)
 }
 reconcile(a,'Home income')
 if((s.gameday-1)%7===0){
 const bill=Sim.payRent(s);reconcile(a,'Weekly rent')
 bulletin(a,'Rent paid: $'+bill.paid+(bill.owed?'. Balance carried forward: $'+bill.owed:'.'))
 Sim.tilt(s,'money',Math.round(roll(a)*30)-15)
 }
 s.people.forEach((n,i)=>{
 n.mood=capStat(35+roll(a)*55+n.trust/10)
 if(n.last>0&&s.gameday-n.last>5&&n.status!=='Spouse')n.trust=capStat(n.trust-1)
 if(n.trust>=30&&s.gameday%3===i%3){
 const line=n.status==='Spouse'?'Can we have dinner together tonight?':'I have a free hour later. Want to meet up?'
 ;(a.chats[i]??=[]).push({stamp:clock(a),line});a.chats[i]=a.chats[i].slice(-80)
 bulletin(a,a.world.people[i].name+' left a message.')
 }
 })
 s.offer={day:s.gameday,at:(s.gameday-1)%a.world.places.length,type:s.gameday%4,done:false}
 const offer=contracts[s.offer.type]
 bulletin(a,offer.name+' at '+a.world.places[s.offer.at].name+' until midnight.')
}
function hourly(a){
 const s=a.sim
 if(s.hour===0)dailyLife(a)
 const groups=new Map()
 s.people.forEach((n,i)=>{
 const j=whereNPC(a,i);if(j<0)return
 const other=groups.get(j)
 if(other!==undefined&&s.hour%3===0){
 const m=s.people[other],delta=roll(a)<.16?-2:1
 n.friends[other]=capStat((n.friends[other]||0)+delta)
 m.friends[i]=capStat((m.friends[i]||0)+delta)
 if(n.friends[other]===5&&delta>0)bulletin(a,a.world.people[i].name+' and '+a.world.people[other].name+' are getting to know each other.')
 }
 groups.set(j,i)
 })
 if(!a.food||!s.water||!a.energy)s.health=capStat(s.health-5)
 else if(a.food>40&&s.water>40&&a.energy>50)s.health=capStat(s.health+2)
 if(!s.bladder){s.bladder=85;s.hygiene=0;s.mood=capStat(s.mood-18);bulletin(a,'You needed a bathroom sooner. Time to clean up.')}
 if(!s.hygiene||!s.social)s.mood=capStat(s.mood-3)
}
function advance(a,minutes,kind='other'){
 const s=a.sim
 let left=minutes
 while(left>0){
 const step=Math.min(60-a.time%60,left)
 const passed=n=>Math.floor((a.time+step)/n)-Math.floor(a.time/n)
 Sim.withDoing(s,kind,()=>Sim.addTime(s,step))
 a.food=capStat(a.food-passed(kind==='sleep'?32:16))
 s.water=capStat(s.water-passed(kind==='sleep'?30:13))
 s.bladder=capStat(s.bladder-passed(11));s.hygiene=capStat(s.hygiene-passed(26));s.social=capStat(s.social-passed(45))
 a.energy=capStat(a.energy+(kind==='sleep'?passed(5):-passed(16)))
 a.time+=step;left-=step;syncClock(a)
 if(a.time%60===0)hourly(a)
 for(const plan of s.plans){
 if(!plan.notified&&a.time>=plan.time){plan.notified=true;bulletin(a,a.world.people[plan.i].name+' is waiting at '+a.world.places[plan.at].name+'.')}
 if(a.time>=plan.time+60){
 connectNPC(a,plan.i,'You missed the meetup.',-9,-4,5);bulletin(a,'You stood up '+a.world.people[plan.i].name+'.')
 }
 }
 s.plans=s.plans.filter(p=>a.time<p.time+60)
 syncClock(a);Sim.look(s)
 }
}
const contracts=[
 {name:'Deliver a packed meal',item:'meal',reward:32},
 {name:'Repair a torn curtain',item:'cloth',reward:23},
 {name:'Bring coffee for the crew',item:'coffee',reward:19},
 {name:'Help unload supplies',reward:24}
]
function career(a,n){
 const s=a.sim,p=placeFor(a),job=Sim.jobsOf(s)[p.key]
 if(!job||!Sim.shiftOn(s,job.line)||Sim.hoursLeft(s,job.line)*60-s.minute<n*60||a.energy<12*n||s.health<15||!a.food||!s.water)return null
 const setup={pc:()=>pcAccess(a),ob_time:{advance_time:m=>advance(a,m,'work')},ob_needs:{tire:v=>a.energy=capStat(a.energy-v/10)},ob_adjust_income:v=>Math.round(v*2*Sim.moneyFactor(s))}
 Sim.startShift(s,p)
 for(let i=0;i<n;i++)Sim.workHour(setup,s,()=>roll(a))
 const pay=Sim.endShift(setup,s)
 reconcile(a,'Shift at '+p.name)
 a.energy=capStat(a.energy-4*n);s.mood=capStat(s.mood-3*n)
 return pay
}
function localReply(a,i,line,here){
 const n=a.sim.people[i],at=whereNPC(a,i),place=at<0?'home for the night':a.world.places[at].name
 const latest=n.memory.events.at(-1)?.text
 if(/where|location|working/i.test(line))return 'I’m at '+place+'.'
 if(/remember|last time/i.test(line))return latest?'I remember. '+latest:'We haven’t had much time together yet.'
 if(/how are|how.s it/i.test(line))return n.mood<48?'Honestly? It’s been a shit day. I could use a break.':'Pretty good. I’m thinking about picking up some '+n.favorite+' later.'
 if(/date|meet|when|plan/i.test(line)){
 const plan=a.sim.plans.find(p=>p.i===i)
 return plan?'We agreed on '+clock({time:plan.time})+' at '+a.world.places[plan.at].name+'.':n.trust>=10?'Sure. Pick a time and place in Plans.':'Let’s spend a little time together first.'
 }
 if(/like|favorite|gift/i.test(line))return 'I’m partial to '+n.favorite+'.'
 const lines=[['Hey, good to see you.','What’s on your mind?','If you’ve got time, let’s catch up.'],['Hey. Give me a second.','I’m listening.','I’d rather talk somewhere quiet.'],['I’ve got five minutes.','What’s the plan?','I could use a hand today.'],['I was just sketching.','Tell me more.','Want to see what I’m working on?']]
 return lines[i%4][(a.chats[i]?.length/2|0)%3]+(!here&&at>=0?' I’m at '+place+'.':'')
}

const moneyText=n=>'$'+n
const panelRow=(l,v)=>'<div class="fact"><small>'+esc(l)+'</small><span>'+esc(v)+'</span></div>'
const callBtn=(title,call,hint='',enabled=true)=>'<button class="choice split" '+(enabled?'onclick="'+call+'"':'disabled')+'><span>'+esc(title)+'</span><small>'+esc(hint)+'</small></button>'
const groupBox=(title,html)=>'<section class="simGroup"><h3>'+esc(title)+'</h3>'+html+'</section>'
const simPanel=(title,body)=>modal(title,'<div class="simSheet">'+body+'</div>')
const keyCall=(fn,k)=>fn+'(&quot;'+k+'&quot;)'
// A background starts a personal story. Progress belongs to this life, even in a shared world.
const arrivalPaths={
 'New arrival':{
   title:'A spare key',skill:'Cooking',place:'Work',
   hook:'The previous tenant left a key in an envelope. Inside is a handwritten invitation to a supper club. The cook who held it together just quit.',
   first:'Test the handwritten recipe',second:'Serve the first table',
   scene:'The last plate comes back clean. A regular asks if you can make this a weekly thing. The owner would rather sell the recipe outright.',
   sell:'Sell the recipe',keep:'Keep the supper club',gig:'Cook for the regulars',result:'You kept a table open for the neighborhood.'},
 Local:{
   title:'The missing roll',skill:'Artistic',place:'Library',
   hook:'A friend has found a roll of old negatives in a coat pocket. You recognize the street before the buildings came down.',
   first:'Develop the negatives',second:'Identify the storefronts',
   scene:'A collector offers cash for the originals. The neighborhood archive can only pay for guided walks, but it will keep the photos public.',
   sell:'Sell the negatives',keep:'Start walking tours',gig:'Lead a photo walk',result:'The old street lives on in your walking tour.'},
 Traveler:{
   title:'Last bus out',skill:'Charisma',place:'Park',
   hook:'A folded bus timetable falls out of your bag. Someone has circled three stops and scrawled a warning about the last connection.',
   first:'Check the missed connections',second:'Interview stranded passengers',
   scene:'A publisher wants your notes for a pocket guide. A group of night workers asks you to keep running the route in person instead.',
   sell:'Sign the publishing deal',keep:'Run the night route',gig:'Guide the last connection',result:'You started a late service for people coming off shift.'}
}
function arrivalInfo(a){
 const path=arrivalPaths[a.features?.Background]||arrivalPaths['New arrival']
 const s=a.sim,story=s.arrivalStory??={step:0,last:0,shifts:0,earnings:0}
 const found=pickAt(a,path.place),at=found>=0?found:a.world.places.length>1?(s.home+1)%a.world.places.length:s.home
 return {path,story,at,venue:a.world.places[at].name}
}
function arrivalPage(){
 const a=life,s=a.sim,{path,story:t,at,venue}=arrivalInfo(a)
 const home=a.world.places[s.home].name
 const place=t.step===0?s.home:at,here=a.at===place
 const cost=t.step===0?20:t.step===1?45:60
 const ready=here&&a.energy>=12&&a.food>=10&&s.health>=10
 const text=t.step===0?path.hook:t.step===1?'The next lead is at '+venue+'. You need to meet the people who use the place.':t.step===2?path.scene:t.step===3?path.result:'You took the offer. The money is in your account.'
 let actions=''
 if(t.step<2||t.step===3){
   if(t.step===3&&t.last===s.gameday)actions='<p>Come back tomorrow for another shift.</p>'
   else if(!here)actions=callBtn('Go to '+(place===s.home?home:venue),'travelArrival()',journey()+' min')
   else actions=callBtn([path.first,path.second,'',path.gig][t.step],'advanceArrival('+t.step+')',ready?cost+' min · '+path.skill:'Need 12 energy, 10 food and 10 health',ready)
 }else if(t.step===2){
   actions=callBtn(path.sell,'advanceArrival(2,false)','$90 once')+callBtn(path.keep,'advanceArrival(2,true)','$24–44 per shift · 1 hour')
 }
 const details=panelRow('Location',t.step===0?home:venue)+panelRow('Skill',path.skill+' · Level '+level(a,path.skill))+panelRow('Income','$'+t.earnings)+(t.step===3?panelRow('Shifts',t.shifts):'')
 simPanel(path.title,'<p>'+esc(text)+'</p>'+groupBox('Your lead',details+actions))
}
function travelArrival(){
 const {story,at}=arrivalInfo(life)
 if(![0,1,3].includes(story.step))return
 const target=story.step===0?life.sim.home:at
 if(life.at===target)return
 walk(target);arrivalPage()
}
function advanceArrival(step,keep){
 const a=life,s=a.sim,{path,story:t,at}=arrivalInfo(a)
 if(t.step!==step||step>3)return
 let mins=0,line='',pay=0
 if(step===2){
   if(typeof keep!=='boolean')return
   t.step=keep?3:4
   if(keep){s.reputation+=3;line=path.result}
   else{pay=90;line=path.sell+' · $90.'}
 }else{
   if(a.at!==(step===0?s.home:at)||a.energy<12||a.food<10||s.health<10||step===3&&t.last===s.gameday)return
   mins=step===0?20:step===1?45:60
   a.energy-=step===0?3:8
   practice(a,path.skill,step===3?4:6)
   if(step===0){t.step=1;line=path.first+'. You now know where to go next.'}
   if(step===1){
     t.step=2;line=path.second+'. Two offers are on the table.'
     const i=a.world.people.findIndex((r,j)=>whereNPC(a,j)===at)
     if(i>=0){connectNPC(a,i,path.title+': helped with the first visit.',6);line+=' '+a.world.people[i].name+' put in a good word.'}
   }
   if(step===3){t.last=s.gameday;t.shifts++;pay=24+2*level(a,path.skill);line=path.gig+' · Earned $'+pay+'.'}
 }
 if(pay){recordPayment(a,pay,path.title,'work');t.earnings+=pay}
 tick(mins,line,'work');arrivalPage()
}
function lifeExtras(){
 const a=life,s=a.sim,read=root.querySelector('.read'),here=a.world.places[a.at]
 const meter=(k,n)=>'<div><div class="split"><small>'+k+'</small>'+n+'</div><meter aria-label="'+k+'" value="'+n+'" max="100" style="--bar:'+(n<25?'#f94b60':'#b4c9b0')+'"></meter></div>'
 root.querySelector('.stats').insertAdjacentHTML('beforeend',meter('Water',s.water)+meter('Health',s.health)+meter('Hygiene',s.hygiene)+meter('Mood',s.mood))
 const info=calendarDays[(s.gameday-1)%7]+' · '+s.season+' · '+s.weather
 root.querySelector('.scene .eyebrow').insertAdjacentHTML('afterend','<small class="weather">'+info+'</small>')
 const bar='<div class="lifeTabs">'+[['Daily life','routine()','Life'],['People','peopleBook()','Person'],['Planner','planner()','Clock'],['Skills','progressBook()','Book'],['Town','town()','World']].map(([name,fn,k])=>btn(name,fn,k)).join('')+'</div>'
 read.insertAdjacentHTML('afterbegin',bar)
 const warnings=[['Hungry',a.food],['Thirsty',s.water],['Exhausted',a.energy],['Bathroom',s.bladder],['Unwell',s.health],['Needs a wash',s.hygiene]].filter(v=>v[1]<20).map(v=>v[0])
 if(warnings.length)read.querySelector('.lifeTabs').insertAdjacentHTML('afterend',btn(esc(warnings.join(' · ')),'routine()','Life','needsAlert'))
 const actions=read.querySelector('.pair')
 let more=s.league?.bout?choice('Resume fight',esc(s.league.bout.them.name),'showBout()'):''
 if(!shared&&a.world.id==='red'&&a.world.places[5]?.name==='Lantern Library'&&a.world.people[0]?.name==='Rin')more+=choice('The last crossing',chapters[s.storyStep||0]?.[0]||'Epilogue','ferryStory()')
 const lead=arrivalInfo(a)
 if(lead.story.step!==4)more+=choice(lead.path.title,['Start','Follow up','Decide','Shift'][lead.story.step],'arrivalPage()')
 if(a.at===s.home)more+=choice('Home','Kitchen & upgrades','residence()')
 if(!['Work','Shop','Sleep','Clinic','Gym','Library','Club','Park'].includes(here.act))more+=choice('Forage','30 min','doTask(&quot;forage&quot;)')
 if(a.at===s.offer?.at&&!s.offer.done)more+=choice('Local request','$'+contracts[s.offer.type].reward,'town()')
 if(Sim.metHere(s,placeFor(a)).length)more+=choice('Transformations','Optional','formsPanel()')
 for(const plan of s.plans)if(plan.at===a.at&&a.time>=plan.time)more+=choice('Meet '+esc(a.world.people[plan.i].name),'Keep plan','meet('+plan.i+')')
 actions.insertAdjacentHTML('beforeend',more)
 if(!shared)root.querySelector('.read>p').textContent=here.description
}
function routine(){
 const s=life.sim,r=Sim.strainNow(s)
 const needs=[['Rest',life.energy],['Food',life.food],['Water',s.water],['Bladder',s.bladder],['Hygiene',s.hygiene],['Health',s.health],['Mood',s.mood],['Social',s.social],['Fatigue',r.fatigue],['Stress',r.stress],['Strain',r.strain]]
 simPanel('Daily life',groupBox(clock(),'<div class="needsGrid">'+needs.map(([k,v])=>panelRow(k,v+'/100')).join('')+'</div>')+groupBox('Take care of yourself',taskButtons(['water','toilet','wash','rest','nap','breathe','meal','medicine','aid','stretch']))+groupBox('Free time',taskButtons(['study','train','dance','draw','practice','read','journal','forage']))+callBtn('Home',life.at===s.home?'residence()':'walk('+s.home+')',life.at===s.home?'Open':'10 min'))
}
const tasks={
 water:['Drink water',2,'+45 water',a=>{a.sim.water+=45;a.sim.bladder-=8}],
 toilet:['Use bathroom',4,'Empty bladder',a=>a.sim.bladder=100],
 wash:['Wash up',10,'+40 hygiene',a=>a.sim.hygiene+=40],
 rest:['Take a break',20,'+12 energy',a=>{a.energy+=12;a.sim.mood+=4}],
 nap:['Nap',90,'Rest',a=>a.energy+=8,'sleep'],
 breathe:['Unwind',15,'Ease stress',a=>{a.sim.mood+=12;Sim.ease(a.sim,2)}],
 meal:['Eat a packed meal',15,'+55 food',a=>{a.food+=55;a.sim.health+=4},'other','meal'],
 medicine:['Use medicine',5,'+30 health',a=>a.sim.health+=30,'other','medicine'],
 aid:['Community meal',45,'Free if hungry',a=>{a.food+=38;a.sim.water+=30}],
 stretch:['Stretch',10,'Ease fatigue',a=>{Sim.bump(a.sim,'fatigue',-5);a.sim.mood+=4}],
 study:['Study',45,'Intellectual',a=>practice(a,'Intellectual',4),'study'],
 train:['Strength training',45,'Physical',a=>{practice(a,'Physical',4);a.energy-=10;a.sim.hygiene-=15},'training'],
 dance:['Practice dancing',30,'Dancing',a=>{practice(a,'Dancing',4);a.sim.mood+=8},'training'],
 draw:['Sketch',40,'Artistic',a=>{practice(a,'Artistic',4);a.sim.bag.sketch=(a.sim.bag.sketch||0)+1},'study'],
 practice:['Rehearse a speech',25,'Charisma',a=>practice(a,'Charisma',3),'study'],
 read:['Read a book',30,'Willpower',a=>{a.sim.mood+=8;practice(a,'Willpower',3)},'study'],
 journal:['Write in your diary',15,'Ease strain',a=>{Sim.ease(a.sim,3);a.sim.mood+=5}],
 forage:['Search for materials',30,'Cloth or groceries',a=>{const k=roll(a)<.5?'cloth':'groceries';a.sim.bag[k]++;return 'Found '+k+'.'}],
 bath:['Take a bath',20,'Full hygiene',a=>{a.sim.hygiene=100;a.sim.mood+=20;Sim.ease(a.sim,5)}],
 cook:['Cook two meals',35,'1 groceries',a=>{practice(a,'Cooking',4);a.sim.bag.meal=(a.sim.bag.meal||0)+2+(level(a,'Cooking')>=3?1:0)},'other','groceries'],
 sew:['Sew a scarf',45,'1 cloth',a=>{practice(a,'Artistic',3);a.sim.bag.scarf=(a.sim.bag.scarf||0)+1},'other','cloth'],
 eggs:['Make an omelet',15,'1 egg',a=>{a.sim.dormfridge.eggs--;a.food+=42;practice(a,'Cooking')}],
 fruit:['Eat fresh fruit',5,'1 fruit',a=>{a.sim.dormfoodstash.fruit--;a.food+=22;a.sim.water+=10}],
 feed:['Feed the hens',5,'1 groceries',a=>Sim.baseOf(a.sim).coopFed=a.sim.gameday,'other','groceries'],
 coffee:['Drink coffee',5,'+16 energy',a=>{a.energy+=16;a.sim.bladder-=10},'other','coffee']
}
function allowedTask(k){
 const s=life.sim,t=tasks[k]
 if(!t||t[5]&&!s.bag[t[5]])return false
 if(['cook','sew','bath','eggs','fruit','feed'].includes(k)&&life.at!==s.home)return false
 if(k==='bath')return Sim.working(s,'tub')
 if(k==='eggs')return s.dormfridge?.eggs>0
 if(k==='fruit')return s.dormfoodstash?.fruit>0
 if(k==='feed')return Sim.working(s,'coop')&&Sim.baseOf(s).coopFed!==s.gameday
 if(k==='aid')return life.food<30
 if(['dance','train','forage'].includes(k))return life.energy>=20&&s.health>=15
 return true
}
function taskButtons(keys){return keys.map(k=>{const t=tasks[k];return callBtn(t[0],keyCall('doTask',k),t[1]+' min · '+t[2],allowedTask(k))}).join('')}
function normalize(a){
 for(const k of ['energy','food'])a[k]=capStat(a[k])
 for(const k of ['water','hygiene','bladder','health','social','mood'])a.sim[k]=capStat(a.sim[k])
}
function doTask(k){
 if(!allowedTask(k))return
 const [label,time,,apply,kind,item]=tasks[k]
 if(item)life.sim.bag[item]--
 const result=apply(life);normalize(life)
 tick(time,typeof result==='string'?result:label+' · '+time+' min.',kind)
}
function progressBook(){
 const a=life,s=a.sim
 simPanel('Skills & milestones',callBtn(arrivalInfo(a).path.title,'arrivalPage()','Background')+groupBox('Practice',skills.map(k=>panelRow(k,'Level '+level(a,k)+' · '+(s.xp[k]||0)+'/100')).join(''))+groupBox('Milestones',[
 ['Explore every location',s.discoveries.length,a.world.places.length],['Build a friendship',s.people.filter(n=>n.trust>=20).length,1],['Keep a date',s.people.reduce((t,n)=>t+n.dates,0),1],['Finish five shifts',Object.values(Sim.jobsOf(s)).reduce((t,j)=>t+j.shifts,0),5],['Improve your home',Object.keys(Sim.baseOf(s).built).length,3],['Pay the first rent',s.lastpaymentday?1:0,1]
 ].map(([k,n,m])=>panelRow(k,n>=m?'Complete':n+' / '+m)).join(''))+callBtn('Body changes','formsPanel()','View')+callBtn('Daily life','routine()','Practice'))
}
function residence(){
 const a=life,s=a.sim,b=Sim.baseOf(s)
 if(a.at!==s.home)return
 const rows=Sim.UPGRADES.filter(u=>!['dog','locks'].includes(u.id)).map(u=>{
 const built=b.built[u.id],due=b.building[u.id],cost=built?Math.ceil(u.price/3):u.price
 return '<div>'+callBtn((built?.broken?'Repair ':'')+u.name,keyCall('upgradeHome',u.id),due?'Day '+due:built&&!built.broken?'Installed':'$'+cost+(built?'':' · '+u.days+' days'),!due&&(!built||built.broken)&&a.money>=cost)+'<small>'+esc(u.says)+'</small></div>'
 }).join('')
 simPanel('Home',groupBox('Kitchen & workshop',panelRow('Groceries · cloth',s.bag.groceries+' · '+s.bag.cloth)+panelRow('Fruit · eggs',(s.dormfoodstash?.fruit||0)+' · '+(s.dormfridge?.eggs||0))+taskButtons(['cook','sew','bath','fruit','eggs','feed']))+(Sim.working(s,'strongbox')?groupBox('Strongbox · $'+b.box,callBtn('Deposit $20','transferCash(20)','',a.money>=20)+callBtn('Withdraw $20','transferCash(-20)','',b.box>=20)):'')+groupBox('Improvements · $'+a.money,rows))
}
function transferCash(n){
 const s=life.sim
 if(life.at!==s.home)return
 if((n>0?Sim.boxIn:Sim.boxOut)(s,Math.abs(n))){life.money=s.pcmoney;tick(0,'Moved $'+Math.abs(n)+(n>0?' into':' out of')+' the strongbox.')}
}
function upgradeHome(id){
 const s=life.sim
 if(life.at!==s.home)return
 const res=(Sim.baseOf(s).built[id]?Sim.mendUpgrade:Sim.startUpgrade)(s,id)
 if(!res.ok)return modal('Home',esc(res.line))
 reconcile(life,'Home improvement');tick(10,res.line)
}
const stock={groceries:6,coffee:4,cloth:7,flowers:9,medicine:12,condoms:3,toy:28,talisman:25}
function market(){
 const a=life,s=a.sim
 simPanel('Market · $'+a.money,groupBox('Supplies',Object.keys(stock).map(k=>{
 const price=Math.round(stock[k]*Sim.moneyFactor(s))
 return callBtn('Buy '+k,keyCall('buyStock',k),'$'+price+' · '+(s.bag[k]||0)+' owned',a.money>=price)
 }).join(''))+groupBox('Sell',Object.keys(salePrice).map(k=>callBtn('Sell '+k,keyCall('sellStock',k),'$'+salePrice[k],s.bag[k]>0)).join(''))+callBtn('Pocket a coffee','stealCoffee()','Risk a fine'))
}
const salePrice={scarf:16,meal:7,sketch:8,cloth:4}
function buyStock(k){
 const price=Math.round(stock[k]*Sim.moneyFactor(life.sim))
 if(!price||price>life.money)return
 recordPayment(life,-price,k,k==='medicine'||k==='condoms'?'health':'other')
 const b=life.sim.bag;b[k]=(b[k]||0)+1;tick(3,'Bought '+k+' for $'+price+'.')
}
function sellStock(k){
 const s=life.sim
 if(!s.bag[k]||!salePrice[k])return
 s.bag[k]--;recordPayment(life,salePrice[k],k,'sales');tick(5,'Sold '+k+' for $'+salePrice[k]+'.')
}
function stealCoffee(){
 const a=life,s=a.sim
 const caught=roll(a)<.35+Sim.heatOf(s).total/200-level(a,'Stealth')*.03
 Sim.addHeat(s,'theft',caught?35:12,{area:'district'+a.at});practice(a,'Stealth')
 if(caught){const fine=Math.min(18,a.money);recordPayment(a,-fine,'Fine','crime');s.reputation-=3;Sim.bump(s,'stress',16);tick(20,'Caught stealing. You paid a $'+fine+' fine.')}
 else{s.bag.coffee++;tick(4,'You slipped away with a coffee.')}
}
function jobsPanel(){
 const a=life,s=a.sim,p=placeFor(a),job=Sim.jobsOf(s)[p.key]
 const line=job?.line||Object.keys(Sim.LINES).find(k=>Sim.LINES[k].kinds.includes(p.kind))
 if(!line)return modal('Work','No shifts here.')
 const l=Sim.LINES[line],left=Math.floor(Sim.hoursLeft(s,line)-s.minute/60)
 const facts=panelRow('Shift hours',l.start+':00 – '+l.end%24+':00')+panelRow('Skill',l.skill+' · '+level(a,l.skill))
 const details=job?panelRow('Rank',Sim.titleOf(job))+panelRow('Hours · earnings',job.hours+' · $'+job.pay)+panelRow('Days · performance',job.days+' · '+job.perf):''
 const actions=job?[1,2,3,4].map(n=>callBtn('Work '+n+' hour'+(n>1?'s':''),'runShift('+n+')','From $'+Math.round(Sim.LADDER[job.rank].standard*2*Sim.moneyFactor(s))*n,Sim.shiftOn(s,line)&&left>=n&&a.energy>=12*n&&a.food&&s.water&&s.health>=15)).join('')+callBtn('Quit job','resign()','Confirm first'):callBtn('Apply for work','applyJob()','10 min')
 simPanel(p.name,groupBox('Employment',facts+details+actions)+callBtn('Wait until the shift opens','waitShift('+l.start+')','Up to 8 hours')+callBtn('Daily life','routine()','Rest & food'))
}
function applyJob(){
 const a=life,s=a.sim,pc=pcAccess(a)
 const res=Sim.askForWork({pc:()=>({...pc,skillcheck:()=>s.hygiene>=20&&s.health>=15&&Sim.heatOf(s).total<100})},s,placeFor(a))
 tick(10,res.line,'work');if(res.hired)jobsPanel()
}
function runShift(n){
 const done=career(life,n)
 if(!done)return jobsPanel()
 tick(0,'You earned $'+done.pay+' in '+n+' hours.'+(done.promoted?' Promoted to '+done.promoted+'.':''),'work',n*60)
}
function resign(){
 modal('Quit job?',btn('Keep job','jobsPanel()')+btn('Quit','Sim.quit(life.sim,placeFor(life).key);tick(0,&quot;You quit your job.&quot;)'))
}
function waitShift(h){const wait=(1440+h*60-life.time%1440)%1440;tick(Math.min(480,wait),'You waited for work.')}
function planner(){
 const a=life,s=a.sim,l=Sim.ledgerOf(s,{period:'week'})
 simPanel('Planner',groupBox(clock(),panelRow('Next rent','Day '+(s.gameday+7-(s.gameday-1)%7)+' · $'+Sim.rentDue(s))+panelRow('Balance this week','$'+l.net)+Object.entries(l.time).map(([k,n])=>panelRow(k,Math.floor(n/60)+' h '+n%60+' min')).join(''))+groupBox('Plans',s.plans.map(p=>callBtn(a.world.people[p.i].name+' · '+clock({time:p.time}),'planPanel('+p.i+')',a.world.places[p.at].name)).join('')||callBtn('Make plans','peopleBook()','People'))+groupBox('Jobs',Object.entries(Sim.jobsOf(s)).map(([key,j])=>panelRow(a.world.places[+key.slice(8)].name,Sim.titleOf(j)+' · '+j.hours+' h')).join('')||'<small>Ask for work at a workplace.</small>')+groupBox('Wait', [15,60,180,360,480].map(m=>callBtn('Wait '+m+' minutes','tick('+m+',&quot;Time passed.&quot;)','')).join('')))
}
function town(){
 const a=life,s=a.sim,o=s.offer,c=o&&contracts[o.type]
 simPanel('Town',callBtn('Fight circuit','circuit()','Ranked bouts & equipment')+callBtn('Town board','noticeBoard()','Votes & investments')+groupBox('Local economy',panelRow('Prices & wages',Math.round(Sim.moneyFactor(s)*100)+'%')+panelRow('Reputation',s.reputation)+panelRow('Police attention',Sim.heatOf(s).tier.label)+callBtn('Market','market()','Buy & sell')+callBtn('Community project','donate()','$10 · '+s.project+'/5',a.money>=10))+(o&&!o.done?groupBox('Today',panelRow(c.name,a.world.places[o.at].name)+callBtn('Complete request','fulfill()','$'+c.reward+' · 30 min',a.at===o.at&&(c.item?s.bag[c.item]>0:a.energy>=20))):'')+groupBox('Local news',s.news.slice(0,12).map(n=>panelRow('Day '+n.day,n.text)).join('')||'<small>Requests arrive each morning.</small>'))
}
function donate(){
 const s=life.sim;if(life.money<10)return
 recordPayment(life,-10,'Community fund','projects');s.reputation++;s.project++
 if(s.project===5){s.project=0;Sim.tilt(s,'money',20);bulletin(life,'The new market opened. Local prices and wages rose.')}
 tick(10,'You contributed $10 to the market.')
}
function fulfill(){
 const s=life.sim,o=s.offer,c=contracts[o.type]
 if(o.done||o.at!==life.at||(c.item?!s.bag[c.item]:life.energy<20))return
 if(c.item)s.bag[c.item]--;else life.energy-=15
 recordPayment(life,c.reward,c.name,'work');s.reputation+=3;o.done=true;tick(30,'Request completed. You earned $'+c.reward+'.','work')
}
function formsPanel(){
 const s=life.sim,available=Sim.metHere(s,placeFor(life))
 simPanel('Body changes',groupBox('Voluntary transformations',Sim.formsOf(s).map(f=>{
 const def=Sim.FORM_KINDS[f.kind]
 return '<div>'+panelRow(f.name+' · stage '+f.stage,f.next?f.points+' / '+f.next:'Complete')+'<small>'+esc(f.stage?def.stages[f.stage-1]:def.where.join(' / '))+'</small>'+(available.some(x=>x.kind===f.kind)&&f.next?callBtn(def.choose,keyCall('transformBody',f.kind),'30 min · +10'):'')+(f.stage?callBtn('Reverse one stage',keyCall('reverseBody',f.kind),'1 talisman',!!s.bag.talisman):'')+'</div>'
 }).join('')))
}
function transformBody(k){
 if(!Sim.metHere(life.sim,placeFor(life)).some(x=>x.kind===k))return
 const res=Sim.exposeTo(life.sim,{pc:()=>pcAccess(life)},k)
 tick(30,res.stages.length?'You notice '+Sim.FORM_KINDS[k].stages[res.stages[0]-1]+'.':'The change has begun.')
}
function reverseBody(k){
 const s=life.sim;if(!s.bag.talisman)return
 s.obscuraTalisman={have:true,held:false}
 if(Sim.useTalisman(s,k)){s.bag.talisman--;tick(5,'One stage reversed.')}
}

function peopleBook(){
 const a=life
 simPanel('People',groupBox('Contacts',a.world.people.map((r,i)=>{
 const n=a.sim.people[i],at=whereNPC(a,i)
 return callBtn(r.name+' · '+n.status,'personPanel('+i+')',at<0?'Away':a.world.places[at].name)
 }).join('')||'<small>No residents in this world.</small>')+callBtn('Sexual boundaries','boundaries()','Personal limits'))
}
function personPanel(i){
 const a=life,s=a.sim,n=s.people[i],r=a.world.people[i],at=whereNPC(a,i),near=at===a.at
 const yes=(k)=>n.lastGain[k]!==s.gameday
 const chatActions=callBtn('Send a text','chat('+i+')','2 min')+callBtn('Plans','planPanel('+i+')','Meet up')+(near?callBtn('Talk in person','chat('+i+',true)','5 min'):at>=0?callBtn('Go to '+a.world.places[at].name,'walk('+at+')','10 min'):'')
 const actions=[['catchup','Catch up','20 min'],['help','Help out','30 min'],['flirt','Flirt','10 min'],['hang','Spend time together','45 min'],['apology','Apologize','10 min']]
 const together=near?groupBox('Together',actions.map(([k,t,h])=>callBtn(t,'socialAction('+i+',&quot;'+k+'&quot;)',yes(k)?h:'Already today',yes(k))).join('')+callBtn('Give a gift','giftPanel('+i+')','Inventory',yes('gift'))+callBtn('Ask for a date','socialAction('+i+',&quot;date&quot;)','$8 · 60 min',yes('date')&&a.money>=8)+callBtn('Invite home','inviteHome('+i+')','Private visit',n.trust>=30)+callBtn('Sex & intimacy','intimacy('+i+')','Discuss first')):''
 const status=['Dating','Spouse','Casual'].includes(n.status)
 const relation=groupBox('Relationship',(!status?callBtn('Ask to be partners','socialAction('+i+',&quot;partner&quot;)','After two dates',near&&n.dates>=2):callBtn('End relationship','breakUp('+i+')','Confirm'))+Sim.offersFor(relationshipAdapter(a,i),s,String(i)).map(k=>callBtn(k==='spouse'?'Propose marriage':'Ask to keep it casual','offerRelationship('+i+',&quot;'+k+'&quot;)','',near)).join(''))
 simPanel(r.name+' · '+r.age,groupBox(n.status,panelRow(n.trait,'Trust '+n.trust+' · Romance '+n.romance)+panelRow('Mood',n.mood<48?'Low':'Good')+panelRow('Usual place',a.world.places[n.anchor].name)+panelRow('Regular hours',(r.start??(i%2?7:14))+':00 - '+(r.end??(i%2?15:23))+':00')+panelRow('Dates',n.dates)+chatActions)+together+relation+groupBox('Memories',n.memory.events.slice(-6).reverse().map(x=>panelRow('Day '+x.day,x.text)).join('')||'<small>No shared history yet.</small>')+callBtn('Personal limits','boundaries('+i+')','With '+r.name))
}
function relationshipAdapter(a,i){
 const n=a.sim.people[i]
 return {ob_relationships:{db:{spouse:{exclusive:true},fuckbuddy:{}},relationship_with:()=>n.status==='Spouse'?'spouse':n.status==='Casual'?'fuckbuddy':'',in_exclusive_relationship:()=>a.sim.people.some((p,j)=>i!==j&&['Dating','Spouse'].includes(p.status)),qualified:(_,k)=>k==='spouse'?n.status==='Dating'&&n.dates>=4&&n.trust>=70&&n.romance>=55:n.status==='Friend'&&n.trust>=35&&n.romance>=20,set:(_,k)=>n.status=k==='spouse'?'Spouse':'Casual'}}
}
function offerRelationship(i,k){
 if(whereNPC(life,i)!==life.at||!Sim.takeOffer(relationshipAdapter(life,i),life.sim,String(i),k))return
 const msg=life.world.people[i].name+(k==='spouse'?' accepted your proposal.':' agreed to keep things casual.')
 connectNPC(life,i,msg,5,5,6);tick(15,msg,'people')
}
function breakUp(i){
 const n=life.sim.people[i]
 modal('End relationship?',btn('Stay together','personPanel('+i+')')+btn('End relationship','finishBreak('+i+')'))
}
function finishBreak(i){
 const n=life.sim.people[i];n.status='Friend';n.dates=0;n.romance=0;n.visiting=0;life.sim.plans=life.sim.plans.filter(p=>p.i!==i)
 connectNPC(life,i,'The relationship ended.',-10,0,5);tick(10,'You ended the relationship.','people')
}
function socialAction(i,k){
 const a=life,s=a.sim,n=s.people[i],name=a.world.people[i].name
 if(whereNPC(a,i)!==a.at||n.lastGain[k]===s.gameday)return
 const good=n.mood>=35&&s.hygiene>=25,bonus=Math.floor(level(a,'Charisma')/2)
 let x={
 catchup:[20,6,0,name+' tells you about a favorite treat: '+n.favorite+'.'],
 help:[30,10,0,'You helped '+name+' finish a few errands.'],
 hang:[45,8,0,'You and '+name+' spend an hour talking about the neighborhood.'],
 flirt:[10,2,8,name+' smiles and flirts back.'],
 apology:[10,3,0,'You make time to clear the air with '+name+'.'],
 date:[60,8,12,'You and '+name+' split a meal and make plans for next time.'],
 partner:[15,5,8,'You and '+name+' agree to be partners.']
 }[k]
 if(!x)return
 if(x[2]&&(!good||n.trust<(k==='flirt'?10:k==='date'?20:40)||k==='partner'&&(n.dates<2||s.people.some((m,j)=>j!==i&&['Dating','Spouse'].includes(m.status))))){
 n.lastGain[k]=s.gameday;tick(0,name+' says no. You leave it there.');return
 }
 if(k==='date'){if(a.money<8)return;recordPayment(a,-8,'Date','food');n.dates++;a.food=capStat(a.food+25)}
 if(k==='partner')n.status='Dating'
 n.lastGain[k]=s.gameday
 connectNPC(a,i,x[3],x[1]+bonus,x[2],k==='date'?5:1);practice(a,'Charisma',2)
 s.social=capStat(s.social+25);s.mood=capStat(s.mood+8);n.mood=capStat(n.mood+8)
 tick(x[0],x[3],'people')
}
function giftPanel(i){
 const s=life.sim
 simPanel('Gifts',groupBox('Choose a gift',['coffee','meal','scarf','flowers','sketch'].map(k=>callBtn(k,'giveGift('+i+',&quot;'+k+'&quot;)',String(s.bag[k]||0),s.bag[k]>0)).join('')))
}
function giveGift(i,k){
 const s=life.sim,n=s.people[i]
 if(!s.bag[k]||n.lastGain.gift===s.gameday||whereNPC(life,i)!==life.at)return
 s.bag[k]--;n.lastGain.gift=s.gameday
 const favorite=k===n.favorite,line=life.world.people[i].name+(favorite?' lights up. “How did you know?”':' thanks you for the '+k+'.')
 connectNPC(life,i,'You gave them '+k+'.',favorite?14:6,favorite?5:0);tick(5,line,'people')
}
function inviteHome(i){
 const a=life,n=a.sim.people[i]
 if(n.trust<30||whereNPC(a,i)!==a.at)return
 n.visiting=a.time+180
 a.at=a.sim.home;tick(10,a.world.people[i].name+' joined you at home for a few hours.','people')
}
function planPanel(i){
 const s=life.sim,plan=s.plans.find(x=>x.i===i)
 if(plan)return simPanel('Plans',groupBox(clock({time:plan.time}),panelRow('Meet',life.world.people[i].name)+panelRow('Place',life.world.places[plan.at].name)+callBtn('Cancel plan','cancelPlan('+i+')','')+(life.at!==plan.at?callBtn('Travel there','walk('+plan.at+')','10 min'):life.time>=plan.time?callBtn('Meet now','meet('+i+')','30 min'):callBtn('Wait here','tick('+Math.min(480,plan.time-life.time)+',&quot;You waited.&quot;)','Up to 8 hours'))))
 if(s.people[i].trust<10)return modal('Plans','<p>Get to know each other first. You need 10 trust.</p>'+btn('Back','personPanel('+i+')'))
 modal('Make plans','<form><label>Place<select name="where">'+life.world.places.map((p,j)=>'<option value="'+j+'">'+esc(p.name)+'</option>').join('')+'</select></label><label>When<select name="when"><option value="60">In one hour</option><option value="180">In three hours</option><option value="tomorrow">Tomorrow at noon</option></select></label><small role="status"></small><button class="action">Confirm plans</button></form>')
 box.querySelector('form').onsubmit=e=>{
 e.preventDefault();const f=e.target.elements,t=f.when.value==='tomorrow'?s.gameday*1440+720:life.time+Number(f.when.value)
 if(s.plans.some(p=>Math.abs(p.time-t)<60)){box.querySelector('[role=status]').textContent='Another plan overlaps.';return}
 s.plans.push({i,time:t,at:+f.where.value});tick(2,'Meeting '+life.world.people[i].name+' on '+clock({time:t})+'.','people')
 }
}
function cancelPlan(i){life.sim.plans=life.sim.plans.filter(p=>p.i!==i);tick(0,'You cancelled your plans.')}
function meet(i){
 const s=life.sim,p=s.plans.find(x=>x.i===i)
 if(!p||p.at!==life.at||life.time<p.time||life.time>=p.time+60)return
 s.plans=s.plans.filter(x=>x!==p);connectNPC(life,i,'You kept your word and showed up.',12,4,5);s.social=100;tick(30,'You met '+life.world.people[i].name+' as promised.','people')
}
function boundaries(i=null){
 const s=life.sim,name=i==null?null:'npc'+i,off=Sim.limitsFor(s,name)
 const kinds=Sim.LIMIT_KINDS.filter(k=>['oral','inside','anal','toys','rough'].includes(k.id))
 simPanel('Sexual boundaries',groupBox(i==null?'All partners':life.world.people[i].name,kinds.map(k=>callBtn(k.label,'toggleBoundary('+i+',&quot;'+k.id+'&quot;)',off.has(k.id)?'Blocked':'Ask first',i==null||!Sim.limitsFor(s,null).has(k.id))).join(''))+callBtn('Back',i==null?'peopleBook()':'personPanel('+i+')',''))
}
function toggleBoundary(i,k){
 const name=i==null?null:'npc'+i
 Sim.setLimit(life.sim,k,!Sim.limitsFor(life.sim,name).has(k),{name});save();boundaries(i)
}
function intimacy(i){
 const a=life,s=a.sim,n=s.people[i],r=a.world.people[i]
 if(!r||!(a.age>=18&&r.age>=18)||a.at!==s.home||whereNPC(a,i)!==a.at||n.trust<35||n.romance<20||n.mood<35||s.health<30||a.energy<20||!['Dating','Casual','Spouse'].includes(n.status)){
 return modal('Sex & intimacy','<p>Both partners need to be adults, together at home, rested, interested and in a relationship. No one owes you sex.</p>'+btn('Back','personPanel('+i+')'))
 }
 const off=Sim.limitsFor(s,'npc'+i),enc={},v=a.features||{}
 const choices=[['Kissing',[]],['Massage',[]],['Mutual masturbation',[]],['Oral sex',['oral']],['Vaginal sex',['inside'],(v.Penis==='Present'&&n.vagina)||(v.Vagina==='Present'&&n.penis)],['Anal sex',['anal','inside'],v.Penis==='Present'||n.penis],['Use a toy',['toys'],s.bag.toy>0]]
 const opts=choices.map(([label,k,ok=true],j)=>ok&&!k.some(x=>off.has(x))?'<option value="'+j+'">'+label+'</option>':'').join('')
 modal('Sex & intimacy','<form id="intimate"><p>'+esc(r.name)+' is open to intimacy. Agree on the details together.</p><label>Activity<select name="act">'+opts+'</select></label><label>Position<select name="position"><option>Face to face</option><option>Side by side</option><option>Seated</option></select></label><label>Tone<select name="tone">'+Sim.TONES.filter(t=>t!=='rough'||!off.has('rough')&&n.trust>=65).map(t=>'<option>'+t+'</option>').join('')+'</select></label><label>Pace<select name="pace"><option>steady</option><option>slow</option><option>quick</option></select></label><label>Protection<select name="protection"><option value="barrier">Condom · '+s.bag.condoms+' left</option><option value="none">No condom</option></select></label><small role="status"></small><button class="action">Ask first</button><button type="button" onclick="box.close()">Stop</button></form>')
 const f=box.querySelector('form')
 f.onsubmit=e=>{
 e.preventDefault()
 const fields=f.elements,[label,kinds]=choices[+fields.act.value],barrier=fields.protection.value==='barrier',penetration=kinds.includes('inside'),tone=fields.tone.value
 const status=f.querySelector('[role=status]')
 if(penetration&&(!barrier||!s.bag.condoms)){status.textContent=r.name+' wants a condom for penetration.';return}
 if((kinds.includes('anal')&&n.trust<60)||(tone==='rough'&&n.trait==='Reserved')){status.textContent=r.name+' declines. Pick something else or stop.';return}
 Sim.setTone(enc,{request_roughness:x=>enc.roughness_level=x},n,tone);Sim.setPace(enc,fields.pace.value)
 const mins=Math.round(18/Sim.PACES[Sim.paceOf(enc)])
 const summary=label+' · '+fields.position.value+' · '+tone+' · '+Sim.paceOf(enc)
 modal('Agree together','<p>'+esc(r.name)+' agrees to '+esc(summary)+'.</p><small>'+mins+' min'+(penetration?' · 1 condom':'')+'</small><div class="row"><button class="action" id="yes">Continue</button>'+btn('Stop','box.close()')+'</div>')
 box.querySelector('#yes').onclick=()=>{
 if(penetration)s.bag.condoms--
 a.energy=capStat(a.energy-8);s.hygiene=capStat(s.hygiene-12);s.mood=capStat(s.mood+12)
 n.intimacy=(n.intimacy||0)+1
 connectNPC(a,i,'You agreed on boundaries and spent private time together.',2,3)
 tick(mins,summary+' with '+r.name+'.','sex')
 modal('Aftercare',btn('Stay and talk','aftercare('+i+')')+btn('Wash up','doTask(&quot;wash&quot;)')+btn('Take space','box.close()'))
 }
 }
}
function aftercare(i){connectNPC(life,i,'You stayed to talk afterward.',3,2);life.sim.social=100;tick(15,'You checked in with each other.','people')}

function noticeBoard(){
 const a=life,s=a.sim,d=Sim.driftOf(s),board=Sim.boardOf(s,{})
 const votes=board.proposals.map((p,i)=>groupBox(p.title,'<small>'+esc(Sim.tiltWords(p))+'</small>'+(d.backed[p.key]!=null?panelRow('Your vote',d.backed[p.key]>0?'For':'Against'):callBtn('Back it','vote('+i+',1)','$40',a.money>=40)+callBtn('Oppose it','vote('+i+',-1)','$40',a.money>=40)))).join('')
 const stakes=board.ventures.map((v,i)=>groupBox(v.title,Sim.STAKES.map(cost=>callBtn('Invest $'+cost,'invest('+i+','+cost+')','Weekly return · risk of loss',a.money>=cost)).join(''))).join('')
 const held=d.stakes.map(st=>panelRow(Sim.venturesOf(s).find(v=>v.key===st.key)?.title||st.key,st.failed==null?'$'+st.amount+' invested · $'+st.paid+' paid':'Failed')).join('')
 simPanel('Town board',groupBox('Weekly decisions',panelRow('Next vote','Day '+(Math.floor(s.gameday/7)+1)*7)+panelRow('Cash','$'+life.money)+held)+votes+stakes)
}
function vote(i,way){
 const s=life.sim,p=Sim.boardOf(s,{}).proposals[i]
 if(!p)return
 const res=Sim.backProposal(s,{pc:()=>pcAccess(life)},p.key,way)
 reconcile(life,'Town vote');tick(res.ok?15:0,res.line)
}
function invest(i,cost){
 const s=life.sim,v=Sim.boardOf(s,{}).ventures[i]
 if(!v)return
 const res=Sim.stake(s,v.key,cost)
 reconcile(life,v.title);tick(res.ok?15:0,res.line)
}
function tables(){
 simPanel('Game tables',panelRow('Cash','$'+life.money)+panelRow('Net loss today','$'+Sim.lostTonight(life.sim))+Object.entries(Sim.GAMES).map(([id,g])=>groupBox(g.label,'<small>'+esc(g.says)+'</small>'+[5,20,50].map(m=>callBtn('Stake $'+m,'tableRound(&quot;'+id+'&quot;,'+m+')','10 min',m<=life.money&&m+Sim.lostTonight(life.sim)<=200)).join(''))).join(''))
}
function tableRound(id,m){
 const result=Sim.playRound(life.sim,id,m,()=>roll(life))
 reconcile(life,'Game table');tick(result.refused?0:10,result.line)
}
const chapters=[
 ['The last crossing','A notice is taped inside your door. The ferry stops running at the end of the week. Someone has written a number underneath, then crossed it out. The signature is Rin’s.','Read the notice',0],
 ['A stack of receipts','Rin lays out a week of closing slips. “The last ferry leaves at ten. We finish at eleven. Tell me how the hell we’re supposed to get home.” She wants a witness to the last shift.','Take the closing slips',1],
 ['The passenger count','Sol lets you see the station ledger. Every passenger after ten has been logged as a tourist. “Ask me again when there’s nobody watching.”','Copy the passenger count',2],
 ['The missing page','In the library archive, you find the original contract. The city has to keep the service if a hundred residents sign. The operator will also buy the evidence back.','Read the contract',5],
 ['A public choice','Rin waits by the counter. There’s an envelope full of cash beside the petition. Once you pick one up, the other goes away.','',1]]
function ferryStory(){
 const s=life.sim,k=s.storyStep||0,c=chapters[k]
 if(!c)return modal('The last crossing',s.ferry?'The night ferry is running. Trips now take five minutes.':'The operator paid you. Rin stopped taking your calls for a while.')
 const [title,desc,label,at]=c
 if(life.at!==at)return simPanel(title,callBtn('Go to '+life.world.places[at].name,'walk('+at+')',journey()+' min'))
 const required=k===1||k===4?0:k===2?1:-1
 if(required>=0&&whereNPC(life,required)!==at)return modal(title,'<p>Come back when '+esc(life.world.people[required].name)+' is here.</p>'+btn('People','peopleBook()'))
 simPanel(title,'<p>'+esc(desc)+'</p>'+(k===4?callBtn('Organize the petition','storyNext(true)','Keep the ferry')+callBtn('Sell the evidence','storyNext(false)','$120'):callBtn(label,'storyNext()','15 min'))+btn('Leave','box.close()'))
}
function storyNext(ferry){
 const a=life,s=a.sim,k=s.storyStep||0
 if(!chapters[k]||a.at!==chapters[k][3])return
 s.storyStep=k+1
 if(k===4){
 s.ferry=ferry
 if(!ferry)recordPayment(a,120,'Contract buyout','other')
 s.reputation+=ferry?12:-8
 connectNPC(a,0,ferry?'You helped save the ferry.':'You sold the evidence.',ferry?20:-20,0,8)
 if(!ferry)s.people[0].mood=10
 tick(45,ferry?'The ferry stays. Travel takes five minutes now.':'The ferry closes. You pocket $120.','people')
 }else tick(15,'Next: '+chapters[k+1][0]+' · '+a.world.places[chapters[k+1][3]].name+'.')
}
function journey(){return life.sim?.ferry?5:10}

const challengers=[
 ['Kit',24,'wild','I throw hard. Let’s see if you can make me miss.'],
 ['Vera',32,'cautious','Go ahead. Hit my guard until your arms give out.'],
 ['Dax',28,'brawler','Keep an eye on my right. The left’s a bastard too.'],
 ['Noor',36,'cunning','You keep looking down before you move.'],
 ['Ash',30,'wild','Last time I went the distance I broke a damn rib.'],
 ['Val',41,'cautious','Win the last exchange. That’s the one they remember.'],
 ['Marcel',37,'cunning','Every time you flinch, I get a little closer.'],
 ['Tess',33,'brawler','That belt’s been in my kitchen for three years. Come take it.']
]
function league(){
 return life.sim.league??={rank:0,record:[],gear:[],titles:0,streak:0}
}
const fightGear=[['Hand wraps',14,'+1 strength'],['Training shoes',24,'+1 skill'],['Mouthguard',30,'+12 match HP'],['Headgear',40,'Half injury damage']]
function circuit(){
 const a=life,s=a.sim,l=league(),r=l.rank,op=challengers[r]
 if(l.bout)return showBout()
 const can=a.energy>=20&&s.health>=20&&l.restUntil!==s.gameday
 simPanel('Fight circuit',groupBox('Division '+(l.titles+1)+' · Bout '+(r+1)+' of 8',
 panelRow(op[0]+' · '+op[1],op[2])+'<p>“'+op[3]+'”</p>'+
 callBtn('Fight '+op[0],'spar(true)',can?'Purse $'+prize(r,l):l.restUntil===s.gameday?'Recover until tomorrow':'Need 20 health and energy',can)+
 panelRow('Win streak',l.streak)+panelRow('Titles',l.titles))+
 groupBox('Equipment',fightGear.map(([name,price,bonus],i)=>callBtn(name,'gearUp('+i+')',bonus+' · '+(l.gear.includes(i)?'Equipped':'$'+price),!l.gear.includes(i)&&a.money>=price)).join(''))+
 groupBox('Last ten results',l.record.map(x=>panelRow(x.foe,x.result+' · '+x.rounds+' rounds · $'+x.cash)).join('')||'<p>Your first opponent is waiting.</p>'))
}
function prize(r,l){return 22+r*9+Math.min(l.titles,6)*8+(r===7?100:0)}
function gearUp(i){
 const l=league(),[name,cost]=fightGear[i]
 if(l.bout||life.money<cost||l.gear.includes(i))return
 recordPayment(life,-cost,name,'fights');l.gear.push(i);tick(0,name+' equipped.');circuit()
}
function spar(ranked=false){
 const a=life,s=a.sim,l=league()
 if(l.bout)return showBout()
 if(a.energy<20||s.health<20||l.restUntil===s.gameday)return circuit()
 const score=level(a,'Physical'),rank=ranked?Math.min(10,1+l.rank+l.titles):Math.min(8,1+(s.wins||0))
 const [name,age,style,line]=ranked?challengers[l.rank]:['Sparring partner',29,'brawler','Touch gloves.']
 const you=Sim.fighter({name:a.name,max:l.gear.includes(2)?77:65,skill:score+2+Number(l.gear.includes(1)),strength:score+Sim.formStrength(s)+2+Number(l.gear.includes(0)),will:level(a,'Willpower'),stamina:a.energy})
 const them=Sim.fighter({name,max:ranked?50+rank*5:55,skill:rank,strength:rank,style})
 l.bout={you,them,ranked,rank,turns:0,log:[name+' · '+age+' — “'+line+'”']}
 save();showBout()
}
function showBout(){
 const b=league().bout
 if(!b)return circuit()
 const {you,them}=b
 const stats=f=>panelRow(f.name,f.health+'/'+f.max+' HP · '+f.stamina+' stamina · '+f.posture+(f.pinned?' · Held':''))
 const moves=Sim.movesFor(you,them,{items:false}).filter(m=>!['run','talk','art:range','art:daze'].includes(m))
 const groups=[['Attack',['strike','heavy','aim:head','aim:legs','aim:body','feint']],['Defense',['guard','brace','dodge','art:rally']],['Grappling',['grapple','throw','free','pin']],['Stance & tactics',moves.filter(m=>m.startsWith('posture:')||['taunt','yield'].includes(m))]]
 const controls=groups.map(([title,ids])=>groupBox(title,'<div class="picks">'+ids.filter(m=>moves.includes(m)).map(m=>'<button data-move="'+m+'">'+esc(Sim.MOVE_LABELS[m])+'</button>').join('')+'</div>')).join('')
 simPanel((b.ranked?'Circuit':'Sparring')+' · Round '+(b.turns+1)+'/15',stats(you)+stats(them)+'<p>'+esc(b.log[0])+'</p>'+controls+'<small>Closing pauses the bout. Yield to concede.</small><details><summary>Round history</summary>'+b.log.slice(1).map(t=>'<p>'+esc(t)+'</p>').join('')+'</details>')
 box.querySelectorAll('[data-move]').forEach(el=>el.onclick=()=>resolveBout(el.dataset.move))
}
function resolveBout(move){
 const a=life,s=a.sim,l=league(),b=l.bout
 if(!b)return
 const {you,them,ranked,rank}=b
 const round=Sim.round(you,them,move,()=>roll(a))
 b.turns++;a.energy=capStat(a.energy-1)
 const line=round.entries.map(e=>(e.who==='you'?'You':them.name)+' · '+(Sim.MOVE_LABELS[e.move]||e.move)+' · '+e.outcome+(e.damage?' (-'+e.damage+' HP)':'')).join(' / ')
 b.log.unshift('R'+b.turns+' · '+line)
 const diff=you.health*them.max-them.health*you.max
 const end=move==='yield'?'surrendered':round.end||(!a.energy?'down':b.turns===15?(diff>0?'decision win':diff<0?'decision loss':'draw'):null)
 if(!end){tick(2,'','fighting');return showBout()}
 const win=['won','yielded','fled','decision win'].includes(end)
 const cash=win?(ranked?prize(l.rank,l):12+rank*2):0
 if(win){s.wins=(s.wins||0)+1;s.reputation++;recordPayment(a,cash,'Fight purse','fights')}
 const damage=ranked?Math.ceil((you.max-you.health)/(l.gear.includes(3)?8:4)):0
 s.health=capStat(s.health-damage)
 if(ranked){
 l.streak=win?l.streak+1:0
 if(win&&++l.rank===challengers.length){l.rank=0;l.titles++;s.reputation+=10}
 if(end==='down')l.restUntil=s.gameday
 }
 l.record.unshift({foe:them.name,result:end,cash,rounds:b.turns});l.record.length=Math.min(l.record.length,10)
 practice(a,'Physical',win?6:3);s.hygiene=capStat(s.hygiene-12)
 delete l.bout
 tick(2,them.name+' · '+end+' · $'+cash+' · '+damage+' health lost. '+line,'fighting')
}

useLibrary(null)
