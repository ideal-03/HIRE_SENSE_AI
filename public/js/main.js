// ===== HIRESENSE AI – MAIN JS =====

console.log("HireSense AI Loaded ✅");

// ===== FILE UPLOAD DRAG & DROP =====
const dropZone = document.getElementById("dropZone");
const resumeFile = document.getElementById("resumeFile");
const selectedFile = document.getElementById("selectedFile");
const uploadForm = document.getElementById("uploadForm");
const loadingOverlay = document.getElementById("loadingOverlay");
const submitBtn = document.getElementById("submitBtn");

if (dropZone && resumeFile) {
  // Click on drop zone triggers file input
  dropZone.addEventListener("click", (e) => {
    if (e.target.classList.contains("drop-browse-btn")) return;
    resumeFile.click();
  });

  // Drag events
  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("drag-over");
  });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("drag-over"));
  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("drag-over");
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  });

  // File input change
  resumeFile.addEventListener("change", () => {
    if (resumeFile.files[0]) handleFileSelect(resumeFile.files[0]);
  });
}

function handleFileSelect(file) {
  const allowed = [".pdf", ".docx"];
  const ext = "." + file.name.split(".").pop().toLowerCase();
  if (!allowed.includes(ext)) {
    showToast("Only PDF and DOCX files are supported.", "error");
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    showToast("File size must be under 5MB.", "error");
    return;
  }
  // Set file to input
  const dt = new DataTransfer();
  dt.items.add(file);
  if (resumeFile) resumeFile.files = dt.files;

  // Update UI
  if (selectedFile) {
    selectedFile.innerHTML = `✅ ${file.name} (${(file.size / 1024).toFixed(0)} KB)`;
  }
  if (dropZone) {
    dropZone.style.borderColor = "var(--cyan)";
    dropZone.style.background = "rgba(0,212,255,0.04)";
  }
}

// ===== UPLOAD FORM SUBMIT WITH LOADING =====
if (uploadForm) {
  uploadForm.addEventListener("submit", (e) => {
    if (!resumeFile || !resumeFile.files[0]) {
      e.preventDefault();
      showToast("Please select a resume file first.", "error");
      return;
    }
    // Show loading overlay
    if (loadingOverlay) {
      loadingOverlay.classList.add("active");
      animateLoadingSteps();
    }
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Analyzing...";
    }
  });
}

function animateLoadingSteps() {
  const steps = document.querySelectorAll(".loading-step");
  let current = 0;
  steps.forEach(s => s.classList.remove("active"));
  if (steps[0]) steps[0].classList.add("active");

  const interval = setInterval(() => {
    current++;
    if (current < steps.length) {
      steps.forEach(s => s.classList.remove("active"));
      steps[current].classList.add("active");
    } else {
      clearInterval(interval);
    }
  }, 2000);
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = "info") {
  const existing = document.querySelector(".toast-msg");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed; bottom: 28px; right: 28px; z-index: 999;
    padding: 14px 22px; border-radius: 10px;
    font-size: 0.88rem; font-weight: 600;
    background: ${type === "error" ? "rgba(248,113,113,0.15)" : "rgba(0,212,255,0.12)"};
    border: 1px solid ${type === "error" ? "rgba(248,113,113,0.4)" : "rgba(0,212,255,0.3)"};
    color: ${type === "error" ? "#fca5a5" : "var(--cyan)"};
    backdrop-filter: blur(10px);
    animation: toastIn 0.3s ease;
    font-family: 'Inter', sans-serif;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// ===== MOBILE NAV TOGGLE =====
function toggleNav() {
  const navLinks = document.querySelector(".nav-links");
  if (!navLinks) return;
  if (navLinks.style.display === "flex") {
    navLinks.style.display = "";
  } else {
    navLinks.style.display = "flex";
    navLinks.style.flexDirection = "column";
    navLinks.style.position = "absolute";
    navLinks.style.top = "64px";
    navLinks.style.left = "0";
    navLinks.style.right = "0";
    navLinks.style.background = "rgba(6,11,24,0.97)";
    navLinks.style.padding = "20px";
    navLinks.style.borderBottom = "1px solid rgba(255,255,255,0.07)";
    navLinks.style.zIndex = "99";
  }
}

// ===== ANIMATE RESULT PAGE BARS =====
const initResultAnimations = () => {
  // Animate match bars
  const bars = document.querySelectorAll(".match-bar, .mini-bar-fill");
  bars.forEach(bar => {
    const target = bar.style.width;
    bar.style.width = "0%";
    setTimeout(() => { bar.style.width = target; }, 300);
  });

  // Animate ATS score arc
  const arc = document.querySelector(".score-arc");
  if (arc) {
    const target = arc.getAttribute("stroke-dasharray");
    arc.setAttribute("stroke-dasharray", "0 314");
    setTimeout(() => { arc.setAttribute("stroke-dasharray", target); }, 300);
  }
};

if (document.querySelector(".result-main")) {
  window.addEventListener("load", initResultAnimations);
}

// ===== FLASH MESSAGE AUTO-HIDE =====
const flash = document.querySelector(".flash-error, .flash-success");
if (flash) {
  setTimeout(() => {
    flash.style.transition = "opacity 0.5s";
    flash.style.opacity = "0";
    setTimeout(() => flash.remove(), 500);
  }, 4000);
}

// Add toast animation CSS
const style = document.createElement("style");
style.textContent = `
  @keyframes toastIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
