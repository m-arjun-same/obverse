import{n as e,r as t}from"./index-BnZ0b2JS.js";import{A as n,U as r,Xt as i,b as a,dn as o,fn as s,i as c,k as l}from"./three.core-zelGVD5N.js";var u=512,d=256,f=.6,p=.045,m=[.8,1.45],h=.92,g=.12,_={gold:{i:0,ink:[.36,.16,.018],light:[5.2,2.7,.8]},hot:{i:1,ink:[.56,.32,.06],light:[7,5.4,3.2]},silver:{i:2,ink:[.18,.2,.25],light:[3.2,3.5,4.2]},cobalt:{i:3,ink:[.02,.05,.62],light:[.9,1.5,6]},ice:{i:4,ink:[.16,.42,.62],light:[2.6,4.4,5.4]},ivory:{i:5,ink:[.46,.38,.24],light:[4.6,4.2,3.4]},graphite:{i:6,ink:[.08,.09,.11],light:[2.4,2.6,3.1]},champagne:{i:7,ink:[.5,.3,.07],light:[5,3.5,1.7]}},v=Object.values(_).sort((e,t)=>e.i-t.i),y={ivory:[`ivory`,`hot`,`champagne`],graphite:[`graphite`,`silver`,`cobalt`],gold:[`champagne`,`gold`,`hot`]},b=`
  attribute vec4 aP; // head position (world), age / life
  attribute vec4 aV; // velocity (world/s), palette
  attribute vec4 aE; // half width (CSS px), brightness, kind + seed (kind 0 streak, 1 crystal), dark
  uniform vec2 uView; // viewport, CSS px
  uniform float uStretch;
  uniform float uTime;
  varying vec2 vQ; // along, across (CSS px); for a crystal, centred
  varying float vLen;
  varying float vW;
  varying float vKind;
  varying vec4 vInfo; // life, brightness, dark, seed
  varying float vPal;

  void main() {
    vec4 hc = projectionMatrix * viewMatrix * modelMatrix * vec4(aP.xyz, 1.0);
    float w = max(hc.w, 1e-4);
    vec2 hs = hc.xy / w * 0.5 * uView;
    float kind = floor(aE.z);
    float seed = fract(aE.z);
    float hw = aE.x;
    vec2 dir = vec2(1.0, 0.0);
    float L = 0.0;
    vec2 p;
    if (kind < 0.5) {
      vec4 tc = projectionMatrix * viewMatrix * modelMatrix * vec4(aP.xyz - aV.xyz * uStretch, 1.0);
      vec2 ts = tc.xy / max(tc.w, 1e-4) * 0.5 * uView;
      vec2 d = hs - ts;
      L = length(d);
      if (L > 1e-3) dir = d / L;
      vec2 nrm = vec2(-dir.y, dir.x);
      float pad = hw + 1.5;
      float along = mix(-pad, L + pad, position.x * 0.5 + 0.5);
      float across = position.y * pad;
      p = hs - dir * L + dir * along + nrm * across;
      vQ = vec2(along, across);
    } else {
      // a crystal: a square round the point, turning slowly
      float a = seed * 40.0 + uTime * (seed - 0.5) * 1.6;
      dir = vec2(cos(a), sin(a));
      vec2 nrm = vec2(-dir.y, dir.x);
      float R = hw * 5.0 + 1.5;
      p = hs + dir * position.x * R + nrm * position.y * R;
      vQ = position.xy * R;
      L = R;
    }
    vLen = L;
    vW = hw;
    vKind = kind;
    vInfo = vec4(aP.w, aE.y, aE.w, seed);
    vPal = aV.w;
    gl_Position = vec4(p / (0.5 * uView) * w, hc.z, w);
  }
`,x=`
  precision highp float;
  uniform vec3 uInk[8];
  uniform vec3 uLight[8];
  uniform float uTime;
  varying vec2 vQ;
  varying float vLen;
  varying float vW;
  varying float vKind;
  varying vec4 vInfo;
  varying float vPal;

  void main() {
    float life = vInfo.x;
    float dk = vInfo.z;
    int pi = int(vPal + 0.5);
    vec3 ink = uInk[0], light = uLight[0];
    for (int k = 1; k < 8; k++) if (k == pi) { ink = uInk[k]; light = uLight[k]; }
    // born fast, fading out over its life
    float env = smoothstep(0.0, 0.04, life) * (1.0 - life * life);
    float I, head;
    if (vKind < 0.5) {
      // a streak: a crisp line from the tail to the head, thicker and hotter at the head
      float t = clamp(vQ.x / max(vLen, 1e-3), 0.0, 1.0);
      float dx = max(max(-vQ.x, vQ.x - vLen), 0.0);
      float d = length(vec2(dx, vQ.y));
      float wl = vW * mix(0.45, 1.0, t);
      I = 1.0 - smoothstep(wl - 0.35, wl + 0.75, d);
      I *= mix(0.12, 1.0, t * t);
      float dh = length(vec2(vQ.x - vLen, vQ.y));
      head = 1.0 - smoothstep(vW * 0.4, vW * 1.8, dh);
    } else {
      // a crystal: a four-point star with a hard core, twinkling
      float R = vLen;
      vec2 q = abs(vQ);
      float s1 = (1.0 - smoothstep(0.25, 0.95, q.y)) * max(1.0 - q.x / R, 0.0);
      float s2 = (1.0 - smoothstep(0.25, 0.95, q.x)) * max(1.0 - q.y / R, 0.0);
      float core = 1.0 - smoothstep(vW * 0.5, vW * 1.4, length(vQ));
      float tw = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * (7.0 + vInfo.w * 9.0) + vInfo.w * 60.0), 3.0);
      I = max(max(s1, s2) * tw, core);
      head = core * tw;
    }
    I *= env * vInfo.y;
    head *= env * vInfo.y;
    // on paper: foil ink that covers the paper, with a hot point at the head; in the dark: light
    vec3 col = mix(ink * I + light * 0.2 * head, light * I, dk);
    float a = clamp(I * mix(${h.toFixed(3)}, ${g.toFixed(3)}, dk), 0.0, 1.0);
    if (a < 0.002 && max(col.r, max(col.g, col.b)) < 0.002) discard;
    gl_FragColor = vec4(col, a);
  }
`,S=(e,t,n)=>e<t?t:e>n?n:e,C=(e,t)=>e+(t-e)*Math.random(),w=e=>e[Math.random()*e.length|0],T=class{constructor(e){this.fx=e;let t=e.stage.tier===`low`,m=this.N=t?d:u;this.countK=t?f:1,this.n=0,this.over=0,this.P=new Float32Array(m*3),this.V=new Float32Array(m*3),this.age=new Float32Array(m),this.life=new Float32Array(m),this.drag=new Float32Array(m),this.grav=new Float32Array(m),this.pal=new Float32Array(m),this.hw=new Float32Array(m),this.br=new Float32Array(m),this.ks=new Float32Array(m);let h=this.geo=new n;h.setIndex([0,1,2,0,2,3]),h.setAttribute(`position`,new c(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),this.aP=new l(new Float32Array(m*4),4).setUsage(a),this.aV=new l(new Float32Array(m*4),4).setUsage(a),this.aE=new l(new Float32Array(m*4),4).setUsage(a),h.setAttribute(`aP`,this.aP),h.setAttribute(`aV`,this.aV),h.setAttribute(`aE`,this.aE),h.instanceCount=0,this.mat=new i({vertexShader:b,fragmentShader:x,uniforms:{uView:{value:new o(1,1)},uStretch:{value:p},uTime:{value:0},uInk:{value:v.map(e=>new s(...e.ink))},uLight:{value:v.map(e=>new s(...e.light))}},transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}),this.mesh=new r(h,this.mat),this.mesh.name=`obv-fx-sparks`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.visible=!1,this.object3d=this.mesh,this.W=1,this.H=1,this.mobile=!1,this.hold=!1,this.v1=new s,this.v2=new s,this.v3=new s,this.v4=new s}resize(e,t){this.W=e,this.H=t,this.mat.uniforms.uView.value.set(e,t)}warm(e,t){let n=this.geo,r=this.mesh;n.instanceCount=1,r.visible=!0,e.compile(r,t,this.fx.stage.scene);let i=this.fx.stage.rtScene;if(i){let n=e.getRenderTarget();e.setRenderTarget(i),e.render(r,t),e.setRenderTarget(n)}n.instanceCount=0,r.visible=!1}onEvent(e,t){t.rm||this.burst(e,t)}spawn(e,t,n,r,i,a,o,s,c,l,u,d,f=0){let p;this.n<this.N?p=this.n++:(p=this.over,this.over=(this.over+1)%this.N);let m=p*3;this.P[m]=e,this.P[m+1]=t,this.P[m+2]=n,this.V[m]=r,this.V[m+1]=i,this.V[m+2]=a,this.age[p]=0,this.life[p]=o,this.pal[p]=_[s]?_[s].i:0,this.hw[p]=c*(this.mobile?.85:1),this.br[p]=l,this.drag[p]=u,this.grav[p]=d,this.ks[p]=f+Math.min(Math.random(),.999)}frame(e){let t=e.quat,n=this.v1.set(1,0,0).applyQuaternion(t),r=this.v2.set(0,1,0).applyQuaternion(t),i=this.v3.set(0,0,1).applyQuaternion(t);return i.z<0&&i.multiplyScalar(-1),{u:n,v:r,n:i,s:e.scale}}rim(e,t,{a0:n=0,span:r=Math.PI*2,speed:i=[4,8],lift:a=0,front:o=.6,life:s=[.45,.9],pals:c=[`gold`],hw:l=m,br:u=1,drag:d=2.2,grav:f=8,kind:p=0,inset:h=1}){if(!e||!e.visible)return;let g=this.frame(e),_=.5*g.s,v=Math.round(t*this.countK);for(let t=0;t<v;t++){let m=n+r*(r>=Math.PI*2-.001?(t+Math.random())/v:Math.random()),y=Math.cos(m),b=Math.sin(m),x=g.u.x*y+g.v.x*b,S=g.u.y*y+g.v.y*b,T=g.u.z*y+g.v.z*b,E=C(i[0],i[1])*_,D=C(-.3,1)*o*_*4,O=e.pos.x+x*_*h+g.n.x*.02*g.s,k=e.pos.y+S*_*h+g.n.y*.02*g.s,A=e.pos.z+T*_*h+g.n.z*.02*g.s;this.spawn(O,k,A,x*E+g.n.x*D,S*E+g.n.y*D+a*_,T*E+g.n.z*D,C(s[0],s[1]),w(c),C(l[0],l[1]),u*C(.75,1.15),d,f*_,p)}}cardEdge(e,t,n,r,i){let a=.46*e.s,o=.73*e.s,s=Math.cos(n),c=Math.sin(n),l=Math.sign(s)*Math.abs(s)**(2/10),u=Math.sign(c)*Math.abs(c)**(2/10),d=a*l,f=o*u,p=Math.sign(s)*Math.abs(l)**9/a,m=Math.sign(c)*Math.abs(u)**9/o,h=Math.hypot(p,m)||1;p/=h,m/=h,r.set(t.pos.x+e.u.x*d+e.v.x*f,t.pos.y+e.u.y*d+e.v.y*f,t.pos.z+e.u.z*d+e.v.z*f),i.set(e.u.x*p+e.v.x*m,e.u.y*p+e.v.y*m,e.u.z*p+e.v.z*m)}cardRing(e,t,{speed:n=[2.5,5],front:r=.4,life:i=[.45,.85],pals:a=[`gold`],hw:o=m,br:c=1,drag:l=2.4,grav:u=3,kind:d=0}){if(!e||!e.visible)return;let f=this.frame(e),p=.73*f.s,h=Math.round(t*this.countK),g=this.v4,_=new s;for(let t=0;t<h;t++){this.cardEdge(f,e,(t+Math.random())/h*Math.PI*2,g,_);let s=C(n[0],n[1])*p,m=C(-.2,1)*r*p*3;this.spawn(g.x+f.n.x*.015*f.s,g.y+f.n.y*.015*f.s,g.z+f.n.z*.015*f.s,_.x*s+f.n.x*m,_.y*s+f.n.y*m,_.z*s+f.n.z*m,C(i[0],i[1]),w(a),C(o[0],o[1]),c*C(.75,1.15),l,u*p,d)}}burst(e,t){let n=t.objs,r=e.type,i=e=>e===`usd`?[`gold`,`gold`,`gold`,`hot`]:[`silver`,`silver`,`cobalt`,`hot`];if(r===`land`){let t=n[e.obj],r=i(e.obj);e.kind===`toss`?(this.rim(t,40,{speed:[4.5,10.5],lift:2.2,front:.7,life:[.5,1.15],pals:r,br:1.15,drag:1.7,grav:9}),this.rim(t,8,{speed:[.6,1.8],lift:.8,front:.3,life:[.5,.9],pals:[r[0],`hot`],hw:[.8,1.1],br:1.2,drag:3,grav:.5,kind:1})):e.kind===`show`?this.rim(t,18,{speed:[3.5,7.5],lift:1.6,front:.5,life:[.4,.8],pals:r,br:.8,drag:2.4,grav:8}):this.rim(t,8,{speed:[2.5,5],lift:1.2,front:.4,life:[.3,.55],pals:r,br:.65,drag:2.6,grav:7})}else if(r===`flip`){if(e.kind!==`toss`)return;let t=n[e.obj];if(!t||!t.visible)return;let r=this.frame(t),a=this.v4.set(0,-1,0).addScaledVector(r.n,r.n.y),o=Math.atan2(a.dot(r.v),a.dot(r.u));this.rim(t,10,{a0:o-.7,span:1.4,speed:[3,7],lift:-1.5,front:.5,life:[.3,.6],pals:i(e.obj),br:.9,drag:2.6,grav:9})}else if(r===`swap-cross`){let e=n.usd,t=n.eur;if(!e.visible&&!t.visible)return;let r=.5*(e.scale+t.scale)*.5,i=(e.pos.x+t.pos.x)*.5,a=(e.pos.y+t.pos.y)*.5,o=Math.max(e.pos.z,t.pos.z)+.05,s=Math.round(40*this.countK);for(let e=0;e<s;e++){let t=(e+Math.random())/s*Math.PI*2,n=C(4,10)*r;this.spawn(i,a,o,Math.cos(t)*n,Math.sin(t)*n+1.2*r,C(-1,2)*r,C(.4,.85),e%2?w([`gold`,`hot`]):w([`silver`,`cobalt`,`silver`]),C(m[0],m[1]),C(.8,1.15),2.3,7*r)}}else if(r===`throw`){let e=n.usd;if(!e||!e.visible)return;let t=.5*e.scale,r=Math.max(e.speed,.001),i=-e.vel.x/r,a=-e.vel.y/r,o=-e.vel.z/r,s=Math.round(12*this.countK);for(let n=0;n<s;n++){let n=C(2,5)*t;this.spawn(e.pos.x+i*t,e.pos.y+a*t,e.pos.z+o*t,i*n+C(-2,2)*t,a*n+C(-1,2.5)*t,o*n+C(-1,1)*t,C(.25,.5),w([`gold`,`gold`,`hot`]),C(m[0],m[1])*.9,.85,3.2,5*t)}}else if(r===`catch`)this.rim(n.usd,18,{speed:[3.5,7],lift:1,front:.5,life:[.35,.7],pals:[`gold`,`gold`,`hot`],br:.95,drag:2.6,grav:6});else if(r===`plan`){let t=y[e.finish]||y.graphite;this.cardRing(n.card,42,{speed:[1.6,3.6],front:.45,life:[.5,1],pals:t,br:1.05,drag:2.2,grav:1.6})}else if(r===`freeze`){let t=n.card;if(!t||!t.visible)return;let r=this.frame(t),i=.73*r.s;if(e.on){let e=Math.round(60*this.countK);for(let n=0;n<e;n++){let e=C(-.5,.5)*r.s,n=C(-.78,.78)*r.s,a=C(.01,.12)*i,o=t.pos.x+r.u.x*e+r.v.x*n+r.n.x*a,s=t.pos.y+r.u.y*e+r.v.y*n+r.n.y*a,c=t.pos.z+r.u.z*e+r.v.z*n+r.n.z*a,l=C(.05,.3)*i;this.spawn(o,s,c,r.n.x*l+C(-.12,.12)*i,r.n.y*l+C(-.05,.2)*i,r.n.z*l,C(1.3,2.6),w([`ice`,`ice`,`silver`,`ivory`]),C(.75,1.15),C(.8,1.25),.9,-.05*i,1)}this.cardRing(t,16,{speed:[1.2,2.6],front:.3,life:[.5,.9],pals:[`ice`,`silver`],hw:[.6,.9],br:.9,drag:2.6,grav:.5})}else{let e=Math.round(30*this.countK);for(let n=0;n<e;n++){let e=C(-.46,.46)*r.s,n=C(-.73,.73)*r.s,a=t.pos.x+r.u.x*e+r.v.x*n+r.n.x*.02*r.s,o=t.pos.y+r.u.y*e+r.v.y*n+r.n.y*.02*r.s,s=t.pos.z+r.u.z*e+r.v.z*n+r.n.z*.02*r.s,c=C(.2,.8)*i;this.spawn(a,o,s,r.n.x*c+C(-.3,.3)*i,r.n.y*c+C(-.2,.4)*i,r.n.z*c,C(.7,1.25),w([`ice`,`silver`,`ice`]),C(.6,.95),C(.8,1.1),1.2,4.2*i,0)}}}else if(r===`intro-land`){let t=n[e.obj];e.obj===`card`?this.cardRing(t,16,{speed:[1,2.2],front:.3,life:[.35,.6],pals:[`gold`,`silver`,`hot`],br:.6,drag:2.8,grav:1}):this.rim(t,14,{speed:[2.5,4.5],lift:.6,front:.3,life:[.35,.6],pals:i(e.obj),br:.6,drag:2.8,grav:4})}else if(r===`spin-done`||r===`release`){let t=n.card;if(!t||!t.visible)return;let i=this.frame(t),a=.73*i.s,o=r===`release`?e.vel||0:360,s=o<0?-1:1,c=Math.round((r===`release`?S(Math.abs(o)/40,6,30):20)*this.countK),l=this.v4;for(let e=0;e<c;e++){let n,c;r===`spin-done`?(n=(e%2?.43:-.43)*i.s,c=((e>>1)%2?.7:-.7)*i.s):(n=(e%2?.46:-.46)*i.s,c=C(-.7,.7)*i.s),l.set(t.pos.x+i.u.x*n+i.v.x*c,t.pos.y+i.u.y*n+i.v.y*c,t.pos.z+i.u.z*n+i.v.z*c);let u=l.x-t.pos.x,d=l.z-t.pos.z,f=Math.hypot(u,d)||1,p=d/f*s,h=-u/f*s,g=C(2,4.5)*a*(r===`release`?S(Math.abs(o)/500,.6,1.6):1);this.spawn(l.x,l.y,l.z,p*g+u/f*g*.5,C(-.4,.9)*a,h*g+d/f*g*.5,C(.35,.7),w([`silver`,`gold`,`hot`]),C(m[0],m[1]),.85,2.6,3*a)}}else if(r===`settle`){if(e.phase!==`rest`)return;this.rim(n.usd,30,{speed:[5,9.5],lift:0,front:.05,life:[.35,.7],pals:[`gold`,`gold`,`hot`],br:1.1,drag:3.2,grav:.8})}else if(r===`hover`){let t=n[e.obj];if(!t||!t.visible)return;let r=3+(Math.random()*4|0);if(e.obj===`card`){let e=this.frame(t),n=this.v4,i=new s;for(let a=0;a<r;a++)this.cardEdge(e,t,Math.random()*Math.PI*2,n,i),this.spawn(n.x+e.n.x*.02,n.y+e.n.y*.02,n.z+e.n.z*.02,i.x*.05,i.y*.05+.03,i.z*.05,C(.35,.6),w([`silver`,`hot`]),C(.55,.8),.9,2,0,1)}else this.rim(t,r/this.countK,{speed:[.1,.4],lift:.2,front:.2,life:[.35,.6],pals:e.obj===`usd`?[`gold`,`hot`]:[`silver`,`hot`],hw:[.55,.8],br:.9,drag:2,grav:0,kind:1})}}update(n){if(this.hold)return;if(this.mobile=n.mobile,n.rm){this.n=0,this.mesh.visible=!1,this.geo.instanceCount=0;return}let r=Math.min(n.dt,1/20);this.mat.uniforms.uTime.value=n.t;let i=S(n.g?.fx??1,0,1),a=n.W,o=n.H,s=a/Math.max(o,1),c=this.fx.stage.bands,l=c.count,u=this.P,d=this.V,f=this.aP.array,p=this.aV.array,m=this.aE.array,h=this.n;for(let n=0;n<h;n++){let g=this.age[n]+r;if(g>=this.life[n]){h--,n!==h&&this.move(h,n),n--;continue}this.age[n]=g;let _=n*3,v=n*4,y=Math.exp(-this.drag[n]*r),b=d[_]*y,x=d[_+1]*y-this.grav[n]*r,C=d[_+2]*y;d[_]=b,d[_+1]=x,d[_+2]=C;let w=u[_]+=b*r,T=u[_+1]+=x*r,E=u[_+2]+=C*r,D=0;if(l>0){let n=e.dist-E;if(n>.05){let e=(.5+.5*w/(n*t*s))*a,r=(.5-.5*T/(n*t))*o;for(let t=0;t<l;t++){let n=c.view[t],i=S(Math.min(e-n.x0,n.x1-e,r-n.y0,n.y1-r)/6+.5,0,1);i>D&&(D=i)}}}f[v]=w,f[v+1]=T,f[v+2]=E,f[v+3]=g/this.life[n],p[v]=b,p[v+1]=x,p[v+2]=C,p[v+3]=this.pal[n],m[v]=this.hw[n],m[v+1]=this.br[n]*i,m[v+2]=this.ks[n],m[v+3]=D}if(this.n=h,this.over>=h&&(this.over=0),this.geo.instanceCount=h,this.mesh.visible=h>0,h>0)for(let e of[this.aP,this.aV,this.aE])e.clearUpdateRanges(),e.addUpdateRange(0,h*4),e.needsUpdate=!0}move(e,t){let n=e*3,r=t*3;this.P[r]=this.P[n],this.P[r+1]=this.P[n+1],this.P[r+2]=this.P[n+2],this.V[r]=this.V[n],this.V[r+1]=this.V[n+1],this.V[r+2]=this.V[n+2],this.age[t]=this.age[e],this.life[t]=this.life[e],this.drag[t]=this.drag[e],this.grav[t]=this.grav[e],this.pal[t]=this.pal[e],this.hw[t]=this.hw[e],this.br[t]=this.br[e],this.ks[t]=this.ks[e]}dispose(){this.geo.dispose(),this.mat.dispose()}};export{T as default};