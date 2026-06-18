/* ============================================================
   App logic — render, i18n toggle, reveal, nav, form
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.DATA;
  var I18N = window.I18N;
  var lang = localStorage.getItem("aj_lang") || "en";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function pick(o, base) {
    // returns o[base+'Fr'] when lang fr & present, else o[base]
    if (lang === "fr" && o[base + "Fr"] != null) return o[base + "Fr"];
    return o[base];
  }

  /* ---------- render repeatable content ---------- */
  function renderMarquee() {
    var track = $("#marqueeTrack");
    if (!track) return;
    track.innerHTML = "";
    var items = DATA.marquee.concat(DATA.marquee); // duplicate for seamless loop
    items.forEach(function (m) {
      track.appendChild(el("span", "marquee__item", m));
    });
  }

  function renderStats() {
    var g = $("#statsGrid");
    g.innerHTML = "";
    DATA.stats.forEach(function (s, i) {
      var d = el("div", "stat reveal" + (i % 4 ? " d" + (i % 4) : ""));
      d.innerHTML =
        '<div class="stat__num">' + s.num + (s.unit ? '<span class="unit">' + s.unit + "</span>" : "") + "</div>" +
        '<div class="stat__label">' + pick(s, "en") + "</div>";
      // label uses en/fr keys directly
      d.querySelector(".stat__label").textContent = lang === "fr" ? s.fr : s.en;
      g.appendChild(d);
    });
  }

  function renderSkills() {
    var g = $("#skillsGrid");
    g.innerHTML = "";
    DATA.skills.forEach(function (s, i) {
      var card = el("div", "skillcat reveal" + (i % 3 ? " d" + (i % 3) : ""));
      var leadTags = s.lead.map(function (t) { return '<span class="tag lead">' + t + "</span>"; }).join("");
      var tags = s.items.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("");
      card.innerHTML =
        '<div class="skillcat__head"><span class="skillcat__idx">' + s.idx + '</span>' +
        '<span class="skillcat__name">' + s.name + "</span></div>" +
        '<div class="skillcat__list">' + leadTags + tags + "</div>";
      g.appendChild(card);
    });
  }

  function renderExperience() {
    var wrap = $("#expList");
    wrap.innerHTML = "";
    DATA.experience.forEach(function (x) {
      var item = el("div", "exp__item reveal");
      var points = x.points.map(function (p) { return "<li>" + (lang === "fr" ? p.fr : p.en) + "</li>"; }).join("");
      var tags = x.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("");
      item.innerHTML =
        '<div class="exp__head">' +
          '<div class="exp__when">' + pick(x, "when") + '<span class="exp__loc">' + pick(x, "loc") + "</span></div>" +
        "</div>" +
        "<div>" +
          '<h3 class="exp__role">' + pick(x, "role") + "</h3>" +
          '<div class="exp__co">' + x.co + ' <span class="ctx">— ' + pick(x, "ctx") + "</span></div>" +
          '<ul class="exp__points">' + points + "</ul>" +
          '<div class="exp__tags">' + tags + "</div>" +
        "</div>";
      wrap.appendChild(item);
    });
  }

  function renderProjects() {
    var g = $("#projGrid");
    g.innerHTML = "";
    DATA.projects.forEach(function (p, i) {
      var card = el("article", "proj reveal" + (i % 2 ? " d1" : ""));
      var tags = p.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("");
      card.innerHTML =
        '<div class="proj__visual"><span class="ph">' + p.ph + '</span><span class="proj__metric">' + p.metric + "</span></div>" +
        '<div class="proj__body">' +
          '<span class="proj__kicker">' + p.kicker + "</span>" +
          '<h3 class="proj__title">' + pick(p, "title") + "</h3>" +
          '<p class="proj__desc">' + (lang === "fr" ? p.descFr : p.desc) + "</p>" +
          '<div class="proj__tags">' + tags + "</div>" +
        "</div>";
      g.appendChild(card);
    });
  }

  function renderServices() {
    var g = $("#svcGrid");
    g.innerHTML = "";
    DATA.services.forEach(function (s) {
      var card = el("div", "svc reveal");
      var list = s.list.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("");
      card.innerHTML =
        '<span class="svc__idx">' + s.idx + "</span>" +
        '<h3 class="svc__title">' + pick(s, "title") + "</h3>" +
        '<p class="svc__desc">' + (lang === "fr" ? s.descFr : s.desc) + "</p>" +
        '<div class="svc__list">' + list + "</div>";
      g.appendChild(card);
    });
  }

  function renderEducation() {
    var g = $("#eduList");
    g.innerHTML = "";
    DATA.education.forEach(function (e2) {
      var meta = (lang === "fr" ? e2.metaFr : e2.meta).map(function (m) { return "<span>" + m + "</span>"; }).join("");
      var item = el("div", "edu__item reveal");
      item.innerHTML =
        '<h4 class="edu__deg">' + pick(e2, "deg") + "</h4>" +
        '<div class="edu__school">' + e2.school + "</div>" +
        '<div class="edu__meta">' + meta + '<span>· ' + pick(e2, "note") + "</span></div>";
      g.appendChild(item);
    });

    var c = $("#certList");
    c.innerHTML = "";
    DATA.certs.forEach(function (ct) {
      var item = el("div", "cert__item reveal");
      item.innerHTML = '<span class="cert__name">' + ct.name + '</span><span class="cert__by">' + ct.by + "</span>";
      c.appendChild(item);
    });

    var l = $("#langList");
    l.innerHTML = "";
    DATA.languages.forEach(function (lg) {
      var row = el("div", "lang-row");
      row.innerHTML =
        '<span class="ln">' + pick(lg, "ln") + "</span>" +
        '<span class="bar"><span style="width:' + lg.pct + '%"></span></span>' +
        '<span class="lv">' + pick(lg, "lv") + "</span>";
      l.appendChild(row);
    });
  }

  function renderQuotes() {
    var g = $("#quotesGrid");
    g.innerHTML = "";
    DATA.quotes.forEach(function (q) {
      var card = el("figure", "quote reveal");
      card.innerHTML =
        '<div class="quote__mark">\u201C</div>' +
        '<blockquote class="quote__text">' + (lang === "fr" ? q.textFr : q.text) + "</blockquote>" +
        '<figcaption class="quote__who">' +
          '<span class="quote__av">' + q.av + "</span>" +
          "<span><span class=\"quote__name\">" + q.name + '</span><br><span class="quote__title">' + pick(q, "title") + "</span></span>" +
        "</figcaption>";
      g.appendChild(card);
    });
  }

  /* ---------- i18n for static strings ---------- */
  function applyStatic() {
    var dict = I18N[lang];
    $$("[data-i18n]").forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (dict[k] == null) return;
      if (n.hasAttribute("data-i18n-html")) n.innerHTML = dict[k];
      else n.textContent = dict[k];
    });
    $$("[data-i18n-ph]").forEach(function (n) {
      var k = n.getAttribute("data-i18n-ph");
      if (dict[k] != null) n.setAttribute("placeholder", dict[k]);
    });
    document.documentElement.lang = lang;
  }

  function renderAll() {
    applyStatic();
    renderMarquee();
    renderStats();
    renderSkills();
    renderExperience();
    renderProjects();
    renderServices();
    renderEducation();
    renderQuotes();
    observeReveals();
  }

  /* ---------- language toggle ---------- */
  function setLang(next) {
    lang = next;
    localStorage.setItem("aj_lang", lang);
    $$(".lang button").forEach(function (b) { b.classList.toggle("active", b.dataset.lang === lang); });
    renderAll();
  }

  /* ---------- reveal on scroll ---------- */
  var io;
  function observeReveals() {
    if (io) io.disconnect();
    var els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e2) { e2.classList.add("in"); }); return; }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e2) { io.observe(e2); });
  }

  /* ---------- nav scroll state + active link ---------- */
  function initNav() {
    var nav = $(".nav");
    var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // smooth anchor (native smooth-scroll handles it; just close nothing)
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e2) {
        var id = a.getAttribute("href");
        if (id.length > 1) {
          var t = $(id);
          if (t) { e2.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" }); }
        }
      });
    });
  }

  /* ---------- contact form ---------- */
  function initForm() {
    var form = $("#contactForm");
    if (!form) return;
    form.addEventListener("submit", function (e2) {
      e2.preventDefault();
      var dict = I18N[lang];
      var ok = true;
      var name = $("#fName"), email = $("#fEmail"), msg = $("#fMsg");
      function mark(field, valid) {
        field.closest(".field").classList.toggle("err", !valid);
        if (!valid) ok = false;
      }
      mark(name, name.value.trim().length > 1);
      mark(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
      mark(msg, msg.value.trim().length > 4);
      var status = $("#formStatus");
      if (ok) {
        status.textContent = dict["contact.sent"];
        form.reset();
        setTimeout(function () { status.textContent = ""; }, 6000);
      } else {
        status.textContent = "";
      }
    });
    // clear error on input
    $$("#contactForm input, #contactForm textarea").forEach(function (n) {
      n.addEventListener("input", function () { n.closest(".field").classList.remove("err"); });
    });
  }

  /* ---------- year ---------- */
  function initMisc() {
    var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", function () {
    $$(".lang button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.lang === lang);
      b.addEventListener("click", function () { setLang(b.dataset.lang); });
    });
    renderAll();
    initNav();
    initForm();
    initMisc();
  });
})();
