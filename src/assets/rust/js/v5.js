/* Rustfolio — Data-Driven Collector Showcase Engine
 * Powers: Cursor Studio Light, Clickable 3-Col Live Demo, 3D Storybook,
 * Spec Battle Arena, 1080x1350 Battle Card PNG Poster, Face ID Toggle, Build Logbook. */
(function (M, factory) {
  var api = factory(M);
  M.ShowcaseV5 = api;
  api.boot();
})(window, function (M) {
  "use strict";

  var ORIGINS = { CORE: "Rust Core", STD: "Rust Stdlib", TOOL: "Rust Toolchain", ASYNC: "Async / Future" };
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function oneDec(n) { return (Math.round(n * 10) / 10).toFixed(1); }
  function grouped(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function badgeSvg() { return '<svg class="flag" aria-hidden="true"><use href="#i-item"/></svg>'; }

  var G = M.document, oe = G.documentElement, base = oe.getAttribute("data-base") || "";
  var w = function (s, r) { return (r || G).querySelector(s); };
  var $ = function (s, r) { return Array.prototype.slice.call((r || G).querySelectorAll(s)); };
  var mRed = M.matchMedia("(prefers-reduced-motion: reduce)");
  var W = function () { return mRed.matches || oe.classList.contains("motion-reduced"); };
  var finePtr = M.matchMedia("(hover: hover) and (pointer: fine)");

  var cache = null, waiters = [], loading = !1;
  function hydrateData(data) {
    cache = data; cache.byId = {}; cache.byKey = {};
    (data.items || []).forEach(function (c) { cache.byId[c.id] = c; cache.byKey[c.k] = c; });
    waiters.splice(0).forEach(function (fn) { fn(cache); });
  }
  function loadData(cb) {
    if (cache) { cb(cache); return; }
    waiters.push(cb);
    if (loading) return;
    loading = !0;
    fetch(base + "assets/data/demo.json", { credentials: "same-origin" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(hydrateData)
      .catch(function () {
        if (M.RUSTFOLIO_DEMO_DATA) hydrateData(M.RUSTFOLIO_DEMO_DATA);
        else loading = !1;
      });
  }

  function near(el, cb, margin) {
    if (!el) return;
    if (!("IntersectionObserver" in M)) { cb(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); cb(); }
    }, { rootMargin: margin || "150% 0px" });
    io.observe(el);
  }

  function cfg(data) { return (data && data.config) || {}; }
  function imgUrl(data, item, size) {
    var c = cfg(data), dir = base + (c.imageDir || "assets/img/items/");
    if (c.imageMode === "svg") return dir + item.k + ".svg";
    return dir + item.k + "-" + size + ".webp";
  }
  function shortName(item) { return item.sn || [item.m, ""]; }
  function displayName(item) { var s = shortName(item); return s[1] ? s[0] + " " + s[1] : s[0]; }
  function yearRange(f) { var a = f.r && f.r[0], b = f.r && f.r[1]; return a && b && a !== b ? a + "–" + b : String(f.y); }
  function brandCol(data, b) { return (cfg(data).brandColors && cfg(data).brandColors[String(b).toLowerCase()]) || "#c9a961"; }
  function paintHex(data, item) { return item.paint || brandCol(data, item.b); }
  function fmtSpec(val, specDef, useGroup) {
    if (val == null) return "–";
    if (specDef.decimals) return oneDec(val);
    return useGroup ? grouped(val) : String(Math.round(val));
  }

  function compareItems(data, a, b) {
    var crits = cfg(data).criteria || [];
    var score = [0, 0];
    var lines = crits.map(function (c, i) {
      var v0 = a[c.key], v1 = b[c.key];
      if (c.specialZeroLabel) {
        if (v0 != null && v0 < 1) v0 = null;
        if (v1 != null && v1 < 1) v1 = null;
      }
      var win = -1;
      if (v0 != null && v1 != null && v0 !== v1) {
        win = c.lowerWins ? (v0 < v1 ? 0 : 1) : (v0 > v1 ? 0 : 1);
      }
      if (win >= 0) score[win]++;
      return { def: c, i: i, v: [v0, v1], w: win };
    });
    return { cars: [a, b], lines: lines, score: score, winner: score[0] > score[1] ? 0 : score[1] > score[0] ? 1 : -1 };
  }

  function highlights(res, winIdx) {
    var valid = res.lines.filter(function (c) { return c.v[0] != null && c.v[1] != null; });
    var margin = function (c) { var m = Math.max(Math.abs(c.v[0]), Math.abs(c.v[1])); return m > 0 ? Math.min(1, Math.abs(c.v[0] - c.v[1]) / m) : 0; };
    var won = valid.filter(function (c) { return c.w === winIdx; }).sort(function (a, b) { return margin(b) - margin(a); });
    var pick = won.slice(0, 3);
    if (pick.length < 3) pick = pick.concat(valid.filter(function (c) { return pick.indexOf(c) < 0; }).sort(function (a, b) { return margin(b) - margin(a); }).slice(0, 3 - pick.length));
    return pick;
  }

  function renderRow(data, f, selected) {
    var c = cfg(data), prim = (c.criteria && c.criteria[0]) || { key: "safety", unit: "/100" };
    var meta = yearRange(f) + " · " + (f.arch || "") + " · " + fmtSpec(f[prim.key], prim, !0) + " " + prim.unit;
    return '<li class="row' + (selected ? " is-selected" : "") + '" data-demo-pick="' + esc(f.k) + '"><span class="row-thumb">' + esc(f.m.slice(0, 6)) + '</span><span class="row-text"><span class="row-brand">' + esc(f.b) + '</span><span class="row-model">' + esc(f.m) + '</span><span class="row-meta">' + esc(meta) + "</span></span>" + badgeSvg() + "</li>";
  }

  function renderVCard(data, f, featured) {
    var c = cfg(data), prim = (c.criteria && c.criteria[0]) || { key: "safety", unit: "/100" };
    var meta = f.y + " · " + fmtSpec(f[prim.key], prim, !0) + " " + prim.unit;
    return '<div class="vcard" style="--paint:' + paintHex(data, f) + '"><div class="vcard-photo"><img class="vcard-img" src="' + imgUrl(data, f, "card") + '" width="840" height="600" alt="' + esc(f.b + " " + f.m) + '" loading="lazy" decoding="async"></div><div class="vcard-blur" aria-hidden="true"></div><div class="vcard-shade" aria-hidden="true"></div><div class="vcard-top" aria-hidden="true"><span class="vcard-flag">' + badgeSvg() + '</span><span class="vcard-heart"><svg><use href="#i-heart"/></svg></span></div><div class="vcard-info"><p class="vcard-brand">' + esc(f.b) + '</p><p class="vcard-model">' + esc(f.m) + '</p><div class="vcard-row"><p class="vcard-meta">' + esc(meta) + "</p>" + (featured ? '<span class="vcard-dream">Rust 2024</span>' : "") + "</div></div></div>";
  }

  function renderFiche(data, f, featured) {
    var tiles = cfg(data).specTiles || [];
    var tags = [];
    if (featured) tags.push("Chuẩn Rust");
    tags.push(ORIGINS[f.o] || f.o);
    if (f.arch) tags.push(f.arch);
    if (f.tags) f.tags.slice(0, 3).forEach(function (t) { tags.push(t); });
    var specsHtml = tiles.map(function (t, idx) {
      var raw = f[t.key], isZeroSpecial = t.specialZeroLabel && raw != null && raw < 1;
      var txt = isZeroSpecial ? t.specialZeroLabel : (typeof raw === "number" ? fmtSpec(raw, t, !0) : (raw || "–"));
      var unit = isZeroSpecial ? "" : (t.unit || "");
      return '<li class="spec" style="--i:' + idx + '"><svg class="spec-ic" aria-hidden="true"><use href="#i-' + t.icon + '"/></svg><p class="spec-v"><b>' + esc(txt) + "</b>" + (unit ? "<small>" + esc(unit) + "</small>" : "") + '</p><p class="spec-l">' + esc(t.label) + "</p></li>";
    }).join("") + '<li class="spec" style="--i:9"><svg class="spec-ic" aria-hidden="true"><use href="#i-globe"/></svg><p class="spec-v">' + badgeSvg() + '</p><p class="spec-l">' + esc(f.pl || ORIGINS[f.o] || f.o) + "</p></li>";
    var tagsHtml = tags.map(function (tg, idx) { return '<li style="--i:' + idx + '">' + esc(tg) + "</li>"; }).join("");
    return '<div class="idcard"><div class="idcard-top"><div class="idcard-id"><p class="idcard-brand" style="color:' + brandCol(data, f.b) + '">' + esc(f.b) + '</p><p class="idcard-model">' + esc(f.m) + '</p><p class="idcard-meta">' + f.y + (f.cat ? " <i>·</i> " + esc(f.cat) : "") + '</p></div><div class="idcard-actions" aria-hidden="true"><span class="gbtn"><svg><use href="#i-heart"/></svg></span><span class="gbtn"><svg><use href="#i-share"/></svg></span></div></div><ul class="idcard-tags">' + tagsHtml + '</ul></div><p class="micro">Thông số kỹ thuật</p><ul class="specs">' + specsHtml + "</ul>";
  }

  function renderDuelCar(data, f, side) {
    var sn = shortName(f), sub = f.cat ? '<p class="duel-model">' + esc(f.cat + " · " + f.arch) + "</p>" : "";
    return '<div class="duel-car-top"><span>' + esc(f.b) + "</span><span>" + f.y + "</span></div><h3>" + esc(sn[0]) + (sn[1] ? " <em>" + esc(sn[1]) + "</em>" : "") + '</h3><div class="duel-media"><img src="' + imgUrl(data, f, "840") + '" width="840" height="600" alt="' + esc(f.b + " " + displayName(f)) + '" loading="lazy" decoding="async"><span class="duel-badge" aria-hidden="true"><i>0' + (side + 1) + '</i><span>· ĐỐI THỦ</span></span><span class="duel-change-label" aria-hidden="true">Đổi lệnh</span></div>' + sub + '<button class="duel-change" type="button" data-pick="' + side + '" aria-label="Chọn lệnh đối đầu 0' + (side + 1) + '"></button>';
  }

  function renderDuelRows(res) {
    return res.lines.map(function (ln) {
      var def = ln.def;
      var cell = function (side) {
        var raw = res.cars[side][def.key], isSpecial = def.specialZeroLabel && raw != null && raw < 1;
        var cls = "dv dv" + side + (ln.w === side ? " is-win" : "");
        if (isSpecial) return '<span class="' + cls + ' duel-elec">' + esc(def.specialZeroLabel) + "</span>";
        var txt = fmtSpec(ln.v[side], def, !0);
        return '<span class="' + cls + '">' + txt + (ln.v[side] != null ? "<small>" + esc(def.unit) + "</small>" : "") + "</span>";
      };
      return '<li data-win="' + (ln.w >= 0 ? ln.w : "") + '">' + cell(0) + "<b>" + esc(def.label) + "</b>" + cell(1) + "</li>";
    }).join("");
  }

  function renderPickerItem(data, f, current, disabled) {
    var prim = (cfg(data).criteria && cfg(data).criteria[0]) || { key: "safety", unit: "/100" }, sn = shortName(f);
    return '<li><button type="button" class="pick" data-id="' + f.id + '"' + (current ? ' aria-current="true"' : "") + (disabled ? " disabled" : "") + '><img src="' + imgUrl(data, f, "160") + '" width="160" height="160" alt="" decoding="async"><span class="pick-text"><span class="pick-brand">' + esc(f.b) + '</span><span class="pick-model">' + esc(sn[0]) + (sn[1] ? " <em>" + esc(sn[1]) + "</em>" : "") + '</span><span class="pick-meta">' + f.y + " · " + fmtSpec(f[prim.key], prim, !0) + " " + esc(prim.unit) + "</span></span></button></li>";
  }

  var hasLinear = !!(M.CSS && CSS.supports && CSS.supports("transition-timing-function", "linear(0, 1)"));
  function spring(period, zeta, fallback) {
    var omega = 2 * Math.PI / period, wd = omega * Math.sqrt(1 - zeta * zeta);
    var dur = Math.log(1e3) / (zeta * omega), pts = [];
    for (var i = 0; i <= 48; i++) { var t = dur * i / 48; pts.push((1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + zeta * omega / wd * Math.sin(wd * t))).toFixed(4)); }
    pts[48] = "1";
    return { ms: Math.round(dur * 1e3), easing: hasLinear ? "linear(" + pts.join(", ") + ")" : fallback };
  }
  if (hasLinear) {
    oe.style.setProperty("--spring-phase", spring(.45, .86, "").easing);
    oe.style.setProperty("--spring-reveal", spring(.6, .74, "").easing);
    oe.style.setProperty("--spring-row", spring(.5, .78, "").easing);
  }

  function initStudioLight() {
    if (!finePtr.matches) return;
    var light = G.createElement("div"); light.className = "studio-light"; light.setAttribute("aria-hidden", "true");
    G.body.insertBefore(light, G.body.firstChild); oe.classList.add("has-light");
    var glints = $("[data-glint]"), vis = [];
    if ("IntersectionObserver" in M) {
      var io = new IntersectionObserver(function (entries) { entries.forEach(function (e) { var i = vis.indexOf(e.target); if (e.isIntersecting && i < 0) vis.push(e.target); else if (!e.isIntersecting && i >= 0) vis.splice(i, 1); }); });
      glints.forEach(function (el) { io.observe(el); });
    }
    var tgt = { x: M.innerWidth * .5, y: M.innerHeight * .3 }, cur = { x: tgt.x, y: tgt.y }, raf = 0, last = 0, on = !1;
    var step = function (now) {
      raf = 0; var dt = last ? Math.min(.05, (now - last) / 1e3) : 1 / 60; last = now;
      var k = W() ? 1 : 1 - Math.exp(-9 * dt);
      cur.x += (tgt.x - cur.x) * k; cur.y += (tgt.y - cur.y) * k;
      light.style.transform = "translate3d(" + (cur.x - 700).toFixed(1) + "px," + (cur.y - 700).toFixed(1) + "px,0)";
      vis.forEach(function (el) { var r = el.getBoundingClientRect(); el.style.setProperty("--mx", (cur.x - r.left).toFixed(0) + "px"); el.style.setProperty("--my", (cur.y - r.top).toFixed(0) + "px"); });
      if (Math.abs(tgt.x - cur.x) + Math.abs(tgt.y - cur.y) > .5) raf = requestAnimationFrame(step); else last = 0;
    };
    var kick = function () { if (!raf) raf = requestAnimationFrame(step); };
    M.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; tgt.x = e.clientX; tgt.y = e.clientY; if (!on) { on = !0; oe.classList.add("light-on"); } kick(); }, { passive: !0 });
    M.addEventListener("scroll", kick, { passive: !0 });
    G.addEventListener("mouseleave", function () { on = !1; oe.classList.remove("light-on"); });
  }

  function initDemo() {
    var root = w("[data-demo]"); if (!root) return;
    var inp = w(".demo-input", root), list = w(".demo-list", root), cardBox = w("[data-demo-card]", root), ficheBox = w("[data-demo-fiche]", root);
    var timers = [], fillT = 0, state = "final", manual = !1;
    var after = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
    var clearAll = function () { timers.forEach(clearTimeout); timers = []; };
    var setList = function (data, rows) { list.innerHTML = rows.map(function (r) { return renderRow(data, r, !1); }).join(""); list.scrollTop = 0; };
    var arm = function (data) { clearAll(); inp.textContent = ""; setList(data, []); root.classList.remove("is-filling", "is-typing"); root.classList.add("is-ghost"); state = "armed"; };
    var fill = function (data, item) {
      cardBox.innerHTML = renderVCard(data, item, !0); ficheBox.innerHTML = renderFiche(data, item, !0);
      root.classList.remove("is-ghost", "is-filling"); root.offsetWidth; root.classList.add("is-filling");
      clearTimeout(fillT); fillT = setTimeout(function () { root.classList.remove("is-filling"); }, 2600);
    };
    list.addEventListener("click", function (e) {
      var li = e.target.closest("[data-demo-pick]"); if (!li || !cache) return;
      var chosen = cache.byKey[li.getAttribute("data-demo-pick")]; if (!chosen) return;
      manual = !0; clearAll(); root.classList.remove("is-typing");
      inp.textContent = chosen.m;
      $(".row", list).forEach(function (el) { el.classList.toggle("is-selected", el === li); el.classList.remove("is-active"); });
      fill(cache, chosen); state = "done";
    });
    var play = function (data) {
      state = "playing";
      var c = cfg(data), query = c.demoQuery || "cargo", targetKey = c.demoTargetKey || (data.items[0] && data.items[0].k);
      var item = data.byKey[targetKey] || data.items[0], rows = data.demoRows || data.items.slice(0, 5), targetIdx = 2;
      rows.forEach(function (r, idx) { if (r.k === targetKey) targetIdx = idx; });
      root.classList.add("is-typing");
      var t = 420;
      query.split("").forEach(function (ch, idx) {
        t += 95 + Math.round(Math.abs(Math.sin(idx * 7.3)) * 60);
        after(t, function () { inp.textContent = query.slice(0, idx + 1); setList(data, rows); });
      });
      t += 520;
      for (var i = 0; i <= targetIdx; i++) (function (idx) { after(t + idx * 140, function () { $(".row", list).forEach(function (el, k) { el.classList.toggle("is-active", k === idx); }); }); })(i);
      t += targetIdx * 140 + 300;
      after(t, function () { var el = $(".row", list)[targetIdx]; if (el) el.classList.add("is-pressed"); });
      after(t + 170, function () { var el = $(".row", list)[targetIdx]; if (el) { el.classList.remove("is-pressed", "is-active"); el.classList.add("is-selected"); } root.classList.remove("is-typing"); fill(data, item); });
      after(t + 2900, function () { state = "done"; });
    };
    near(root, function () {
      loadData(function (data) {
        var rows = data.demoRows || data.items.slice(0, 5);
        var targetKey = cfg(data).demoTargetKey || (data.items[0] && data.items[0].k);
        if (W() || !("IntersectionObserver" in M)) {
          list.innerHTML = rows.map(function (r) { return renderRow(data, r, r.k === targetKey); }).join("");
          return;
        }
        arm(data);
        new IntersectionObserver(function (entries) {
          var e = entries[0]; if (W() || manual) return;
          if (e.isIntersecting && e.intersectionRatio >= .35 && state === "armed") play(data);
          else if (!e.isIntersecting && state === "done") arm(data);
        }, { threshold: [0, .35, .6] }).observe(root);
      });
    }, "120% 0px");
  }

  function closeDialog(dlg) {
    if (!dlg || !dlg.open || dlg.classList.contains("is-closing")) return;
    if (W()) { dlg.close(); return; }
    dlg.classList.add("is-closing");
    var done = function () { dlg.removeEventListener("animationend", onEnd); dlg.classList.remove("is-closing"); if (dlg.open) dlg.close(); };
    var onEnd = function (e) { if (e.target === dlg) done(); };
    dlg.addEventListener("animationend", onEnd); setTimeout(done, 380);
  }

  function initArena() {
    var root = w("[data-arena]"); if (!root) return;
    var duel = w("[data-duel]", root), carsEl = $(".duel-car", duel), rowsEl = w(".duel-rows", duel);
    var scores = $("[data-score]", duel), verdictEl = w(".duel-verdict", duel);
    var replayBtn = w("[data-duel-replay]", root), cardBtn = w("[data-card-open]", root);
    var pickerDlg = w("#battle-picker"), cardDlg = w("#battle-card");
    var pair = null, res = null, timers = [], status = "idle", pts = [0, 0];
    var after = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
    var clearAll = function () { timers.forEach(clearTimeout); timers = []; };
    var scSpring = spring(.4, .62, "cubic-bezier(.2,.9,.25,1.08)");

    var setScore = function (idx, val, anim) {
      var el = scores[idx], prev = el.querySelector("span:not(.is-out)");
      if (prev && prev.textContent === String(val)) return;
      var sp = G.createElement("span"); sp.textContent = String(val);
      if (!anim || W() || !sp.animate) { el.textContent = ""; el.appendChild(sp); return; }
      el.appendChild(sp);
      sp.animate([{ transform: "translate3d(0,48%,0)", opacity: 0, filter: "blur(6px)" }, { transform: "none", opacity: 1, filter: "blur(0)" }], { duration: scSpring.ms, easing: scSpring.easing });
      if (prev) { prev.classList.add("is-out"); var rm = function () { if (prev.parentNode) prev.parentNode.removeChild(prev); }; prev.animate([{ transform: "none", opacity: 1, filter: "blur(0)" }, { transform: "translate3d(0,-48%,0)", opacity: 0, filter: "blur(6px)" }], { duration: 380, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }).onfinish = rm; setTimeout(rm, 460); }
    };
    var markLead = function () { scores[0].classList.toggle("is-leading", pts[0] > pts[1]); scores[1].classList.toggle("is-leading", pts[1] > pts[0]); };
    var markWin = function (on) { carsEl.forEach(function (el, idx) { el.classList.toggle("is-winner", on && idx === res.winner); el.classList.toggle("is-loser", on && res.winner >= 0 && idx !== res.winner); }); };
    var renderAll = function () {
      res = compareItems(cache, pair[0], pair[1]);
      carsEl.forEach(function (el, idx) { el.innerHTML = renderDuelCar(cache, pair[idx], idx); });
      rowsEl.innerHTML = renderDuelRows(res);
      var wi = res.winner;
      w(".duel-verdict-kicker", verdictEl).textContent = wi < 0 ? "Hòa điểm" : "Chiến thắng";
      w(".duel-verdict-brand", verdictEl).textContent = wi < 0 ? "" : pair[wi].b;
      w(".duel-verdict-name", verdictEl).textContent = wi < 0 ? displayName(pair[0]) + " · " + displayName(pair[1]) : displayName(pair[wi]);
      w(".duel-verdict-score", verdictEl).textContent = res.score[0] + " – " + res.score[1];
    };
    var finishInstant = function () { clearAll(); duel.classList.remove("is-verdict"); $("li", rowsEl).forEach(function (li) { li.classList.add("is-in"); }); pts = res.score.slice(); setScore(0, pts[0], !1); setScore(1, pts[1], !1); markLead(); markWin(!0); status = "done"; if (replayBtn) replayBtn.disabled = !1; };
    var dismissVerdict = function () { if (status !== "verdict") return; clearAll(); duel.classList.remove("is-verdict"); status = "done"; if (replayBtn) replayBtn.disabled = !1; };
    var runDuel = function () {
      clearAll(); duel.classList.remove("is-verdict"); duel.classList.add("is-armed");
      var lis = $("li", rowsEl); lis.forEach(function (li) { li.classList.remove("is-in"); });
      pts = [0, 0]; setScore(0, 0, !1); setScore(1, 0, !1); markLead(); markWin(!1);
      status = "running"; if (replayBtn) replayBtn.disabled = !0;
      var i = 0;
      var tick = function () {
        var li = lis[i]; li.classList.add("is-in");
        var win = li.getAttribute("data-win");
        if (win === "0" || win === "1") { pts[+win]++; setScore(+win, pts[+win], !0); markLead(); }
        if (i < lis.length - 1) { i++; after(540, tick); return; }
        markWin(!0); after(960, function () { duel.classList.add("is-verdict"); status = "verdict"; after(2500, dismissVerdict); });
      };
      after(720, tick);
    };
    var replay = function () { W() ? finishInstant() : runDuel(); };
    if (verdictEl) verdictEl.addEventListener("click", dismissVerdict);
    if (replayBtn) replayBtn.addEventListener("click", replay);

    loadData(function (data) {
      var list = data.items || [];
      var defPair = cfg(data).defaultDuel || [list[2] && list[2].k, list[3] && list[3].k];
      pair = [data.byKey[defPair[0]] || list[0], data.byKey[defPair[1]] || list[1]];
      renderAll();
      if (W() || !("IntersectionObserver" in M)) { finishInstant(); return; }
      duel.classList.add("is-armed"); $("li", rowsEl).forEach(function (li) { li.classList.remove("is-in"); });
      pts = [0, 0]; setScore(0, 0, !1); setScore(1, 0, !1); markLead(); markWin(!1);
      var io = new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (!e.isIntersecting || status !== "idle") return; var need = Math.min(.85, .8 * M.innerHeight / Math.max(1, e.boundingClientRect.height)); if (e.intersectionRatio >= need - .05) { io.disconnect(); runDuel(); } }); }, { threshold: [0, .2, .35, .5, .6, .7, .8, .9] });
      io.observe(duel);
    });

    var pickSide = 0, pickGrid = pickerDlg && w(".picker-grid", pickerDlg), triggerEl = null;
    root.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-pick]"); if (!btn || !pickerDlg || !cache) return;
      pickSide = +btn.getAttribute("data-pick"); triggerEl = btn;
      var other = pair[1 - pickSide], cur = pair[pickSide];
      pickGrid.innerHTML = (cache.battle || []).map(function (k) { var f = cache.byKey[k]; return f ? renderPickerItem(cache, f, f === cur, f === other) : ""; }).join("");
      var title = w(".picker-title", pickerDlg); title.textContent = title.getAttribute("data-title-" + (pickSide + 1));
      pickerDlg.showModal();
    });
    if (pickerDlg) {
      pickerDlg.addEventListener("click", function (e) {
        var btn = e.target.closest(".pick");
        if (btn && !btn.disabled) { var chosen = cache.byId[btn.getAttribute("data-id")]; if (chosen) { pair[pickSide] = chosen; renderAll(); closeDialog(pickerDlg); status = "idle"; setTimeout(replay, W() ? 0 : 380); } return; }
        if (e.target.closest("[data-close]") || e.target === pickerDlg) closeDialog(pickerDlg);
      });
      pickerDlg.addEventListener("cancel", function (e) { e.preventDefault(); closeDialog(pickerDlg); });
      pickerDlg.addEventListener("close", function () { if (triggerEl && triggerEl.isConnected) triggerEl.focus({ preventScroll: !0 }); });
    }

    var canvas = cardDlg && w("canvas", cardDlg), blob = null;
    if (cardBtn && cardDlg) {
      cardBtn.addEventListener("click", function () {
        if (!res || !cardDlg.showModal) return;
        blob = null; cardDlg.classList.remove("is-revealed"); cardDlg.showModal();
        drawPoster(canvas, cache, res).then(function () {
          requestAnimationFrame(function () { cardDlg.classList.add("is-revealed"); });
          try { canvas.toBlob(function (b) { blob = b; }, "image/png"); } catch (err) {}
        });
      });
      var dlBtn = w("[data-card-download]", cardDlg);
      if (dlBtn) dlBtn.addEventListener("click", function () {
        var fname = (cfg(cache).brandName || "Rustfolio") + "-Spec-Battle.png";
        var go = function (b) { if (!b) return; var a = G.createElement("a"), url = URL.createObjectURL(b); a.href = url; a.download = fname; G.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 4000); };
        blob ? go(blob) : canvas.toBlob(function (b) { blob = b; go(b); }, "image/png");
      });
      cardDlg.addEventListener("click", function (e) {
        if (e.target.closest("[data-card-replay]")) { closeDialog(cardDlg); setTimeout(replay, W() ? 0 : 320); return; }
        if (e.target.closest("[data-close]") || e.target === cardDlg) closeDialog(cardDlg);
      });
      cardDlg.addEventListener("cancel", function (e) { e.preventDefault(); closeDialog(cardDlg); });
      cardDlg.addEventListener("close", function () { cardBtn.focus({ preventScroll: !0 }); });
    }
  }

  var FONT_S = '"Cormorant Garamond", "Iowan Old Style", Georgia, serif';
  var FONT_U = '-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, "Helvetica Neue", Arial, sans-serif';
  var FONT_M = '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  var PAL = { card: "#0C0B09", ink: "#F5F2EA", accent: "#C9A961", surface2: "#1A1A1A" };
  function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r); ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.closePath(); }

  /* Pure Canvas 2D Battle Card Poster (1080x1350) — 100% CORS-clean even on file:// */
  function drawPoster(canvas, data, res) {
    var c = cfg(data), wi = res.winner === 1 ? 1 : 0, li = 1 - wi, winIt = res.cars[wi], loseIt = res.cars[li];
    var wordmark = (c.wordmark || "RUSTFOLIO").toUpperCase(), handle = c.handle || "@rustfolio.rs";
    return Promise.resolve().then(function () {
      var heroIm = M.RustStudioTextures ? M.RustStudioTextures.getItemCanvas(winIt.k, 1080, 840) : null;
      var vsIm = M.RustStudioTextures ? M.RustStudioTextures.getItemCanvas(loseIt.k, 160, 160) : null;
      var sc = 3, W = 360, H = 450;
      canvas.width = W * sc; canvas.height = H * sc;
      var r = canvas.getContext("2d"); r.setTransform(sc, 0, 0, sc, 0, 0); r.textBaseline = "alphabetic";
      var tracked = function (str, x, y, sp, align) { var tot = 0, ws = []; for (var i = 0; i < str.length; i++) { var cw = r.measureText(str[i]).width; ws.push(cw); tot += cw + (i < str.length - 1 ? sp : 0); } var cx = align === "right" ? x - tot : x; for (var j = 0; j < str.length; j++) { r.fillText(str[j], cx, y); cx += ws[j] + sp; } return tot; };
      var measureT = function (str, sp) { return r.measureText(str).width + Math.max(0, str.length - 1) * (sp || 0); };

      r.fillStyle = PAL.card; r.fillRect(0, 0, W, H);
      var glow = r.createRadialGradient(W * .15, H * .78, 0, W * .15, H * .78, 220);
      glow.addColorStop(0, rgba(PAL.accent, .12)); glow.addColorStop(1, rgba(PAL.accent, 0));
      r.fillStyle = glow; r.fillRect(0, 0, W, H);

      var q = 280;
      if (heroIm) { r.save(); r.beginPath(); r.rect(0, 0, W, q); r.clip(); r.drawImage(heroIm, 0, 0, W, q); r.restore(); }
      var topS = r.createLinearGradient(0, 0, 0, q * .46); topS.addColorStop(0, "rgba(0,0,0,0.62)"); topS.addColorStop(1, "rgba(0,0,0,0)"); r.fillStyle = topS; r.fillRect(0, 0, W, q * .46);
      var botS = r.createLinearGradient(0, 0, 0, q); botS.addColorStop(.42, rgba(PAL.card, 0)); botS.addColorStop(.8, rgba(PAL.card, .78)); botS.addColorStop(1, PAL.card); r.fillStyle = botS; r.fillRect(0, 0, W, q);

      var y = 31;
      if (M.RustStudioTextures) M.RustStudioTextures.drawBrandBadge(r, 20, 20, 22);
      r.font = "600 10px " + FONT_U; r.fillStyle = PAL.ink; tracked(wordmark, 50, y + 3.6, 2.8);

      var isTie = res.winner < 0, sW = res.score[wi], sL = res.score[li];
      r.font = "500 30px " + FONT_S;
      var wL = r.measureText(String(sL)).width, wW = r.measureText(String(sW)).width, wD = r.measureText("–").width, rx = W - 20, ry = y + 10.5;
      r.fillStyle = rgba(PAL.ink, isTie ? 1 : .7); r.fillText(String(sL), rx - wL, ry);
      r.fillStyle = rgba(PAL.ink, .5); r.fillText("–", rx - wL - 2 - wD, ry - 4);
      r.fillStyle = isTie ? PAL.ink : PAL.accent; r.fillText(String(sW), rx - wL - 2 - wD - 2 - wW, ry);
      r.font = "600 10px " + FONT_U; r.fillStyle = rgba(PAL.ink, .7); tracked("SPEC BATTLE", rx - wL - wD - wW - 14, y + 3.6, 3.0, "right");

      var hl = highlights(res, wi), colW = (W - 40 - 15 * (hl.length - 1)) / Math.max(hl.length, 1);
      var ce = 24, ke = 9.5, ye = 7.5, be = 9.2, Le = 388 - (ce * 1.21 + 3 + ye * 1.2 + 3 + be * 1.2);
      var ie = Le - 14 - (18 + 7 + 11 + 7 + (34 * 1.21 - 4) + 7 + 2 + 36);

      r.font = "700 8px " + FONT_U; var cap = isTie ? "HÒA ĐIỂM" : "CHIẾN THẮNG", capW = measureT(cap, 1.4) + 16;
      r.fillStyle = PAL.accent; rrect(r, 20, ie, capW, 18, 9); r.fill(); r.fillStyle = PAL.surface2; tracked(cap, 28, ie + 12.4, 1.4); ie += 25;
      r.font = "600 9px " + FONT_U; r.fillStyle = PAL.accent; tracked(winIt.b.toUpperCase() + " · " + winIt.y, 20, ie + 8.6, 1.8); ie += 14;
      var title = displayName(winIt), tSize = 34; r.font = "500 " + tSize + "px " + FONT_S;
      if (r.measureText(title).width > W - 40) { tSize = Math.max(20, 34 * (W - 40) / r.measureText(title).width); r.font = "500 " + tSize + "px " + FONT_S; }
      r.fillStyle = PAL.ink; r.fillText(title, 20, ie + 34 * 1.21 * .78 - (34 - tSize) * .3); ie += 34 * 1.21 + 9;

      var opp = displayName(loseIt); r.font = "italic 500 13px " + FONT_S; var vsW = measureT("VS", 1.2);
      r.font = "600 13px " + FONT_U; var oppW = Math.min(r.measureText(opp).width, W - 120), pillW = 10 + vsW + 8 + 26 + 8 + oppW + 12;
      r.fillStyle = rgba(PAL.card, .68); rrect(r, 20, ie, pillW, 36, 18); r.fill(); r.strokeStyle = "rgba(255,255,255,0.10)"; r.lineWidth = 1; rrect(r, 20.5, ie + .5, pillW - 1, 35, 17.5); r.stroke();
      r.font = "italic 500 13px " + FONT_S; r.fillStyle = PAL.accent; tracked("VS", 30, ie + 22.4, 1.2);
      var ax = 30 + vsW + 8, ay = ie + 5;
      r.save(); r.beginPath(); r.arc(ax + 13, ay + 13, 13, 0, Math.PI * 2); r.clip();
      r.fillStyle = rgba(brandCol(data, loseIt.b), .45); r.fillRect(ax, ay, 26, 26); if (vsIm) r.drawImage(vsIm, ax, ay, 26, 26); r.restore();
      r.strokeStyle = "rgba(255,255,255,0.28)"; r.beginPath(); r.arc(ax + 13, ay + 13, 12.5, 0, Math.PI * 2); r.stroke();
      r.font = "600 13px " + FONT_U; r.fillStyle = rgba(PAL.ink, .94); r.fillText(opp, ax + 34, ie + 22.6);

      var cx = 20;
      hl.forEach(function (ln, idx) {
        var won = ln.w === wi, dy = Le + ce * .95, vW = fmtSpec(ln.v[wi], ln.def, !0), vL = fmtSpec(ln.v[li], ln.def, !0);
        r.font = "500 " + ce + "px " + FONT_S; r.fillStyle = won ? PAL.ink : rgba(PAL.ink, .65); r.fillText(vW, cx, dy);
        var vw = r.measureText(vW).width;
        if (ln.v[wi] != null) { r.font = "600 " + ke + "px " + FONT_U; r.fillStyle = won ? PAL.accent : rgba(PAL.ink, .42); r.fillText(ln.def.unit, cx + vw + 3, dy); }
        r.font = "600 " + ye + "px " + FONT_U; r.fillStyle = rgba(PAL.ink, .42); tracked(ln.def.label.toUpperCase(), cx, dy + 3 + ye * 1.15, 1.0);
        r.font = "400 " + be + "px " + FONT_M; r.fillStyle = rgba(PAL.ink, .55); r.fillText("vs " + vL + (ln.v[li] != null ? " " + ln.def.unit : ""), cx, dy + 3 + ye * 1.2 + 3 + be * 1.05);
        cx += colW; if (idx < hl.length - 1) { r.fillStyle = "rgba(255,255,255,0.09)"; r.fillRect(cx, Le + 8, 1, 40); cx += 15; }
      });

      var now = new Date(), dStr = pad2(now.getDate()) + " · " + pad2(now.getMonth() + 1) + " · " + String(now.getFullYear()).slice(2);
      r.fillStyle = "rgba(255,255,255,0.09)"; r.fillRect(20, 404, W - 40, .6);
      r.font = "600 9.5px " + FONT_U; r.fillStyle = PAL.accent; tracked(handle, 20, 427, 1.6);
      r.font = "600 8.5px " + FONT_U; r.fillStyle = rgba(PAL.ink, .42); tracked(dStr, W - 20, 427, 1.4, "right");
      r.setTransform(1, 0, 0, 1, 0, 0);
    });
  }

  function initStorybook() {
    var root = w("[data-storybook]"); if (!root) return;
    var stage = w(".sb-stage", root), stories = $(".sb-story", root), steps = $(".sb-steps [data-step]", root);
    var n = stories.length, maxI = n - 1, lefts = stories.map(function (s) { return w(".sb-page--l", s); }), rights = stories.map(function (s) { return w(".sb-page--r", s); });
    var leaf = w(".sb-leaf", root), front = w(".sb-face--front", leaf), back = w(".sb-face--back", leaf), castL = w(".sb-cast--l", root), castR = w(".sb-cast--r", root);
    var wideMQ = M.matchMedia("(min-width: 1001px)"), mode = "", pairKey = "", curIdx = -1, curS = 0, tgtS = 0, raf = 0, lastT = 0;
    var clonePage = function (el) { var cl = el.cloneNode(!0); $("[id]", cl).forEach(function (x) { x.removeAttribute("id"); }); $("img", cl).forEach(function (x) { x.loading = "eager"; }); return cl; };
    var mountLeaf = function (idx) { var k = mode + idx; if (pairKey === k) return; pairKey = k; front.textContent = ""; back.textContent = ""; if (mode === "spread") { front.appendChild(clonePage(rights[idx])); back.appendChild(clonePage(lefts[idx + 1])); } else front.appendChild(clonePage(stories[idx])); };
    var setStep = function (idx) { if (idx === curIdx) return; curIdx = idx; steps.forEach(function (b, k) { k === idx ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"); }); stories.forEach(function (s, k) { s.inert = mode !== "static" && k !== idx; }); };
    var draw = function () {
      if (mode === "static") return;
      var f = Math.min(maxI - 1, Math.max(0, Math.floor(curS))), y = Math.min(1, Math.max(0, (curS - f - .25) / .5));
      y = W() ? (y < .5 ? 0 : 1) : y * y * (3 - 2 * y);
      var turning = y > 0 && y < 1, settled = f + (y >= 1 ? 1 : 0), showL = turning ? f : settled, showR = turning ? f + 1 : settled;
      if (mode === "page") showL = showR;
      for (var i = 0; i < n; i++) { lefts[i].classList.toggle("is-shown", i === showL); rights[i].classList.toggle("is-shown", i === showR); }
      if (turning) { mountLeaf(f); var deg = mode === "spread" ? 180 * y : 94 * y, sh = Math.sin(deg * Math.PI / 180); leaf.style.transform = "rotateY(" + (-deg).toFixed(2) + "deg)"; front.style.setProperty("--shade", (.42 * sh).toFixed(3)); back.style.setProperty("--shade", (.42 * sh).toFixed(3)); castR.style.opacity = (deg < 90 ? sh : 0).toFixed(3); castL.style.opacity = (deg > 90 ? sh : 0).toFixed(3); }
      else { castR.style.opacity = 0; castL.style.opacity = 0; }
      leaf.classList.toggle("is-on", turning); root.style.setProperty("--sb-s", (f + y).toFixed(4)); root.style.setProperty("--sb-q", (maxI ? curS / maxI : 0).toFixed(4)); setStep(Math.min(maxI, Math.max(0, Math.round(f + y))));
    };
    var scrollP = function () { var r = root.getBoundingClientRect(), h = root.offsetHeight - stage.offsetHeight; return h > 0 ? Math.min(1, Math.max(0, -r.top / h)) : 0; };
    var tick = function (now) { raf = 0; var dt = lastT ? Math.min(.05, (now - lastT) / 1e3) : 1 / 60; lastT = now; var diff = tgtS - curS; if (W() || Math.abs(diff) < 5e-4 || Math.abs(diff) > 1.6) curS = tgtS; else curS += diff * (1 - Math.exp(-9 * dt)); draw(); if (curS !== tgtS) raf = requestAnimationFrame(tick); };
    var onScroll = function () { if (mode === "static") return; var r = root.getBoundingClientRect(); if (r.bottom < -M.innerHeight || r.top > M.innerHeight * 2) return; tgtS = scrollP() * maxI; if (!raf) { lastT = 0; raf = requestAnimationFrame(tick); } };
    var layout = function () { var nextMode = getComputedStyle(stage).position !== "sticky" ? "static" : wideMQ.matches ? "spread" : "page"; if (nextMode !== mode) { mode = nextMode; pairKey = ""; curIdx = -1; leaf.classList.remove("is-on"); if (mode === "static") stories.forEach(function (s, k) { s.inert = !1; lefts[k].classList.add("is-shown"); rights[k].classList.add("is-shown"); }); } if (mode !== "static") { curS = tgtS = scrollP() * maxI; draw(); } };
    M.addEventListener("scroll", onScroll, { passive: !0 }); M.addEventListener("resize", function () { layout(); onScroll(); });
    steps.forEach(function (btn, idx) { btn.addEventListener("click", function () { var h = root.offsetHeight - stage.offsetHeight, top = root.getBoundingClientRect().top + M.pageYOffset; M.scrollTo({ top: top + (maxI ? idx / maxI : 0) * h + (idx === 0 ? 2 : 0), behavior: W() ? "auto" : "smooth" }); }); });
    layout();
  }

  function initPrivacy() {
    var root = w("[data-privacy]"); if (!root) return;
    var eyeBtn = w(".pv-eye-btn", root), timers = [], state = "final", manual = !1;
    var after = function (ms, fn) { timers.push(setTimeout(fn, ms)); }, clearAll = function () { timers.forEach(clearTimeout); timers = []; };
    var isHidden = function () { return !root.classList.contains("is-clear"); };
    var setHidden = function (hide) { root.classList.toggle("is-clear", !hide); if (eyeBtn) { eyeBtn.setAttribute("aria-pressed", String(hide)); eyeBtn.setAttribute("aria-label", hide ? "Hiện giá trị bí mật" : "Ẩn giá trị bí mật"); } };
    var press = function () { root.classList.remove("is-press"); root.offsetWidth; root.classList.add("is-press"); };
    var unlock = function () { root.classList.remove("is-locked", "is-scanning", "is-success"); };
    if (eyeBtn) eyeBtn.addEventListener("click", function () { manual = !0; clearAll(); unlock(); if (!W()) press(); setHidden(!isHidden()); state = "done"; });
    if (W() || !("IntersectionObserver" in M)) return;
    var arm = function () { clearAll(); root.classList.add("is-instant"); root.classList.remove("is-scanning", "is-success", "is-press"); root.classList.add("is-locked"); setHidden(!1); root.offsetWidth; root.classList.remove("is-instant"); state = "armed"; };
    var play = function () { state = "playing"; after(500, function () { root.classList.add("is-scanning"); }); after(1700, function () { root.classList.add("is-success"); }); after(2350, unlock); after(3650, press); after(3830, function () { setHidden(!0); }); after(4600, function () { state = "done"; }); };
    near(root, function () { if (W() || manual) return; arm(); new IntersectionObserver(function (entries) { var e = entries[0]; if (W() || manual) return; if (e.isIntersecting && e.intersectionRatio >= .6 && state === "armed") play(); else if (!e.isIntersecting && state === "done") arm(); }, { threshold: [0, .6, .9] }).observe(root); }, "100% 0px");
  }

  function initCarnet() {
    var root = w("[data-carnet]"); if (!root) return;
    var strip = w(".cs-strip", root), bar = w(".cs-bar", root);
    var maxScroll = 0, pos = 0, phase = 0, phaseStart = 0, startPos = 0, elapsed = 0, lastT = 0, raf = 0, visible = !1;
    var seq = [{ hold: 1400 }, { to: 1, ms: 6200 }, { hold: 2400 }, { to: 0, ms: 1300 }];
    var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    var tick = function (now) {
      raf = 0; if (!visible || G.hidden || W()) { lastT = 0; return; }
      maxScroll = Math.max(0, strip.scrollHeight - root.clientHeight + 24);
      elapsed += lastT ? Math.min(64, now - lastT) : 16; lastT = now;
      var cur = seq[phase], dt = elapsed - phaseStart;
      if (cur.hold != null) { root.classList.remove("is-scrolling"); if (dt >= cur.hold) { phase = (phase + 1) % seq.length; phaseStart = elapsed; startPos = pos; } }
      else { root.classList.add("is-scrolling"); var u = Math.min(1, dt / cur.ms); pos = startPos + (cur.to - startPos) * ease(u); strip.style.transform = "translate3d(0," + (-pos * maxScroll).toFixed(1) + "px,0)"; if (bar) bar.style.transform = "translate3d(0," + (pos * root.clientHeight * .44).toFixed(1) + "px,0)"; if (u >= 1) { phase = (phase + 1) % seq.length; phaseStart = elapsed; startPos = pos; } }
      raf = requestAnimationFrame(tick);
    };
    if (W() || !("IntersectionObserver" in M)) return;
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .45; if (visible && !raf) raf = requestAnimationFrame(tick); }, { threshold: [0, .45] }).observe(root);
  }

  function initOwnersPin() {
    var mq = M.matchMedia("(max-width: 699px)");
    $("[data-owners-pin]").forEach(function (pin) {
      var stepsBox = w("[data-owners-steps]", pin), row = w(".owners-row", pin); if (!stepsBox || !row) return;
      var items = $(".owner-item", row), btns = $("button", stepsBox), maxI = items.length - 1, cur = -1;
      var setIdx = function (idx) { if (idx === cur) return; cur = idx; btns.forEach(function (b, i) { i === idx ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"); }); items.forEach(function (it, i) { it.classList.toggle("is-current", i === idx); }); };
      btns.forEach(function (b, i) { b.addEventListener("click", function () { row.scrollTo({ left: Math.max(0, items[i].offsetLeft - (row.clientWidth - items[i].offsetWidth) / 2), behavior: W() ? "auto" : "smooth" }); setIdx(i); }); });
      row.addEventListener("scroll", function () { if (!mq.matches) return; var ratio = row.scrollWidth > row.clientWidth ? row.scrollLeft / (row.scrollWidth - row.clientWidth) : 0; stepsBox.style.setProperty("--rs-s", (ratio * maxI).toFixed(4)); stepsBox.style.setProperty("--rs-q", ratio.toFixed(4)); setIdx(Math.round(ratio * maxI)); }, { passive: !0 });
      setIdx(0);
    });
  }

  return {
    boot: function () {
      var run = function () { initStudioLight(); initDemo(); initArena(); initStorybook(); initPrivacy(); initCarnet(); initOwnersPin(); };
      G.readyState === "loading" ? G.addEventListener("DOMContentLoaded", run) : run();
    }
  };
});
