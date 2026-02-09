// 💕 CUSTOM NAME
const herName = "Mofiyin"; // change this
document.getElementById("name").textContent = herName;

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let yesScale = 1;
let msgIndex = 0;
let noIsBuried = false;

// Messages for NO button
const messages = [
  "Are you sure? 🥺",
  "Really really sure?",
  "But I’d treat you right 😭",
  "You’re breaking my heart 💔",
  "This is getting serious 😶",
  "Okay wait…",
  "Fine. You win. Yes 💖"
];

// 🔊 Speak whatever text is shown
function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1.15;
  utterance.lang = "en-US";
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

// 💔 NO BUTTON CLICK
noBtn.addEventListener("click", () => {
  // If NO is already buried → YES wins
  if (noIsBuried) {
    goToYes();
    return;
  }

  const message = messages[msgIndex];
  noBtn.textContent = message;
  speak(message);

  // Move NO randomly (early stage only)
  const x = Math.random() * 180 - 90;
  const y = Math.random() * 80 - 40;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  spawnEmoji("🥺");
  spawnEmoji("💔");

  // Grow YES button
  yesScale += 0.25;
  yesBtn.style.transform = `scale(${yesScale})`;

  // FINAL STAGE → YES COVERS NO COMPLETELY
  if (msgIndex === messages.length - 1) {
    noIsBuried = true;

    yesScale = 6; // BIG enough to cover NO
    yesBtn.style.transform = `scale(${yesScale})`;

    yesBtn.textContent = "YES 💖";
    speak("Yes");

    // NO is visually trapped underneath
    noBtn.style.opacity = "0.3";
  } else {
    msgIndex++;
  }
});

// 💖 YES BUTTON
yesBtn.addEventListener("click", () => {
  speak(yesBtn.textContent);
  goToYes();
});

// Shared YES redirect
function goToYes() {
  spawnEmoji("💖");
  spawnEmoji("🥰");
  spawnEmoji("😍");

  setTimeout(() => {
    window.location.href = "yes.html";
  }, 800);
}

// ⏳ COUNTDOWN
function startCountdown() {
  const valentineDate = new Date("February 14, 2026 00:00:00").getTime();

  setInterval(() => {
    const now = new Date().getTime();
    const diff = valentineDate - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    document.getElementById("countdown").textContent =
      `⏳ ${days}d ${hours}h ${minutes}m until Valentine’s Day with you, ${herName} 💖`;
  }, 1000);
}

startCountdown();

// 💫 Emoji effect
function spawnEmoji(emoji) {
  const container = document.getElementById("emoji-container");
  const span = document.createElement("span");
  span.className = "emoji";
  span.textContent = emoji;

  span.style.left = Math.random() * 90 + "%";
  span.style.top = Math.random() * 90 + "%";

  container.appendChild(span);
  setTimeout(() => span.remove(), 1200);
}

// 💫 Floating text effect
function spawnText(text) {
  const container = document.getElementById("emoji-container");

  for (let char of text) {
    const span = document.createElement("span");
    span.className = "emoji"; // reuse the same style for fun
    span.textContent = char;

    span.style.left = Math.random() * 90 + "%";
    span.style.top = Math.random() * 90 + "%";
    span.style.fontSize = "20px";
    span.style.fontWeight = "bold";

    container.appendChild(span);
    setTimeout(() => span.remove(), 2500);
  }

  // Optional: speak it as well
  speak(text);
}

// FINAL STAGE → YES COVERS NO COMPLETELY
if (msgIndex === messages.length - 1) {
  noIsBuried = true;

  yesScale = 6; // BIG enough to cover NO
  yesBtn.style.transform = `scale(${yesScale})`;

  yesBtn.textContent = "YES 💖";
  speak("Yes");

  // NO is visually trapped underneath
  noBtn.style.opacity = "0.3";

  // 🃏 Funny line animated on screen
  spawnText("You were never escaping! 😂");
} else {
  msgIndex++;
}

