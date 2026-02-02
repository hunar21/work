const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const questionCard = document.getElementById("question-card");
const yayCard = document.getElementById("yay-card");
const hearts = document.getElementById("hearts");
const resetBtn = document.getElementById("reset-btn");
const actions = document.getElementById("actions");

const names = ["Prachi"];
const nameEl = document.getElementById("name");
nameEl.textContent = names[0];

function showYay() {
  questionCard.classList.add("hidden");
  yayCard.classList.remove("hidden");
  startHearts();
}

function resetView() {
  yayCard.classList.add("hidden");
  questionCard.classList.remove("hidden");
  hearts.innerHTML = "";
  stopHearts();
}

let heartInterval;
function startHearts() {
  if (heartInterval) return;
  heartInterval = setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "&hearts;";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${3 + Math.random() * 3}s`;
    hearts.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }, 350);
}

function stopHearts() {
  clearInterval(heartInterval);
  heartInterval = null;
}

const noPositions = [
  [0.08, 0.08],
  [0.82, 0.08],
  [0.18, 0.28],
  [0.72, 0.3],
  [0.2, 0.5],
  [0.78, 0.55],
  [0.12, 0.72],
  [0.68, 0.78],
  [0.35, 0.9],
  [0.5, 0.18],
];
let posIndex = 0;

function moveNoButton() {
  const actionsRect = actions.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const padding = 6;
  const maxX = Math.max(0, actionsRect.width - btnRect.width - padding * 2);
  const maxY = Math.max(0, actionsRect.height - btnRect.height - padding * 2);

  const [fx, fy] = noPositions[posIndex];
  posIndex = (posIndex + 1) % noPositions.length;

  const x = padding + fx * maxX;
  const y = padding + fy * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.transform = "";
}

const noPhrases = [
  "Are you sure?",
  "Think again",
  "Pretty please?",
  "Wait...",
  "Give it a chance",
  "Don't be shy",
  "One more time?",
  "Come on...",
  "Just say yes",
  "Last chance?",
  "Be my Valentine?",
  "You have no other option",
];
let moveCount = 0;
function dodge() {
  moveCount += 1;
  const phraseIndex = Math.min(moveCount - 1, noPhrases.length - 1);
  noBtn.textContent = noPhrases[phraseIndex];
  requestAnimationFrame(moveNoButton);
}

noBtn.addEventListener("mouseenter", dodge);
noBtn.addEventListener("click", dodge);
noBtn.addEventListener("touchstart", dodge);

yesBtn.addEventListener("click", showYay);
resetBtn.addEventListener("click", resetView);

window.addEventListener("resize", () => {
  if (!noBtn.style.position) return;
  noBtn.style.position = "";
  noBtn.style.left = "";
  noBtn.style.top = "";
  noBtn.style.transform = "";
});
