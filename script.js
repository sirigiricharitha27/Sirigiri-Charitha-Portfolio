const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-button");
const projectCount = document.querySelector(".project-count");

// Project content lives in this array. Add or edit projects here; the HTML cards
// are generated automatically by renderProjects().
const projects = [
  {
    title: "HEBAP-FDS",
    description: "A hybrid explainable, behavioral-aware and privacy-preserving fraud detection framework combining behavioral anomaly profiling, asynchronous federated learning, adversarial defense and explainable AI.",
    tags: ["Python", "Federated Learning", "XAI"],
    link: "https://github.com/sirigiricharitha27/HEBAP-FDS",
    categories: ["research", "security", "ai"],
    type: "RESEARCH | FRAUD DETECTION",
    artClass: "art-circuit",
    art: '<span>HEBAP</span><i></i><b></b>'
  },
  {
    title: "LifeLoop AI",
    description: "A consent-first AI caregiving assistant designed for proactive, privacy-aware family support and contextual care coordination.",
    tags: ["Python", "AI", "Flask"],
    link: "https://github.com/sirigiricharitha27/LifeLoop-AI",
    categories: ["software", "ai", "security"],
    type: "AI | CARE TECHNOLOGY",
    artClass: "art-life",
    art: '<span class="life-orbit">*</span><span class="life-word">LifeLoop</span>'
  },
  {
    title: "ScamShield Advanced",
    description: "A security-focused application concept for analysing suspicious content and presenting supporting evidence through a web interface.",
    tags: ["Python", "Flask", "Security"],
    link: "https://github.com/sirigiricharitha27/ScamShield-Advanced",
    categories: ["software", "security"],
    type: "CYBERSECURITY | WEB APP",
    artClass: "art-shield",
    art: '<span>SCAM<span>SHIELD</span></span><i></i>'
  },
  {
    title: "VoiceShield AI",
    description: "An AI-focused voice application project with multilingual interface considerations and supporting backend, frontend and testing components.",
    tags: ["Python", "AI", "Web"],
    link: "https://github.com/sirigiricharitha27/VoiceShield-AI",
    categories: ["software", "ai"],
    type: "AI | VOICE INTERFACE",
    artClass: "art-voice",
    art: '<div class="sound-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span>VOICE / SHIELD</span>'
  },
  {
    title: "PrepPilot AI",
    description: "An AI-assisted preparation platform concept designed to support structured learning and interview or assessment readiness.",
    tags: ["Web Development", "AI"],
    link: "https://github.com/sirigiricharitha27/PrepPilot-AI",
    categories: ["software"],
    type: "PRODUCTIVITY | WEB APP",
    artClass: "art-prep",
    art: '<span class="prep-symbol">P<span>+</span></span><span>PREPPILOT</span>'
  },
  {
    title: "LIFEGRID AI",
    description: "An AI-oriented project exploring connected digital workflows and intelligent assistance.",
    tags: ["AI", "Application Development"],
    link: "https://github.com/sirigiricharitha27/LIFEGRID-AI",
    categories: ["software", "ai"],
    type: "AI | DIGITAL SOLUTIONS",
    artClass: "art-grid",
    art: '<div class="grid-mark">L<span>G</span></div><span>LIFEGRID AI</span>'
  },
  {
    title: "Skin Cancer Detection",
    description: "A deep-learning project exploring skin lesion image classification using CNN-based approaches and computer vision.",
    tags: ["Python", "TensorFlow", "OpenCV"],
    link: "https://github.com/sirigiricharitha27/Skin-Cancer-Detection",
    categories: ["ai"],
    type: "MACHINE LEARNING",
    artClass: "art-skin",
    art: '<div class="skin-rings"><i></i><i></i><i></i></div><span>SKIN / AI</span>'
  },
  {
    title: "ScamSathi",
    description: "A project focused on helping users recognise and understand potential online scams through a security-oriented digital experience.",
    tags: ["Cybersecurity", "Web"],
    link: "https://github.com/sirigiricharitha27/ScamSathi_Project",
    categories: ["software", "security"],
    type: "CYBERSECURITY | AWARENESS",
    artClass: "art-shield",
    art: '<span>SCAM<span>SATHI</span></span><i></i>'
  },
  {
    title: "HandoverIQ",
    description: "A project focused on making handovers and information continuity more organised through a digital workflow.",
    tags: ["Software Development", "Web"],
    link: "https://github.com/sirigiricharitha27/HandoverIQ",
    categories: ["software"],
    type: "SOFTWARE | WORKFLOW",
    artClass: "art-handover",
    art: '<span class="handover-icon"></span><span>HANDOVER IQ</span>'
  }
];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function createProjectCard(project, index) {
  const categories = project.categories.join(" ");
  const tags = project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("");

  return `
    <article class="project-card${index === 0 ? " featured" : ""}" data-category="${escapeHTML(categories)}">
      <div class="project-top">
        <span class="project-type">${escapeHTML(project.type)}</span>
        <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="project-art ${escapeHTML(project.artClass)}">${project.art}</div>
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.description)}</p>
      <div class="project-tags">${tags}</div>
      <a class="project-link" href="${escapeHTML(project.link)}" target="_blank" rel="noreferrer">
        View repository <span>-&gt;</span>
      </a>
    </article>
  `;
}

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter((project) =>
    filter === "all" || project.categories.includes(filter)
  );

  projectsGrid.innerHTML = visibleProjects.map(createProjectCard).join("");
  projectCount.textContent = `${String(visibleProjects.length).padStart(2, "0")} PROJECTS`;
}

menuToggle.textContent = "☰";
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderProjects(button.dataset.filter);
  });
});

renderProjects();
document.getElementById("year").textContent = new Date().getFullYear();
