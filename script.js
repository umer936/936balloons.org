// Create animated stars
function createStars() {
  const starsContainer = document.getElementById("stars");
  const starCount = 150;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.style.position = "absolute";
    star.style.width = "2px";
    star.style.height = "2px";
    star.style.background = "#fff";
    star.style.borderRadius = "50%";
    star.style.boxShadow = "0 0 " + (Math.random() * 10 + 2) + "px rgba(255,255,255,0.8)";
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    star.style.animation = "twinkle " + (Math.random() * 3 + 2) + "s ease-in-out infinite";
    star.style.animationDelay = Math.random() * 3 + "s";
    starsContainer.appendChild(star);
  }
  const style = document.createElement("style");
  style.textContent = `
    @keyframes twinkle {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 1; }
    }
  `;
  document.head.appendChild(style);
}
// Clickable moon that does fun things
const floatingMoon = document.getElementById("floatingMoon");
let moonClicks = 0;
floatingMoon.addEventListener("click", () => {
  moonClicks++;
  // Create confetti explosion
  createConfetti(window.innerWidth * 0.9, window.innerHeight * 0.15, 30);
  // Change moon emoji randomly
  const moons = ["🌕", "🌝", "🌚", "🌛", "🌜", "🌙"];
  floatingMoon.textContent = moons[Math.floor(Math.random() * moons.length)];
  // Update a stat
  updateStat("prototypes", moonClicks);
  // Play with the villain badge
  const badge = document.querySelector(".villain-badge .badge-text");
  const levels = ["ASPIRING", "NOVICE", "INTERMEDIATE", "ADVANCED", "MASTER", "LEGENDARY"];
  const level = Math.min(Math.floor(moonClicks / 5), levels.length - 1);
  badge.textContent = "VILLAIN LEVEL: " + levels[level];
});
// Confetti system
function createConfetti(x, y, count) {
  const confettiLayer = document.getElementById("confettiLayer");
  const colors = ["#FF006E", "#FB5607", "#FFBE0B", "#3A86FF", "#00F5FF", "#B7FF00"];
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.left = x + "px";
    confetti.style.top = y + "px";
    confetti.style.width = "10px";
    confetti.style.height = "10px";
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0%";
    confetti.style.pointerEvents = "none";
    confetti.style.zIndex = "9999";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const velocity = 5 + Math.random() * 10;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;
    confettiLayer.appendChild(confetti);
    animateConfetti(confetti, vx, vy);
  }
}
function animateConfetti(el, vx, vy) {
  let x = parseFloat(el.style.left);
  let y = parseFloat(el.style.top);
  let opacity = 1;
  let rotation = 0;
  function frame() {
    x += vx;
    y += vy;
    vy += 0.5; // gravity
    opacity -= 0.02;
    rotation += 10;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.opacity = opacity;
    el.style.transform = "rotate(" + rotation + "deg)";
    if (opacity > 0 && y < window.innerHeight + 100) {
      requestAnimationFrame(frame);
    } else {
      el.remove();
    }
  }
  requestAnimationFrame(frame);
}
// Lab notes system
const labNotesContainer = document.getElementById("labNotes");
const addNoteBtn = document.getElementById("addNoteBtn");
const sampleNotes = [
  { text: "Nylon fabric test: Too slippery. Moon escaped.", emoji: "🎈" },
  { text: "Seam attempt #7: Better! Only leaked twice.", emoji: "✂️" },
  { text: "Discovered that cats love attacking prototypes.", emoji: "🐱" },
  { text: "20in moon successfully inflated. Its ALIVE!", emoji: "🎉" },
  { text: "Adhesive test: Hands stuck together for 2 hours.", emoji: "🤝" },
  { text: "Valve research: Way more complicated than expected.", emoji: "🔧" },
  { text: "Moon deflated in meeting. Very awkward.", emoji: "😬" },
  { text: "Ripstop fabric: Name checks out. Promising!", emoji: "💪" },
  { text: "Coworker: Are you building a moon? Me: ...maybe.", emoji: "🌙" },
  { text: "Prototype #3 achieved perfect sphere! For 5 minutes.", emoji: "⏱️" }
];
function createLabNote(note) {
  const noteEl = document.createElement("div");
  noteEl.className = "lab-note";
  noteEl.innerHTML = `
    <div class="note-emoji">${note.emoji}</div>
    <div class="note-text">${note.text}</div>
  `;
  noteEl.style.cssText = `
    background: linear-gradient(135deg, rgba(123, 44, 191, 0.2), rgba(58, 134, 255, 0.2));
    border: 2px solid #00F5FF;
    border-radius: 15px;
    padding: 1rem;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
  `;
  noteEl.addEventListener("mouseenter", () => {
    noteEl.style.transform = "scale(1.05) rotate(" + (Math.random() * 10 - 5) + "deg)";
    noteEl.style.boxShadow = "0 10px 30px rgba(0, 245, 255, 0.3)";
  });
  noteEl.addEventListener("mouseleave", () => {
    noteEl.style.transform = "scale(1) rotate(0deg)";
    noteEl.style.boxShadow = "none";
  });
  noteEl.addEventListener("click", () => {
    createConfetti(noteEl.getBoundingClientRect().left + noteEl.offsetWidth / 2, 
                    noteEl.getBoundingClientRect().top + noteEl.offsetHeight / 2, 15);
    updateStat("failures", parseInt(document.getElementById("failures").textContent) + 1);
  });
  labNotesContainer.appendChild(noteEl);
}
// Load initial notes
sampleNotes.slice(0, 6).forEach(createLabNote);
addNoteBtn.addEventListener("click", () => {
  const remainingNotes = sampleNotes.filter(note => {
    return !Array.from(labNotesContainer.children).some(el => el.textContent.includes(note.text));
  });
  if (remainingNotes.length > 0) {
    const randomNote = remainingNotes[Math.floor(Math.random() * remainingNotes.length)];
    createLabNote(randomNote);
    createConfetti(window.innerWidth / 2, window.innerHeight / 2, 20);
    updateStat("materials", parseInt(document.getElementById("materials").textContent) + 1);
  } else {
    addNoteBtn.textContent = "ALL DISCOVERIES UNLOCKED! 🎉";
    setTimeout(() => {
      addNoteBtn.textContent = "+ ADD DISCOVERY";
    }, 2000);
  }
});
// Stats system
function updateStat(id, value) {
  const el = document.getElementById(id);
  if (el) {
    const oldValue = parseInt(el.textContent) || 0;
    if (value > oldValue) {
      el.style.transform = "scale(1.3)";
      el.style.color = "#FF006E";
      setTimeout(() => {
        el.style.transform = "scale(1)";
        el.style.color = "";
      }, 300);
    }
    el.textContent = value;
  }
}
// Days until Christmas countdown
function updateCountdown() {
  const christmas = new Date(2026, 11, 25); // December 25, 2026
  const now = new Date();
  const diff = christmas - now;
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  updateStat("daysLeft", days);
}
// Initialize
createStars();
updateCountdown();
// Fun random events
setInterval(() => {
  if (Math.random() < 0.1) {
    const randomX = Math.random() * window.innerWidth;
    const randomY = Math.random() * window.innerHeight;
    createConfetti(randomX, randomY, 5);
  }
}, 5000);
// Hover effects on cards
document.querySelectorAll(".briefing-card, .timeline-node, .stat-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    if (Math.random() < 0.3) {
      createConfetti(card.getBoundingClientRect().left + card.offsetWidth / 2,
                      card.getBoundingClientRect().top + card.offsetHeight / 2, 8);
    }
  });
});
// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
document.addEventListener("keydown", (e) => {
  konamiCode.push(e.key);
  konamiCode = konamiCode.slice(-10);
  if (konamiCode.join("") === konamiSequence.join("")) {
    // ULTIMATE MOON MODE
    for (let i = 0; i < 100; i++) {
      setTimeout(() => {
        createConfetti(Math.random() * window.innerWidth, 
                       Math.random() * window.innerHeight, 20);
      }, i * 50);
    }
    updateStat("prototypes", 999);
    updateStat("failures", 0);
    updateStat("materials", 42);
    document.querySelector(".villain-badge .badge-text").textContent = "VILLAIN LEVEL: MOON MASTER 🌕";
  }
});
console.log("🌕 936 Balloons - The Moon Heist Begins 🌕");
console.log("Psst... try clicking the moon. Or the lab notes. Or find the Konami code...");
