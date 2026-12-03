import{n as e,r as t}from"./index-BnZ0b2JS.js";import{A as n,U as r,Xt as i,b as a,fn as o,i as s,k as c,rt as l,x as u}from"./three.core-zelGVD5N.js";var d=900,f=350,p=[.62,.06,.17,.15],m=[6,15],h=.72,g=[[.66,.26],[.6,.3],[.84,.12],[.28,.52]],_=[{r:1,dr:.05,h:.03,w:.36},{r:1.5,dr:.17,h:.16,w:.2},{r:1.18,dr:.06,h:.04,w:.95}],v=[{tilt:54,roll:22},{tilt:50,roll:-28}],y={ring:[2.5,.72],swarm:[3.3,.78]},b=[.5,2.6],x=.035,S={reach:2.4,pull:5,push:.55,swirl:.45,from:.18,full:.9},ee=1,C=.96,w=.24,T=40,E={hero:{ring:[`card`],k:.8,tilt:62,roll:-10,dz:.55,d:[[0,.2,.505,.5],[0,.5,.425,1]],m:[[0,.5,1,1]]},spend:{ring:[`card`],k:1.18,tilt:66,roll:-16,d:[[0,0,.445,1]],m:[[0,.6,1,1]]},swap:{ring:[`usd`,`eur`],k:.94,tilt:68,roll:-8,d:[[0,0,.41,1]],m:[[0,.6,1,1]]},earn:{ring:[`usd`,`eur`],k:1.05,tilt:62,roll:-10,d:[[0,0,.47,1]],m:[[0,.6,1,1]]},send:{ring:[`usd`],k:1.55,tilt:66,roll:-12,d:[[.31,.04,.69,.37],[.14,.79,.86,1]],m:[[0,.62,1,1]]},vault:{ring:[`card`],k:1.14,tilt:68,roll:12,d:[[0,0,.445,1]],m:[[0,.62,1,1]]},plans:{ring:[`card`],k:1.08,tilt:66,roll:-10,d:[[0,0,.575,1]],m:[[0,.6,1,1]]},app:{ring:[`card`],k:1.3,tilt:64,roll:-14,d:[[0,0,.38,.32],[.68,.19,1,.3],[0,.32,1,1]],m:[[0,.3,1,1]]},faq:{ring:[`card`,`usd`,`eur`],k:1,tilt:64,roll:-14,d:[[0,0,1,1]],m:[[0,0,1,1]]},cta:{ring:[`usd`],k:1.9,tilt:64,roll:0,d:[[.28,0,.72,.28],[0,.58,.31,1],[.69,.58,1,1]],m:[[0,0,1,.2],[0,.5,1,1]]}},D=e=>E[String(e||`hero`).replace(/-(a|b|mid|out)$/,``)]||E.hero,O={"intro-land":{s:1.1,r:2.6,b:2,f:.5},flip:{toss:{s:1.9,r:2.6,b:4,f:.5},show:{s:1,r:2.4,b:2.5,f:.3},reset:{s:.5,r:2.2,b:1.5,f:.15}},land:{toss:{s:3,r:3.2,b:6,f:1.4},show:{s:1.6,r:2.8,b:3.5,f:.8},reset:{s:.7,r:2.2,b:1.5,f:.3}},swap:{s:.9,r:2.4,b:2,f:.3},"swap-cross":{s:2.2,r:1.6,b:4,f:.9},throw:{s:1,r:2.4,b:2.5,f:.4},catch:{s:1.8,r:2.8,b:4,f:1},plan:{s:2,r:1.9,b:4,f:1,plane:!0},"spin-done":{s:.9,r:1.8,b:2,f:.5,plane:!0},freeze:{s:1.4,r:1.9,b:3,f:1.1},settle:{s:2.4,r:3.4,b:4,f:1,plane:!0},hover:{s:.45,r:2,b:2.5,f:.6},ping:{s:1.6,r:1.2,b:3,f:.8}},k=`
  attribute vec4 aA; // world position, tumble phase
  attribute vec4 aB; // fade, dark, flash, scale
  attribute vec4 aC; // base orientation (quaternion)
  attribute vec4 aD; // size (world units), kind + seed, crinkle, elongation
  varying vec3 vN;
  varying vec3 vW;
  varying vec4 vB;
  varying float vKind;
  varying float vRim;

  float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
  vec3 qrot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
  vec3 arot(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }

  void main() {
    float kind = floor(aD.y);
    float seed = fract(aD.y);
    float vid = position.z;
    // an irregular shard: every rim vertex at its own radius, stretched a little one way
    vec2 q = position.xy * mix(0.4, 1.0, hash11(seed * 91.7 + vid * 13.13));
    q.y *= aD.w;
    float ang = seed * 37.7;
    float ca = cos(ang), sa = sin(ang);
    q = vec2(ca * q.x - sa * q.y, sa * q.x + ca * q.y);
    vec3 lp = vec3(q * (0.5 * aD.x * aB.w), 0.0);
    // crinkled normals: foil is never flat, so a glint runs across a flake instead of switching it on
    vec2 tl = vec2(hash11(seed * 17.3 + vid * 5.71), hash11(seed * 29.1 + vid * 3.37)) - 0.5;
    vec3 ln = normalize(vec3(tl * 2.0 * aD.z, 1.0));
    // the tumble (about an axis in the flake's own plane, like a falling leaf), then its own orientation
    float ta = seed * 53.1;
    vec3 tax = vec3(cos(ta), sin(ta), 0.0);
    lp = qrot(aC, arot(lp, tax, aA.w));
    ln = qrot(aC, arot(ln, tax, aA.w));
    vec4 wp = modelMatrix * vec4(aA.xyz + lp, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * ln);
    vB = aB;
    vKind = kind;
    vRim = vid > 0.5 ? 1.0 : 0.0;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,A=`
  precision highp float;
  uniform vec3 uKeyDir;
  uniform float uKeyI;
  uniform float uGlint;
  varying vec3 vN;
  varying vec3 vW;
  varying vec4 vB;
  varying float vKind;
  varying float vRim;

  // the studio's lights as soft rounded rectangles (objects/studio.js), seen from the flake
  float panel(vec3 d, vec3 c, vec3 up, vec2 hs, float soft) {
    float k = dot(d, c);
    if (k <= 0.0) return 0.0;
    vec3 t1 = normalize(cross(up, c));
    vec3 t2 = cross(c, t1);
    vec2 p = vec2(dot(d, t1), dot(d, t2)) / k;
    vec2 q = abs(p) - hs + soft;
    float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - soft;
    return 1.0 - smoothstep(-soft * 0.6, soft * 0.6, sd);
  }
  vec3 studioEnv(vec3 d) {
    const vec3 Y = vec3(0.0, 1.0, 0.0);
    vec3 wall = mix(vec3(0.42, 0.412, 0.4), vec3(0.64, 0.632, 0.62), smoothstep(0.0, 0.85, d.y));
    vec3 floorC = mix(vec3(0.17, 0.164, 0.155), vec3(0.05), smoothstep(-0.08, -0.95, d.y));
    vec3 c = mix(floorC, wall, smoothstep(-0.07, 0.04, d.y));
    c *= 1.0 - 0.45 * panel(d, vec3(0.0, 0.0797, 0.9968), Y, vec2(0.95, 0.5), 0.35);
    c += 2.8 * panel(d, vec3(0.0, 0.9524, 0.3048), vec3(0.0, 0.0, -1.0), vec2(0.62, 0.42), 0.08);
    c += 7.0 * panel(d, vec3(-0.7802, 0.18, 0.6001), Y, vec2(0.075, 0.9), 0.02);
    c += 3.6 * panel(d, vec3(0.8219, 0.1002, 0.5613), Y, vec2(0.05, 0.8), 0.016);
    c += 9.0 * panel(d, vec3(-0.8628, 0.2207, -0.4615), Y, vec2(0.06, 0.9), 0.02);
    c += 7.5 * panel(d, vec3(0.8828, 0.1605, -0.4414), Y, vec2(0.06, 0.9), 0.02);
    return c;
  }
  vec3 vaultEnv(vec3 d) {
    const vec3 Y = vec3(0.0, 1.0, 0.0);
    const vec3 cob = vec3(0.07, 0.11, 1.0);
    const vec3 gold = vec3(1.0, 0.64, 0.28);
    vec3 c = vec3(0.004, 0.0045, 0.006);
    c += cob * 10.0 * panel(d, vec3(-0.9363, 0.1221, -0.3292), Y, vec2(0.05, 0.95), 0.02);
    c += gold * 8.0 * panel(d, vec3(0.9465, 0.0823, -0.3086), Y, vec2(0.05, 0.95), 0.02);
    c += cob * 2.4 * panel(d, vec3(-0.6386, 0.309, 0.7416), Y, vec2(0.04, 0.5), 0.02);
    c += gold * 2.0 * panel(d, vec3(0.6309, 0.2442, 0.7428), Y, vec2(0.04, 0.5), 0.02);
    c += cob * 0.3 * panel(d, vec3(-0.8, 0.17, 0.57), Y, vec2(0.6, 0.7), 0.4);
    c += gold * 0.28 * panel(d, vec3(0.81, 0.12, 0.58), Y, vec2(0.6, 0.7), 0.4);
    c += vec3(0.8, 0.85, 1.0) * 0.9 * panel(d, vec3(0.0, 0.9701, 0.2425), vec3(0.0, 0.0, -1.0), vec2(0.5, 0.35), 0.1);
    return c;
  }

  void main() {
    vec3 V = normalize(cameraPosition - vW);
    vec3 N = normalize(vN);
    float nv = dot(N, V);
    if (nv < 0.0) { N = -N; nv = -nv; }
    vec3 R = reflect(-V, N);
    vec3 F0 = vKind < 0.5 ? vec3(1.0, 0.63, 0.21) : (vKind < 1.5 ? vec3(0.66, 0.68, 0.73) : vec3(0.09, 0.19, 1.0));
    vec3 F = F0 + (1.0 - F0) * pow(1.0 - nv, 5.0);
    float dk = vB.y;
    // crinkled leaf scatters some of the room's light whichever way it faces: bright from above and
    // from the key on paper, the two coloured rims in the dark
    float kd = max(dot(N, uKeyDir), 0.0);
    float irrS = 0.1 + 0.16 * (N.y * 0.5 + 0.5) + 0.36 * kd;
    vec3 irrV = vec3(0.025, 0.027, 0.034) + vec3(0.07, 0.11, 1.0) * 0.2 * max(-N.x, 0.0) + vec3(1.0, 0.64, 0.28) * 0.18 * max(N.x, 0.0) + 0.1;
    vec3 col = F0 * mix(vec3(irrS), irrV, dk);
    // the mirror part: the studio's panels, so a turning flake flashes as it sweeps a softbox
    vec3 env = dk < 0.01 ? studioEnv(R) : (dk > 0.99 ? vaultEnv(R) : mix(studioEnv(R), vaultEnv(R), dk));
    col += F * env * mix(0.36, 0.5, dk);
    // printed foil on paper: its torn edge reads darker (definition against the light paper)
    col *= mix(1.0, 0.4, smoothstep(0.5, 0.95, vRim) * (1.0 - dk));
    // the key light: a sheen, a glint and a hard star at its heart
    vec3 H = normalize(uKeyDir + V);
    float nh = max(dot(N, H), 0.0);
    col += F * uKeyI * uGlint * (pow(nh, 30.0) * 0.4 + pow(nh, 90.0) * 6.0 + pow(nh, 1400.0) * 34.0);
    col *= 1.0 + vB.z * 2.6;
    float fade = vB.x;
    gl_FragColor = vec4(col * fade, mix(${C.toFixed(3)}, ${w.toFixed(3)}, dk) * fade);
  }
