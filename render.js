/* ============================================================
   render.js — builds the page from CONTENT, handles EN/FR,
   nav, project tabs, scroll header, reveal-on-scroll.
   ============================================================ */
(function () {
  const C = window.CONTENT;
  let lang = localStorage.getItem("aj_lang") || "en";

  // pick localized value: string|{en,fr}|array
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) && ("en" in v) ? v[lang] : v);
  const el = (id) => document.getElementById(id);

  /* ---------------- NAV ---------------- */
  function renderNav() {
    el("brand").textContent = C.brand;
    el("nav-links").innerHTML =
      C.nav.map((n) => `<a href="#${n.id}">${t(n)}</a>`).join("") +
      `<span class="nav-sep"></span>`;
  }

  /* ---------------- HERO ---------------- */
  function renderHero() {
    el("hero-role").innerHTML = t(C.hero.role);
    el("hero-loc").innerHTML = t(C.hero.loc);
    el("scroll-cue-txt").textContent = t(C.hero.scroll);
  }

  /* ---------------- INTRO ---------------- */
  function renderIntro() {
    el("intro-kicker").textContent = t(C.intro.kicker);
    el("intro-big").innerHTML = t(C.intro.big);
    el("intro-copy").innerHTML = t(C.intro.copy).map((p) => `<p>${p}</p>`).join("");
  }

  /* ---------------- SERVICES ---------------- */
  function renderServices() {
    el("svc-kicker").textContent = t(C.services.kicker);
    el("svc-title").innerHTML = t(C.services.title);
    el("svc-lead").innerHTML = t(C.services.lead);
    el("svc-list").innerHTML = C.services.items
      .map(
        (s, i) => `
        <div class="svc-item reveal">
          <div>
            <div class="svc-num">${String(i + 1).padStart(2, "0")}</div>
            <h3 class="svc-title">${t(s.title)}</h3>
          </div>
          <div>
            <p class="svc-desc">${t(s.desc)}</p>
            <div class="chips">${s.chips.map((c) => `<span class="chip">${c}</span>`).join("")}</div>
          </div>
        </div>`
      )
      .join("");
  }

  /* ---------------- EXPERIENCE (vertical) ---------------- */
  function renderExperience() {
    el("exp-kicker").textContent = t(C.experience.kicker);
    el("exp-title").innerHTML = t(C.experience.title);
    el("exp-list").innerHTML = C.experience.items
      .map(
        (w, i) => `
        <article class="exp-item reveal">
          <div class="exp-visual" data-cursor="">
            <img class="exp-img" src="${w.img}" alt="${w.company}" loading="lazy" />
            <span class="exp-index">${String(i + 1).padStart(2, "0")}</span>
          </div>
          <div class="exp-info">
            <div class="exp-meta">${t(w.meta)} &nbsp;·&nbsp; <b>${t(w.tagline)}</b></div>
            <h3 class="exp-company">${w.company}</h3>
            <div class="exp-role">${t(w.role)}</div>
            <p class="exp-sub">${t(w.sub)}</p>
            <ul class="work-list">${t(w.bullets).map((b) => `<li>${b}</li>`).join("")}</ul>
            <div class="work-tags">${w.tags.map((tg) => `<span class="work-tag">${tg}</span>`).join("")}</div>
          </div>
        </article>`
      )
      .join("");
  }

  /* ---------------- PROJECTS ---------------- */
  function renderProjects() {
    el("proj-kicker").textContent = t(C.projects.kicker);
    el("proj-title").innerHTML = t(C.projects.title);
    el("proj-lead").innerHTML = t(C.projects.lead);
    el("proj-grid").innerHTML = C.projects.items
      .map(
        (p) => `
        <article class="proj-card reveal">
          <div class="proj-visual" data-cursor="">
            <img class="proj-img" src="${p.img}" alt="${t(p.name)}" loading="lazy" />
          </div>
          <div class="proj-body">
            <div class="proj-meta">${t(p.meta)} &nbsp;·&nbsp; <b>${t(p.tagline)}</b></div>
            <h3 class="proj-name">${t(p.name)}</h3>
            <p class="proj-sub">${t(p.sub)}</p>
            <ul class="work-list">${t(p.bullets).map((b) => `<li>${b}</li>`).join("")}</ul>
            <div class="work-tags">${p.tags.map((tg) => `<span class="work-tag">${tg}</span>`).join("")}</div>
          </div>
        </article>`
      )
      .join("");
  }

  /* ---------------- SKILLS ---------------- */
  function renderSkills() {
    el("skills-kicker").innerHTML = t(C.skills.kicker);
    el("skills-title").innerHTML = t(C.skills.title);
    el("skills-grid").innerHTML = C.skills.cols
      .map(
        (col) => `
        <div class="skill-col reveal">
          <h3>${t(col.h)}</h3>
          <ul>${col.items
            .map(
              (it) =>
                `<li><span class="nm">${it.nm}</span><span class="lvl ${it.adv ? "adv" : ""}">${t(it.lvl)}</span></li>`
            )
            .join("")}</ul>
        </div>`
      )
      .join("");
  }

  /* ---------------- ABOUT ---------------- */
  function renderAbout() {
    el("about-kicker").textContent = t(C.about.kicker);
    el("about-title").innerHTML = t(C.about.title);
    el("about-photo-cap").textContent = t(C.about.photoCap);
    el("about-photo").setAttribute("placeholder", t(C.about.photoCap));
    el("about-photo").setAttribute("data-cursor", "");
    el("facts").innerHTML = C.about.facts
      .map(
        (f) => `<div class="fact-row"><div class="fact-k">${t(f.k)}</div><div class="fact-v">${t(f.v)}</div></div>`
      )
      .join("");
    el("about-bio").innerHTML = `
      <div>${t(C.about.bio).map((p) => `<p>${p}</p>`).join("")}</div>
      <div>
        <div class="fact-k" style="margin-bottom:16px">${t(C.about.traitsLabel)}</div>
        <div class="traits">${t(C.about.traits).map((tr) => `<span class="chip">${tr}</span>`).join("")}</div>
      </div>`;
  }

  /* ---------------- PRINCIPLES ---------------- */
  function renderPrinciples() {
    el("prin-kicker").textContent = t(C.principles.kicker);
    el("prin-title").innerHTML = t(C.principles.title);
    el("prin-grid").innerHTML = C.principles.items
      .map(
        (p, i) => `
        <div class="prin reveal ${p.feat ? "feat" : ""}">
          <div class="pn">${String(i + 1).padStart(2, "0")}</div>
          <div class="ghost">${String(i + 1).padStart(2, "0")}</div>
          <h3>${t(p.h)}</h3>
          <p>${t(p.p)}</p>
          <div class="ul"></div>
        </div>`
      )
      .join("");
  }

  /* ---------------- LOOKING FOR ---------------- */
  function renderLooking() {
    el("lf-kicker").textContent = t(C.looking.kicker);
    el("lf-title").innerHTML = t(C.looking.title);
    el("lf-rows").innerHTML = C.looking.rows
      .map(
        (r) => `
        <div class="lf-row reveal">
          <div class="lf-h"><span class="dash"></span><h3>${t(r.h)}</h3></div>
          <p>${t(r.p)}</p>
        </div>`
      )
      .join("");
  }

  /* ---------------- CONTACT ---------------- */
  function renderContact() {
    el("contact-kicker").textContent = t(C.contact.kicker);
    el("contact-big").innerHTML = t(C.contact.big);
    el("contact-links").innerHTML = C.contact.links
      .map(
        (l) =>
          `<a class="clink" href="${l.href}" ${l.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
             <span class="k">${t(l.k)}</span><span class="v">${l.v}</span>
           </a>`
      )
      .join("");
    el("cv-btn").querySelector(".lbl").textContent = t(C.contact.cv);
  }

  /* ---------------- REVEAL ---------------- */
  let io;
  function setupReveal() {
    if (io) io.disconnect();
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
  }

  /* ---------------- RENDER ALL ---------------- */
  function renderAll() {
    document.body.classList.toggle("fr", lang === "fr");
    document.documentElement.lang = lang;
    renderNav();
    renderHero();
    renderIntro();
    renderServices();
    renderExperience();
    renderProjects();
    renderSkills();
    renderAbout();
    renderPrinciples();
    renderLooking();
    renderContact();
    document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("active", b.dataset.l === lang));
    setupReveal();
  }

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    localStorage.setItem("aj_lang", l);
    renderAll();
  }
  window.__setLang = setLang;

  /* ---------------- INIT ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderAll();

    // lang buttons
    document.querySelectorAll(".lang button").forEach((b) =>
      b.addEventListener("click", () => setLang(b.dataset.l))
    );

    // scrolled header
    const nav = document.querySelector("header.nav");
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // mobile menu
    const toggle = document.querySelector(".nav-toggle");
    const links = el("nav-links");
    if (toggle) {
      toggle.addEventListener("click", () => links.classList.toggle("open"));
      links.addEventListener("click", (e) => {
        if (e.target.tagName === "A") links.classList.remove("open");
      });
    }

    // custom VIEW cursor follower
    setupCursor();
  });

  function setupCursor() {
    if (window.matchMedia("(hover: none)").matches) return;
    const cur = document.createElement("div");
    cur.className = "view-cursor";
    document.body.appendChild(cur);
    let x = window.innerWidth / 2, y = window.innerHeight / 2, cx = x, cy = y;
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      cur.style.left = cx + "px";
      cur.style.top = cy + "px";
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener("mousemove", (e) => {
      x = e.clientX; y = e.clientY;
      cur.classList.toggle("over", !!e.target.closest("[data-cursor]"));
    });
  }
})();
