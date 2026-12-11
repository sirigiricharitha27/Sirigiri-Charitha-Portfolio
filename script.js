(() => {
  "use strict";

  console.info("Portfolio script loaded successfully.");

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const projectsGrid = document.getElementById("projectsGrid");
  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const projectCount = document.querySelector(".project-count");
  const themeToggle = document.getElementById("themeToggle");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark", isDark);
    if (themeToggle) {
      themeToggle.textContent = isDark ? "☀ Light mode" : "☾ Dark mode";
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  } catch (error) {
    console.warn("Theme preference could not be read from localStorage.", error);
  }
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch (error) {
        console.warn("Theme preference could not be saved.", error);
      }
    });
  }

  const projects = [
    { title:"HEBAP-FDS", description:"An IEEE ICNCCom 2026 research project proposing a Hybrid Explainable Behavioral-Aware Privacy-Preserving Fraud Detection System (HEBAP-FDS), combining behavioral anomaly profiling, asynchronous federated learning, adversarial defense and explainable AI.", tags:["Python","Federated Learning","XAI"], link:"https://github.com/sirigiricharitha27/HEBAP-FDS", categories:["research"], type:"RESEARCH | IEEE ICNCCom 2026", artClass:"art-circuit", art:'<span>HEBAP</span><i></i><b></b>' },
    { title:"LifeLoop AI", description:"A consent-first AI caregiving assistant designed for proactive, privacy-aware family support and contextual care coordination.", tags:["Python","SQLite","MCP","Amazon Bedrock"], link:"https://github.com/sirigiricharitha27/LifeLoop-AI", categories:["software","ai","security"], type:"AI | CARE TECHNOLOGY", artClass:"art-life", art:'<span class="life-orbit">*</span><span class="life-word">LifeLoop</span>' },
    { title:"ScamShield – Advanced", description:"A security-focused application for analysing suspicious content and presenting supporting evidence through a web interface.", tags:["Python","Flask","SQLite","JavaScript","OpenCV","ReportLab"], link:"https://github.com/sirigiricharitha27/ScamShield-Advanced", categories:["software","security"], type:"CYBERSECURITY | WEB APP", artClass:"art-shield", art:'<span>SCAM<span>SHIELD</span></span><i></i>' },
    { title:"VoiceShield AI", description:"An AI-focused voice application with multilingual interface considerations and supporting backend, frontend and testing components.", tags:["Python","Flask","React","SQLite","Gnani Prisma","Groq"], link:"https://github.com/sirigiricharitha27/VoiceShield-AI", categories:["software","ai"], type:"AI | VOICE INTERFACE", artClass:"art-voice", art:'<div class="sound-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span>VOICE / SHIELD</span>' },
    { title:"PrepPilot AI", description:"An AI-assisted preparation platform designed to support structured learning and interview or assessment readiness.", tags:["Node.js","JavaScript","HTML/CSS","BharatCode AI"], link:"https://github.com/sirigiricharitha27/PrepPilot-AI", categories:["software"], type:"PRODUCTIVITY | WEB APP", artClass:"art-prep", art:'<span class="prep-symbol">P<span>+</span></span><span>PREPPILOT</span>' },
    { title:"LIFEGRID AI", description:"An AI-oriented project exploring connected digital workflows and intelligent assistance.", tags:["Python","Flask","SQLite","JavaScript","BharatCode AI"], link:"https://github.com/sirigiricharitha27/LIFEGRID-AI", categories:["software","ai"], type:"AI | DIGITAL SOLUTIONS", artClass:"art-grid", art:'<div class="grid-mark">L<span>G</span></div><span>LIFEGRID AI</span>' },
    { title:"Skin Cancer Detection", description:"A deep-learning project exploring skin lesion image classification using CNN-based approaches and computer vision.", tags:["Python","TensorFlow","Keras","CNN","Flask","MySQL"], link:"https://github.com/sirigiricharitha27/Skin-Cancer-Detection", categories:["ai"], type:"MACHINE LEARNING", artClass:"art-skin", art:'<div class="skin-rings"><i></i><i></i><i></i></div><span>SKIN / AI</span>' },
    { title:"ScamSathi", description:"A project focused on helping users recognise and understand potential online scams through a security-oriented digital experience.", tags:["Python","Flask","SQLite","Bootstrap","ReportLab"], link:"https://github.com/sirigiricharitha27/ScamSathi_Project", categories:["software","security"], type:"CYBERSECURITY | AWARENESS", artClass:"art-shield", art:'<span>SCAM<span>SATHI</span></span><i></i>' },
    { title:"HandoverIQ", description:"A project focused on making handovers and information continuity more organised through a digital workflow.", tags:["Python","FastAPI","GitHub REST API","JavaScript"], link:"https://github.com/sirigiricharitha27/HandoverIQ", categories:["software"], type:"SOFTWARE | WORKFLOW", artClass:"art-handover", art:'<span class="handover-icon"></span><span>HANDOVER IQ</span>' }
  ];

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    })[character]);
  }

  function createProjectCard(project, index) {
    const tags = project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("");
    return `
      <article class="project-card" data-category="${escapeHTML(project.categories.join(" "))}">
        <div class="project-top">
          <span class="project-type">${escapeHTML(project.type)}</span>
          <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
        </div>
        <div class="project-art ${escapeHTML(project.artClass)}">${project.art}</div>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <div class="project-tags">${tags}</div>
        <a class="project-link" href="${escapeHTML(project.link)}" target="_blank" rel="noopener noreferrer">View repository <span>-&gt;</span></a>
      </article>`;
  }

  function renderProjects(filter = "all") {
    if (!projectsGrid || !projectCount) return;
    const visibleProjects = projects.filter(project =>
      filter === "all" || project.categories.includes(filter)
    );
    projectsGrid.innerHTML = visibleProjects.map((project, index) => createProjectCard(project, index)).join("");
    projectCount.textContent = `${String(visibleProjects.length).padStart(2, "0")} PROJECTS`;
    projectCount.setAttribute("aria-live", "polite");
  }

  if (menuToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      menuToggle.textContent = "☰";
    };
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      menuToggle.textContent = isOpen ? "×" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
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

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const formStatus = document.getElementById("formStatus");
    const fields = [
      { input: document.getElementById("contactName"), error: document.getElementById("nameError"), label: "Name" },
      { input: document.getElementById("contactEmail"), error: document.getElementById("emailError"), label: "Email" },
      { input: document.getElementById("contactMessage"), error: document.getElementById("messageError"), label: "Message" }
    ];

    function setFieldError(field, message) {
      field.error.textContent = message;
      field.input.setAttribute("aria-invalid", message ? "true" : "false");
    }

    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      let isValid = true;

      fields.forEach(field => setFieldError(field, ""));
      if (formStatus) formStatus.textContent = "";

      const [nameField, emailField, messageField] = fields;
      if (!nameField.input.value.trim()) {
        setFieldError(nameField, "Please enter your name.");
        isValid = false;
      }
      const emailValue = emailField.input.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailValue) {
        setFieldError(emailField, "Please enter your email address.");
        isValid = false;
      } else if (!emailPattern.test(emailValue)) {
        setFieldError(emailField, "Please enter a valid email address.");
        isValid = false;
      }
      if (!messageField.input.value.trim()) {
        setFieldError(messageField, "Please enter a message.");
        isValid = false;
      } else if (messageField.input.value.trim().length < 20) {
        setFieldError(messageField, "Your message must be at least 20 characters.");
        isValid = false;
      }

      if (!isValid) {
        const firstInvalid = fields.find(field => field.input.getAttribute("aria-invalid") === "true");
        if (firstInvalid) firstInvalid.input.focus();
        if (formStatus) formStatus.textContent = "Please correct the highlighted fields and try again.";
        return;
      }

      contactForm.reset();
      fields.forEach(field => {
        setFieldError(field, "");
        field.input.removeAttribute("aria-invalid");
      });
      if (formStatus) formStatus.textContent = "Thank you! Your form was validated successfully. This demo does not send an email yet.";
    });
  }

  renderProjects();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  document.documentElement.classList.add("js-ready");
})();