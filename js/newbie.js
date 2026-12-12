// ---------- DATA ----------
const pushDay = [
  {
    name: "Warm-up",
    detail: "5 min",
    sets: 1,
    rest: 0,
    note: "Arm circles, hip circles, light bodyweight squats.",
    tip: "Move gently until you feel warm. Don't stretch cold muscles hard.",
  },
  {
    name: "Push-up",
    detail: "3 × 8",
    sets: 3,
    rest: 60,
    tip: "Hands under shoulders, body in one straight line. Lower your chest to just above the floor. Drop to your knees if 8 is too hard.",
  },
  {
    name: "Bodyweight squat",
    detail: "3 × 12",
    sets: 3,
    rest: 60,
    tip: "Feet shoulder-width apart. Push your hips back, keep knees in line with toes and chest up.",
  },
  {
    name: "Pike push-up",
    detail: "2 × 8",
    sets: 2,
    rest: 60,
    tip: "Hips high in an upside-down V. Bend your elbows to lower the top of your head toward the floor between your hands.",
  },
  {
    name: "Reverse snow angels",
    detail: "2 × 10",
    sets: 2,
    rest: 45,
    tip: "Lie face down with arms by your sides. Sweep them overhead and back, lifting your chest slightly. Go slowly.",
  },
  {
    name: "Plank",
    detail: "2 × 40 sec",
    sets: 2,
    rest: 45,
    hold: 40,
    tip: "Forearms under shoulders. Squeeze glutes and abs, keep hips level. Stop the set if your lower back sags.",
  },
  {
    name: "Cool-down",
    detail: "5 min",
    sets: 1,
    rest: 0,
    note: "Stretch chest, shoulders, hips and hamstrings.",
    tip: "Hold each stretch for 20 to 30 seconds and breathe slowly. Nothing should hurt.",
  },
];

const days = [
  { id: "day1", label: "Day 1", focus: "Push + Squat", exercises: pushDay },
  {
    id: "day2",
    label: "Day 2",
    focus: "Lunge + Pull",
    exercises: [
      pushDay[0],
      {
        name: "Reverse lunge",
        detail: "2 × 10",
        sets: 2,
        rest: 60,
        tip: "Step back and lower your back knee toward the floor. Keep the front heel down and alternate legs.",
      },
      {
        name: "Incline push-up",
        detail: "3 × 12",
        sets: 3,
        rest: 60,
        tip: "Hands on a sturdy table, counter or sofa. Keep your body straight and lower your chest to the edge.",
      },
      {
        name: "Glute bridge",
        detail: "3 × 12",
        sets: 3,
        rest: 60,
        tip: "Feet flat, knees bent. Push through your heels and squeeze your glutes at the top without arching your lower back.",
      },
      {
        name: "Prone Y-T-W raises",
        detail: "2 × 6 each position",
        sets: 2,
        rest: 45,
        tip: "Lie face down. Lift your arms into a Y, then a T, then a W. Do 6 of each and squeeze your shoulder blades.",
      },
      {
        name: "Dead bug",
        detail: "2 × 10",
        sets: 2,
        rest: 45,
        tip: "On your back, arms up, knees at 90°. Lower the opposite arm and leg slowly, keeping your lower back on the floor.",
      },
      pushDay[6],
    ],
  },
  { id: "day3", label: "Day 3", focus: "Push + Squat", exercises: pushDay },
];

const week = [
  { name: "Mon", session: "day1" },
  { name: "Tue", session: null },
  { name: "Wed", session: "day2" },
  { name: "Thu", session: null },
  { name: "Fri", session: "day3" },
  { name: "Sat", session: null },
  { name: "Sun", session: null },
];

// ---------- STATE ----------
const KEY = "newbie-challenge-v2";
let done = {}; // { day1: { 0: 1, 1: 3 } } = jumlah set selesai per gerakan
let active = days[0].id;
let openTips = new Set();
let timer = null,
  tick = null;

try {
  done = JSON.parse(localStorage.getItem(KEY)) || {};
} catch (e) {
  done = {};
}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(done));
  } catch (e) {}
};

const dayOf = (id) => days.find((d) => d.id === id);
const count = (id, i) => (done[id] && done[id][i]) || 0;
const totalSets = (d) => d.exercises.reduce((n, ex) => n + ex.sets, 0);
const doneSets = (d) =>
  d.exercises.reduce((n, ex, i) => n + Math.min(count(d.id, i), ex.sets), 0);
const pct = (d) => Math.round((doneSets(d) / totalSets(d)) * 100);
const exDone = (d) =>
  d.exercises.filter((ex, i) => count(d.id, i) >= ex.sets).length;

function setCount(id, i, n) {
  done[id] = done[id] || {};
  done[id][i] = n;
  save();
}

// ---------- TIMER ----------
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
let audioCtx;
function beep() {
  try {
    audioCtx =
      audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(),
      g = audioCtx.createGain();
    o.connect(g);
    g.connect(audioCtx.destination);
    o.frequency.value = 880;
    g.gain.value = 0.15;
    o.start();
    o.stop(audioCtx.currentTime + 0.35);
  } catch (e) {}
  if (navigator.vibrate) navigator.vibrate(200);
}

