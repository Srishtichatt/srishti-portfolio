/**
 * Portfolio interactions: render content, flip card, counters,
 * scroll progress, magnetic buttons, nav highlighting.
 */
(function () {
  "use strict";

  const data = PORTFOLIO;

  /* ---- Render content ---- */
  function renderHero() {
    document.querySelector(".hero-name").textContent = data.hero.name;
    document.querySelector(".hero-title").textContent = data.hero.title;
    document.querySelector(".chef-notes").textContent = data.hero.chefNotes;

    const statsEl = document.querySelector(".hero-stats");
    statsEl.innerHTML = data.hero.stats
      .map(
        (s) => `
        <div class="stat-box">
          <span class="stat-value">${s.value}${s.suffix}</span>
          <span class="stat-label">${s.label}</span>
        </div>`
      )
      .join("");
  }

  function renderAbout() {
    const cards = [
      { title: "Who I am", text: data.about.whoIAm },
      { title: "Values", text: data.about.values },
      { title: "Interests", text: data.about.interests },
    ];

    document.querySelector(".about-grid").innerHTML = cards
      .map(
        (c) => `
        <article class="about-card">
          <h3>${c.title}</h3>
          <p>${c.text}</p>
        </article>`
      )
      .join("");
  }

  function renderMetrics() {
    document.querySelector(".metrics-grid").innerHTML = data.metrics
      .map(
        (m, i) => `
        <div class="metric-item" data-target="${m.value}" data-suffix="${m.suffix}" data-index="${i}">
          <span class="metric-icon">${m.icon}</span>
          <span class="metric-value" data-index="${i}">0${m.suffix}</span>
          <span class="metric-label">${m.label}</span>
        </div>`
      )
      .join("");
  }

  function createProjectCard(project) {
    return `
      <article class="gallery-card">
        <div class="gallery-card-header">
          <h3>${project.title}</h3>
          <p class="gallery-meta">${project.org} · ${project.period}</p>
        </div>
        <div class="gallery-tags">
          ${project.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
        <p>${project.description}</p>
        <ul class="gallery-highlights">
          ${project.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </article>`;
  }

  function renderGallery() {
    document.querySelector(".gallery-grid").innerHTML = data.gallery
      .map(createProjectCard)
      .join("");
  }

  function renderTimeline() {
    document.querySelector(".timeline-list").innerHTML = data.timeline
      .map(
        (t) => `
        <article class="timeline-item">
          <p class="timeline-date">${t.date}</p>
          <h3>${t.title}</h3>
          <p class="timeline-org">${t.org}</p>
          <p class="timeline-detail">${t.detail}</p>
        </article>`
      )
      .join("");

    document.getElementById("technical-skills").innerHTML = data.skills.technical
      .map((s) => `<li>${s}</li>`)
      .join("");

    document.getElementById("certifications").innerHTML = data.skills.certifications
      .map((s) => `<li>${s}</li>`)
      .join("");
  }

  function renderContact() {
    document.getElementById("email-link").href = `mailto:${data.site.email}`;
    document.getElementById("email-link").textContent = "Get in Touch";
    document.getElementById("linkedin-link").href = data.site.linkedin;
    document.querySelector(".serve-location").textContent = data.site.location;
    document.getElementById("year").textContent = new Date().getFullYear();
    document.title = `${data.site.title} | Portfolio`;
  }

  /* ---- Flip card ---- */
  function initFlipCard() {
    const card = document.querySelector(".hero-card");
    if (!card) return;

    const toggle = () => card.classList.toggle("flipped");

    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  }

  /* ---- Scroll progress ---- */
  function initScrollProgress() {
    const bar = document.querySelector(".scroll-progress");
    if (!bar) return;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = `${pct}%`;
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---- Counter animation ---- */
  function animateCounter(el, target, suffix, duration) {
    const start = performance.now();
    const from = 0;

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (target - from) * eased);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  function initCounters() {
    const items = document.querySelectorAll(".metric-item");
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const item = entry.target;
          const target = parseInt(item.dataset.target, 10);
          const suffix = item.dataset.suffix || "";
          const valueEl = item.querySelector(".metric-value");
          animateCounter(valueEl, target, suffix, 1400);
          observer.unobserve(item);
        });
      },
      { threshold: 0.3 }
    );

    items.forEach((item) => observer.observe(item));
  }

  /* ---- Magnetic buttons ---- */
  function initMagnetic() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });

      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* ---- Parallax shapes ---- */
  function initParallax() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const shapes = document.querySelectorAll(".shape");
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        shapes.forEach((shape, i) => {
          const speed = 0.03 + i * 0.015;
          shape.style.transform = `translateY(${y * speed}px)`;
        });
      },
      { passive: true }
    );
  }

  /* ---- Active nav on scroll ---- */
  function initNavHighlight() {
    const sections = document.querySelectorAll("section[id]");
    const links = document.querySelectorAll(".nav-link");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          links.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
  }

  /* ---- Mobile nav toggle ---- */
  function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });

    nav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Init ---- */
  function init() {
    renderHero();
    renderAbout();
    renderMetrics();
    renderGallery();
    renderTimeline();
    renderContact();
    initFlipCard();
    initScrollProgress();
    initCounters();
    initMagnetic();
    initParallax();
    initNavHighlight();
    initMobileNav();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
