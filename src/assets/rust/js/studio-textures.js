/* Rustfolio — HiDPI Procedural Studio Photography & Pixel-Locked WebGL2 Texture Engine
 * Generates 0.00px UV-F locked hero plates (plate-01/02/03), 8 WebGL2 constellation cards,
 * pixel-aligned 1320x2868 iPhone Home Screen, and CORS-safe 1080x1350 Battle Card art. */
(function (global) {
  "use strict";

  var HERO_UV_F = { u0: 0.243465, u1: 0.731643, v0: 0.114336, v1: 0.998473 };
  var FONT_SERIF = '"Cormorant Garamond", Georgia, "Times New Roman", serif';
  var FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Helvetica Neue", Arial, sans-serif';
  var FONT_MONO = '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace';

  var CARDS_META = {
    hero:   { key: "item-01-ivory",  brand: "RUST FOUNDATION", model: "Ownership",    meta: "2015 · Ivory Studio · Zero-Cost",   badge: "NO GC",   paint: "#d9d2c0", bgA: "#cfc0a3", bgB: "#7a684e", cmd: "let s2 = s1; // move",          sub: "An toàn bộ nhớ lúc biên dịch" },
    red:    { key: "item-05-red",    brand: "ERROR MODEL",     model: "Result<T,E>",  meta: "2015 · Carmine Red · Operator ?",   badge: "SAFE",    paint: "#b5161a", bgA: "#c81d25", bgB: "#250406", cmd: "fs::read_to_string(p)?;",       sub: "Xử lý lỗi tường minh" },
    green:  { key: "item-06-green",  brand: "BORROW CHECKER",  model: "&mut Borrow",  meta: "2015 · Racing Green · Exclusive",   badge: "STATIC",  paint: "#1f6b3f", bgA: "#27804d", bgB: "#071c10", cmd: "fn edit(s: &mut String)",       sub: "Aliasing XOR Mutability" },
    blue:   { key: "item-07-blue",   brand: "FUTURE CORE",     model: "async/.await", meta: "2019 · Royal Cobalt · Zero-Alloc",  badge: "ASYNC",   paint: "#1240c4", bgA: "#1b54e0", bgB: "#061238", cmd: "let body = fetch(u).await?;",   sub: "State machine bất đồng bộ" },
    yellow: { key: "item-09-yellow", brand: "CRATE ENGINE",    model: "cargo",        meta: "2014 · Canary Yellow · Build/Test", badge: "CLI",     paint: "#d7a205", bgA: "#e3af14", bgB: "#2a1f02", cmd: "cargo check · build · test",    sub: "Quản lý dự án & crates.io" },
    silver: { key: "item-08-silver", brand: "NULL-FREE STD",   model: "Option<T>",    meta: "2015 · Brushed Silver · Niche 0B",  badge: "NO NULL", paint: "#a7a9ad", bgA: "#b9bcc0", bgB: "#1d1e20", cmd: "if let Some(x) = map.get(k)",   sub: "Loại bỏ hoàn toàn nullptr" },
    black:  { key: "item-10-black",  brand: "RAW SYSTEMS",     model: "unsafe / FFI", meta: "2015 · Obsidian Black · extern C",  badge: "LOW-LVL", paint: "#3c3c3c", bgA: "#4b4b4d", bgB: "#080809", cmd: "extern \"C\" fn add(a, b)",     sub: "Con trỏ thô & giao tiếp C/C++" },
    tall:   { key: "item-02-satin",  brand: "STD ALLOC",       model: "Vec<T>",       meta: "2015 · Satin Silver · Heap Array",  badge: "O(1)",    paint: "#a9abae", bgA: "#aeb1b6", bgB: "#18191b", cmd: "let mut v = vec![1, 2, 3];",    sub: "Mảng động trên Heap" }
  };

  var ITEMS_PALETTE = {
    "item-01-ivory":    CARDS_META.hero,
    "item-02-satin":    CARDS_META.tall,
    "item-03-yellow":   { brand: "ZERO-COST",       model: "Iterator",      bgA: "#e6b310", bgB: "#291e02", cmd: ".iter().filter(..).map(..)",     sub: "Đánh giá lười · Tối ưu SIMD" },
    "item-04-crimson":  { brand: "PATTERN ENGINE",  model: "match",         bgA: "#cc1922", bgB: "#240305", cmd: "match x { Some(v) => v, _ => 0 }", sub: "Khớp mẫu toàn diện" },
    "item-05-red":      CARDS_META.red,
    "item-06-green":    CARDS_META.green,
    "item-07-blue":     CARDS_META.blue,
    "item-08-silver":   CARDS_META.silver,
    "item-09-yellow":   CARDS_META.yellow,
    "item-10-black":    CARDS_META.black,
    "item-11-ruby":     { brand: "SYNC PRIMITIVES", model: "Arc<Mutex<T>>", bgA: "#a8141c", bgB: "#1d0305", cmd: "*shared.lock().unwrap() += 1;",  sub: "Đa luồng không Data Race" },
    "item-12-sapphire": { brand: "STD COLLECTIONS", model: "HashMap<K,V>",  bgA: "#1c4fd6", bgB: "#051133", cmd: "*m.entry(k).or_insert(0) += 1;", sub: "SwissTable · Entry API O(1)" },
    "item-13-chrome":   { brand: "POLYMORPHISM",    model: "trait / impl",  bgA: "#c4c6ca", bgB: "#1c1d1f", cmd: "impl Display for Point { ... }", sub: "Static & Dynamic Dispatch" },
    "item-14-gunmetal": { brand: "AST META",        model: "macro_rules!",  bgA: "#4d5056", bgB: "#0a0a0c", cmd: "#[derive(Debug, Clone)]",        sub: "Macro an toàn trên cây AST" },
    "item-15-gold":     { brand: "LLVM COMPILER",   model: "rustc",         bgA: "#cfa028", bgB: "#241904", cmd: "rustc -O main.rs && ./main",     sub: "Biên dịch mã máy ngang C/C++" }
  };

  function makeCanvas(w, h) {
    var c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }

  function rrect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }

  function drawTracked(ctx, text, x, y, spacing, align) {
    var widths = [];
    var total = 0;
    for (var i = 0; i < text.length; i++) {
      var cw = ctx.measureText(text[i]).width;
      widths.push(cw);
      total += cw + (i < text.length - 1 ? spacing : 0);
    }
    var cx = align === "right" ? x - total : align === "center" ? x - total / 2 : x;
    for (var j = 0; j < text.length; j++) {
      ctx.fillText(text[j], cx, y);
      cx += widths[j] + spacing;
    }
  }

  /* Sculptural Ivory-Ceramic & Brushed-Brass Rust Core Monolith
   * Shared by plate-01, plate-02, plate-03 for EXACT 0.00px geometry lock! */
  function drawHeroMonolith(ctx, W, H, mode) {
    var cx = W * 0.49;
    var horizon = H * 0.77;

    if (mode === 1) {
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, W, H);
      var aura = ctx.createRadialGradient(cx + W * 0.05, H * 0.40, 10, cx + W * 0.04, H * 0.42, W * 0.28);
      aura.addColorStop(0, "rgba(218, 184, 124, 0.14)");
      aura.addColorStop(0.55, "rgba(180, 146, 92, 0.04)");
      aura.addColorStop(1, "rgba(10, 10, 10, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H);
    } else if (mode === 2) {
      ctx.fillStyle = "#0e0d0c";
      ctx.fillRect(0, 0, W, H);
      var mist1 = ctx.createRadialGradient(cx, H * 0.42, W * 0.03, cx, H * 0.45, W * 0.48);
      mist1.addColorStop(0, "rgba(186, 166, 134, 0.34)");
      mist1.addColorStop(0.45, "rgba(128, 114, 92, 0.14)");
      mist1.addColorStop(1, "rgba(10, 10, 10, 0)");
      ctx.fillStyle = mist1;
      ctx.fillRect(0, 0, W, H);
      var puffs = [
        [0.34, 0.46, 0.22, 0.11],
        [0.64, 0.40, 0.26, 0.10],
        [0.48, 0.26, 0.24, 0.13],
        [0.24, 0.62, 0.18, 0.07],
        [0.72, 0.58, 0.20, 0.08]
      ];
      for (var pi = 0; pi < puffs.length; pi++) {
        var pf = puffs[pi];
        var pg = ctx.createRadialGradient(W * pf[0], H * pf[1], 0, W * pf[0], H * pf[1], W * pf[2]);
        pg.addColorStop(0, "rgba(218, 200, 170, " + pf[3] + ")");
        pg.addColorStop(1, "rgba(20, 18, 15, 0)");
        ctx.fillStyle = pg;
        ctx.fillRect(0, 0, W, H);
      }
    } else {
      var bg3 = ctx.createRadialGradient(cx, H * 0.42, W * 0.04, cx, H * 0.46, W * 0.68);
      bg3.addColorStop(0, "#dfd3be");
      bg3.addColorStop(0.38, "#c9b796");
      bg3.addColorStop(0.75, "#9c8868");
      bg3.addColorStop(1, "#6f5e46");
      ctx.fillStyle = bg3;
      ctx.fillRect(0, 0, W, H);
    }

    var floorG = ctx.createLinearGradient(0, horizon - H * 0.02, 0, H);
    if (mode === 1) {
      floorG.addColorStop(0, "rgba(10,10,10,0)");
      floorG.addColorStop(0.18, "rgba(18,16,13,0.85)");
      floorG.addColorStop(1, "#0a0a0a");
    } else if (mode === 2) {
      floorG.addColorStop(0, "rgba(18,16,13,0)");
      floorG.addColorStop(0.22, "rgba(32,28,22,0.82)");
      floorG.addColorStop(1, "#0b0a09");
    } else {
      floorG.addColorStop(0, "rgba(154,135,104,0)");
      floorG.addColorStop(0.2, "rgba(138,118,88,0.52)");
      floorG.addColorStop(1, "#6c5b43");
    }
    ctx.fillStyle = floorG;
    ctx.fillRect(0, horizon - H * 0.02, W, H - horizon + H * 0.02);

    var reflA = mode === 1 ? 0.16 : mode === 2 ? 0.28 : 0.34;
    var rg = ctx.createRadialGradient(cx, horizon + H * 0.09, W * 0.01, cx, horizon + H * 0.10, W * 0.22);
    rg.addColorStop(0, "rgba(244, 232, 206, " + reflA + ")");
    rg.addColorStop(0.5, "rgba(201, 169, 97, " + (reflA * 0.35) + ")");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(cx - W * 0.26, horizon, W * 0.52, H - horizon);

    var mw = W * 0.275;
    var mh = H * 0.545;
    var mx = cx - mw * 0.5;
    var my = H * 0.225;
    var rad = mw * 0.075;

    var shA = mode === 1 ? 0.85 : mode === 2 ? 0.72 : 0.42;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, my + mh + H * 0.014, mw * 0.56, H * 0.028, 0, 0, Math.PI * 2);
    var cg = ctx.createRadialGradient(cx, my + mh + H * 0.014, mw * 0.08, cx, my + mh + H * 0.014, mw * 0.56);
    cg.addColorStop(0, "rgba(8,6,4," + shA + ")");
    cg.addColorStop(1, "rgba(8,6,4,0)");
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = mode === 1 ? 0.12 : mode === 2 ? 0.20 : 0.26;
    ctx.translate(0, (my + mh) * 2 + H * 0.018);
    ctx.scale(1, -0.34);
    rrect(ctx, mx, my, mw, mh, rad);
    ctx.fillStyle = mode === 3 ? "#f0e7d6" : "#b8a484";
    ctx.fill();
    ctx.restore();

    var ext = mw * 0.048;
    ctx.save();
    rrect(ctx, mx + ext, my + ext * 0.32, mw, mh, rad);
    var sideG = ctx.createLinearGradient(mx + mw, my, mx + mw + ext, my + mh);
    if (mode === 1) {
      sideG.addColorStop(0, "#383024");
      sideG.addColorStop(0.35, "#7d6846");
      sideG.addColorStop(1, "#12100d");
    } else if (mode === 2) {
      sideG.addColorStop(0, "#70624c");
      sideG.addColorStop(0.5, "#9c8764");
      sideG.addColorStop(1, "#2a241b");
    } else {
      sideG.addColorStop(0, "#b8a68a");
      sideG.addColorStop(0.45, "#8d7b60");
      sideG.addColorStop(1, "#5c4d3a");
    }
    ctx.fillStyle = sideG;
    ctx.fill();
    ctx.restore();

    ctx.save();
    rrect(ctx, mx, my, mw, mh, rad);
    var bodyG = ctx.createLinearGradient(mx, my, mx + mw, my + mh);
    if (mode === 1) {
      bodyG.addColorStop(0, "#100f0d");
      bodyG.addColorStop(0.45, "#191612");
      bodyG.addColorStop(0.78, "#3e3528");
      bodyG.addColorStop(1, "#15130f");
    } else if (mode === 2) {
      bodyG.addColorStop(0, "#5a5348");
      bodyG.addColorStop(0.38, "#938876");
      bodyG.addColorStop(0.82, "#756a58");
      bodyG.addColorStop(1, "#38322a");
    } else {
      bodyG.addColorStop(0, "#faf6ee");
      bodyG.addColorStop(0.38, "#eee6d7");
      bodyG.addColorStop(0.78, "#d9ceba");
      bodyG.addColorStop(1, "#c2b49b");
    }
    ctx.fillStyle = bodyG;
    ctx.fill();

    var rimG = ctx.createLinearGradient(mx, my + mh, mx + mw, my);
    if (mode === 1) {
      rimG.addColorStop(0, "rgba(255,235,195,0.02)");
      rimG.addColorStop(0.55, "rgba(235,205,148,0.18)");
      rimG.addColorStop(0.88, "rgba(255,244,218,0.86)");
      rimG.addColorStop(1, "rgba(255,232,185,0.55)");
    } else if (mode === 2) {
      rimG.addColorStop(0, "rgba(255,242,215,0.12)");
      rimG.addColorStop(0.65, "rgba(255,245,222,0.48)");
      rimG.addColorStop(1, "rgba(255,250,238,0.72)");
    } else {
      rimG.addColorStop(0, "rgba(110,92,66,0.28)");
      rimG.addColorStop(0.5, "rgba(255,255,255,0.65)");
      rimG.addColorStop(1, "rgba(255,252,245,0.92)");
    }
    ctx.lineWidth = Math.max(2, W * 0.0018);
    ctx.strokeStyle = rimG;
    ctx.stroke();

    var pad = mw * 0.095;
    var scrX = mx + pad;
    var scrY = my + pad * 1.08;
    var scrW = mw - pad * 2;
    var scrH = mh * 0.44;
    rrect(ctx, scrX, scrY, scrW, scrH, rad * 0.5);
    var scrG = ctx.createLinearGradient(scrX, scrY, scrX + scrW, scrY + scrH);
    scrG.addColorStop(0, mode === 1 ? "#070706" : "#121210");
    scrG.addColorStop(1, mode === 1 ? "#0b0a09" : "#191815");
    ctx.fillStyle = scrG;
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, W * 0.0012);
    ctx.strokeStyle = mode === 1 ? "rgba(220,190,130,0.22)" : mode === 2 ? "rgba(245,235,210,0.28)" : "rgba(120,104,78,0.38)";
    ctx.stroke();

    ctx.save();
    rrect(ctx, scrX, scrY, scrW, scrH, rad * 0.5);
    ctx.clip();
    var sheenG = ctx.createLinearGradient(scrX, scrY, scrX + scrW * 0.75, scrY + scrH * 0.85);
    sheenG.addColorStop(0, "rgba(255, 248, 232, " + (mode === 1 ? 0.04 : mode === 2 ? 0.08 : 0.14) + ")");
    sheenG.addColorStop(0.5, "rgba(255, 248, 232, 0)");
    ctx.fillStyle = sheenG;
    ctx.fillRect(scrX, scrY, scrW, scrH);

    var txtAlpha = mode === 1 ? 0.54 : mode === 2 ? 0.85 : 0.96;
    ctx.font = "600 " + Math.round(scrW * 0.052) + "px " + FONT_MONO;
    ctx.fillStyle = "rgba(201, 169, 97, " + txtAlpha + ")";
    ctx.fillText("fn main() -> Result<()> {", scrX + scrW * 0.07, scrY + scrH * 0.24);

    ctx.font = "500 " + Math.round(scrW * 0.048) + "px " + FONT_MONO;
    ctx.fillStyle = "rgba(242, 237, 228, " + (txtAlpha * 0.88) + ")";
    ctx.fillText("  let mut v = vec![1, 2, 3];", scrX + scrW * 0.07, scrY + scrH * 0.43);

    ctx.fillStyle = "rgba(242, 237, 228, " + (txtAlpha * 0.64) + ")";
    ctx.fillText("  v.iter().sum::<i32>();", scrX + scrW * 0.07, scrY + scrH * 0.60);
    ctx.fillText("  Ok(())", scrX + scrW * 0.07, scrY + scrH * 0.76);

    ctx.fillStyle = "rgba(201, 169, 97, " + (mode === 1 ? 0.75 : 0.95) + ")";
    ctx.fillRect(scrX + scrW * 0.07, scrY + scrH * 0.84, scrW * 0.14, Math.max(3, scrH * 0.028));
    ctx.restore();

    var kAreaY = scrY + scrH + pad * 0.75;
    var kAreaH = mh - (kAreaY - my) - pad * 0.92;
    var cols = 4, rows = 2;
    var gap = scrW * 0.036;
    var kw = (scrW - gap * (cols - 1)) / cols;
    var kh = (kAreaH - gap * (rows - 1)) / rows;
    var labels = ["fn", "let", "match", "&mut", "Result", "async", "unsafe", "cargo"];

    for (var rr = 0; rr < rows; rr++) {
      for (var cc = 0; cc < cols; cc++) {
        var idx = rr * cols + cc;
        var kx = scrX + cc * (kw + gap);
        var ky = kAreaY + rr * (kh + gap);
        var isCrimson = idx === 0;

        rrect(ctx, kx, ky + kh * 0.06, kw, kh, kw * 0.18);
        ctx.fillStyle = mode === 3 ? "rgba(80,66,46,0.28)" : "rgba(0,0,0,0.65)";
        ctx.fill();

        rrect(ctx, kx, ky, kw, kh * 0.94, kw * 0.16);
        var kg = ctx.createLinearGradient(kx, ky, kx + kw, ky + kh);
        if (isCrimson) {
          if (mode === 1) { kg.addColorStop(0, "#4a0c10"); kg.addColorStop(1, "#8c151c"); }
          else if (mode === 2) { kg.addColorStop(0, "#9e171f"); kg.addColorStop(1, "#5c0b10"); }
          else { kg.addColorStop(0, "#d41c24"); kg.addColorStop(1, "#8f0e14"); }
        } else {
          if (mode === 1) { kg.addColorStop(0, "#141210"); kg.addColorStop(1, "#2a241b"); }
          else if (mode === 2) { kg.addColorStop(0, "#6d6558"); kg.addColorStop(1, "#3b352c"); }
          else { kg.addColorStop(0, "#fbf8f2"); kg.addColorStop(1, "#ddd2be"); }
        }
        ctx.fillStyle = kg;
        ctx.fill();
        ctx.lineWidth = Math.max(1, W * 0.0009);
        ctx.strokeStyle = isCrimson
          ? (mode === 1 ? "rgba(255,150,150,0.32)" : "rgba(255,215,215,0.45)")
          : (mode === 1 ? "rgba(225,198,142,0.22)" : mode === 2 ? "rgba(255,244,224,0.26)" : "rgba(255,255,255,0.75)");
        ctx.stroke();

        ctx.font = "600 " + Math.round(kw * (labels[idx].length > 5 ? 0.18 : 0.22)) + "px " + FONT_MONO;
        ctx.textAlign = "center";
        ctx.fillStyle = isCrimson
          ? "rgba(248,243,234," + (mode === 1 ? 0.65 : 0.96) + ")"
          : (mode === 3 ? "rgba(42,35,26,0.78)" : "rgba(235,226,208," + (mode === 1 ? 0.45 : 0.85) + ")");
        ctx.fillText(labels[idx], kx + kw * 0.5, ky + kh * 0.54);
        ctx.textAlign = "left";
      }
    }

    ctx.font = "600 " + Math.round(mw * 0.028) + "px " + FONT_SANS;
    ctx.fillStyle = mode === 3 ? "rgba(68,54,36,0.58)" : "rgba(218,195,146," + (mode === 1 ? 0.35 : 0.55) + ")";
    drawTracked(ctx, "RUST · RUSTFOLIO MK.I", cx, my + mh - pad * 0.34, mw * 0.012, "center");

    if (mode === 1) {
      var vig = ctx.createRadialGradient(cx + W * 0.04, H * 0.46, W * 0.14, cx, H * 0.5, W * 0.56);
      vig.addColorStop(0, "rgba(10,10,10,0)");
      vig.addColorStop(0.65, "rgba(10,10,10,0.45)");
      vig.addColorStop(1, "rgba(10,10,10,0.96)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }

  function drawItemStudioPortrait(ctx, W, H, itemSpec) {
    var spec = itemSpec || CARDS_META.hero;
    var cx = W * 0.5;
    var horizon = H * 0.74;

    var bg = ctx.createRadialGradient(cx, H * 0.40, W * 0.04, cx, H * 0.46, W * 0.68);
    bg.addColorStop(0, spec.bgA);
    bg.addColorStop(0.55, spec.bgB);
    bg.addColorStop(1, "#090908");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    var fl = ctx.createLinearGradient(0, horizon - H * 0.02, 0, H);
    fl.addColorStop(0, "rgba(10,10,10,0)");
    fl.addColorStop(0.18, "rgba(8,8,8,0.82)");
    fl.addColorStop(1, "#060606");
    ctx.fillStyle = fl;
    ctx.fillRect(0, horizon - H * 0.02, W, H - horizon + H * 0.02);

    var glowF = ctx.createRadialGradient(cx, horizon + H * 0.08, W * 0.02, cx, horizon + H * 0.1, W * 0.36);
    glowF.addColorStop(0, spec.bgA);
    glowF.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = glowF;
    ctx.fillRect(0, horizon, W, H - horizon);
    ctx.restore();

    var bw = W * 0.66;
    var bh = H * 0.48;
    var bx = cx - bw * 0.5;
    var by = H * 0.17;
    var br = bw * 0.08;

    ctx.beginPath();
    ctx.ellipse(cx, by + bh + H * 0.015, bw * 0.54, H * 0.032, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,0,0.72)";
    ctx.fill();

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.translate(0, (by + bh) * 2 + H * 0.018);
    ctx.scale(1, -0.34);
    rrect(ctx, bx, by, bw, bh, br);
    ctx.fillStyle = spec.bgA;
    ctx.fill();
    ctx.restore();

    var depth = bw * 0.042;
    rrect(ctx, bx + depth, by + depth * 0.35, bw, bh, br);
    ctx.fillStyle = "rgba(0,0,0,0.52)";
    ctx.fill();

    rrect(ctx, bx, by, bw, bh, br);
    var chG = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    chG.addColorStop(0, "rgba(255,255,255,0.22)");
    chG.addColorStop(0.28, spec.bgA);
    chG.addColorStop(0.82, spec.bgB);
    chG.addColorStop(1, "#0b0b0a");
    ctx.fillStyle = chG;
    ctx.fill();
    ctx.lineWidth = Math.max(2, W * 0.0025);
    ctx.strokeStyle = "rgba(255,255,255,0.34)";
    ctx.stroke();

    var p = bw * 0.075;
    rrect(ctx, bx + p, by + p, bw - p * 2, bh - p * 2, br * 0.55);
    var dG = ctx.createLinearGradient(bx + p, by + p, bx + bw - p, by + bh - p);
    dG.addColorStop(0, "#141413");
    dG.addColorStop(1, "#080807");
    ctx.fillStyle = dG;
    ctx.fill();
    ctx.lineWidth = Math.max(1.2, W * 0.0014);
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.stroke();

    var dx = bx + p + bw * 0.055;
    var dy = by + p + bh * 0.14;
    ctx.beginPath();
    ctx.arc(dx + bw * 0.014, dy, bw * 0.014, 0, Math.PI * 2);
    ctx.fillStyle = spec.bgA;
    ctx.fill();

    ctx.font = "600 " + Math.round(bw * 0.032) + "px " + FONT_SANS;
    ctx.fillStyle = "rgba(245,242,234,0.5)";
    drawTracked(ctx, (spec.brand || "RUST").toUpperCase(), dx + bw * 0.05, dy + bw * 0.01, bw * 0.008);

    var cmdSize = Math.round(bw * (spec.model.length > 10 ? 0.095 : spec.model.length > 7 ? 0.118 : 0.155));
    ctx.font = "700 " + cmdSize + "px " + FONT_MONO;
    ctx.fillStyle = "#f5f2ea";
    ctx.fillText(spec.model, dx, by + bh * 0.50);

    ctx.font = "500 " + Math.round(bw * 0.038) + "px " + FONT_MONO;
    ctx.fillStyle = "#dcc590";
    ctx.fillText(spec.cmd || spec.model, dx, by + bh * 0.67);

    ctx.font = "400 " + Math.round(bw * 0.034) + "px " + FONT_SANS;
    ctx.fillStyle = "rgba(245,242,234,0.54)";
    ctx.fillText(spec.sub || "Rust core construct", dx, by + bh * 0.80);
  }

  function renderHeroCardCanvas(baseCanvas, meta, W, H) {
    var c = makeCanvas(W, H);
    var ctx = c.getContext("2d");
    ctx.drawImage(baseCanvas, 0, 0, W, H);

    var scTop = ctx.createLinearGradient(0, 0, 0, H * 0.22);
    scTop.addColorStop(0, "rgba(0,0,0,0.34)");
    scTop.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = scTop;
    ctx.fillRect(0, 0, W, H * 0.22);

    var scBot = ctx.createLinearGradient(0, H * 0.48, 0, H);
    scBot.addColorStop(0, "rgba(0,0,0,0)");
    scBot.addColorStop(0.55, "rgba(8,8,7,0.68)");
    scBot.addColorStop(1, "rgba(8,8,7,0.92)");
    ctx.fillStyle = scBot;
    ctx.fillRect(0, H * 0.48, W, H * 0.52);

    var s = W / 1224;
    var pad = 52 * s, bd = 104 * s;
    ctx.save();
    ctx.fillStyle = "rgba(12,12,12,0.44)";
    ctx.strokeStyle = "rgba(255,255,255,0.20)";
    ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.arc(pad + bd / 2, pad + bd / 2, bd / 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = "700 " + Math.round(24 * s) + "px " + FONT_MONO;
    ctx.fillStyle = "#dcc590";
    ctx.textAlign = "center";
    ctx.fillText("rs", pad + bd / 2, pad + bd / 2 + 8 * s);

    var rx = W - pad - bd;
    ctx.beginPath(); ctx.arc(rx + bd / 2, pad + bd / 2, bd / 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f5f2ea";
    ctx.font = "500 " + Math.round(42 * s) + "px " + FONT_SANS;
    ctx.fillText("★", rx + bd / 2, pad + bd / 2 + 14 * s);
    ctx.textAlign = "left";
    ctx.restore();

    var tx = 64 * s;
    ctx.font = "700 " + Math.round(30 * s) + "px " + FONT_SANS;
    ctx.fillStyle = "#d6b876";
    drawTracked(ctx, meta.brand.toUpperCase(), tx, H - 252 * s, 5.5 * s);

    ctx.font = "500 " + Math.round((meta.model.length > 10 ? 84 : 100) * s) + "px " + FONT_SERIF;
    ctx.fillStyle = "#f5f2ea";
    ctx.fillText(meta.model, tx, H - 146 * s);

    ctx.font = "400 " + Math.round(30 * s) + "px " + FONT_MONO;
    ctx.fillStyle = "rgba(245,242,234,0.74)";
    ctx.fillText(meta.meta, tx, H - 72 * s);

    ctx.font = "500 " + Math.round(42 * s) + "px " + FONT_SERIF;
    ctx.fillStyle = "#dcc590";
    ctx.textAlign = "right";
    ctx.fillText(meta.badge, W - tx, H - 72 * s);
    ctx.textAlign = "left";

    return c;
  }

  /* Pixel-Exact 1320x2868 WebGL2 iPhone Screen aligned to all 10 mr regions in signature.js */
  function renderGarageHomeCanvas(heroCardCanvas, peekCardCanvas, small) {
    var W = small ? 990 : 1320;
    var H = small ? 2151 : 2868;
    var s = W / 1320;
    var c = makeCanvas(W, H);
    var ctx = c.getContext("2d");

    ctx.fillStyle = "#0b0b0a";
    ctx.fillRect(0, 0, W, H);
    var gTop = ctx.createRadialGradient(W * 0.5, H * 0.16, 10, W * 0.5, H * 0.16, W * 0.65);
    gTop.addColorStop(0, "rgba(201,169,97,0.11)");
    gTop.addColorStop(1, "rgba(11,11,10,0)");
    ctx.fillStyle = gTop;
    ctx.fillRect(0, 0, W, H);

    ctx.font = "700 " + Math.round(50 * s) + "px " + FONT_SANS;
    ctx.fillStyle = "#f5f2ea";
    ctx.fillText("9:41", 112 * s, 98 * s);
    for (var bi = 0; bi < 4; bi++) {
      var bh = (16 + bi * 8) * s;
      rrect(ctx, (1020 + bi * 16) * s, 96 * s - bh, 10 * s, bh, 3 * s);
      ctx.fill();
    }
    rrect(ctx, 1166 * s, 62 * s, 78 * s, 36 * s, 10 * s);
    ctx.strokeStyle = "rgba(245,242,234,0.75)";
    ctx.lineWidth = 4 * s;
    ctx.stroke();
    rrect(ctx, 1172 * s, 68 * s, 64 * s, 24 * s, 5 * s);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.arc(883 * s, 253 * s, 55 * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    rrect(ctx, 964 * s, 198 * s, 300 * s, 110 * s, 55 * s); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(245,242,234,0.88)";
    ctx.font = "600 " + Math.round(34 * s) + "px " + FONT_MONO;
    ctx.fillText(".rs", 854 * s, 264 * s);
    ctx.fillText("Rust 24", 1044 * s, 264 * s);

    ctx.font = "700 " + Math.round(84 * s) + "px " + FONT_SANS;
    ctx.fillStyle = "#f5f2ea";
    ctx.fillText("Rust Core", 54 * s, 456 * s);

    ctx.font = "700 " + Math.round(28 * s) + "px " + FONT_SANS;
    ctx.fillStyle = "#c9a961";
    drawTracked(ctx, "◦  KHO LỆNH RUST  ◦", 58 * s, 552 * s, 6 * s);
    ctx.font = "500 " + Math.round(142 * s) + "px " + FONT_SERIF;
    ctx.fillStyle = "#f5f2ea";
    ctx.fillText("150 lệnh", 54 * s, 718 * s);

    rrect(ctx, 54 * s, 856 * s, 1212 * s, 128 * s, 34 * s);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.fill(); ctx.stroke();
    ctx.font = "500 " + Math.round(34 * s) + "px " + FONT_SANS;
    ctx.fillStyle = "rgba(245,242,234,0.86)";
    ctx.textAlign = "center";
    ctx.fillText("13 nhóm  ·  Đối chiếu C++  ·  Edition 2024", W * 0.5, 932 * s);
    ctx.textAlign = "left";

    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.beginPath(); ctx.arc(109 * s, 1111 * s, 55 * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    rrect(ctx, 880 * s, 1056 * s, 386 * s, 110 * s, 55 * s); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f5f2ea";
    ctx.font = "600 " + Math.round(36 * s) + "px " + FONT_SANS;
    ctx.fillText("⚑ Spec Battle", 942 * s, 1122 * s);

    ctx.save();
    rrect(ctx, 48 * s, 1214 * s, 1224 * s, 1247 * s, 101 * s);
    ctx.clip();
    ctx.drawImage(heroCardCanvas, 48 * s, 1214 * s, 1224 * s, 1247 * s);
    ctx.restore();
    rrect(ctx, 48 * s, 1214 * s, 1224 * s, 1247 * s, 101 * s);
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 3 * s;
    ctx.stroke();

    if (peekCardCanvas) {
      ctx.save();
      rrect(ctx, 48 * s, 2500 * s, 1224 * s, 460 * s, 101 * s);
      ctx.clip();
      ctx.drawImage(peekCardCanvas, 48 * s, 2500 * s, 1224 * s, 1247 * s);
      ctx.restore();
    }

    rrect(ctx, 62 * s, 2608 * s, 1196 * s, 202 * s, 101 * s);
    ctx.fillStyle = "rgba(22,21,19,0.92)";
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.fill(); ctx.stroke();
    rrect(ctx, 82 * s, 2624 * s, 280 * s, 170 * s, 85 * s);
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fill();

    var tabs = ["Kho lệnh", "Thống kê", "Huy hiệu", "Stories"];
    ctx.font = "600 " + Math.round(30 * s) + "px " + FONT_SANS;
    ctx.textAlign = "center";
    for (var ti = 0; ti < tabs.length; ti++) {
      var tx = (222 + ti * 292) * s;
      ctx.fillStyle = ti === 0 ? "#c9a961" : "rgba(245,242,234,0.75)";
      ctx.fillText(tabs[ti], tx, 2736 * s);
    }
    ctx.textAlign = "left";

    ctx.beginPath();
    ctx.arc(1176 * s, 2474 * s, 92 * s, 0, Math.PI * 2);
    ctx.fillStyle = "#d6b976";
    ctx.fill();
    ctx.fillStyle = "#14110b";
    rrect(ctx, 1171 * s, 2442 * s, 10 * s, 64 * s, 4 * s); ctx.fill();
    rrect(ctx, 1144 * s, 2469 * s, 64 * s, 10 * s, 4 * s); ctx.fill();

    return c;
  }

  function renderGaragePlateCanvas() {
    var c = makeCanvas(330, 717);
    var ctx = c.getContext("2d");
    ctx.fillStyle = "#0b0b0a";
    ctx.fillRect(0, 0, 330, 717);
    var g = ctx.createRadialGradient(165, 115, 10, 165, 115, 220);
    g.addColorStop(0, "rgba(201,169,97,0.12)");
    g.addColorStop(1, "rgba(11,11,10,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 330, 717);
    return c;
  }

  var cache = {};

  function buildWebGLAsset(key, small) {
    var tag = key + (small ? ":s" : ":l");
    if (cache[tag]) return cache[tag];

    var pw = small ? 1280 : 1920;
    var ph = small ? 720 : 1080;
    var cw = small ? 612 : 918;
    var ch = small ? 624 : 936;

    if (key === "A" || key === "B" || key === "C") {
      var mode = key === "A" ? 1 : key === "B" ? 2 : 3;
      var pc = makeCanvas(pw, ph);
      drawHeroMonolith(pc.getContext("2d"), pw, ph, mode);
      cache[tag] = pc;
      return pc;
    }

    if (key === "card:hero") {
      var p3 = buildWebGLAsset("C", small);
      var crop = makeCanvas(cw, ch);
      var sx = HERO_UV_F.u0 * p3.width;
      var sy = HERO_UV_F.v0 * p3.height;
      var sw = (HERO_UV_F.u1 - HERO_UV_F.u0) * p3.width;
      var sh = (HERO_UV_F.v1 - HERO_UV_F.v0) * p3.height;
      crop.getContext("2d").drawImage(p3, sx, sy, sw, sh, 0, 0, cw, ch);
      var hc = renderHeroCardCanvas(crop, CARDS_META.hero, cw, ch);
      cache[tag] = hc;
      return hc;
    }

    if (key.indexOf("card:") === 0) {
      var slot = key.slice(5);
      var meta = CARDS_META[slot] || CARDS_META.hero;
      var baseC = makeCanvas(cw, ch);
      drawItemStudioPortrait(baseC.getContext("2d"), cw, ch, meta);
      var cc = renderHeroCardCanvas(baseC, meta, cw, ch);
      cache[tag] = cc;
      return cc;
    }

    if (key === "shotPlate") {
      var sp = renderGaragePlateCanvas();
      cache[tag] = sp;
      return sp;
    }

    if (key === "shot") {
      var hc2 = buildWebGLAsset("card:hero", small);
      var pk2 = buildWebGLAsset("card:yellow", small);
      var gh = renderGarageHomeCanvas(hc2, pk2, small);
      cache[tag] = gh;
      return gh;
    }

    return null;
  }

  function getItemCanvas(itemKey, w, h) {
    var c = makeCanvas(w, h);
    var spec = ITEMS_PALETTE[itemKey] || CARDS_META.hero;
    drawItemStudioPortrait(c.getContext("2d"), w, h, spec);
    return c;
  }

  function drawBrandBadge(ctx, x, y, size) {
    ctx.save();
    rrect(ctx, x, y, size, size, size * 0.24);
    var g = ctx.createLinearGradient(x, y, x + size, y + size);
    g.addColorStop(0, "#24201a");
    g.addColorStop(1, "#0b0b0a");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(201,169,97,0.42)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = "600 " + Math.round(size * 0.62) + "px " + FONT_SERIF;
    ctx.fillStyle = "#dcc590";
    ctx.textAlign = "center";
    ctx.fillText("R", x + size * 0.5, y + size * 0.72);
    ctx.restore();
  }

  global.RustStudioTextures = {
    buildWebGLAsset: buildWebGLAsset,
    getItemCanvas: getItemCanvas,
    drawBrandBadge: drawBrandBadge
  };
})(window);
