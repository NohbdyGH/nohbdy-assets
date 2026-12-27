(() => {
  // world/encounter-art.mjs
  function replayKind(v) {
    const e = v?.encounter;
    if (!e || e.consensual !== true || e.pc_witnessing || !(Number(v.pc?.age) >= 18) || !e.rounds || typeof e.partners !== "function" || e.partners().length || e.witnesses?.length) return "";
    for (const a of e.acts || []) {
      if (a.subject !== "PC" || a.object !== "PC" || !a["subject parts"]?.includes("hand")) continue;
      const parts = a["object parts"] || [];
      if (parts.includes("breasts") || parts.includes("nipples")) return "chest";
      if (parts.includes("penis")) return "stroke";
      if (parts.includes("clitoris") || parts.includes("vagina")) return "touch";
    }
    return "";
  }
  function inkScene(kind, id) {
    if (!["chest", "stroke", "touch"].includes(kind)) return "";
    const grad = (k) => "url(#" + id + k + ")";
    const chest = kind === "chest", stroke = kind === "stroke";
    const skin = grad("skin"), shade = grad("shade");
    const hand = stroke ? '<path d="M406 171Q333 120 286 110C250 102 238 80 202 85Q165 86 163 98L168 169Q193 204 252 195L398 267Z"/>' : '<path d="M421 -33Q342 8 299 31Q269 41 238 45Q218 47 198 66L155 96Q147 111 166 109L210 91Q204 115 233 134Q277 144 318 93L421 53Z"/>';
    const fingers = stroke ? '<path d="M285 120Q231 93 177 99C150 101 148 117 162 121Q143 132 160 144Q146 155 166 165Q157 179 179 185L248 194Q272 192 282 177"/><path fill="none" d="M162 121Q201 117 228 125M160 144Q195 137 224 146M166 165Q195 160 217 168"/><path d="M285 112Q252 71 197 77Q176 82 194 95L227 106Q243 133 258 137"/>' : '<path d="M314 69Q280 67 254 87L192 163Q178 181 169 168Q164 162 173 148L184 129Q153 169 144 154Q138 147 148 131L180 84Q205 51 242 45L300 32"/><path fill="none" d="M184 129L215 87M207 138L239 96M166 104L189 73"/><path fill="#ffe2c5" d="M148 147Q146 136 157 132L161 137Q155 147 148 147M174 164Q172 152 184 150L188 155Q181 165 174 164"/>';
    const body = chest ? '<path d="M31 -20L12 108Q25 195 88 222L316 223L366 37L340 -25Z"/><path d="M90 -12C54 37 -5 49 17 126C43 205 155 192 176 139Q190 95 158 43M206 36C168 102 178 184 267 182C365 180 369 91 338 55"/><g fill="' + shade + '"><ellipse cx="91" cy="113" rx="26" ry="22"/><ellipse cx="248" cy="111" rx="25" ry="22"/></g><path fill="#a44252" d="M81 111Q90 96 99 111Q94 125 81 111M238 109Q249 96 257 111Q248 124 238 109"/>' : '<path d="M5 -16Q94 4 129 65Q198 97 269 50Q322 1 397 -8L396 229L-8 230Z"/><path fill="' + shade + '" d="M99 49Q140 99 139 217L255 216Q242 100 280 39Q229 95 186 74Z"/>' + (stroke ? '<path d="M137 230Q112 167 163 161L160 53Q148 38 172 14Q192 -3 211 15Q239 40 225 56L231 164Q271 183 243 229Z"/><path fill="' + shade + '" d="M159 64Q143 44 172 14Q196 -5 215 18Q236 45 226 60Q198 50 159 64"/><path fill="none" d="M191 8L192 27M168 69L176 162M205 77Q213 104 203 130"/>' : '<path d="M139 68Q179 71 192 118Q215 65 249 61Q225 103 225 143Q224 187 192 213Q141 190 155 120Z"/><path fill="' + shade + '" d="M190 87Q171 111 175 169L193 204Q225 154 209 116Z"/><path fill="#5d1028" d="M193 117Q178 154 195 188Q207 146 193 117"/><path fill="#ffada3" d="M184 113Q188 93 199 111Q194 124 184 113"/>');
    return '<svg class="ob-replay ' + kind + '" viewBox="0 0 384 210" role="img" aria-label="Illustrated solo replay"><defs><linearGradient id="' + id + 'skin" x2=".35" y2="1"><stop stop-color="#ffdfc1"/><stop offset=".45" stop-color="#ef9889"/><stop offset=".84" stop-color="#b95261"/><stop offset="1" stop-color="#622039"/></linearGradient><radialGradient id="' + id + 'shade"><stop stop-color="#f28e8e"/><stop offset="1" stop-color="#943348"/></radialGradient></defs><g stroke="#4c1728" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="' + skin + '"><g class="ob-hand">' + hand + '</g><g class="ob-breath">' + body + '</g><g class="ob-hand">' + fingers + "</g></g></svg>";
  }

  // world/circuit.mjs
  function ranking(v) {
    return v.obscuraCircuit ||= { rank: 0, titles: 0, history: [] };
  }
  function contracts(v, name, style) {
    const r = ranking(v), skill = Math.min(10, 1 + r.rank + r.titles);
    const prize = 25 + 15 * skill + (r.rank === 7 ? 80 : 0);
    const base = { name, style, skill, strength: skill, max: 48 + skill * 5, will: skill, kills: false };
    const offers = [
      { id: "standard", label: "Standard", note: "Bring your usual equipment.", prize, foe: base },
      {
        id: "iron",
        label: "Iron guard",
        note: "Your opponent wears a padded vest. Each hit loses 3 damage before stance effects.",
        prize: prize + 35,
        foe: { ...base, armour: { name: "Padded vest", protection: 3 } }
      },
      {
        id: "bare",
        label: "Bare knuckle",
        note: "Stow your weapon and armor first. Your opponent has 15 extra health.",
        locked: !!(v.obscuraCombat?.weapon || v.obscuraCombat?.armour),
        prize: prize + 55,
        foe: { ...base, max: base.max + 15 }
      }
    ];
    const last = r.history[0];
    if (last?.name === name && last.day === Number(v.gameday) && !["won", "yielded"].includes(last.outcome)) {
      offers.push({
        id: "rematch",
        label: "Immediate rematch",
        note: "Your opponent starts with 30 stamina after the last bout. The purse is halved.",
        prize: Math.floor(prize / 2),
        foe: { ...base, stamina: 30 }
      });
    }
    return offers;
  }
  function recordBout(f, v) {
    if (f.from !== "ob-circuit" || !f.ended || f.circuitRecorded) return;
    f.circuitRecorded = true;
    const r = ranking(v), win = ["won", "yielded"].includes(f.ended);
    const entry = {
      name: f.them.name,
      rounds: f.rounds,
      outcome: f.ended,
      paid: win ? f.prize : 0,
      contract: r.pending || "Standard",
      day: Number(v.gameday),
      number: (r.bouts || r.history.length) + 1
    };
    r.bouts = entry.number;
    delete r.pending;
    r.history.unshift(entry);
    r.history = r.history.slice(0, 10);
    if (win && ++r.rank === 8) {
      r.rank = 0;
      r.titles++;
    }
  }

  // world/ledger.mjs
  var LEDGER_KEY = "obscuraLedger";
  var MONEY_KINDS = ["work", "sales", "gifts", "rent", "food", "clothes", "home", "arms", "fights", "crime", "projects", "family", "health", "other"];
  var KEEP_DAYS = 42;
  var RECENT = 12;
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
  var fold = (l, today) => {
    for (const d of Object.keys(l.days)) if (Number(d) <= today - KEEP_DAYS) delete l.days[d];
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

  // world/radio.mjs
  function radioView(v) {
    const r = v.obscuraRadio || { shows: 0, trust: 0, fund: 0, last: -1 };
    const options = [];
    const offer = (id, label, minutes, pay, trust, fund, line, reply) => {
      if (r.fund + fund >= 0) options.push({ id, label, minutes, pay, trust, fund, line, reply });
    };
    let title, story;
    if (r.shows === 0) {
      title = "Sound check";
      story = 'Mara, 26, hands you a pair of headphones. "The last bus left twelve people at the library last night. I need someone on the phones. Or you can cut the ad that keeps this transmitter running."';
      offer("calls", "Take calls", 45, 0, 2, 0, "You mark each missed stop on the timetable. Three callers read out the same bus number.", "Mara has a recording from the driver. He was sent back to the depot early.");
      offer("spot", "Record the diner spot", 30, 12, 0, 40, "You get the line about bottomless coffee right on take nine. The diner buys the week.", "The diner wants its name on the traffic report. Half the night staff there ride that bus.");
    } else if (r.shows === 1) {
      title = "The last bus";
      story = 'A dispatcher calls five minutes before airtime. "If you name the driver, he takes the fall." Mara slides the microphone across the desk.';
      offer("report", "Read the dispatch logs", 60, 8, 2, 0, "You leave out the names and read the times. Someone at the depot hangs up halfway through.", "The depot posts a revised timetable. The last departure is now an hour later.");
      offer("ads", "Sell the traffic report", 30, 22, -1, 35, "The diner gets a mention before every stop. The last caller asks if the damn bus is coming.", "The diner renews. The people at the library start their own ride board.");
      offer("van", "Fund a ride home", 50, 0, 3, -40, "You book a van with station money and stay on the line until the final pickup.", "The riders send in a tape of everyone cheering when the van pulled up.");
    } else if (r.shows === 2) {
      title = "Pitch meeting";
      story = 'Mara has a regular slot to fill. "Bring me a room full of callers or enough cash to hire an engineer. Otherwise I can give you the overnight desk."';
      if (r.trust >= 2) offer("public", "Host the call-in", 60, 30, 1, 0, "You put the first caller through. The lines stay lit for an hour.", "Mara gives you the studio key. Your audience wants a weekly phone-in.");
      if (r.fund >= 35) offer("studio", "Produce a live showcase", 75, 42, 0, -35, "The engineer rescues a dead microphone mid-interview. Nobody listening hears the switch.", "Two venues sign up for regular interviews. You get the producer credit.");
      offer("night", "Take the overnight desk", 30, 18, 1, 10, "You cut the weather bulletin between two interviews and leave a fresh pot of coffee.", "Mara pins your name to the overnight roster.");
    } else {
      title = { public: "Open lines", studio: "Live from Redwater", night: "After hours" }[r.slot];
      story = "The studio is yours for one shift a day. Paid spots build the station fund. Field reports spend it and bring listeners back.";
      const rate = { public: 28, studio: 36, night: 20 }[r.slot];
      const bout = v.obscuraCircuit?.history?.[0];
      if (bout?.number && !bout.covered && Number(v.gameday) - bout.day <= 2) {
        const won = bout.paid > 0;
        offer(
          "ringside",
          "Review your bout with " + bout.name,
          45,
          rate + (won ? 25 : 10),
          won ? 1 : 2,
          15,
          "Mara rolls the tape. You talk through " + bout.rounds + " rounds with " + bout.name + ". " + (won ? "She makes you explain the finish twice." : "You stop the replay at the moment it got away from you."),
          "The gym pays for another segment. A caller wants to hear from " + bout.name + " next."
        );
      }
      offer("host", "Run your show", 60, rate + r.trust * 2, 1, 0, "You close with a message from the last bus home.", "Mara leaves a fresh stack of listener mail beside your chair.");
      offer("sponsor", "Cut a sponsor break", 35, rate + 15, -2, 20, "You read the copy twice and invoice the sponsor.", "Two regular callers complain about the extra ads.");
      offer("field", "Report from the street", 75, rate, 3, -20, "You take a recorder out and let the night shift tell its own story.", "The interview gets replayed on the morning show.");
    }
    const done = r.last >= Number(v.gameday);
    return { r, title, story, done, options: done ? [] : options };
  }
  function broadcast(v, id) {
    const { r, options } = radioView(v);
    const a = options.find((o) => o.id === id);
    if (!a) return null;
    if (id === "ringside") v.obscuraCircuit.history[0].covered = true;
    const entry = { day: Number(v.gameday), label: a.label, pay: a.pay, minutes: a.minutes };
    v.obscuraRadio = {
      log: [...r.log || [], entry].slice(-7),
      shows: r.shows + 1,
      last: Number(v.gameday),
      slot: r.shows === 2 ? id : r.slot ?? null,
      trust: Math.max(0, Math.min(10, r.trust + a.trust)),
      fund: r.fund + a.fund,
      line: a.line,
      reply: a.reply
    };
    if (a.pay) {
      v.pcmoney = Number(v.pcmoney) + a.pay;
      ledgerAdd(v, { amount: a.pay, kind: "work", what: "Campus radio" });
    }
    return a.minutes;
  }

  // world/districts.mjs
  var clean = (s, n = 64) => typeof s === "string" ? s.trim().slice(0, n) : "";
  var coord = (x) => Number.isFinite(x) ? Math.max(6, Math.min(94, x)) : 50;
  var gifts = /* @__PURE__ */ new Map([["coffee", 4], ["flowers", 8], ["meal", 10], ["scarf", 18], ["sketch", 12]]);
  var voices = /* @__PURE__ */ new Map([
    ["Creative", "I am working on a still life. I could use a little inspiration."],
    ["Reserved", "Just between us, I like the little things."],
    ["Ambitious", "I have a deadline tonight. A small surprise would make my day."],
    ["Outgoing", "Come by when you get a chance. I want to hear how your day went."]
  ]);
  var preference = (r) => (voices.get(r.trait) || "Thanks for asking.") + " My favorite gift is " + (r.favorite || "coffee") + ".";
  var activities = /* @__PURE__ */ new Map([
    ["Shop", ["Buy lunch", 20, -7, "Food", 400, "food"]],
    ["Sleep", ["Rent a room", 240, -20, "Rest", 450, "rent"]],
    ["Clinic", ["Get treatment", 30, -15, "Pain", -300, "health"]],
    ["Gym", ["Train", 45, 0, "Rest", -80]],
    ["Library", ["Study", 60, 0, "Relaxation", -40]],
    ["Club", ["Go dancing", 45, -5, "Relaxation", 230]],
    ["Park", ["Take a break", 25, 0, "Relaxation", 80]],
    ["Explore", ["Walk around", 20, 0, "Relaxation", 45]]
  ]);
  function snapshot(w) {
    if (!Array.isArray(w?.places) || !w.places.length || w.places.length > 32 || !clean(w.name)) return null;
    const places = Array.from(w.places, (p) => ({
      name: clean(p?.name),
      description: clean(p?.description, 320),
      act: clean(p?.act, 20),
      x: coord(p?.x),
      y: coord(p?.y)
    }));
    if (places.some((p) => !p.name)) return null;
    const people = Array.from(Array.isArray(w.people) ? w.people : []).filter((r) => clean(r?.name) && Number.isInteger(r.age) && r.age >= 18 && Number.isInteger(r.at) && places[r.at]).slice(0, 50).map((r) => {
      const hours = Number.isInteger(r.start) && Number.isInteger(r.end) && r.start >= 0 && r.start < r.end && r.end <= 24;
      return {
        name: clean(r.name),
        age: r.age,
        at: r.at,
        trait: voices.has(r.trait) ? r.trait : "Outgoing",
        favorite: gifts.has(r.favorite) ? r.favorite : "coffee",
        start: hours ? r.start : 9,
        end: hours ? r.end : 18,
        trust: 0,
        last: null
      };
    });
    return {
      name: clean(w.name),
      story: clean(w.story, 600),
      opening: clean(w.opening, 900),
      tags: Array.isArray(w.tags) ? Array.from(w.tags.slice(0, 8), (t) => clean(t, 50)).filter(Boolean) : [],
      places,
      people,
      skills: 0,
      lastShift: null,
      lastStudy: null
    };
  }
  function recoverDraft(d) {
    const copy = snapshot(d);
    if (!copy) return null;
    const { name, story, opening, tags, places, people } = copy;
    return { name, story, opening, tags, places, people: people.map(({ name: name2, age, at, start, end, trait, favorite }) => ({ name: name2, age, at, start, end, trait, favorite })) };
  }
  function choices(sc, d, at) {
    const v = sc.State.variables, s = sc.setup, day2 = v.gameday, p = d.places[at];
    if (v.location !== "RiversidePlaza" || !p || !v.obscuraDistricts?.includes(d)) return [];
    const result = [], revision = d.revision || 0;
    const hour = v.hour, minute = v.minute;
    function add(label, min, cash, kind, effect, category = "other") {
      if (cash < 0 && v.pcmoney < -cash) return;
      result.push({ label: label + " · " + min + " min" + (cash ? " · " + (cash > 0 ? "+" : "-") + "$" + Math.abs(cash) : ""), run() {
        if (sc.State.variables !== v || v.location !== "RiversidePlaza") return;
        if ((d.revision || 0) !== revision || v.hour !== hour || v.minute !== minute || v.gameday !== day2 || v.pcmoney < -cash && cash < 0) return;
        d.revision = revision + 1;
        if (cash) {
          v.pcmoney += cash;
          ledgerAdd(v, { amount: cash, kind: category, what: label });
        }
        effect();
        withDoing(v, kind, () => s.ob_time.advance_time(min));
      } });
    }
    if (p.act === "Work") {
      if (d.lastShift !== day2 && !s.ob_needs.cant_work()) {
        const friends = d.people.filter((r) => r.trust >= 3).length;
        add("Cover a shift", 120, 26 + d.skills * 2 + Math.min(10, friends * 2), "work", () => {
          d.lastShift = day2;
          s.ob_needs.decrease_need("Rest", 100);
        }, "work");
      }
    } else {
      const [label, min, cash, need, amount, category] = activities.get(p.act) || activities.get("Explore");
      const training = p.act === "Gym" || p.act === "Library";
      if (!training || d.lastStudy !== day2) add(label, min, cash, training ? p.act === "Gym" ? "training" : "study" : p.act === "Sleep" ? "sleep" : "other", () => {
        s.ob_needs[amount > 0 ? "increase_need" : "decrease_need"](need, Math.abs(amount));
        if (training) {
          d.lastStudy = day2;
          d.skills = Math.min(10, d.skills + 1);
        }
      }, category);
    }
    if (p.act === "Shop" && !d.gift) {
      for (const [item, price] of gifts) add("Buy " + item, 5, -price, "other", () => {
        d.gift = item;
      }, "gifts");
    }
    const job = d.keyJob;
    if (job && !job.found && job.stop === at) {
      add("Collect the key from lost property", 5, 0, "other", () => {
        job.found = true;
      });
    }
    for (const [index, r] of d.people.entries()) {
      if (r.at !== at || v.hour < r.start || v.hour >= r.end) continue;
      if (r.trust > 0 && d.gift && r.lastGift !== day2) {
        const item = d.gift;
        add("Give " + item + " to " + r.name, 5, 0, "people", () => {
          const favorite = item === (r.favorite || "coffee");
          r.trust = Math.min(10, r.trust + (favorite ? 2 : 1));
          r.lastGift = day2;
          delete d.gift;
          if (r.number) remember(r, day2, "I brought you something.", favorite ? "You remembered! That made my day." : "Thanks for thinking of me.");
        });
      }
      if (r.trust > 0 && !r.number) add("Exchange numbers with " + r.name, 2, 0, "people", () => {
        r.number = true;
      });
      if (r.meeting === Number(day2)) {
        const date = r.plan === "date";
        add((date ? "Go on a date with " : "Meet ") + r.name, date ? 60 : 30, 0, "people", () => {
          clearPlan(r);
          r.trust = Math.min(10, r.trust + 2);
          if (date) r.dates = (r.dates || 0) + 1;
          remember(r, day2, date ? "I had a good time." : "Good to see you.", date ? "I liked that we kept talking even after the place emptied out. Let us do that again." : "I needed that. Thanks for making time for me.");
        });
      }
      if (!r.partner && r.dates >= 2) add("Ask to be partners with " + r.name, 10, 0, "people", () => {
        r.partner = true;
        remember(r, day2, "Want to make this official?", "Yes. I was trying to find a way to ask you, too.");
      });
      if (!job && r.trust > 0 && !r.keyReturned && d.places.length > 1) {
        const stop = (at + 1 + index % (d.places.length - 1)) % d.places.length;
        add("Find the key for " + r.name + " at " + d.places[stop].name, 5, 0, "people", () => {
          d.keyJob = { owner: index, stop, due: Number(day2) + 1, found: false };
        });
      }
      if (job?.owner === index && job.found) {
        const late = day2 > job.due;
        add("Return the key to " + r.name, 5, late ? 0 : 12, "people", () => {
          r.keyReturned = true;
          r.trust = Math.min(10, r.trust + (late ? 1 : 2));
          delete d.keyJob;
        }, "gifts");
      }
      if (r.last === day2) continue;
      for (const [label, cost, gain] of [["Talk", 0, 1], ["Buy coffee", 4, 2]]) {
        add(label + " · " + r.name, 15, -cost, "people", () => {
          r.trust = Math.min(10, r.trust + gain);
          r.last = day2;
        }, "gifts");
      }
    }
    return result;
  }
  function remember(r, day2, sent, reply) {
    r.thread = [...r.thread || [], { day: day2, sent, reply }].slice(-6);
  }
  function clearPlan(r) {
    delete r.meeting;
    delete r.plan;
  }
  function planActive(v, r) {
    const day2 = Number(v.gameday);
    return r.meeting > day2 || r.meeting === day2 && v.hour < r.end;
  }
  function districtText(sc, d, index, topic) {
    const v = sc.State.variables, r = d?.people?.[index], day2 = Number(v.gameday);
    if (!r?.number || !v.obscuraDistricts?.includes(d)) return false;
    const where = d.places[r.at].name + " from " + r.start + ":00 to " + r.end + ":00";
    let sent, reply;
    if (topic === "meet" || topic === "date") {
      if (planActive(v, r) || topic === "date" && r.trust < 3) return false;
      r.plan = topic;
      sent = topic === "date" ? "Can I take you on a date tomorrow?" : "Want to catch up tomorrow?";
      reply = "Sure. I will be at " + where + ".";
      r.meeting = day2 + 1;
    } else if (topic === "split" && r.partner) {
      sent = "I want to end our relationship.";
      reply = "I understand. Thanks for telling me directly.";
      r.partner = false;
      r.dates = 0;
      clearPlan(r);
    } else if (topic === "cancel" && planActive(v, r)) {
      sent = "I need to cancel our plans.";
      reply = "Thanks for letting me know. Another time.";
      clearPlan(r);
    } else if (topic === "gift") {
      sent = "What kind of gift do you like?";
      reply = preference(r);
    } else if (topic === "hours") {
      sent = "Where can I find you?";
      reply = "I am usually at " + where + ".";
    } else if (topic === "key" && d.keyJob?.owner === index) {
      sent = "About that lost key...";
      reply = d.keyJob.found ? "You found it? Bring it to " + where + "." : "Try lost property at " + d.places[d.keyJob.stop].name + ".";
    } else return false;
    remember(r, day2, sent, reply);
    d.revision = (d.revision || 0) + 1;
    withDoing(v, "people", () => sc.setup.ob_time.advance_time(2));
    return true;
  }

  // tools/offline-controls.js
  (() => {
    const opponents = [
      ["Kit", 24, "wild", "I throw hard. Let’s see you make me miss."],
      ["Vera", 32, "cautious", "Hit my guard until your arms give out."],
      ["Dax", 28, "brawler", "Watch my right. The left’s a bastard too."],
      ["Noor", 36, "cunning", "You look down before you move."],
      ["Ash", 30, "wild", "Last time I went the distance I broke a damn rib."],
      ["Val", 41, "cautious", "Win the last exchange. That’s the one they remember."],
      ["Marcel", 37, "cunning", "Every time you flinch, I get a little closer."],
      ["Tess", 33, "brawler", "That belt’s been in my kitchen for three years. Come take it."]
    ];
    const el = (tag, text, cls = "") => {
      const node = document.createElement(tag);
      node.className = cls;
      if (text != null) node.textContent = text;
      return node;
    };
    function button(label, action) {
      const b = el("button", label);
      b.type = "button";
      b.onclick = action;
      return b;
    }
    function showCircuit() {
      const sc = window.SugarCube, s = sc.setup, v = sc.State.variables;
      const rank = ranking(v), [name, age, style, line] = opponents[rank.rank];
      const d = el("dialog", null, "ob-circuit");
      const tips = { wild: "Expect heavy swings and grabs.", cunning: "Watch for dodges and feints.", cautious: "Expect more guarding once hurt.", brawler: "Expect quick strikes mixed with heavy hits." };
      function draw(id) {
        const offers = contracts(v, name, style), pick = offers.find((o) => o.id === id) || offers[0];
        d.replaceChildren(
          button("Close", () => d.close()),
          el("h2", "Redwater fight circuit"),
          el("p", "Bout " + (rank.rank + 1) + " of 8 · Titles " + rank.titles),
          el("h3", name + " · " + age + " · " + style),
          el("p", "“" + line + "”"),
          el("p", tips[style]),
          el("p", "Your health " + s.ob_fight_health() + "/100 · " + name + " " + pick.foe.max + " HP")
        );
        for (const offer of offers) {
          const b = button(offer.label + " · $" + offer.prize, () => draw(offer.id));
          b.setAttribute("aria-pressed", String(pick === offer));
          if (pick === offer) b.style.boxShadow = "inset 0 -3px #ff7982";
          d.append(b);
        }
        d.append(el("p", pick.label + " · " + pick.note), el("small", "A loss can cost you money, equipment and recovery time."));
        const fight = button("Fight " + name, () => {
          if (sc.State.variables !== v || s.ob_fight_health() < 30 || !contracts(v, name, style).some((o) => o.id === pick.id && !o.locked)) return;
          rank.pending = pick.label;
          d.close();
          s.ob_fight_start(pick.foe, { from: "ob-circuit", opening: [name + " · " + age + " · “" + line + "”", pick.label + " · $" + pick.prize], prize: pick.prize, prizeWhat: "Redwater fight circuit" });
        });
        fight.disabled = s.ob_fight_health() < 30 || !!pick.locked;
        if (s.ob_fight_health() < 30) d.append(el("p", "Recover to 30 health before entering."));
        d.append(el("hr"), fight, button("Check equipment", () => {
          d.close();
          s.ob_arms_open();
        }));
        if (rank.history.length) d.append(el("h3", "Fight record"));
        for (const a of rank.history) d.append(el("p", a.name + " · " + (a.contract || "Standard") + " · " + a.outcome + " · " + a.rounds + " rounds · $" + a.paid));
      }
      draw("standard");
      d.onclose = () => d.remove();
      document.body.append(d);
      d.showModal();
    }
    const shades = {
      skin: ["ffe5db", "f7ceb0", "c19e6e", "dfb996", "daac73", "c28b5d", "a16b4d", "80442e", "552f24", "361e18"],
      hair: ["e7c278", "f7e5ae", "b39a6f", "987544", "e9a371", "c05524", "a72b20", "671a17", "9c704f", "68432b", "39241d", "191516", "101122"],
      eye: ["4988c1", "4c8960", "9c7d38", "aa7550", "764626", "472919", "92999e", "161419"],
      areola: ["ffd0ce", "ef929b", "c1646d", "bf9062", "e1b695", "c89657", "b6734d", "95563b", "784333", "4b241c", "331915"]
    };
    function palette(sc, part, node) {
      if (node.dataset.palette) return;
      const options = sc.setup["ob_" + part + "_colors"];
      if (!Array.isArray(options)) return;
      const id = "pc" + part + "color", bar = el("span", null, "ob-palette"), label = el("output");
      function update(value) {
        label.textContent = value;
        for (const b of bar.children) b.setAttribute("aria-pressed", String(value === b.title));
      }
      for (const [i, value] of options.entries()) {
        const b = button("", () => {
          sc.State.variables[id] = value;
          update(value);
        });
        b.title = value;
        b.textContent = value;
        b.setAttribute("aria-label", part + " color " + value);
        b.style.setProperty("--swatch", shades[part][i] ? "#" + shades[part][i] : sc.setup.ob_color_table[value] || value);
        bar.append(b);
      }
      update(sc.State.variables[id] || sc.State.variables.pc?.[part + " color"] || "Choose");
      node.replaceChildren(bar, label);
      node.dataset.palette = "1";
    }
    function search(root, items, title) {
      if (root.querySelector(".ob-find") || !items.length) return;
      const field = el("input", null, "ob-find");
      field.type = "search";
      field.placeholder = title;
      field.setAttribute("aria-label", title);
      const draw = () => {
        const q = field.value.toLowerCase().trim();
        for (const item of items) item.hidden = !item.textContent.toLowerCase().includes(q);
      };
      field.oninput = draw;
      root.prepend(field);
      field.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !field.closest("#ui-dialog")) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        window.SugarCube.Dialog.close();
      });
      if (title === "Find an item") {
        const sort = button("Sort by name", () => {
          for (const list of root.querySelectorAll(".ob-inv-list")) list.append(...Array.from(list.children).sort((a, b) => a.textContent.localeCompare(b.textContent)));
        });
        const count = el("small", "", "ob-count");
        count.setAttribute("aria-live", "polite");
        const update = () => {
          const visible = Array.from(items).filter((x) => !x.hidden);
          const total = visible.reduce((n, item) => n + Number(item.textContent.match(/ x(\d+)$/)?.[1] || 1), 0);
          count.textContent = visible.length ? visible.length + " stacks · " + total + " items" : "No matches";
        };
        field.after(sort, count);
        field.addEventListener("input", update);
        update();
      }
    }
    function measures(input) {
      if (input.dataset.buttons) return;
      const steps = el("span", null, "ob-steps"), value = el("output");
      const big = Number(input.max) > 100;
      for (const amount of big ? [-100, -10, -1, 1, 10, 100] : [-1, 1]) {
        if (amount === 1) steps.append(value);
        const b = button((amount > 0 ? "+" : "") + amount, () => {
          if (amount > 0) input.stepUp(amount);
          else input.stepDown(-amount);
          for (const event of ["input", "change"]) input.dispatchEvent(new Event(event, { bubbles: true }));
          reflect();
        });
        b.setAttribute("aria-label", input.dataset.var + " " + b.textContent);
        b.dataset.amount = amount;
        steps.append(b);
      }
      function reflect() {
        value.textContent = input.value;
        steps.querySelectorAll("button").forEach((b) => {
          b.disabled = Number(b.dataset.amount) > 0 ? input.valueAsNumber >= Number(input.max) : input.valueAsNumber <= Number(input.min);
        });
      }
      input.addEventListener("input", () => {
        const pc = window.SugarCube.State.variables.pc;
        if (pc && Object.hasOwn(pc, input.dataset.var)) pc[input.dataset.var] = input.valueAsNumber;
      });
      reflect();
      input.after(steps);
      input.hidden = true;
      input.dataset.buttons = "1";
      input.addEventListener("input", reflect);
    }
    function renderLook(sc, box, kind, p) {
      const v = sc.State.variables, s = sc.setup;
      const tone = (key, fallback) => {
        const value = sc.State.passage === "Quickstart" && v["pc" + key + "color"] || v.pc?.[key + " color"] || v["pc" + key + "color"];
        const index = s["ob_" + key + "_colors"]?.indexOf(value);
        return shades[key][index] ? "#" + shades[key][index] : fallback;
      };
      const dye = (key, base) => s.ob_lineage.pigments[p[key]] ? "#" + s.ob_lineage.pigments[p[key]] : base;
      const hair = tone("hair", "#382536"), skin = tone("skin", "#d49174"), iris = dye("iris", tone("eye", "#794f35"));
      const pupil = p.pupils === "Inherited" ? /Vertical|Slit/.test(p.eyes) ? "Slit" : "Round" : p.pupils;
      const desc = el("div", null, "ob-look-copy");
      const eyes = p["other iris"] === "Match" ? p.iris : p.iris + " and " + p["other iris"];
      desc.append(
        el("strong", (s.ob_lineage.lineages.length > 1 ? kind + " · " : "") + p.build + " build"),
        el("p", eyes + " eyes with " + pupil.toLowerCase() + " pupils. " + p.texture + " hair."),
        el("p", [p.ears === "Rounded" ? "" : /ears$/i.test(p.ears) ? p.ears : p.ears + " ears", p.horns === "None" ? "" : p.horns + " horns", p.wings, p.tail, p.markings, p.tattoo === "None" ? "" : p.tattoo + " tattoo on " + p.placement.toLowerCase()].filter((x) => x && x !== "None").join(" · "))
      );
      const inks = el("div", null, "ob-ink-list");
      for (const [label, color] of [["Hair", hair], ["Skin", skin], ["Iris", iris], ["Other iris", dye("other iris", iris)], ["Markings", dye("marking color", "#713636")]]) {
        if (label === "Markings" && p.markings === "None") continue;
        const item = el("span", label);
        item.style.setProperty("--ink", color);
        item.dataset.color = color;
        inks.append(item);
      }
      desc.append(inks);
      box.replaceChildren(desc);
    }
    function lineagePanel(sc, initial) {
      const api = sc.setup.ob_lineage, v = sc.State.variables;
      const multi = api.lineages.length > 1;
      const baseline = JSON.stringify(api.read());
      let { kind, parts } = api.read();
      const inline = initial && document.querySelector("[data-studio] .ob-editor");
      const d = el(inline ? "section" : "dialog", null, "ob-circuit ob-lineage");
      if (inline) {
        if (inline.querySelector(".ob-lineage")) return;
        inline.closest("[data-studio]").classList.add("editing-look");
        d.close = () => {
          inline.closest("[data-studio]").classList.remove("editing-look");
          d.remove();
          inline.querySelector("section:not([hidden])")?.focus();
        };
      }
      const options = el("div", null, "ob-parts"), info = el("p");
      const save = button(initial ? "Use appearance" : "Confirm · $35 · 30 min", () => {
        if (api.apply(kind, parts) || JSON.stringify(api.read()) === JSON.stringify({ kind, parts })) {
          d.close();
          const opener = document.querySelector(".ob-lineage-open");
          if (opener) opener.textContent = multi ? "Species · " + kind : "Appearance";
        } else info.textContent = "You need $35 to change your appearance.";
      });
      const mirror = el("div", null, "ob-mirror");
      function preview() {
        renderLook(sc, mirror, kind, parts);
        const b = api.preview(kind, parts);
        const changed = baseline !== JSON.stringify({ kind, parts });
        if (!initial) save.textContent = changed ? "Confirm · $35 · 30 min" : "No changes";
        if (!multi) {
          info.textContent = initial ? "" : changed ? "Balance after change: $" + (v.pcmoney - 35) : "Current appearance";
          return;
        }
        info.textContent = "Combat bonuses · Strength +" + b.strength + " · Stamina +" + b.stamina + " · Will +" + b.will;
      }
      const tabs = el("div", null, "ob-part-tabs");
      const groups = {
        Species: ["ears", "horns", "tail", "wings", "skin", "eyes", "legs"],
        Body: ["build", "shoulders", "hands", "feet"],
        Face: ["jaw", "nose", "lips", "teeth", "pupils", "iris", "other iris", "sclera"],
        Hair: ["texture", "fringe", "highlights"],
        Markings: ["markings", "marking color", "wing color", "tail color"],
        Cosmetics: ["eyeliner", "lipstick", "nails", "piercings", "tattoo", "placement", "ink color"]
      };
      if (!multi) {
        delete groups.Species;
        groups.Body = ["build", "shoulders"];
        groups.Face = ["jaw", "nose", "lips", "iris", "other iris"];
        groups.Markings = ["markings", "marking color", "tattoo", "placement", "ink color"];
        groups.Cosmetics = ["eyeliner", "lipstick", "nails", "piercings"];
      }
      let active = Object.keys(groups)[0];
      function pick(name, choices2, current, onchange) {
        const row = el("fieldset"), heading = el("legend"), bar = el("div", null, "ob-part-choices");
        row.setAttribute("aria-label", name);
        const swatches = choices2.includes("Amber") && choices2.includes("Natural");
        function reflect() {
          const value = el("strong", current);
          const shade = api.pigments[current];
          if (shade) value.style.color = "color-mix(in srgb, #" + shade + " 65%, white)";
          heading.replaceChildren(document.createTextNode(name + "  "), value);
          for (const b of bar.children) b.setAttribute("aria-pressed", String(b.title === current));
        }
        for (const c of new Set(!multi && name === "markings" ? ["None", "Freckles"] : choices2)) {
          const shade = swatches && api.pigments[c];
          const b = button(shade ? "" : c, () => {
            current = c;
            reflect();
            onchange(c);
          });
          b.title = c;
          b.setAttribute("aria-label", c);
          if (shade) {
            b.className = "ob-tone";
            b.style.setProperty("--tone", "#" + shade);
            b.textContent = c;
          } else {
            b.className = "ob-choice";
            b.style.setProperty("--accent", { Body: "#ffc080", Hair: "#efbb90", Face: "#97d9f6", Cosmetics: "#f4a2ca", Markings: "#c7b0ff" }[active] || "#ffaaa3");
          }
          bar.append(b);
        }
        reflect();
        row.append(heading, bar);
        return row;
      }
      function draw() {
        options.replaceChildren();
        for (const tab of tabs.children) tab.setAttribute("aria-pressed", String(tab.textContent === active));
        if (active === "Species") options.append(pick("Species", api.lineages, kind, (value) => {
          kind = value;
          for (const [key, list] of Object.entries(api.traits)) parts[key] = list[api.lineages.indexOf(kind)];
          draw();
        }));
        for (const key of groups[active]) {
          options.append(pick(key, api.traits[key] || api.details[key], parts[key], (value) => {
            parts[key] = value;
            preview();
          }));
        }
        preview();
      }
      for (const name of Object.keys(groups)) tabs.append(button(name, () => {
        active = name;
        draw();
        d.scrollTop = 0;
      }));
      const footer = el("div", null, "ob-part-footer");
      footer.append(info, save);
      const looks = el("details"), slots = el("div", null, "ob-part-choices"), notice = el("p");
      notice.setAttribute("role", "status");
      looks.append(el("summary", "Saved looks on this device"), slots, notice);
      function presets() {
        slots.replaceChildren();
        for (let i = 1; i <= 3; i++) {
          const key = document.getElementById("obf")?.contentWindow?.obTemplates?.slot(i) || "obscura.look.v1." + i;
          let stored;
          try {
            stored = JSON.parse(localStorage.getItem(key));
          } catch {
          }
          const valid = stored && api.lineages.includes(stored.kind) && (multi || Object.entries(api.traits).every(([key2, values]) => values.includes(stored.parts?.[key2]))) && Object.entries({ ...api.traits, ...api.details }).every(([k, values]) => values.includes(stored.parts?.[k]));
          const load = button(i + " · " + (valid ? stored.kind : "Empty"), () => {
            kind = stored.kind;
            parts = { ...stored.parts };
            draw();
            notice.textContent = "Loaded look " + i + ". Confirm to apply changes.";
          });
          load.disabled = !valid;
          slots.append(load, button((valid ? "Replace " : "Save ") + i, () => {
            if (valid && !window.confirm("Replace look " + i + "?")) return;
            try {
              localStorage.setItem(key, JSON.stringify({ kind, parts }));
              notice.textContent = "Saved look " + i + " on this device.";
              presets();
            } catch {
              notice.textContent = "Device storage is unavailable.";
            }
          }));
        }
      }
      presets();
      d.append(button("Close", () => d.close()), el("h2", multi ? "Species & traits" : "Appearance"), mirror, looks, tabs, options, footer);
      if (!initial && multi) {
        const list = el("details");
        list.append(el("summary", "Residents here"));
        const people = (v.peopleatlocation || []).map((p) => typeof p === "string" ? p : p?.name).filter(Boolean);
        for (const name of people) list.append(el("p", name + " · " + api.resident(name)));
        if (!people.length) list.append(el("p", "Nobody else is here."));
        d.append(list);
      }
      draw();
      if (inline) {
        inline.prepend(d);
        const footerLinks = inline.closest("[data-studio]").querySelector("footer.ob-editor-nav");
        footerLinks.hidden = true;
        const restore = d.close;
        d.close = () => {
          footerLinks.hidden = false;
          restore();
        };
        window.scrollTo(0, 0);
        d.querySelector("button").focus({ preventScroll: true });
        return;
      }
      d.onclose = () => d.remove();
      document.body.append(d);
      d.showModal();
    }
    function radio(sc) {
      const d = el("dialog", null, "ob-circuit ob-district");
      let changed = false;
      d.onclose = () => {
        d.remove();
        if (changed && sc.State.passage === "ObscuraHub") sc.Engine.play("ObscuraHub");
      };
      function draw() {
        const v = sc.State.variables, { r, title, story, done, options } = radioView(v);
        d.replaceChildren(
          button("Close studio", () => d.close()),
          el("h2", done ? "Off air" : title),
          el("p", sc.setup.ob_time.clock() + " | Wallet $" + v.pcmoney + " | Station $" + r.fund + " | Trust " + r.trust + "/10")
        );
        if (r.log?.length) {
          const log = el("details");
          log.append(el("summary", "Broadcast log"));
          for (const e of [...r.log].reverse()) log.append(el("p", "Day " + e.day + " | " + e.label + " | " + e.minutes + " min | $" + e.pay));
          d.append(log);
        }
        if (done) {
          d.append(el("p", r.line), el("p", "Your next shift is tomorrow."));
          return;
        }
        if (r.reply) d.append(el("p", r.reply));
        d.append(el("p", story));
        for (const a of options) {
          const delta = (n) => (n > 0 ? "+" : "") + n;
          const effects = [a.minutes + " min", "$" + a.pay + " pay"];
          if (a.fund) effects.push(delta(a.fund) + " station funds");
          if (a.trust) effects.push(delta(Math.max(0, Math.min(10, r.trust + a.trust)) - r.trust) + " trust");
          d.append(button(a.label + " · " + effects.join(" / "), () => {
            if (sc.State.variables !== v) return d.close();
            const minutes = broadcast(v, a.id);
            if (!minutes) return;
            changed = true;
            sc.setup.ob_time.advance_time(minutes);
            if (sc.State.variables !== v) return d.close();
            draw();
            if (!radioView(v).done) {
              d.replaceChildren(
                el("h2", "Off air"),
                el("p", v.obscuraRadio.line),
                el("p", "Your shift ended after midnight. It counts toward the day you started."),
                button("Next broadcast", draw),
                button("Close studio", () => d.close())
              );
            }
          }));
        }
      }
      document.body.append(d);
      draw();
      d.showModal();
    }
    function districts(sc) {
      const v = sc.State.variables, s = sc.setup, dialog = el("dialog", null, "ob-circuit ob-district");
      let changed = false;
      dialog.onclose = () => {
        dialog.remove();
        if (changed && sc.State.variables === v && sc.State.passage === "ObscuraHub") sc.Engine.play("ObscuraHub");
      };
      function reset(title) {
        dialog.replaceChildren(
          button("Return to plaza", () => dialog.close()),
          el("h2", title),
          el("p", s.ob_time.clock() + " · $" + v.pcmoney)
        );
      }
      function directory() {
        reset("Districts");
        const saved = v.obscuraDistricts || [];
        for (const d of saved) dialog.append(button(d.name, () => visit(d, 0)));
        dialog.append(el("h3", "From My Worlds"), el("p", "Bring up to six districts into this save. Each copy keeps up to 32 stops and the first 50 adult residents with a valid address."));
        const drafts = document.getElementById("obf").contentWindow.localDistricts().map(snapshot).filter((d) => d && !saved.some((a) => a.name === d.name));
        if (!drafts.length) dialog.append(el("p", "Build a new world from the main menu to add another district."));
        if (saved.length < 6) for (const d of drafts) dialog.append(button("Add " + d.name, () => {
          (v.obscuraDistricts ??= []).push(d);
          changed = true;
          visit(d, 0);
        }));
      }
      function visit(d, at, message = "") {
        const p = d.places[at];
        reset(d.name);
        dialog.append(button("All districts", directory));
        const recovery = el("details");
        recovery.append(el("summary", "Copy to My Worlds"), el("p", "Save the map pins and cast as an editable local draft. Art and campaign history stay out. Older saves may lack story text."));
        const copy = button("Save editable copy", () => {
          const draft = recoverDraft(d);
          const name = draft && document.getElementById("obf").contentWindow.storeDistrictDraft(draft);
          result.textContent = name ? "Saved in My Worlds as " + name + "." : "Could not save the draft. Check browser storage.";
          copy.disabled = !!name;
        });
        const result = el("p");
        result.setAttribute("role", "status");
        recovery.append(copy, result);
        dialog.append(recovery);
        const map = el("div", null, "ob-plot"), links = el("div");
        d.places.forEach((target, i) => {
          const minutes = Math.max(3, Math.ceil(Math.hypot(p.x - target.x, p.y - target.y) / 5));
          const walk = () => {
            changed = true;
            s.ob_time.advance_time(minutes);
            visit(d, i);
          };
          const pin = button(String(i + 1), walk);
          pin.title = target.name;
          pin.style.left = target.x + "%";
          pin.style.top = target.y + "%";
          const link = button(i + 1 + ". " + target.name + (at === i ? "" : " · " + minutes + " min"), walk);
          pin.disabled = link.disabled = at === i;
          map.append(pin);
          links.append(link);
        });
        dialog.append(map, el("h3", p.name), el("p", p.description));
        if (d.gift) dialog.append(el("p", "Carrying " + d.gift + " for someone in " + d.name + "."));
        if (d.keyJob) {
          const job = d.keyJob, owner = d.people[job.owner];
          const destination = job.found ? owner.name + " at " + d.places[owner.at].name + " (" + owner.start + ":00 - " + owner.end + ":00)" : "lost property at " + d.places[job.stop].name;
          const reward = v.gameday > job.due ? "The lock was replaced. You can still return the key." : "Return by the end of day " + job.due + " for $12.";
          dialog.append(el("p", owner.name + " lost a key. Go to " + destination + ". " + reward));
        }
        if (message) dialog.append(el("p", message, "ob-receipt"));
        dialog.append(el("p", "Training " + d.skills + "/10 · Daily training and friends raise shift pay."));
        for (const r of d.people.filter((r2) => r2.at === at)) {
          const present = v.hour >= r.start && v.hour < r.end;
          dialog.append(el("p", r.name + " · " + r.age + " · " + (present ? "Here" : "Away") + " (" + r.start + ":00 - " + r.end + ":00) · " + (r.partner ? "Partner" : r.trust >= 3 ? "Friend" : "Acquaintance") + " " + r.trust + "/10"));
        }
        for (const action of choices(sc, d, at)) dialog.append(button(action.label, () => {
          changed = true;
          action.run();
          visit(d, at, action.label);
        }));
        if (p.act === "Work" && d.lastShift === v.gameday) dialog.append(el("p", "Next shift tomorrow."));
        dialog.append(button("Wait an hour", () => {
          changed = true;
          s.ob_time.advance_time(60);
          visit(d, at);
        }), el("h3", "Walk to"), links);
      }
      directory();
      document.body.append(dialog);
      dialog.showModal();
    }
    function atlas(sc, hub, row) {
      const v = sc.State.variables, s = sc.setup, engine = window.ObscuraBundle;
      const geo = engine.geoOf(v, s), here = geo.places[v.location];
      if (!here) return;
      const map = el("section", null, "ob-atlas"), bar = el("div", null, "ob-atlas-tabs"), plot = el("div", null, "ob-plot"), list = el("div", null, "ob-destinations");
      const input = el("input");
      input.type = "search";
      input.placeholder = "Find a street, shop or building";
      input.setAttribute("aria-label", "Find a destination");
      const tabs = { Campus: "College", Town: "City" }, stops = ["Campus", "Town"];
      let zone = stops.find((k) => s.ob_maps[k]?.nodes?.[v.location]) || "Campus";
      const go = (k) => {
        if (k !== v.location && !s.ob_obscura_travel(k)) status.textContent = "That entrance is closed.";
      };
      const status = el("p");
      status.style.cssText = "height:1.6em;overflow:hidden;white-space:nowrap;text-overflow:ellipsis";
      function places() {
        const q = input.value.trim().toLowerCase();
        list.replaceChildren();
        const keys = q ? Object.keys(geo.places) : Object.keys(s.ob_maps[zone].nodes);
        for (const k of keys) {
          const dest = geo.places[k];
          if (!dest || !dest.name.toLowerCase().includes(q)) continue;
          const path = engine.shortestPath(geo, v.location, k);
          const b = button(dest.name, () => go(k));
          b.append(el("small", k === v.location ? "Here" : path ? engine.travelMinutes(path) + " min" : "Transit"));
          b.disabled = k === v.location;
          b.dataset.dest = k;
          list.append(b);
        }
        if (!list.children.length) list.append(el("p", "No matches"));
      }
      function draw() {
        plot.replaceChildren();
        for (const tab of bar.children) tab.setAttribute("aria-pressed", String(tab.textContent === tabs[zone]));
        const nodes = s.ob_maps[zone].nodes;
        const pts = Object.entries(nodes).filter(([k, n]) => n.markercoords && geo.places[k]);
        const picture = el("img", null, "ob-map-art");
        const area = zone === "Campus" ? "campus" : "city";
        picture.src = "files/img/atlas_" + area + (v.snowyworld ? "_snow" : map.classList.contains("ob-wide-map") ? "_big" : "") + ".png";
        picture.alt = tabs[zone] + " map";
        plot.append(picture);
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 600 300");
        for (const [k, n] of pts) {
          if (!n.imgcoords) continue;
          const shape = document.createElementNS(svg.namespaceURI, "polygon");
          shape.setAttribute("points", n.imgcoords);
          shape.dataset.building = k;
          shape.setAttribute("role", "button");
          shape.setAttribute("tabindex", "0");
          shape.setAttribute("aria-label", geo.places[k].name);
          if (k === v.location) shape.setAttribute("aria-current", "location");
          shape.onclick = () => go(k);
          shape.onkeydown = (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              go(k);
            }
          };
          shape.onfocus = shape.onpointerenter = () => {
            const path = engine.shortestPath(geo, v.location, k);
            status.textContent = geo.places[k].name + (v.location === k ? " · Here" : path ? " · " + engine.travelMinutes(path) + " min" : "");
          };
          shape.onblur = shape.onpointerleave = () => status.textContent = "You are at " + here.name + ".";
          svg.append(shape);
        }
        plot.append(svg);
        input.value = "";
        places();
        status.textContent = "You are at " + here.name + ".";
      }
      for (const k of stops) bar.append(button(tabs[k], () => {
        zone = k;
        draw();
      }));
      bar.append(button(v.location === "RiversidePlaza" ? "Districts" : "Districts via plaza", () => {
        if (v.location === "RiversidePlaza") districts(sc);
        else go("RiversidePlaza");
      }));
      const zoom = button("Enlarge", () => {
        const wide = map.classList.toggle("ob-wide-map");
        zoom.textContent = wide ? "Fit map" : "Enlarge";
        draw();
        const active = plot.querySelector("[aria-current]");
        const x = nodesCenter(active);
        view.scrollLeft = wide ? x * plot.clientWidth - view.clientWidth / 2 : 0;
        function nodesCenter(shape) {
          if (!shape) return 0.5;
          const box = shape.getBBox();
          return (box.x + box.width / 2) / 600;
        }
      });
      bar.append(zoom, button("Close map", () => map.hidden = true));
      input.oninput = places;
      const view = el("div", null, "ob-map-view");
      view.append(plot);
      map.append(bar, view, status, input, list);
      row.after(map);
      map.hidden = !(s.ob_maps[zone].nodes[v.location]?.markercoords || here.kind === "outdoors");
      row.prepend(button("City map", () => {
        map.hidden = !map.hidden;
        if (!map.hidden) draw();
      }));
      draw();
    }
    function districtContacts(sc) {
      const v = sc.State.variables;
      if (!v.obscuraDistricts?.length) return;
      for (const title of document.querySelectorAll("#ui-dialog .ob-phone-title")) {
        if (!["Contacts", "Messages"].includes(title.textContent.trim()) || title.dataset.district) continue;
        const host = title.parentElement, group = [];
        for (const d of v.obscuraDistricts) for (const [index, r] of d.people.entries()) {
          let thread = function() {
            const panel = el("div", null, "ob-phone");
            panel.append(el("h3", r.name + " · " + d.name));
            for (const msg of r.thread || []) {
              panel.append(el("p", "Day " + msg.day + " · You: " + msg.sent), el("p", r.name + ": " + msg.reply));
            }
            const planned = planActive(v, r);
            if (r.partner) panel.append(el("p", "Partner"));
            if (!planned && r.meeting != null) panel.append(el("p", "You missed each other. Pick another day."));
            if (r.dates) panel.append(el("p", "Dates together: " + r.dates));
            if (planned) panel.append(el("p", (r.plan === "date" ? "Date" : "Meet") + " · Day " + r.meeting + " · " + d.places[r.at].name + " · " + r.start + ":00 - " + r.end + ":00"));
            const send = (topic, label) => panel.append(button(label + " · 2 min", () => {
              if (!districtText(sc, d, index, topic)) return;
              if (sc.State.passage === "ObscuraHub") {
                window.jQuery(document).off(":dialogclosed.obDistrict").one(":dialogclosed.obDistrict", () => {
                  if (sc.State.variables === v && sc.State.passage === "ObscuraHub") sc.Engine.play("ObscuraHub");
                });
              }
              thread();
            }));
            send("hours", "Ask about hours");
            send("gift", "Ask about gifts");
            if (planned) send("cancel", "Cancel plans");
            else send("meet", "Meet tomorrow");
            if (!planned && r.trust >= 3) send("date", "Ask for a date tomorrow");
            if (r.partner) send("split", "End relationship");
            if (d.keyJob?.owner === index) send("key", "Ask about the key");
            panel.append(button("Back", () => sc.setup.ob_phone.open(title.textContent.trim() === "Contacts" ? "ObscuraPhoneContacts" : "ObscuraPhoneMessages")));
            host.replaceChildren(panel);
          };
          if (!r.number) continue;
          const row = el("div", null, "ob-phone-row");
          row.append(button(r.name + " · " + d.name, thread), el("span", r.thread?.at(-1)?.reply || d.places[r.at].name, "ob-phone-sub"));
          group.push(row);
        }
        title.dataset.district = String(group.length);
        if (group.length) {
          host.querySelector(".ob-phone-empty")?.remove();
          for (const row of group) host.insertBefore(row, title.nextSibling);
        }
      }
    }
    function characterShelf(hub, header, sc, refresh) {
      const host = document.getElementById("obf")?.contentWindow;
      if (!host?.obTemplates) return;
      const api = host.obTemplates, v = sc.State.variables;
      const holder = el("details", null, "ob-templates"), list = el("select"), note = el("small");
      note.setAttribute("role", "status");
      list.setAttribute("aria-label", "Saved characters");
      let items = api.list(), original = null;
      const fields = () => [...hub.querySelectorAll('input[type=range][data-obj="$pc"][data-var]')];
      const tones = {
        skin: ["Porcelain", "Porcelain", "Olive", "Olive", "Bronze", "Bronze", "Bronze", "Umber", "Umber", "Ebony"],
        hair: ["White", "White", "White", "Chestnut", "Copper", "Copper", "Auburn", "Auburn", "Chestnut", "Chestnut", "Chestnut", "Black", "Black"],
        eye: ["Blue", "Green", "Hazel", "Brown", "Brown", "Brown", "Blue", "Brown"]
      };
      const bands = {
        Build: ["Slender", "Slender", "Athletic", "Curvy", "Broad"],
        Muscle: ["Soft", "Toned", "Defined", "Muscular"],
        "Breast size": ["Flat", "AA", "A", "B", "C", "D", "DD", "E", "F", "G", "H"],
        Buttocks: ["Flat", "Small", "Round", "Large"]
      };
      const keys = { plumpness: "Build", muscle: "Muscle", "breast size": "Breast size", "ass size": "Buttocks" };
      function project(values, colors, parts) {
        const result = {
          Height: Math.round(130 + values.height * 0.11),
          Shoulders: parts.shoulders === "Wide" ? "Broad" : parts.shoulders,
          "Distinctive detail": parts.markings === "Freckles" ? "Freckles" : "None",
          "Hair style": parts.texture === "Straight" ? "Long straight" : "Waves"
        };
        for (const [key, label] of Object.entries(keys)) {
          if (Number.isFinite(values[key])) result[label] = bands[label][Math.round(values[key] * (bands[label].length - 1) / 1e3)];
        }
        for (const [k, label] of [["skin", "Skin tone"], ["eye", "Eyes"], ["hair", "Hair color"]]) {
          const index = sc.setup["ob_" + k + "_colors"]?.indexOf(colors[k]);
          if (tones[k][index]) result[label] = tones[k][index];
        }
        return result;
      }
      function saveCharacter() {
        const values = Object.fromEntries(fields().map((n) => [n.dataset.var, n.valueAsNumber]));
        const colors = {};
        for (const k of Object.keys(shades)) {
          const active = hub.querySelector("#" + k + "colorchoice [aria-pressed=true]");
          if (active) colors[k] = active.title;
        }
        const look = sc.setup.ob_lineage.read();
        const source = {
          name: header.querySelector("h1").textContent,
          age: v.pc?.age || original?.age || 18,
          portrait: original?.portrait,
          features: { ...original?.features, ...project(values, colors, look.parts) },
          campaign: { values, colors, look }
        };
        const error = api.save(source);
        note.textContent = error || "Character saved on this device.";
        if (!error) {
          items = api.list();
          updateList();
          list.value = String(items.length - 1);
        }
      }
      function apply(c) {
        if (!c) return;
        original = c;
        const f = c.features, stored = c.campaign;
        const values = { ...stored?.values };
        const old = stored?.look ? project(values, stored.colors || {}, stored.look.parts) : {};
        if (old.Height !== f.Height) delete values.height;
        for (const [key, label] of Object.entries(keys)) if (old[label] !== f[label] && f[label] != null) delete values[key];
        if (Number.isFinite(f.Height) && values.height == null) values.height = Math.round((f.Height - 130) / 0.11);
        for (const [key, label] of Object.entries(keys)) {
          const i = bands[label].indexOf(f[label]);
          if (i >= 0 && values[key] == null) values[key] = Math.round(i * 1e3 / (bands[label].length - 1));
        }
        for (const input of fields()) {
          const val = values[input.dataset.var];
          if (!Number.isFinite(val) || val < Number(input.min) || val > Number(input.max)) continue;
          input.value = String(val);
          for (const type of ["input", "change"]) input.dispatchEvent(new Event(type, { bubbles: true }));
        }
        for (const k of Object.keys(shades)) {
          const label = { skin: "Skin tone", eye: "Eyes", hair: "Hair color" }[k], colors = sc.setup["ob_" + k + "_colors"] || [];
          const color = (label && old[label] !== f[label] ? null : stored?.colors?.[k]) || colors[tones[k]?.indexOf(f[label])];
          const index = colors.indexOf(color);
          if (index >= 0) hub.querySelectorAll("#" + k + "colorchoice .ob-palette button")[index]?.click();
        }
        const lineage = sc.setup.ob_lineage;
        const look = stored?.look ? structuredClone(stored.look) : lineage.read();
        if (f["Distinctive detail"] && old["Distinctive detail"] !== f["Distinctive detail"]) look.parts.markings = f["Distinctive detail"] === "Freckles" ? "Freckles" : "None";
        if (f.Shoulders && old.Shoulders !== f.Shoulders) look.parts.shoulders = f.Shoulders === "Broad" ? "Wide" : f.Shoulders;
        if (f["Hair style"] && old["Hair style"] !== f["Hair style"]) look.parts.texture = f["Hair style"] === "Waves" ? "Wavy" : "Straight";
        lineage.apply(look.kind, look.parts);
        note.textContent = "Applied compatible appearance choices from " + c.name + ".";
        refresh();
      }
      function updateList() {
        list.replaceChildren(new Option("Load appearance", ""));
        items.forEach((c, i) => list.add(new Option(c.name, String(i))));
        list.disabled = !items.length;
      }
      list.onchange = () => apply(items[list.value]);
      updateList();
      holder.append(el("summary", "Saved characters"), list, button("Save character", saveCharacter), note);
      header.insertBefore(holder, header.querySelector("footer"));
      if (host.nextTemplate) {
        apply(host.nextTemplate);
        host.nextTemplate = null;
        holder.open = true;
      }
    }
    function organizeCreation(hub) {
      if (hub.dataset.studio || !hub.querySelector("#skincolorchoice")) return;
      const rows = [...hub.querySelectorAll(":scope > .charcustomize-sliders-container")];
      if (!rows.length) return;
      hub.dataset.studio = "1";
      const lines = [...hub.childNodes], nav = el("nav", null, "ob-editor-nav"), foot = el("footer", null, "ob-editor-nav");
      const panels = [], frame = el("div", null, "ob-editor");
      const header = el("aside", null, "ob-sheet");
      const portrait = el("div", null, "ob-mirror"), summary = el("div", null, "ob-body-result");
      const sc = window.SugarCube, v = sc.State.variables;
      const name = el("h1", v.pcname || v.pc?.name || "Character");
      header.append(name, portrait, nav);
      const description = () => {
        const a = sc.setup.ob_lineage?.read();
        if (a) renderLook(sc, portrait, a.kind, a.parts);
        const build = v.pc.physique_descriptor?.(), height = v.pc.height_descriptor?.();
        summary.replaceChildren(el("span", "Physique"), el("strong", [height, build].filter(Boolean).join(" · ")));
      };
      const update = () => requestAnimationFrame(() => {
        if (hub.isConnected) description();
      });
      hub.addEventListener("click", update);
      hub.addEventListener("change", update);
      hub.addEventListener("keydown", (e) => {
        if (e.key === "Escape") hub.querySelector("section.ob-lineage>button")?.click();
      });
      function section(label) {
        const page = el("section", null, "ob-editor-page");
        const tab = button(label, () => {
          hub.querySelector("section.ob-lineage>button")?.click();
          for (const [i, node] of panels.entries()) {
            node.hidden = node !== page;
            nav.children[i].setAttribute("aria-pressed", String(node === page));
          }
        });
        page.hidden = true;
        panels.push(page);
        nav.append(tab);
        frame.append(page);
        return page;
      }
      const core = section("Body"), face = section("Face & hair"), anatomy = section("Anatomy");
      function tile(where, title, node) {
        if (!node) return;
        const card = el("div", null, "ob-modification");
        card.append(el("h3", title), node);
        where.append(card);
      }
      for (const [key, name2] of Object.entries({ skincolorchoice: "Skin tone", eyecolorchoice: "Eye color", hairlengthchoice: "Hair length", haircolorchoice: "Hair color", nippletypechoice: "Nipple shape", areolacolorchoice: "Areola color" })) {
        tile(key === "skincolorchoice" ? core : ["nippletypechoice", "areolacolorchoice"].includes(key) ? anatomy : face, name2, hub.querySelector("#" + key));
      }
      for (const row of rows) {
        for (const li of [...row.children]) {
          const title = li.querySelector("label")?.textContent || li.textContent;
          const target = /breast|penis|vagin|testic|butt|pubic|areola|clitor|nipple|girth|labia/i.test(title) ? anatomy : core;
          let list = target.querySelector("ul");
          if (!list) {
            list = row.cloneNode(false);
            list.removeAttribute("id");
            target.append(list);
          }
          list.append(li);
        }
        row.remove();
      }
      for (const node of lines) {
        if (node.parentNode !== hub) continue;
        if (node.matches?.("a")) foot.append(node);
        else if (node.matches?.(".ob-lineage-open")) nav.append(node);
        else if (node.matches?.("span.nokeys")) tile(core, "Details", node);
        else if (node.matches?.(".sexy")) {
          node.hidden = true;
          frame.append(node);
        } else if (node.nodeType === 3 || node.nodeName === "BR") node.remove();
        else if (node.nodeType === 1) core.append(node);
      }
      const labels = {
        plumpness: ["Very slim", "Slim", "Average", "Curvy", "Full", "Heavy", "Very heavy"],
        muscle: ["Soft", "Untrained", "Lightly toned", "Toned", "Athletic", "Muscular", "Powerful"],
        hairiness: ["Bare", "Trimmed", "Natural", "Thick", "Bushy"]
      };
      for (const input of hubInputs()) {
        const k = input.dataset.var, li = input.closest("li"), steps = li.querySelector(".ob-steps");
        if (!steps) continue;
        if (k === "height") {
          li.querySelector("label").textContent = "Height";
          const block = el("div", null, "ob-modification ob-stature");
          block.append(el("h3", "Height"), input, steps);
          li.remove();
          core.prepend(block);
          const value = steps.querySelector("output");
          const show = () => {
            value.textContent = v.pc.height_descriptor() + " · " + input.valueAsNumber / 10 + "%";
          };
          input.addEventListener("input", () => requestAnimationFrame(show));
          show();
        }
        if (!labels[k]) continue;
        const values = labels[k], grid = el("div", null, "ob-trait-bank");
        if (k === "plumpness") li.querySelector("label").textContent = "Body size";
        const colors = ["#94d8ff", "#86e2e1", "#90e29b", "#f2dc8a", "#ffb06c", "#ff8e97", "#d9a0ff"];
        const refresh = () => [...grid.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === Math.round(input.valueAsNumber / Number(input.max) * (values.length - 1)))));
        values.forEach((text, i) => {
          const b = button(text, () => {
            input.value = String(Math.round(i * Number(input.max) / (values.length - 1)));
            for (const type of ["input", "change"]) input.dispatchEvent(new Event(type, { bubbles: true }));
            refresh();
            description();
          });
          b.style.setProperty("--label", colors[i]);
          grid.append(b);
        });
        const fine = el("details");
        fine.append(el("summary", "Fine adjustment"), steps);
        li.append(grid, fine);
        input.addEventListener("input", refresh);
        refresh();
      }
      function hubInputs() {
        return frame.querySelectorAll("li input[data-var]");
      }
      core.querySelector("ul")?.after(summary);
      const extra = core.querySelector(".ob-modification:last-child");
      if (extra?.querySelector("select")) extra.classList.add("ob-extra");
      header.append(foot);
      hub.prepend(header, frame);
      nav.firstElementChild.click();
      description();
      characterShelf(hub, header, sc, description);
    }
    function identityPage(hub) {
      const names = hub.querySelector(".chargen-pcname-container"), nick = hub.querySelector("#textbox-pcnickname"), presets = hub.querySelector("#presets"), custom = hub.querySelector("#customize");
      if (!names || !nick || !presets || !custom || hub.dataset.identity) return;
      hub.dataset.identity = "1";
      const sheet = el("div", null, "ob-identity"), left = el("section"), right = el("section");
      const first = el("label", "Full name"), second = el("label", "Nickname (optional)");
      first.htmlFor = names.querySelector("input")?.id || "";
      second.htmlFor = nick.querySelector("input")?.id || "";
      left.append(first, names, second, nick);
      const incoming = document.getElementById("obf")?.contentWindow?.nextTemplate;
      if (incoming) {
        const input = names.querySelector("input");
        input.value = incoming.name;
        for (const type of ["input", "change"]) input.dispatchEvent(new Event(type, { bubbles: true }));
        left.append(el("small", "Choose your identity here. Select “Let me choose a few things first” to restore compatible appearance choices."));
      }
      right.append(presets, custom);
      for (const br of presets.querySelectorAll("label+br")) {
        if (br.nextElementSibling?.matches("label")) br.remove();
      }
      const bottom = el("footer"), finish = hub.querySelector(":scope > button"), options = hub.querySelector("#kinkcontentoptions-container");
      if (options) bottom.append(options);
      if (finish) bottom.append(finish);
      for (const n of [...hub.childNodes]) if (n.nodeType === 3 || n.nodeName === "BR") n.remove();
      sheet.append(left, right, bottom);
      hub.prepend(sheet);
    }
    const small = matchMedia("(max-width:740px)");
    function fitRail() {
      const sc = window.SugarCube;
      if (!sc?.UIBar) return;
      if (small.matches) sc.UIBar.stow(true);
      else if (document.documentElement.dataset.autoRail === "yes") sc.UIBar.unstow(true);
      document.documentElement.dataset.autoRail = small.matches ? "yes" : "no";
    }
    small.addEventListener("change", fitRail);
    document.addEventListener("click", (e) => {
      if (small.matches && !e.target.closest("#ui-bar") && !document.querySelector("#ui-bar.stowed")) window.SugarCube?.UIBar?.stow();
    });
    let sceneNumber = 0;
    function replay(sc, root) {
      if (!root || root.querySelector(".ob-art-controls")) return;
      const kind = replayKind(sc.State.variables);
      if (!kind) return;
      const controls = el("div", null, "ob-art-controls nokeys");
      const frame = el("div", null, "ob-art-frame");
      const toggle = button("Show illustrated replay", () => {
        if (frame.childElementCount) {
          frame.replaceChildren();
          toggle.textContent = "Show illustrated replay";
        } else if (replayKind(sc.State.variables) === kind) {
          frame.innerHTML = inkScene(kind, "obInk" + ++sceneNumber);
          toggle.textContent = "Hide replay";
        }
        toggle.setAttribute("aria-expanded", String(!!frame.childElementCount));
      });
      toggle.setAttribute("aria-expanded", "false");
      controls.append(toggle, frame);
      root.prepend(controls);
    }
    function enhance() {
      const sc = window.SugarCube;
      if (!sc?.State || !sc.setup) return;
      const s = sc.setup;
      districtContacts(sc);
      for (const key of Object.keys(shades)) {
        const node = document.getElementById(key + "colorchoice");
        if (node) palette(sc, key, node);
      }
      document.querySelectorAll('#passages input[type=range][data-obj="$pc"][data-var]').forEach(measures);
      const hub = document.querySelector("#passages .passage:last-child");
      if (s.ob_fight_start) {
        s.ob_fight_listeners ||= [];
        if (!s.ob_fight_listeners.includes(recordBout)) s.ob_fight_listeners.push(recordBout);
      }
      if (sc.State.passage === "ObscuraHub" && hub && !hub.querySelector(".ob-local-actions") && s.ob_inventory_show) {
        const row = el("div", null, "ob-local-actions");
        row.append(button("Campus radio", () => radio(sc)), button("Inventory", () => s.ob_inventory_show()), button("Equipment", () => s.ob_arms_open()));
        if (s.ob_fights_here()) {
          row.append(button("Fight circuit", showCircuit));
        }
        row.append(button("Main menu", () => window.obGame.show()));
        hub.prepend(row);
        atlas(sc, hub, row);
      }
      replay(sc, hub?.querySelector(".ob-intim"));
      if (hub && s.ob_lineage && ["Quickstart", "Prologue4", "ObscuraHub"].includes(sc.State.passage) && !hub.querySelector(".ob-lineage-open")) {
        const initial = sc.State.passage !== "ObscuraHub";
        const open = button(s.ob_lineage.lineages.length > 1 ? "Species · " + s.ob_lineage.read().kind : "Appearance", () => lineagePanel(sc, initial));
        open.className = "ob-lineage-open";
        (hub.querySelector(".ob-local-actions") || hub).prepend(open);
      }
      if (hub && sc.State.passage === "Start3") identityPage(hub);
      if (hub && sc.State.passage === "Quickstart") organizeCreation(hub);
      if (hub && !hub.classList.contains("chargen") && document.documentElement.dataset.autoRail === void 0) fitRail();
      for (const group of document.querySelectorAll(".ob-inv-things")) search(group, group.querySelectorAll(".ob-inv-list li"), "Find an item");
      for (const group of document.querySelectorAll(".ob-intim-acts")) search(group, group.querySelectorAll(".ob-intim-panel button"), "Find an action");
    }
    let pending = false;
    new MutationObserver(() => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(() => {
          pending = false;
          enhance();
        });
      }
    }).observe(document.body, { childList: true, subtree: true });
    enhance();
  })();
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (target.matches("dialog[open]")) {
      const r = target.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) target.close();
    }
    if (target.id === "ui-overlay" && window.SugarCube?.Dialog.isOpen()) window.SugarCube.Dialog.close();
  });
})();
