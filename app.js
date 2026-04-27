// VERBATIM — drill engine
// Three modes, each leaning on stress in a different way:
//   DRILL       — 8s per question, 3 lives, growing speed pressure.
//   SUDDEN      — one wrong answer ends the run. 6s clock. No mercy.
//   CLOZE       — fill-the-blank in a real sentence. 10s. Lives = 2.

const MODES = {
  DRILL:  { name: "DRILL",        timeStart: 8.0, timeFloor: 3.5, lives: 3, decay: 0.10, rules: "8s ▸ 3 LIVES ▸ SPEED RAMP" },
  SUDDEN: { name: "SUDDEN DEATH", timeStart: 6.0, timeFloor: 4.0, lives: 1, decay: 0.05, rules: "6s ▸ 1 LIFE ▸ NO MERCY"   },
  CLOZE:  { name: "CLOZE",        timeStart: 10.0,timeFloor: 5.0, lives: 2, decay: 0.15, rules: "10s ▸ 2 LIVES ▸ SENTENCE" }
};

const RANKS = [
  { min: 0,    name: "RECRUIT" },
  { min: 250,  name: "OPERATOR" },
  { min: 600,  name: "SPECIALIST" },
  { min: 1100, name: "VETERAN" },
  { min: 1800, name: "ELITE" },
  { min: 2800, name: "GHOST" }
];

const TAUNTS_FAIL = [
  "WRONG.", "INADEQUATE.", "TOO SLOW.", "RECONSIDER.",
  "TRY AGAIN.", "MISS.", "WEAK.", "NEGATIVE."
];
const TAUNTS_WIN = [
  "CONFIRMED.", "LOCKED.", "ACQUIRED.", "ON TARGET.",
  "CORRECT.", "AFFIRMATIVE.", "CLEAN.", "EXECUTED."
];

// ─── State ──────────────────────────────────────────────────────────────
const state = {
  mode: null,
  pool: [],            // remaining unseen entries
  current: null,       // current question entry
  currentChoices: [],
  correctIdx: -1,
  isCloze: false,
  timeLimit: 0,
  timeLeft: 0,
  lives: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  combo: 1,
  answered: 0,
  hits: 0,
  missed: [],          // [{term, def}]
  tickHandle: null,
  awaitingNext: false,
  lastTickAt: 0
};

// ─── DOM ────────────────────────────────────────────────────────────────
const $ = sel => document.querySelector(sel);
const el = {
  start:    $("#start-screen"),
  dead:     $("#dead-screen"),
  modes:    $("#modes"),
  retry:    $("#retry"),
  menu:     $("#to-menu"),

  score:    $("#score"),
  streak:   $("#streak"),
  combo:    $("#combo"),
  rank:     $("#rank"),
  lives:    $("#lives"),

  qTag:     $("#q-tag"),
  qLevel:   $("#q-level"),
  qMode:    $("#q-mode"),
  prompt:   $("#prompt"),
  term:     $("#term"),
  context:  $("#context"),
  choices:  $("#choices"),
  verdict:  $("#verdict"),
  flash:    $("#flash"),
  main:     $("#main"),

  timerBar: $("#timer-bar"),

  finalScore:   $("#final-score"),
  finalAcc:     $("#final-acc"),
  finalStreak:  $("#final-streak"),
  finalRank:    $("#final-rank"),
  missedList:   $("#missed-list")
};

// ─── Utility ────────────────────────────────────────────────────────────
const rand   = (n)   => Math.floor(Math.random() * n);
const pick   = (arr) => arr[rand(arr.length)];
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const rankFor = (score) => {
  let r = RANKS[0];
  for (const cand of RANKS) if (score >= cand.min) r = cand;
  return r.name;
};

// ─── Lifecycle ──────────────────────────────────────────────────────────
function startRun(modeKey) {
  state.mode         = MODES[modeKey];
  state.pool         = shuffle(window.VOCAB);
  state.timeLimit    = state.mode.timeStart;
  state.timeLeft     = state.timeLimit;
  state.lives        = state.mode.lives;
  state.score        = 0;
  state.streak       = 0;
  state.bestStreak   = 0;
  state.combo        = 1;
  state.answered     = 0;
  state.hits         = 0;
  state.missed       = [];
  state.awaitingNext = false;
  state.isCloze      = (modeKey === "CLOZE");

  el.start.classList.add("hidden");
  el.dead.classList.add("hidden");
  el.qMode.textContent = state.mode.name;
  renderHud();
  nextQuestion();
}

