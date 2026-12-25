/* ══════════════════════════════════════════════════════════════
   Shivam Mishra – Portfolio (Static HTML Version)
   ══════════════════════════════════════════════════════════════ */

// ─── DATA ────────────────────────────────────────────────────
const ABOUT_TEXT = "I am a Java Full Stack Engineer specializing in building scalable enterprise applications using Java, Spring Boot, Microservices, and Angular. Experienced in RESTful API development, distributed systems integration, and data-driven platforms using relational databases and Elasticsearch. Skilled in Docker, Kubernetes, and AI service integration with a strong focus on clean, maintainable code and collaborative development.";

const SKILL_CATEGORIES = [
  { title:"Languages & Core Frameworks", icon:"code-2", skills:["Java","Spring Boot","JPA","Hibernate","Python","JavaScript","TypeScript"], color:"blue" },
  { title:"Architecture & APIs", icon:"layout-template", skills:["REST APIs","GraphQL","Microservices"], color:"purple" },
  { title:"DevOps & Containerization", icon:"server", skills:["Docker","Kubernetes","AWS", "Maven"], color:"cyan" },
  { title:"Databases & Caching", icon:"database", skills:["MySQL","PostgreSQL","Redis"], color:"green" },
  { title:"Search & Data Processing", icon:"search", skills:["Elasticsearch","ETL Pipelines","i18N","Log4j"], color:"pink" },
  { title:"Frontend UI", icon:"monitor", skills:["Angular","HTML5","CSS3","Handlebars.js","jQuery","Ajax","JSP"], color:"yellow" },
  { title:"Developer Tools", icon:"terminal", skills:["Git","VS Code","IntelliJ","Eclipse","Visual Studio"], color:"blue" },
  { title:"AI-Assisted Development", icon:"cpu", skills:["GitHub Copilot","ChatGPT","Cursor","Claude Code"], color:"purple" }
];

const EXPERIENCES = [
  {
    role:"Senior Java Developer", company:"Digital Wave Technologies Pvt Ltd",
    period:"May 2021 – Dec 2026", location:"Remote",
    description:"Worked at Digital Wave across three subsidiaries, building SaaS products for retail, CPG, and grocery companies. The two main products were the ONE Platform and the Enterprise PIM (Product Information Management).",
    highlights:[
      "Wrote Spring Boot with REST and GraphQL APIs; used MySQL, PostgreSQL, and Hibernate for persistence and Redis for caching.",
      "Added Elasticsearch for catalog search and wrote ETL jobs for large product datasets.",
      "Built Angular screens for product data entry, workflow configuration, and dashboards.",
      "Containerized services with Docker and deployed them on Kubernetes."
    ],
    children:[
      { role:"", company:"CynoData InfoSoft Pvt Ltd.", period:"Apr 2025 – Dec 2026" },
      { role:"", company:"EnPointe Pvt Ltd.", period:"Apr 2024 – Mar 2025" },
      { role:"", company:"PlumSlice Labs Pvt Ltd.", period:"May 2021 – Mar 2024" }
    ]
  },
  {
    role:"Junior Java Developer", company:"EliteEvince Technologies Pvt Ltd",
    period:"Feb 2018 – Apr 2021", location:"Ahmedabad, India",
    description:"First full-time role. Worked on backend and frontend features for ERP, trading, and property management applications, taking tasks from requirement to production.",
    highlights:[
      "Built a Property Management ERP for real estate management and analytics with a public-facing website.",
      "Developed the UK Gunroom trading portal where dealers and clients buy/sell guns with invoice and payment handling.",
      "Built employee, website orders, accounts, inventory, and sales modules on a Spring ZK and MyBatis stack.",
      "Wrote Jasper Reports for invoices, order summaries, and operational reports."
    ]
  }
];

