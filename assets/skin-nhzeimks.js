import{D as e,U as t,Xt as n,a as r,dn as i,fn as a,i as o,pn as s}from"./three.core-zelGVD5N.js";var c={W:.92,H:1.46,T:.022,R:.065},l={R:.5,H:.05,RIM_IN:.43,BEAD_IN:.343},u={dur:1.25,halfW:.07,every:[4.6,6.4],everyHero:[2.6,3.4],angle:-.5,spread:.12,periodic:.85},d={dur:.8,halfW:.085,every:[5.2,7.2],everyHero:[3.2,4.4],angle:-.8,spread:.32,periodic:.8},f={rest:.34,lap:8,tail:.15,boostLaps:1.6,decay:.75,spinLevel:1.5,spinLaps:1.1},p={rest:.2,dashes:4,restTurns:.11,spinTurns:.16,full:13,spinLevel:3,flashLevel:1.5,tail:.1,streak:.32,decay:.45},m={coinDur:.62,coinTo:.62,coinW:.0075,cardDur:.95,cardTo:.98,cardW:.0045},h={level:{card:1,usd:.92,eur:.92},core:.075,wide:.36,size:{card:.6,usd:1,eur:1},paperA:{card:.2,usd:.26,eur:.26},darkGain:{card:.42,usd:.55,eur:.55},breathe:5.4,pulseDecay:.6},g=1.4,_={usd:{hot:[2.6,2.2,1.55],mid:[1.75,1.05,.3],deep:[.95,.4,.05]},eur:{hot:[2,2.3,2.75],mid:[.6,.92,2.5],deep:[.06,.14,1.55]}},v={card:{inkA:[.03,.06,.78],inkB:[.24,.05,.7],litA:[.22,.38,2.4],litB:[.95,.32,2.2]},usd:{inkA:[.62,.36,.06],inkB:[.48,.22,.03],litA:[2.3,1.45,.45],litB:[2.1,1.05,.28]},eur:{inkA:[.03,.07,.8],inkB:[.07,.17,.86],litA:[.35,.6,2.6],litB:[.62,.86,2.6]}},y={graphite:{bright:0,brushed:1,ring:[1.25,1.6,2.9],ink:[.04,.08,.72]},ivory:{bright:1,brushed:0,ring:[1.9,1.75,1.5],ink:[.05,.09,.74]},gold:{bright:.5,brushed:1,ring:[2.5,1.85,.9],ink:[.4,.2,.03]}},b=`
  varying vec3 vLocal;
  varying vec3 vNl;
  varying vec3 vN;
  varying vec3 vV;
  varying vec2 vUv;
  void main() {
    vLocal = position;
    vNl = normal;
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`,x=e=>e.toFixed(5),S=`
  uniform float uTime;
  uniform float uPart;      // 0 a face, 1 the edge
  uniform vec4 uSw[2];      // the bands: centre (along its direction), strength, half width, hue seed
  uniform vec4 uSwD;        // their directions in the card's plane (xy, zw)
  uniform vec4 uRun;        // the edge light: head (0..1 round the loop), level, tail, -
  uniform vec4 uRip;        // the ring: radius, strength, half width, -
  uniform vec3 uRipCol;     // its light
  uniform vec3 uInk;        // ink, where light alone would vanish (the ivory finish)
  uniform vec4 uLook;       // dark, bright (0 graphite .. 1 ivory), gain, brushed
  uniform vec3 uKey;        // toward the key light, view space
  uniform sampler2D uMask;  // the face's engraving: r cut, g inlay
  uniform sampler2D uGrain; // the brushed grain: a the stroke
  uniform vec2 uGrainRep;
  varying vec3 vLocal;
  varying vec3 vNl;
  varying vec3 vN;
  varying vec3 vV;
  varying vec2 vUv;

  const vec2 HALF = vec2(${x(c.W/2)}, ${x(c.H/2)});
  const float RAD = ${x(c.R)};
  const vec2 CB = HALF - RAD;                       // the corners' centres
  const float QL = CB.x + CB.y + 1.5707963 * RAD;   // a quarter of the way round

  // thin-film iris: cobalt, violet, rose, gold, mint, round again
  vec3 iris(float h) {
    h = fract(h) * 5.0;
    vec3 c = vec3(0.08, 0.2, 1.0);
    c = mix(c, vec3(0.5, 0.16, 1.0), smoothstep(0.0, 1.0, h));
    c = mix(c, vec3(1.0, 0.24, 0.55), smoothstep(1.0, 2.0, h));
    c = mix(c, vec3(1.0, 0.7, 0.22), smoothstep(2.0, 3.0, h));
    c = mix(c, vec3(0.25, 0.95, 0.8), smoothstep(3.0, 4.0, h));
    c = mix(c, vec3(0.08, 0.2, 1.0), smoothstep(4.0, 5.0, h));
    return c;
  }
  // arc length round the rounded rectangle, 0..1, counter-clockwise from the middle of the right edge
  float perim(vec2 p) {
    vec2 a = abs(p);
    vec2 q = a - CB;
    float s;
    if (q.x > 0.0 && q.y > 0.0) s = CB.y + RAD * atan(q.y, q.x);
    else if (q.x >= q.y) s = clamp(a.y, 0.0, CB.y);
    else s = CB.y + 1.5707963 * RAD + clamp(CB.x - a.x, 0.0, CB.x);
    s = p.y >= 0.0 ? (p.x >= 0.0 ? s : 2.0 * QL - s) : (p.x < 0.0 ? 2.0 * QL + s : 4.0 * QL - s);
    return s / (4.0 * QL);
  }
  // a comet on the loop: x its tail (fading behind the head), y its hard bright head
  vec2 comet(float u, float head, float tail) {
    float b = fract(head - u);
    float hd = min(b, 1.0 - b);
    return vec2(exp(-b / tail), exp(-hd * hd / 0.00004));
  }

  void main() {
    vec2 p = vLocal.xy;
    vec2 dpx = dFdx(p), dpy = dFdy(p);
    vec2 duvx = dFdx(vUv), duvy = dFdy(vUv);
    float px = length(dpx) + length(dpy) + 1e-6; // about a pixel, in card units
    vec2 q = abs(p) - CB;
    float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - RAD; // < 0 inside
    // at rest only the edge is lit: the rest of the face costs nothing
    if (uPart < 0.5 && uSw[0].y < 0.002 && uSw[1].y < 0.002 && uRip.y < 0.002 && sd < -0.09) discard;
    vec3 N = normalize(vN);
    vec3 V = normalize(vV);
    float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float dk = uLook.x, bright = uLook.y;
    vec3 col = vec3(0.0);
    float a = 0.0;

    // ---- the light round the edge: cobalt tail, white head, two of them opposite ----
    float u = perim(p);
    vec2 cm = comet(u, uRun.x, uRun.z) + comet(u, uRun.x + 0.5, uRun.z);
    vec3 runL = (mix(vec3(0.1, 0.2, 1.7), vec3(0.75, 0.95, 2.2), cm.x * cm.x) * cm.x * 0.8 + vec3(2.3, 2.4, 2.75) * cm.y) * uRun.y;
    float runI = (cm.x * 0.6 + cm.y) * uRun.y;

    if (uPart > 0.5) {
      // the edge: the anodised band carries it, the polished chamfers a little
      float band = 1.0 - smoothstep(0.004, 0.0075, abs(vLocal.z));
      col += runL * (0.5 + 0.9 * band);
      // the ring leaving the card flashes the edge
      float ex = uRip.y * exp(-pow((uRip.x - 0.6) / 0.13, 2.0));
      col += uRipCol * ex * 0.9;
    } else {
      // face on: a hairline just inside the edge, a faint glow inward
      float e = abs(sd + 0.0074);
      float line = 1.0 - smoothstep(0.0008, 0.0008 + px * 1.1, e);
      float glow = exp(-e / 0.016);
      col += runL * (line * 1.25 + glow * 0.2);
      float ink = runI * (line * 0.75 + glow * 0.08) * bright * 0.55;
      col += uInk * ink;
      a += ink;

      // ---- holographic bands ----
      for (int i = 0; i < 2; i++) {
        vec4 S = uSw[i];
        if (S.y < 0.002) continue;
        vec2 dir = i == 0 ? uSwD.xy : uSwD.zw;
        float s = dot(p, dir);
        float d = s - S.x;                 // > 0 ahead of the band's centre
        float hw = S.z;
        float ad = abs(d);
        if (ad > hw + 0.09) continue;
        float aa = abs(dot(dpx, dir)) + abs(dot(dpy, dir)) + 1e-6;
        float inside = 1.0 - smoothstep(hw - aa * 0.75, hw + aa * 0.75, ad);
        float halo = (1.0 - inside) * exp(-(ad - hw) / 0.022) * 0.16;
        // what lies under it: the engraving, the brushed grain
        vec4 m = textureGrad(uMask, vUv, duvx, duvy);
        float gr = (textureGrad(uGrain, vUv * uGrainRep, duvx * uGrainRep, duvy * uGrainRep).a - 0.5) * uLook.w;
        // fine diffraction lines across the band, gently waved
        vec2 pd = vec2(-dir.y, dir.x);
        float t = dot(p, pd);
        float fl = t * 62.0 + 0.85 * sin(s * 21.0 + t * 6.0 + S.w * 6.2831853);
        float flw = (abs(dot(dpx, pd)) + abs(dot(dpy, pd))) * 62.0 + aa * 18.0;
        float fine = sin(6.2831853 * fl) * (1.0 - smoothstep(0.22, 0.55, flw));
        // the colour: moves with the view angle (and with the key light's mirror angle, which varies
        // across the card), a little along the band, a little across it like a spectrum
        vec3 Rv = reflect(-V, N);
        float rk = dot(Rv, uKey);
        float h = S.w + 1.3 * (1.0 - ndv) + 0.9 * rk + 0.55 * t + 0.2 * (d / hw) + 0.1 * fine + 0.5 * m.r + 0.2 * gr;
        vec3 hc = iris(h);
        // the foil catching the key light
        float lamp = pow(max(rk, 0.0), 8.0);
        float body = (0.6 + 0.4 * smoothstep(-hw, hw, d)) * (1.0 + 1.1 * m.r - 0.5 * m.g) * (1.0 + 0.9 * gr) * (0.8 + 0.2 * fine);
        float lead = exp(-pow((d - hw * 0.84) / (aa * 1.3 + hw * 0.03), 2.0)) * inside;
        float I = S.y * inside;
        float E = mix(1.75, 0.55, bright) * mix(1.0, 1.3, dk) * (0.8 + 0.7 * lamp);
        col += hc * (I * body * E + halo * S.y * mix(1.0, 0.4, bright));
        col += vec3(1.6, 1.65, 1.85) * lead * S.y * mix(0.9, 0.5, bright);
        float ai = I * mix(0.12, 0.5, bright) * (1.0 - 0.55 * dk);
        col += hc * 0.65 * ai;
        a += ai;
      }

      // ---- the ring (a new finish) ----
      if (uRip.y > 0.002) {
        float rr = length(p) - uRip.x;
        float ring = 1.0 - smoothstep(uRip.z, uRip.z + px * 1.2, abs(rr));
        float trail = rr < 0.0 ? exp(rr / 0.09) * 0.28 : 0.0;
        col += uRipCol * (ring * 1.1 + trail * 0.5 + exp(-abs(rr) / 0.014) * 0.16) * uRip.y * (1.0 - 0.45 * bright);
        float ai = ring * uRip.y * bright * 0.55;
        col += uInk * ai;
        a += ai;
      }
    }
    col *= uLook.z;
    a = clamp(a * uLook.z, 0.0, 0.85);
    if (max(max(col.r, col.g), col.b) < 0.0015 && a < 0.002) discard;
    gl_FragColor = vec4(col, a);
  }
`,C=`
  uniform float uTime;
  uniform float uPart;      // 0 the field, 1 the letters' band, 2 relief (symbol, mark, bead), 3 the rim, 4 the reeded edge
  uniform float uFace;      // 1, or -1 on the tails side (its group is turned a half turn about Y)
  uniform vec4 uSw[2];      // strips: centre (along the direction), strength, half width, angle (rad)
  uniform vec4 uRip;        // the ring: radius, strength, half width, -
  uniform vec4 uFire;       // the rim: phase (turns), level, flash, dashes
  uniform float uFireT;     // a dash's tail, fraction of its period (it stretches with the spin)
  uniform vec4 uLook;       // dark, gain, pattern (0 rosette, 1 sunburst), -
  uniform vec3 uHot;
  uniform vec3 uMid;
  uniform vec3 uDeep;
  uniform sampler2D uLegend;
  varying vec3 vLocal;
  varying vec3 vNl;
  varying vec3 vN;
  varying vec3 vV;
  varying vec2 vUv;

  void main() {
    vec3 g = vLocal;                                 // the geometry's frame (the guilloche is cut in it)
    vec3 p = vec3(g.x * uFace, g.y, g.z * uFace);    // the coin's frame
    float r = length(p.xy);
    vec2 dpx = dFdx(p.xy), dpy = dFdy(p.xy);
    float px = length(dpx) + length(dpy) + 1e-6;     // about a pixel, in coin units
    vec3 col = vec3(0.0);
    // at rest the rim's inner slope has nothing on it
    if (uPart > 2.5 && uPart < 3.5 && uSw[0].y < 0.002 && uSw[1].y < 0.002 && uRip.y < 0.002 && r < 0.448) discard;

    // ---- what catches the light on this part ----
    float catchK = 1.0;
    if (uPart < 0.5) {
      // the engine turning: the coin's own guilloche (same phase), lit line by line
      vec2 q = g.xy;
      float rq = max(length(q), 1e-4);
      float th = atan(q.y, q.x);
      vec2 er = q / rq;
      vec2 et = vec2(-er.y, er.x);
      float phase;
      vec2 grad;
      if (uLook.z < 0.5) {
        float k = 1.0 / 0.0058;
        float arg = 24.0 * th + 11.0 * rq;
        phase = k * rq + 0.9 * sin(arg);
        grad = er * (k + 0.9 * cos(arg) * 11.0) + et * (0.9 * cos(arg) * 24.0 / rq);
      } else {
        phase = 320.0 * (th + 2.2 * rq) / 6.2831853;
        grad = (et / rq + er * 2.2) * (320.0 / 6.2831853);
      }
      vec2 gx = dFdx(q), gy = dFdy(q);
      float fw = abs(dot(grad, gx)) + abs(dot(grad, gy));
      float fade = smoothstep(0.14, 0.4, fw);
      float lines = 0.5 + 0.5 * sin(6.2831853 * phase);
      catchK = mix(1.0, 0.25 + 1.7 * lines * lines, 1.0 - fade);
    } else if (uPart < 1.5) {
      catchK = 0.5 + 1.7 * texture(uLegend, vUv).a;
    } else if (uPart < 2.5) {
      catchK = 1.0 + 2.4 * (1.0 - abs(normalize(vNl).z));
    } else if (uPart < 3.5) {
      catchK = 1.15;
    }

    if (uPart < 3.5) {
      // ---- strips of light across the face ----
      for (int i = 0; i < 2; i++) {
        vec4 S = uSw[i];
        if (S.y < 0.002) continue;
        vec2 dir = vec2(cos(S.w), sin(S.w));
        float d = dot(p.xy, dir) - S.x;
        float ad = abs(d);
        float hw = S.z;
        float aa = abs(dot(dpx, dir)) + abs(dot(dpy, dir)) + 1e-6;
        float strip = 1.0 - smoothstep(hw - aa, hw + aa, ad);
        float core = 1.0 - smoothstep(hw * 0.16 - aa * 0.5, hw * 0.16 + aa, ad);
        float spill = exp(-ad / (hw * 1.4)) * 0.2;
        float prof = strip * (0.45 + 0.55 * (1.0 - min(ad / hw, 1.0)));
        col += (mix(uMid, uHot, core) * (prof + core * 0.9) + uDeep * spill) * S.y * catchK;
      }
      // ---- the ring: out from the centre and off the rim ----
      if (uRip.y > 0.002) {
        float rr = r - uRip.x;
        float ring = 1.0 - smoothstep(uRip.z, uRip.z + px * 1.2, abs(rr));
        float glow = exp(-abs(rr) / 0.018) * 0.2;
        float trail = rr < 0.0 ? exp(rr / 0.05) * 0.08 : 0.0;
        col += (mix(uMid, uHot, ring) * ring * 1.5 + uMid * (glow + trail)) * uRip.y * (0.65 + 0.35 * catchK);
      }
    }
    if (uPart > 2.5) {
      // ---- the rim and the reeded edge: dashes of light running round, hot white heads ----
      float th = atan(p.y, p.x) * 0.15915494;
      float f = fract(th * uFire.w - uFire.x);      // 0 at a dash's head, growing behind it
      float tail = exp(-f / uFireT);
      float hd = min(f, 1.0 - f);
      float head = exp(-hd * hd / 0.00035);
      float on = uPart < 3.5 ? smoothstep(0.451, 0.468, r) : 1.0;
      // on the reeded edge the reeds' crests carry it (their normals swing either side of radial)
      if (uPart > 3.5) {
        vec2 nr = normalize(vNl.xy + 1e-5);
        float tn = abs(dot(nr, vec2(-p.y, p.x) / max(r, 1e-4)));
        on *= 0.55 + 0.45 * (1.0 - smoothstep(0.0, 0.35, tn));
      }
      float exitF = uRip.y * exp(-pow((uRip.x - 0.5) / 0.06, 2.0));
      vec3 fc = mix(uMid, uHot, tail * tail) * tail * 0.6 + uHot * head * 2.0;
      col += (fc * uFire.y + uMid * (uFire.z * 0.18 + exitF * 0.8)) * on;
    }
    col *= uLook.y;
    if (max(max(col.r, col.g), col.b) < 0.002) discard;
    gl_FragColor = vec4(col, 0.0);
  }
`,w=`
  uniform vec2 uView;  // viewport, CSS px
  uniform vec4 uBox;   // centre, half extents (CSS px)
  varying vec2 vCss;
  void main() {
    vec2 css = uBox.xy + position.xy * uBox.zw;
    vCss = css;
    // at the far plane: every object (and the stacks) hides it
    gl_Position = vec4(css.x / uView.x * 2.0 - 1.0, 1.0 - css.y / uView.y * 2.0, 0.9996, 1.0);
  }
`,T=`
  uniform vec4 uQ0;      // the card's inner rectangle on screen: corners (CSS px)
  uniform vec4 uQ1;
  uniform vec4 uEll;     // a coin: centre, semi axes (CSS px)
  uniform vec2 uEllDir;  // its major axis
  uniform vec4 uShape;   // kind (1 card, 0 coin), corner radius, core width, wide width (CSS px)
  uniform vec4 uLevel;   // level, -, paper alpha, dark gain
  uniform vec3 uInkA;
  uniform vec3 uInkB;
  uniform vec3 uLitA;
  uniform vec3 uLitB;
  uniform vec4 uBand[4]; // the dark bands (viewport CSS px: x0, y0, x1, y1)
  uniform float uBandN;
  uniform float uTime;
  varying vec2 vCss;

  // distance to a quadrilateral (any winding, degenerate ones too)
  float sdQuad(vec2 p, vec2 v0, vec2 v1, vec2 v2, vec2 v3) {
    vec2 v[4];
    v[0] = v0; v[1] = v1; v[2] = v2; v[3] = v3;
    float d = dot(p - v[0], p - v[0]);
    float s = 1.0;
    for (int i = 0; i < 4; i++) {
      int j = i == 0 ? 3 : i - 1;
      vec2 e = v[j] - v[i];
      vec2 w = p - v[i];
      vec2 b = w - e * clamp(dot(w, e) / max(dot(e, e), 1e-6), 0.0, 1.0);
      d = min(d, dot(b, b));
      bvec3 c = bvec3(p.y >= v[i].y, p.y < v[j].y, e.x * w.y > e.y * w.x);
      if (all(c) || all(not(c))) s *= -1.0;
    }
    return s * sqrt(d);
  }

  void main() {
    float d;
    vec2 c;
    if (uShape.x > 0.5) {
      d = sdQuad(vCss, uQ0.xy, uQ0.zw, uQ1.xy, uQ1.zw) - uShape.y;
      c = (uQ0.xy + uQ0.zw + uQ1.xy + uQ1.zw) * 0.25;
    } else {
      // the ellipse as a stadium round it (exact for a disc face on, and for one edge on; an
      // ellipse distance estimate grows an X when the coin turns edge on)
      vec2 q = vCss - uEll.xy;
      q = vec2(dot(q, uEllDir), dot(q, vec2(-uEllDir.y, uEllDir.x)));
      vec2 b = max(uEll.zw, vec2(1.0));
      float rr = min(b.x, b.y);
      vec2 qq = abs(q) - b + rr;
      d = length(max(qq, 0.0)) + min(max(qq.x, qq.y), 0.0) - rr;
      c = uEll.xy;
    }
    float dd = max(d, 0.0);
    float ec = exp(-dd / uShape.z), ew = exp(-dd / uShape.w);
    float cut = 1.0 - smoothstep(uShape.w * 1.3, uShape.w * 2.4, dd);
    // paper: a haze that reaches out; the dark: light held close to the edge (the bloom spreads it)
    float Ip = (0.5 * ec + 0.5 * ew) * cut * uLevel.x;
    float Id = (0.62 * ec + 0.1 * ew * ew) * cut * uLevel.x;
    if (max(Ip, Id) < 0.0015) discard;
    // which side of a band edge this pixel is on (the composite's own test)
    float band = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uBandN) break;
      vec4 b = uBand[i];
      if (vCss.x >= b.x && vCss.x < b.z && vCss.y >= b.y && vCss.y < b.w) band = 1.0;
    }
    // the colour turns slowly round the object
    float t = 0.5 + 0.5 * sin(atan(vCss.y - c.y, vCss.x - c.x) + uTime * 0.4);
    vec3 ink = mix(uInkA, uInkB, t);
    vec3 lit = mix(uLitA, uLitB, t);
    // paper: a tint (premultiplied, low alpha); the dark: light that blooms (almost no alpha)
    float aP = Ip * uLevel.z;
    vec3 col = mix(ink * aP, lit * Id * uLevel.w, band);
    float a = mix(aP, Id * 0.02, band);
    gl_FragColor = vec4(col, a);
  }
`,E=[`card`,`usd`,`eur`],D=[`usd`,`eur`],O=(e,t,n)=>e<t?t:e>n?n:e,k=(e,t)=>e+(t-e)*Math.random(),A=e=>e*e*(3-2*e),j=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,M=e=>1-(1-e)**3,N=e=>new a(e[0],e[1],e[2]),P={transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:201,blendDstAlpha:205},F={...P,depthFunc:3,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2};function I(){return{t:9,dur:1,k:0,from:0,to:0,hw:.07,ang:0,dx:1,dy:0,hue:0}}var L=class{constructor(c){this.fx=c,this.group=new e,this.group.name=`obv-fx-skin`,this.group.matrixAutoUpdate=!1,this.object3d=this.group,this.built=!1,this.time=0,this.W=1,this.H=1,this.queue=[],this.ovs=[],this.v=new a,this.v2=new a,this.v3=new a,this.p0=new i,this.p1=new i,this.p2=new i,this.p3=new i,this.key=new a(-.42,.6,.68).normalize(),this.S={};for(let e of E)this.S[e]={sw:[I(),I()],next:k(1.4,2.6)+(e===`usd`?.9:e===`eur`?1.8:0),lastStart:-9,lastHover:-9,rip:{t:9,dur:1,k:0},pulse:0,ph:Math.random(),boost:0,bright:0,brushed:1,finish:`graphite`};this.U={card:{uTime:{value:0},uSw:{value:[new s,new s]},uSwD:{value:new s(1,0,1,0)},uRun:{value:new s(0,0,f.tail,0)},uRip:{value:new s(0,0,m.cardW,0)},uRipCol:{value:N(y.graphite.ring)},uInk:{value:N(y.graphite.ink)},uLook:{value:new s(0,0,1,1)},uKey:{value:this.key.clone()}}};for(let e of D){let t=_[e];this.U[e]={uTime:{value:0},uSw:{value:[new s,new s]},uRip:{value:new s(0,0,m.coinW,0)},uFire:{value:new s(0,0,0,p.dashes)},uFireT:{value:p.tail},uLook:{value:new s(0,1,e===`usd`?0:1,0)},uHot:{value:N(t.hot)},uMid:{value:N(t.mid)},uDeep:{value:N(t.deep)}}}this.quad=new r,this.quad.setAttribute(`position`,new o(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),this.quad.setAttribute(`normal`,new o(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1]),3)),this.quad.setAttribute(`uv`,new o(new Float32Array([0,0,1,0,1,1,0,1]),2)),this.quad.setIndex([0,1,2,0,2,3]),this.auras={};for(let e of E){let r=v[e],a=new n({vertexShader:w,fragmentShader:T,uniforms:{uView:{value:new i(1,1)},uBox:{value:new s},uQ0:{value:new s},uQ1:{value:new s},uEll:{value:new s},uEllDir:{value:new i(1,0)},uShape:{value:new s(+(e===`card`),0,4,20)},uLevel:{value:new s(0,0,h.paperA[e],h.darkGain[e])},uInkA:{value:N(r.inkA)},uInkB:{value:N(r.inkB)},uLitA:{value:N(r.litA)},uLitB:{value:N(r.litB)},uBand:{value:[new s,new s,new s,new s]},uBandN:{value:0},uTime:{value:0}},...P,side:2}),o=new t(this.quad,a);o.name=`obv-fx-skin-aura-`+e,o.frustumCulled=!1,o.renderOrder=1,o.visible=!1,o.matrixAutoUpdate=!1,this.group.add(o),this.auras[e]={mesh:o,mat:a,phase:e===`card`?0:e===`usd`?2.1:4.2}}}cardMat(e,t=null,r=null,a=null){return new n({vertexShader:b,fragmentShader:S,uniforms:{...this.U.card,uPart:{value:e},uMask:{value:t},uGrain:{value:r},uGrainRep:{value:a?a.clone():new i(1,1)}},...F})}coinMat(e,t,r,i=null){return new n({vertexShader:b,fragmentShader:C,uniforms:{...this.U[e],uPart:{value:t},uFace:{value:r},uLegend:{value:i}},...F})}warm(n,r){let i=this.quad,a=new e,o=new t(i,this.cardMat(0)),s=new t(i,this.coinMat(`usd`,0,1));for(let e of[o,s])e.frustumCulled=!1,e.position.set(0,-50,0),a.add(e);let c=this.auras.card.mesh,l=c.visible;c.visible=!0,this.group.add(a),a.updateMatrixWorld(!0);try{n.compile(this.group,r,this.fx.stage.scene);let e=this.fx.stage.rtScene;if(e){let t=n.getRenderTarget();n.setRenderTarget(e),n.render(this.group,r),n.setRenderTarget(t)}}finally{this.group.remove(a),c.visible=l,this.warmMats=[o.material,s.material]}}resize(e,t){this.W=e,this.H=t;for(let n of E)this.auras[n].mat.uniforms.uView.value.set(e,t)}add(e,n,r,i,a=!1){let o=new t(r.geometry,i);o.name=`obv-fx-skin-${e}-${n}`,o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,o.renderOrder=2,o.visible=!1,this.group.add(o),this.ovs.push({o:e,part:n,src:r,mesh:o,highOnly:a})}build(e){this.built=!0;let t=e.card;if(t&&t.root)for(let e of t.root.children){if(!e.isMesh||Array.isArray(e.material))continue;let t=e.geometry;t.boundingBox||t.computeBoundingBox();let n=t.boundingBox;if(n.max.z-n.min.z<1e-4){let t=e.material.userData?.u||{};this.add(`card`,0,e,this.cardMat(0,t.uMask?.value||null,t.uGrain?.value||null,t.uGrainRep?.value||null))}else this.add(`card`,1,e,this.cardMat(1))}for(let t of D){let n=e[t];!n||!n.root||n.root.traverse(e=>{if(!e.isMesh)return;let r=e.geometry;r.boundingBox||r.computeBoundingBox();let i=r.boundingBox;if(e.parent===n.root){this.add(t,4,e,this.coinMat(t,4,1));return}let a=Math.cos(e.parent.rotation.y)<0?-1:1;if(Array.isArray(e.material)){this.add(t,2,e,this.coinMat(t,2,a),!0);return}if(i.max.x>l.R-.01){this.add(t,3,e,this.coinMat(t,3,a));return}if(Math.abs(i.max.x-l.BEAD_IN)<.006&&i.min.x<-l.BEAD_IN+.006){this.add(t,0,e,this.coinMat(t,0,a));return}if(Math.abs(i.max.x-l.RIM_IN)<.006){this.add(t,1,e,this.coinMat(t,1,a,e.material.normalMap||null));return}this.add(t,2,e,this.coinMat(t,2,a),!0)})}try{this.fx.renderer.compile(this.group,this.fx.stage.camera,this.fx.stage.scene)}catch{}}sweep(e,t,n={}){let r=this.S[e],i=e===`card`,a=i?u:d;if(this.time-r.lastStart<.3){let e=r.sw[0].t<r.sw[1].t?r.sw[0]:r.sw[1];e.k=Math.max(e.k,t);return}let o=r.sw[0].t>=r.sw[0].dur?0:r.sw[1].t>=r.sw[1].dur?1:r.sw[0].t>r.sw[1].t?0:1,s=r.sw[o],f=(n.angle??a.angle)+(Math.random()*2-1)*a.spread+(n.reverse?Math.PI:0);s.dx=Math.cos(f),s.dy=Math.sin(f),s.ang=f,s.hw=a.halfW*(n.width??1),s.from=-((i?c.W/2*Math.abs(s.dx)+c.H/2*Math.abs(s.dy):l.R)+s.hw+.03),s.to=-s.from,s.t=0,s.dur=n.dur??a.dur,s.k=t,s.hue=Math.random(),r.lastStart=this.time,r.next=Math.max(r.next,s.dur+.9)}ring(e,t){let n=this.S[e].rip;n.t=0,n.dur=e===`card`?m.cardDur:m.coinDur,n.k=t}pulse(e,t){this.S[e].pulse=Math.max(this.S[e].pulse,t)}boost(e,t){this.S[e].boost=Math.max(this.S[e].boost,t)}later(e,t,n,r,i){this.queue.push({t:this.time+e,o:t,kind:n,k:r,opt:i})}run(e,t,n,r){t===`sweep`?this.sweep(e,n,r):t===`ring`?this.ring(e,n):t===`pulse`?this.pulse(e,n):t===`boost`&&this.boost(e,n)}onEvent(e,t){if(t.rm)return;let n=e.obj;switch(e.type){case`intro-land`:if(!this.S[n])break;this.sweep(n,1),this.pulse(n,.9),this.boost(n,n===`card`?1.2:.8);break;case`flip`:{if(!this.S[n])break;let t=e.kind===`toss`?1:e.kind===`show`?.8:.5;this.boost(n,.9*t),this.sweep(n,.85*t,{dur:.72}),this.pulse(n,.35*t);break}case`land`:{if(!this.S[n])break;let t=e.kind===`toss`?1:e.kind===`show`?.85:.55;this.ring(n,t),this.pulse(n,.9*t),this.boost(n,.5*t),this.later(.16,n,`sweep`,.7*t);break}case`swap`:for(let e of D)this.sweep(e,.8,{dur:.72}),this.pulse(e,.4);break;case`swap-cross`:for(let e of D)this.boost(e,1),this.pulse(e,.5);break;case`throw`:this.boost(`usd`,.9),this.sweep(`usd`,.8,{dur:.72});break;case`catch`:this.ring(`usd`,.85),this.pulse(`usd`,.7);break;case`settle`:e.phase===`rest`?(this.ring(`usd`,.9),this.pulse(`usd`,.8),this.later(.2,`usd`,`sweep`,.7)):e.phase===`fall`?this.boost(`usd`,.6):e.phase===`rise`&&this.sweep(`usd`,.7);break;case`plan`:this.boost(`card`,1.6),this.pulse(`card`,.5);break;case`plan-done`:this.ring(`card`,1),this.pulse(`card`,1),this.boost(`card`,1),this.later(.12,`card`,`sweep`,.9);break;case`spin`:this.sweep(`card`,1),this.boost(`card`,1.3);break;case`spin-done`:this.boost(`card`,.9),this.pulse(`card`,.7),this.later(.05,`card`,`sweep`,.75);break;case`release`:{let t=e.vel||0;this.sweep(`card`,1,{reverse:t<0}),this.boost(`card`,O(Math.abs(t)/600,.6,2));break}case`freeze`:this.boost(`card`,1.2),this.pulse(`card`,.8),this.sweep(`card`,.8);break;case`chapter`:this.later(.35,`card`,`sweep`,.9),this.later(.5,`usd`,`sweep`,.8),this.later(.62,`eur`,`sweep`,.8);for(let e of E)this.pulse(e,.4);break;case`hover`:{let e=this.S[n];if(!e||this.time-e.lastHover<g)break;e.lastHover=this.time,this.sweep(n,.6),this.pulse(n,.35),this.boost(n,.5);break}}}update(e){let t=this.fx.stage;if(!this.built){if(!t.objects){for(let e of E)this.auras[e].mesh.visible=!1;return}this.build(t.objects)}let n=this.hold?0:e.dt,r=e.rm;this.dt=n,this.time+=n;let i=this.time,a=O(e.g?.fx??1,0,1),o=e.tier!==`low`,s=e.chapter===`hero`;if(this.v.copy(this.key).transformDirection(e.camera.matrixWorldInverse),this.U.card.uKey.value.copy(this.v),this.queue.length){let e=this.queue;for(let t=e.length-1;t>=0;t--)if(e[t].t<=i){let n=e[t];e.splice(t,1),r||this.run(n.o,n.kind,n.k,n.opt)}}let c={};for(let t of E){let i=e.objs[t],o=this.S[t];if(c[t]=i.visible&&a>.01,r){for(let e of o.sw)e.t=9,e.k=0;o.rip.t=9,o.pulse=0,o.boost=0}else{if(c[t]){if(o.next-=n,o.next<=0){let e=t===`card`?u:d,n=s?e.everyHero:e.every;this.sweep(t,e.periodic),o.next=k(n[0],n[1])}}else o.next=Math.max(o.next,.8);for(let e of o.sw)e.t<e.dur&&(e.t+=n);o.rip.t<o.rip.dur&&(o.rip.t+=n),o.pulse*=Math.exp(-n/h.pulseDecay),o.boost*=Math.exp(-n/(t===`card`?f.decay:p.decay))}t===`card`?this.updateCard(e,i,o,a,r):this.updateCoin(t,e,i,o,a,r),this.updateAura(t,e,i,o,a,r)}for(let e of this.ovs){let t=this.S[e.o],n=c[e.o]&&!r&&(o||!e.highOnly);if(n){let r=t.sw[0].t<t.sw[0].dur||t.sw[1].t<t.sw[1].dur,i=t.rip.t<t.rip.dur;e.o!==`card`&&e.part<3&&(n=r||i)}e.mesh.visible=n,n&&e.mesh.matrixWorld.copy(e.src.matrixWorld)}}sweepUniform(e,t,n){if(e.t>=e.dur||e.k<=0){t.set(-10,0,e.hw,0);return}let r=O(e.t/e.dur,0,1),i=A(O(r/.1,0,1))*(1-A(O((r-.9)/.1,0,1)));t.set(e.from+(e.to-e.from)*j(r),e.k*i,e.hw,n)}updateCard(e,t,n,r,i){let a=this.U.card;a.uTime.value=this.time;let o=this.fx.stage.finish||`graphite`,s=y[o]||y.graphite,c=i?1:1-Math.exp(-this.dt/.35);n.bright+=(s.bright-n.bright)*c,n.brushed+=(s.brushed-n.brushed)*c,o!==n.finish&&(n.finish=o,a.uRipCol.value.set(...s.ring),a.uInk.value.set(...s.ink)),a.uLook.value.set(t.dark,n.bright,r,n.brushed);let[l,u]=n.sw;this.sweepUniform(l,a.uSw.value[0],l.hue),this.sweepUniform(u,a.uSw.value[1],u.hue),a.uSwD.value.set(l.dx,l.dy,u.dx,u.dy);let d=O((t.spin-.8)/6,0,1);i||(n.ph=(n.ph+this.dt*(1/f.lap+n.boost*f.boostLaps+d*f.spinLaps))%1),a.uRun.value.set(n.ph,i?0:f.rest+n.boost*1.5+d*f.spinLevel,f.tail,0);let p=n.rip;if(p.t<p.dur){let e=p.t/p.dur;a.uRip.value.set(M(e)*m.cardTo,p.k*(1-e)**.7,m.cardW,0)}else a.uRip.value.y=0}updateCoin(e,t,n,r,i,a){let o=this.U[e];o.uTime.value=this.time,o.uLook.value.x=n.dark,o.uLook.value.y=i;let[s,c]=r.sw;this.sweepUniform(s,o.uSw.value[0],s.ang),this.sweepUniform(c,o.uSw.value[1],c.ang);let l=n.spin,u=O((l-1)/(p.full-1),0,1)**.8;a||(r.ph=(r.ph+this.dt*(p.restTurns+l*p.spinTurns))%1),o.uFire.value.set(r.ph,a?0:p.rest+u*p.spinLevel+r.boost*p.flashLevel,r.boost,p.dashes),o.uFireT.value=p.tail+p.streak*u+.08*Math.min(r.boost,1);let d=r.rip;if(d.t<d.dur){let e=d.t/d.dur;o.uRip.value.set(M(e)*m.coinTo,d.k*(1-e)**.6,m.coinW,0)}else o.uRip.value.y=0}css(e,t){return e.project(this.fx.stage.camera),t.set((e.x*.5+.5)*this.W,(.5-e.y*.5)*this.H),t}updateAura(e,t,n,r,i,a){let o=this.auras[e],s=h.level[e]*i*(a?1:(.84+.16*Math.sin(this.time/h.breathe*Math.PI*2+o.phase))*(1+1.1*r.pulse));if(!n.visible||s<.003||n.sr<2){o.mesh.visible=!1;return}o.mesh.visible=!0;let u=o.mat.uniforms,d=this.fx.stage.pivots[e].matrixWorld,f=n.sr/Math.max(n.radius,1e-5),p=n.sr,m=h.size[e]*p,g=h.core*m+3,_=h.wide*m,v=_*(n.dark>.5?1.7:2.45)+2,y=this.v;if(e===`card`){let e=c.W/2-c.R,r=c.H/2-c.R,i=[this.p0,this.p1,this.p2,this.p3],a=[[e,r],[-e,r],[-e,-r],[e,-r]],o=1/0,s=1/0,l=-1/0,p=-1/0;for(let e=0;e<4;e++)this.css(y.set(a[e][0],a[e][1],0).applyMatrix4(d),i[e]),o=Math.min(o,i[e].x),l=Math.max(l,i[e].x),s=Math.min(s,i[e].y),p=Math.max(p,i[e].y);u.uQ0.value.set(i[0].x,i[0].y,i[1].x,i[1].y),u.uQ1.value.set(i[2].x,i[2].y,i[3].x,i[3].y);let m=this.v2.set(0,0,1).transformDirection(d),h=this.v3.copy(t.camera.position).sub(n.pos).normalize(),b=Math.abs(m.dot(h)),x=(c.T/2+(c.R-c.T/2)*b)*n.scale*f,S=x+v;u.uBox.value.set((o+l)/2,(s+p)/2,(l-o)/2+S,(p-s)/2+S),u.uShape.value.set(1,x,g,_)}else{let e=l.R*n.scale,t=l.H*n.scale,r=n.pos,i=this.v2.set(1,0,0).transformDirection(d).multiplyScalar(e),a=this.v3.set(0,1,0).transformDirection(d).multiplyScalar(e),o=this.css(y.copy(r).add(i),this.p0),s=this.css(y.copy(r).sub(i),this.p1),c=(o.x-s.x)/2,f=(o.y-s.y)/2,p=(o.x+s.x)/2,m=(o.y+s.y)/2,h=this.css(y.copy(r).add(a),this.p2),b=this.css(y.copy(r).sub(a),this.p3),x=(h.x-b.x)/2,S=(h.y-b.y)/2,C=this.v2.set(0,0,1).transformDirection(d).multiplyScalar(t),w=this.css(y.copy(r).add(C),this.p0),T=this.css(y.copy(r).sub(C),this.p1),E=(w.x-T.x)/2,D=(w.y-T.y)/2,O=(c+S)/2,k=(c-S)/2,A=(f+x)/2,j=(f-x)/2,M=Math.hypot(O,j),N=Math.hypot(k,A),P=M+N,F=Math.abs(M-N),I=(Math.atan2(j,O)+Math.atan2(A,k))/2,L=Math.cos(I),R=Math.sin(I),z=P+Math.abs(E*L+D*R),B=Math.max(F+Math.abs(-E*R+D*L),1);u.uEll.value.set(p,m,z,B),u.uEllDir.value.set(L,R);let V=z+v;u.uBox.value.set(p,m,V,V),u.uShape.value.set(0,0,g,_)}u.uLevel.value.x=s,u.uTime.value=this.time;let b=this.fx.stage.bands,x=Math.min(b.count||0,4);u.uBandN.value=x;for(let e=0;e<4;e++){let t=b.view?.[e];e<x&&t?u.uBand.value[e].set(t.x0,t.y0,t.x1,t.y1):u.uBand.value[e].set(0,0,0,0)}}dispose(){for(let e of this.ovs)e.mesh.material.dispose(),this.group.remove(e.mesh);this.ovs.length=0;for(let e of E)this.auras[e].mat.dispose();for(let e of this.warmMats||[])e.dispose();this.quad.dispose()}};export{L as default};