import{dn as e,pn as t}from"./three.core-zelGVD5N.js";import{n}from"./fullscreen-t3iLgeNK.js";import{t as r}from"./glsl-CpBxiLa0.js";var i=7.4,a=6.2,o=1.05,s=3.2,c=7,l=.94,u=1.75,ee=3.2,d=110,te=.42,f=.14,ne={card:.42,usd:1,eur:1},re={card:1.45,usd:1,eur:1},p={card:.78,usd:1,eur:1},m={card:[.5,.5],usd:[.84,.2],eur:[.14,.2]},h=[2,11],g=[1,1.24,1.5],_=[17,26,12],v=[.05,-.034,.022],y=.05,ie=.8,b=[.7,.62,.78],x=.5,S=[220,1e3],ae=2.4,C=8,w=.9,T=[900,1400],E=22,D=2.5,O=.12,k=.8,oe=120,se=.36,ce=1,A=.62,j=.9,M=.45,le=.08,N=.01,P=[.25,.08],ue=.065,F=e=>[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255],I={cobalt:F(2964456),violet:F(6042820),gold:F(8347680),ivory:F(10194804),graphite:F(3817032),ice:F(3117007)},L={cobalt:[.24,.32,1.25],violet:[.6,.38,1.2],gold:[1.25,.8,.36],ivory:[1.15,1.05,.9],graphite:[.55,.62,.8],ice:[.62,1,1.35]},R={card:`violet`,usd:`gold`,eur:`cobalt`},z={ivory:`ivory`,graphite:`graphite`,gold:`gold`},B={hero:[[-1,.22,.505,.5],[-1,.5,.4,.69],[-1,.8,.43,.95],[-1,.95,2,2,24],[-1,-1,2,.068,24],[.555,.9,.705,.94,18]],spend:[[-1,-1,.43,2]],swap:[[-1,-1,.46,2]],earn:[[-1,-1,.46,2]],send:[[.32,.06,.68,.36],[.38,.58,.62,.78]],vault:[[-1,-1,.44,2]],plans:[[-1,-1,.57,2]],app:[[-1,-1,.4,.33],[.66,.16,2,.31],[-1,.33,2,2]],faq:[[-1,-1,2,2]],cta:[[.27,.04,.73,.27],[-1,.6,.31,2],[.67,.6,2,2]]},V={default:[[-1,.52,2,2]],hero:[[-1,.52,2,2],[-1,-1,2,.078]],send:[[-1,.71,2,2]],app:[[-1,.3,2,2]],faq:[[-1,-1,2,2]],cta:[[-1,.07,2,.21],[-1,.5,2,2]]},H=6,U=[`card`,`usd`,`eur`],W=(e,t,n)=>Math.min(Math.max(e,t),n),G=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,de=e=>e-Math.floor(e),K=Math.PI*2,q=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tScene;
  uniform vec2 uRes;          // drawing buffer px
  uniform float uDpr;         // buffer px per CSS px
  uniform vec4 uBand[4];      // the dark bands, viewport CSS px
  uniform float uBandN, uTone;
  uniform vec4 uRing[3];      // per object: centre x, y, radius (CSS px), level
  uniform vec4 uRingA[3];     // spacing, line width (CSS px), drift phase (rings), surge 0..1
  uniform vec4 uRingB[3];     // wake direction x, y, stretch, pulse phase 0..1
  uniform vec4 uRingC[3];     // rise at, fade from, reach (radii), iris centre
  uniform float uRingSpan[3]; // iris span
  uniform vec4 uSeal;         // centre x, y, the card's radius (CSS px), level
  uniform vec4 uSealA;        // band half widths (CSS px), line width
  uniform vec4 uSealR;        // band turns (rad), the iris direction (rad)
  uniform vec4 uSealG;        // where the glint is on each band (rad)
  uniform vec2 uIris;         // the iris gradient's direction on screen
  uniform vec4 uShock[NS];    // x, y, radius (CSS px), strength
  uniform vec4 uShockInk[NS]; // its ink on paper (display sRGB), line width (CSS px)
  uniform vec4 uShockLit[NS]; // its light in the dark (scene linear), halo
  uniform vec4 uLoupe;        // x, y, radius (CSS px), strength
  uniform vec4 uCopy[NC];     // copy rects x0, y0, x1, y1 (CSS px)
  uniform float uCopyS[NC];   // and their soft edges (CSS px)
  uniform vec4 uK;            // (unused), most ink over copy, paper ink, dark light
  uniform float uKDark;       // the most light over copy in the dark
  ${r}

  const float TAU = 6.283185307179586;
  const vec2 KEY = vec2(-0.57, -0.82);     // toward the key light on screen (y down)
  const float SIG = 26.0;                  // the shock's bulge, CSS px
  const float ECHO = 7.0;                  // its echo lines behind it, CSS px
  // the seal's bands: lobes round and curves per band (integers, so the pattern closes on itself)
  const vec3 SK = vec3(18.0, 10.0, 32.0);
  const vec3 SN = vec3(10.0, 18.0, 8.0);
  const vec3 SR = vec3(${g[0].toFixed(3)}, ${g[1].toFixed(3)}, ${g[2].toFixed(3)});
  // iris printing: cobalt, violet, gold (paper inks, display sRGB) and the same as light
  const vec3 P0 = vec3(${I.cobalt.map(e=>e.toFixed(4)).join(`, `)});
  const vec3 P1 = vec3(${I.violet.map(e=>e.toFixed(4)).join(`, `)});
  const vec3 P2 = vec3(${I.gold.map(e=>e.toFixed(4)).join(`, `)});
  const vec3 L0 = vec3(${L.cobalt.map(e=>e.toFixed(4)).join(`, `)});
  const vec3 L1 = vec3(${L.violet.map(e=>e.toFixed(4)).join(`, `)});
  const vec3 L2 = vec3(${L.gold.map(e=>e.toFixed(4)).join(`, `)});

  vec3 iris(vec3 a, vec3 b, vec3 c, float t) {
    return mix(mix(a, b, smoothstep(0.0, 0.5, t)), c, smoothstep(0.5, 1.0, t));
  }

  // a line of width w (CSS px) at signed distance dist (CSS px): its coverage of this pixel
  float lineAt(float dist, float w) {
    float d = abs(dist) * uDpr, wd = w * uDpr;
    return min(wd, 1.0) * clamp(0.5 * max(wd, 1.0) + 0.5 - d, 0.0, 1.0);
  }

  // lines at the integers of s, fs = |grad s| per CSS px: crisp where they are apart, their
  // average ink where they crowd under two pixels (so we never make moire of our own)
  float lines(float s, float fs, float w) {
    float sp = 1.0 / max(fs, 1e-4);
    float d = abs(fract(s + 0.5) - 0.5) * sp;
    float c = lineAt(d, w);
    float avg = min(w / sp, 1.0);
    return mix(avg, c, smoothstep(1.4, 2.8, sp * uDpr));
  }

  // one object's rings; acc = (ink, iris weight)
  void rings(int i, vec2 p, float swell, inout vec2 acc, inout float A) {
    vec4 R = uRing[i], Ra = uRingA[i], Rb = uRingB[i], Rc = uRingC[i];
    vec2 d = p - R.xy;
    float sr = max(R.z, 1.0);
    // the wake: behind a moving object its rings stretch out along the way it came
    float a = dot(d, Rb.xy);
    float x = max(-a, 0.0);
    float L = sr * 1.1;
    float h = x * x / (x * x + L * L);
    vec2 dw = d + Rb.xy * (a / (1.0 + Rb.z * h) - a);
    float re = length(dw);
    // pulses run outward: the rings crowd together at each crest, like a wave on water
    float wave = sin(TAU * (re / ${d.toFixed(1)} - Rb.w));
    float s = (re - sr) / Ra.x - Ra.z - ${f.toFixed(3)} * wave;
    float fs = length(vec2(dFdx(s), dFdy(s))) * uDpr;
    float rho = re / sr;
    float env = smoothstep(Rc.x, Rc.x + 0.3, rho) * (1.0 - smoothstep(Rc.y, Rc.z, rho));
    // pulses of ink running outward (faster while it flips)
    float pulse = 0.74 + 0.26 * cos(TAU * (re / ${d.toFixed(1)} - Rb.w));
    // engraved relief: the lines thicken on the side away from the key light
    vec2 n = d / max(length(d), 1e-3);
    float shade = 0.5 - 0.5 * dot(n, KEY);
    float w = Ra.y * (0.72 + 0.62 * shade) * (1.0 + 0.35 * Ra.w) * swell;
    float c = lines(s, fs, w) * env * pulse * R.w * (1.0 + 0.6 * Ra.w);
    c = clamp(c, 0.0, 1.0);
    float t = Rc.w + uRingSpan[i] * dot(n, uIris);
    acc += vec2(c, c * t);
    A += c * (1.0 - A);
  }

  // one braided band of the seal: N curves r = Rc + A sin(k (theta - rot) + 2 pi i / N), the two
  // branches through every point crossing into a rope
  float band(float r, float th, float Rc, float A, float k, float N, float rot, float w, float gl) {
    float u = (r - Rc) / A;
    float beyond = max(abs(u) - 1.0, 0.0) * A;
    float fade = clamp(1.0 - beyond / (w + 0.9), 0.0, 1.0);
    if (fade <= 0.0) return 0.0;
    float uc = clamp(u, -1.0, 1.0);
    float as = asin(uc);
    float ph = k * (th - rot);
    float s1 = (as - ph) * (N / TAU);
    float s2 = (3.141592653589793 - as - ph) * (N / TAU);
    float cu = sqrt(max(1.0 - uc * uc, 0.04));
    float gr = N / (TAU * A * cu);
    float gt = N * k / (TAU * max(r, 1.0));
    float fs = sqrt(gr * gr + gt * gt);
    // the glint: a stretch of the band runs darker (brighter in the dark) round the circle
    float gx = 0.5 + 0.5 * cos(th - gl);
    gx *= gx; gx *= gx;
    float wg = w * (1.0 + 0.5 * gx);
    float c = lines(s1, fs, wg);
    c += lines(s2, fs, wg) * (1.0 - c);
    return c * fade * (0.6 + 0.65 * gx);
  }

  float inBand(vec2 px) {
    float b = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uBandN) break;
      vec4 r = floor(uBand[i] * uDpr + 0.5);
      if (px.x >= r.x && px.x < r.z && px.y >= r.y && px.y < r.w) b = 1.0;
    }
    return b;
  }

  // 1 over a chapter's copy, easing to 0 within each rect's soft edge (round at the corners)
  float copyMask(vec2 c) {
    float m = 0.0;
    for (int i = 0; i < NC; i++) {
      vec4 r = uCopy[i];
      vec2 q = abs(c - (r.xy + r.zw) * 0.5) - (r.zw - r.xy) * 0.5;
      m = max(m, 1.0 - clamp(length(max(q, 0.0)) / uCopyS[i], 0.0, 1.0));
    }
    return m * m * (3.0 - 2.0 * m);
  }

  void main() {
    vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
    vec2 css = px / uDpr;

    // ---- shockwaves: the lines bulge at each front; each front draws its own engraved line ----
    vec2 p = css;
    float surge = 0.0, sInk = 0.0;
    vec3 sCol = vec3(0.0), sLit = vec3(0.0);
    for (int i = 0; i < NS; i++) {
      vec4 S = uShock[i];
      if (S.w <= 0.001) continue;
      vec2 d = css - S.xy;
      float r = length(d);
      float dl = r - S.z;
      float g = exp(-dl * dl * ${(1/676).toFixed(6)});
      p -= (d / max(r, 1e-3)) * (S.w * ${E.toFixed(1)} * g);
      surge += S.w * g;
      vec4 I = uShockInk[i];
      // the front and a train of finer echoes behind it that spread as it travels
      float e = ECHO * (1.0 + S.z * 0.004);
      float w0 = I.w * (0.55 + 0.45 * min(S.w * 1.6, 1.0));
      float c = lineAt(dl, w0) + 0.6 * lineAt(dl + e, w0 * 0.62) + 0.38 * lineAt(dl + 2.3 * e, w0 * 0.5) + 0.2 * lineAt(dl + 3.9 * e, w0 * 0.42);
      float b = max(-dl, 0.0);
      c += ${O.toFixed(3)} * exp(-b * b * 0.0009) * smoothstep(0.0, 6.0, b);
      c = clamp(c * S.w, 0.0, 1.0);
      sCol = sCol * (1.0 - c) + I.rgb * c;
      sInk += c * (1.0 - sInk);
      vec4 Lt = uShockLit[i];
      sLit += Lt.rgb * (c * 1.6 + Lt.w * S.w * exp(-dl * dl * 0.004));
    }

    // ---- the loupe under the mouse: the field magnified, its lines swollen ----
    float swell = 1.0;
    if (uLoupe.w > 0.001) {
      vec2 d = p - uLoupe.xy;
      float x = clamp(length(d) / uLoupe.z, 0.0, 1.0);
      float k = (1.0 - x * x);
      k *= k;
      p = uLoupe.xy + d * (1.0 - uLoupe.w * ${se.toFixed(3)} * k);
      swell = 1.0 + uLoupe.w * 1.2 * k;
    }

    // ---- ripples ----
    vec2 acc = vec2(0.0);
    float A = 0.0;
    #ifndef LOW
    rings(0, p, swell, acc, A); // the card's soft rings: high tier only
    #endif
    rings(1, p, swell, acc, A);
    rings(2, p, swell, acc, A);

    // ---- the seal behind the card ----
    float As = 0.0;
    if (uSeal.w > 0.001) {
      vec2 d = p - uSeal.xy;
      float r = length(d);
      float rho = r / max(uSeal.z, 1.0);
      if (rho > SR.x - 0.25 && rho < SR.z + 0.25) {
        float th = atan(d.y, d.x);
        float w = uSealA.w * swell;
        float c = band(r, th, uSeal.z * SR.x, uSealA.x, SK.x, SN.x, uSealR.x, w, uSealG.x);
        c += band(r, th, uSeal.z * SR.y, uSealA.y, SK.y, SN.y, uSealR.y, w, uSealG.y) * (1.0 - c);
        #ifndef LOW
        c += band(r, th, uSeal.z * SR.z, uSealA.z, SK.z, SN.z, uSealR.z, w, uSealG.z) * (1.0 - c);
        #endif
        c *= uSeal.w;
        vec2 n = d / max(r, 1e-3);
        float t = 0.5 + 0.5 * dot(n, uIris);
        acc += vec2(c, c * t);
        As = c;
      }
    }

    // a passing front lights up the lines it crosses
    float boost = 1.0 + 1.7 * surge;
    float Ad = clamp((A + As * ${M.toFixed(3)} * (1.0 - A)) * boost, 0.0, 1.0);
    A = clamp((A + As * ${j.toFixed(3)} * (1.0 - A)) * boost, 0.0, 1.0);
    float T = acc.y / max(acc.x, 1e-4);
    float mask = copyMask(css);
    float behind = 1.0 - texture(tScene, vUv).a;
    if (inBand(px) < 0.5) {
      // paper: ink, the shock's line laid over the field's
      float a = min(A * uK.z * mix(1.0, 0.3, mask), mix(1.0, uK.y, mask));
      float sa = sInk * mix(1.0, ${P[0].toFixed(3)}, mask);
      vec3 sc = sCol / max(sInk, 1e-4);
      float at = sa + a * (1.0 - sa);
      vec3 col = (sc * sa + iris(P0, P1, P2, T) * a * (1.0 - sa)) / max(at, 1e-4);
      vec3 lin = inverseToneMap(toLinear(col), uTone);
      if (at * behind < 0.002) discard; // nothing here: skip the blend
      gl_FragColor = vec4(lin * at, at) * behind;
    } else {
      // the dark: the same lines as light
      vec3 L = iris(L0, L1, L2, T) * min(Ad * uK.w * mix(1.0, 0.3, mask), mix(1.0, uKDark, mask)) + sLit * mix(1.0, ${P[1].toFixed(3)}, mask);
      if (max(max(L.r, L.g), L.b) * behind < 0.0005) discard;
      gl_FragColor = vec4(L, Ad * 0.06) * behind;
    }
  }