const PROJECTS = [
  {
    title:"ONE Platform – Unified AI-Native Enterprise Solution",
    description:"A SaaS tool that gives retail and CPG companies a single place for product, pricing, and supply chain data. The platform covers master data management (MDM), product experience (PXM), and planning modules — delivering operational efficiency and faster time-to-market.",
    tech:["Spring Boot","Hibernate","Angular","MySQL","PostgreSQL","Python","ETL","Kubernetes","Docker","GraphQL"]
  },
  {
    title:"Enterprise Product Information Management (PIM)",
    description:"An enterprise-grade, cloud-native, API-first SaaS solution for centralizing, managing, enriching, and publishing product data. Replaces spreadsheet and email chaos with one managed place for SKUs, vendors, brands, and publishing across digital and print channels — with workflow and data governance.",
    tech:["Spring Boot","Hibernate","Angular","Elasticsearch","i18N","Handlebars.js","Log4j","MySQL","Redis"]
  },
  {
    title:"Property Management System",
    description:"An ERP for real estate property management and analytics, including a public-facing website describing the organization, team, and their services.",
    tech:["Spring Boot","Hibernate","Tomcat","jQuery","Ajax","CSS","HTML","MySQL"]
  },
  {
    title:"UK Gunroom Portal",
    description:"An online portal for dealers and clients to buy and sell guns. Invoices and payments are fully managed inside the portal.",
    tech:["J2EE","JSP","Servlet","Spring MVC","Hibernate","jQuery","Ajax","Jasper Reports","Spring REST","Log4j","Tomcat","MySQL"]
  },
  {
    title:"Farm Management ERP",
    description:"An online ERP for farm management. Manages employees, website orders, accounts, inventory, and sales operations.",
    tech:["J2EE","Spring ZK","MyBatis","Maven","ZUL","jQuery","Ajax","CSS","Jasper Reports","Log4j","Tomcat","MySQL"]
  }
];

const EDUCATION = [
  { degree:"Master of Computer Applications (M.C.A.)", school:"Gujarat Technology University, Ahmedabad", year:"2017", score:"72%" },
  { degree:"Bachelor of Computer Applications (B.C.A.)", school:"Gujarat Technology University, Ahmedabad", year:"2015", score:"61%" },
  { degree:"Higher Secondary Certificate (H.S.C.)", school:"G.S.H.E.B, Ahmedabad", year:"2012", score:"57%" },
  { degree:"Secondary School Certificate (S.S.C.)", school:"G.S.E.B, Ahmedabad", year:"2010", score:"60%" }
];

// ─── PRELOADER ───────────────────────────────────────────────
window.addEventListener("load", () => {
  setTimeout(() => {
    const pre = document.getElementById("preloader");
    if (!pre) return;
    pre.classList.add("fade-out");
    setTimeout(() => pre.style.display = "none", 500);
  }, 1500);
});

// ─── FOOTER YEAR ─────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const y = document.getElementById("footer-year");
  if (y) y.textContent = new Date().getFullYear();
});

// ─── INIT ON DOM READY ──────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();
  initTypewriter();
  initAboutWords();
  renderSkills();
  renderTimeline();
  renderProjects();
  renderEducation();
  initThreeBackground();
  initCustomCursor();
  initNavbar();
  initAudioPlayer();
  initBackToTop();
  initScrollAnimations();
});

// ─── TYPEWRITER ──────────────────────────────────────────────
function initTypewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;
  const phrases = [
    "Java Full Stack Engineer",
    "Spring Boot & Microservices",
    "Angular & TypeScript",
    "Cloud-Native Developer"
  ];
  let phraseIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        return setTimeout(tick, 1800);
      }
      setTimeout(tick, 70);
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        return setTimeout(tick, 300);
      }
      setTimeout(tick, 35);
    }
  }
  tick();
}

// ─── ABOUT WORDS ─────────────────────────────────────────────
function initAboutWords() {
  const container = document.getElementById("about-text");
  if (!container) return;
  ABOUT_TEXT.split(" ").forEach((w, i) => {
    const span = document.createElement("span");
    span.className = "about-word";
    span.textContent = w;
    span.style.transitionDelay = (i * 0.04) + "s";
    container.appendChild(span);
  });
}

// ─── SKILLS ──────────────────────────────────────────────────
function renderSkills() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;
  SKILL_CATEGORIES.forEach((cat, idx) => {
    const card = document.createElement("div");
    card.className = "skill-card glass";
    card.dataset.color = cat.color;
    card.style.transitionDelay = (idx * 0.08) + "s";
    card.innerHTML = `
      <div class="card-gradient"></div>
      <div class="skill-card-inner">
        <div class="skill-icon-box"><i data-lucide="${cat.icon}"></i></div>
        <h3 class="skill-card-title">${cat.title}</h3>
        <div class="skill-tags">${cat.skills.map(s => `<span class="skill-tag">${s}</span>`).join("")}</div>
      </div>`;
    grid.appendChild(card);
  });
  if (window.lucide) lucide.createIcons();
}