function startTimer(t) {
  clearInterval(tick);
  timer = { ...t, end: Date.now() + t.secs * 1000 };
  renderTimer(t.secs);
  tick = setInterval(() => {
    const left = Math.ceil((timer.end - Date.now()) / 1000);
    left <= 0 ? finishTimer() : renderTimer(left);
  }, 250);
}
function stopTimer() {
  clearInterval(tick);
  timer = null;
  renderTimer();
}
function finishTimer() {
  const t = timer;
  stopTimer();
  beep();
  if (t.type === "hold") completeSet(t.day, t.i);
}

function renderTimer(left) {
  const el = document.getElementById("timer");
  if (!timer) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  const hold = timer.type === "hold";
  const w = Math.max(0, Math.min(100, (left / timer.secs) * 100));
  el.classList.remove("hidden");
  el.innerHTML = `
    <div class="h-1 bg-white/10"><div class="h-full bg-[#d4af37]" style="width:${w}%"></div></div>
    <div class="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3">
      <div>
        <p class="text-xs font-light uppercase tracking-widest text-gray-400">${hold ? "Hold: " + timer.label : "Rest"}</p>
        <p class="text-3xl font-bold tabular-nums text-[#d4af37]">${fmt(left)}</p>
      </div>
      <div class="flex gap-2">
        ${hold ? "" : `<button data-timer="add" class="rounded-lg border border-white/30 px-4 py-2 hover:border-[#d4af37] hover:text-[#d4af37]">+15s</button>`}
        <button data-timer="stop" class="rounded-lg bg-[#d4af37] px-4 py-2 font-semibold text-black hover:bg-[#e6c35c]">${hold ? "Cancel" : "Skip"}</button>
      </div>
    </div>`;
}

// ---------- ACTIONS ----------
function completeSet(id, i) {
  const ex = dayOf(id).exercises[i];
  const n = count(id, i);
  if (n < ex.sets) setCount(id, i, n + 1);
  if (ex.rest && pct(dayOf(id)) < 100)
    startTimer({ type: "rest", secs: ex.rest });
  renderAll();
}

// ---------- RENDER ----------
function renderWeek() {
  document.getElementById("week").innerHTML = week
    .map((w) => {
      if (!w.session) {
        return `<li class="rounded-xl border border-white/5 bg-white/[0.03] px-1 py-3 text-center">
        <div class="text-sm text-gray-500">${w.name}</div><div class="mt-1 text-xs font-light text-gray-500">Rest</div></li>`;
      }
      const d = dayOf(w.session),
        full = pct(d) === 100,
        on = w.session === active;
      return `<li><button data-go="${w.session}" class="w-full rounded-xl border px-1 py-3 text-center transition-colors ${on ? "border-[#d4af37] bg-[#d4af37]/10" : "border-white/20 bg-white/5 hover:border-[#d4af37]"}">
      <div class="text-sm ${on ? "text-[#d4af37]" : "text-white"}">${w.name}</div>
      <div class="mt-1 text-xs font-light ${full ? "text-[#d4af37]" : "text-gray-300"}">${full ? "Done" : d.label}</div></button></li>`;
    })
    .join("");
}

function renderTabs() {
  document.getElementById("tabs").innerHTML = days
    .map((d) => {
      const on = d.id === active;
      return `<button role="tab" aria-selected="${on}" data-go="${d.id}" class="min-w-32 flex-1 rounded-xl border p-3 text-left transition-colors ${on ? "border-[#d4af37] bg-[#d4af37]/10" : "border-white/15 bg-white/5 hover:border-white/40"}">
      <div class="flex items-baseline justify-between">
        <span class="text-lg ${on ? "text-[#d4af37]" : "text-white"}">${d.label}</span>
        <span class="text-xs font-light text-gray-400">${exDone(d)}/${d.exercises.length}</span>
      </div>
      <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div class="h-full rounded-full bg-[#d4af37] transition-[width] duration-300" style="width:${pct(d)}%"></div></div>
    </button>`;
    })
    .join("");
}