`;function J(e){let n=[];for(let r=0;r<e;r++)n.push(new t);return n}var Y=class{constructor(n){this.fx=n,this.object3d=null,this.W=1,this.H=1,this.tier=n.stage.tier,this.rot=[0,1.3,2.6],this.glint=[.4,2.5,4.4],this.irisAng=-.9,this.st={};for(let e of U)this.st[e]={lvl:0,gate:1,phase:Math.random(),pulse:Math.random(),surge:0,vx:0,vy:0,dx:1,dy:0,str:0};this.seal={lvl:0},this.cardSpin=0,this.shocks=[];for(let e=0;e<C;e++)this.shocks.push({on:!1,x:0,y:0,age:0,amp:0,speed:1e3,life:w,tone:`cobalt`,width:D,halo:.25});this.loupe={k:0,x:0,y:0},this.copy=null,this.active=!1,this.box={x:0,y:0,w:0,h:0};let r=n.stage.comp.uniforms;this.uniforms={tScene:{value:null},uRes:r.uRes,uDpr:r.uDpr,uBand:r.uBand,uBandN:r.uBandN,uTone:r.uTone,uRing:{value:J(3)},uRingA:{value:J(3)},uRingB:{value:J(3)},uRingC:{value:J(3)},uRingSpan:{value:[.2,.2,.2]},uSeal:{value:new t},uSealA:{value:new t},uSealR:{value:new t},uSealG:{value:new t},uIris:{value:new e(1,0)},uShock:{value:J(C)},uShockInk:{value:J(C)},uShockLit:{value:J(C)},uLoupe:{value:new t},uCopy:{value:J(H)},uCopyS:{value:Array(H).fill(60)},uK:{value:new t(60,le,ce,A)},uKDark:{value:N}},this.mats={},this.mat=this.material(this.tier);let i=typeof window<`u`?parseInt(new URLSearchParams(window.location.search).get(`fieldprof`)||`1`,10):1;this.reps=Number.isFinite(i)?W(i,1,64):1}material(e){if(this.mats[e])return this.mats[e];let t=e===`low`,r=n(q,this.uniforms,{defines:t?{NS:4,NC:H,LOW:1}:{NS:C,NC:H},transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201});return this.mats[e]=r,r}warm(e){let t=this.fx.stage.fs,n=t.mesh.material;t.mesh.material=this.mat;try{e.compile(t.scene,t.camera)}finally{t.mesh.material=n}}resize(e,t){this.W=e,this.H=t}shock(e,t,n,r,{width:i=D,halo:a=.25,speed:o=null}={}){if(!Number.isFinite(e)||!Number.isFinite(t)||n<=0)return;let s=this.tier===`low`?4:C,c=null,l=1/0;for(let e=0;e<s;e++){let t=this.shocks[e];if(!t.on){c=t;break}let n=t.amp*(1-t.age/t.life);n<l&&(l=n,c=t)}if(!c)return;let u=this.mobileScale??1;c.on=!0,c.x=e,c.y=t,c.age=0,c.amp=W(n,0,1.2),c.speed=(o??T[0]+(T[1]-T[0])*W(n,0,1))*u,c.life=w*(.8+.25*W(n,0,1)),c.tone=r,c.width=i,c.halo=a}at(e,t){let n=e.objs[t];return n?[n.sx,n.sy]:[e.W*.5,e.H*.5]}onEvent(e,t){if(e.type===`intro`){for(let e of U)this.st[e].gate=0;return}if(e.type===`intro-land`&&this.st[e.obj]&&(this.st[e.obj].gate=1),t.rm)return;let n=W(G((t.g||{}).fx,1),0,1);if(n<=.01)return;let r=e=>R[e]||`cobalt`;switch(e.type){case`land`:{let i=e.kind===`toss`?1:e.kind===`show`?.62:.3,[a,o]=this.at(t,e.obj);this.shock(a,o,i*n,r(e.obj));break}case`catch`:{let[e,r]=this.at(t,`usd`);this.shock(e,r,.7*n,`gold`);break}case`swap-cross`:{let e=t.objs.usd,r=t.objs.eur;this.shock((e.sx+r.sx)*.5,(e.sy+r.sy)*.5,.85*n,`violet`,{halo:.35});break}case`plan`:{let[r,i]=this.at(t,`card`);this.shock(r,i,.9*n,z[e.finish]||`graphite`,{width:D*1.15});break}case`freeze`:{let[r,i]=this.at(t,`card`);this.shock(r,i,(e.on?.85:.5)*n,`ice`,{width:D*(e.on?1.15:.8),halo:.4});break}case`intro-land`:{let[i,a]=this.at(t,e.obj);this.shock(i,a,.5*n,r(e.obj));break}case`spin-done`:{let[e,r]=this.at(t,`card`);this.shock(e,r,.58*n,`violet`);break}case`settle`:if(e.phase===`rest`){let[e,r]=this.at(t,`usd`);this.shock(e,r,.72*n,`gold`)}break;case`release`:{let[r,i]=this.at(t,`card`);this.shock(r,i,(.3+.5*W(Math.abs(G(e.vel,0))/900,0,1))*n,`violet`);break}case`chapter`:{let e=t.cluster;e&&e.sr>0&&this.shock(e.sx,e.sy,.3*n,`cobalt`,{width:D*.6,halo:.15});break}case`hover`:{let[i,a]=this.at(t,e.obj);this.shock(i,a,.2*n,r(e.obj),{width:D*.5,halo:.12,speed:700});break}case`ping`:this.shock(G(e.x,t.W/2),G(e.y,t.H/2),W(G(e.amp,.6),0,1.2),e.tone||`cobalt`)}}update(e){let t=e.dt,n=e.rm,r=e.g||{},d=e.W,f=e.H;this.W=d,this.H=f,this.mobileScale=e.mobile?.72:1,e.tier!==this.tier&&(this.tier=e.tier,this.mat=this.material(e.tier));let w=e=>n?1:1-Math.exp(-t/e),T=this.uniforms,D=W(G(r.fx,1),0,1),O=W(G(r.seal,0),0,1)*D,se=W(G(r.ripple,.7),0,1)*D,j=e.mobile?a:i;this.irisAng+=t*.07,this.irisAng>K&&(this.irisAng-=K);let M=1/0,N=1/0,P=-1/0,F=-1/0,R=(e,t,n)=>{M=Math.min(M,e-n),N=Math.min(N,t-n),P=Math.max(P,e+n),F=Math.max(F,t+n)},z=e.objs.card,q=z&&z.root&&z.root.visible&&z.sr>.5?O*this.st.card.gate:0;this.seal.lvl+=(q-this.seal.lvl)*w(.32),this.seal.lvl<.001&&q===0&&(this.seal.lvl=0);let J=this.seal.lvl;U.forEach((r,i)=>{let a=e.objs[r],_=this.st[r],v=!!(a&&a.root&&a.root.visible)&&a.sr>.5,y=ee*p[r],ie=v&&a.sx+a.sr*y>0&&a.sx-a.sr*y<d&&a.sy+a.sr*y>0&&a.sy-a.sr*y<f;_.gate===0?(_.shut=(_.shut||0)+t,_.shut>3&&(_.gate=.001)):_.shut=0,!n&&_.gate<1&&_.gate>0&&(_.gate=Math.min(1,_.gate+t/.6));let b=ie?se*ne[r]*_.gate:0;_.lvl+=(b-_.lvl)*w(.28),_.lvl<.001&&b===0&&(_.lvl=0);let x=W((G(a&&a.spin,0)-h[0])/(h[1]-h[0]),0,1);_.surge+=(x-_.surge)*w(x>_.surge?.05:.55);let C=j*re[r];_.phase=de(_.phase+t/s*(1+c*_.surge)),_.pulse=de(_.pulse+t*te*(1+2.5*_.surge));let E=w(.08);_.vx+=(G(a&&a.svx,0)-_.vx)*E,_.vy+=(G(a&&a.svy,0)-_.vy)*E;let D=n?0:Math.hypot(_.vx,_.vy);D>1&&(_.dx=_.vx/D,_.dy=_.vy/D);let O=W((D-S[0])/(S[1]-S[0]),0,1)*ae;if(_.str+=(O-_.str)*w(O>_.str?.06:.3),T.uRing.value[i].set(a?a.sx:0,a?a.sy:0,a?Math.max(a.sr,1):1,_.lvl),T.uRingA.value[i].set(C,o*(r===`card`?.85:1),_.phase,_.surge),T.uRingB.value[i].set(_.dx,_.dy,_.str,_.pulse),r===`card`){let e=g[2]+.1;T.uRingC.value[i].set(l+(e-l)*J,u*p[r]+(e+.35-u*p[r])*J,y+(e+1-y)*J,m[r][0])}else T.uRingC.value[i].set(l,u*p[r],y,m[r][0]);T.uRingSpan.value[i]=m[r][1],_.lvl>.002&&R(a.sx,a.sy,a.sr*T.uRingC.value[i].z*(1+_.str)+4)}),this.cardSpin+=(Math.min(G(z&&z.spin,0),14)-this.cardSpin)*w(.12);for(let e=0;e<3;e++){let n=Math.sign(v[e]);this.rot[e]+=t*(v[e]+n*y*this.cardSpin),this.rot[e]-=Math.floor(this.rot[e]/K)*K,this.glint[e]+=t*n*x*(1+.35*this.cardSpin)*(1+.3*e),this.glint[e]-=Math.floor(this.glint[e]/K)*K}let Y=e.mobile?b:[1,ie,1];T.uSeal.value.set(z?z.sx:0,z?z.sy:0,z?Math.max(z.sr,1):1,this.seal.lvl*Y[2]),T.uSealA.value.set(_[0]*Y[0],_[1]*Y[0],_[2]*Y[0],Y[1]),T.uSealR.value.set(this.rot[0],this.rot[1],this.rot[2],this.irisAng),T.uSealG.value.set(this.glint[0],this.glint[1],this.glint[2],0),T.uIris.value.set(Math.cos(this.irisAng),Math.sin(this.irisAng)),this.seal.lvl>.002&&R(z.sx,z.sy,z.sr*(g[2]+.1)+_[2]+4);let fe=this.tier===`low`?4:C;for(let e=0;e<C;e++){let r=this.shocks[e],i=T.uShock.value[e];if(!r.on||e>=fe){i.w=0,r.on=r.on&&e<fe;continue}r.age+=t;let a=r.age/r.life;if(a>=1||n){r.on=!1,i.w=0;continue}let o=r.speed*r.age*(1-.28*a),s=r.amp*Math.min(1,r.age/.04)*(1-a)**1.5;i.set(r.x,r.y,o,s);let c=I[r.tone]||I.cobalt,l=L[r.tone]||L.cobalt;T.uShockInk.value[e].set(c[0]*k,c[1]*k,c[2]*k,r.width),T.uShockLit.value[e].set(l[0],l[1],l[2],r.halo),R(r.x,r.y,o+E+21+30)}let X=e.pointer,Z=X&&X.active&&X.type===`mouse`&&!e.mobile?1:0,Q=this.loupe;Q.k+=(Z-Q.k)*w(Z>Q.k?.12:.25),Q.k<.001&&Z===0&&(Q.k=0),X&&(Q.x=X.cx,Q.y=X.cy),T.uLoupe.value.set(Q.x,Q.y,oe,Q.k);let pe=String(e.chapter||`hero`).split(`-`)[0],me=e.mobile?V[pe]||V.default:B[pe]||B.hero,he=ue*Math.max(d,f),ge=Array.from({length:H},(e,t)=>{let n=me[t];return n?[n[0]*d,n[1]*f,n[2]*d,n[3]*f,n[4]??he]:[-9999,-9999,-9998,-9998,1]});(!this.copy||this.copyKey!==(e.mobile?`m`:`d`))&&(this.copy=ge.map(e=>e.slice()),this.copyKey=e.mobile?`m`:`d`);let _e=w(.35);for(let e=0;e<H;e++){let t=this.copy[e],n=ge[e];if(n[0]<-9e3||t[0]<-9e3)for(let e=0;e<5;e++)t[e]=n[e];else for(let e=0;e<5;e++)t[e]+=(n[e]-t[e])*_e;T.uCopy.value[e].set(t[0],t[1],t[2],t[3]),T.uCopyS.value[e]=Math.max(t[4],1)}T.uK.value.set(ue*Math.max(d,f),le,ce,A);let $=e.dpr||1;if(M=Math.max(M,0),N=Math.max(N,0),P=Math.min(P,d),F=Math.min(F,f),this.active=P>M&&F>N,this.active){let e=Math.floor(M*$),t=Math.ceil(P*$),n=Math.floor((f-F)*$),r=Math.ceil((f-N)*$);this.box.x=e,this.box.y=n,this.box.w=t-e,this.box.h=r-n}}afterComposite(e,t){if(!this.active)return;let n=t.target;this.uniforms.tScene.value=t.scene;let r=this.box;n.scissor.set(r.x,r.y,Math.min(r.w,t.pxW-r.x),Math.min(r.h,t.pxH-r.y)),n.scissorTest=!0;try{for(let t=0;t<this.reps;t++)this.fx.stage.fs.render(e,this.mat,n,!1)}finally{n.scissorTest=!1}}dispose(){for(let e in this.mats)this.mats[e].dispose();this.mats={}}};export{Y as default};