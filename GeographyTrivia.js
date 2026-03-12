const ALL_QUESTIONS = [
  { q: "What is the capital of Australia?", opts: ["Sydney","Melbourne","Canberra","Perth"], a: 2, cat: "🏛️ Capitals" },
  { q: "Which is the longest river in the world?", opts: ["Amazon","Nile","Yangtze","Mississippi"], a: 1, cat: "🌊 Rivers" },
  { q: "Which country has the most natural lakes?", opts: ["Russia","USA","Brazil","Canada"], a: 3, cat: "🌍 Countries" },
  { q: "Mount Everest is part of which mountain range?", opts: ["Andes","Alps","Himalayas","Rockies"], a: 2, cat: "⛰️ Mountains" },
  { q: "What is the smallest country in the world by area?", opts: ["Monaco","Vatican City","San Marino","Liechtenstein"], a: 1, cat: "🌍 Countries" },
  { q: "Which ocean is the largest?", opts: ["Atlantic","Indian","Arctic","Pacific"], a: 3, cat: "🌊 Oceans" },
  { q: "Which continent has the most countries?", opts: ["Asia","Europe","South America","Africa"], a: 3, cat: "🌎 Continents" },
  { q: "The Amazon River flows primarily through which country?", opts: ["Colombia","Peru","Venezuela","Brazil"], a: 3, cat: "🌊 Rivers" },
  { q: "What is the capital of Canada?", opts: ["Toronto","Vancouver","Ottawa","Montreal"], a: 2, cat: "🏛️ Capitals" },
  { q: "Which desert is the largest hot desert on Earth?", opts: ["Gobi","Arabian","Sahara","Kalahari"], a: 2, cat: "🏜️ Deserts" },
  { q: "What is the capital of Brazil?", opts: ["Rio de Janeiro","São Paulo","Brasília","Salvador"], a: 2, cat: "🏛️ Capitals" },
  { q: "Which country shares the longest border with the USA?", opts: ["Mexico","Canada","Russia","Cuba"], a: 1, cat: "🌍 Countries" },
  { q: "The Great Barrier Reef is located off the coast of which country?", opts: ["New Zealand","South Africa","Australia","Philippines"], a: 2, cat: "🪸 Nature" },
  { q: "What is the tallest mountain in Africa?", opts: ["Mount Kenya","Mount Kilimanjaro","Atlas Peak","Ras Dejen"], a: 1, cat: "⛰️ Mountains" },
  { q: "Which sea is the saltiest in the world?", opts: ["Red Sea","Dead Sea","Caspian Sea","Mediterranean Sea"], a: 1, cat: "🌊 Seas" },
  { q: "How many countries are in South America?", opts: ["10","12","14","16"], a: 1, cat: "🌎 Continents" },
  { q: "What is the capital of Japan?", opts: ["Osaka","Kyoto","Hiroshima","Tokyo"], a: 3, cat: "🏛️ Capitals" },
  { q: "Which country is known as the Land of Fire and Ice?", opts: ["Norway","Greenland","Iceland","Finland"], a: 2, cat: "🌍 Countries" },
  { q: "The Nile River flows into which body of water?", opts: ["Red Sea","Indian Ocean","Mediterranean Sea","Black Sea"], a: 2, cat: "🌊 Rivers" },
  { q: "Which is the world's highest plateau?", opts: ["Tibetan Plateau","Colorado Plateau","Deccan Plateau","Ethiopian Highlands"], a: 0, cat: "⛰️ Mountains" },
  { q: "What is the capital of South Africa?", opts: ["Cape Town","Johannesburg","Durban","Pretoria"], a: 3, cat: "🏛️ Capitals" },
  { q: "Which country has the most time zones?", opts: ["Russia","USA","China","France"], a: 3, cat: "🌍 Countries" },
  { q: "The Strait of Gibraltar connects the Atlantic Ocean to which sea?", opts: ["Red Sea","Black Sea","North Sea","Mediterranean Sea"], a: 3, cat: "🌊 Seas" },
  { q: "Which country is the largest by land area?", opts: ["China","USA","Canada","Russia"], a: 3, cat: "🌍 Countries" },
  { q: "Victoria Falls is on the border of which two countries?", opts: ["Kenya and Tanzania","Zambia and Zimbabwe","Mozambique and Malawi","Angola and Namibia"], a: 1, cat: "🪸 Nature" },
  { q: "Which European country has no capital city?", opts: ["Luxembourg","Switzerland","Andorra","Monaco"], a: 1, cat: "🏛️ Capitals" },
  { q: "The Ring of Fire is located around which ocean?", opts: ["Atlantic","Indian","Arctic","Pacific"], a: 3, cat: "🌋 Geology" },
  { q: "Which river flows through Egypt?", opts: ["Congo","Niger","Zambezi","Nile"], a: 3, cat: "🌊 Rivers" },
  { q: "What is the smallest continent?", opts: ["Europe","Antarctica","Australia/Oceania","South America"], a: 2, cat: "🌎 Continents" },
  { q: "In which country would you find Machu Picchu?", opts: ["Bolivia","Ecuador","Colombia","Peru"], a: 3, cat: "🏛️ Landmarks" },
  { q: "What is the capital of India?", opts: ["Mumbai","Kolkata","New Delhi","Bangalore"], a: 2, cat: "🏛️ Capitals" },
  { q: "Which country is both in Europe and Asia?", opts: ["Georgia","Azerbaijan","Turkey","All of these"], a: 3, cat: "🌍 Countries" },
  { q: "The Andes mountain range runs through which continent?", opts: ["North America","Asia","Africa","South America"], a: 3, cat: "⛰️ Mountains" },
  { q: "Lake Baikal, the world's deepest lake, is in which country?", opts: ["China","Kazakhstan","Mongolia","Russia"], a: 3, cat: "🌊 Rivers" },
  { q: "Which African country has the largest population?", opts: ["Ethiopia","Egypt","South Africa","Nigeria"], a: 3, cat: "🌍 Countries" },
  { q: "The Panama Canal connects which two oceans?", opts: ["Atlantic and Indian","Pacific and Arctic","Indian and Pacific","Pacific and Atlantic"], a: 3, cat: "🌊 Oceans" },
  { q: "What is the capital of Germany?", opts: ["Munich","Hamburg","Frankfurt","Berlin"], a: 3, cat: "🏛️ Capitals" },
  { q: "Which island nation is nearest to the South Pole?", opts: ["New Zealand","Fiji","Australia","South Georgia"], a: 3, cat: "🌎 Continents" },
  { q: "The Gobi Desert spans which two countries?", opts: ["India and Pakistan","Iran and Afghanistan","China and Mongolia","Uzbekistan and Turkmenistan"], a: 2, cat: "🏜️ Deserts" },
  { q: "Which country has the most coastline?", opts: ["Australia","Norway","Indonesia","Canada"], a: 3, cat: "🌍 Countries" },
];

