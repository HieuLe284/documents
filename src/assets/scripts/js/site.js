(function () {
  "use strict";
  var C = document.documentElement;
  var slug = C.getAttribute("data-brand") || "shellfolio";
  var w = {
    open: "Mở menu điều hướng",
    close: "Đóng menu điều hướng",
    motionSystem: "Giảm chuyển động (cài đặt máy)",
    motionOn: "Bật lại chuyển động",
    motionOff: "Giảm chuyển động",
    annual: ["174", "lệnh chuẩn", "Bao phủ đủ 15 nhóm từ Terminal, Bash .sh, SSH, ổ đĩa/phần cứng, nhị phân đến systemd & mạng."],
    monthly: ["6", "mẫu production", "Khung script .sh thực chiến có trap dọn dẹp, flock, rsync và healthcheck."],
    lifetime: ["0", "bước cài đặt", "Mở trực tiếp trên trình duyệt hoặc tải file .sh offline dùng ngay trên Ubuntu."],
    pause: "Tạm dừng",
    play: "Phát"
  };

  var vt = C.getAttribute("data-base") || "";
  var l = function (t, e) { return (e || document).querySelector(t); };
  var u = function (t, e) { return Array.prototype.slice.call((e || document).querySelectorAll(t)); };
  var R = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mt = {
    get: function (t) { try { return window.localStorage.getItem(t); } catch (e) { return null; } },
    set: function (t, e) { try { e === null ? window.localStorage.removeItem(t) : window.localStorage.setItem(t, e); } catch (err) {} }
  };
  var motionKey = slug + ".motion";
  var T = mt.get(motionKey) === "reduced";
  var d = R.matches || T;
  var v = l("[data-sig]"), m = null, b = v ? l(".sig-poster", v) : null;

  function N() {
    if (!v) return;
    v.classList.add("is-static"); v.classList.remove("is-live");
    if (b && b.dataset.lit && b.getAttribute("src") !== b.dataset.lit) {
      var t = b.parentNode;
      if (t && t.nodeName === "PICTURE") u("source", t).forEach(function (e) { t.removeChild(e); });
      b.removeAttribute("srcset"); b.src = b.dataset.lit;
    }
    C.classList.remove("sig-bright");
  }

  if (v) {
    if (!d && window.ShowcaseSignature) {
      v.classList.add("is-booting");
      var bootSig = function () {
        v.classList.remove("is-booting");
        if (m || d || !window.ShowcaseSignature) return;
        v.classList.remove("is-static");
        m = new window.ShowcaseSignature(v, {
          base: vt,
          onBright: function (t) { C.classList.toggle("sig-bright", t); },
          onFail: function () { m = null; N(); M(); }
        });
        if (m.ok) { m.start(); window.showcaseSignature = m; } else { m = null; N(); }
        M();
      };
      requestAnimationFrame(function () { setTimeout(bootSig, 0); });
    } else N();
  }

  var q = l(".site-header"), F = l(".menu-toggle"), p = l("#main-nav");
  var I = window.matchMedia("(max-width: 960px)");
  var zt = [l("main"), l(".site-footer")].filter(Boolean);

  function S(t, e, n) {
    if (!p || !F) return;
    p.classList.toggle("is-open", t); C.classList.toggle("menu-open", t);
    F.setAttribute("aria-expanded", String(t)); F.setAttribute("aria-label", t ? w.close : w.open);
    zt.forEach(function (r) { t ? r.setAttribute("inert", "") : r.removeAttribute("inert"); });
    t ? q.classList.add("is-solid") : M();
    if (t && n) { var i = p.querySelector("a"); if (i) i.focus(); }
    if (e) F.focus();
  }
  if (F) F.addEventListener("click", function (t) { S(F.getAttribute("aria-expanded") !== "true", !1, t.detail === 0); });
  var gt = function () { if (!I.matches && p && p.classList.contains("is-open")) S(!1); };
  I.addEventListener ? I.addEventListener("change", gt) : I.addListener && I.addListener(gt);
  if (p) p.addEventListener("click", function (t) { if (t.target.closest("a")) S(!1); });
  document.addEventListener("click", function (t) { if (q && !q.contains(t.target) && p && p.classList.contains("is-open")) S(!1); });
  document.addEventListener("keydown", function (t) { if (t.key === "Escape" && p && p.classList.contains("is-open")) S(!1, !0); });

  var ht = u('.site-nav a[href^="#"]').map(function (t) { return { a: t, el: l(t.getAttribute("href")) }; }).filter(function (t) { return t.el; });
  var Z = !1;
  function M() {
    Z = !1; if (!q) return;
    var t = v && !v.classList.contains("is-static") ? v.getBoundingClientRect().bottom <= window.innerHeight - 4 : window.pageYOffset > 40;
    if (p && p.classList.contains("is-open")) t = !0;
    q.classList.toggle("is-solid", t);
    var e = window.innerHeight, n = null;
    ht.forEach(function (i) { if (i.el.getBoundingClientRect().top <= e * .45) n = i; });
    ht.forEach(function (i) { i === n ? i.a.setAttribute("aria-current", "location") : i.a.removeAttribute("aria-current"); });
  }
  window.addEventListener("scroll", function () { if (!Z) { Z = !0; requestAnimationFrame(M); } }, { passive: !0 });
  window.addEventListener("resize", M); M();

  var h = l("[data-tour]");
  if (h) {
    var pt = l(".tour-stage", h), _ = u(".screen", h), Pt = u(".tour-text", h);
    var B = u(".tour-steps [data-step]", h), W = l(".tour-count-now", h), L = _.length - 1;
    var bt = [[196, 170, 128], [222, 172, 18], [24, 78, 178]];
    var f = { s: 0, target: 0, idx: 0, raf: 0, last: 0, seen: [] };
    var Dt = function () { var t = h.getBoundingClientRect(), e = h.offsetHeight - pt.offsetHeight; return e > 0 ? Math.min(1, Math.max(0, -t.top / e)) : 0; };
    var Yt = function (t) {
      if (t === f.idx) return;
      var e = t > f.idx ? 1 : -1; f.idx = t;
      B.forEach(function (o, s) { s === t ? o.setAttribute("aria-current", "step") : o.removeAttribute("aria-current"); });
      Pt.forEach(function (o, s) { o.classList.toggle("is-current", s === t); o.classList.toggle("is-past", s < t); });
      _.forEach(function (o, s) { o.classList.toggle("is-current", s === t); });
      if (W) {
        var n = W.querySelectorAll("i"); for (var i = 0; i < n.length - 1; i++) n[i].parentNode.removeChild(n[i]);
        var r = W.querySelector("i"), a = document.createElement("i"); a.textContent = String(t + 1).padStart(2, "0"); W.appendChild(a);
        if (!d && a.animate) {
          a.animate([{ transform: "translateY(" + e * 110 + "%)", opacity: 0, filter: "blur(2px)" }, { transform: "none", opacity: 1, filter: "blur(0)" }], { duration: 520, easing: "cubic-bezier(.16,1,.3,1)" });
          if (r) { var c = function () { if (r.parentNode) r.parentNode.removeChild(r); }; r.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(" + -e * 110 + "%)", opacity: 0 }], { duration: 420, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" }).onfinish = c; setTimeout(c, 500); }
        } else if (r) r.remove();
      }
    };
    var wt = function (t) {
      f.raf = 0; var e = f.last ? Math.min(.05, (t - f.last) / 1e3) : 1 / 60; f.last = t;
      var n = f.target - f.s;
      if (d || Math.abs(n) < 5e-4 || Math.abs(n) > 1.2) f.s = f.target; else f.s += n * (1 - Math.exp(-12 * e));
      for (var i = f.s, r = 0, a = [], c = 0; c < L; c++) { var o = Math.min(1, Math.max(0, (i - (c + .28)) / .44)); o = d ? (o < .5 ? 0 : 1) : o * o * o * (o * (o * 6 - 15) + 10); a.push(o); r += o; }
      _.forEach(function (Y, x) { var K = x > 0 ? a[x - 1] : 1, Q = x < L ? a[x] : 0, qt = (1 - K) * 100 - Q * 18, It = 1 - Q * .06, St = qt.toFixed(2) + It.toFixed(4) + Q.toFixed(3); if (f.seen[x] !== St) { f.seen[x] = St; Y.style.transform = "translate3d(0," + qt.toFixed(3) + "%,0) scale(" + It.toFixed(4) + ")"; Y.style.setProperty("--dim", (Q * .6).toFixed(3)); } });
      var s = Math.min(L - 1, Math.floor(r)), E = r - s, A = bt[s], g = bt[Math.min(L, s + 1)];
      h.style.setProperty("--glow", Math.round(A[0] + (g[0] - A[0]) * E) + " " + Math.round(A[1] + (g[1] - A[1]) * E) + " " + Math.round(A[2] + (g[2] - A[2]) * E));
      h.style.setProperty("--tour-s", r.toFixed(4)); h.style.setProperty("--tour-q", (i / L).toFixed(4)); Yt(Math.round(r));
      if (f.s !== f.target) f.raf = requestAnimationFrame(wt);
    };
    var G = function () { var t = h.getBoundingClientRect(); if (t.bottom < -window.innerHeight || t.top > window.innerHeight * 2) return; f.target = Dt() * L; if (!f.raf) { f.last = 0; f.raf = requestAnimationFrame(wt); } };
    window.addEventListener("scroll", G, { passive: !0 }); window.addEventListener("resize", G);
    B.forEach(function (t) { t.addEventListener("click", function () { var e = Number(t.getAttribute("data-step")), n = h.offsetHeight - pt.offsetHeight, i = h.getBoundingClientRect().top + window.pageYOffset; window.scrollTo({ top: i + (L ? e / L : 0) * n + (e === 0 ? 2 : 0), behavior: d ? "auto" : "smooth" }); }); });
    G();
  }

  function yt(t, e, n) {
    if (!t) return;
    var i = t.getAttribute("data-value") || t.textContent; if (i === e) return;
    t.setAttribute("data-value", e); if (d || !t.animate) { t.textContent = e; return; }
    t.classList.add("roll"); t.textContent = "";
    var r = document.createElement("span"); r.textContent = e;
    var a = document.createElement("span"); a.className = "roll-out"; a.textContent = i; a.setAttribute("aria-hidden", "true");
    t.appendChild(r); t.appendChild(a);
    var c = "cubic-bezier(.2,.9,.25,1.03)";
    r.animate([{ transform: "translate3d(0," + 70 * n + "%,0)", opacity: 0, filter: "blur(3px)" }, { transform: "none", opacity: 1, filter: "blur(0)" }], { duration: 700, easing: c });
    var o = function () { if (a.parentNode) a.parentNode.removeChild(a); };
    a.animate([{ transform: "none", opacity: 1, filter: "blur(0)" }, { transform: "translate3d(0," + -70 * n + "%,0)", opacity: 0, filter: "blur(3px)" }], { duration: 480, easing: c, fill: "forwards" }).onfinish = o; setTimeout(o, 560);
  }
  var Wt = { annual: w.annual, monthly: w.monthly, lifetime: w.lifetime }, Lt = ["annual", "monthly", "lifetime"], Et = "annual";
  u("[data-billing]").forEach(function (t) {
    t.addEventListener("click", function () {
      var e = t.getAttribute("data-billing"), n = Wt[e]; if (!n) return;
      u("[data-billing]").forEach(function (r) { r.setAttribute("aria-pressed", String(r === t)); });
      var i = Lt.indexOf(e) > Lt.indexOf(Et) ? 1 : -1; Et = e;
      yt(l("#premium-price"), n[0], i); yt(l("#premium-period"), n[1], i); l("#premium-billing").textContent = n[2];
    });
  });

  var y = l("[data-slideshow]"), At = function () {};
  if (y) {
    var O = u(".ss-slide", y), H = u(".ss-caption", y), U = l(".ss-stage", y), xt = l('[data-ss="toggle"]', y), Mt = l("[data-ss-live]", y);
    var k = 0, V = !d, j = !1, kt = 0;
    var Ct = function (t, e) {
      var n = O.length; t = (t % n + n) % n; if (t === k) return;
      O[k].classList.remove("is-current"); O[k].setAttribute("aria-hidden", "true"); if (H[k]) H[k].classList.remove("is-current");
      k = t; O[t].classList.add("is-current"); O[t].removeAttribute("aria-hidden"); if (H[t]) H[t].classList.add("is-current");
      var i = O[t].getAttribute("data-glow"); if (i) y.style.setProperty("--glow", i);
      if (e && Mt) Mt.textContent = O[t].getAttribute("alt") || "";
    };
    var z = function () { clearTimeout(kt); if (V && j && !document.hidden) kt = setTimeout(function () { Ct(k + 1); z(); }, 6000); };
    var $ = function (t) { V = t; y.classList.toggle("is-paused", !t); if (xt) xt.setAttribute("aria-label", t ? w.pause : w.play); z(); };
    var tt = function (t) { Ct(k + t, !0); z(); };
    At = function () { $(!1); };
    u("[data-ss]", y).forEach(function (t) { t.addEventListener("click", function () { var e = t.getAttribute("data-ss"); e === "toggle" ? $(!V) : tt(e === "next" ? 1 : -1); }); });
    y.addEventListener("keydown", function (t) { if (t.key === "ArrowRight" || t.key === "ArrowLeft") { t.preventDefault(); tt(t.key === "ArrowRight" ? 1 : -1); } });
    var P = null, Ft = 0;
    U.addEventListener("pointerdown", function (t) { if (t.pointerType !== "mouse" && !t.target.closest("button")) { P = t.clientX; Ft = t.clientY; } });
    U.addEventListener("pointerup", function (t) { if (P !== null) { var e = t.clientX - P, n = t.clientY - Ft; P = null; if (Math.abs(e) > 60 && Math.abs(e) > Math.abs(n)) tt(e < 0 ? 1 : -1); } });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (t) { t.forEach(function (e) { j = e.isIntersecting && e.intersectionRatio >= .5; z(); }); }, { threshold: [0, .5] }).observe(U); else j = !0;
    document.addEventListener("visibilitychange", z); $(V);
  }

  function rt(t, e, n, i) { var r = 3 * t, a = 3 * (n - t) - r, c = 1 - r - a, o = 3 * e, s = 3 * (i - e) - o, E = 1 - o - s; return function (A) { for (var g = A, Y = 0; Y < 6; Y++) { var x = ((c * g + a) * g + r) * g - A, K = (3 * c * g + 2 * a) * g + r; if (Math.abs(x) < 1e-5 || !K) break; g -= x / K; } g = Math.min(1, Math.max(0, g)); return ((E * g + s) * g + o) * g; }; }
  var Vt = rt(0, 0, .58, 1), Xt = rt(.3, 0, .12, 1);
  function at(t, e, n, i, r) { var a = null, c = function (o) { if (a === null) a = o + e; var s = Math.min(1, Math.max(0, (o - a) / t)); i(n(s)); s < 1 ? requestAnimationFrame(c) : r && r(); }; requestAnimationFrame(c); }

  var X = u("[data-live]");
  function Ot(t) {
    if (t.dataset.played) return;
    t.dataset.played = "1"; t.classList.add("is-playing");
    var e = l("[data-sweep]", t);
    if (e) { var n = Number(e.getAttribute("data-sweep")), i = u("[data-seg]", e).map(function (o) { var s = o.getAttribute("data-seg").split(",").map(Number); return { el: o, a: s[0], b: s[1] }; }); at(1150, 260, Xt, function (o) { i.forEach(function (s) { s.el.setAttribute("stroke-dasharray", (Math.min(s.b - s.a, Math.max(0, o - s.a)) * n).toFixed(2) + " " + n.toFixed(2)); }); }); }
    var r = l("[data-ring]", t);
    if (r) { var a = Number(r.getAttribute("data-len")), c = Number(r.getAttribute("data-ring")); at(1000, 240, Vt, function (o) { r.setAttribute("stroke-dasharray", (o * c * a).toFixed(2) + " " + a.toFixed(2)); r.style.opacity = Math.min(1, o * 30).toFixed(3); }); }
    setTimeout(function () { t.classList.add("is-done"); }, 2000);
  }
  if (X.length) {
    if (d || !("IntersectionObserver" in window)) X.forEach(function (t) { t.classList.add("is-in"); Ot(t); });
    else {
      var Rt = new IntersectionObserver(function (t) { t.forEach(function (e) { if (!e.isIntersecting || d) return; Rt.unobserve(e.target); if (!e.target.dataset.played) e.target.classList.add("is-armed"); }); }, { rootMargin: "120% 0px 120% 0px" });
      var ot = new IntersectionObserver(function (t) { t.forEach(function (e) { if (!e.isIntersecting) return; e.target.classList.add("is-in"); var n = e.target.closest(".owners-row"), i = n && n.scrollWidth > n.clientWidth + 1 ? .85 : .45; if (e.intersectionRatio >= i && e.target.classList.contains("is-armed")) { ot.unobserve(e.target); var a = e.target; setTimeout(function () { Ot(a); }, 320); } }); }, { threshold: [.01, .45, .85] });
      X.forEach(function (t) { Rt.observe(t); ot.observe(t); });
    }
  }

  var J = u(".reveal");
  u(".display.reveal").forEach(function (t) {
    var e = 0, split = function (i) { Array.prototype.slice.call(i.childNodes).forEach(function (r) { if (r.nodeType === 3) { var a = r.textContent.split(/(\s+)/), c = document.createDocumentFragment(); a.forEach(function (o) { if (!o) return; if (/^\s+$/.test(o)) { c.appendChild(document.createTextNode(o)); return; } var s = document.createElement("span"); s.className = "word"; s.style.setProperty("--i", e++); s.textContent = o; c.appendChild(s); }); i.replaceChild(c, r); } else if (r.nodeType === 1 && r.tagName !== "BR") split(r); }); };
    split(t); t.classList.add("is-split");
  });
  J.forEach(function (t) { var e = Array.prototype.filter.call(t.parentNode.children, function (i) { return i.classList.contains("reveal"); }), n = e.indexOf(t); if (n > 0) t.style.setProperty("--rd", Math.min(n, 5) * .09 + "s"); });

  var st = u(".section-meta, .download-icon"), ct = u("[data-figures]");
  function Jt(t, e) { var n = Number(t.getAttribute("data-count")), i = t.textContent, r = (i.match(/\d(\D)\d{3}/) || [])[1] || ",", a = function (o) { return String(o).replace(/\B(?=(\d{3})+(?!\d))/g, r); }, c = t.getBoundingClientRect().width; t.style.minWidth = c + "px"; t.textContent = a(0); at(1700, e || 120, rt(.16, 1, .3, 1), function (o) { t.textContent = a(Math.round(n * o)); }, function () { t.textContent = i; t.style.minWidth = ""; }); }
  if (d || !("IntersectionObserver" in window)) J.concat(st, ct).forEach(function (t) { t.classList.add("is-in"); });
  else {
    var Nt = new IntersectionObserver(function (t) { t.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); Nt.unobserve(e.target); } }); }, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    J.concat(st).forEach(function (t) { Nt.observe(t); });
    var Tt = new IntersectionObserver(function (t) { t.forEach(function (e) { if (!e.isIntersecting || e.intersectionRatio < .3) return; Tt.unobserve(e.target); e.target.classList.add("is-in"); u("[data-count]", e.target).forEach(function (n) { var i = n.closest(".figure"); Jt(n, 140 + (i && Number(i.style.getPropertyValue("--fi")) || 0) * 140); }); }); }, { threshold: [.3, .5] });
    ct.forEach(function (t) { Tt.observe(t); });
  }

  function dt(t) {
    d = R.matches || T; C.classList.toggle("motion-reduced", d);
    u(".motion-toggle").forEach(function (e) { e.setAttribute("aria-pressed", String(d)); e.textContent = R.matches ? w.motionSystem : d ? w.motionOn : w.motionOff; e.disabled = R.matches; });
    if (d) { J.concat(st, ct).forEach(function (e) { e.classList.add("is-in"); }); X.forEach(function (e) { e.classList.remove("is-armed"); e.classList.add("is-in"); Ot(e); }); At(); }
    if (t && v) {
      if (d) { if (m) m.setEnabled(!1); N(); }
      else if (m) { if (b) b.src = b.getAttribute("src").replace("plate-03", "plate-01"); m.setEnabled(!0); }
      else if (window.ShowcaseSignature) { v.classList.remove("is-static"); m = new window.ShowcaseSignature(v, { base: vt, onBright: function (e) { C.classList.toggle("sig-bright", e); }, onFail: function () { m = null; N(); M(); } }); m.ok ? m.start() : (m = null, N()); }
      M();
    }
  }
  u(".motion-toggle").forEach(function (t) { t.addEventListener("click", function () { var e = t.getBoundingClientRect().top; T = !T; mt.set(motionKey, T ? "reduced" : null); dt(!0); window.scrollBy(0, t.getBoundingClientRect().top - e); }); });
  if (R.addEventListener) R.addEventListener("change", function () { dt(!0); });
  dt(!1);
})();
