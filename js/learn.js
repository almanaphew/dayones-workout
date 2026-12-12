// ---------- MYTHS ----------
const MYTHS = [
  ["Doing ab exercises will burn belly fat.", "You can’t choose where your body loses fat. Ab exercises strengthen your core muscles, while fat loss happens across your whole body through your overall eating habits and a calorie deficit."],
  ["You have to train every single day to see results.", "Muscles grow while you recover, not during the workout. For beginners, 3–4 structured sessions a week is plenty."],
  ["You can’t build muscle or strength without a gym or weights.", "Muscles respond to mechanical tension, and bodyweight can supply it. Push-ups, squats, lunges, pike push-ups and slow negatives work well when you progress them over time."],
  ["Bodyweight exercises alone will give you huge lats.", "Floor moves like reverse snow angels, prone Y-T-W raises and superman pulls are great for your upper back and posture. Building wide lats takes pulling movements with added weight or resistance."],
  ["Extreme soreness means you had a good workout.", "Soreness (DOMS) mostly means your body met something new. Judge progress by your form, your reps and how consistently you show up."],
  ["Sweating more means burning more fat.", "Sweat is your body’s cooling system. Weight lost right after a session is water, and it comes back when you drink."],
  ["If you can’t do a full push-up or squat yet, you shouldn’t do the workout.", "Easier versions like knee or incline push-ups and shallow squats train the same movement patterns safely. Build up from there."],
  ["Training will instantly make you “bulky”.", "Building large muscle takes months or years of training and eating more than you burn. At the start you’ll mostly gain strength and firmer-feeling muscles."],
  ["Stretching cold muscles before training prevents injuries.", "Long static stretches before a workout can temporarily reduce your power. Begin with a dynamic warm-up and save static stretching for your cool-down."],
  ["Missing one workout ruins your progress.", "Fitness is built over weeks and months. Just continue with your next scheduled session, and don’t double up to make up for it."],
];
document.getElementById("myth-list").innerHTML = MYTHS.map(([m, f], i) => `
  <article class="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
    <p class="text-xs font-semibold tracking-[0.2em] text-gray-500">MYTH ${String(i + 1).padStart(2, "0")}</p>
    <p class="mt-1 text-lg leading-snug text-gray-300 line-through decoration-white/30">${m}</p>
    <p class="mt-4 text-xs font-semibold tracking-[0.2em] text-[#d4af37]">FACT</p>
    <p class="mt-1 text-sm font-light leading-relaxed text-gray-200">${f}</p>
  </article>`).join("");