// ─── TIMELINE ────────────────────────────────────────────────
function renderTimeline() {
  const tl = document.getElementById("timeline");
  if (!tl) return;
  EXPERIENCES.forEach((exp, idx) => {
    const item = document.createElement("div");
    item.className = "timeline-item";
    let childrenHTML = "";
    if (exp.children) {
      childrenHTML = `<div class="timeline-children">${exp.children.map(c => `
        <div class="child-item">
          <div class="child-dot"></div>
          <span class="child-period">${c.period}</span>
          <h5 class="child-role">${c.role}</h5>
          <h6 class="child-company">${c.company}</h6>
        </div>`).join("")}</div>`;
    }
    const highlightsHTML = exp.highlights
      ? `<ul class="timeline-highlights">${exp.highlights.map(h => `<li>${h}</li>`).join("")}</ul>`
      : "";
    item.innerHTML = `
      <div class="timeline-dot"><i data-lucide="briefcase"></i></div>
      <div class="timeline-content" style="transition-delay:${idx * 0.1}s">
        <div class="timeline-card glass">
          <span class="timeline-period">${exp.period}</span>
          <h3 class="timeline-role">${exp.role}</h3>
          <h4 class="timeline-company ${exp.children ? 'parent' : 'single'}">
            ${exp.company}
            ${exp.location ? `<span class="timeline-location">${exp.location}</span>` : ""}
          </h4>
          ${exp.description ? `<p class="timeline-desc">${exp.description}</p>` : ""}
          ${highlightsHTML}
          ${childrenHTML}
        </div>
      </div>`;
    tl.appendChild(item);
  });
  if (window.lucide) lucide.createIcons();
}

// ─── PROJECTS ────────────────────────────────────────────────
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  PROJECTS.forEach((proj, idx) => {
    const card = document.createElement("div");
    card.className = "project-card glass";
    card.style.transitionDelay = ((idx % 3) * 0.1) + "s";
    const linkHTML = proj.link
      ? `<a href="${proj.link}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View project"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></a>`
      : "";
    card.innerHTML = `
      <div class="project-card-body">
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.description}</p>
        <div class="project-tech">${proj.tech.map(t => `<span>${t}</span>`).join("")}</div>
        ${linkHTML ? `<div class="project-links">${linkHTML}</div>` : ""}
      </div>`;
    grid.appendChild(card);
  });
}

// ─── EDUCATION ───────────────────────────────────────────────
function renderEducation() {
  const grid = document.getElementById("education-grid");
  if (!grid) return;
  EDUCATION.forEach((edu, idx) => {
    const card = document.createElement("div");
    card.className = "education-card glass";
    card.style.transitionDelay = (idx * 0.08) + "s";
    card.innerHTML = `
      <div class="edu-icon-wrap"><i data-lucide="graduation-cap"></i></div>
      <div class="edu-body">
        <h3 class="edu-degree">${edu.degree}</h3>
        <p class="edu-school">${edu.school}</p>
        <div class="edu-meta">
          <span class="edu-year"><i data-lucide="calendar"></i>${edu.year}</span>
          <span class="edu-score"><i data-lucide="award"></i>${edu.score}</span>
        </div>
      </div>`;
    grid.appendChild(card);
  });
  if (window.lucide) lucide.createIcons();
}

// ─── THREE.JS BACKGROUND ────────────────────────────────────
function initThreeBackground() {
  const mount = document.getElementById("three-bg");
  if (!mount || typeof THREE === "undefined") return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 10, 30);
  camera.rotation.x = -0.4;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  mount.insertBefore(renderer.domElement, mount.firstChild);
  const geometry = new THREE.PlaneGeometry(100, 100, 60, 60);
  const material = new THREE.MeshBasicMaterial({ color: 0x00ffff, wireframe: true, transparent: true, opacity: 0.2 });
  const plane = new THREE.Mesh(geometry, material);
  plane.rotation.x = -Math.PI / 2;
  scene.add(plane);
  let mouseX = 0, mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();
    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, (Math.sin(x * 0.3 + time) + Math.cos(y * 0.3 + time)) * 1.5);
    }
    pos.needsUpdate = true;
    camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
    camera.position.y += (10 + mouseY * 2 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
  animate();
  window.addEventListener("resize", () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });
}

