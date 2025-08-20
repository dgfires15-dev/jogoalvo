const startBtn = document.getElementById('startBtn');
const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const gameOverScreen = document.getElementById('gameOver');
const finalScore = document.getElementById('finalScore');

let score = 0;
let timeLeft = 30;
let gameInterval;
let targetTimeout;

startBtn.addEventListener('click', startGame);

function startGame() {
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  gameOverScreen.classList.add('hidden');
  startBtn.disabled = true;

  spawnTarget();
  gameInterval = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function spawnTarget() {
  // Remover alvo anterior
  const existing = document.querySelector('.target');
  if (existing) {
    existing.remove();
  }

  const target = document.createElement('div');
  target.classList.add('target');

  const maxX = gameArea.clientWidth - 50;
  const maxY = gameArea.clientHeight - 50;
  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);

  target.style.left = `${x}px`;
  target.style.top = `${y}px`;

  target.addEventListener('click', () => {
    score++;
    scoreDisplay.textContent = score;
    spawnTarget();
  });

  gameArea.appendChild(target);

  // Remove o alvo após 1.5s e gera novo
  targetTimeout = setTimeout(() => {
    if (timeLeft > 0) spawnTarget();
  }, 1500);
}

function endGame() {
  clearInterval(gameInterval);
  clearTimeout(targetTimeout);
  const target = document.querySelector('.target');
  if (target) target.remove();
  finalScore.textContent = score;
  gameOverScreen.classList.remove('hidden');
  startBtn.disabled = false;
}
