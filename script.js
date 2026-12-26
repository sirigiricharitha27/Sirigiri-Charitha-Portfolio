(() => {
  "use strict";

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const projectsGrid = document.getElementById("projectsGrid");
  const typedRole = document.getElementById("typedRole");
  const sparkleLayer = document.getElementById("sparkleLayer");
  const filterButtons = [...document.querySelectorAll(".filter-button")];

  const roles = ["security at its core", "privacy in mind", "safer digital experiences", "secure ideas into working software"];
  let roleIndex = 0, deleting = true, typePosition = roles[0].length;
  function typeRoles() {
    if (!typedRole || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const current = roles[roleIndex];
    if (deleting) {
      typePosition = Math.max(0, typePosition - 1);
      typedRole.textContent = current.slice(0, typePosition);
      if (!typePosition) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; window.setTimeout(typeRoles, 250); return; }
      window.setTimeout(typeRoles, 42); return;
    }
    const next = roles[roleIndex];
    typePosition = Math.min(next.length, typePosition + 1);
    typedRole.textContent = next.slice(0, typePosition);
    if (typePosition === next.length) { deleting = true; window.setTimeout(typeRoles, 1800); return; }
    window.setTimeout(typeRoles, 78);
  }
  if (typedRole && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.setTimeout(typeRoles, 2300);

  const projects = [
    {
      title: "HEBAP-FDS",
      description: "Research on a Hybrid Explainable Behavioral-Aware Privacy-Preserving Fraud Detection System, exploring behavioral profiling, federated learning, adversarial defense and explainable AI.",
      tags: ["Python", "Federated Learning", "Explainable AI"],
      link: "https://github.com/sirigiricharitha27/HEBAP-FDS",
      categories: ["research", "security", "ai"],
      type: "IEEE ICNCCom 2026 · RESEARCH",
      art: '<span class="art-symbol">⌁</span><span class="art-caption">PRIVACY × AI</span>',
      artClass: "art-research"
    },
    {
      title: "ScamShield Advanced",
      description: "A security-focused application for analysing suspicious content and helping users understand potential online threats through a web interface.",
      tags: ["Python", "Flask", "SQLite", "JavaScript", "OpenCV"],
      link: "https://github.com/sirigiricharitha27/ScamShield-Advanced",
      categories: ["security", "software"],
      type: "CYBERSECURITY · WEB APP",
      art: '<span class="art-word">SCAM<span style="color:#ffc7dc">SHIELD</span></span><span class="art-caption">SAFER DIGITAL LIFE</span>',
      artClass: "art-shield"
    },
    {
      title: "ScamSathi",
      description: "A digital safety project designed to help people recognise and understand potential online scams with accessible, practical information.",
      tags: ["Python", "Flask", "SQLite", "Bootstrap", "ReportLab"],
      link: "https://github.com/sirigiricharitha27/ScamSathi_Project",
      categories: ["security", "software"],
      type: "CYBERSECURITY · AWARENESS",
      art: '<span class="art-symbol">♡</span><span class="art-caption">THINK BEFORE YOU CLICK</span>',
      artClass: "art-shield"
    },
    {
      title: "VoiceShield AI",
      description: "A multilingual voice-focused AI application designed around accessible interactions, with support for Indian languages.",
      tags: ["React", "Gnani Prisma", "Groq", "Prisma"],
      link: "https://github.com/sirigiricharitha27/VoiceShield-AI",
      categories: ["software", "ai"],
      type: "AI · VOICE EXPERIENCE",
      art: '<span class="art-symbol">♫</span><span class="art-caption">VOICE × LANGUAGE</span>',
      artClass: "art-voice"
    },
    {
      title: "LifeLoop AI",
      description: "A consent-first AI caregiving assistant exploring proactive family support and contextual care coordination.",
      tags: ["MCP", "Amazon Bedrock", "AI"],
      link: "https://github.com/sirigiricharitha27/LifeLoop-AI",
      live: "https://lifeloop-ai-ldvb.onrender.com/",
      categories: ["software", "ai"],
      type: "AI · CARE TECHNOLOGY",
      art: '<span class="art-symbol">✿</span><span class="art-caption">CARE, CONNECTED</span>',
      artClass: "art-life"
    },
    {
      title: "LIFEGRID AI",
      description: "An AI-oriented project exploring connected digital workflows and intelligent assistance.",
      tags: ["Python", "Flask", "SQLite", "JavaScript"],
      link: "https://github.com/sirigiricharitha27/LIFEGRID-AI",
      categories: ["software", "ai"],
      type: "AI · DIGITAL SOLUTIONS",
      art: '<span class="art-symbol">▦</span><span class="art-caption">LIFEGRID AI</span>',
      artClass: "art-grid"
    },
    {
      title: "PrepPilot AI",
      description: "An AI-assisted preparation platform designed to support structured learning and interview or assessment readiness.",
      tags: ["Node.js", "JavaScript", "BharatCode AI"],
      link: "https://github.com/sirigiricharitha27/PrepPilot-AI",
      categories: ["software", "ai"],
      type: "PRODUCTIVITY · WEB APP",
      art: '<span class="art-symbol">P+</span><span class="art-caption">PREP WITH PURPOSE</span>',
      artClass: "art-prep"
    },
    {
      title: "HandoverIQ",
      description: "A workflow-focused application exploring clearer handovers and information continuity with GitHub integration.",
      tags: ["FastAPI", "Python", "GitHub REST API"],
      link: "https://github.com/sirigiricharitha27/HandoverIQ",
      categories: ["software"],
      type: "SOFTWARE · WORKFLOW",
      art: '<span class="art-symbol">⇢</span><span class="art-caption">HANDOVER IQ</span>',
      artClass: "art-handover"
    },
    {
      title: "WITNESS",
      description: "An evidence-constrained digital forensic timeline platform that analyses multi-source logs with uncertain clock offsets, derives feasible time intervals using graph-based constraints, and classifies event-order claims as settled, contested, boundary, simultaneous or undecidable. Includes integrity verification, conflict diagnosis and investigation replay.",
      tags: ["Python", "Flask", "Floyd–Warshall", "Bellman–Ford", "JavaScript", "SVG"],
      link: "https://github.com/sirigiricharitha27/WITNESS",
      categories: ["security", "software"],
      type: "DIGITAL FORENSICS · INVESTIGATION PLATFORM",
      art: '<span class="art-symbol">⌛</span><span class="art-caption">EVIDENCE × TIME</span>',
      artClass: "art-research"
    },
    {
      title: "Skin Cancer Detection",
      description: "A machine-learning project exploring skin lesion image classification using a convolutional neural network.",
      tags: ["Python", "TensorFlow", "Keras", "CNN", "MySQL"],
      link: "https://github.com/sirigiricharitha27/Skin-Cancer-Detection",
      categories: ["ai"],
      type: "MACHINE LEARNING",
      art: '<span class="art-symbol">◉</span><span class="art-caption">IMAGE CLASSIFICATION</span>',
      artClass: "art-skin"
    }
  ];

  function safeText(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function projectCard(project, index) {
    const tags = project.tags.map(tag => `<span>${safeText(tag)}</span>`).join("");
    const liveLink = project.live
      ? `<a href="${safeText(project.live)}" target="_blank" rel="noopener noreferrer">live demo ↗</a>`
      : "";
    return `
      <article class="project-card">
        <div class="project-top"><span class="project-type">${safeText(project.type)}</span><span class="project-number">0${index + 1}</span></div>
        <div class="project-art ${safeText(project.artClass)}">${project.art}</div>
        <h3>${safeText(project.title)}</h3>
        <p>${safeText(project.description)}</p>
        <div class="project-tags">${tags}</div>
        <div class="project-links"><a class="project-link" href="${safeText(project.link)}" target="_blank" rel="noopener noreferrer">view project ↗</a>${liveLink}</div>
      </article>`;
  }

  function renderProjects(filter = "all") {
    if (!projectsGrid) return;
    const visible = projects.filter(project => filter === "all" || project.categories.includes(filter));
    projectsGrid.innerHTML = visible.map(projectCard).join("");
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderProjects(button.dataset.filter || "all");
    });
  });

  if (menuToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    };
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      menuToggle.textContent = open ? "×" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  }

  // Small cursor sparkles on fine-pointer devices; no effect on touch screens.
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (sparkleLayer && finePointer && !reducedMotion) {
    let lastSparkle = 0;
    document.addEventListener("pointermove", event => {
      const now = performance.now();
      if (now - lastSparkle < 42) return;
      lastSparkle = now;
      const sparkle = document.createElement("span");
      sparkle.className = "sparkle";
      sparkle.textContent = Math.random() > .5 ? "✦" : "✧";
      sparkle.style.left = event.clientX + "px";
      sparkle.style.top = event.clientY + "px";
      sparkle.style.transform = `translate(-50%,-50%) rotate(${Math.random() * 50 - 25}deg)`;
      sparkleLayer.appendChild(sparkle);
      window.setTimeout(() => sparkle.remove(), 780);
    }, { passive: true });
  }

  // Reveal section content as it enters the viewport.
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealTargets = document.querySelectorAll(".section-intro,.story-quote,.story-copy,.skill-card,.cert-item,.highlight-card,.project-card");
    revealTargets.forEach(element => element.classList.add("reveal"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach(element => observer.observe(element));
    const projectObserver = new MutationObserver(() => {
      projectsGrid.querySelectorAll(".project-card:not(.reveal)").forEach(card => {
        card.classList.add("reveal");
        requestAnimationFrame(() => card.classList.add("visible"));
      });
    });
    if (projectsGrid) projectObserver.observe(projectsGrid, { childList: true });
  }

  renderProjects();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();