/* =================================================================
   site.js — renders every page from the files in /data, in the
   language selected in the header. You should not need to edit this.
   ================================================================= */

(function () {
  "use strict";

  const SEP = " | ";
  const LANGS = ["en", "es"];

  let LANG = (function () {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    return browser === "es" ? "es" : "en";
  })();

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.prototype.slice.call(document.querySelectorAll(sel));

  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  };
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // Interface string.
  function t(key) {
    const table = (typeof I18N !== "undefined" && I18N[LANG]) || {};
    if (table[key] !== undefined) return table[key];
    if (typeof I18N !== "undefined" && I18N.en && I18N.en[key] !== undefined) return I18N.en[key];
    return key;
  }
  // Data value that may be {en, es} or a plain string / array.
  function v(value) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value[LANG] !== undefined ? value[LANG] : (value.en !== undefined ? value.en : "");
    }
    return value == null ? "" : value;
  }
  function join(parts) {
    return parts.filter(function (p) { return p !== "" && p != null; }).join(SEP);
  }

  const highlightAuthor = (authors) =>
    esc(authors).replace(/(Palmeiro[- ]?(?:Silva)?,?\s*Y\.?)/g, "<strong>$1</strong>");

  const link = (url, text) =>
    url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>` : esc(text);

  /* ---------------- Publications ---------------- */

  function publicationEntry(p) {
    const li = el("li", "entry");
    li.appendChild(el("div", "entry-year", esc(p.year)));
    const body = el("div");
    body.appendChild(el("p", "entry-title", link(p.url, v(p.title))));
    body.appendChild(el("p", "entry-authors", highlightAuthor(p.authors)));
    const meta = join([esc(v(p.venue)), p.corresponding ? esc(t("meta.corresponding")) : ""]);
    body.appendChild(el("p", "entry-meta",
      `${meta} <span class="tag">${esc(t("type." + p.type))}</span>`));
    li.appendChild(body);
    return li;
  }

  let pubState = { type: "all" };

  function drawPublications() {
    const list = $("#publication-list");
    if (!list || typeof PUBLICATIONS === "undefined") return;
    const search = $("#publication-search");
    const count = $("#publication-count");
    const q = search ? search.value.trim().toLowerCase() : "";

    const items = PUBLICATIONS.filter(function (p) {
      const typeOk = pubState.type === "all" || p.type === pubState.type;
      const text = `${v(p.title)} ${p.authors} ${v(p.venue)} ${p.year}`.toLowerCase();
      return typeOk && (!q || text.indexOf(q) !== -1);
    });

    list.innerHTML = "";
    items.forEach(function (p) { list.appendChild(publicationEntry(p)); });
    if (count) {
      count.textContent = t("count.publications")
        .replace("{n}", items.length).replace("{m}", PUBLICATIONS.length);
    }
    if (!items.length) list.appendChild(el("li", "entry-meta", esc(t("empty.publications"))));
  }

  function initPublications() {
    const filters = $("#publication-filters");
    const search = $("#publication-search");
    if (filters) {
      filters.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        pubState.type = btn.dataset.type;
        filters.querySelectorAll(".filter-btn").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        drawPublications();
      });
    }
    if (search) search.addEventListener("input", drawPublications);
  }

  function drawFeaturedPublications() {
    const list = $("#featured-publications");
    if (!list || typeof PUBLICATIONS === "undefined") return;
    list.innerHTML = "";
    PUBLICATIONS.filter(function (p) { return p.featured; }).slice(0, 5)
      .forEach(function (p) { list.appendChild(publicationEntry(p)); });
  }

  /* ---------------- Talks ---------------- */

  function talkFormat(f) {
    if (!f) return "";
    const key = "format." + f;
    const table = (typeof I18N !== "undefined" && I18N[LANG]) || {};
    return table[key] !== undefined ? table[key] : f;
  }

  function talkEntry(tk) {
    const li = el("li", "entry");
    li.appendChild(el("div", "entry-year", esc(tk.date || tk.year)));
    const body = el("div");
    body.appendChild(el("p", "entry-title", link(tk.url, v(tk.title))));
    body.appendChild(el("p", "entry-meta",
      join([esc(v(tk.event)), esc(talkFormat(tk.format))])));
    li.appendChild(body);
    return li;
  }

  let talkState = { kind: "all" };

  function drawTalks() {
    const list = $("#talk-list");
    if (!list || typeof TALKS === "undefined") return;
    const search = $("#talk-search");
    const count = $("#talk-count");
    const q = search ? search.value.trim().toLowerCase() : "";

    const items = TALKS.filter(function (tk) {
      const kindOk = talkState.kind === "all" || tk.kind === talkState.kind;
      const text = `${v(tk.title)} ${v(tk.event)} ${tk.date}`.toLowerCase();
      return kindOk && (!q || text.indexOf(q) !== -1);
    });

    list.innerHTML = "";
    items.forEach(function (tk) { list.appendChild(talkEntry(tk)); });
    if (count) {
      count.textContent = t("count.talks")
        .replace("{n}", items.length).replace("{m}", TALKS.length);
    }
    if (!items.length) list.appendChild(el("li", "entry-meta", esc(t("empty.talks"))));
  }

  function initTalks() {
    const filters = $("#talk-filters");
    const search = $("#talk-search");
    if (filters) {
      filters.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        talkState.kind = btn.dataset.kind;
        filters.querySelectorAll(".filter-btn").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        drawTalks();
      });
    }
    if (search) search.addEventListener("input", drawTalks);
  }

  function drawRecentTalks() {
    const list = $("#recent-talks");
    if (!list || typeof TALKS === "undefined") return;
    list.innerHTML = "";
    TALKS.slice(0, 6).forEach(function (tk) { list.appendChild(talkEntry(tk)); });
  }

  /* ---------------- Press ---------------- */

  function pressEntry(a) {
    const li = el("li", "entry");
    li.appendChild(el("div", "entry-year", esc(a.year)));
    const body = el("div");
    body.appendChild(el("p", "entry-title", link(a.url, v(a.title))));
    const badge = a.kind === "broadcast" ? t("filter.broadcast")
                : a.kind === "opinion" ? t("filter.opinion") : "";
    body.appendChild(el("p", "entry-meta",
      `${esc(v(a.outlet))}${badge ? ' <span class="tag">' + esc(badge) + "</span>" : ""}`));
    li.appendChild(body);
    return li;
  }

  let pressState = { kind: "all" };

  function drawPress() {
    const list = $("#press-list");
    if (!list || typeof PRESS === "undefined") return;
    const search = $("#press-search");
    const count = $("#press-count");
    const q = search ? search.value.trim().toLowerCase() : "";

    const items = PRESS.filter(function (a) {
      const kindOk = pressState.kind === "all" || a.kind === pressState.kind;
      const text = `${v(a.title)} ${v(a.outlet)} ${a.year}`.toLowerCase();
      return kindOk && (!q || text.indexOf(q) !== -1);
    });

    list.innerHTML = "";
    items.forEach(function (a) { list.appendChild(pressEntry(a)); });
    if (count) {
      count.textContent = t("count.press")
        .replace("{n}", items.length).replace("{m}", PRESS.length);
    }
    if (!items.length) list.appendChild(el("li", "entry-meta", esc(t("empty.press"))));
  }

  function initPress() {
    const filters = $("#press-filters");
    const search = $("#press-search");
    if (filters) {
      filters.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        pressState.kind = btn.dataset.kind;
        filters.querySelectorAll(".filter-btn").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        drawPress();
      });
    }
    if (search) search.addEventListener("input", drawPress);
  }

  /* ---------------- Projects ---------------- */

  function projectBlock(p) {
    const d = el("article", "project" + (p.current ? " is-current" : ""));
    d.appendChild(el("p", "project-role", join([esc(v(p.years)), esc(v(p.role))])));
    d.appendChild(el("h3", null, esc(v(p.title))));
    const funder = join([esc(v(p.funder)), esc(v(p.amount))]);
    if (funder) d.appendChild(el("p", "project-funder", funder));
    const s = v(p.summary);
    if (s) d.appendChild(el("p", "project-summary", esc(s)));
    return d;
  }

  function drawProjects() {
    if (typeof PROJECTS === "undefined") return;
    const current = $("#current-projects");
    const past = $("#past-projects");
    if (current) {
      current.innerHTML = "";
      PROJECTS.filter(function (p) { return p.current; })
        .forEach(function (p) { current.appendChild(projectBlock(p)); });
    }
    if (past) {
      past.innerHTML = "";
      PROJECTS.filter(function (p) { return !p.current; })
        .forEach(function (p) { past.appendChild(projectBlock(p)); });
    }
  }

  /* ---------------- Research areas ---------------- */

  function drawResearchAreas() {
    const grid = $("#research-areas");
    if (!grid || typeof PROFILE === "undefined") return;
    grid.innerHTML = "";
    PROFILE.researchAreas.forEach(function (a) {
      const c = el("article", "card");
      c.appendChild(el("h3", null, esc(v(a.title))));
      c.appendChild(el("p", null, esc(v(a.summary))));
      const kws = v(a.keywords);
      if (kws && kws.length) {
        const kw = el("div", "keywords");
        kws.forEach(function (k) { kw.appendChild(el("span", "tag", esc(k))); });
        c.appendChild(kw);
      }
      grid.appendChild(c);
    });
  }

  /* ---------------- Media ---------------- */

  function youtubeId(url) {
    const m = String(url).match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : null;
  }

  function drawMedia() {
    if (typeof MEDIA === "undefined") return;

    const videoGrid = $("#video-grid");
    if (videoGrid) {
      videoGrid.innerHTML = "";
      MEDIA.filter(function (m) { return m.type === "video"; }).forEach(function (m) {
        const id = youtubeId(m.url);
        const a = el("a", "video-card");
        a.href = m.url; a.target = "_blank"; a.rel = "noopener";
        if (id) {
          const img = el("img");
          img.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
          img.alt = ""; img.loading = "lazy";
          a.appendChild(img);
        }
        a.appendChild(el("h3", null, esc(v(m.title))));
        a.appendChild(el("p", null, esc(v(m.outlet))));
        videoGrid.appendChild(a);
      });
    }

    const writingList = $("#writing-list");
    if (writingList) {
      writingList.innerHTML = "";
      MEDIA.filter(function (m) { return m.type !== "video"; }).forEach(function (m) {
        const li = el("li", "entry");
        li.appendChild(el("div", "entry-year", esc(m.year)));
        const body = el("div");
        body.appendChild(el("p", "entry-title", link(m.url, v(m.title))));
        body.appendChild(el("p", "entry-meta", join([esc(v(m.outlet)), esc(v(m.summary))])));
        li.appendChild(body);
        writingList.appendChild(li);
      });
    }
  }

  /* ---------------- Profile blocks ---------------- */

  function fill(sel, builder) {
    const node = $(sel);
    if (!node) return;
    node.innerHTML = "";
    builder(node);
  }

  function drawProfile() {
    if (typeof PROFILE === "undefined") return;

    fill("#bio", function (n) {
      v(PROFILE.bio).forEach(function (p) { n.appendChild(el("p", null, esc(p))); });
    });

    $$(".credentials").forEach(function (n) { n.textContent = v(PROFILE.credentials); });

    fill("#positions", function (n) {
      PROFILE.positions.forEach(function (p) {
        const item = el("div", "stack-item");
        item.appendChild(el("dt", null, esc(v(p.place))));
        item.appendChild(el("dd", null,
          `<strong>${esc(v(p.role))}</strong><span>${esc(v(p.org))}</span>`));
        n.appendChild(item);
      });
    });

    fill("#education", function (n) {
      PROFILE.education.forEach(function (e) {
        const item = el("div", "stack-item");
        item.appendChild(el("dt", null, esc(v(e.years))));
        const detail = v(e.detail);
        item.appendChild(el("dd", null,
          `<strong>${esc(v(e.degree))}</strong><span>${esc(v(e.org))}${detail ? " — " + esc(detail) : ""}</span>`));
        n.appendChild(item);
      });
    });

    fill("#awards", function (n) {
      PROFILE.awards.forEach(function (a) {
        const li = el("li", "entry");
        li.appendChild(el("div", "entry-year", esc(a.year)));
        const body = el("div");
        body.appendChild(el("p", "entry-title", esc(v(a.title))));
        body.appendChild(el("p", "entry-meta", join([esc(v(a.org)), esc(v(a.detail))])));
        li.appendChild(body);
        n.appendChild(li);
      });
    });

    fill("#memberships", function (n) {
      PROFILE.memberships.forEach(function (m) {
        const item = el("div", "stack-item");
        item.appendChild(el("dt", null, esc(v(m.years))));
        item.appendChild(el("dd", null, esc(v(m.text))));
        n.appendChild(item);
      });
    });

    fill("#languages", function (n) {
      PROFILE.languages.forEach(function (l) {
        const item = el("div", "stack-item");
        item.appendChild(el("dt", null, esc(v(l.name))));
        item.appendChild(el("dd", null, esc(v(l.level))));
        n.appendChild(item);
      });
    });

    [["#teaching", PROFILE.teaching], ["#supervision", PROFILE.supervision]]
      .forEach(function (pair) {
        fill(pair[0], function (n) {
          v(pair[1]).forEach(function (line) { n.appendChild(el("li", null, esc(line))); });
        });
      });

    const review = $("#peer-review");
    if (review) review.textContent = v(PROFILE.peerReview);

    fill("#profile-links", function (n) {
      PROFILE.links.filter(function (l) { return !/REPLACE_ME/.test(l.url); })
        .forEach(function (l) {
          const a = el("a", null, esc(l.label));
          a.href = l.url;
          if (l.url.indexOf("mailto:") !== 0) { a.target = "_blank"; a.rel = "noopener"; }
          n.appendChild(a);
        });
    });
  }

  /* ---------------- Static interface strings ---------------- */

  function applyStaticStrings() {
    document.documentElement.lang = LANG === "es" ? "es" : "en-GB";
    $$("[data-i18n]").forEach(function (n) { n.textContent = t(n.dataset.i18n); });
    $$("[data-i18n-placeholder]").forEach(function (n) {
      const s = t(n.dataset.i18nPlaceholder);
      n.setAttribute("placeholder", s);
      n.setAttribute("aria-label", s);
    });
  }

  /* ---------------- Language switch and navigation ---------------- */

  function withLang(href) {
    if (!href || /^(https?:|mailto:|#)/.test(href)) return href;
    const clean = href.split("?")[0].split("#")[0];
    return LANG === "en" ? clean : clean + "?lang=" + LANG;
  }

  function updateInternalLinks() {
    $$("a[href]").forEach(function (a) {
      const href = a.getAttribute("href");
      if (/\.html$/.test(href.split("?")[0])) a.setAttribute("href", withLang(href));
    });
  }

  function initLangSwitch() {
    const box = $("#lang-switch");
    if (!box) return;
    box.innerHTML = "";
    LANGS.forEach(function (code, i) {
      if (i) box.appendChild(document.createTextNode(" "));
      const b = el("button", "lang-btn", code.toUpperCase());
      b.type = "button";
      b.setAttribute("aria-pressed", String(code === LANG));
      b.setAttribute("lang", code);
      b.title = (I18N[code] && I18N[code]["lang.name"]) || code;
      b.addEventListener("click", function () {
        if (code === LANG) return;
        LANG = code;
        render();
      });
      box.appendChild(b);
    });
  }

  function markCurrentNav() {
    const here = (location.pathname.split("/").pop() || "index.html");
    $$(".site-nav a").forEach(function (a) {
      const target = a.getAttribute("href").split("?")[0];
      a.removeAttribute("aria-current");
      if (target === here || (here === "" && target === "index.html")) {
        a.setAttribute("aria-current", "page");
      }
    });
  }

  function syncUrl() {
    const url = new URL(location.href);
    if (LANG === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", LANG);
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  /* ---------------- Render ---------------- */

  function render() {
    applyStaticStrings();
    drawProfile();
    drawResearchAreas();
    drawProjects();
    drawFeaturedPublications();
    drawPublications();
    drawRecentTalks();
    drawTalks();
    drawMedia();
    drawPress();
    initLangSwitch();
    updateInternalLinks();
    markCurrentNav();
    try { syncUrl(); } catch (e) { /* file:// preview */ }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPublications();
    initTalks();
    initPress();
    render();
  });
})();