// ---------- GLOSSARY ----------
const CATS = ["Structure & Volume", "Technique & Mechanics", "Progression & Principles", "Muscle Groups"];
const TERMS = [
  [0, "Rep (Repetition)", "One full cycle of a movement, such as lowering into a squat and standing back up."],
  [0, "Set", "A group of reps done back to back. “3 × 10” means three sets of ten reps."],
  [0, "Hold / Isometric", "Staying still in a position under tension, like a plank. Held exercises are counted in seconds, not reps."],
  [0, "Rest Period", "The break between sets (60–120 seconds in these programs) so you can perform the next set with good form."],
  [0, "Warm-up", "5–7 minutes of easy, dynamic movement before training to raise your heart rate and loosen your joints."],
  [0, "Cool-down", "3–5 minutes of slow movement and stretching after training to help your body settle down."],
  [0, "Recovery / Rest Day", "A day without hard training. This is when your muscles repair and get stronger."],
  [1, "Form", "The way you perform an exercise. Good form puts the work in the right muscles and keeps your joints safe."],
  [1, "Range of Motion (ROM)", "How far a joint moves during an exercise. Use the fullest range you can control, like lowering a squat until your thighs are about parallel."],
  [1, "Tempo", "The speed of each phase of a rep, for example 3 seconds down, 1 second up. Slower tempo makes easy moves harder."],
  [1, "Negative / Eccentric Phase", "The lowering part of a move, when the muscle lengthens under control, like going down in a push-up. Slow negatives build strength."],
  [1, "Concentric Phase", "The lifting part of a move, when the muscle shortens, like pushing back up from the floor."],
  [1, "Core Bracing", "Tightening your abs as if you’re about to be tapped in the stomach. It keeps your torso stable during planks and push-ups."],
  [1, "Neutral Spine", "Your back in its natural, gently curved position, without over-arching or rounding. Aim for it in squats, planks and bridges."],
  [1, "Scapular Retraction & Protraction", "Retraction pulls your shoulder blades together, as in prone T raises. Protraction spreads them apart, as at the top of a scapular push-up."],
  [2, "Progressive Overload", "Gradually making training harder over time, with more reps, more sets, slower tempo or a tougher variation, so your body keeps adapting."],
  [2, "Variation / Regression / Progression", "A variation changes a move. A regression makes it easier (knee push-up) and a progression makes it harder (decline push-up)."],
  [2, "Muscle Failure (Technical Failure)", "The point where you can’t do another rep with good form. Beginners should stop a rep or two before this."],
  [2, "Bodyweight Training (Calisthenics)", "Strength training that uses your own body as resistance, such as push-ups, squats and planks. No equipment needed."],
  [2, "Compound Exercise", "A move that works several joints and muscle groups at once, like a squat or push-up."],
  [2, "Isolation Exercise", "A move that focuses on one muscle or joint, like a calf raise or a biceps curl."],
  [3, "Pectorals (Chest)", "The chest muscles that push your arms forward. Trained by push-up variations."],
  [3, "Deltoids (Shoulders)", "The rounded muscles on top of your shoulders that lift your arms. Trained by pike push-ups and shoulder taps."],
  [3, "Trapezius (Traps) & Upper Back", "The muscles across your upper back and neck that control your shoulder blades and support posture. Trained by prone Y, T and W raises."],
  [3, "Latissimus Dorsi (Lats)", "The large, wing-shaped back muscles that pull your arms down and back. They work hardest in pulling movements."],
  [3, "Biceps & Triceps", "The front and back of your upper arms. Biceps bend the elbow, triceps straighten it, as in a close-grip push-up."],
  [3, "Core (Rectus Abdominis & Obliques)", "The muscles around your midsection. The rectus abdominis is the “six-pack” muscle and the obliques run along your sides."],
  [3, "Quadriceps (Quads)", "The muscles on the front of your thighs that straighten your knees. Trained by squats, lunges and wall sits."],
  [3, "Hamstrings", "The muscles on the back of your thighs that bend your knee and help extend your hip. Trained by bridges and Romanian deadlifts."],
  [3, "Glutes (Gluteus Maximus & Medius)", "Your buttock muscles. The maximus extends your hip, and the medius steadies your pelvis when you stand on one leg."],
  [3, "Calves (Gastrocnemius & Soleus)", "The muscles at the back of your lower legs that lift your heels. Straight-knee raises hit the gastrocnemius, bent-knee raises the soleus."],
];

let cat = -1, query = "";
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function renderCats() {
  const opts = [[-1, "All"], ...CATS.map((c, i) => [i, c])];
  document.getElementById("cats").innerHTML = opts.map(([i, c]) =>
    `<button data-cat="${i}" aria-pressed="${cat === i}" class="shrink-0 rounded-full border px-4 py-1.5 text-sm transition-colors ${cat === i ? "border-[#d4af37] bg-[#d4af37] font-semibold text-black" : "border-white/30 text-gray-200 hover:border-[#d4af37]"}">${c}</button>`
  ).join("");
}

function renderGloss() {
  const q = query.trim().toLowerCase();
  const list = TERMS.filter(([c, t, d]) => (cat < 0 || c === cat) && (!q || t.toLowerCase().includes(q) || d.toLowerCase().includes(q)));
  document.getElementById("result-count").textContent = `${list.length} ${list.length === 1 ? "term" : "terms"} found`;
  document.getElementById("gloss-list").innerHTML = list.map(([c, t, d]) => `
    <article class="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <p class="text-xs font-light tracking-wide text-gray-500">${CATS[c]}</p>
      <h3 class="mt-1 text-xl font-medium text-[#d4af37]">${t}</h3>
      <p class="mt-2 text-sm font-light leading-relaxed text-gray-300">${d}</p>
    </article>`).join("");
  const empty = document.getElementById("empty");
  empty.classList.toggle("hidden", list.length > 0);
  empty.textContent = list.length ? "" : `No terms match “${query.trim()}”. Try a different word or switch to All.`;
}

document.getElementById("search").addEventListener("input", (e) => { query = e.target.value; renderGloss(); });
document.getElementById("cats").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-cat]");
  if (!b) return;
  cat = Number(b.dataset.cat);
  renderCats(); renderGloss();
});

renderCats();
renderGloss();
