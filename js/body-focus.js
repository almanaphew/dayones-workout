// ---------- FORM TIPS ----------
const TIPS = {
  "Standard push-up":
    "Hands under shoulders, body in one straight line. Drop to your knees if needed.",
  "Wide push-up":
    "Hands wider than shoulders. Lower slowly and keep elbows from flaring straight out.",
  "Slow negative push-up":
    "Take 3–4 seconds to lower down. Use your knees to get back up if needed.",
  "Diamond push-up":
    "Touch thumbs and index fingers under your chest. Keep elbows close to your body.",
  "Push-up hold":
    "Hold the bottom of a push-up, chest just above the floor. Keep your body straight.",
  "Pike push-up":
    "Hips high in an upside-down V. Lower the top of your head toward the floor.",
  "Elevated pike push-up":
    "Feet on a step or sofa, hips high. Lower your head slowly between your hands.",
  "Wall walk":
    "Optional and advanced. Walk feet up the wall only as far as you can control.",
  "Plank shoulder taps":
    "High plank, feet wide. Tap the opposite shoulder without rocking your hips.",
  "Prone T raises":
    "Lie face down, arms out to the sides. Lift and squeeze your shoulder blades.",
  "Reverse snow angels":
    "Lie face down. Sweep arms from your sides to overhead, chest slightly lifted.",
  "Prone Y raises":
    "Lie face down, arms in a Y. Lift thumbs up and hold for a second.",
  "Prone W raises":
    "Lie face down, elbows bent into a W. Pull elbows back and squeeze.",
  "Superman pull":
    "Arms overhead, then pull elbows down to your ribs as if doing a pull-up.",
  "Reverse plank":
    "Sit, hands behind you, lift hips until your body is straight. Look up.",
  "Close-grip push-up":
    "Hands just inside shoulder width, elbows brushing your sides.",
  "Self-resisted biceps curl":
    "Curl one arm while pushing down on it with the other hand. Go slowly.",
  "Wall triceps extension":
    "Forearms on the wall, lean in, then press away by straightening your elbows.",
  "Plank up-down":
    "Move from forearm plank to high plank one arm at a time. Keep hips level.",
  "Decline push-up":
    "Feet on a stable raised surface, hands on the floor. Keep your core tight.",
  "Scapular push-up":
    "Arms straight. Let shoulder blades sink together, then push them apart.",
  "Prone cobra hold":
    "Lie face down, lift chest, rotate thumbs out and squeeze your shoulder blades.",
  Crunches:
    "Lift shoulders off the floor using your abs. Don’t pull on your neck.",
  "Reverse crunch":
    "Curl your knees toward your chest so your hips lift slightly. Lower slowly.",
  "Lying leg raises":
    "Keep your lower back on the floor. Bend your knees if it starts to arch.",
  "Bicycle crunch":
    "Bring elbow toward the opposite knee. Slow and controlled beats fast.",
  "Reverse bicycle crunch":
    "Pedal your legs backward slowly while keeping your lower back down.",
  "Hollow body hold":
    "Lower back pressed down, arms and legs reaching long. Bend knees to make it easier.",
  "Mountain climbers":
    "High plank, drive knees toward your chest one at a time. Keep hips low.",
  "Side plank":
    "Elbow under shoulder, body in a straight line. Drop the bottom knee if needed.",
  Plank:
    "Forearms under shoulders, squeeze glutes and abs. Stop if your lower back sags.",
  "Dead bug":
    "Lower opposite arm and leg slowly, keeping your lower back on the floor.",
  "Bird dog":
    "On all fours, reach opposite arm and leg long. Pause and don’t twist.",
  "Bodyweight squat": "Hips back, knees in line with toes, chest up.",
  "Bulgarian split squat":
    "Back foot on a stable surface. Lower straight down on the front leg.",
  "Reverse lunge":
    "Step back and lower your back knee toward the floor. Front heel stays down.",
  "Wall sit": "Back flat on the wall, knees about 90°. Breathe steadily.",
  "Squat pulses":
    "Stay low in the squat and move up and down a few centimetres.",
  "Standing calf raises":
    "Rise onto the balls of your feet, pause, lower slowly. Hold a wall for balance.",
  "Single-leg calf raises": "One foot at a time, full range, slow lowering.",
  "Bent-knee calf raises": "Keep knees slightly bent through the whole move.",
  "Calf raise hold": "Stay high on your toes without letting your heels drop.",
  "Calf raise pulses": "Stay near the top and make small, quick lifts.",
  "Glute bridge":
    "Push through your heels, squeeze glutes at the top, don’t arch your back.",
  "Single-leg glute bridge":
    "One foot down, other leg up. Keep your hips level.",
  "Hamstring walkout":
    "From a bridge, walk heels out a few steps and back while hips stay up.",
  "Single-leg Romanian deadlift":
    "Hinge at the hips, back flat, free leg reaching back. Hold a wall if needed.",
  "Donkey kicks":
    "On all fours, push one heel toward the ceiling without arching your back.",
};

