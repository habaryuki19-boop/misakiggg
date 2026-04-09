// ============================================================
//  Japanese Learning App – Main Application Logic
// ============================================================

// ── State ────────────────────────────────────────────────
const state = {
  learnedHiragana:  new Set(JSON.parse(localStorage.getItem('learnedHiragana')  || '[]')),
  learnedKatakana:  new Set(JSON.parse(localStorage.getItem('learnedKatakana')  || '[]')),
  learnedVocab:     new Set(JSON.parse(localStorage.getItem('learnedVocab')      || '[]')),
  learnedKanji:     new Set(JSON.parse(localStorage.getItem('learnedKanji')      || '[]')),
  quizScore: { correct: 0, wrong: 0 },
  flashcardIndex: 0,
  flashcardDeck: [],
  flashcardFlipped: false,
  quizQuestion: null,
  quizAnswered: false,
  quizMode: 'hiragana',
  vocabCategory: 'all',
  currentQuizTotal: 0,
};

// ── Persistence ──────────────────────────────────────────
function save() {
  localStorage.setItem('learnedHiragana', JSON.stringify([...state.learnedHiragana]));
  localStorage.setItem('learnedKatakana', JSON.stringify([...state.learnedKatakana]));
  localStorage.setItem('learnedVocab',    JSON.stringify([...state.learnedVocab]));
  localStorage.setItem('learnedKanji',    JSON.stringify([...state.learnedKanji]));
}

// ── Navigation ────────────────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  const link = document.querySelector(`.nav-links a[data-page="${id}"]`);
  if (link) link.classList.add('active');

  // Lazy-render each section
  if (id === 'dashboard') renderDashboard();
  if (id === 'hiragana')  renderKanaPage('hiragana');
  if (id === 'katakana')  renderKanaPage('katakana');
  if (id === 'vocab')     renderVocabPage();
  if (id === 'kanji')     renderKanjiPage();
  if (id === 'phrases')   renderPhrasesPage();
}

// ── Toast ─────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

// ── Dashboard ─────────────────────────────────────────────
function renderDashboard() {
  const totalKana  = HIRAGANA.length + KATAKANA.length;
  const learnedKana = state.learnedHiragana.size + state.learnedKatakana.size;

  document.getElementById('stat-hiragana').textContent = `${state.learnedHiragana.size}/${HIRAGANA.length}`;
  document.getElementById('stat-katakana').textContent = `${state.learnedKatakana.size}/${KATAKANA.length}`;
  document.getElementById('stat-vocab').textContent    = `${state.learnedVocab.size}/${VOCABULARY.length}`;
  document.getElementById('stat-kanji').textContent    = `${state.learnedKanji.size}/${KANJI.length}`;

  const pct = Math.round((learnedKana / totalKana) * 100);
  document.getElementById('overall-progress').style.width = pct + '%';
  document.getElementById('overall-pct').textContent = pct + '% overall kana learned';
}

// ── Kana Pages ────────────────────────────────────────────
function renderKanaPage(type) {
  const data   = type === 'hiragana' ? HIRAGANA : KATAKANA;
  const learned = type === 'hiragana' ? state.learnedHiragana : state.learnedKatakana;
  const grid   = document.getElementById(type + '-grid');

  grid.innerHTML = data.map((item, i) => `
    <div class="kana-tile ${learned.has(i) ? 'learned' : ''}"
         data-index="${i}" data-type="${type}"
         title="Click to mark as learned">
      <span class="char">${item.char}</span>
      <span class="rom">${item.romaji}</span>
    </div>
  `).join('');

  grid.querySelectorAll('.kana-tile').forEach(tile => {
    tile.addEventListener('click', () => toggleLearned(tile));
  });

  updateKanaStats(type);
}

function toggleLearned(tile) {
  const type    = tile.dataset.type;
  const index   = parseInt(tile.dataset.index);
  const learned = type === 'hiragana' ? state.learnedHiragana : state.learnedKatakana;

  if (learned.has(index)) {
    learned.delete(index);
    tile.classList.remove('learned');
  } else {
    learned.add(index);
    tile.classList.add('learned');
    showToast('Marked as learned!');
  }
  save();
  updateKanaStats(type);
}

function updateKanaStats(type) {
  const data    = type === 'hiragana' ? HIRAGANA : KATAKANA;
  const learned = type === 'hiragana' ? state.learnedHiragana : state.learnedKatakana;
  const el = document.getElementById(type + '-stats');
  if (el) el.textContent = `${learned.size} / ${data.length} learned`;
}

