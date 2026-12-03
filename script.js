// Mobile Navigation Toggle
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileMenu = document.getElementById("mobileMenu");

hamburgerBtn.addEventListener("click", () => {
  const isOpen = !mobileMenu.hidden;
  mobileMenu.hidden = isOpen;
  hamburgerBtn.setAttribute("aria-expanded", String(!isOpen));
});

document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.hidden = true;
    hamburgerBtn.setAttribute("aria-expanded", "false");
  });
});

// Toast Notification Helper
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

// Copy-to-Clipboard Buttons
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.getAttribute("data-copy");
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied: ${value}`);
    } catch {
      showToast(`Copy manually: ${value}`);
    }
  });
});

// Project Details Modal
const projectData = {
  matdaan: {
    tag: "PROJECT 01 // WEB & SQL",
    title: "MATDAAN: Online Voting Management System",
    tech: "ASP.NET (HTML, CSS, JavaScript) | C# | SQL Server",
    bullets: [
      "Developed a secure online voting system handling 500+ simulated users with real-time vote processing.",
      "Reduced manual voting errors by 90% through automated validation and duplicate vote prevention.",
      "Designed an optimized SQL Server database improving data retrieval speed by 25%.",
      "Implemented role-based authentication (Admin/Voter) ensuring 100% secure access control.",
      "Improved system efficiency by integrating ASP.NET frontend with C# backend for seamless data flow."
    ]
  },
  "teachers-ai": {
    tag: "PROJECT 02 // AI FULL-STACK",
    title: "Teachers Companion AI",
    tech: "React.js | Node.js | Supabase | Google OAuth | LLM Integration",
    bullets: [
      "Developed a full-stack AI-powered web application to assist teachers in generating lesson plans, quizzes, and study materials.",
      "Integrated LLM APIs to dynamically generate subject-specific educational content, reducing manual content creation time by 60%.",
      "Implemented Google OAuth authentication for secure and seamless user login.",
      "Designed and managed a scalable backend using Supabase (PostgreSQL, Auth, Storage) for real-time data handling."
    ]
  }
};

const modal = document.getElementById("projectModal");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalTech = document.getElementById("modalTech");
const modalBullets = document.getElementById("modalBullets");
const closeModalBtn = document.getElementById("closeModalBtn");

function openProjectModal(key) {
  const data = projectData[key];
  if (!data) return;

  modalTag.textContent = data.tag;
  modalTitle.textContent = data.title;
  modalTech.textContent = data.tech;
  modalBullets.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join("");
  modal.hidden = false;
}

function closeProjectModal() {
  modal.hidden = true;
}

document.querySelectorAll(".open-modal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    openProjectModal(btn.getAttribute("data-project"));
  });
});

closeModalBtn.addEventListener("click", closeProjectModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) {
    closeProjectModal();
  }
});

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("nameInput").value.trim();
  const email = document.getElementById("emailInput").value.trim();
  const message = document.getElementById("messageInput").value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill out all fields before sending.";
    return;
  }

  formStatus.textContent = `Thanks, ${name}! Your message is ready — reach me at imran46726.jsr@gmail.com.`;
  showToast("Message validated!");
  contactForm.reset();
});