// ─── CUSTOM CURSOR ───────────────────────────────────────────
function initCustomCursor() {
  if (window.matchMedia("(hover: none)").matches) return;
  const wrapper = document.getElementById("custom-cursor");
  if (!wrapper) return;
  const dot = wrapper.querySelector(".cursor-dot");
  const ring = wrapper.querySelector(".cursor-ring");
  document.addEventListener("mousemove", (e) => {
    dot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    ring.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`;
  });
  const addHoverListeners = () => {
    document.querySelectorAll('a, button, input, textarea, select, [role="button"]').forEach(el => {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = "1";
      el.addEventListener("mouseenter", () => wrapper.classList.add("hovered"));
      el.addEventListener("mouseleave", () => wrapper.classList.remove("hovered"));
    });
  };
  addHoverListeners();
  new MutationObserver(addHoverListeners).observe(document.body, { childList: true, subtree: true });
}

// ─── NAVBAR ──────────────────────────────────────────────────
function initNavbar() {
  const nav = document.getElementById("navbar");
  const links = document.querySelectorAll(".nav-link, .mobile-link, .btn[data-section], a[data-section]");
  const toggle = document.getElementById("mobile-toggle");
  const menu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("menu-icon");
  const closeIcon = document.getElementById("close-icon");
  const logoLink = document.getElementById("nav-logo-link");
  const backdrop = document.getElementById("mobile-backdrop");

  if (!nav) return;

  // Scroll state
  const updateNav = () => {
    nav.classList.toggle("scrolled", window.scrollY > 50);
    // Active section
    const sections = ["about","skills","experience","projects","education","contact"];
    let current = "";
    sections.forEach(s => {
      const el = document.getElementById(s);
      if (el && window.scrollY >= el.offsetTop - 200) current = s;
    });
    document.querySelectorAll(".nav-link, .mobile-link").forEach(l => {
      l.classList.toggle("active", l.dataset.section === current);
    });
  };
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  const closeMenu = () => {
    menu.classList.add("hidden");
    if (backdrop) backdrop.classList.add("hidden");
    document.body.classList.remove("menu-open");
    menuIcon.style.display = "";
    closeIcon.style.display = "none";
    toggle.setAttribute("aria-expanded", "false");
  };
  const openMenu = () => {
    menu.classList.remove("hidden");
    if (backdrop) backdrop.classList.remove("hidden");
    document.body.classList.add("menu-open");
    menuIcon.style.display = "none";
    closeIcon.style.display = "";
    toggle.setAttribute("aria-expanded", "true");
  };

  // Smooth scroll helper
  const smoothScroll = (targetId) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const offset = 80;
    const target = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      if (!link.dataset.section) return;
      e.preventDefault();
      smoothScroll(link.dataset.section);
      closeMenu();
    });
  });

  if (logoLink) {
    logoLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      closeMenu();
    });
  }

  // Mobile toggle
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const isHidden = menu.classList.contains("hidden");
      if (isHidden) openMenu(); else closeMenu();
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", closeMenu);
  }

  // Close menu when window grows beyond mobile breakpoint
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 900) closeMenu();
  });

  // Escape closes
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

// ─── AUDIO PLAYER ────────────────────────────────────────────
function initAudioPlayer() {
  const btn = document.getElementById("audio-toggle");
  if (!btn) return;
  const iconOff = document.getElementById("audio-icon-off");
  const iconOn = document.getElementById("audio-icon-on");
  let audio = null, playing = false;
  btn.addEventListener("click", () => {
    if (!audio) {
      audio = new Audio("bg-music.mp3");
      audio.loop = true;
      audio.volume = 0.3;
    }
    if (playing) {
      audio.pause();
      playing = false;
      iconOff.style.display = "";
      iconOn.style.display = "none";
    } else {
      audio.play().then(() => {
        playing = true;
        iconOff.style.display = "none";
        iconOn.style.display = "";
      }).catch(() => {});
    }
  });
}

// ─── BACK TO TOP ─────────────────────────────────────────────
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 500);
    btn.classList.toggle("hidden", window.scrollY <= 500);
  }, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ─── SCROLL ANIMATIONS (IntersectionObserver) ────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1, rootMargin: "-50px" });

  document.querySelectorAll(".anim-section").forEach(el => observer.observe(el));
  document.querySelectorAll(".about-word").forEach(el => observer.observe(el));
  document.querySelectorAll(".skill-card").forEach(el => observer.observe(el));
  document.querySelectorAll(".timeline-content").forEach(el => observer.observe(el));
  document.querySelectorAll(".child-item").forEach(el => observer.observe(el));
  document.querySelectorAll(".project-card").forEach(el => observer.observe(el));
  document.querySelectorAll(".education-card").forEach(el => observer.observe(el));
}
