/* Animations and interactions. Needs layout.js and data.js loaded first. */
(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var SITE = window.SITE, KDL = window.KDL, ICONS = window.ICONS;

  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }
  /* A photo that fails to load is removed, leaving the icon underneath. */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.hasAttribute("data-optional")) t.remove();
  }, true);

  function photo(src, alt) {
    return '<img data-optional loading="lazy" decoding="async" src="' + src + '" alt="' + alt + '">';
  }
  function media(s) {
    return '<div class="media">' + ICONS[s.icon] + photo(KDL.live("images/service_" + s.img + ".png"), s.name) + "</div>";
  }
  function enquire(name) { return SITE.wa("Hi Kutuss, I'm interested in your " + name + " service."); }

  /* ---------- theme ---------- */
  var toggle = $(".theme-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("kdl-theme", next); } catch (e) { /* storage blocked */ }
  });

  /* ---------- circuit background: signals that draw traces ---------- */
  (function () {
    if (calm) return;
    var cv = document.createElement("canvas");
    cv.id = "circuit-bg";
    cv.setAttribute("aria-hidden", "true");
    document.body.prepend(cv);
    var ctx = cv.getContext("2d");
    var W, H, signals = [], mouse = { x: -999, y: -999 };
    var DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
    var GRID = 36;

    function spawn() {
      var x = Math.round(Math.random() * W / GRID) * GRID;
      var y = Math.round(Math.random() * H / GRID) * GRID;
      return { pts: [[x, y]], x: x, y: y, d: Math.floor(Math.random() * 4) * 2, step: 0, life: 90 + Math.random() * 240 };
    }
    function resize() {
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * ratio; cv.height = H * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      signals = [];
      for (var i = 0; i < Math.min(30, Math.round(W / 55)); i++) signals.push(spawn());
    }
    function dot(x, y, r, a) {
      ctx.fillStyle = "rgba(90,190,255," + a + ")";
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1.3;
      signals.forEach(function (s, i) {
        var near = Math.hypot(s.x - mouse.x, s.y - mouse.y) < 190;
        var speed = near ? 2.4 : 1.2;
        s.x += DIRS[s.d][0] * speed;
        s.y += DIRS[s.d][1] * speed;
        s.step += speed;
        s.life -= 1;
        if (s.step >= GRID) {
          s.step = 0;
          s.pts.push([s.x, s.y]);
          if (s.pts.length > 9) s.pts.shift();
          if (Math.random() < .28) s.d = (s.d + (Math.random() < .5 ? 1 : 7)) % 8;
        }
        for (var k = 0; k < s.pts.length; k++) {
          var a = s.pts[k], b = s.pts[k + 1] || [s.x, s.y];
          ctx.strokeStyle = "rgba(80,170,255," + ((k + 1) / s.pts.length * (near ? .8 : .38)) + ")";
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        }
        dot(s.pts[0][0], s.pts[0][1], 2.2, .3);
        dot(s.x, s.y, near ? 3.4 : 2.4, .95);
        if (s.life <= 0 || s.x < -60 || s.x > W + 60 || s.y < -60 || s.y > H + 60) signals[i] = spawn();
      });
      requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
    requestAnimationFrame(frame);
  })();

  /* ---------- cursor glow ---------- */
  if (finePointer && !calm) {
    var glow = el('<div class="cursor-glow" aria-hidden="true"></div>');
    document.body.appendChild(glow);
    window.addEventListener("pointermove", function (e) {
      glow.style.opacity = 1;
      glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    });
  }

  /* ---------- boot intro (home page, once per visit) ---------- */
  var boot = $(".boot");
  if (boot) {
    var done = function () { boot.remove(); };
    boot.addEventListener("click", done);
    boot.addEventListener("animationend", function (e) { if (e.animationName === "boot-out") done(); });
    setTimeout(done, 3000);
  }

  /* ---------- home processor board ---------- */
  (function () {
    var board = $(".board");
    if (!board) return;
    var ports = $$(".port", board), hud = $(".hud", board), now = 0, auto;
    function show(i) {
      now = i;
      ports.forEach(function (p, k) {
        p.classList.toggle("on", k === i);
        p.setAttribute("aria-pressed", k === i);
      });
      $$("[data-line]", board).forEach(function (l) { l.classList.toggle("on", +l.getAttribute("data-line") === i); });
      var p = ports[i];
      hud.innerHTML = "<b>&gt; " + p.dataset.title + ":</b> " + p.dataset.text + ' <a href="' + p.dataset.href + '">Explore →</a>';
    }
    function stop() { clearInterval(auto); auto = null; }
    function start() { stop(); if (!calm) auto = setInterval(function () { show((now + 1) % ports.length); }, 2800); }
    ports.forEach(function (p, i) {
      ["pointerenter", "focus", "click"].forEach(function (ev) {
        p.addEventListener(ev, function () { stop(); show(i); });
      });
    });
    board.addEventListener("pointerleave", start);
    show(0);
    start();
  })();

  /* ---------- marquees: duplicate once so the loop is seamless ---------- */
  $$(".marquee-track").forEach(function (track) {
    $$(":scope > *", track).forEach(function (node) {
      var copy = node.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.appendChild(copy);
    });
  });

  /* ---------- 3D service orbit ---------- */
  (function () {
    var stage = $("[data-orbit]");
    if (!stage) return;
    var ring = $(".orbit", stage), readout = $(".readout"), list = KDL.services;
    var step = 360 / list.length, angle = 0, front = -1, dragging = false, startX = 0, startAngle = 0, hover = false, visible = false;

    list.forEach(function (s, i) {
      ring.appendChild(el('<article class="orbit-card" style="--i:' + (i * step) + 'deg"><div>' + media(s) +
        "<h3>" + s.name + "</h3><p>" + s.desc + '</p><div class="price">' + s.price + "</div></div></article>"));
    });
    var cards = $$(".orbit-card", ring);

    function paint() {
      ring.style.setProperty("--r", angle + "deg");
      var i = ((Math.round(-angle / step) % list.length) + list.length) % list.length;
      if (i === front) return;
      front = i;
      cards.forEach(function (c, k) { c.classList.toggle("front", k === i); });
      var s = list[i];
      readout.innerHTML = "<h3>" + s.name + "</h3><p>" + s.desc + '</p><div class="price">' + s.price +
        '</div><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + enquire(s.name) + '">' + ICONS.wa + "Enquire</a>";
    }
    function turn(n) { angle = Math.round(angle / step) * step - n * step; paint(); }

    $("[data-prev]").addEventListener("click", function () { turn(-1); });
    $("[data-next]").addEventListener("click", function () { turn(1); });
    stage.addEventListener("pointerdown", function (e) {
      if (window.innerWidth <= 760) return;
      dragging = true; startX = e.clientX; startAngle = angle;
      stage.classList.add("dragging");
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      angle = startAngle + (e.clientX - startX) * .28;
      paint();
    });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      stage.addEventListener(ev, function () {
        if (!dragging) return;
        dragging = false;
        stage.classList.remove("dragging");
        turn(0);
      });
    });
    var area = stage.parentElement;
    area.addEventListener("pointerenter", function () { hover = true; });
    area.addEventListener("pointerleave", function () { hover = false; });
    area.addEventListener("focusin", function () { hover = true; });
    area.addEventListener("focusout", function () { hover = false; });
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(stage);
    if (!calm) setInterval(function () { if (visible && !hover && !dragging) turn(1); }, 3200);
    paint();
  })();

  /* ---------- services page ---------- */
  (function () {
    var board = $("[data-services]");
    if (!board) return;
    var wide = [0, 1];
    KDL.services.forEach(function (s, i) {
      board.appendChild(el('<article class="tile reveal' + (wide.indexOf(i) > -1 ? " wide" : "") + '" id="' + s.id + '" data-cat="' + s.cat + '">' +
        media(s) + '<div class="body"><h3>' + s.name + "</h3><p>" + s.desc + '</p><div class="price">' + s.price +
        '</div><a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="' + enquire(s.name) + '">Enquire Now</a></div></article>'));
    });
    $$(".filter").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.dataset.filter;
        $$(".filter").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        $$(".tile", board).forEach(function (t) {
          var show = f === "all" || t.dataset.cat === f;
          t.hidden = !show;
          if (show) {
            t.classList.remove("reveal", "pop");
            void t.offsetWidth;
            t.classList.add("pop");
          }
        });
      });
    });
    /* jump to a service linked from the home page, e.g. services.html#cctv */
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(function () { target.scrollIntoView({ block: "center" }); }, 120);
    }
  })();

  /* ---------- bank instalment card ---------- */
  (function () {
    var card = $(".bank-card");
    if (!card) return;
    function set(key, animate) {
      var b = KDL.banks[key];
      $$("[data-bank]").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.bank === key); });
      var write = function () {
        card.innerHTML = "<h3>" + b.name + '</h3><p>Visa / MasterCard</p><div class="emv"></div><div class="rates">' +
          ["3 Months", "6 Months", "12 Months"].map(function (m, i) {
            return "<div><small>" + m + '</small><b class="' + (b.rates[i].indexOf("FREE") > -1 ? "free" : "") + '">' + b.rates[i] + "</b></div>";
          }).join("") + '</div><div class="limit">Limit: ' + b.limit + "</div>";
      };
      if (animate && !calm) {
        card.classList.remove("flip"); void card.offsetWidth; card.classList.add("flip");
        setTimeout(write, 330);
      } else write();
    }
    $$("[data-bank]").forEach(function (b) { b.addEventListener("click", function () { set(b.dataset.bank, true); }); });
    if (finePointer && !calm) {
      var wrap = card.parentElement;
      wrap.addEventListener("pointermove", function (e) {
        var r = wrap.getBoundingClientRect();
        card.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 16 + "deg");
        card.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 16 + "deg");
      });
      wrap.addEventListener("pointerleave", function () { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
    }
    set("dfcc", false);
  })();

  /* ---------- lightbox ---------- */
  var lightbox, lbImages = [], lbIndex = 0, lbReturn;
  function lbShow(i) {
    lbIndex = (i + lbImages.length) % lbImages.length;
    var img = $("img", lightbox);
    img.src = lbImages[lbIndex].src;
    img.alt = lbImages[lbIndex].alt;
    $$(".prev, .next", lightbox).forEach(function (b) { b.hidden = lbImages.length < 2; });
  }
  function lbClose() { lightbox.classList.remove("open"); if (lbReturn) lbReturn.focus(); }
  function lbOpen(images, i) {
    if (!lightbox) {
      lightbox = el('<div class="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"><img alt=""><button type="button" class="x" aria-label="Close">×</button><button type="button" class="prev" aria-label="Previous photo">‹</button><button type="button" class="next" aria-label="Next photo">›</button></div>');
      document.body.appendChild(lightbox);
      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox || e.target.classList.contains("x")) lbClose();
        else if (e.target.classList.contains("prev")) lbShow(lbIndex - 1);
        else if (e.target.classList.contains("next")) lbShow(lbIndex + 1);
      });
      document.addEventListener("keydown", function (e) {
        if (!lightbox.classList.contains("open")) return;
        if (e.key === "Escape") lbClose();
        if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
        if (e.key === "ArrowRight") lbShow(lbIndex + 1);
      });
    }
    lbImages = images; lbReturn = document.activeElement;
    lightbox.classList.add("open");
    lbShow(i);
    $(".x", lightbox).focus();
  }
  $$("[data-zoom]").forEach(function (b) {
    b.addEventListener("click", function () {
      var img = $("img", b);
      lbOpen([{ src: img.src, alt: img.alt }], 0);
    });
  });

  /* ---------- contact form -> WhatsApp ---------- */
  var form = $("#whatsappForm");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(form);
    var text = "*New Website Inquiry*\n\n*Name:* " + f.get("name") + "\n*Email:* " + f.get("email") +
      "\n*Phone:* " + f.get("phone") + "\n*Subject:* " + f.get("subject") + "\n*Message:* " + f.get("message");
    window.open(SITE.wa(text), "_blank", "noopener");
  });

  /* ---------- legal pages: contents list ---------- */
  (function () {
    var toc = $(".toc");
    if (!toc) return;
    var heads = $$(".doc h2");
    heads.forEach(function (h, i) {
      h.id = h.id || "s" + (i + 1);
      toc.appendChild(el('<a href="#' + h.id + '">' + h.textContent + "</a>"));
    });
    var links = $$("a", toc);
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-15% 0px -70% 0px" });
    heads.forEach(function (h) { spy.observe(h); });
  })();

  /* ---------- reveal on scroll + counters ---------- */
  function count(node) {
    var target = +node.dataset.count, start = null;
    if (calm) { node.textContent = target + "+"; return; }
    function tick(t) {
      if (!start) start = t;
      var k = Math.min(1, (t - start) / 1800);
      node.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + "+";
      if (k < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var t = en.target;
      t.classList.add("in");
      $$("[data-count]", t).forEach(count);
      setTimeout(function () { t.classList.add("done"); }, 1300);
      reveal.unobserve(t);
    });
  }, { threshold: .08 });
  $$(".reveal").forEach(function (n) {
    var i = Array.prototype.indexOf.call(n.parentElement.children, n);
    n.style.setProperty("--d", (i % 4) * .11 + "s");
    reveal.observe(n);
  });

  /* ---------- spotlight on panels ---------- */
  document.addEventListener("pointermove", function (e) {
    var p = e.target.closest && e.target.closest(".panel");
    if (!p) return;
    var r = p.getBoundingClientRect();
    p.style.setProperty("--mx", e.clientX - r.left + "px");
    p.style.setProperty("--my", e.clientY - r.top + "px");
  });

  /* ---------- signal spine, top bar, back-to-top ---------- */
  (function () {
    var top = $(".top"), up = $(".fab-top"), sections = $$("[data-spine]"), spine, fill, marks = [];
    if (sections.length > 1) {
      spine = el('<nav class="spine" aria-label="Page sections"><i></i></nav>');
      sections.forEach(function (s, i) {
        s.id = s.id || "part-" + (i + 1);
        var a = el('<a href="#' + s.id + '" aria-label="' + s.dataset.spine + '"><span>' + s.dataset.spine + "</span></a>");
        a.style.top = "calc(" + (i / (sections.length - 1)) * 100 + "% - 6px)";
        spine.appendChild(a);
        marks.push(a);
      });
      document.body.appendChild(spine);
      fill = $("i", spine);
    }
    function onScroll() {
      var y = window.scrollY;
      if (top) top.classList.toggle("scrolled", y > 20);
      if (up) up.classList.toggle("show", y > 600);
      if (!spine) return;
      var line = y + window.innerHeight * .5, at = 0;
      var tops = sections.map(function (s) { return s.getBoundingClientRect().top + y; });
      for (var i = 0; i < tops.length; i++) if (line >= tops[i]) at = i;
      var next = tops[at + 1] || document.documentElement.scrollHeight;
      var part = Math.max(0, Math.min(1, (line - tops[at]) / (next - tops[at])));
      var atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 4;
      var progress = atEnd ? 1 : Math.min(1, (at + part) / (sections.length - 1));
      fill.style.height = progress * 100 + "%";
      marks.forEach(function (a, i) { a.classList.toggle("on", atEnd || i <= at); });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (up) up.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    onScroll();
  })();
})();
