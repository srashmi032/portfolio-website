/*
  Renders siteContent (from content.js) into the DOM and wires up
  the small interactions (nav highlighting, scroll reveals, animated
  stat bars). You shouldn't need to edit this file to update content —
  see content.js instead.
*/

document.addEventListener("DOMContentLoaded", () => {
  renderMeta();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderTimeline();
  renderContact();
  renderFooter();

  addCorners();
  setupNavHighlight();
  setupRevealOnScroll();
  setupSkillBarAnimation();
});

function renderMeta() {
  document.title = siteContent.meta.pageTitle;
}

function renderHero() {
  const { eyebrow, name, role, tagline, ctaLabel } = siteContent.hero;
  document.getElementById("hero-eyebrow").textContent = eyebrow;
  document.getElementById("hero-name").textContent = name;
  document.getElementById("hero-role").textContent = role;
  document.getElementById("hero-tagline").textContent = tagline;
  document.getElementById("hero-cta").textContent = ctaLabel;
}

function renderAbout() {
  const { portraitInitial, levelLabel, className, bio, stats } = siteContent.about;
  document.getElementById("about-portrait").textContent = portraitInitial;
  document.getElementById("about-level").textContent = levelLabel;
  document.getElementById("about-class").textContent = className;
  document.getElementById("about-bio").textContent = bio.replace(/\s+/g, " ").trim();

  const statsEl = document.getElementById("about-stats");
  statsEl.innerHTML = stats
    .map(
      (s) => `
      <div class="stat-block">
        <span class="stat-block__value">${escapeHtml(s.value)}</span>
        <span class="stat-block__label">${escapeHtml(s.label)}</span>
      </div>`
    )
    .join("");
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = siteContent.skills
    .map(
      (group) => `
      <div class="skill-card">
        <h3>${escapeHtml(group.category)}</h3>
        ${group.items
          .map(
            (item) => `
          <div class="skill-row">
            <div class="skill-row__label">
              <span>${escapeHtml(item.name)}</span>
              <span>${item.level}%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-bar__fill" data-level="${item.level}"></div>
            </div>
          </div>`
          )
          .join("")}
      </div>`
    )
    .join("");
}

function renderProjects() {
  const log = document.getElementById("quest-log");
  log.innerHTML = siteContent.projects
    .map(
      (p) => `
      <div class="quest-card reveal">
        <div>
          <h3 class="quest-card__title">${escapeHtml(p.title)}</h3>
          <div class="quest-card__tags">
            ${p.tags.map((t) => `<span class="quest-card__tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <p class="quest-card__desc">${escapeHtml(p.description)}</p>
          <div class="quest-card__links">
            ${p.demoLink ? `<a href="${escapeAttr(p.demoLink)}" target="_blank" rel="noopener">View Demo</a>` : ""}
            ${p.codeLink ? `<a href="${escapeAttr(p.codeLink)}" target="_blank" rel="noopener">Source</a>` : ""}
          </div>
        </div>
        <div class="quest-card__meta">
          <span class="quest-card__difficulty">${escapeHtml(p.difficulty)}</span>
        </div>
      </div>`
    )
    .join("");
}

function renderTimeline() {
  const track = document.getElementById("timeline-track");
  track.innerHTML = siteContent.timeline
    .map(
      (t) => `
      <div class="timeline-item reveal">
        <div class="timeline-item__year">${escapeHtml(t.year)}</div>
        <div class="timeline-item__title">${escapeHtml(t.title)}</div>
        <div class="timeline-item__desc">${escapeHtml(t.description)}</div>
      </div>`
    )
    .join("");
}

function renderContact() {
  const { heading, subtext, email, links } = siteContent.contact;
  document.getElementById("contact-heading").textContent = heading;
  document.getElementById("contact-subtext").textContent = subtext;

  const emailBtn = document.getElementById("contact-email");
  if (email) {
    emailBtn.textContent = "Send an Email";
    emailBtn.href = `mailto:${email}`;
  } else {
    emailBtn.style.display = "none";
  }

  const linksEl = document.getElementById("contact-links");
  linksEl.innerHTML = links
    .filter((l) => l.url)
    .map((l) => `<a href="${escapeAttr(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`)
    .join("");
}

function renderFooter() {
  document.getElementById("footer-text").textContent = siteContent.footer.text;
}

function addCorners() {
  document.querySelectorAll(".ornate-frame").forEach((frame) => {
    ["tl", "tr", "bl", "br"].forEach((pos) => {
      const span = document.createElement("span");
      span.className = `corner corner--${pos}`;
      frame.appendChild(span);
    });
  });
}

function setupNavHighlight() {
  const links = document.querySelectorAll(".quest-nav__links a");
  const sections = Array.from(links).map((a) =>
    document.getElementById(a.dataset.nav)
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove("active"));
          const active = document.querySelector(
            `.quest-nav__links a[data-nav="${entry.target.id}"]`
          );
          if (active) active.classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((s) => s && observer.observe(s));
}

function setupRevealOnScroll() {
  document
    .querySelectorAll(".ornate-frame, .skill-card, .quest-card, .timeline-item")
    .forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function setupSkillBarAnimation() {
  const bars = document.querySelectorAll(".skill-bar__fill");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          fill.style.width = fill.dataset.level + "%";
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.4 }
  );
  bars.forEach((b) => observer.observe(b));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}
