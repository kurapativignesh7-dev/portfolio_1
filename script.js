const skills = [
  { name: "Python", icon: "fa-brands fa-python" },
  { name: "HTML", icon: "fa-brands fa-html5" },
  { name: "CSS", icon: "fa-brands fa-css3-alt" },
  { name: "JavaScript", icon: "fa-brands fa-js" },
  { name: "ML / AI", icon: "fa-solid fa-brain" },
  { name: "SQL", icon: "fa-solid fa-database" },
  { name: "Django", icon: "fa-solid fa-leaf" },
  { name: "GitHub", icon: "fa-brands fa-github" }
];

function initSkills() {
  const skillsContainer = document.getElementById("skills-container");
  if (!skillsContainer) return;

  // SAFETY: Clear anything inside before adding (prevents doubling)
  skillsContainer.innerHTML = "";

  skills.forEach((skill, index) => {
    const div = document.createElement("div");
    div.className = "skill-card";

    // Stagger the animation timing
    div.style.animationDelay = `${index * 0.15}s`;

    div.innerHTML = `
      <i class="${skill.icon} skill-icon"></i>
      <span class="skill-name">${skill.name}</span>
    `;
    skillsContainer.appendChild(div);
  });
}

// Force the page to start at the top on every load/refresh
window.onbeforeunload = function () {
  window.scrollTo(0, 0);
};

window.addEventListener("load", () => {
  window.scrollTo(0, 0);
  initSkills();   // Run the skills setup
  typeName();     // Run the typing animation
  revealOnScroll(); // Check for scroll positions
});

// ========================= ANIMATIONS & INTERACTION =========================

// 1. Typing Animation
const typingText = document.getElementById("typing-text");
const nameText = "KURAPATI VIGNESH";
let charIndex = 0;

function typeName() {
  if (typingText && charIndex < nameText.length) {
    typingText.textContent += nameText.charAt(charIndex);
    charIndex++;
    setTimeout(typeName, 120);
  }
}

// 2. Scroll Reveal Logic
function revealOnScroll() {
  document.querySelectorAll(".reveal").forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      el.classList.add("active");
    }
  });
}

// 3. Active Navbar Indicator (Floating Taskbar)
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-item");

function updateActiveNav() {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    // pageYOffset works better across different browsers
    if (window.pageYOffset >= sectionTop - 150) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

// ========================= EVENT LISTENERS =========================

window.addEventListener("scroll", () => {
  revealOnScroll();
  updateActiveNav();
});

window.addEventListener("load", () => {
  typeName();
  revealOnScroll(); // Run once to show items already in view
});

// Force scroll to top on refresh
window.onbeforeunload = function () {
  window.scrollTo(0, 0);
};

window.addEventListener("load", () => {
  // Ensuring the browser doesn't try to jump to an anchor (like #skills)
  if (window.location.hash) {
    window.location.hash = "";
  }
  window.scrollTo(0, 0);

  // Initialize your other functions
  initSkills();
  revealOnScroll();
  typeName();
});





function initSkills() {
  const skillsContainer = document.getElementById("skills-container");
  if (!skillsContainer) return;

  skillsContainer.innerHTML = "";

  skills.forEach((skill, index) => {
    const div = document.createElement("div");
    div.className = "skill-card";

    // 0.3s delay between each card ensures they move one-by-one
    // Card 1: 0s, Card 2: 0.3s, Card 3: 0.6s, etc.
    div.style.animationDelay = `${index * 0.3}s`;

    div.innerHTML = `
      <i class="${skill.icon} skill-icon"></i>
      <span class="skill-name">${skill.name}</span>
    `;
    skillsContainer.appendChild(div);
  });
}

// Function to handle menu movement/highlighting
function scrollSpy() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");
  const taskbar = document.querySelector(".taskbar");

  let currentSection = "";

  // 1. Detect which section is in view
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    // We check if the scroll position is within the section (with a 150px offset)
    if (pageYOffset >= sectionTop - 150) {
      currentSection = section.getAttribute("id");
    }
  });

  // 2. Move the 'active' class to the matching link
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(currentSection)) {
      link.classList.add("active");
    }
  });

  // 3. Optional: Add 'scrolled' class to taskbar for visual feedback
  if (window.scrollY > 50) {
    taskbar.classList.add("scrolled");
  } else {
    taskbar.classList.remove("scrolled");
  }
}

// Listen for scroll events
window.addEventListener("scroll", scrollSpy);