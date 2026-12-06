/* ============================================================
   Gaukhar Asyrzhanova: portfolio
   Rendering, video player, language switch, small interactions.
   ============================================================ */
(function () {
  "use strict";

  var P = window.PROJECTS || [];
  var RU = window.RU_STATIC || {};
  var RUI = window.RU_UI || {};
  var UI_EN = {
    play: "Play",
    watch: "Watch in full",
    role: "My part",
    moments: "Moments",
    want: "I want a video like this",
    copied: "Email copied ✦",
    close: "Close video",
    yt: "YouTube",
    fallback: "Your browser can't play this video.",
    waText: "Hi Gaukhar! I saw your portfolio and would like to talk about a video edit."
  };
  var WA = "https://wa.me/77087180691";
  var lang = document.documentElement.lang === "ru" ? "ru" : "en";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function ui(k) { return (lang === "ru" && RUI[k]) || UI_EN[k]; }
  function tr(p, f) {
    if (lang === "ru" && p.ru && p.ru[f] != null) return p.ru[f];
    return p[f];
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function tc(t) {
    t = Math.floor(t || 0);
    return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");
  }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function moments(p) {
    var m = p.moments || [];
    var ru = lang === "ru" && p.ru && p.ru.moments;
    return m.map(function (x, i) { return { t: x.t, label: (ru && ru[i]) || x.label }; });
  }

  /* ---------------- static text (EN cached, RU from i18n.js) ---------------- */
  var cache = new WeakMap();
  var attrCache = new WeakMap();
  function applyStatic() {
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!cache.has(el)) cache.set(el, el.innerHTML);
      var v = lang === "ru" && RU[k] != null ? RU[k] : cache.get(el);
      if (el.tagName === "TITLE") document.title = v.replace(/&amp;/g, "&");
      else el.innerHTML = v;
    });
    $$("[data-i18n-attr]").forEach(function (el) {
      var parts = el.getAttribute("data-i18n-attr").split(":");
      if (!attrCache.has(el)) attrCache.set(el, el.getAttribute(parts[0]));
      el.setAttribute(parts[0], lang === "ru" && RU[parts[1]] ? RU[parts[1]] : attrCache.get(el));
    });
    $$(".js-wa").forEach(function (a) { a.href = WA + "?text=" + encodeURIComponent(ui("waText")); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    $(".player__close").setAttribute("aria-label", ui("close"));
  }

  /* ---------------- covers: one art direction per project type ---------------- */
  function img(p, cls) {
    return '<img class="' + (cls || "cover__img") + '" src="' + esc(p.coverImg || p.poster) + '" alt="" loading="lazy" decoding="async" style="object-position:' + esc(p.coverPos || "50% 50%") + '">';
  }
  function coverHTML(p, i) {
    var title = esc(tr(p, "title"));
    var dur = p.duration ? '<span class="cv-dur">' + esc(p.duration) + "</span>" : "";
    var play = '<span class="playdot" aria-hidden="true"></span>';
    if (p.cover === "magazine") {
      return '<div class="cover cover--magazine">' + img(p) +
        '<span class="cv-mast" aria-hidden="true">' + esc(p.title.split(" ")[0]) + "</span>" +
        '<span class="cv-issue">Nº ' + String(i + 1).padStart(2, "0") + " · " + esc(tr(p, "kicker")) + "</span>" +
        '<span class="cv-lines"><b>' + esc(tr(p, "dek")) + "</b></span>" +
        '<span class="cv-bar" aria-hidden="true"></span>' + dur + play + "</div>";
    }
    if (p.cover === "doc") {
      return '<div class="cover cover--doc">' + img(p) +
        '<span class="cv-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
        '<span class="cv-rec">' + esc(tr(p, "kicker")) + "</span>" +
        '<span class="cv-lower"><b>' + title + "</b><small>Edit · Gaukhar Asyrzhanova</small></span>" + dur + play + "</div>";
    }
    if (p.cover === "film") {
      return '<div class="cover cover--film">' + img(p) +
        '<span class="cv-film-title">' + title + "</span>" +
        '<span class="cv-credits">' + esc(tr(p, "kicker")) + (p.result ? " · " + esc(tr(p, "result")) : "") + "</span>" +
        (p.youtube ? '<span class="cv-yt">' + ui("yt") + "</span>" : dur) + play + "</div>";
    }
    return '<div class="cover cover--reel">' + img(p) +
      '<span class="cv-stories" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="cv-sticker">' + esc(tr(p, "kicker")) + "</span>" +
      '<span class="cv-reel-title">' + title + "</span>" + dur + play + "</div>";
  }

  function chips(list) {
    return (list || []).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
  }
  function momentsHTML(p) {
    return moments(p).map(function (m) {
      return '<li><button type="button" data-play="' + p.id + '" data-at="' + m.t + '"><span class="mt">' + tc(m.t) + "</span>" + esc(m.label) + "</button></li>";
    }).join("");
  }

  function render() {
    var feats = P.filter(function (p) { return p.layout === "feature"; });
    $("#features").innerHTML = feats.map(function (p, i) {
      var mom = p.moments ? '<div class="feat__moments"><p class="feat__label">' + ui("moments") + '</p><ul class="moments">' + momentsHTML(p) + "</ul></div>" : "";
      return '<article class="feat reveal' + (i % 2 ? " feat--flip" : "") + (p.ratio === "9/16" || p.cover === "reel" ? " feat--tall" : "") + '" id="p-' + p.id + '">' +
        '<button class="feat__cover" type="button" data-play="' + p.id + '" aria-label="' + ui("play") + ": " + esc(tr(p, "title")) + '">' + coverHTML(p, i) + "</button>" +
        '<div class="feat__info">' +
          '<p class="feat__num"><span class="blackletter">Nº</span> ' + String(i + 1).padStart(2, "0") + '<span class="feat__kicker">' + esc(tr(p, "kicker")) + "</span></p>" +
          '<h3 class="feat__title">' + esc(tr(p, "title")) + "</h3>" +
          '<p class="feat__dek">' + esc(tr(p, "dek")) + "</p>" +
          '<p class="feat__desc">' + esc(tr(p, "description")) + "</p>" +
          '<p class="feat__label">' + ui("role") + '</p><ul class="chips">' + chips(tr(p, "role")) + "</ul>" +
          (p.result ? '<p class="feat__result"><span aria-hidden="true">✦</span> ' + esc(tr(p, "result")) + "</p>" : "") +
          mom +
          '<div class="feat__cta"><button class="btn btn--wine" type="button" data-play="' + p.id + '"><span class="tri" aria-hidden="true"></span>' + ui("watch") + "</button>" +
          '<a class="link-cta js-wa" href="' + WA + '" target="_blank" rel="noopener">' + ui("want") + " →</a></div>" +
        "</div></article>";
    }).join("");

    $("#films").innerHTML = P.filter(function (p) { return p.layout === "film"; }).map(function (p, i) {
      return '<article class="card card--film reveal">' +
        '<button class="card__cover" type="button" data-play="' + p.id + '" aria-label="' + ui("play") + ": " + esc(tr(p, "title")) + '">' + coverHTML(p, i) + "</button>" +
        '<p class="card__dek">' + esc(tr(p, "dek")) + "</p>" +
        '<ul class="chips chips--sm">' + chips(tr(p, "role")) + "</ul></article>";
    }).join("");

    $("#reels").innerHTML = P.filter(function (p) { return p.layout === "reel"; }).map(function (p, i) {
      return '<article class="card card--reel reveal">' +
        '<button class="card__cover" type="button" data-play="' + p.id + '" aria-label="' + ui("play") + ": " + esc(tr(p, "title")) + '">' + coverHTML(p, i) + "</button>" +
        '<p class="card__dek">' + esc(tr(p, "dek")) + "</p>" +
        (p.result ? '<p class="card__result">✦ ' + esc(tr(p, "result")) + "</p>" : "") +
        "</article>";
    }).join("");

    $$(".js-wa").forEach(function (a) { a.href = WA + "?text=" + encodeURIComponent(ui("waText")); });
    initReveal();
    bindPreviews();
  }

  /* ---------------- hover previews (desktop only) ---------------- */
  function bindPreviews() {
    if (!fineHover || reduce) return;
    $$(".feat__cover, .card__cover").forEach(function (btn) {
      var p = byId(btn.getAttribute("data-play"));
      if (!p || !p.src) return;
      var v = null, timer = null;
      btn.addEventListener("mouseenter", function () {
        timer = setTimeout(function () {
          if (!v) {
            v = document.createElement("video");
            v.className = "cover__preview";
            v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto";
            v.src = p.src;
            v.style.objectPosition = p.coverPos || "50% 50%";
            btn.querySelector(".cover").appendChild(v);
          }
          var at = (p.moments && p.moments[1]) ? p.moments[1].t : 0;
          try { if (v.currentTime < at) v.currentTime = at; } catch (e) {}
          var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
          btn.classList.add("is-previewing");
        }, 250);
      });
      btn.addEventListener("mouseleave", function () {
        clearTimeout(timer);
        btn.classList.remove("is-previewing");
        if (v) v.pause();
      });
    });
  }

  /* ---------------- player ---------------- */
  var dlg = $("#player"), stage = $("#player-stage"), endEl = $("#player-end");
  var current = null, video = null;

  function sizePlayer(p) {
    var r = (p.ratio || "16/9").split("/");
    dlg.style.setProperty("--pr", (parseFloat(r[0]) / parseFloat(r[1])) || 16 / 9);
    dlg.classList.toggle("player--tall", parseFloat(r[0]) / parseFloat(r[1]) < 1);
  }
  function ytSrc(p, at) {
    return "https://www.youtube-nocookie.com/embed/" + p.youtube + "?autoplay=1&rel=0&playsinline=1&modestbranding=1&hl=" + lang + (at ? "&start=" + Math.floor(at) : "");
  }
  function clearStage() {
    $$("video, iframe", stage).forEach(function (n) {
      if (n.tagName === "VIDEO") { n.pause(); n.removeAttribute("src"); n.load(); }
      n.remove();
    });
    video = null;
    endEl.hidden = true;
  }
  function fillMeta(p) {
    $("#player-kicker").textContent = tr(p, "kicker");
    $("#player-title").textContent = tr(p, "title");
    $("#player-moments").innerHTML = momentsHTML(p);
  }
  function openPlayer(id, at) {
    var p = byId(id);
    if (!p) return;
    current = p;
    clearStage();
    sizePlayer(p);
    fillMeta(p);
    if (p.youtube) {
      var f = document.createElement("iframe");
      f.src = ytSrc(p, at);
      f.title = tr(p, "title");
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      stage.insertBefore(f, endEl);
    } else {
      video = document.createElement("video");
      video.controls = true; video.playsInline = true; video.autoplay = true; video.preload = "auto";
      video.poster = p.poster;
      video.src = p.src;
      video.textContent = ui("fallback");
      if (at) video.addEventListener("loadedmetadata", function once() {
        video.removeEventListener("loadedmetadata", once);
        try { video.currentTime = at; } catch (e) {}
      });
      video.addEventListener("ended", function () { endEl.hidden = false; });
      video.addEventListener("play", function () { endEl.hidden = true; });
      stage.insertBefore(video, endEl);
      var pr = video.play(); if (pr && pr.catch) pr.catch(function () {});
    }
    if (!dlg.open) { dlg.showModal(); document.documentElement.classList.add("no-scroll"); }
    history.replaceState(null, "", "#watch-" + p.id);
  }
  function seek(at) {
    if (!current) return;
    if (video) {
      endEl.hidden = true;
      try { video.currentTime = at; } catch (e) {}
      var pr = video.play(); if (pr && pr.catch) pr.catch(function () {});
    } else if (current.youtube) {
      openPlayer(current.id, at);
    }
  }
  function closePlayer() {
    clearStage();
    if (dlg.open) dlg.close();
  }
  function nextProject() {
    var i = P.indexOf(current);
    openPlayer(P[(i + 1) % P.length].id, 0);
  }
  function initPlayer() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-play]");
      if (!b) return;
      e.preventDefault();
      var id = b.getAttribute("data-play");
      var at = parseFloat(b.getAttribute("data-at") || "0") || 0;
      if (dlg.open && current && current.id === id) seek(at);
      else openPlayer(id, at);
    });
    $(".player__close").addEventListener("click", closePlayer);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) closePlayer(); });
    dlg.addEventListener("close", function () {
      clearStage();
      document.documentElement.classList.remove("no-scroll");
      if (/^#watch-/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search + "#work");
    });
    $$("[data-next]", dlg).forEach(function (b) { b.addEventListener("click", nextProject); });
    $("[data-replay]", dlg).addEventListener("click", function () { seek(0); });
    var m = /^#watch-(.+)$/.exec(location.hash);
    if (m && byId(m[1])) openPlayer(m[1], 0);
  }

  /* ---------------- misc ---------------- */
  function initReveal() {
    var els = $$(".reveal:not(.is-in)");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }
  function initNav() {
    var nav = $(".nav"), sticky = $(".sticky-cta"), contact = $("#contact"), hero = $(".hero");
    function onScroll() {
      var y = window.scrollY;
      nav.classList.toggle("is-scrolled", y > 20);
      var ch = contact.getBoundingClientRect();
      var hb = hero.getBoundingClientRect();
      sticky.classList.toggle("is-on", hb.bottom < 0 && ch.top > window.innerHeight * 0.6);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
  var toastT;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove("is-on"); }, 2200);
  }
  function initCopy() {
    $$("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-copy");
        var done = function () { toast(ui("copied")); };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(v).then(done, done);
        else {
          var ta = document.createElement("textarea");
          ta.value = v; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          ta.remove(); done();
        }
      });
    });
  }
  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    applyStatic();
    render();
    if (dlg.open && current) fillMeta(current);
  }
  function initLang() {
    $$("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
  }

  applyStatic();
  render();
  initPlayer();
  initNav();
  initCopy();
  initLang();
})();