let questions = [], current = 0, score = 0, streak = 0, bestStreak = 0;
let timer, timeLeft = 20;
const TIMER_MAX = 20;

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

function startQuiz() {
  questions = shuffle(ALL_QUESTIONS).slice(0, 10);
  current = 0; score = 0; streak = 0; bestStreak = 0;
  show('quizScreen');
  loadQuestion();
}

function show(id) {
  ['startScreen','quizScreen','resultScreen'].forEach(s => {
    document.getElementById(s).classList.toggle('hidden', s !== id);
  });
}

function loadQuestion() {
  clearInterval(timer);
  const q = questions[current];
  const letters = ['A','B','C','D'];

  document.getElementById('qNum').textContent = current + 1;
  document.getElementById('liveScore').textContent = score + ' pts';
  document.getElementById('progressFill').style.width = (current / 10 * 100) + '%';
  document.getElementById('catTag').textContent = q.cat;
  document.getElementById('questionText').textContent = q.q;
  document.getElementById('feedbackBanner').classList.add('hidden');

  const sb = document.getElementById('streakBadge');
  if (streak >= 2) {
    sb.classList.remove('hidden');
    document.getElementById('streakNum').textContent = streak;
  } else sb.classList.add('hidden');

  const grid = document.getElementById('optionsGrid');
  grid.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="opt-letter">${letters[i]}</span>${opt}`;
    btn.onclick = (e) => { addRipple(btn, e); selectAnswer(i, btn); };
    grid.appendChild(btn);
  });

  startTimer();
}

function addRipple(btn, e) {
  const r = document.createElement('div');
  r.className = 'ripple';
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
  btn.appendChild(r);
  setTimeout(() => r.remove(), 600);
}

function startTimer() {
  timeLeft = TIMER_MAX;
  updateTimer();
  timer = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) { clearInterval(timer); timeExpired(); }
  }, 1000);
}

function updateTimer() {
  const pct = (timeLeft / TIMER_MAX * 100) + '%';
  const fill = document.getElementById('timerFill');
  fill.style.width = pct;
  fill.className = 'timer-fill' + (timeLeft <= 5 ? ' urgent' : '');
  document.getElementById('timerNum').textContent = timeLeft;
}

function timeExpired() {
  disableOptions();
  streak = 0;
  const q = questions[current];
  highlightAnswer(q.a, null);
  showFeedback(false, "⏱ Time's up! The answer was: " + q.opts[q.a]);
  setTimeout(nextQuestion, 2200);
}

function selectAnswer(chosen, btn) {
  clearInterval(timer);
  disableOptions();
  const q = questions[current];
  const correct = chosen === q.a;
  if (correct) {
    score += 10 + Math.max(0, timeLeft);
    streak++; bestStreak = Math.max(bestStreak, streak);
    if (streak >= 2) score += streak * 2; 
  } else { streak = 0; }
  highlightAnswer(q.a, correct ? null : chosen);
  showFeedback(correct, correct ? getCorrectMsg() : `✗ Correct answer: ${q.opts[q.a]}`);
  setTimeout(nextQuestion, 2000);
}

function getCorrectMsg() {
  const msgs = ["✓ Brilliant!","✓ Correct!","✓ Well done!","✓ Spot on!","✓ Excellent!","✓ You got it!"];
  return msgs[Math.floor(Math.random() * msgs.length)];
}

function highlightAnswer(correct, wrong) {
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    if (i === correct) btn.classList.add('correct');
    else if (i === wrong) btn.classList.add('wrong');
  });
}

function disableOptions() {
  document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
}

function showFeedback(correct, msg) {
  const fb = document.getElementById('feedbackBanner');
  fb.className = 'feedback-banner ' + (correct ? 'correct' : 'wrong');
  fb.innerHTML = `<span class="feedback-icon">${correct ? '🎉' : '💡'}</span><span>${msg}</span>`;
  fb.classList.remove('hidden');
}

function nextQuestion() {
  current++;
  if (current >= 10) showResult();
  else loadQuestion();
}

function showResult() {
  show('resultScreen');
  const correct = questions.filter((q, i) => i < 10).length; 
  const correctCount = score > 0 ? Math.round((score - bestStreak*2*3) / 10) : 0;

  let cCount = 0;
  const pct = Math.min(100, Math.round((score / (10 * (TIMER_MAX + 10))) * 100));

  document.getElementById('resultEmoji').textContent = score >= 150 ? '🏆' : score >= 80 ? '🌟' : '🌍';
  document.getElementById('resultTitle').textContent = score >= 150 ? 'Geography Master!' : score >= 80 ? 'Great Explorer!' : 'Keep Exploring!';
  document.getElementById('resultSubtitle').textContent = `You scored ${score} points with a best streak of ${bestStreak}`;
  document.getElementById('finalScore').textContent = score + ' pts';

  const circle = document.getElementById('scoreCircle');
  circle.style.setProperty('--pct', pct + '%');

  document.getElementById('statCorrect').textContent = bestStreak;
  document.getElementById('statWrong').textContent = score;
  document.getElementById('statStreak').textContent = bestStreak;

  const msgs = [
    "Keep studying and try again — the world is waiting to be explored!",
    "Solid knowledge! A few more sessions and you'll be a geography pro.",
    "Excellent work! You clearly know your world geography well.",
    "Outstanding! You're a true Geography Master. The globe bows to you! 🌐"
  ];
  const msgIdx = score < 60 ? 0 : score < 120 ? 1 : score < 180 ? 2 : 3;
  document.getElementById('resultMsg').textContent = msgs[msgIdx];
  document.getElementById('statCorrect').parentElement.querySelector('.lbl').textContent = 'Best Streak';
  document.getElementById('statWrong').parentElement.querySelector('.lbl').textContent = 'Total Score';
}

function toggleTheme() {
  const html = document.documentElement;
  html.setAttribute('data-theme', html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
}

document.getElementById('startScreen').classList.remove('hidden');