function endRun() {
  stopTimer();
  el.finalScore.textContent  = state.score.toString();
  el.finalAcc.textContent    = state.answered ? `${Math.round(100 * state.hits / state.answered)}%` : "0%";
  el.finalStreak.textContent = state.bestStreak.toString();
  el.finalRank.textContent   = rankFor(state.score);

  el.missedList.innerHTML = "";
  if (state.missed.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "// no misses logged. operate at this tempo or fail.";
    el.missedList.appendChild(empty);
  } else {
    const head = document.createElement("div");
    head.className = "head";
    head.textContent = `// ${state.missed.length} ENTRIES FOR REVIEW`;
    el.missedList.appendChild(head);
    for (const m of state.missed) {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `<span class="w">${m.term}</span><span class="d">${m.def}</span>`;
      el.missedList.appendChild(row);
    }
  }
  el.dead.classList.remove("hidden");
}

function backToMenu() {
  stopTimer();
  el.dead.classList.add("hidden");
  el.start.classList.remove("hidden");
}

// ─── Question generation ────────────────────────────────────────────────
function nextQuestion() {
  state.awaitingNext = false;

  if (state.pool.length === 0) state.pool = shuffle(window.VOCAB);

  const entry = state.pool.pop();
  state.current = entry;

  // Build distractors from other entries with similar level/tag where possible.
  const others = window.VOCAB.filter(v => v.term !== entry.term);
  const sameTag = others.filter(v => v.tag === entry.tag);
  const distractorPool = sameTag.length >= 6 ? sameTag : others;
  const distractors = shuffle(distractorPool).slice(0, 3);

  if (state.isCloze) {
    setupCloze(entry, distractors);
  } else {
    setupMC(entry, distractors);
  }

  // Stress: clock decays slightly each question, floored.
  state.timeLimit = Math.max(state.mode.timeFloor, state.timeLimit - state.mode.decay);
  state.timeLeft  = state.timeLimit;

  renderQuestion();
  startTimer();
}

function setupMC(entry, distractors) {
  // "What does X mean?" — pick from 4 definitions.
  const choices = shuffle([
    { text: entry.def, correct: true },
    ...distractors.map(d => ({ text: d.def, correct: false }))
  ]);
  state.currentChoices = choices;
  state.correctIdx = choices.findIndex(c => c.correct);

  el.prompt.textContent = "DEFINE THE TERM";
  el.term.textContent   = entry.term;
  el.context.textContent = `(${entry.pos})`;
}

function setupCloze(entry, distractors) {
  // Pick one example, blank out the term (or its head word for multiword).
  const sentence = pick(entry.examples);
  const blanked = blankOut(sentence, entry.term);

  const choices = shuffle([
    { text: entry.term, correct: true },
    ...distractors.map(d => ({ text: d.term, correct: false }))
  ]);
  state.currentChoices = choices;
  state.correctIdx = choices.findIndex(c => c.correct);

  el.prompt.textContent = "FILL THE BLANK";
  el.term.innerHTML     = `<span class="blank">______</span>`;
  el.context.textContent = blanked;
}

function blankOut(sentence, term) {
  // Try a case-insensitive match of the full term (and a couple of inflections).
  const variants = [term, term + "s", term + "ed", term + "ing", term.replace(/y$/, "ies")];
  for (const v of variants) {
    const re = new RegExp(`\\b${escapeRegex(v)}\\b`, "i");
    if (re.test(sentence)) return sentence.replace(re, "______");
  }
  // Last resort — just append a marker.
  return sentence + "  [______]";
}
function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

// ─── Render ─────────────────────────────────────────────────────────────
function renderHud() {
  el.score.textContent  = state.score.toString();
  el.streak.textContent = state.streak.toString();
  el.combo.textContent  = `x${state.combo.toFixed(1)}`;
  el.rank.innerHTML     = `RANK <b>${rankFor(state.score)}</b>`;

  el.lives.innerHTML = "";
  for (let i = 0; i < state.mode.lives; i++) {
    const d = document.createElement("div");
    d.className = "life" + (i >= state.lives ? " gone" : "");
    el.lives.appendChild(d);
  }
}

function renderQuestion() {
  const e = state.current;
  el.qTag.textContent   = e.tag.toUpperCase();
  el.qLevel.textContent = "LVL " + e.level;

  el.choices.innerHTML = "";
  state.currentChoices.forEach((c, i) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.dataset.idx = i;
    btn.innerHTML = `<span class="key">${i + 1}</span><span class="text">${c.text}</span>`;
    btn.addEventListener("click", () => answer(i));
    el.choices.appendChild(btn);
  });

  el.verdict.className = "verdict";
  el.verdict.textContent = "";
}