// ---------- PROGRAMS: [name, detail, sets, holdSeconds?] ----------
const CATS = ["Upper Body", "Core & Abs", "Lower Body"];

const FALLBACK_IMG = "img/upper-body/hard-toned-chest.jfif";
const P = [
  {
    id: "chest",
    cat: 0,
    name: "Hard / toned chest",
    img: "img/upper-body/hard-toned-chest.jfif",
    ex: [
      ["Standard push-up", "3 × 10–15", 3],
      ["Wide push-up", "3 × 8–12", 3],
      ["Slow negative push-up", "2 × 8–10", 2],
      ["Diamond push-up", "2 × 6–10", 2],
      ["Push-up hold", "2 × 15–20 sec", 2, 15],
    ],
  },
  {
    id: "shoulders",
    cat: 0,
    name: "Broad shoulders",
    img: "img/upper-body/broad-shoulders.jfif",
    ex: [
      ["Pike push-up", "3 × 8–12", 3],
      ["Elevated pike push-up", "2 × 6–10", 2],
      ["Wall walk", "2 × 3–5 (optional)", 2],
      ["Plank shoulder taps", "2 × 12 each side", 2],
      ["Prone T raises", "2 × 12–15", 2],
    ],
  },
  {
    id: "back",
    cat: 0,
    name: "Wide back / lats",
    img: "img/upper-body/wide-back-lats.jfif",
    note: "These moves mostly train the upper back. Growing your lats properly needs pulling with added resistance.",
    ex: [
      ["Reverse snow angels", "3 × 12–15", 3],
      ["Prone Y raises", "2 × 12", 2],
      ["Prone W raises", "2 × 12", 2],
      ["Superman pull", "2 × 10–12", 2],
      ["Reverse plank", "2 × 20–30 sec", 2, 20],
    ],
  },
  {
    id: "arms",
    cat: 0,
    name: "Defined arms",
    img: "img/upper-body/defined-arms.jfif",
    ex: [
      ["Diamond push-up", "3 × 8–12", 3],
      ["Close-grip push-up", "2 × 8–12", 2],
      ["Self-resisted biceps curl", "3 × 12 each arm", 3],
      ["Wall triceps extension", "2 × 12–15", 2],
      ["Plank up-down", "2 × 10", 2],
    ],
  },
  {
    id: "upperchest",
    cat: 0,
    name: "Upper chest",
    img: "img/upper-body/upper-chest.jfif",
    ex: [
      ["Decline push-up", "3 × 8–12", 3],
      ["Standard push-up", "3 × 10–12", 3],
      ["Pike push-up", "2 × 8", 2],
      ["Slow negative push-up", "2 × 8", 2],
      ["Push-up hold", "2 × 15 sec", 2, 15],
    ],
  },
  {
    id: "traps",
    cat: 0,
    name: "Defined traps",
    img: "img/upper-body/defined-traps.jfif",
    ex: [
      ["Prone Y raises", "3 × 12", 3],
      ["Prone T raises", "2 × 12", 2],
      ["Prone W raises", "2 × 12", 2],
      ["Scapular push-up", "2 × 12", 2],
      ["Prone cobra hold", "2 × 30 sec", 2, 30],
    ],
  },
  {
    id: "sixpack",
    cat: 1,
    name: "Six-pack abs",
    img: "img/core-abs/six-pack-abs.jfif",
    ex: [
      ["Crunches", "3 × 15", 3],
      ["Reverse crunch", "3 × 12", 3],
      ["Lying leg raises", "2 × 10", 2],
      ["Bicycle crunch", "2 × 15 each side", 2],
      ["Hollow body hold", "2 × 20 sec", 2, 20],
    ],
  },
  {
    id: "vcut",
    cat: 1,
    name: "V-cut / Adonis belt",
    img: "img/core-abs/v-cut-adonis-belt.jfif",
    ex: [
      ["Reverse crunch", "3 × 12", 3],
      ["Lying leg raises", "3 × 10", 3],
      ["Mountain climbers", "2 × 20", 2],
      ["Reverse bicycle crunch", "2 × 12 each side", 2],
      ["Side plank", "2 × 25 sec each side", 2, 25],
    ],
  },
  {
    id: "core",
    cat: 1,
    name: "Strong core",
    img: "img/core-abs/strong-core.jfif",
    ex: [
      ["Plank", "3 × 30–45 sec", 3, 30],
      ["Dead bug", "3 × 10 each side", 3],
      ["Bird dog", "2 × 12 each side", 2],
      ["Hollow body hold", "2 × 20 sec", 2, 20],
      ["Side plank", "2 × 30 sec each side", 2, 30],
    ],
  },
  {
    id: "waist",
    cat: 1,
    name: "Lean waist",
    img: "img/core-abs/lean-waist.jfif",
    note: "This strengthens your core. It doesn’t burn fat from your waist specifically.",
    ex: [
      ["Dead bug", "3 × 12 each side", 3],
      ["Plank", "3 × 30 sec", 3, 30],
      ["Reverse crunch", "2 × 12", 2],
      ["Side plank", "2 × 30 sec each side", 2, 30],
      ["Mountain climbers", "2 × 30 sec", 2, 30],
    ],
  },
  {
    id: "quads",
    cat: 2,
    name: "Defined quads",
    img: "img/lower-body/defined-quads.jfif",
    note: "Bulgarian split squats need a stable surface for your back foot.",
    ex: [
      ["Bodyweight squat", "3 × 15", 3],
      ["Bulgarian split squat", "3 × 10 each leg", 3],
      ["Reverse lunge", "2 × 12 each leg", 2],
      ["Wall sit", "2 × 30–45 sec", 2, 30],
      ["Squat pulses", "2 × 15", 2],
    ],
  },
  {
    id: "calves",
    cat: 2,
    name: "Defined calves",
    img: "img/lower-body/defined-calves.jfif",
    ex: [
      ["Standing calf raises", "3 × 20", 3],
      ["Single-leg calf raises", "2 × 12 each leg", 2],
      ["Bent-knee calf raises", "3 × 15", 3],
      ["Calf raise hold", "2 × 30 sec", 2, 30],
      ["Calf raise pulses", "2 × 20", 2],
    ],
  },
  {
    id: "glutes",
    cat: 2,
    name: "Strong glutes & hamstrings",
    img: "img/lower-body/strong-glutes-harmstring.jfif",
    ex: [
      ["Glute bridge", "3 × 15", 3],
      ["Single-leg glute bridge", "2 × 10 each leg", 2],
      ["Hamstring walkout", "3 × 8", 3],
      ["Single-leg Romanian deadlift", "2 × 10 each leg", 2],
      ["Donkey kicks", "2 × 15 each leg", 2],
    ],
  },
  {
    id: "legs",
    cat: 2,
    name: "Balanced legs",
    img: "img/lower-body/balanced-legs.jfif",
    ex: [
      ["Bodyweight squat", "3 × 15", 3],
      ["Reverse lunge", "2 × 12 each leg", 2],
      ["Glute bridge", "3 × 15", 3],
      ["Standing calf raises", "3 × 20", 3],
      ["Single-leg Romanian deadlift", "2 × 10 each leg", 2],
    ],
  },
];