`,j=(e,t,n)=>e<t?t:e>n?n:e,M=(e,t,n)=>{let r=j((n-e)/(t-e),0,1);return r*r*(3-2*r)};function N(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function P(e,t,n,r,i){let a=e*Math.PI/180,o=t*Math.PI/180,s=Math.cos(o),c=Math.sin(o),l=Math.cos(a),u=Math.sin(a);n.set(s,c,0),r.set(-c*l,s*l,-u),i.crossVectors(n,r)}var F=class{constructor(e){this.fx=e;let t=e.stage.tier,h=this.N=t===`low`?f:d,y=N(2910);this.P=new Float32Array(h*3),this.V=new Float32Array(h*3),this.home=new Uint8Array(h),this.orbR=new Float32Array(h),this.orbT=new Float32Array(h),this.orbW=new Float32Array(h),this.orbH=new Float32Array(h),this.nz=new Float32Array(h*4),this.ph=new Float32Array(h),this.spinR=new Float32Array(h),this.boost=new Float32Array(h),this.flash=new Float32Array(h),this.fade=new Float32Array(h),this.sub=new Float32Array(h),this.rank=new Float32Array(h);let x=new Float32Array(24);for(let e=0;e<7;e++){let t=e/7*Math.PI*2+(y()-.5)*.5;x.set([Math.cos(t),Math.sin(t),e+1],(e+1)*3)}let S=[];for(let e=1;e<=7;e++)S.push(0,e,e===7?1:e+1);let C=this.geo=new n;C.setIndex(S),C.setAttribute(`position`,new s(x,3)),this.aA=new c(new Float32Array(h*4),4).setUsage(a),this.aB=new c(new Float32Array(h*4),4).setUsage(a);let w=new Float32Array(h*4),T=new Float32Array(h*4),D=new l,O=new u,M=()=>(y()+y()+y()+y()-2)*1.732;for(let e=0;e<h;e++){let t=y(),n=0,r=0;for(;n<3&&(r+=p[n],!(t<r));n++);this.home[e]=n<2?0:n-1;let i=_[Math.min(n,2)];this.orbR[e]=i.r+i.dr*j(M(),-2.6,2.6),this.orbT[e]=y()*Math.PI*2,this.orbW[e]=i.w*(.8+.4*y())/(this.orbR[e]/i.r)**1.4,this.orbH[e]=i.h*j(M(),-2.6,2.6);for(let t=0;t<3;t++)this.nz[e*4+t]=.18+.5*y();this.nz[e*4+3]=y()*100,this.ph[e]=y()*Math.PI*2,this.spinR[e]=(b[0]+(b[1]-b[0])*y()**1.5)*(y()<.5?-1:1),this.sub[e]=y(),this.rank[e]=(e+.5)/h;let a=g[n],o=y(),s=o<a[0]?0:o<a[0]+a[1]?1:2;O.set(y()*Math.PI*2,y()*Math.PI*2,y()*Math.PI*2),D.setFromEuler(O),w.set([D.x,D.y,D.z,D.w],e*4);let c=y()**1.6;T.set([m[0]+(m[1]-m[0])*c,s+Math.min(y(),.9999),.15+.3*y(),.45+.55*y()],e*4)}this.sizePx=new Float32Array(h);for(let e=0;e<h;e++)this.sizePx[e]=T[e*4];this.aC=new c(w,4),this.aD=new c(T,4).setUsage(a),C.setAttribute(`aA`,this.aA),C.setAttribute(`aB`,this.aB),C.setAttribute(`aC`,this.aC),C.setAttribute(`aD`,this.aD),C.instanceCount=0,this.mat=new i({vertexShader:k,fragmentShader:A,uniforms:{uKeyDir:{value:new o(-.42,.6,.68).normalize()},uKeyI:{value:1.5},uGlint:{value:ee}},transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}),this.mesh=new r(C,this.mat),this.mesh.name=`obv-fx-dust`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.object3d=this.mesh,this.homes=[0,1,2].map(()=>({c:new o,R:.5,e1:new o(1,0,0),e2:new o(0,0,-1),n:new o(0,1,0),present:0,frac:0,swirl:0,ok:!1})),P(v[0].tilt,v[0].roll,this.homes[1].e1,this.homes[1].e2,this.homes[1].n),P(v[1].tilt,v[1].roll,this.homes[2].e1,this.homes[2].e2,this.homes[2].n),this.ringTilt=64,this.ringRoll=-14,this.ringK=1,this.ringDz=0,this.guardFrom=E.hero.d,this.guardTo=E.hero.d,this.guardW=1,this.layout=null,this.mobile=null,this.ob=[`card`,`usd`,`eur`].map(e=>({id:e,on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0,R:.5,move:0,pq:new l,pp:new o,had:!1})),this.dq=new l,this.kicks=[],this.started=!1,this.gather=!1,this.hold=!1,this.activePrev=0,this.introT=99,this.W=1,this.H=1,this.v1=new o,this.v2=new o}resize(e,t){this.W=e,this.H=t}warm(e,t){let n=this.geo,r=this.mesh;n.instanceCount=1,r.visible=!0,e.compile(r,t,this.fx.stage.scene);let i=this.fx.stage.rtScene;if(i){let n=e.getRenderTarget();e.setRenderTarget(i),e.render(r,t),e.setRenderTarget(n)}n.instanceCount=0,r.visible=!1}onEvent(n,r){if(r.rm)return;let i=n.type,a=r.objs;if(i===`intro`){this.introT=0,this.gather=!0;return}if(i===`spin`||i===`release`){let e=i===`spin`?1.8:j(Math.abs(n.vel||0)/400,.4,2.5);this.homes[0].swirl=Math.max(this.homes[0].swirl,e);return}let o=O[i];if(!o)return;(i===`flip`||i===`land`)&&(o=o[n.kind]||o.show);let s=n.obj;if((i===`throw`||i===`catch`)&&(s=`usd`),(i===`plan`||i===`spin-done`||i===`freeze`)&&(s=`card`),i===`settle`){if(n.phase!==`rest`)return;s=`usd`}if(i===`swap`){this.kick(a.usd,o),this.kick(a.eur,o);return}if(i===`swap-cross`){let e=a.usd,t=a.eur;if(!e.visible&&!t.visible)return;let n=this.v1.addVectors(e.pos,t.pos).multiplyScalar(.5),r=Math.max(e.pos.distanceTo(t.pos)*.5+e.radius,e.radius*1.5);this.kicks.push({x:n.x,y:n.y,z:n.z,s:o.s,r:r*o.r,b:o.b,f:o.f,nx:0,ny:0,nz:0}),this.homes[0].swirl=Math.max(this.homes[0].swirl,1.2);return}if(i===`ping`){let r=n.x/Math.max(this.W,1)*2-1,i=1-n.y/Math.max(this.H,1)*2,a=e.dist*t;this.kicks.push({x:r*a*(this.W/Math.max(this.H,1)),y:i*a,z:0,s:o.s,r:o.r,b:o.b,f:o.f,nx:0,ny:0,nz:0});return}let c=a[s];c&&(this.kick(c,o),i===`plan`&&(this.homes[0].swirl=Math.max(this.homes[0].swirl,1.6)))}kick(e,t){if(!e||!e.visible)return;let n=0,r=0,i=0;if(t.plane){let t=this.v2.set(0,0,1).applyQuaternion(e.quat);n=t.x,r=t.y,i=t.z}this.kicks.push({x:e.pos.x,y:e.pos.y,z:e.pos.z,s:t.s,r:e.radius*t.r,b:t.b,f:t.f,nx:n,ny:r,nz:i})}update(n){if(this.hold)return;let r=this.N,i=Math.min(n.dt,1/20),a=n.rm,o=n.t,s=n.W,c=n.H,l=s/Math.max(c,1),u=n.g||{},d=j((u.dust??.6)*(u.fx??1),0,1),f=this.fx.stage,p=this.mat.uniforms;p.uKeyDir.value.copy(f.key.position).normalize(),p.uKeyI.value=f.key.intensity;let m=n.mobile;if(c!==this.sizeH||m!==this.sizeM){this.sizeH=c,this.sizeM=m;let n=2*e.dist*t/Math.max(c,1)*(m?h:1),i=this.aD.array;for(let e=0;e<r;e++)i[e*4]=this.sizePx[e]*n;this.aD.needsUpdate=!0}let g=D(n.chapter);if(g!==this.layout||m!==this.mobile){let e=this.guardOf(this.layout||g,this.mobile??m);this.guardFrom=this.guardW<.5?this.guardFrom:e,this.guardTo=this.guardOf(g,m),this.guardW=+!this.layout,this.layout=g,this.mobile=m}this.guardW=a?1:Math.min(1,this.guardW+i/.6);let _=a?1:1-Math.exp(-i/.45);this.ringTilt+=(g.tilt-this.ringTilt)*_,this.ringRoll+=(g.roll-this.ringRoll)*_,this.ringK+=(g.k-this.ringK)*_,this.ringDz+=((g.dz||0)-this.ringDz)*_;let v=!1;for(let e of this.ob){let t=n.objs[e.id];if(e.on=t.visible,e.R=t.radius,e.had&&t.pos.distanceTo(e.pp)>Math.max(.9,t.radius*1.4)&&i>0&&(v=!0),e.x=t.pos.x,e.y=t.pos.y,e.z=t.pos.z,e.vx=t.vel.x,e.vy=t.vel.y,e.vz=t.vel.z,e.had&&i>1e-4){let n=this.dq.copy(t.quat).multiply(e.pq.invert());n.w<0&&(n.x=-n.x,n.y=-n.y,n.z=-n.z,n.w=-n.w);let r=Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z),a=2*Math.atan2(r,n.w),o=r>1e-6?a/(r*i):0,s=1-Math.exp(-i/.06);e.wx+=(n.x*o-e.wx)*s,e.wy+=(n.y*o-e.wy)*s,e.wz+=(n.z*o-e.wz)*s}else e.wx=e.wy=e.wz=0;e.pq.copy(t.quat),e.pp.copy(t.pos),e.had=!0;let r=Math.hypot(e.vx,e.vy,e.vz)+.5*Math.hypot(e.wx,e.wy,e.wz)*e.R;e.move=e.on&&!a?M(S.from,S.full,r):0}let b=this.homes[0];{let r=0,o=0,s=0,c=0;for(let e of g.ring){let t=n.objs[e];t.visible&&(r+=t.pos.x*t.radius,o+=t.pos.y*t.radius,s+=t.pos.z*t.radius,c+=t.radius)}let l=1;if(c<=0){let e=n.cluster;r=e.pos.x,o=e.pos.y,s=e.pos.z,c=1,l=n.objs.card.visible||n.objs.usd.visible||n.objs.eur.visible?1:0}else r/=c,o/=c,s/=c;let u=0;for(let e of g.ring){let t=n.objs[e];t.visible&&(u=Math.max(u,Math.hypot(t.pos.x-r,t.pos.y-o,t.pos.z-s)+t.radius))}u<=0&&(u=Math.max(n.cluster.radius,.3)),this.setHome(b,r,o,s+this.ringDz,u*this.ringK,l,i,a,v),P(this.ringTilt,this.ringRoll,b.e1,b.e2,b.n),b.frac=M(.04,.2,b.R/Math.max((e.dist-b.c.z)*t,.1)*.5)}for(let e=1;e<=2;e++){let t=n.objs[e===1?`usd`:`eur`],r=this.homes[e];this.setHome(r,t.pos.x,t.pos.y,t.pos.z,t.radius,+!!t.visible,i,a,v),r.frac=M(.015,.085,t.sr/Math.max(c,1))}for(let e of this.homes)e.swirl*=a?0:Math.exp(-i/.9);this.introT<99&&(this.introT+=a?99:i);let ee=this.introT>=99?1:M(.25,1.6,this.introT),C=d<=.002?0:Math.min(r,Math.ceil((d+.07)*r)),w=!this.started||v||a||this.gather,E=this.gather&&!a,O=this.activePrev;this.started=!0,this.gather=!1;let k=this.guardFrom,A=this.guardTo,N=this.guardW,F=T/Math.max(s,1),I=T/Math.max(c,1),te=f.bands,ne=te.count,L=this.kicks,re=L.length,R=this.P,z=this.V,B=this.aA.array,V=this.aB.array,ie=Math.exp(-i/.7),ae=Math.exp(-i/.32),oe=a?1:1-Math.exp(-i/.14),se=this.ob[0],ce=this.ob[1],le=this.ob[2],ue=t*l;for(let n=0;n<C;n++){let r=n*3,l=n*4,u=this.home[n],f=this.homes[u],p=this.orbT[n];a||(p+=this.orbW[n]*(1+f.swirl)*i,p>6.283185307&&(p-=6.283185307),this.orbT[n]=p);let m=l,h=this.nz[m+3],g=this.orbR[n]*f.R*(1+.05*Math.sin(o*.31+h)),_=Math.cos(p),v=Math.sin(p),b=this.orbH[n]*f.R,C=x*f.R,T=f.c.x+(f.e1.x*_+f.e2.x*v)*g+f.n.x*b+C*Math.sin(o*this.nz[m]+h),D=f.c.y+(f.e1.y*_+f.e2.y*v)*g+f.n.y*b+C*Math.sin(o*this.nz[m+1]+h*1.7),P=f.c.z+(f.e1.z*_+f.e2.z*v)*g+f.n.z*b+C*Math.sin(o*this.nz[m+2]+h*2.3),H,U,W,G,K,q;if(w||n>=O?(E?(H=f.c.x+(T-f.c.x)*.12,U=f.c.y+(D-f.c.y)*.12,W=f.c.z+(P-f.c.z)*.12):(H=T,U=D,W=P),G=K=q=0,w||(this.fade[n]=0,this.boost[n]=0,this.flash[n]=0)):(H=R[r],U=R[r+1],W=R[r+2],G=z[r],K=z[r+1],q=z[r+2]),!a&&i>0){let e=u===0?y.ring:y.swarm,t=e[0]*e[0],r=2*e[1]*e[0];G+=(t*(T-H)-r*G)*i,K+=(t*(D-U)-r*K)*i,q+=(t*(P-W)-r*q)*i;for(let e=0;e<3;e++){let t=e===0?se:e===1?ce:le;if(t.move<=0)continue;let n=H-t.x,r=U-t.y,a=(W-t.z)*.7,o=t.R*S.reach,s=n*n+r*r+a*a;if(s>=o*o)continue;let c=Math.sqrt(s)+1e-5,l=1-c/o;l*=l*t.move;let u=t.vx+S.swirl*(t.wy*a-t.wz*r),d=t.vy+S.swirl*(t.wz*n-t.wx*a),f=t.vz+S.swirl*(t.wx*r-t.wy*n),p=Math.min(S.pull*l*i,.6);if(G+=(u-G)*p,K+=(d-K)*p,q+=(f-q)*p,c<t.R*1.25){let e=t.vx*t.vx+t.vy*t.vy+t.vz*t.vz;if(e>.04){let o=Math.sqrt(e),s=t.vx/o,l=t.vy/o,u=t.vz/o,d=n*s+r*l+a*u,f=n-s*d,p=r-l*d,m=a-u*d,h=Math.sqrt(f*f+p*p+m*m)+1e-4;f/=h,p/=h,m/=h;let g=S.push*e/t.R*(1-c/(t.R*1.25))*i;G+=f*g,K+=p*g,q+=m*g}}}for(let e=0;e<re;e++){let t=L[e],r=H-t.x,i=U-t.y,a=W-t.z;if(t.nx||t.ny||t.nz){let e=r*t.nx+i*t.ny+a*t.nz;r-=t.nx*e*.85,i-=t.ny*e*.85,a-=t.nz*e*.85}let o=r*r+i*i+a*a;if(o>=t.r*t.r)continue;let s=Math.sqrt(o)+1e-4,c=1-s/t.r,l=t.s*(.35+.65*c)*(.8+.4*Math.sin(n*12.9898));G+=r/s*l,K+=i/s*l+.15*l*c,q+=a/s*l,this.boost[n]=Math.min(this.boost[n]+t.b*c,6),this.flash[n]=Math.max(this.flash[n],t.f*c)}H+=G*i,U+=K*i,W+=q*i;let a=this.ph[n]+this.spinR[n]*(1+this.boost[n])*i;a>6.283185307?a-=6.283185307:a<0&&(a+=6.283185307),this.ph[n]=a,this.boost[n]*=ie,this.flash[n]*=ae}R[r]=H,R[r+1]=U,R[r+2]=W,z[r]=G,z[r+1]=K,z[r+2]=q;let J=e.dist-W,Y=J>.05?.5+.5*H/(J*ue):2,X=J>.05?.5-.5*U/(J*t):2,Z=k===A?this.inRects(A,Y,X,F,I):this.inRects(k,Y,X,F,I)*(1-N)+this.inRects(A,Y,X,F,I)*N;if(Z>0){let e=Math.abs(G)+Math.abs(K);Z*=1-.7*M(.7,2.2,e)}let Q=0;if(ne>0){let e=Y*s,t=X*c;for(let n=0;n<ne;n++){let r=te.view[n],i=j(Math.min(e-r.x0,r.x1-e,t-r.y0,r.y1-t)/6+.5,0,1);i>Q&&(Q=i)}}let de=j((d-this.rank[n])/.06,0,1)*(f.present*j((f.frac-this.sub[n])/.08,0,1))*ee*(1-Z),$=this.fade[n];$+=(de-$)*oe,this.fade[n]=$,B[l]=H,B[l+1]=U,B[l+2]=W,B[l+3]=this.ph[n],V[l]=$,V[l+1]=Q,V[l+2]=this.flash[n],V[l+3]=.55+.45*Math.min($*1.4,1)}L.length=0,this.activePrev=C,this.geo.instanceCount=C,C>0&&(this.aA.clearUpdateRanges(),this.aA.addUpdateRange(0,C*4),this.aA.needsUpdate=!0,this.aB.clearUpdateRanges(),this.aB.addUpdateRange(0,C*4),this.aB.needsUpdate=!0),this.mesh.visible=C>0}setHome(e,t,n,r,i,a,o,s,c){if(!e.ok||s||c){e.c.set(t,n,r),e.R=i,e.present=a,e.ok=!0;return}let l=1-Math.exp(-o/.22);e.c.x+=(t-e.c.x)*l,e.c.y+=(n-e.c.y)*l,e.c.z+=(r-e.c.z)*l,e.R+=(i-e.R)*l,e.present+=(a-e.present)*(1-Math.exp(-o/.3))}guardOf(e,t){return t?e.m:e.d}inRects(e,t,n,r,i){let a=0;for(let o=0;o<e.length;o++){let s=e[o],c=j(Math.min(s[0]<=0?9:(t-s[0])/r,s[2]>=1?9:(s[2]-t)/r,s[1]<=0?9:(n-s[1])/i,s[3]>=1?9:(s[3]-n)/i)*.5+.5,0,1);c>a&&(a=c)}return a}dispose(){this.geo.dispose(),this.mat.dispose()}};export{F as default};