const audio = document.getElementById("myAudio");
const body = document.body;
const startScreen = document.getElementById("start-screen");
const mainCard = document.getElementById("main-card");
const openBtn = document.getElementById("open-btn");

function createConfetti() {
  const confettiCount = 100;
  const colors = ["#f44336", "#e91e63", "#9c27b0", "#673ab7", "#3f51b5", "#2196f3", "#00bcd4", "#009688", "#4caf50", "#ffeb3b", "#ff9800", "#ff5722"]; // Pilihan warna-warni

  for (let i = 0; i < confettiCount; i++) {
    const confettiPiece = document.createElement("div");
    confettiPiece.className = "confetti";

    confettiPiece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    confettiPiece.style.left = Math.random() * 100 + "vw";

    const size = Math.random() * 8 + 4;
    confettiPiece.style.width = size + "px";
    confettiPiece.style.height = size + "px";

    confettiPiece.style.animationDelay = Math.random() * 2 + "s";

    confettiPiece.style.animationDuration = Math.random() * 2 + 3 + "s";

    body.appendChild(confettiPiece);
  }
}

openBtn.addEventListener("click", () => {
  startScreen.style.display = "none";

  mainCard.style.display = "flex";

  audio.play();

  createConfetti();
});

audio.addEventListener("play", () => {
  body.classList.add("play-music");
});

audio.addEventListener("pause", () => {
  body.classList.remove("play-music");
});

audio.addEventListener("ended", () => {
  const allConfetti = document.querySelectorAll(".confetti");

  allConfetti.forEach((kepingan) => {
    kepingan.style.transition = "opacity 2s ease";
    kepingan.style.opacity = "0"; // Ubah menjadi transparan
  });

  setTimeout(() => {
    allConfetti.forEach((kepingan) => {
      kepingan.remove();
    });
  }, 2000);
});