// ---------- STATE ----------
let cat = -1,
  active = P[0].id,
  openTips = new Set();
const prog = (id) => P.find((p) => p.id === id);

// ---------- TARGET MUSCLES & EXERCISE ICONS ----------
const TARGETS = {
  "Standard push-up":
    "Mainly targets the chest, with support from the triceps and front shoulders.",
  "Wide push-up":
    "Emphasizes the chest, especially the middle and outer portions, with help from the front shoulders.",
  "Slow negative push-up":
    "Works the chest, triceps, and front shoulders through a slow, controlled lowering phase.",
  "Diamond push-up":
    "Places greater emphasis on the triceps while also engaging the chest and front shoulders.",
  "Push-up hold":
    "Engages the chest, triceps, front shoulders, and core stabilizers.",
  "Pike push-up":
    "Primarily targets the shoulders, especially the front delts, with help from the triceps and core.",
  "Elevated pike push-up":
    "Challenges the shoulders, particularly the front delts, while the triceps assist the pressing movement.",
  "Wall walk":
    "Works the shoulders and shoulder-blade stabilizers, while the core keeps the body steady.",
  "Plank shoulder taps":
    "Targets the core and obliques to resist rotation, while the shoulders support the body.",
  "Prone T raises":
    "Strengthens the upper back, rear delts, and muscles between the shoulder blades.",
  "Reverse snow angels":
    "Targets the upper back, rear delts, and shoulder stabilizing muscles.",
  "Prone Y raises":
    "Works the middle and lower trapezius and the muscles that stabilize the shoulder blades.",
  "Prone W raises":
    "Strengthens the upper back, rear delts, and rotator cuff muscles.",
  "Superman pull":
    "Targets the upper back and muscles around the shoulder blades; lat activation is limited without pulling resistance.",
  "Reverse plank":
    "Engages the upper back, rear shoulders, glutes, and hamstrings.",
  "Close-grip push-up":
    "Emphasizes the triceps, with the chest and front shoulders assisting.",
  "Self-resisted biceps curl":
    "Targets the biceps as the opposite hand provides resistance during the curl.",
  "Wall triceps extension":
    "Primarily works the triceps at the back of the upper arm.",
  "Plank up-down":
    "Works the triceps, shoulders, chest, and core as it stabilizes the hips.",
  "Decline push-up":
    "Emphasizes the upper chest and front shoulders, with assistance from the triceps.",
  "Scapular push-up":
    "Targets the serratus anterior and the muscles that control the shoulder blades.",
  "Prone cobra hold":
    "Strengthens the upper back, trapezius, rear delts, and spinal erectors.",
  Crunches:
    "Primarily targets the rectus abdominis, the muscles at the front of the abdomen.",
  "Reverse crunch":
    "Works the abdominal muscles, especially as the pelvis curls toward the chest.",
  "Lying leg raises":
    "Challenges the hip flexors and abdominal muscles that keep the lower back stable.",
  "Bicycle crunch":
    "Targets the rectus abdominis and obliques along the sides of the waist.",
  "Reverse bicycle crunch":
    "Works the front abdominal muscles and hip flexors.",
  "Hollow body hold":
    "Engages the entire core, especially the rectus abdominis and deep stabilizing muscles.",
  "Mountain climbers":
    "Targets the core and hip flexors, while the shoulders help support the body.",
  "Side plank":
    "Works the obliques, gluteus medius, and the shoulder supporting your body.",
  Plank:
    "Engages the entire core, including the rectus abdominis, obliques, and spinal stabilizers.",
  "Dead bug":
    "Targets the deep core and rectus abdominis to keep the lower back stable.",
  "Bird dog":
    "Works the core, glutes, and lower-back muscles to improve stability.",
  "Bodyweight squat":
    "Primarily targets the quadriceps and glutes, with support from the inner-thigh adductors.",
  "Bulgarian split squat":
    "Works the quadriceps and glutes, while the hamstrings assist with stability.",
  "Reverse lunge":
    "Targets the quadriceps and glutes, with the hamstrings providing support.",
  "Wall sit":
    "Primarily challenges the quadriceps, while the glutes help maintain the position.",
  "Squat pulses":
    "Targets the quadriceps and glutes through short, controlled squat movements.",
  "Standing calf raises":
    "Primarily works the gastrocnemius, the more visible calf muscle.",
  "Single-leg calf raises":
    "Targets the gastrocnemius and soleus one leg at a time.",
  "Bent-knee calf raises":
    "Emphasizes the soleus, the deeper muscle of the calf.",
  "Calf raise hold":
    "Isometrically engages both major calf muscles: the gastrocnemius and soleus.",
  "Calf raise pulses":
    "Works the calf muscles through short, repeated lifts near the top of the movement.",
  "Glute bridge":
    "Primarily targets the gluteus maximus, with help from the hamstrings.",
  "Single-leg glute bridge":
    "Works the glutes and hamstrings, while the core keeps the pelvis level.",
  "Hamstring walkout":
    "Primarily challenges the hamstrings, with assistance from the glutes.",
  "Single-leg Romanian deadlift":
    "Targets the hamstrings and glutes, while the core helps maintain balance.",
  "Donkey kicks":
    "Primarily works the gluteus maximus, while the core stabilizes the hips and lower back.",
};

