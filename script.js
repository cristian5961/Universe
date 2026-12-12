// Coloca aquí el ID del video de YouTube (el texto después de "v=" en la URL).
const YOUTUBE_VIDEO_ID = "MzNduKt0ylU";
const YOUTUBE_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;

const starsLayer = document.getElementById("stars");
for (let i = 0; i < 100; i++) {
  const star = document.createElement("span");
  star.className = "twinkle";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.setProperty("--duration", `${2 + Math.random() * 4}s`);
  star.style.animationDelay = `${Math.random() * 4}s`;
  const size = 1 + Math.random() * 2;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  starsLayer.appendChild(star);
}

const introScreen = document.getElementById("introScreen");
const mainContent = document.getElementById("mainContent");
const enterButton = document.getElementById("enterButton");
const musicStatus = document.getElementById("musicStatus");
const musicToggle = document.getElementById("musicToggle");

function goToYouTube(openInNewTab = true) {
  if (openInNewTab) {
    window.open(YOUTUBE_URL, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = YOUTUBE_URL;
  }
}

enterButton.addEventListener("click", () => {
  introScreen.classList.add("leaving");
  window.setTimeout(() => {
    introScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 550);
});

// Si quieres que el botón de música abra YouTube en lugar de mostrar/ocultar el iframe:
if (musicStatus) {
  musicStatus.textContent = "Escuchar en YouTube";
}
if (musicToggle) {
  musicToggle.setAttribute("aria-label", "Abrir video en YouTube");
  musicToggle.addEventListener("click", () => {
    goToYouTube(true);
  });
}

const modal = document.getElementById("messageModal");
const modalText = document.getElementById("modalText");
document.querySelectorAll(".star-point").forEach((star) => {
  star.addEventListener("click", () => {
    modalText.textContent = star.dataset.message;
    modal.classList.remove("hidden");
    document.getElementById("closeModal").focus();
  });
});
function closeModal() { modal.classList.add("hidden"); }
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("letterButton").addEventListener("click", () => {
  const letter = document.getElementById("letter");
  const button = document.getElementById("letterButton");
  letter.classList.toggle("hidden");
  const isOpen = !letter.classList.contains("hidden");
  button.setAttribute("aria-expanded", String(isOpen));
  button.querySelector(".arrow").textContent = isOpen ? "↑" : "↓";
  if (isOpen) {
    setTimeout(() => letter.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  }
});