// ─── Timer ──────────────────────────────────────────────────────────────
function startTimer() {
  stopTimer();
  state.lastTickAt = performance.now();
  const tick = (now) => {
    const dt = (now - state.lastTickAt) / 1000;
    state.lastTickAt = now;
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    updateTimerBar();
    if (state.timeLeft <= 0) {
      timeout();
      return;
    }
    state.tickHandle = requestAnimationFrame(tick);
  };
  state.tickHandle = requestAnimationFrame(tick);
}
function stopTimer() {
  if (state.tickHandle) cancelAnimationFrame(state.tickHandle);
  state.tickHandle = null;
}
function updateTimerBar() {
  const pct = state.timeLeft / state.timeLimit;
  el.timerBar.style.transform = `scaleX(${pct})`;
  el.timerBar.classList.toggle("warn", pct <= 0.45 && pct > 0.2);
  el.timerBar.classList.toggle("crit", pct <= 0.2);
}

// ─── Answering ──────────────────────────────────────────────────────────
function answer(idx) {
  if (state.awaitingNext) return;
  stopTimer();

  const correct = idx === state.correctIdx;
  state.answered++;
  if (correct) state.hits++;

  const buttons = [...el.choices.querySelectorAll(".choice")];
  buttons.forEach(b => b.disabled = true);
  buttons[idx].classList.add(correct ? "correct" : "wrong");
  if (!correct) buttons[state.correctIdx].classList.add("correct");

  if (correct) {
    onCorrect();
  } else {
    onWrong("WRONG ANSWER.");
  }
}

function timeout() {
  if (state.awaitingNext) return;
  state.answered++;
  const buttons = [...el.choices.querySelectorAll(".choice")];
  buttons.forEach(b => b.disabled = true);
  if (state.correctIdx >= 0 && buttons[state.correctIdx]) {
    buttons[state.correctIdx].classList.add("correct");
  }
  onWrong("TIME OUT.");
}

function onCorrect() {
  state.streak++;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.combo = Math.min(4, 1 + Math.floor(state.streak / 3) * 0.5);

  // Speed bonus: more time left = more points.
  const speedFactor = state.timeLeft / state.timeLimit;
  const base = 50 + state.current.level * 20;
  const gained = Math.round(base * (0.5 + speedFactor) * state.combo);
  state.score += gained;

  showVerdict("ok",
    `${pick(TAUNTS_WIN)} +${gained}  (×${state.combo.toFixed(1)} combo, ${(speedFactor*100).toFixed(0)}% speed)`,
    state.current);

  renderHud();
  scheduleNext(900);
}

function onWrong(reason) {
  state.streak = 0;
  state.combo = 1;
  state.lives--;
  state.missed.push({ term: state.current.term, def: state.current.def });

  flashHit();
  showVerdict("fail", `${pick(TAUNTS_FAIL)}  ${reason}`, state.current);
  renderHud();

  if (state.lives <= 0) {
    setTimeout(endRun, 1500);
  } else {
    scheduleNext(1600);
  }
}

function showVerdict(kind, headline, entry) {
  el.verdict.className = `verdict show ${kind === "ok" ? "ok" : "fail"}`;
  const ex = pick(entry.examples);
  el.verdict.innerHTML = `
    <b>${headline}</b>
    <span class="def">${entry.term} — ${entry.def}</span>
    <span class="ex">e.g. ${ex}</span>
  `;
}

function scheduleNext(delay) {
  state.awaitingNext = true;
  setTimeout(() => {
    if (state.lives > 0) nextQuestion();
  }, delay);
}

function flashHit() {
  el.flash.classList.add("go");
  el.main.classList.add("shake");
  setTimeout(() => {
    el.flash.classList.remove("go");
    el.main.classList.remove("shake");
  }, 250);
}

// ─── Wiring ─────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  el.modes.querySelectorAll(".mode-card").forEach(card => {
    card.addEventListener("click", () => startRun(card.dataset.mode));
  });
  el.retry.addEventListener("click", () => startRun(state.mode === MODES.SUDDEN ? "SUDDEN" : (state.isCloze ? "CLOZE" : "DRILL")));
  el.menu.addEventListener("click", backToMenu);

  document.addEventListener("keydown", (e) => {
    // Number keys answer; Enter / R retries from end screen.
    if (!el.start.classList.contains("hidden") || !el.dead.classList.contains("hidden")) {
      if (e.key === "Enter" && !el.dead.classList.contains("hidden")) el.retry.click();
      return;
    }
    if (state.awaitingNext) return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= state.currentChoices.length) answer(n - 1);
  });
});