function exerciseIcon(name) {
  const n = name.toLowerCase();
  let glyph = "✦",
    label = "Core";
  if (/push-up|triceps|biceps|plank up-down/.test(n)) {
    glyph = "↗";
    label = "Upper";
  }
  if (/snow angels|prone|superman|reverse plank|scapular/.test(n)) {
    glyph = "⌁";
    label = "Back";
  }
  if (
    /crunch|leg raise|bicycle|hollow|mountain climber|dead bug|bird dog|plank/.test(
      n,
    )
  ) {
    glyph = "◉";
    label = "Core";
  }
  if (/squat|lunge|calf|glute|hamstring|romanian|donkey/.test(n)) {
    glyph = "↟";
    label = "Lower";
  }
  return `<span role="img" aria-label="${label} exercise icon" class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#d4af37]/25 bg-[#d4af37]/10 text-3xl font-semibold text-[#d4af37]">${glyph}</span>`;
}

// ---------- RENDER ----------
function renderCats() {
  const opts = [[-1, "All"], ...CATS.map((c, i) => [i, c])];
  document.getElementById("cats").innerHTML = opts
    .map(
      ([i, c]) =>
        `<button data-cat="${i}" aria-pressed="${cat === i}" class="shrink-0 rounded-full border px-4 py-1.5 text-sm transition-colors ${cat === i ? "border-[#d4af37] bg-[#d4af37] font-semibold text-black" : "border-white/30 text-gray-200 hover:border-[#d4af37]"}">${c}</button>`,
    )
    .join("");
}
function renderGoals() {
  document.getElementById("goals").innerHTML = P.filter(
    (p) => cat < 0 || p.cat === cat,
  )
    .map((p) => {
      const on = p.id === active;
      return `<button data-go="${p.id}" aria-pressed="${on}" class="group overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 ${on ? "border-[#d4af37] bg-[#d4af37]/10 ring-1 ring-[#d4af37]/50" : "border-white/15 bg-white/5 hover:border-white/40"}">
            <div class="relative h-36 overflow-hidden sm:h-40">
              <img
              src="${p.img || FALLBACK_IMG}"
              alt="${p.name} — ${CATS[p.cat]}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <span class="absolute bottom-3 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-light tracking-wide text-white backdrop-blur">${CATS[p.cat]}</span>
              ${on ? `<span class="absolute right-3 top-3 rounded-full bg-[#d4af37] px-3 py-1 text-xs font-semibold text-black">Selected</span>` : ""}
            </div>
            <div class="p-4">
              <span class="block min-h-12 text-lg leading-tight ${on ? "text-[#d4af37]" : "text-white"}">${p.name}</span>
              <span class="mt-3 block text-sm text-gray-300">View exercises <span class="text-[#d4af37]">→</span></span>
            </div>
          </button>`;
    })
    .join("");
}
function renderPanel() {
  const p = prog(active);
  const items = p.ex
    .map(([name, detail], i) => {
      const key = p.id + i,
        tipOpen = openTips.has(key);
      return `<li class="rounded-2xl border border-white/10 bg-black/15 p-4 sm:p-5">
            <div class="flex items-start gap-4">
              ${exerciseIcon(name)}
              <div class="min-w-0 flex-1">
                <div class="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div>
                    <p class="text-lg font-semibold leading-tight text-white">${name}</p>
                    <p class="mt-1 text-sm font-light leading-relaxed text-gray-300">${TARGETS[name] || "Melatih otot utama sesuai pola gerakan."}</p>
                  </div>
                  <p class="shrink-0 text-base font-semibold text-[#d4af37] sm:text-right">${detail}</p>
                </div>
                <button data-tip="${key}" aria-expanded="${tipOpen}" class="mt-3 text-sm font-light text-gray-400 underline underline-offset-4 transition-colors hover:text-white">${tipOpen ? "Hide form tip" : "How to do it"}</button>
                ${tipOpen ? `<p class="mt-3 rounded-lg bg-black/30 p-3 text-sm font-light leading-relaxed text-gray-300">${TIPS[name] || ""}</p>` : ""}
              </div>
            </div>
          </li>`;
    })
    .join("");

  document.getElementById("panel").innerHTML = `
          <div>
            <p class="text-sm font-light uppercase tracking-widest text-gray-400">${CATS[p.cat]} · Bodyweight workout</p>
            <h3 class="mt-1 text-3xl font-bold tracking-wide">${p.name}</h3>
            <p class="mt-2 max-w-2xl font-light leading-relaxed text-gray-300">Exercise guide for this body focus. Follow the recommended sets and repetitions for each movement.</p>
          </div>
          ${p.note ? `<p class="mt-5 rounded-lg bg-[#d4af37]/10 p-3 text-sm font-light text-gray-200">${p.note}</p>` : ""}
          <div class="mt-5 flex items-center justify-between border-b border-white/10 pb-3">
            <h4 class="text-lg font-semibold tracking-wide">Exercise list</h4>
            <span class="text-xs font-light text-gray-400">${p.ex.length} movements</span>
          </div>
          <ul class="mt-4 grid gap-3 sm:grid-cols-2">${items}</ul>
          <p class="mt-5 rounded-xl border border-white/10 bg-black/20 p-4 text-sm font-light leading-relaxed text-gray-300"><span class="font-semibold text-[#d4af37]">Training tip:</span> Warm up for 5–7 minutes before starting, rest 60–120 seconds between sets, and cool down for 3–5 minutes afterward.</p>`;
}
function renderAll() {
  renderCats();
  renderGoals();
  renderPanel();
}

// ---------- EVENTS ----------
document.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  const d = t.dataset;
  if (d.cat !== undefined) {
    cat = Number(d.cat);
    renderAll();
  } else if (d.go) {
    active = d.go;
    renderAll();
    document
      .getElementById("panel")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (d.tip) {
    openTips.has(d.tip) ? openTips.delete(d.tip) : openTips.add(d.tip);
    renderPanel();
  }
});

renderAll();
