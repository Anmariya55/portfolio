// An Mariya Saji — small interactions using plain JavaScript

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the navigation link for the section currently on screen.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Reveal elements as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

// Typing animation in the hero.
const typedRole = document.getElementById("typedRole");
const roles = ["BCA student", "curious learner", "future problem-solver"];
let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];
  typedRole.textContent = currentRole.slice(0, letterIndex);

  if (!deleting && letterIndex < currentRole.length) {
    letterIndex++;
    setTimeout(typeRole, 90);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeRole, 45);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, deleting ? 1100 : 250);
  }
}
typeRole();

// Light / dark theme. The default theme follows the requested navy and orange palette.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
});

// Back-to-top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Reusable information modal for project and certificate placeholders.
const modal = document.getElementById("infoModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");
const modalOk = document.getElementById("modalOk");

function openModal(title, bodyText) {
  modalTitle.textContent = title;
  modalBody.textContent = bodyText;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalClose.focus();
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll(".project-details").forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.project, "Project idea only — this card is not evidence that the project has been completed. After you build it, add a short explanation, technologies used, a screenshot, and your real GitHub repository and live-demo links.");
  });
});
document.querySelectorAll(".certificate-view").forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.title, `Provider: ${button.dataset.provider}. Completion date: ${button.dataset.date}. This is a placeholder. Replace it with the real certificate details and a link or image after completing the course.`);
  });
});
modalClose.addEventListener("click", closeModal);
modalOk.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

// Contact form validation only. No message is sent because this project has no backend.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  if (!name.value.trim() || name.value.trim().length < 2) {
    showFormMessage("Please enter your name (at least 2 characters).", "error");
    name.focus();
    return;
  }
  if (!email.validity.valid || !email.value.trim()) {
    showFormMessage("Please enter a valid email address.", "error");
    email.focus();
    return;
  }
  if (!subject.value.trim()) {
    showFormMessage("Please enter a subject.", "error");
    subject.focus();
    return;
  }
  if (message.value.trim().length < 10) {
    showFormMessage("Please write a message of at least 10 characters.", "error");
    message.focus();
    return;
  }

  showFormMessage("Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.", "success");
});

function showFormMessage(message, type) {
  formNote.textContent = message;
  formNote.className = `form-note ${type}`;
}

// Create a simple downloadable starter resume as a text file.
// Replace the sample contact details before sharing it professionally.
document.getElementById("resumeButton").addEventListener("click", () => {
  const resumeText = `AN MARIYA SAJI
BCA First-Year Student
Jain University, Kochi

PROFILE
First-year BCA student exploring programming, technology and problem-solving.
Currently building foundations through coursework and independent practice.

EDUCATION
Bachelor of Computer Applications (BCA)
Jain University, Kochi
Work-Integrated BCA — Generative AI and Technology Management
Expected graduation: Add expected year

CURRENT LEARNING
Python | Database Management Systems | Computer Science Fundamentals

PROJECTS
Add projects here only after you have built and tested them.

ACHIEVEMENTS & CERTIFICATIONS
Add genuine achievements and completed certificates here.

CONTACT
Email: Replace with your email
GitHub: Replace with your GitHub profile
LinkedIn: Replace with your LinkedIn profile
`;
  const file = new Blob([resumeText], { type: "text/plain" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "An_Mariya_Saji_Starter_Resume.txt";
  link.click();
  URL.revokeObjectURL(url);
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
