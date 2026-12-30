(function () {
  "use strict";
  var S = function (r, t, i) { return r < t ? t : r > i ? i : r; },
      m = function (r, t, i) { return r + (t - r) * i; },
      d = function (r, t, i) { return S((i - r) / (t - r), 0, 1); },
      b = function (r) { return r * r * (3 - 2 * r); },
      Sr = function (r) { return r * r * r * (r * (r * 6 - 15) + 10); },
      J = function (r) { return r < .5 ? 4 * r * r * r : 1 - Math.pow(-2 * r + 2, 3) / 2; },
      br = function (r) { return 1 - Math.pow(1 - r, 3); },
      Br = function (r) { return -(Math.cos(Math.PI * r) - 1) / 2; },
      E = Math.PI / 180;

  function Fr(r) { return J(Math.pow(r, .82)); }
  function er() { return new Float32Array(16); }
  function Ur(r, t, i, e, a) {
    var o = 1 / Math.tan(t / 2), n = 1 / (e - a);
    return r.fill(0), r[0] = o / i, r[5] = o, r[10] = (a + e) * n, r[11] = -1, r[14] = 2 * a * e * n, r;
  }
  function Vr(r, t, i, e) {
    var a = t[0] - i[0], o = t[1] - i[1], n = t[2] - i[2], u = Math.hypot(a, o, n);
    a /= u; o /= u; n /= u;
    var s = e[1] * n - e[2] * o, l = e[2] * a - e[0] * n, h = e[0] * o - e[1] * a;
    u = Math.hypot(s, l, h); s /= u; l /= u; h /= u;
    var v = o * h - n * l, f = n * s - a * h, p = a * l - o * s;
    return r[0] = s, r[1] = v, r[2] = a, r[3] = 0,
           r[4] = l, r[5] = f, r[6] = o, r[7] = 0,
           r[8] = h, r[9] = p, r[10] = n, r[11] = 0,
           r[12] = -(s * t[0] + l * t[1] + h * t[2]),
           r[13] = -(v * t[0] + f * t[1] + p * t[2]),
           r[14] = -(a * t[0] + o * t[1] + n * t[2]),
           r[15] = 1, r;
  }
  function nr(r, t, i) {
    for (var e = r === t || r === i ? new Float32Array(16) : r, a = 0; a < 4; a++)
      for (var o = 0; o < 4; o++)
        e[o * 4 + a] = t[a] * i[o * 4] + t[4 + a] * i[o * 4 + 1] + t[8 + a] * i[o * 4 + 2] + t[12 + a] * i[o * 4 + 3];
    return e !== r && r.set(e), r;
  }
  function cr(r, t, i, e, a, o, n) {
    var u = Math.cos(a), s = Math.sin(a), l = Math.cos(o), h = Math.sin(o), v = Math.cos(n), f = Math.sin(n);
    var p = l * v + h * s * f, A = -l * f + h * s * v, D = h * u, C = u * f, x = u * v, y = -s;
    var z = -h * v + l * s * f, _ = h * f + l * s * v, I = l * u;
    return r[0] = p, r[1] = C, r[2] = z, r[3] = 0,
           r[4] = A, r[5] = x, r[6] = _, r[7] = 0,
           r[8] = D, r[9] = y, r[10] = I, r[11] = 0,
           r[12] = t, r[13] = i, r[14] = e, r[15] = 1, r;
  }
  function Er(r, t, i, e) {
    return [
      r[0] * t + r[4] * i + r[8] * e + r[12],
      r[1] * t + r[5] * i + r[9] * e + r[13],
      r[2] * t + r[6] * i + r[10] * e + r[14],
      r[3] * t + r[7] * i + r[11] * e + r[15]
    ];
  }
  function zr(r, t, i, e, a) {
    var o = [i[0] - t[0], i[1] - t[1]], n = [a[0] - t[0], a[1] - t[1]];
    var u = [t[0] - i[0] + e[0] - a[0], t[1] - i[1] + e[1] - a[1]], s = [r[0] - t[0], r[1] - t[1]];
    var l = function (x, y) { return x[0] * y[1] - x[1] * y[0]; };
    var h = l(u, n), v = l(o, n) + l(s, u), f = l(s, o), p, A;
    if (Math.abs(h) < 1e-6) {
      A = -f / v; p = (s[0] - n[0] * A) / (o[0] + u[0] * A);
    } else {
      var D = v * v - 4 * f * h;
      if (D < 0) return null;
      D = Math.sqrt(D);
      var C = .5 / h;
      A = (-v - D) * C; p = (s[0] - n[0] * A) / (o[0] + u[0] * A);
      if (p < 0 || p > 1 || A < 0 || A > 1) { A = (-v + D) * C; p = (s[0] - n[0] * A) / (o[0] + u[0] * A); }
    }
    return [p, A];
  }

  /* Exact Collector Showcase WebGL2 UV-F Lock & 8 Canonical Studio Card Slots */
  var L = { w: 1320, h: 2868 },
      V = { x: 48, y: 1214, w: 1224, h: 1247, r: 101.44, n: 2.532 },
      F = { u0: .243465, u1: .731643, v0: .114336, v1: .998473 },
      ur = 16 / 9,
      sr = ["hero", "red", "green", "blue", "yellow", "silver", "black", "tall"],
      yr = sr.length,
      wr = [[0, 0], [.03782, .03], [.28072, .265], [.30058, .3], [.47201, .46], [.61521, .602], [.66974, .705], [.80903, .835], [.96218, .97], [1, 1]];

  function Ar(r, t, i) {
    if (r <= 0) return 0;
    if (r >= 1) return 1;
    for (var e = 1; e < wr.length; e++) {
      var a = wr[e - 1], o = wr[e];
      if (r <= o[t]) return a[i] + (o[i] - a[i]) * (r - a[t]) / (o[t] - a[t] || 1);
    }
    return 1;
  }
  var pr = function (r) { return Ar(r, 0, 1); },
      Gr = function (r) { return Ar(r, 1, 0); },
      Mr = { zoom: 2.15, u: .5, y: .02 },
      Rr = {
        land: {
          hero:   { x: .33,   y: .05,   h: .39, r: [1.2, -9, .5] },
          tall:   { x: -.365, y: .115,  h: .37, d: .8,   r: [2, 15, -1.4],   k: 7, o: 6, g: 6 },
          red:    { x: -.21,  y: -.295, h: .27, d: 1.3,  r: [-6, 11, 1.6],   k: 5, o: 0, g: 4 },
          green:  { x: -.005, y: -.3,   h: .2,  d: 1.5,  r: [-5, 3, -1.5],   k: 3, o: 1, g: 2 },
          silver: { x: .195,  y: -.296, h: .21, d: 1.62, r: [-6, -9, -1.2],  k: 2, o: 2, g: 1 },
          blue:   { x: .425,  y: -.285, h: .21, d: 1.42, r: [-4, -15, 1.1],  k: 1, o: 3, g: 0 },
          yellow: { x: -.11,  y: .29,   h: .25, d: 1.24, r: [7, 8, 1.8],     k: 6, o: 5, g: 5 },
          black:  { x: .135,  y: .37,   h: .21, d: 1.78, r: [7, -7, -2],     k: 4, o: 4, g: 3 }
        },
        port: {
          hero:   { x: .12,  y: .2,    h: .29,  r: [1.5, -5, .6] },
          tall:   { x: -.35, y: .07,   h: .135, d: .95,  r: [2, 13, -1.6],   k: 6, o: 6, g: 0 },
          red:    { x: -.3,  y: -.33,  h: .15,  d: 1.15, r: [-6, 10, 1.6],   k: 5, o: 0, g: 5 },
          green:  { x: .015, y: -.357, h: .1,   d: 2,    r: [-5, 5, -1.2],   k: 4, o: 1, g: 4 },
          silver: { x: .33,  y: -.29,  h: .14,  d: 1.45, r: [-6, -10, -1.4], k: 2, o: 3, g: 2 },
          blue:   { x: -.02, y: -.243, h: .092, d: 1.9,  r: [-5, -4, 1],     k: 3, o: 2, g: 3 },
          yellow: { x: -.3,  y: .39,   h: .16,  d: 1.05, r: [6, 10, 1.8],    k: 7, o: 5, g: 6 },
          black:  { x: .36,  y: .42,   h: .12,  d: 1.7,  r: [6, -11, -1.8],  k: 1, o: 4, g: 1 }
        }
      },
      mr = [
        ["value", 36, 510, 672, 780, 0, .44, .62],
        ["hello", 36, 360, 768, 490, 0, .47, .64],
        ["stats", 40, 842, 1280, 996, 0, .52, .68],
        ["actions", 44, 1044, 1282, 1178, 0, .56, .72],
        ["tools", 736, 172, 1276, 330, 0, .61, .76],
        ["status", 0, 0, 1320, 152, 0, .64, .8],
        ["next", 44, 2490, 1276, 2868, 0, .68, .84],
        ["tabbar", 44, 2598, 1276, 2822, 0, .72, .88],
        ["card", 40, 1206, 1280, 2470, 0, .74, .86],
        ["fab", 1076, 2374, 1276, 2574, -1, .82, .94]
      ];

  var Z = ["#version 300 es","in vec2 aPos;","uniform mat4 uMVP;","uniform vec2 uSize;","out vec2 vUV;","out vec2 vLocal;","void main(){","  vUV = aPos;","  vec2 p = vec2((aPos.x - 0.5) * uSize.x, (0.5 - aPos.y) * uSize.y);","  vLocal = vec2(p.x, -p.y);","  gl_Position = uMVP * vec4(p, 0.0, 1.0);","}"].join("\n");
  var rr = ["#version 300 es","precision highp float;","in vec2 vUV;","in vec2 vLocal;","out vec4 outColor;","uniform vec2 uSize;","uniform float uRadius;","uniform float uExp;","uniform float uAlpha;","vec3 toSRGB(vec3 c){ c = max(c, vec3(0.0)); return mix(12.92*c, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }","float lum(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }","float hash(vec2 p){ p = fract(p*vec2(443.897, 441.423)); p += dot(p, p.yx+19.19); return fract((p.x+p.y)*p.x); }","float shapeDist(vec2 q, vec2 size, float r, float n){","  vec2 h = size*0.5;","  vec2 p = abs(q) - (h - vec2(r));","  if (p.x > 0.0 && p.y > 0.0 && r > 0.0) return pow(pow(p.x, n) + pow(p.y, n), 1.0/n) - r;","  return max(p.x, p.y) - r;","}","float cover(float d){ float w = max(fwidth(d), 1e-4); return clamp(0.5 - d/w, 0.0, 1.0); }","void emit(vec3 lin, float a){","  vec3 s = toSRGB(lin);","  s += (hash(gl_FragCoord.xy) - 0.5) / 255.0;","  outColor = vec4(s * a, a);","}"].join("\n");
  var Nr = rr + "\n" + ["uniform sampler2D uA; uniform sampler2D uB; uniform sampler2D uC; uniform sampler2D uCard;","uniform vec4 uWin; uniform vec4 uCardWin;","uniform float uR1; uniform float uR2; uniform float uCardMix;","uniform float uFog; uniform vec3 uFogColor; uniform float uBlur;","uniform vec4 uHover; uniform vec2 uTilt; uniform vec2 uGlint;","uniform float uAspect; uniform float uRim; uniform float uHasB; uniform float uHasC; uniform vec4 uLamp;","void main(){","  vec2 uv = mix(uWin.xy, uWin.zw, vUV);","  uv += uTilt * uHover.w;","  float over = max(max(-uv.y, uv.y - 1.0), 0.0);","  float overX = max(max(-uv.x, uv.x - 1.0), 0.0);","  vec2 uvc = clamp(uv, vec2(0.0), vec2(1.0));","  float ext = min(over * 18.0 + overX * 18.0, 6.5);","  float bias = uBlur + ext;","  vec3 A = vec3(0.0), B = vec3(0.0), C = vec3(0.0);","  if (uR2 < 1.0) A = texture(uA, uvc, bias).rgb;","  if (uR2 < 1.0) B = uHasB > 0.5 ? texture(uB, uvc, bias).rgb : A;","  C = uHasC > 0.5 ? texture(uC, uvc, bias).rgb : B;","  vec3 col = uR2 >= 1.0 ? C : A;","  vec2 sp = vec2(uvc.x * uAspect, uvc.y);","  if (uR1 > 0.0 && uR2 < 1.0) {","    vec3 Am = textureLod(uA, uvc, 4.5).rgb;","    vec3 Bm = uHasB > 0.5 ? textureLod(uB, uvc, 4.5).rgb : Am;","    float gm = clamp((lum(Bm) - lum(Am)) * 3.2, 0.0, 1.0);","    float gf = clamp((lum(B) - lum(A)) * 2.2, 0.0, 1.0);","    vec2 dir = normalize(vec2(1.0, 0.42));","    float s1 = dot(sp - vec2(0.18, 0.05), dir) / 1.72;","    float t1 = s1 * 0.78 + (1.0 - gm) * 0.26 - gf * 0.16;","    float x1 = uR1 * 1.5 - 0.22;","    float w1 = smoothstep(t1 - 0.2, t1 + 0.2, x1);","    col = mix(A, B, w1);","    float glint = exp(-pow((x1 - t1) / 0.075, 2.0)) * gf;","    col += max(B - A, vec3(0.0)) * glint * 0.85 * (1.0 - w1 * 0.5);","  }","  if (uR2 > 0.0 && uR2 < 1.0) {","    vec3 Bm2 = uHasB > 0.5 ? textureLod(uB, uvc, 4.5).rgb : A;","    vec3 Cm = uHasC > 0.5 ? textureLod(uC, uvc, 4.5).rgb : Bm2;","    float gm2 = clamp((lum(Cm) - lum(Bm2)) * 2.4, 0.0, 1.0);","    float gf2 = clamp((lum(C) - lum(B)) * 1.8, 0.0, 1.0);","    float r2 = length((sp - vec2(0.5 * uAspect, 0.34)) * vec2(0.62, 1.0)) / 1.05;","    float t2 = r2 * 0.72 + (1.0 - gm2) * 0.2 - gf2 * 0.1;","    float w2 = clamp(uR2 * 1.65 - t2 * 0.65, 0.0, 1.0);","    w2 = w2 * w2 * (3.0 - 2.0 * w2);","    float x2 = uR2 * 1.42 - 0.2;","    col = mix(col, C, w2);","    float glint2 = exp(-pow((x2 - t2) / 0.09, 2.0)) * gf2;","    col += max(C - B, vec3(0.0)) * glint2 * 0.35;","  }","  if (uLamp.z > 0.001) {","    vec2 lp = (uvc - uLamp.xy) * vec2(uAspect, 1.0);","    float d2 = dot(lp, lp), rr2 = uLamp.w * uLamp.w;","    float core = exp(-d2 / (rr2 * 0.28));","    float body = exp(-d2 / rr2);","    float halo = exp(-d2 / (rr2 * 4.5));","    vec3 Cl = uHasC > 0.5 ? C : B;","    vec3 lampLit = mix(B, Cl, 0.22 * core);","    vec3 lit = mix(col, lampLit, clamp(body * 1.08, 0.0, 1.0));","    float gl = clamp((lum(B) - lum(A)) * 2.6, 0.0, 1.0);","    lit += max(B - A, vec3(0.0)) * gl * core * 0.55;","    lit += A * halo * 0.4;","    col = mix(col, lit, uLamp.z);","  }","  if (uCardMix > 0.0) {","    vec2 cuv = (uv - uCardWin.xy) / (uCardWin.zw - uCardWin.xy);","    vec3 K = texture(uCard, cuv, uBlur).rgb;","    float cm = clamp(uCardMix * 1.5 - (1.0 - vUV.y) * 0.5, 0.0, 1.0);","    cm = cm * cm * (3.0 - 2.0 * cm);","    col = pow(mix(sqrt(col), sqrt(K), cm), vec3(2.0));","  }","  col = mix(col, vec3(0.0035), smoothstep(0.0, 0.42, over + overX));","  float d = shapeDist(vLocal, uSize, uRadius, uExp);","  float a = cover(d) * uAlpha;","  if (uHover.z > 0.0) {","    vec2 hp = (vUV - uHover.xy) * vec2(uSize.x / uSize.y, 1.0);","    float sp2 = exp(-dot(hp, hp) / 0.045);","    col = col * (1.0 + 0.07 * sp2 * uHover.z) + vec3(1.0, 0.95, 0.86) * sp2 * 0.012 * uHover.z;","  }","  if (uRim > 0.0) {","    float edge = smoothstep(-3.0, -0.6, d) * (0.35 + 0.65 * smoothstep(0.2, -0.5, vUV.y - 0.5));","    col += vec3(0.95, 0.9, 0.8) * edge * 0.06 * uRim;","  }","  if (uGlint.y > 0.0) {","    float gd = dot(vUV - 0.5, vec2(0.857, 0.514)) + 0.5;","    col *= 1.0 + exp(-pow((gd - uGlint.x) / 0.085, 2.0)) * 0.38 * uGlint.y;","  }","  col = mix(col, uFogColor, uFog);","  emit(col, a);","}"].join("\n");
  var Or = rr + "\n" + ["uniform sampler2D uTex;","uniform float uFog; uniform vec3 uFogColor; uniform float uBlur;","uniform vec4 uHover; uniform vec2 uTilt; uniform float uRim; uniform float uReady; uniform vec2 uGlint;","void main(){","  vec2 uv = vUV + uTilt * uHover.w;","  uv = clamp(uv, vec2(0.0), vec2(1.0));","  vec3 col = uReady > 0.5 ? texture(uTex, uv, uBlur).rgb : vec3(0.02);","  float d = shapeDist(vLocal, uSize, uRadius, uExp);","  float a = cover(d) * uAlpha;","  if (uHover.z > 0.0) {","    vec2 hp = (vUV - uHover.xy) * vec2(uSize.x / uSize.y, 1.0);","    float sp2 = exp(-dot(hp, hp) / 0.045);","    col = col * (1.0 + 0.07 * sp2 * uHover.z) + vec3(1.0, 0.95, 0.86) * sp2 * 0.012 * uHover.z;","  }","  if (uRim > 0.0) {","    float edge = smoothstep(-3.0, -0.6, d) * (0.35 + 0.65 * smoothstep(0.2, -0.5, vUV.y - 0.5));","    col += vec3(0.95, 0.9, 0.8) * edge * 0.06 * uRim;","  }","  if (uGlint.y > 0.0) {","    float gd = dot(vUV - 0.5, vec2(0.857, 0.514)) + 0.5;","    col *= 1.0 + exp(-pow((gd - uGlint.x) / 0.085, 2.0)) * 0.38 * uGlint.y;","  }","  col = mix(col, uFogColor, uFog);","  emit(col, a);","}"].join("\n");
  var qr = rr + "\n" + ["uniform sampler2D uShot; uniform sampler2D uPlate;","uniform float uOn; uniform vec2 uOrigin; uniform vec2 uCardHalf;","uniform vec4 uReg[10]; uniform vec4 uRegP[10]; uniform int uRegN;","uniform vec2 uShotPx; uniform float uGlass;","float regionMask(vec2 uv, vec4 r, float rad){","  vec2 px = uv * uShotPx;","  vec2 c = (r.xy + r.zw) * 0.5 * uShotPx;","  vec2 h = (r.zw - r.xy) * 0.5 * uShotPx;","  float d;","  if (rad < 0.0) d = length(px - c) - min(h.x, h.y);","  else { vec2 q = abs(px - c) - h + vec2(rad); d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad; }","  return 1.0 - smoothstep(-10.0, 6.0, d);","}","void main(){","  vec2 uv = vUV;","  vec3 base = texture(uPlate, uv).rgb;","  vec2 cq = (uv - uOrigin) * uShotPx;","  vec2 ch = uCardHalf * uShotPx;","  vec2 dq = max(abs(cq) - ch, 0.0);","  float grow = length(dq) / uShotPx.y;","  float on = 1.0 - smoothstep(uOn * 0.62 - 0.12, uOn * 0.62, grow);","  vec3 col = mix(vec3(0.0035), base, on);","  for (int i = 0; i < 10; i++) {","    if (i >= uRegN) break;","    float p = uRegP[i].x;","    if (p <= 0.0) continue;","    float e = p * p * (3.0 - 2.0 * p);","    vec2 suv = uv + vec2(0.0, (1.0 - e) * uRegP[i].z);","    float m = regionMask(suv, uReg[i], uRegP[i].y) * e;","    col = mix(col, texture(uShot, suv).rgb, m);","  }","  if (uGlass > 0.0) {","    float g = smoothstep(0.55, 0.0, uv.x + uv.y * 0.35) * 0.018;","    col += vec3(g) * uGlass;","  }","  float d = shapeDist(vLocal, uSize, uRadius, uExp);","  emit(col, cover(d) * uAlpha);","}"].join("\n");
  var Xr = rr + "\n" + ["uniform float uBand; uniform float uSweep;","void main(){","  float d = shapeDist(vLocal, uSize, uRadius, uExp);","  float a = cover(d) * uAlpha;","  float inner = -d;","  vec2 n = vLocal / (uSize * 0.5);","  float light = 0.5 + 0.5 * dot(normalize(n + 1e-4), normalize(vec2(-0.8, -1.0)));","  vec3 ti = vec3(0.016, 0.0152, 0.014) * (0.6 + 0.9 * light);","  float ang = atan(vLocal.y, vLocal.x);","  float spec = pow(max(0.0, cos(ang + 2.3)), 14.0) * 0.07 + pow(max(0.0, cos(ang - 0.35)), 22.0) * 0.035;","  float sweep = uSweep > 0.0 && uSweep < 1.0 ? exp(-pow((fract(ang / 6.2831 + 0.62) - uSweep) / 0.045, 2.0)) * 0.12 : 0.0;","  float bandMask = 1.0 - smoothstep(uBand - 0.9, uBand + 0.3, inner);","  float rimOut = smoothstep(1.1, 0.15, inner) * (0.05 + 0.1 * light);","  float rimIn = exp(-pow((inner - uBand) / 0.6, 2.0)) * 0.035;","  vec3 band = ti + vec3(1.0, 0.97, 0.92) * (spec + sweep + rimOut);","  vec3 col = mix(vec3(0.0009), band, bandMask) + vec3(rimIn);","  emit(col, a);","}"].join("\n");
  var Hr = rr + "\n" + ["void main(){","  float d = shapeDist(vLocal, uSize, uSize.y * 0.5, 2.0);","  emit(vec3(0.0005), cover(d) * uAlpha);","}"].join("\n");
  var Yr = rr + "\n" + ["uniform float uGlow; uniform vec2 uGlowPos; uniform vec2 uView; uniform float uFloor;","void main(){","  vec2 p = (vUV - uGlowPos) * vec2(uView.x / uView.y, 1.0);","  float g = exp(-dot(p, p) / 0.22) * uGlow;","  g *= 1.0 - uFloor * smoothstep(0.6, 1.0, vUV.y);","  vec3 col = vec3(0.0032) + vec3(0.016, 0.0135, 0.010) * g;","  emit(col, 1.0);","}"].join("\n");

  function P(r, t) {
    this.root = r; this.opts = t || {};
    this.stage = r.querySelector("[data-sig-stage]");
    this.canvas = r.querySelector("canvas");
    this.base = this.opts.base || "";
    this.p = 0; this.q = 0; this.target = 0; this.vel = 0; this.lastT = 0;
    this.pointer = { x: -1, y: -1, inside: !1, touch: !1, fine: window.matchMedia("(pointer: fine)").matches };
    this.lamp = {}; this.hover = {}; this.tex = {}; this.queue = [];
    this.dirty = !0; this.smoothing = this.opts.smoothing !== !1;
    this.state = {};
    this.ok = this.init();
  }
  P.prototype.init = function () {
    var r = null;
    try { r = this.canvas.getContext("webgl2", { antialias: !1, alpha: !1, premultipliedAlpha: !0, powerPreference: "high-performance", preserveDrawingBuffer: !1 }); } catch (e) { r = null; }
    if (!r) return !1;
    this.gl = r;
    var t = r.getExtension("EXT_texture_filter_anisotropic");
    this.aniso = t ? { ext: t, max: Math.min(8, r.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) } : null;
    try {
      this.progs = { plate: this.program(Z, Nr), card: this.program(Z, Or), screen: this.program(Z, qr), body: this.program(Z, Xr), island: this.program(Z, Hr), bg: this.program(Z, Yr) };
    } catch (o) { return !1; }
    var i = r.createVertexArray(); r.bindVertexArray(i);
    var e = r.createBuffer(); r.bindBuffer(r.ARRAY_BUFFER, e);
    r.bufferData(r.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), r.STATIC_DRAW);
    r.enableVertexAttribArray(0); r.vertexAttribPointer(0, 2, r.FLOAT, !1, 0, 0);
    this.vao = i;
    r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL, r.NONE);
    r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1);
    r.enable(r.BLEND); r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA); r.disable(r.DEPTH_TEST);
    this.P = er(); this.V = er(); this.PV = er(); this.M = er(); this.MVP = er();
    this.blank = this.texFromPixels(new Uint8Array([3, 3, 3, 255]), 1, 1);
    var a = this;
    this.canvas.addEventListener("webglcontextlost", function (o) { o.preventDefault(); a.lost = !0; }, !1);
    this.canvas.addEventListener("webglcontextrestored", function () { a.lost = !1; a.restore(); }, !1);
    return !0;
  };
  P.prototype.program = function (r, t) {
    var i = this.gl;
    var e = function (h, v) { var f = i.createShader(h); i.shaderSource(f, v); i.compileShader(f); if (!i.getShaderParameter(f, i.COMPILE_STATUS)) throw new Error(i.getShaderInfoLog(f)); return f; };
    var a = i.createProgram(); i.attachShader(a, e(i.VERTEX_SHADER, r)); i.attachShader(a, e(i.FRAGMENT_SHADER, t)); i.bindAttribLocation(a, 0, "aPos"); i.linkProgram(a);
    if (!i.getProgramParameter(a, i.LINK_STATUS)) throw new Error(i.getProgramInfoLog(a));
    for (var o = {}, n = i.getProgramParameter(a, i.ACTIVE_UNIFORMS), u = 0; u < n; u++) { var s = i.getActiveUniform(a, u); o[s.name.replace(/\[0\]$/, "")] = i.getUniformLocation(a, s.name); }
    return { p: a, u: o };
  };
  P.prototype.texFromPixels = function (r, t, i) {
    var e = this.gl, a = e.createTexture(); e.bindTexture(e.TEXTURE_2D, a);
    e.texImage2D(e.TEXTURE_2D, 0, e.SRGB8_ALPHA8, t, i, 0, e.RGBA, e.UNSIGNED_BYTE, r);
    e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR); e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR);
    e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE); e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    return a;
  };
  P.prototype.upload = function (r) {
    var t = this.gl, i = t.createTexture(); t.bindTexture(t.TEXTURE_2D, i);
    t.texImage2D(t.TEXTURE_2D, 0, t.SRGB8_ALPHA8, t.RGBA, t.UNSIGNED_BYTE, r); t.generateMipmap(t.TEXTURE_2D);
    t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR_MIPMAP_LINEAR); t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR);
    t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE); t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    if (this.aniso) t.texParameterf(t.TEXTURE_2D, this.aniso.ext.TEXTURE_MAX_ANISOTROPY_EXT, this.aniso.max);
    return i;
  };
  P.prototype.load = function () {
    var r = this;
    /* Primary path: zero-CORS, 0.00px UV-F pixel-locked procedural studio canvas engine */
    if (window.ShellStudioTextures) {
      var batches = [
        ["A"],
        ["B", "C"],
        ["card:hero", "card:red", "card:green", "card:blue"],
        ["card:yellow", "card:silver", "card:black", "card:tall"],
        ["shotPlate", "shot"]
      ];
      var runBatch = function (idx) {
        if (idx >= batches.length || r.lost || r.enabled === !1) return;
        batches[idx].forEach(function (k) {
          var cvs = window.ShellStudioTextures.buildWebGLAsset(k, r.small);
          if (cvs) r.queue.push([k, cvs]);
        });
        r.kick();
        if (idx + 1 < batches.length) setTimeout(function () { runBatch(idx + 1); }, 16);
      };
      runBatch(0);
      return Promise.resolve();
    }
    /* Static SVG fallback */
    var a = this.base + "assets/seq/";
    var fallback = [["A", a + "plate-01.svg"], ["B", a + "plate-03.svg"], ["C", a + "plate-03.svg"], ["shot", a + "en/garage-home.svg"]];
    return Promise.all(fallback.map(function (l) {
      return new Promise(function (h) {
        var v = new Image(); v.decoding = "async";
        v.onload = function () { r.queue.push([l[0], v]); r.kick(); h(); };
        v.onerror = function () { h(); }; v.src = l[1];
      });
    }));
  };
  P.prototype.drain = function () {
    if (!this.queue.length) return !1;
    var r = this.queue.shift();
    try { this.tex[r[0]] = this.upload(r[1]); } catch (t) { this.fail(t); return !1; }
    if (r[0] === "A") this.root.classList.add("is-ready");
    this.dirty = !0; return !0;
  };
  P.prototype.fail = function (r) { this.queue = []; this.setEnabled(!1); if (this.opts.onFail) this.opts.onFail(r); };
  P.prototype.restore = function () { this.tex = {}; this.queue = []; if (this.init()) { this.load(); this.dirty = !0; this.kick(); } };
  P.prototype.measure = function () {
    var r = this.stage.getBoundingClientRect(), t = Math.max(1, Math.round(r.width)), i = Math.max(1, Math.round(r.height));
    var e = Math.min(window.devicePixelRatio || 1, 2), a = 95e5;
    if (t * i * e * e > a) e = Math.sqrt(a / (t * i));
    this.W = t; this.H = i; this.dpr = e;
    var o = Math.round(t * e), n = Math.round(i * e);
    if (this.canvas.width !== o || this.canvas.height !== n) { this.canvas.width = o; this.canvas.height = n; }
    var u = t / i < .9; this.portrait = u;
    this.small = Math.min(t, i) < 700 || (window.navigator.deviceMemory && window.navigator.deviceMemory <= 4);
    this.layout = this.computeLayout(t, i, u); this.dirty = !0;
  };
  P.prototype.computeLayout = function (r, t, i) {
    var e = { W: r, H: t, portrait: i }, a = (i ? 36 : 30) * E;
    e.fov = a; e.D = t / 2 / Math.tan(a / 2);
    var o, n, u; e.plateX = 0;
    if (i) {
      o = r * Mr.zoom; n = o / ur; var h = r / o, v = t / n; e.plateY = t * Mr.y;
      var f = .5 + e.plateY / n, p = S(Mr.u, h / 2, 1 - h / 2);
      u = { u0: p - h / 2, u1: p + h / 2, v0: f - v / 2, v1: f + v / 2 }; e.plateX = -(p - .5) * o;
    } else {
      if (r / t > ur) { o = r; n = r / ur; } else { n = t; o = t * ur; }
      var s = r / o, l = t / n;
      u = { u0: .5 - s / 2, u1: .5 + s / 2, v0: .5 - l / 2, v1: .5 + l / 2 }; e.plateY = 0;
    }
    e.iw = o; e.ih = n; e.win0 = u; e.cw = o * (F.u1 - F.u0); e.ch = n * (F.v1 - F.v0);
    e.cx0 = ((F.u0 + F.u1) / 2 - .5) * o + e.plateX; e.cy0 = -((F.v0 + F.v1) / 2 - .5) * n + e.plateY;
    e.cr = V.r / V.w * e.cw;
    var A = i ? Rr.port : Rr.land, D = i ? Math.min(1, r / t / .46) : Math.min(1, r / t / 1.6);
    var C = A.hero, x = e.ch * e.D / (C.h * t * D), y = [e.cx0 - C.x * r * x / e.D, e.cy0 + C.y * t * x / e.D, x];
    e.C1 = y; e.dP = x; e.focus = x;
    e.hero1 = { x: e.cx0, y: e.cy0, z: 0, rx: C.r[0] * E, ry: C.r[1] * E, rz: C.r[2] * E };
    e.ring = {}; var z = e.cw / e.ch;
    sr.forEach(function (g) {
      if (g !== "hero") {
        var M = A[g], $ = M.d * x, or = M.h * t * D * $ / e.D, Y = M.x * r, fr = -M.y * t, vr = Math.hypot(Y, fr) || 1;
        e.ring[g] = { x: y[0] + M.x * r * $ / e.D, y: y[1] - M.y * t * $ / e.D, z: y[2] - $, rx: M.r[0] * E, ry: M.r[1] * E, rz: M.r[2] * E, w: or * z, h: or, d: M.d, k: M.k, o: M.o, g: M.g, dist: $, ox: Y / vr, oy: fr / vr, near: M.d < 1.1, fog: S((M.d - 1.1) * .32, 0, .3), blur: S((M.d - 1.25) * 1.3, 0, .8), phase: (g.charCodeAt(0) * .137 + g.length * .29) % 1 };
      }
    });
    e.drift = i ? { x: -r * .05 * x / e.D, y: t * .018 * x / e.D, z: -x * .045 } : { x: -r * .11 * x / e.D, y: t * .04 * x / e.D, z: -x * .075 };
    var _ = [y[0] + e.drift.x, y[1] + e.drift.y, y[2] + e.drift.z], I = [y[0], y[1], y[2] - e.focus];
    var R = [I[0] - _[0], I[1] - _[1], I[2] - _[2]], Q = Math.hypot(R[0], R[1], R[2]);
    R = [R[0] / Q, R[1] / Q, R[2] / Q];
    var k = [-R[2], 0, R[0]], H = Math.hypot(k[0], k[2]); k = [k[0] / H, 0, k[2] / H];
    var W = [k[1] * R[2] - k[2] * R[1], k[2] * R[0] - k[0] * R[2], k[0] * R[1] - k[1] * R[0]];
    var X = i ? { x: .02, y: .17, h: .3 } : { x: .215, y: .07, h: .43 };
    var O = e.ch * e.D / (X.h * t * D), c = X.x * r * O / e.D, G = -X.y * t * O / e.D;
    e.heroG = { x: _[0] + R[0] * O + k[0] * c + W[0] * G, y: _[1] + R[1] * O + k[1] * c + W[1] * G, z: _[2] + R[2] * O + k[2] * c + W[2] * G, rx: 1 * E, ry: (i ? -2 : -4) * E, rz: .3 * E };
    var B, U, N, tr;
    if (!i) { B = Math.min(t * .8, 820); U = B * L.w / L.h; N = r * .5 + Math.min(r * .2, 330) - r * .5; tr = 0; }
    else { var ir = this.root && this.root.querySelector(".sig-final"), lr = ir ? ir.offsetTop + ir.offsetHeight + Math.max(36, t * .045) : 0; B = Math.max(t * .3, Math.min(t * .66, r * .74 * L.h / L.w, t * .905 - lr)); U = B * L.w / L.h; N = 0; tr = t / 2 - Math.max(t * .575, lr + B / 2); }
    e.screen = { w: U, h: B, x: N, y: tr }; e.phone = { x: N, y: tr, z: 0, w: U, h: B, bezel: U * .034, band: Math.max(2, U * .012), r: U * .13 };
    var ar = (V.x + V.w / 2) / L.w - .5, dr = (V.y + V.h / 2) / L.h - .5;
    e.cardF = { x: e.phone.x + ar * U, y: e.phone.y - dr * B, z: 0, w: U * V.w / L.w, h: B * V.h / L.h };
    return e;
  };
  var w = { light1: [.03, .16], light2: [.15, .265], push: [0, .31], pull: [.3, .46], trim: [.32, .435], card: [.375, .46], hold: [.455, .72], arrive: [.462, .602], gather: [.705, .835], bridge: [.835, .97] };
  P.TL = w;
  function Wr(r, t, i, e) { var a = Math.cos(r.rx), o = Math.sin(r.rx), n = Math.cos(r.ry), u = Math.sin(r.ry), s = Math.cos(r.rz), l = Math.sin(r.rz); return [(n * s + u * o * l) * t + (-n * l + u * o * s) * i + u * a * e, a * l * t + a * s * i - o * e, (-u * s + n * o * l) * t + (u * l + n * o * s) * i + n * a * e]; }
  function Lr(r, t, i, e) { var a = 1 - e; return a * a * r + 2 * a * e * t + e * e * i; }
  function hr(r, t, i) { return r <= 0 || r >= 1 ? null : [i ? m(1.3, -.3, r) : m(-.3, 1.3, r), Math.sin(Math.PI * r) * t]; }

  P.prototype.frameState = function (r) {
    var t = this.layout, i = { p: r };
    i.r1 = b(d(w.light1[0], w.light1[1], r)); i.r2 = b(d(w.light2[0], w.light2[1], r));
    var e = Br(d(w.push[0], w.push[1], r)), a = d(w.pull[0], w.pull[1], r), o = Fr(a);
    var n = d(w.bridge[0], w.bridge[1], r), u = J(d(0, .62, n)), s = d(w.gather[0], w.gather[1], r);
    var l = d(w.hold[0], w.bridge[0], r), h = b(l), v = Math.sin(Math.PI * l);
    var f = t.C1, p = t.drift, A = t.D * (1 - .025 * e), D = Math.sin(Math.PI * o);
    var C = [m(0, f[0], o) + D * t.W * .05 + p.x * h, m(0, f[1], o) - D * t.H * .04 + p.y * h, m(A, f[2], o) + p.z * h];
    var x = [m(0, f[0], o), m(0, f[1], o), m(0, f[2] - t.focus, o)];
    C = [m(C[0], 0, u), m(C[1], 0, u), m(C[2], t.D, u)]; x = [m(x[0], 0, u), m(x[1], 0, u), m(x[2], 0, u)];
    i.eye = C; i.look = x; i.pull = o; i.bridge = n; i.hold = h; i.gather = s;
    var y = J(d(w.trim[0], w.trim[1], r)), z = t.win0;
    var _ = { u0: m(z.u0, F.u0, y), u1: m(z.u1, F.u1, y), v0: m(z.v0, F.v0, y), v1: m(z.v1, F.v1, y) };
    i.win = _; i.cardMix = b(d(w.card[0], w.card[1], r)); i.radius = t.cr * b(d(w.trim[0] + .01, w.trim[1], r));
    var I = t.iw * (_.u1 - _.u0), R = t.ih * (_.v1 - _.v0);
    var Q = ((_.u0 + _.u1) / 2 - .5) * t.iw + t.plateX, k = -((_.v0 + _.v1) / 2 - .5) * t.ih + t.plateY;
    var H = b(d(w.pull[0] + .02, w.pull[1], r)), W = Math.sin(Math.PI * Math.pow(a, .8)) * (t.portrait ? .6 : 1);
    var X = t.hero1, O = Math.sin(Math.PI * 2 * (l * .8 + .15)) * v;
    var c = { key: "hero", i: 0, x: m(Q, X.x, H), y: m(k, X.y, H) + O * t.ch * .012, z: 0, rx: X.rx * H + W * 2.6 * E + O * .8 * E, ry: X.ry * H - W * 9 * E + O * 1.2 * E, rz: X.rz * H + W * .6 * E, w: I, h: R, fog: 0, blur: 0, alpha: 1 };
    var G = 0, B = J(d(0, .62, s));
    if (B > 0) { var U = t.heroG; c.x = m(c.x, U.x, B); c.y = m(c.y, U.y, B); c.z = m(c.z, U.z, B); c.rx = m(c.rx, U.rx, B); c.ry = m(c.ry, U.ry, B); c.rz = m(c.rz, U.rz, B); }
    var N = J(d(0, .6, n));
    if (n > 0) { var tr = Math.sin(Math.PI * N); c.x = m(c.x, t.cardF.x, N); c.y = m(c.y, t.cardF.y, N) + tr * t.ch * .04; c.z = m(c.z, t.cardF.z, N) + tr * t.ch * .12; c.w = m(c.w, t.cardF.w, N); c.h = m(c.h, t.cardF.h, N); c.rx = m(c.rx, 0, N); c.ry = m(c.ry, 0, N); c.rz = m(c.rz, 0, N); }
    for (var ir = [c], lr = b(d(0, .3, n)), ar = 1; ar < yr; ar++) {
      var dr = sr[ar], g = t.ring[dr], M = { key: dr, i: ar, w: g.w, h: g.h, fog: g.fog, blur: g.blur, alpha: 1 };
      var $ = w.arrive[0] + g.o * (.08 / (yr - 2)), or = Sr(d($, $ + .06, r)), Y = 1 - or;
      var fr = Math.sin(Math.PI * 2 * (l * .9 + g.phase)) * v, vr = Math.cos(Math.PI * 2 * (l * .7 + g.phase)) * v;
      var T = { x: g.x, y: g.y + fr * g.h * .03, z: g.z, rx: g.rx + vr * 1.2 * E, ry: g.ry + fr * 1.8 * E, rz: g.rz + vr * .6 * E };
      if (Y > 0) { var _r = g.dist * (t.portrait ? .55 : .75) * t.W / t.D; T.x += g.ox * _r * Y; T.y += g.oy * _r * Y * (t.portrait ? 1.6 : 1); T.z += g.dist * (g.near ? .62 : .42) * Y; T.ry += g.ox * 34 * E * Y; T.rx -= g.oy * 18 * E * Y; T.rz += g.ox * 9 * E * Y; M.alpha = b(d(0, .06, or)); M.blur = g.blur + Y * 2.2; }
      var gr = g.g * (.475 / (yr - 2)), q = s > 0 ? J(d(gr, gr + .52, s)) : 0;
      if (q > 0) {
        M.stack = g.k; var Pr = g.k * (1 - lr), Tr = Wr(c, -Pr * .02 * c.w, Pr * .04 * c.h, -Pr * .07 * c.h);
        var j = { x: c.x + Tr[0], y: c.y + Tr[1], z: c.z + Tr[2] }, jr = Math.hypot(j.x - T.x, j.y - T.y, j.z - T.z), Cr = j.x > T.x ? 1 : -1;
        var Kr = (T.x + j.x) / 2, Qr = (T.y + j.y) / 2 + jr * .16, xr = Math.sin(Math.PI * q);
        T.x = Lr(T.x, Kr, j.x, q); T.y = Lr(T.y, Qr, j.y, q); T.z = m(T.z, j.z, J(d(gr, gr + .3, s)));
        T.rx = m(T.rx, c.rx, q) - xr * 6 * E; T.ry = m(T.ry, c.ry, q) + xr * Cr * 26 * E; T.rz = m(T.rz, c.rz + g.k * .9 * E * (1 - lr), q) - xr * Cr * 7 * E;
        M.w = m(g.w, c.w, q); M.h = m(g.h, c.h, q); M.fog = m(M.fog, S(g.k * .07, 0, .45), q); M.blur = m(M.blur, .3 + g.k * .12, q) + xr * 1.3;
        G += Math.sin(Math.PI * d(.78, 1, q)); if (n > 0) M.alpha = 1 - b(d(.08, .34, n));
      }
      M.x = T.x; M.y = T.y; M.z = T.z; M.rx = T.rx; M.ry = T.ry; M.rz = T.rz;
      M.glint = hr(d(.4, 1, or), .85) || hr(d(.18 + g.phase * .42, .42 + g.phase * .42, l), .65) || hr(q, .9, !0);
      ir.push(M);
    }
    c.glint = hr(d(w.card[0] + .02, w.card[1] + .025, r), .9) || hr(d(.36, .6, l), .7);
    i.dock = G; if (G > 0) { c.z -= G * t.ch * .022; c.rx += G * .7 * E; } if (n > 0) i.radius = i.radius * (c.w / t.cw);
    i.cards = ir;
    i.phone = { screenOn: b(d(.32, .7, n)), body: b(d(.55, .9, n)), sweep: n > .6 ? d(.6, 1, n) : 0, island: b(d(.7, .92, n)), cardOut: b(d(.8, .9, n)), glass: b(d(.8, 1, n)), regions: mr.map(function (Ir) { return d(Ir[6], Ir[7], n); }) };
    i.glow = b(d(w.pull[0], w.hold[0] + .03, r)) * (1 - b(d(.2, .7, n))) + b(d(.55, 1, n)) * .8;
    var kr = b(d(.3, .7, n)), $r = t.portrait ? .4 : .5;
    i.glowPos = [m(.5, .5 + t.screen.x / t.W, kr), m($r, .5 - t.screen.y / t.H, kr)];
    i.floor = b(d(.93, 1, r)); i.rim = b(d(w.pull[0], w.pull[0] + .05, r)) * (1 - b(d(.4, .7, n)));
    var Jr = 1 - b(d(.02, .12, Math.abs(this.vel)));
    i.interact = b(d(w.arrive[1] - .01, w.arrive[1] + .012, r)) * (1 - b(d(w.gather[0] - .01, w.gather[0] + .01, r))) * Jr;
    return i;
  };
  function K(r, t, i, e, a, o) { var n = r["v" + t] || 0, u = r[t], s = 2 * a * Math.sqrt(e); n += (e * (i - u) - s * n) * o; u += n * o; r[t] = u; r["v" + t] = n; return Math.abs(i - u) > .001 || Math.abs(n) > .001; }
  P.prototype.updateHover = function (r, t) {
    var i = this, e = this.pointer.fine, a = null, o = null, n = null;
    if (e && this.pointer.inside && r.interact > .01) {
      var u = [this.pointer.x, this.pointer.y];
      var s = r.cards.map(function (y, z) { return z; }).filter(function (y) { return r.cards[y].alpha > .5 && r.cards[y].fog < .6 && r.cards[y].corners; }).sort(function (y, z) { return r.cards[z].zc - r.cards[y].zc; });
      var l = null, h = .14;
      for (var v = 0; v < s.length; v++) {
        var f = r.cards[s[v]], p = zr(u, f.corners[0], f.corners[1], f.corners[2], f.corners[3]);
        if (p) { if (p[0] >= 0 && p[0] <= 1 && p[1] >= 0 && p[1] <= 1) { a = f.key; o = p; n = f; break; } var A = Math.max(0, -p[0], p[0] - 1), D = Math.max(0, -p[1], p[1] - 1), C = Math.max(A, D); if (C < h) { h = C; l = [f, p]; } }
      }
      if (!a && l) { n = l[0]; a = n.key; o = l[1]; }
    }
    t = Math.min(t, 1 / 30); var x = !1;
    sr.forEach(function (y) {
      var z = i.hover[y] || (i.hover[y] = { tx: 0, ty: 0, ox: 0, oy: 0, amt: 0, u: .5, v: .5 });
      var _ = y === a, I = _ ? r.interact : 0, R = 0, Q = 0, k = 0, H = 0;
      if (_) { var W = S(o[0], -.15, 1.15), X = S(o[1], -.15, 1.15); R = S((.5 - X) * 2, -1.2, 1.2); Q = S((.5 - W) * 2, -1.2, 1.2); var O = n.center, c = n.screenH || 200; if (O) { var G = c * .075; k = S((i.pointer.x - O[0]) * .16, -G, G); H = S((i.pointer.y - O[1]) * .16, -G, G); } z.u += (S(W, 0, 1) - z.u) * .35; z.v += (S(X, 0, 1) - z.v) * .35; }
      if (K(z, "amt", I, 90, .9, t)) x = !0; if (K(z, "tx", R * I, 120, .72, t)) x = !0; if (K(z, "ty", Q * I, 120, .72, t)) x = !0; if (K(z, "ox", k * I, 110, .7, t)) x = !0; if (K(z, "oy", H * I, 110, .7, t)) x = !0;
    });
    if (e) this.root.classList.toggle("is-hovering-card", !!a); return x;
  };
  P.prototype.updateLamp = function (r, t, i) {
    var e = this.layout, a = this.lamp, o = this.pointer, n = t / 1e3;
    if (!a.t0) a.t0 = n;
    var u = 1 - b(d(.004, .03, r.p));
    if (u <= 0) { r.lamp = null; a.s = 0; a.vs = 0; return !1; }
    var s = null, l = this.state.cards && this.state.cards[0];
    if (o.inside && (o.fine || o.touch) && l && l.corners) { var h = zr([o.x, o.y], l.corners[0], l.corners[1], l.corners[2], l.corners[3]); if (h) s = [m(r.win.u0, r.win.u1, h[0]), m(r.win.v0, r.win.v1, h[1])]; }
    var v, f, p;
    if (s) { v = s[0]; f = S(s[1], .2, .92); p = 1; a.lastHand = n; }
    else { var A = n - a.t0, D = (r.win.u0 + r.win.u1) / 2, C = Math.min(.3, (r.win.u1 - r.win.u0) * .36); v = D + C * Math.sin(A * .36 + .4); f = .46 + .06 * Math.sin(A * .83 + 1.2); p = .82 * b(d(.25, 1.6, A)); }
    if (a.u === void 0) { a.u = v; a.v = f; a.s = 0; }
    var x = !1, y = s ? 46 : 18, z = Math.max(1, Math.ceil(i * 120)), _ = i / z;
    for (var I = 0; I < z; I++) x = K(a, "u", v, y, .92, _) | K(a, "v", f, y, .92, _) | K(a, "s", p, 14, 1, _);
    r.lamp = [a.u, a.v, S(a.s, 0, 1) * u, e.portrait ? .19 : .21];
    return s ? !!x : (n - Math.max(a.lastHand || 0, a.lastInput || 0, a.t0)) < 24 || !!x;
  };
  P.prototype.render = function (r) {
    var t = this.gl, i = this.layout;
    t.viewport(0, 0, this.canvas.width, this.canvas.height); t.clearColor(10 / 255, 10 / 255, 10 / 255, 1); t.clear(t.COLOR_BUFFER_BIT);
    Ur(this.P, i.fov, i.W / i.H, 10, i.D * 12); Vr(this.V, r.eye, r.look, [0, 1, 0]); nr(this.PV, this.P, this.V);
    var e = this, a = [.0032, .0032, .0032];
    this.drawBG(r); if (r.bridge > .3) this.drawPhone(r);
    var o = S(this.vel * 1.6, -1, 1), n = this.V;
    var u = function (h, v, f) { var p = Er(h, v, f, 0); return [(p[0] / p[3] * .5 + .5) * i.W, (1 - (p[1] / p[3] * .5 + .5)) * i.H]; };
    r.cards.forEach(function (h) {
      var v = e.hover[h.key] || { tx: 0, ty: 0, ox: 0, oy: 0, amt: 0, u: .5, v: .5 }, f = Er(n, h.x, h.y, h.z); h.zc = f[2];
      cr(e.M, h.x, h.y, h.z, h.rx, h.ry, h.rz); nr(e.MVP, e.PV, e.M);
      h.corners = [[-.5, .5], [.5, .5], [.5, -.5], [-.5, -.5]].map(function (R) { return u(e.MVP, R[0] * h.w, R[1] * h.h); });
      h.center = u(e.MVP, 0, 0); h.screenH = Math.abs(h.corners[3][1] - h.corners[0][1]);
      var p = h.x, A = h.y, D = h.z;
      if (v.amt > 1e-4 || Math.abs(v.ox) + Math.abs(v.oy) > .001) { var C = -f[2] / i.D, x = v.ox * C, y = -v.oy * C, z = v.amt * -f[2] * .045; p += n[0] * x + n[1] * y + n[2] * z; A += n[4] * x + n[5] * y + n[6] * z; D += n[8] * x + n[9] * y + n[10] * z; }
      cr(e.M, p, A, D, h.rx + v.tx * 7 * E + o * 2.2 * E * (r.bridge > 0 ? 0 : 1), h.ry + v.ty * 9 * E, h.rz); nr(e.MVP, e.PV, e.M);
      h.mvp = new Float32Array(e.MVP); h.h_ = v;
    });
    var s = r.cards[0].zc; r.cards.forEach(function (h) { h.zs = h.stack ? s - h.stack * .001 : h.zc; });
    r.cards.slice().sort(function (h, v) { return h.zs - v.zs; }).forEach(function (h) { if (h.alpha > .001) h.key === "hero" ? e.drawHero(r, h, a) : e.drawCard(r, h, a); });
    if (r.bridge > .3) { this.drawIsland(r); this.drawFab(r); }
  };
  P.prototype.bindTex = function (r, t) { var i = this.gl; i.activeTexture(i.TEXTURE0 + r); i.bindTexture(i.TEXTURE_2D, t || this.blank); };
  P.prototype.drawBG = function (r) { var t = this.gl, i = this.progs.bg, e = this.layout; t.useProgram(i.p); var a = er(); a[0] = 2; a[5] = 2; a[10] = 1; a[15] = 1; t.uniformMatrix4fv(i.u.uMVP, !1, a); t.uniform2f(i.u.uSize, 1, 1); t.uniform1f(i.u.uRadius, 0); t.uniform1f(i.u.uExp, 2); t.uniform1f(i.u.uAlpha, 1); t.uniform1f(i.u.uGlow, r.glow); t.uniform2f(i.u.uGlowPos, r.glowPos[0], r.glowPos[1]); t.uniform2f(i.u.uView, e.W, e.H); if (i.u.uFloor) t.uniform1f(i.u.uFloor, r.floor || 0); t.drawArrays(t.TRIANGLE_STRIP, 0, 4); };
  P.prototype.commonUniforms = function (r, t, i) { var e = this.gl; e.uniformMatrix4fv(r.u.uMVP, !1, t.mvp); e.uniform2f(r.u.uSize, t.w, t.h); e.uniform1f(r.u.uRadius, i); e.uniform1f(r.u.uExp, V.n); e.uniform1f(r.u.uAlpha, t.alpha); };
  P.prototype.drawHero = function (r, t, i) {
    var e = this.gl, a = this.progs.plate; e.useProgram(a.p); this.commonUniforms(a, t, r.radius);
    this.bindTex(0, this.tex.A); this.bindTex(1, this.tex.B); this.bindTex(2, this.tex.C); this.bindTex(3, this.tex["card:hero"]);
    e.uniform1i(a.u.uA, 0); e.uniform1i(a.u.uB, 1); e.uniform1i(a.u.uC, 2); e.uniform1i(a.u.uCard, 3);
    e.uniform1f(a.u.uHasB, this.tex.B ? 1 : 0); e.uniform1f(a.u.uHasC, this.tex.C ? 1 : 0);
    e.uniform4f(a.u.uWin, r.win.u0, r.win.v0, r.win.u1, r.win.v1); e.uniform4f(a.u.uCardWin, F.u0, F.v0, F.u1, F.v1);
    e.uniform1f(a.u.uR1, r.r1); e.uniform1f(a.u.uR2, r.r2); e.uniform1f(a.u.uCardMix, this.tex["card:hero"] ? r.cardMix : 0);
    e.uniform1f(a.u.uFog, t.fog); e.uniform3f(a.u.uFogColor, i[0], i[1], i[2]); e.uniform1f(a.u.uBlur, t.blur); e.uniform1f(a.u.uAspect, ur); e.uniform1f(a.u.uRim, r.rim * (1 - t.fog));
    var o = t.h_; e.uniform4f(a.u.uHover, o.u, o.v, o.amt, .004); e.uniform2f(a.u.uTilt, o.ty, -o.tx); e.uniform2f(a.u.uGlint, t.glint ? t.glint[0] : 0, t.glint ? t.glint[1] : 0);
    var n = r.lamp; e.uniform4f(a.u.uLamp, n ? n[0] : 0, n ? n[1] : 0, n && this.tex.B ? n[2] : 0, n ? n[3] : .2);
    if (r.phone.cardOut > 0) e.uniform1f(a.u.uAlpha, t.alpha * (1 - r.phone.cardOut));
    e.drawArrays(e.TRIANGLE_STRIP, 0, 4);
  };
  P.prototype.drawCard = function (r, t, i) {
    var e = this.gl, a = this.progs.card; e.useProgram(a.p); this.commonUniforms(a, t, this.layout.cr);
    var o = this.tex["card:" + t.key]; this.bindTex(0, o);
    e.uniform1i(a.u.uTex, 0); e.uniform1f(a.u.uReady, o ? 1 : 0); e.uniform1f(a.u.uFog, o ? t.fog : Math.max(t.fog, .6));
    e.uniform3f(a.u.uFogColor, i[0], i[1], i[2]); e.uniform1f(a.u.uBlur, t.blur); e.uniform1f(a.u.uRim, r.rim * (1 - t.fog));
    var n = t.h_; e.uniform4f(a.u.uHover, n.u, n.v, n.amt, .004); e.uniform2f(a.u.uTilt, n.ty, -n.tx); e.uniform2f(a.u.uGlint, t.glint ? t.glint[0] : 0, t.glint ? t.glint[1] : 0);
    e.drawArrays(e.TRIANGLE_STRIP, 0, 4);
  };
  P.prototype.phoneMVP = function (r, t, i, e) { var a = this.layout.phone; cr(this.M, a.x, a.y + (e || 0), a.z, 0, 0, 0); return nr(this.MVP, this.PV, this.M), this.MVP; };
  P.prototype.drawPhone = function (r) {
    var t = this.gl, e = this.layout.phone, a = r.phone;
    if (a.body > 0) { var o = this.progs.body; t.useProgram(o.p); t.uniformMatrix4fv(o.u.uMVP, !1, this.phoneMVP(r)); t.uniform2f(o.u.uSize, e.w + e.bezel * 2, e.h + e.bezel * 2); t.uniform1f(o.u.uRadius, e.r + e.bezel); t.uniform1f(o.u.uExp, 2.35); t.uniform1f(o.u.uAlpha, a.body); t.uniform1f(o.u.uBand, e.band); t.uniform1f(o.u.uSweep, a.sweep); t.drawArrays(t.TRIANGLE_STRIP, 0, 4); }
    if (this.tex.shot && a.screenOn > 0) {
      var s = this.progs.screen; t.useProgram(s.p); t.uniformMatrix4fv(s.u.uMVP, !1, this.phoneMVP(r));
      t.uniform2f(s.u.uSize, e.w, e.h); t.uniform1f(s.u.uRadius, e.r); t.uniform1f(s.u.uExp, 2.35); t.uniform1f(s.u.uAlpha, 1);
      this.bindTex(0, this.tex.shot); this.bindTex(1, this.tex.shotPlate); t.uniform1i(s.u.uShot, 0); t.uniform1i(s.u.uPlate, 1);
      t.uniform2f(s.u.uShotPx, L.w, L.h); t.uniform2f(s.u.uOrigin, (V.x + V.w / 2) / L.w, (V.y + V.h / 2) / L.h); t.uniform2f(s.u.uCardHalf, V.w / 2 / L.w, V.h / 2 / L.h);
      var l = new Float32Array(40), h = new Float32Array(40), v = 0;
      mr.forEach(function (f, p) { if (f[0] !== "fab") { l.set([f[1] / L.w, f[2] / L.h, f[3] / L.w, f[4] / L.h], v * 4); h.set([a.regions[p], f[5], f[0] === "card" ? 0 : .01, 0], v * 4); v++; } });
      t.uniform4fv(s.u.uReg, l); t.uniform4fv(s.u.uRegP, h); t.uniform1i(s.u.uRegN, v); t.uniform1f(s.u.uOn, a.screenOn); t.uniform1f(s.u.uGlass, a.glass);
      t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
    }
  };
  P.prototype.drawIsland = function (r) { var t = this.gl, i = this.layout.phone, e = r.phone; if (e.island <= 0) return; var a = this.progs.island; t.useProgram(a.p); var o = i.w * .285, n = i.w * .084, u = i.h / 2 - i.w * .026 - n / 2; t.uniformMatrix4fv(a.u.uMVP, !1, this.phoneMVP(r, 0, 0, u)); t.uniform2f(a.u.uSize, o, n); t.uniform1f(a.u.uRadius, n / 2); t.uniform1f(a.u.uExp, 2); t.uniform1f(a.u.uAlpha, e.island); t.drawArrays(t.TRIANGLE_STRIP, 0, 4); };
  P.prototype.drawFab = function (r) {
    var t = this.gl, e = this.layout.phone, a = r.phone, n = mr.length - 1, u = mr[n];
    var s = (u[1] + u[3]) / 2 / L.w - .5, l = (u[2] + u[4]) / 2 / L.h - .5, h = (u[3] - u[1]) / L.w * e.w, v = a.regions[n];
    if (v <= 0) return;
    if (!this.progs.fab) this.progs.fab = this.program(Z, rr + "\n" + ["uniform sampler2D uTex; uniform vec4 uWin;","void main(){ vec2 uv = mix(uWin.xy, uWin.zw, vUV); vec3 col = texture(uTex, uv).rgb; float d = length(vLocal) - uSize.x * 0.5; emit(col, cover(d) * uAlpha); }"].join("\n"));
    var f = this.progs.fab; t.useProgram(f.p); var p = .86 + .14 * br(v);
    cr(this.M, e.x + s * e.w, e.y - l * e.h, e.z, 0, 0, 0); nr(this.MVP, this.PV, this.M);
    t.uniformMatrix4fv(f.u.uMVP, !1, this.MVP); t.uniform2f(f.u.uSize, h * p, h * p); t.uniform1f(f.u.uRadius, 0); t.uniform1f(f.u.uExp, 2);
    t.uniform1f(f.u.uAlpha, b(v)); t.uniform4f(f.u.uWin, u[1] / L.w, u[2] / L.h, u[3] / L.w, u[4] / L.h);
    this.bindTex(0, this.tex.shot); t.uniform1i(f.u.uTex, 0); t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
  };
  P.prototype.updateDOM = function (r) {
    var t = r.p;
    if (!this.copy) {
      this.copy = Array.prototype.slice.call(this.root.querySelectorAll("[data-show]")).map(function (o) {
        var n = o.getAttribute("data-show").split(",").map(Number);
        return { el: o, a: n[0], b: n[1], c: n[2] === void 0 ? 2 : n[2], d: n[3] === void 0 ? 3 : n[3], y: o.hasAttribute("data-rise") ? Number(o.getAttribute("data-rise") || 14) : 14, blur: o.hasAttribute("data-blur") ? Number(o.getAttribute("data-blur") || 8) : 0, last: -1 };
      });
    }
    this.copy.forEach(function (o) {
      var n = b(d(o.a, o.b, t)), u = b(d(o.c, o.d, t)), s = n * (1 - u);
      if (Math.abs(s - o.last) < .002 && !(s === 0 && o.last !== 0) && !(s === 1 && o.last !== 1)) return;
      o.last = s; o.el.style.opacity = s.toFixed(3);
      o.el.style.transform = "translate3d(0," + ((1 - br(n)) * o.y - u * o.y * .6).toFixed(2) + "px,0)";
      if (o.blur) { var h = o.blur * (1 - s); o.el.style.filter = h > .05 ? "blur(" + h.toFixed(2) + "px)" : ""; }
      o.el.style.visibility = s < .003 ? "hidden" : "visible";
    });
    this.root.style.setProperty("--sig-hold", (r.hold || 0).toFixed(4)); this.root.style.setProperty("--sig-p", t.toFixed(4));
    var i = r.r2 > .45 && r.pull < .3;
    if (i !== this.bright) { this.bright = i; this.root.classList.toggle("is-bright", i); if (this.opts.onBright) this.opts.onBright(i); }
    var e = t < w.pull[0] ? 0 : t < w.bridge[0] ? 1 : t < .945 ? 2 : 3;
    if (e !== this.chapter) {
      this.chapter = e; this.root.setAttribute("data-chapter", String(e));
      Array.prototype.forEach.call(this.root.querySelectorAll("[data-sig-jump]"), function (o, n) { n === Math.min(e, 2) ? o.setAttribute("aria-current", "step") : o.removeAttribute("aria-current"); });
    }
  };
  P.prototype.readScroll = function () { var r = this.root.getBoundingClientRect(), t = this.root.offsetHeight - this.stage.offsetHeight; this.target = t > 0 ? S(-r.top / t, 0, 1) : 0; return this.target; };
  P.prototype.progressToScroll = function (r) { return this.root.getBoundingClientRect().top + window.pageYOffset + Gr(r) * (this.root.offsetHeight - this.stage.offsetHeight); };
  P.prototype.kick = function () { if (!this.raf) { var r = this; this.raf = requestAnimationFrame(function (t) { r.raf = 0; r.tick(t); }); } };
  P.prototype.tick = function (r) {
    if (this.lost || this.enabled === !1) return;
    var t = this.lastT ? Math.min(.05, (r - this.lastT) / 1e3) : 1 / 60, i = this.lastT ? Math.min(.25, (r - this.lastT) / 1e3) : 1 / 60;
    this.lastT = r; var e = !1, a = this.root.getBoundingClientRect();
    if (a.bottom <= 0 || a.top >= window.innerHeight) { this.q = this.target; this.p = pr(this.q); this.vel = 0; this.lastT = 0; if (this.drain()) this.kick(); return; }
    var o = this.p, n = this.target - this.q;
    if (!this.smoothing || Math.abs(n) > .2) this.q = this.target;
    else { this.q += n * (1 - Math.exp(-(this.pointer.fine ? 11 : 16) * t)); Math.abs(this.target - this.q) < 1e-5 ? this.q = this.target : e = !0; }
    this.p = pr(this.q); this.vel += ((this.p - o) / Math.max(t, .001) - this.vel) * (1 - Math.exp(-t / .12));
    if (Math.abs(this.vel) > 1e-4) e = !0; else this.vel = 0;
    if (this.drain()) e = !0; if (this.enabled === !1) return; if (this.queue.length) e = !0;
    var l = this.frameState(this.p);
    if (this.state.cards) l.cards.forEach(function (h, v) { var f = this.state.cards[v]; if (f) { h.corners = f.corners; h.zc = f.zc; h.center = f.center; h.screenH = f.screenH; } }, this);
    if (this.updateHover(l, t)) e = !0; if (this.updateLamp(l, r, i)) e = !0;
    if (this.tex.A) this.render(l); this.updateDOM(l); this.state = l; if (e) this.kick();
  };
  P.prototype.start = function () {
    var r = this; this.enabled = !0; this.measure(); this.load();
    var t = function () { if (r.enabled) { r.lamp.lastInput = performance.now() / 1e3; r.readScroll(); r.kick(); } };
    var i = function () { if (!r.enabled) return; var u = r.stage.getBoundingClientRect(); if (Math.abs(u.width - r.W) < 1 && Math.abs(u.height - r.H) < 120 && r.portrait) { r.readScroll(); r.kick(); return; } r.measure(); r.readScroll(); r.kick(); };
    var e = function (u) { if (u.pointerType && u.pointerType !== "mouse" && u.pointerType !== "pen") return; var s = r.stage.getBoundingClientRect(); r.pointer.x = u.clientX - s.left; r.pointer.y = u.clientY - s.top; r.pointer.inside = r.pointer.x >= 0 && r.pointer.y >= 0 && r.pointer.x <= s.width && r.pointer.y <= s.height; r.pointer.fine = !0; r.kick(); };
    window.addEventListener("scroll", t, { passive: !0 }); window.addEventListener("resize", i);
    this.stage.addEventListener("pointermove", e, { passive: !0 }); this.stage.addEventListener("pointerleave", function () { r.pointer.inside = !1; r.kick(); }, { passive: !0 });
    Array.prototype.forEach.call(this.root.querySelectorAll("[data-sig-jump]"), function (u) { u.addEventListener("click", function (s) { s.preventDefault(); window.scrollTo({ top: r.progressToScroll(Number(u.getAttribute("data-sig-jump"))), behavior: "smooth" }); }); });
    this.readScroll(); this.q = this.target; this.p = pr(this.q); this.kick(); this.root.classList.add("is-live");
  };
  P.prototype.setEnabled = function (r) {
    this.enabled = !!r; this.root.classList.toggle("is-static", !r); this.root.classList.toggle("is-live", !!r);
    if (!r) { Array.prototype.forEach.call(this.root.querySelectorAll("[data-show]"), function (t) { t.style.opacity = ""; t.style.transform = ""; t.style.visibility = ""; t.style.filter = ""; }); if (this.copy) this.copy.forEach(function (t) { t.last = -1; }); if (this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; } }
    else { this.measure(); this.readScroll(); this.q = this.target; this.p = pr(this.q); this.dirty = !0; this.kick(); }
  };
  P.prototype.setProgress = function (r) { window.scrollTo(0, this.progressToScroll(r)); };
  window.ShowcaseSignature = P;
})();
