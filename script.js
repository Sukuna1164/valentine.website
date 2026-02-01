function goYes() {
  window.location.href = "gifts.html";
}

function goNo() {
  // Mark that NO was clicked once
  localStorage.setItem("saidNoOnce", "true");
  window.location.href = "no.html";
}

function goBack() {
  window.location.href = "index.html";
}

// Make NO button run ONLY after coming back
document.addEventListener("DOMContentLoaded", () => {
  const noBtn = document.querySelector(".no");

  if (localStorage.getItem("saidNoOnce") && noBtn) {
    const runAway = () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 120 - 60;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
};

noBtn.addEventListener("mouseover", runAway);   // laptop
noBtn.addEventListener("touchstart", runAway); // phone
  }
});
function goToGifts() {
  window.location.href = "gifts.html";
}
function goBack() {
  window.location.href = "index.html";
}
function updateGlow(step) {
  const card = document.querySelector(".countdown-card");

  card.classList.remove(
    "glow-5",
    "glow-4",
    "glow-3",
    "glow-2",
    "glow-1"
  );

  card.classList.add(`glow-${step}`);
}
button.addEventListener("click", () => {
  if (step > 1) {
    step--;
    number.innerText = step;
    text.innerText = messages[step];

    updateGlow(step);

    number.classList.remove("heartbeat");
    void number.offsetWidth;
    number.classList.add("heartbeat");
  } else {
    window.location.href = "gifts.html";
  }
});
const flowerContainer = document.querySelector(".flower-shower");
const flowers = ["🌸", "💕", "💖"];

function createFlower() {
  const flower = document.createElement("span");
  flower.classList.add("flower");
  flower.innerText = flowers[Math.floor(Math.random() * flowers.length)];

  flower.style.left = Math.random() * 100 + "vw";
  flower.style.fontSize = Math.random() * 12 + 18 + "px";
  flower.style.animationDuration = Math.random() * 3 + 4 + "s";

  flowerContainer.appendChild(flower);

  setTimeout(() => {
    flower.remove();
  }, 7000);
}

// Create flowers continuously
setInterval(createFlower, 400);
const runBtn = document.querySelector(".run");

runBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * 120 - 60;
  const y = Math.random() * 80 - 40;
  runBtn.style.transform = `translate(${x}px, ${y}px)`;
});
// reveal lines one by one
const lines = document.querySelectorAll(".tease-line");
let index = 0;

function revealLines() {
  if (index < lines.length) {
    lines[index].classList.add("show");
    index++;
    setTimeout(revealLines, 1200);
  }
}
revealLines();

// floating hearts
const heartContainer = document.querySelector(".floating-hearts");
setInterval(() => {
  const heart = document.createElement("span");
  heart.innerText = "💕";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 10 + 10 + "px";
  heartContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 12000);
}, 1200);

function goNext() {
  window.location.href = "memories.html";
}
document.addEventListener("DOMContentLoaded", () => {
  const lines = document.querySelectorAll(".tease-line");

  lines.forEach((line, index) => {
    setTimeout(() => {
      line.classList.add("show");
    }, index * 1200);
  });
});

function goNext() {
  window.location.href = "final.html";
}
document.querySelectorAll('.photo-strip img').forEach(img => {
  img.addEventListener('click', (e) => {
    const rect = img.getBoundingClientRect();

    for (let i = 0; i < 10; i++) {
      const heart = document.createElement('span');
      heart.className = 'heart';
      heart.innerText = '💖';

      // Random spread
      const x = (Math.random() - 0.5) * 80;
      const y = (Math.random() - 1) * 80;

      heart.style.setProperty('--x', `${x}px`);
      heart.style.setProperty('--y', `${y}px`);

      heart.style.left = `${rect.left + rect.width / 2}px`;
      heart.style.top = `${rect.top + rect.height / 2}px`;

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 1200);
    }
  });
});
function goNext() {
  window.location.href = "final.html";
}