function renderPanel() {
  const d = dayOf(active),
    p = pct(d);
  const nextDay = days[days.findIndex((x) => x.id === active) + 1];

  const items = d.exercises
    .map((ex, i) => {
      const n = count(d.id, i),
        full = n >= ex.sets,
        key = d.id + i,
        tipOpen = openTips.has(key);
      const chips = Array.from({ length: ex.sets }, (_, s) => {
        const on = s < n;
        return `<button data-set="${i}:${s}" aria-pressed="${on}" class="rounded-full border px-4 py-1.5 text-sm transition-colors ${on ? "border-[#d4af37] bg-[#d4af37] font-semibold text-black" : "border-white/30 text-gray-200 hover:border-[#d4af37]"}">${ex.sets > 1 ? "Set " + (s + 1) : "Done"}</button>`;
      }).join("");
      return `<li class="py-4">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-lg font-medium ${full ? "text-gray-500 line-through" : "text-white"}">${ex.name}</p>
          ${ex.note ? `<p class="text-sm font-light text-gray-400">${ex.note}</p>` : ""}
        </div>
        <p class="shrink-0 text-lg ${full ? "text-gray-500" : "text-[#d4af37]"}">${ex.detail}</p>
      </div>
      <div class="mt-3 flex flex-wrap items-center gap-2">
        ${chips}
        ${ex.hold && !full ? `<button data-hold="${i}" class="rounded-full border border-[#d4af37] px-4 py-1.5 text-sm text-[#d4af37] hover:bg-[#d4af37]/10">Start ${ex.hold}s timer</button>` : ""}
        <button data-tip="${key}" aria-expanded="${tipOpen}" class="ml-auto text-sm font-light text-gray-400 underline underline-offset-4 hover:text-white">${tipOpen ? "Hide tip" : "Form tip"}</button>
      </div>
      ${tipOpen ? `<p class="mt-3 rounded-lg bg-black/30 p-3 text-sm font-light leading-relaxed text-gray-300">${ex.tip}</p>` : ""}
    </li>`;
    })
    .join("");

  document.getElementById("panel").innerHTML = `
    <div class="flex flex-wrap items-end justify-between gap-2">
      <div><h3 class="text-3xl font-bold tracking-wide">${d.label}</h3>
      <p class="font-light text-gray-400">${d.focus} · ${doneSets(d)} of ${totalSets(d)} sets</p></div>
      <p class="text-2xl text-[#d4af37]">${p}%</p>
    </div>
    <div class="mt-4 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${d.label} progress">
      <div class="h-full rounded-full bg-[#d4af37] transition-[width] duration-300" style="width:${p}%"></div>
    </div>
    <ul class="mt-4 divide-y divide-white/10">${items}</ul>
    ${
      p === 100
        ? `<div class="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#d4af37]/10 px-4 py-3 text-[#d4af37]">
      <span>Session complete. Nice work, now rest up.</span>
      ${nextDay ? `<button data-go="${nextDay.id}" class="rounded-lg bg-[#d4af37] px-4 py-2 font-semibold text-black hover:bg-[#e6c35c]">Next: ${nextDay.label}</button>` : ""}</div>`
        : ""
    }
    <button data-reset class="mt-5 text-sm font-light text-gray-400 underline underline-offset-4 hover:text-white">Reset this session</button>`;
}

function renderAll() {
  renderWeek();
  renderTabs();
  renderPanel();
}

// ---------- EVENTS ----------
document.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  const d = t.dataset;

  if (d.go) {
    active = d.go;
    renderAll();
    window.scrollTo({
      top: document.getElementById("tabs").offsetTop - 80,
      behavior: "smooth",
    });
  } else if (d.set !== undefined) {
    const [i, s] = d.set.split(":").map(Number);
    const cur = count(active, i);
    if (cur === s + 1) {
      setCount(active, i, s);
      renderAll();
    } // batalkan set terakhir
    else {
      setCount(active, i, s + 1);
      completeSetAfter(i, cur, s + 1);
    }
  } else if (d.hold !== undefined) {
    const i = Number(d.hold),
      ex = dayOf(active).exercises[i];
    startTimer({ type: "hold", secs: ex.hold, label: ex.name, day: active, i });
  } else if (d.tip) {
    openTips.has(d.tip) ? openTips.delete(d.tip) : openTips.add(d.tip);
    renderPanel();
  } else if (d.timer === "add") {
    timer.end += 15000;
    timer.secs += 15;
  } else if (d.timer === "stop") stopTimer();
  else if (d.reset !== undefined) {
    done[active] = {};
    save();
    stopTimer();
    renderAll();
  }
});

// dipanggil setelah menandai set lewat chip: mulai timer istirahat
function completeSetAfter(i, before, after) {
  const d = dayOf(active),
    ex = d.exercises[i];
  if (after > before && ex.rest && pct(d) < 100)
    startTimer({ type: "rest", secs: ex.rest });
  renderAll();
}

// ---------- POPUP INTRO ----------
const INTRO_KEY = "newbie-intro-confirmed";
const intro = document.getElementById("intro");
const openIntro = () => {
  intro.showModal();
  document.getElementById("intro-start").focus();
};
const closeIntro = () => intro.close();

document.getElementById("intro-open").addEventListener("click", openIntro);
document.getElementById("intro-x").addEventListener("click", closeIntro);
document.getElementById("intro-start").addEventListener("click", () => {
  try {
    localStorage.setItem(INTRO_KEY, "1");
  } catch (e) {}
  closeIntro();
  document
    .getElementById("sessions-title")
    .scrollIntoView({ behavior: "smooth" });
});
// klik di luar kotak popup = tutup
intro.addEventListener("click", (e) => {
  if (e.target === intro) closeIntro();
});

// Tampilkan otomatis sampai user menekan "Start training"
let confirmed = false;
try {
  confirmed = localStorage.getItem(INTRO_KEY) === "1";
} catch (e) {}
if (!confirmed) openIntro();

renderAll();
