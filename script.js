const paragraphs = [
  "Typing is a fundamental skill for anyone using computers. Practice often to improve your speed and accuracy.",
  "Learning to type quickly can help you save a lot of time. Make sure to use all your fingers and sit comfortably.",
  "Fast and accurate typing is a useful skill in school, work, and daily life. Consistent practice yields the best results.",
  "Challenge yourself to type this paragraph without looking at the keyboard. Accuracy is just as important as speed.",
  "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet!"
];

const paragraphEl = document.getElementById('paragraph');
const inputEl = document.getElementById('input');
const wpmEl = document.getElementById('wpm');
const accuracyEl = document.getElementById('accuracy');
const restartBtn = document.getElementById('restart');

let startTime = null;
let timerRunning = false;
let currentParagraph = '';
let interval = null;

function loadParagraph() {
  currentParagraph = paragraphs[Math.floor(Math.random() * paragraphs.length)];
  paragraphEl.textContent = currentParagraph;
  inputEl.value = '';
  wpmEl.textContent = '0';
  accuracyEl.textContent = '100';
  timerRunning = false;
  startTime = null;
  if(interval) clearInterval(interval);
}

function calculateStats() {
  if (!timerRunning) return;
  const userInput = inputEl.value;
  const elapsedMinutes = (Date.now() - startTime) / 60000;
  const wordsTyped = userInput.trim().split(/\s+/).length;
  const wpm = Math.round(wordsTyped / (elapsedMinutes || 1e-10));

  // Accuracy calculation
  let correctChars = 0;
  for(let i=0; i<userInput.length; i++) {
    if(userInput[i] === currentParagraph[i]) correctChars++;
  }
  const accuracy = currentParagraph.length === 0 ? 100 : Math.round((correctChars / userInput.length) * 100) || 0;

  wpmEl.textContent = wpm;
  accuracyEl.textContent = accuracy;
}

inputEl.addEventListener('input', () => {
  if (!timerRunning) {
    timerRunning = true;
    startTime = Date.now();
    interval = setInterval(calculateStats, 300);
  }
  calculateStats();

  // End test when paragraph is completed
  if (inputEl.value.length >= currentParagraph.length) {
    clearInterval(interval);
    calculateStats();
    timerRunning = false;
  }
});

restartBtn.addEventListener('click', () => {
  loadParagraph();
});

window.onload = loadParagraph;