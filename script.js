const questions = [
  {
    text: "What is your birth month?",
    options: ["September","July","October","January","May","April"]
  },
  {
    text: "How well do you handle distance from your partner?",
    options: ["I can't do distance for long","Pretty well","It doesn't matter","I somewhat can"]
  },
  {
    text: "Do you think someone still deserves a chance after being rejected before?",
    options: ["Yes","Absolutely","I would absolutely give another chance","I guess"]
  },
  {
    text: "Do you believe you could meet the right person on AlienStageTycoonRoblox?",
    options: ["Yes","I do","Absolutely","wait how is this so personal.."]
  },
  {
    text: "Do you believe that the second time is the charm?",
    options: ["I do","Yes","Of course",".."]
  }
];

let currentQuestionIndex = 0;
let selectedAnswers = [];

const startButton = document.getElementById('startButton');
const nextButton = document.getElementById('nextButton');
const restartButton = document.getElementById('restartButton');

const introSection = document.querySelector('.intro-section');
const quizSection = document.querySelector('.quiz-section');
const loadingSection = document.querySelector('.loading-section');
const confessionReveal = document.getElementById('confessionReveal');

const userNameInput = document.getElementById('userName');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const currentQuestionEl = document.getElementById('currentQuestion');
const timerCountEl = document.getElementById('timerCount');

startButton.addEventListener('click', startQuiz);
nextButton.addEventListener('click', nextQuestion);
if (restartButton) restartButton.addEventListener('click', resetQuiz);

document.addEventListener('DOMContentLoaded', () => {
  setupInitialState();
  setupConfessionInteractivity();
});

function startQuiz() {
  const name = userNameInput.value.trim();
  if (!name) {
    alert('Please enter your name!');
    return;
  }

  introSection.classList.remove('active');
  quizSection.classList.add('active');
  quizSection.setAttribute('aria-hidden','false');
  introSection.setAttribute('aria-hidden','true');

  currentQuestionIndex = 0;
  selectedAnswers = [];
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentQuestionIndex];
  questionText.textContent = q.text;
  currentQuestionEl.textContent = currentQuestionIndex + 1;

  optionsContainer.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.textContent = opt;
    div.addEventListener('click', () => selectOption(idx, div));

    if (selectedAnswers[currentQuestionIndex] === idx) {
      div.classList.add('selected');
    }
    optionsContainer.appendChild(div);
  });

  nextButton.disabled = selectedAnswers[currentQuestionIndex] === undefined;
}


function selectOption(index, element) {
  selectedAnswers[currentQuestionIndex] = index;

  optionsContainer.querySelectorAll('.option').forEach((el, i) => {
    el.classList.toggle('selected', i === index);
  });
  nextButton.disabled = false;
}


function nextQuestion() {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
  } else {

    showLoading();
  }
}

function showLoading() {
  quizSection.classList.remove('active');
  quizSection.setAttribute('aria-hidden','true');
  loadingSection.classList.add('active');
  loadingSection.setAttribute('aria-hidden','false');

  let timeLeft = 5;
  if (timerCountEl) timerCountEl.textContent = timeLeft;

  const timer = setInterval(() => {
    timeLeft--;
    if (timerCountEl) timerCountEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      loadingSection.classList.remove('active');
      loadingSection.setAttribute('aria-hidden','true');
      showConfession();
    }
  }, 1000);
}

function showConfession() {

  introSection.classList.remove('active');
  quizSection.classList.remove('active');
  loadingSection.classList.remove('active');

  if (!confessionReveal) return;
  confessionReveal.classList.remove('hidden');
  confessionReveal.setAttribute('aria-hidden','false');

  document.body.style.overflow = 'hidden';

  const paragraphs = confessionReveal.querySelectorAll('.confession-paragraph');
  paragraphs.forEach((p, i) => {
    setTimeout(() => p.classList.add('visible'), i * 700 + 200);
  });

  const iconsContainer = confessionReveal.querySelector('.interactive-icons');
  if (iconsContainer) {
    setTimeout(() => iconsContainer.classList.add('visible'), paragraphs.length * 700 + 400);
  }
}

function setupConfessionInteractivity() {
  const iconButtons = document.querySelectorAll('.icon-button');
  const popupContainer = document.getElementById('popupContainer');
  const popupTemplate = document.getElementById('popupTemplate');

  iconButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const iconType = button.dataset.icon;
      const message = popupMessages[iconType];

      const popupClone = popupTemplate.content.cloneNode(true);
      const popup = popupClone.querySelector('.cute-popup');
      popup.dataset.popupId = `popup-${Date.now()}-${Math.random()}`;
      popup.querySelector('.popup-text').textContent = message;

      popupContainer.appendChild(popupClone);

      const newPopup = popupContainer.querySelector(`[data-popup-id="${popup.dataset.popupId}"]`);

      setTimeout(() => newPopup.classList.add('show'), 10);

      const closeBtn = newPopup.querySelector('.popup-close');
      closeBtn.addEventListener('click', () => {
        newPopup.classList.remove('show');
        setTimeout(() => newPopup.remove(), 300);
      });

      setTimeout(() => {
        if (newPopup.parentNode) {
          newPopup.classList.remove('show');
          setTimeout(() => newPopup.remove(), 300);
        }
      }, 5000);
    });
  });
}

function resetQuiz() {

  if (confessionReveal) {
    confessionReveal.classList.add('hidden');
    confessionReveal.setAttribute('aria-hidden','true');

    confessionReveal.querySelectorAll('.confession-paragraph').forEach(p => p.classList.remove('visible'));

    const iconsContainer = confessionReveal.querySelector('.interactive-icons');
    if (iconsContainer) iconsContainer.classList.remove('visible');

    document.getElementById('popupContainer').innerHTML = '';
  }

  document.body.style.overflow = '';


  currentQuestionIndex = 0;
  selectedAnswers = [];
  userNameInput.value = '';

  introSection.classList.add('active');
  introSection.setAttribute('aria-hidden','false');
  quizSection.classList.remove('active');
  loadingSection.classList.remove('active');

  nextButton.disabled = true;
} 

document.addEventListener('DOMContentLoaded', () => {

  introSection.classList.add('active');
  introSection.setAttribute('aria-hidden','false');

  quizSection.classList.remove('active');
  quizSection.setAttribute('aria-hidden','true');

  loadingSection.classList.remove('active');
  loadingSection.setAttribute('aria-hidden','true');

  if (confessionReveal) {
    confessionReveal.classList.add('hidden');
    confessionReveal.setAttribute('aria-hidden','true');
  }
});