function markAllLearned(type) {
  const data    = type === 'hiragana' ? HIRAGANA : KATAKANA;
  const learned = type === 'hiragana' ? state.learnedHiragana : state.learnedKatakana;
  data.forEach((_, i) => learned.add(i));
  save();
  renderKanaPage(type);
  showToast('All marked as learned!');
}

function resetLearned(type) {
  const learned = type === 'hiragana' ? state.learnedHiragana : state.learnedKatakana;
  learned.clear();
  save();
  renderKanaPage(type);
  showToast('Progress reset.');
}

// ── Flashcard Mode ────────────────────────────────────────
function startFlashcards(type) {
  const data = type === 'hiragana' ? HIRAGANA : KATAKANA;
  state.flashcardDeck = shuffle([...data]);
  state.flashcardIndex = 0;
  state.flashcardFlipped = false;
  state.quizMode = type;

  document.getElementById(type + '-grid-section').style.display = 'none';
  const fc = document.getElementById(type + '-flashcard-section');
  fc.style.display = 'block';
  renderFlashcard(type);
}

function stopFlashcards(type) {
  document.getElementById(type + '-grid-section').style.display = 'block';
  document.getElementById(type + '-flashcard-section').style.display = 'none';
}

function renderFlashcard(type) {
  const deck = state.flashcardDeck;
  const item = deck[state.flashcardIndex];
  const card = document.getElementById(type + '-card');

  card.querySelector('.main-text').textContent = item.char;
  card.querySelector('.hint').textContent      = 'Click to reveal';

  const back = document.getElementById(type + '-card-back');
  back.querySelector('.main-text').textContent = item.romaji;
  back.querySelector('.secondary').textContent = item.char;

  card.closest('.flashcard').classList.remove('flipped');
  state.flashcardFlipped = false;

  document.getElementById(type + '-fc-progress').textContent =
    `Card ${state.flashcardIndex + 1} of ${deck.length}`;
}

function flipFlashcard(type) {
  const fc = document.getElementById(type + '-fc');
  state.flashcardFlipped = !state.flashcardFlipped;
  fc.classList.toggle('flipped', state.flashcardFlipped);
  if (state.flashcardFlipped) {
    document.getElementById(type + '-card').querySelector('.hint').textContent = 'Click to flip back';
  }
}

function nextFlashcard(type) {
  const deck = state.flashcardDeck;
  state.flashcardIndex = (state.flashcardIndex + 1) % deck.length;
  renderFlashcard(type);
}

function prevFlashcard(type) {
  const deck = state.flashcardDeck;
  state.flashcardIndex = (state.flashcardIndex - 1 + deck.length) % deck.length;
  renderFlashcard(type);
}

// ── Quiz Mode ─────────────────────────────────────────────
function startQuiz(type) {
  state.quizMode    = type;
  state.quizScore   = { correct: 0, wrong: 0 };
  state.currentQuizTotal = 0;
  state.quizAnswered = false;

  const section = document.getElementById(type + '-quiz-section');
  section.style.display = 'block';
  document.getElementById(type + '-grid-section').style.display = 'none';
  if (document.getElementById(type + '-flashcard-section')) {
    document.getElementById(type + '-flashcard-section').style.display = 'none';
  }

  nextQuizQuestion(type);
}

function stopQuiz(type) {
  document.getElementById(type + '-quiz-section').style.display = 'none';
  document.getElementById(type + '-grid-section').style.display = 'block';
}

function nextQuizQuestion(type) {
  const data = type === 'hiragana' ? HIRAGANA : KATAKANA;
  state.quizAnswered = false;

  const correct  = data[Math.floor(Math.random() * data.length)];
  const wrongs   = shuffle(data.filter(d => d.romaji !== correct.romaji)).slice(0, 3);
  const options  = shuffle([correct, ...wrongs]);

  state.quizQuestion = correct;
  state.currentQuizTotal++;

  const qEl = document.getElementById(type + '-quiz-question');
  qEl.querySelector('.question-char').textContent   = correct.char;
  qEl.querySelector('.question-label').textContent  = `What is the romaji for this ${type} character?`;

  const optsEl = document.getElementById(type + '-quiz-options');
  optsEl.innerHTML = options.map(o => `
    <button class="quiz-option" data-romaji="${o.romaji}">${o.romaji}</button>
  `).join('');

  optsEl.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => answerQuiz(type, btn));
  });

  document.getElementById(type + '-quiz-feedback').innerHTML = '';
  updateQuizScore(type);
}

