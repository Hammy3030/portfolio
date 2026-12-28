/**
 * Portfolio interactive controller
 * Reads window.PORTFOLIO_DATA from data.js and renders the entire page cleanly.
 */

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const state = {
    activeFilter: "all",
    activeModalProject: null,
    activeModalMode: "overview",
  };

  /* ------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------ */
  const $ = (sel) => document.querySelector(sel);

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function isValidExternalUrl(url) {
    if (!url || url === "#" || url.startsWith("#")) return false;
    return /^https?:\/\//i.test(url);
  }

  function buildFigmaEmbedUrl(figmaUrl) {
    if (!isValidExternalUrl(figmaUrl)) return "";
    if (!/figma\.com/i.test(figmaUrl)) return "";
    return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaUrl)}`;
  }

  const icons = {
    arrowUpRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,
    globe: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    figma: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"></path><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"></path><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"></path><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"></path><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"></path></svg>`,
    lock: `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
    code: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  };

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  /* ------------------------------------------------------------------
     Render Profile & Hero
  ------------------------------------------------------------------ */
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.fullName} — Portfolio | ${p.roleTitle}`;

    function renderAvatarInto(el, imgUrl, fallbackText, altText) {
      if (!el) return;
      if (!imgUrl) {
        el.innerHTML = `<span>${escapeHtml(fallbackText)}</span>`;
        return;
      }
      const img = document.createElement("img");
      img.src = imgUrl;
      img.alt = altText;
      img.addEventListener("error", () => {
        el.innerHTML = `<span>${escapeHtml(fallbackText)}</span>`;
      });
      el.innerHTML = "";
      el.appendChild(img);
    }

    const brandMarkEl = $("#brandMark");
    if (p.useAvatarInHeader && p.avatarImage) {
      renderAvatarInto(brandMarkEl, p.avatarImage, p.initials, `โลโก้ของ ${p.fullName}`);
    } else {
      brandMarkEl.textContent = p.initials;
    }

    $("#brandName").textContent = p.fullName;
    $("#brandRoleShort").textContent = p.roleShort;
    $("#availabilityText").textContent = p.availability;

    const headlineEl = $("#heroHeadline");
    headlineEl.innerHTML = escapeHtml(p.headline).replace(/\n/g, "<br />");
    $("#heroSubtitle").textContent = p.subtitle;

    $("#profileFullName").textContent = p.fullName;
    $("#profileTitle").textContent = p.roleTitle;

    renderAvatarInto(
      $("#profileAvatar"),
      p.avatarImage,
      p.initials,
      `รูปโปรไฟล์ของ ${p.fullName}`
    );

    $("#profileFacts").innerHTML = p.facts
      .map(
        (fact) => `
        <div class="fact-row">
          <dt>${escapeHtml(fact.label)}</dt>
          <dd>${escapeHtml(fact.value)}</dd>
        </div>`
      )
      .join("");

    $("#heroSocialLinks").innerHTML = p.socials
      .map(
        (s) => `
        <a href="${escapeHtml(s.url)}" class="social-link" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(s.label)}</span>
          ${icons.arrowUpRight}
        </a>`
      )
      .join("");

    const resumeBtns = [$("#headerResumeBtn"), $("#mobileResumeBtn")];
    resumeBtns.forEach((btn) => {
      if (!btn) return;
      btn.href = p.resumeUrl || "#contact";
      if (!isValidExternalUrl(p.resumeUrl) && !/\.pdf(\?|$)/i.test(String(p.resumeUrl))) {
        btn.removeAttribute("target");
      }
    });

    $("#footerCopy").textContent = `© ${new Date().getFullYear()} ${p.fullName} · Portfolio for Job Application`;
  }

  /* ------------------------------------------------------------------
     Render Senior Project Spotlight
  ------------------------------------------------------------------ */
  function renderSeniorProject() {
    const sp = data.seniorProject;
    const container = $("#seniorProjectCard");

    const metricsHtml = sp.metrics
      .map(
        (m) => `
        <div class="metric-item">
          <span class="metric-value">${escapeHtml(m.value)}</span>
          <span class="metric-label">${escapeHtml(m.label)}</span>
        </div>`
      )
      .join("");

    const stackHtml = sp.stack
      .map((item) => `<span class="tag">${escapeHtml(item)}</span>`)
      .join("");

    const liveBtn = isValidExternalUrl(sp.liveUrl)
      ? `<a href="${escapeHtml(sp.liveUrl)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
          ${icons.globe}
          <span>เข้าชมเว็บจริง</span>
          ${icons.arrowUpRight}
        </a>`
      : `<button type="button" class="btn btn-primary" data-open-modal="senior">
          ${icons.globe}
          <span>ดูตัวอย่างและ Case Study</span>
        </button>`;

    const repoBtn = isValidExternalUrl(sp.repoUrl)
      ? `<a href="${escapeHtml(sp.repoUrl)}" class="btn btn-outline" target="_blank" rel="noopener noreferrer">
          ${icons.code}
          <span>Source Code</span>
        </a>`
      : "";

    container.innerHTML = `
      <div class="senior-visual-pane">
        <div class="showcase-shot" role="button" tabindex="0" data-open-modal="senior" aria-label="เปิดดูรายละเอียด ${escapeHtml(sp.title)}">
          <div class="showcase-screen">
            <img src="${escapeHtml(sp.image)}" alt="ภาพตัวอย่าง ${escapeHtml(sp.title)}" loading="eager" />
          </div>
          <div class="showcase-caption-bar">
            <div class="browser-url">
              ${icons.lock}
              <span>${escapeHtml(sp.displayDomain)}</span>
            </div>
            <span class="caption-hint">คลิกดูรายละเอียด ↗</span>
          </div>
        </div>
      </div>

      <div class="senior-content-pane">
        <div class="live-badge-row">
          <span class="live-badge">
            <span class="dot" aria-hidden="true"></span>
            ${escapeHtml(sp.statusLabel)}
          </span>
          <span class="year-tag">${escapeHtml(sp.year)} · ${escapeHtml(sp.duration)}</span>
        </div>

        <h3 class="senior-title">${escapeHtml(sp.title)}</h3>
        <p class="senior-summary">${escapeHtml(sp.subtitle)}</p>

        <div class="senior-meta-grid">${metricsHtml}</div>
        <div class="tag-list">${stackHtml}</div>

        <div class="senior-actions">
          ${liveBtn}
          <button type="button" class="btn btn-secondary" data-open-modal="senior">
            <span>อ่าน Case Study</span>
          </button>
          ${repoBtn}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------
     Render Figma Filter Tabs & Grid
  ------------------------------------------------------------------ */
  function renderFigmaFilters() {
    const tabsEl = $("#figmaFilterTabs");
    tabsEl.innerHTML = data.figmaFilters
      .map(
        (f) => `
        <button
          type="button"
          role="tab"
          aria-selected="${state.activeFilter === f.key ? "true" : "false"}"
          class="filter-btn ${state.activeFilter === f.key ? "active" : ""}"
          data-filter="${escapeHtml(f.key)}"
        >
          ${escapeHtml(f.label)}
        </button>`
      )
      .join("");
  }

  function renderFigmaProjects() {
    const grid = $("#figmaProjectsGrid");
    const items =
      state.activeFilter === "all"
        ? data.figmaProjects
        : data.figmaProjects.filter((item) => item.category === state.activeFilter);

    grid.innerHTML = items
      .map((item) => {
        const externalFigma = isValidExternalUrl(item.figmaUrl)
          ? `<a href="${escapeHtml(item.figmaUrl)}" class="card-secondary-link" target="_blank" rel="noopener noreferrer">
              <span>Figma</span>
              ${icons.arrowUpRight}
            </a>`
          : `<button type="button" class="card-secondary-link" style="background:none;border:none;padding:0;" data-open-modal="${escapeHtml(item.id)}" data-modal-mode="figma">
              <span>Preview</span>
              ${icons.arrowUpRight}
            </button>`;

        return `
          <article class="project-card">
            <div class="project-thumb" data-open-modal="${escapeHtml(item.id)}" role="button" tabindex="0" aria-label="ดูรายละเอียด ${escapeHtml(item.title)}">
              <img src="${escapeHtml(item.image)}" alt="ภาพตัวอย่างผลงาน ${escapeHtml(item.title)}" loading="lazy" />
              <span class="figma-pill">
                ${icons.figma}
                <span>Figma</span>
              </span>
            </div>
            <div class="project-body">
              <div class="project-meta-line">
                <span class="project-category">${escapeHtml(item.categoryLabel)}</span>
                <span class="mono">${escapeHtml(item.year)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(item.title)}</h3>
              <p class="project-desc">${escapeHtml(item.shortDesc)}</p>
              <div class="project-footer">
                <button type="button" class="card-action-link" data-open-modal="${escapeHtml(item.id)}">
                  <span>ดู Case Study</span>
                  <span aria-hidden="true">→</span>
                </button>
                ${externalFigma}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------
     Render About, Education, Skills & Contact
  ------------------------------------------------------------------ */
  function renderAbout() {
    $("#aboutBio").textContent = data.about.bio;

    $("#educationList").innerHTML = data.about.education
      .map(
        (edu) => `
        <div class="edu-item">
          <div>
            <p class="edu-degree">${escapeHtml(edu.degree)}</p>
            <p class="edu-school">${escapeHtml(edu.school)}</p>
            ${edu.note ? `<p class="edu-note">${escapeHtml(edu.note)}</p>` : ""}
          </div>
          <span class="edu-year">${escapeHtml(edu.year)}</span>
        </div>`
      )
      .join("");

    $("#skillsGroups").innerHTML = data.about.skillGroups
      .map(
        (group) => `
        <div class="skill-group">
          <h4 class="skill-group-title">${escapeHtml(group.title)}</h4>
          <div class="skill-tags">
            ${group.items.map((skill) => `<span class="skill-chip">${escapeHtml(skill)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  function renderContact() {
    $("#contactDesc").textContent = data.contact.desc;
    $("#contactEmailText").textContent = data.profile.email;

    $("#contactLinksRow").innerHTML = data.contact.links
      .map((link) => {
        const external = isValidExternalUrl(link.url);
        return `
          <a
            href="${escapeHtml(link.url)}"
            class="contact-pill-link"
            ${external ? 'target="_blank" rel="noopener noreferrer"' : ""}
          >
            <span>${escapeHtml(link.label)}</span>
            ${external ? icons.arrowUpRight : ""}
          </a>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------
     Modal (Case Study + Live Figma Embed)
  ------------------------------------------------------------------ */
  function findProjectById(id) {
    if (id === "senior") {
      return { ...data.seniorProject, _isSenior: true };
    }
    return data.figmaProjects.find((p) => p.id === id) || null;
  }

  function openProjectModal(projectId, initialMode = "overview") {
    const project = findProjectById(projectId);
    if (!project) return;

    state.activeModalProject = project;
    state.activeModalMode = initialMode;

    const modal = $("#projectModal");
    $("#modalEyebrow").textContent = project._isSenior
      ? project.eyebrow
      : `FIGMA · ${project.categoryLabel}`;
    $("#modalTitle").textContent = project.title;

    const tabsEl = $("#modalModeTabs");
    tabsEl.hidden = project._isSenior && !isValidExternalUrl(project.figmaUrl);

    renderModalContent();

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modalCloseBtn").focus();
  }

  function renderModalContent() {
    const project = state.activeModalProject;
    if (!project) return;

    const mode = state.activeModalMode;
    document.querySelectorAll(".modal-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
    });

    const bodyEl = $("#modalBody");
    const footerEl = $("#modalFooter");

    if (mode === "figma") {
      const embedUrl = buildFigmaEmbedUrl(project.figmaUrl);
      if (embedUrl) {
        bodyEl.innerHTML = `
          <iframe
            class="figma-embed-frame"
            src="${escapeHtml(embedUrl)}"
            allowfullscreen
            title="Figma preview of ${escapeHtml(project.title)}"
          ></iframe>
        `;
      } else {
        bodyEl.innerHTML = `
          <img class="modal-hero-img" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" />
          <div class="figma-placeholder-box">
            <h4>พร้อมรองรับ Live Figma Embed</h4>
            <p>
              วางลิงก์แชร์จาก Figma (เปิดสิทธิ์ <strong>Anyone with the link can view</strong>) ลงในช่อง
              <code>figmaUrl</code> ในไฟล์ <code>data.js</code> หน้าต่างนี้จะแสดงไฟล์ Figma แบบซูมและคลิก Prototype ได้จริงทันที
            </p>
          </div>
        `;
      }
    } else {
      const tools = project._isSenior ? project.stack : project.tools;
      const cs = project.caseStudy;
      bodyEl.innerHTML = `
        <img class="modal-hero-img" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" />

        <div class="case-meta-strip">
          <div>
            <div class="case-meta-label">Role</div>
            <div class="case-meta-value">${escapeHtml(project.role)}</div>
          </div>
          <div>
            <div class="case-meta-label">Duration</div>
            <div class="case-meta-value">${escapeHtml(project.duration)}</div>
          </div>
          <div>
            <div class="case-meta-label">Year</div>
            <div class="case-meta-value">${escapeHtml(project.year)}</div>
          </div>
        </div>

        <div class="tag-list" style="margin-bottom: 20px;">
          ${tools.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>

        <div class="case-sections">
          <div class="case-block">
            <h4>โจทย์และปัญหา (Problem)</h4>
            <p>${escapeHtml(cs.problem)}</p>
          </div>
          <div class="case-block">
            <h4>แนวทางการออกแบบและพัฒนา (Approach)</h4>
            <p>${escapeHtml(cs.approach)}</p>
          </div>
          <div class="case-block">
            <h4>ผลลัพธ์ที่ได้ (Outcome)</h4>
            <p>${escapeHtml(cs.outcome)}</p>
          </div>
          <div class="case-block">
            <h4>สิ่งที่ได้เรียนรู้ (Key Learnings)</h4>
            <p>${escapeHtml(cs.learnings)}</p>
          </div>
        </div>
      `;
    }

    const actions = [];
    if (project._isSenior && isValidExternalUrl(project.liveUrl)) {
      actions.push(
        `<a href="${escapeHtml(project.liveUrl)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">${icons.globe}<span>เข้าชมเว็บจริง</span>${icons.arrowUpRight}</a>`
      );
    }
    if (project._isSenior && isValidExternalUrl(project.repoUrl)) {
      actions.push(
        `<a href="${escapeHtml(project.repoUrl)}" class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer">${icons.code}<span>GitHub</span></a>`
      );
    }
    if (isValidExternalUrl(project.figmaUrl)) {
      actions.push(
        `<a href="${escapeHtml(project.figmaUrl)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">${icons.figma}<span>เปิดใน Figma</span>${icons.arrowUpRight}</a>`
      );
    }
    actions.push(
      `<button type="button" class="btn btn-secondary btn-sm" id="modalFooterClose">ปิดหน้าต่าง</button>`
    );

    footerEl.innerHTML = actions.join("");
    const closeBtn = $("#modalFooterClose");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
  }

  function closeModal() {
    const modal = $("#projectModal");
    modal.hidden = true;
    document.body.style.overflow = "";
    state.activeModalProject = null;
  }

  /* ------------------------------------------------------------------
     Interactions & Observers
  ------------------------------------------------------------------ */
  function bindEvents() {
    // Sticky header border
    const header = $("#siteHeader");
    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // Mobile drawer
    const toggle = $("#mobileMenuToggle");
    const drawer = $("#mobileDrawer");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      drawer.classList.toggle("open", !open);
      drawer.setAttribute("aria-hidden", String(open));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
      });
    });

    // Filter tabs
    $("#figmaFilterTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.activeFilter = btn.dataset.filter;
      renderFigmaFilters();
      renderFigmaProjects();
    });

    // Global delegation for opening project modal
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-modal]");
      if (!trigger) return;
      const projectId = trigger.dataset.openModal;
      const mode = trigger.dataset.modalMode || "overview";
      openProjectModal(projectId, mode);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#projectModal").hidden) {
        closeModal();
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-open-modal][role='button']")) {
        e.preventDefault();
        openProjectModal(e.target.dataset.openModal, e.target.dataset.modalMode || "overview");
      }
    });

    // Modal controls
    $("#modalCloseBtn").addEventListener("click", closeModal);
    $("#projectModal").addEventListener("click", (e) => {
      if (e.target.id === "projectModal") closeModal();
    });
    $("#modalModeTabs").addEventListener("click", (e) => {
      const tab = e.target.closest("[data-mode]");
      if (!tab) return;
      state.activeModalMode = tab.dataset.mode;
      renderModalContent();
    });

    // Copy email
    $("#copyEmailBtn").addEventListener("click", async () => {
      const email = data.profile.email;
      const label = $("#copyEmailLabel");
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      label.textContent = "คัดลอกแล้ว";
      showToast(`คัดลอกอีเมล ${email} เรียบร้อยแล้ว`);
      setTimeout(() => {
        label.textContent = "คัดลอกอีเมล";
      }, 2200);
    });
  }

  function setupRevealAndNavObserver() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      const sections = document.querySelectorAll("main section[id]");
      const navLinks = document.querySelectorAll(".site-nav .nav-link");
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((l) => {
                l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    } else {
      revealEls.forEach((el) => el.classList.add("visible"));
    }
  }

  // Initialize
  renderProfile();
  renderSeniorProject();
  renderFigmaFilters();
  renderFigmaProjects();
  renderAbout();
  renderContact();
  bindEvents();
  setupRevealAndNavObserver();
})();
