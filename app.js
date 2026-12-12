// 1. Register Service Worker for PWA Offline Support
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => console.log("Service Worker registered:", reg.scope))
      .catch((err) => console.error("Service Worker registration failed:", err));
  });
}

// 2. PWA Install Prompt Handler
let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove("d-none");
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add("d-none");
});

// 3. Online / Offline Status Indicator
const offlineStatus = document.getElementById("offlineStatus");
function updateNetworkStatus() {
  if (navigator.onLine) {
    offlineStatus.textContent = "Status: Online & Ready";
    offlineStatus.className = "small mt-3 text-info mb-0";
  } else {
    offlineStatus.textContent = "Status: Offline Mode (Cached Content Active)";
    offlineStatus.className = "small mt-3 text-warning mb-0";
  }
}
window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);
updateNetworkStatus();

// 4. Interactive Readiness Checklist
const checkboxes = document.querySelectorAll(".prep-check");
const progressBar = document.getElementById("checklistProgress");
const resetBtn = document.getElementById("resetChecklistBtn");

function updateChecklist() {
  const checkedCount = document.querySelectorAll(".prep-check:checked").length;
  const percent = Math.round((checkedCount / checkboxes.length) * 100);
  progressBar.style.width = percent + "%";
  progressBar.textContent = percent + "%";
}

checkboxes.forEach((box) => box.addEventListener("change", updateChecklist));
resetBtn.addEventListener("click", () => {
  checkboxes.forEach((box) => (box.checked = false));
  updateChecklist();
});

// 5. Interactive Quiz
const quizForm = document.getElementById("quizForm");
const quizFeedback = document.getElementById("quizFeedback");

quizForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const a1 = document.getElementById("q1").value;
  const a2 = document.getElementById("q2").value;
  const a3 = document.getElementById("q3").value;

  let score = 0;
  if (a1 === "index.html") score++;
  if (a2 === "settings") score++;
  if (a3 === "root") score++;

  if (score === 3) {
    quizFeedback.textContent = "3/3 Correct! You are ready to deploy your site on GitHub Pages.";
    quizFeedback.className = "mt-3 fw-semibold text-success";
  } else {
    quizFeedback.textContent = `You scored ${score}/3. Double-check the Tutorial steps above and try again!`;
    quizFeedback.className = "mt-3 fw-semibold text-danger";
  }
});