function answerQuiz(type, btn) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;

  const correct = state.quizQuestion.romaji;
  const chosen  = btn.dataset.romaji;
  const isRight = chosen === correct;

  if (isRight) {
    state.quizScore.correct++;
    btn.classList.add('correct');
  } else {
    state.quizScore.wrong++;
    btn.classList.add('wrong');
    document.querySelector(
      `#${type}-quiz-options .quiz-option[data-romaji="${correct}"]`
    )?.classList.add('correct');
  }

  document.getElementById(type + '-quiz-options')
    .querySelectorAll('.quiz-option').forEach(b => b.classList.add('disabled'));

  const fb = document.getElementById(type + '-quiz-feedback');
  fb.className = 'quiz-feedback ' + (isRight ? 'correct' : 'wrong');
  fb.textContent = isRight
    ? `Correct! "${correct}" is right.`
    : `Incorrect. The answer is "${correct}".`;

  updateQuizScore(type);

  // Auto-advance after 1.4 s
  setTimeout(() => {
    if (state.currentQuizTotal >= 20) {
      showQuizResult(type);
    } else {
      nextQuizQuestion(type);
    }
  }, 1400);
}

function showQuizResult(type) {
  const total   = state.quizScore.correct + state.quizScore.wrong;
  const pct     = Math.round((state.quizScore.correct / total) * 100);
  const section = document.getElementById(type + '-quiz-section');
  section.innerHTML = `
    <div class="card quiz-result-card">
      <div class="score-big">${pct}%</div>
      <div class="score-label">${state.quizScore.correct} / ${total} correct</div>
      <p style="color:var(--gray-4);margin-bottom:24px">
        ${pct >= 80 ? 'Excellent work!' : pct >= 60 ? 'Good job! Keep practicing.' : 'Keep studying — you\'ll get there!'}
      </p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="startQuiz('${type}')">Try Again</button>
        <button class="btn btn-secondary" onclick="stopQuiz('${type}')">Back to Grid</button>
      </div>
    </div>
  `;
}

function updateQuizScore(type) {
  const el = document.getElementById(type + '-quiz-score');
  if (!el) return;
  el.innerHTML = `
    <span class="correct-count">Correct: ${state.quizScore.correct}</span>
    <span class="wrong-count">Wrong: ${state.quizScore.wrong}</span>
    <span>Question: ${state.currentQuizTotal}/20</span>
  `;
}

// ── Vocabulary ────────────────────────────────────────────
function renderVocabPage() {
  const cat   = state.vocabCategory;
  const words = cat === 'all' ? VOCABULARY : VOCABULARY.filter(v => v.category === cat);

  document.getElementById('vocab-list').innerHTML = words.map(v => `
    <div class="vocab-row">
      <span class="jp">${v.japanese}</span>
      <span class="rom">${v.romaji}</span>
      <span class="eng">${v.english}</span>
    </div>
  `).join('');
}

function setVocabCategory(cat) {
  state.vocabCategory = cat;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.tab-btn[data-cat="${cat}"]`)?.classList.add('active');
  renderVocabPage();
}

// ── Kanji ─────────────────────────────────────────────────
function renderKanjiPage() {
  document.getElementById('kanji-grid').innerHTML = KANJI.map((k, i) => `
    <div class="kanji-card ${state.learnedKanji.has(i) ? 'learned' : ''}"
         data-index="${i}" onclick="toggleKanjiLearned(${i})">
      <div class="kanji-char">${k.kanji}</div>
      <div class="kanji-info">
        <div class="meaning">${k.meaning}</div>
        <div class="reading">${k.reading}</div>
        <div class="meta">${k.level} · ${k.stroke_count} strokes</div>
      </div>
    </div>
  `).join('');
}

function toggleKanjiLearned(index) {
  if (state.learnedKanji.has(index)) {
    state.learnedKanji.delete(index);
  } else {
    state.learnedKanji.add(index);
    showToast('Kanji marked as learned!');
  }
  save();
  document.querySelector(`.kanji-card[data-index="${index}"]`)
    ?.classList.toggle('learned', state.learnedKanji.has(index));
}

// ── Phrases ───────────────────────────────────────────────
function renderPhrasesPage() {
  document.getElementById('phrases-list').innerHTML = PHRASES.map(p => `
    <div class="phrase-card">
      <div class="jp">${p.japanese}</div>
      <div class="rom">${p.romaji}</div>
      <div class="eng">${p.english}</div>
    </div>
  `).join('');
}

// ── Utility ───────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Bootstrap ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Nav links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      showPage(link.dataset.page);
    });
  });

  // Module cards on dashboard
  document.querySelectorAll('.module-card[data-page]').forEach(card => {
    card.addEventListener('click', () => showPage(card.dataset.page));
  });

  // Vocab category tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => setVocabCategory(btn.dataset.cat));
  });

  showPage('dashboard');
});
