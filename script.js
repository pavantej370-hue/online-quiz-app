(function(){
  'use strict';

  // State
  let questions = [];
  let current = 0;
  let score = 0;
  let timerId = null;
  let timeLeft = 0;
  let perQuestionSeconds = 15;
  let hasAnswered = false;

  // Elements
  const startScreen = document.getElementById('start-screen');
  const quizScreen = document.getElementById('quiz-screen');
  const resultScreen = document.getElementById('result-screen');
  const questionEl = document.getElementById('question');
  const optionsEl = document.getElementById('options');
  const timerEl = document.getElementById('timer');
  const progressEl = document.getElementById('progress');
  const scoreEl = document.getElementById('score');
  const reviewList = document.getElementById('review-list');
  const startBtn = document.getElementById('start-btn');
  const nextBtn = document.getElementById('next-btn');
  const restartBtn = document.getElementById('restart-btn');
  const durationInput = document.getElementById('duration');

  const reviews = []; // keep per-question review

  // Utils
  function shuffle(array){
    for(let i = array.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function resetTimer(){
    if (timerId) clearInterval(timerId);
    timeLeft = perQuestionSeconds;
    timerEl.textContent = `⏳ ${timeLeft}s`;
    timerId = setInterval(() => {
      timeLeft -= 1;
      timerEl.textContent = `⏳ ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(timerId);
        timerId = null;
        lockOptions(); // out of time
        nextBtn.disabled = false;
      }
    }, 1000);
  }

  function lockOptions(){
    const opts = optionsEl.querySelectorAll('button.option');
    opts.forEach(btn => btn.disabled = true);
  }

  function unlockOptions(){
    const opts = optionsEl.querySelectorAll('button.option');
    opts.forEach(btn => btn.disabled = false);
  }

  function renderQuestion(){
    // Reset state for question
    hasAnswered = false;
    nextBtn.disabled = true;
    optionsEl.innerHTML = '';

    const q = questions[current];
    questionEl.textContent = q.question;
    progressEl.textContent = `Question ${current + 1} of ${questions.length}`;

    // Build options
    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option';
      btn.type = 'button';
      btn.setAttribute('data-index', String(idx));
      btn.textContent = optText;
      btn.addEventListener('click', () => handleAnswer(idx));
      optionsEl.appendChild(btn);
    });

    unlockOptions();
    resetTimer();
  }

  function handleAnswer(chosenIdx){
    if (hasAnswered) return; // guard double click
    hasAnswered = true;
    if (timerId) { clearInterval(timerId); timerId = null; }

    const q = questions[current];
    const isCorrect = chosenIdx === q.answerIndex;
    if (isCorrect) score++;

    // Visual feedback
    const buttons = optionsEl.querySelectorAll('button.option');
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answerIndex) btn.classList.add('correct');
      if (idx === chosenIdx && !isCorrect) btn.classList.add('wrong');
    });

    // Save review
    reviews[current] = {
      question: q.question,
      chosen: q.options[chosenIdx],
      correct: q.options[q.answerIndex],
      ok: isCorrect
    };

    nextBtn.disabled = false;
  }

  function nextQuestion(){
    // If user didn't choose and timer still running, treat as skip
    if (!hasAnswered && timerId){
      clearInterval(timerId); timerId = null;
      const q = questions[current];
      // mark correct visually only
      const buttons = optionsEl.querySelectorAll('button.option');
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.answerIndex) btn.classList.add('correct');
      });
      reviews[current] = {
        question: q.question,
        chosen: "(skipped)",
        correct: q.options[q.answerIndex],
        ok: false
      };
    }

    current += 1;
    if (current < questions.length){
      renderQuestion();
    } else {
      showResults();
    }
  }

  function showResults(){
    startScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    timerEl.textContent = '';
    progressEl.textContent = 'Completed';

    scoreEl.textContent = `You scored ${score} / ${questions.length}`;

    // Build review list
    reviewList.innerHTML = '';
    reviews.forEach((r) => {
      const li = document.createElement('li');
      li.innerHTML = `<div>${r.question}</div>
        <div class="${r.ok ? 'ok' : 'no'}">Your answer: ${r.chosen}</div>
        <div>Correct answer: <strong>${r.correct}</strong></div>`;
      reviewList.appendChild(li);
    });
  }

  function startQuiz(){
    // Read desired duration
    const val = parseInt(durationInput.value, 10);
    perQuestionSeconds = Number.isFinite(val) && val >= 5 ? val : 15;

    // Prepare state
    questions = window.QUIZ_QUESTIONS.slice();
    // Optionally shuffle questions and options (keeping correct index aligned)
    questions = shuffle(questions).map(q => {
      const indices = q.options.map((_, i) => i);
      shuffle(indices);
      const newOptions = indices.map(i => q.options[i]);
      const newAnswerIndex = indices.indexOf(q.answerIndex);
      return { question: q.question, options: newOptions, answerIndex: newAnswerIndex };
    });

    current = 0;
    score = 0;
    reviews.length = 0;

    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');

    renderQuestion();
  }

  function restartQuiz(){
    // Go back to start screen for a fresh run
    if (timerId) { clearInterval(timerId); timerId = null; }
    startScreen.classList.remove('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    timerEl.textContent = '';
    progressEl.textContent = '';
    durationInput.focus();
  }

  // Wire up events
  startBtn.addEventListener('click', startQuiz);
  nextBtn.addEventListener('click', nextQuestion);
  restartBtn.addEventListener('click', restartQuiz);

  // Keyboard shortcuts for accessibility: 1..9 choose options, Enter = Next
  document.addEventListener('keydown', (e) => {
    if (!quizScreen.classList.contains('hidden')){
      const num = parseInt(e.key, 10);
      if (Number.isFinite(num)){
        const idx = num - 1;
        const btn = optionsEl.querySelectorAll('button.option')[idx];
        if (btn && !btn.disabled) btn.click();
      }
      if (e.key === 'Enter' && !nextBtn.disabled){
        nextBtn.click();
      }
    }
  });
})();