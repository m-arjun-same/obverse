const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/studio-BVFEJoAA.js","assets/three.core-zelGVD5N.js","assets/three.module-BPUaK0vX.js","assets/field-Dlnl5d8i.js","assets/fullscreen-t3iLgeNK.js","assets/glsl-CpBxiLa0.js","assets/dust-CZaN2O4S.js","assets/index-BnZ0b2JS.js","assets/index-CnPd-JTf.css","assets/sparks-BgA4eBkB.js","assets/trails-D2_DWM2r.js","assets/glints-Do9OokYo.js","assets/skin-nhzeimks.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,t as r}from"./index-BnZ0b2JS.js";import{C as i,D as a,F as o,H as s,J as c,L as l,O as u,P as d,U as f,Vt as p,W as m,Wt as h,Xt as g,Yt as _,Zt as v,a as y,b,c as x,ct as S,dn as C,et as w,f as T,fn as E,gn as D,h as O,i as k,in as A,j,l as M,pn as N,q as ee,qt as P,r as F,rt as I,s as L,x as R,y as z}from"./three.core-zelGVD5N.js";import{n as te,r as ne,t as re}from"./three.module-BPUaK0vX.js";import{n as B,t as ie}from"./fullscreen-t3iLgeNK.js";import{t as ae}from"./glsl-CpBxiLa0.js";function oe(e,t,{arcStep:n=Math.PI/18,splitLine:r=null,minSteps:i=2}={}){let a=e.length,o=Array(a).fill(null);for(let n=1;n<a-1;n++){let r=t[n]||0;if(r<=0)continue;let[i,a]=e[n-1],[s,c]=e[n],[l,u]=e[n+1],d=s-i,f=c-a,p=Math.hypot(d,f);d/=p,f/=p;let m=l-s,h=u-c,g=Math.hypot(m,h);m/=g,h/=g;let _=d*h-f*m,v=Math.acos(Math.max(-1,Math.min(1,d*m+f*h)));if(v<1e-5)continue;let y=r*Math.tan(v/2),b=_>0?1:-1,x=s-d*y,S=c-f*y;o[n]={sx:x,sy:S,ex:s+m*y,ey:c+h*y,cx:x-f*r*b,cy:S+d*r*b,r,side:b,phi:v}}let s=[],c=(e,t,n,r)=>{let i=s[s.length-1];if(i&&Math.hypot(i.x-e,i.y-t)<1e-9){i.tx=n,i.ty=r;return}s.push({x:e,y:t,tx:n,ty:r})},l=e[0][0],u=e[0][1];{let t=o[1],n=t?t.sx:e[1][0],r=t?t.sy:e[1][1],i=Math.hypot(n-l,r-u)||1;c(l,u,(n-l)/i,(r-u)/i)}for(let t=1;t<a;t++){let a=o[t],s=a?a.sx:e[t][0],d=a?a.sy:e[t][1],f=Math.hypot(s-l,d-u);if(f>1e-9){let e=(s-l)/f,t=(d-u)/f;if(r)for(let n of r(l,u,s,d))c(l+(s-l)*n,u+(d-u)*n,e,t);c(s,d,e,t)}if(a){let e=Math.atan2(a.sy-a.cy,a.sx-a.cx),t=Math.max(i,Math.ceil(a.phi/n));for(let n=1;n<=t;n++){let r=e+a.phi*a.side*(n/t);c(a.cx+Math.cos(r)*a.r,a.cy+Math.sin(r)*a.r,-Math.sin(r)*a.side,Math.cos(r)*a.side)}l=a.ex,u=a.ey}else l=e[t][0],u=e[t][1]}return s}function se(e,t){let n=new Float32Array(e.length);for(let t=1;t<e.length;t++)n[t]=n[t-1]+Math.hypot(e[t].x-e[t-1].x,e[t].y-e[t-1].y);let r=e.map(e=>t?t(e):0);return{w:r,dw:e.map((t,i)=>{let a=Math.max(0,i-1),o=Math.min(e.length-1,i+1),s=n[o]-n[a];return s>0?(r[o]-r[a])/s:0})}}var V=.3;function ce(e){let t=(e-Math.floor(e)-.5)/V;return Math.abs(t)>=1?[0,0]:[.5+.5*Math.cos(Math.PI*t),-.5*Math.PI*Math.sin(Math.PI*t)/V]}function le(e,{segments:t=128,seam:n=!1,uv:r=null,reed:i=null,theta0:a=0}={}){let o=e.length,s=n?t+1:t,c=new Float32Array(o*s*3),l=new Float32Array(o*s*3),u=r?new Float32Array(o*s*2):null,{w:d,dw:f}=se(e,i?.weight),p=i?i.depth:0,m=i?i.count:0,h=0,g=0;for(let n=0;n<o;n++){let i=e[n];for(let e=0;e<s;e++){let o=a+e/t*Math.PI*2,s=Math.cos(o),_=Math.sin(o),v=0,y=0;if(p&&d[n]>0){let[e,t]=ce(o*m/(Math.PI*2));v=e,y=t*m/(Math.PI*2)}let b=p*d[n]*v,x=p*d[n]*y,S=p*f[n]*v,C=i.x-b;c[h]=C*s,c[h+1]=C*_,c[h+2]=i.y;let w=(i.tx-S)*s,T=(i.tx-S)*_,E=i.ty,D=-x*s-C*_,O=-x*_+C*s,k=T*0-E*O,A=E*D-w*0,j=w*O-T*D,M=Math.hypot(k,A,j);if(M>1e-12?(k/=M,A/=M,j/=M):(k=-i.ty*s,A=-i.ty*_,j=i.tx),l[h]=k,l[h+1]=A,l[h+2]=j,h+=3,u){let n=r(i,o,e/t);u[g++]=n[0],u[g++]=n[1]}}}let _=[],v=n?t:s;for(let e=0;e<o-1;e++)for(let t=0;t<v;t++){let r=n?t+1:(t+1)%s,i=e*s+t,a=(e+1)*s+t,o=(e+1)*s+r,c=e*s+r;_.push(i,a,o,i,o,c)}let b=new y;return b.setAttribute(`position`,new k(c,3)),b.setAttribute(`normal`,new k(l,3)),u&&b.setAttribute(`uv`,new k(u,2)),b.setIndex(_),b.computeBoundingSphere(),b}function H(e){let t=0;for(let n=0,r=e.length;n<r;n++){let[i,a]=e[n],[o,s]=e[(n+1)%r];t+=i*s-o*a}return t*.5}function ue(e,t){return H(e)>0===t?e:e.slice().reverse()}function de(e,{z0:t=0,height:n,bevel:r,steps:a=4,sink:o=.002,corner:s=28}={}){let c=[],l=[],u=[],d=[],f=[],p=Math.cos(s*Math.PI/180),m=t+n,h=(e,t,n,r,i,a)=>(c.push(e,t,n),l.push(r,i,a),u.push(e,t),c.length/3-1);for(let n of e){let e=[ue(n.outer,!0),...(n.holes||[]).map(e=>ue(e,!1))],i=[];for(let n of e){let e=n.length,s=Array(e);for(let t=0;t<e;t++){let[r,i]=n[t],[a,o]=n[(t+1)%e],c=Math.hypot(a-r,o-i)||1;s[t]=[(o-i)/c,-(a-r)/c]}let c=Array(e),l=Array(e);for(let i=0;i<e;i++){let u=s[(i-1+e)%e],d=s[i],f=u[0]*d[0]+u[1]*d[1],g=1/Math.max(.15,1+f),_=(u[0]+d[0])*g,v=(u[1]+d[1])*g,[y,b]=n[i];l[i]=[y-r*_,b-r*v];let x=(e,n)=>{let i=[];for(let t=0;t<=a;t++){let o=Math.PI/2*(t/a),s=r*(1-Math.sin(o)),c=Math.sin(o);i.push(h(y-s*_,b-s*v,m-r*(1-Math.cos(o)),e*c,n*c,Math.cos(o)))}return i.push(h(y,b,t-o,e,n,0)),i};if(f<p)c[i]={a:x(u[0],u[1]),b:x(d[0],d[1])};else{let e=u[0]+d[0],t=u[1]+d[1],n=Math.hypot(e,t)||1;e/=n,t/=n;let r=x(e,t);c[i]={a:r,b:r}}}for(let t=0;t<e;t++){let n=c[t].b,r=c[(t+1)%e].a;for(let e=0;e<n.length-1;e++){let t=n[e],i=r[e],a=r[e+1],o=n[e+1];f.push(t,a,i,t,o,a)}}i.push(l)}let s=i[0].map(([e,t])=>new C(e,t)),l=i.slice(1).map(e=>e.map(([e,t])=>new C(e,t))),u=s.concat(...l),g=v.triangulateShape(s,l),_=c.length/3;for(let e of u)h(e.x,e.y,m,0,0,1);for(let[e,t,n]of g){let r=u[e],i=u[t],a=u[n];(i.x-r.x)*(a.y-r.y)-(i.y-r.y)*(a.x-r.x)>=0?d.push(_+e,_+t,_+n):d.push(_+e,_+n,_+t)}}let g=new y;return g.setAttribute(`position`,new i(c,3)),g.setAttribute(`normal`,new i(l,3)),g.setAttribute(`uv`,new i(u,2)),g.setIndex(d.concat(f)),g.addGroup(0,d.length,0),g.addGroup(d.length,f.length,1),g.computeBoundingSphere(),g}function fe(e,t,{miterLimit:n=2.6}={}){let r=t/2,i=e.length,a=[];for(let t=0;t<i-1;t++){let n=e[t+1][0]-e[t][0],r=e[t+1][1]-e[t][1],i=Math.hypot(n,r);a.push([n/i,r/i])}let o=[],s=[];for(let t=0;t<i;t++){let[c,l]=e[t];if(t===0||t===i-1){let[e,n]=a[t===0?0:i-2];o.push([c-n*r,l+e*r]),s.push([c+n*r,l-e*r]);continue}let[u,d]=a[t-1],[f,p]=a[t],m=[-d,u],h=[-p,f],g=m[0]+h[0],_=m[1]+h[1],v=Math.max(1e-6,Math.hypot(g,_)),y=Math.max(.001,v/2),b=r/y,x=[c+g/v*b,l+_/v*b],S=[c-g/v*b,l-_/v*b];1/y<=n?(o.push(x),s.push(S)):u*p-d*f>0?(o.push(x),s.push([c-m[0]*r,l-m[1]*r],[c-h[0]*r,l-h[1]*r])):(o.push([c+m[0]*r,l+m[1]*r],[c+h[0]*r,l+h[1]*r]),s.push(S))}return o.concat(s.reverse())}var pe=Math.PI/180;function me({height:e=.47,step:t=1.4}={}){let n=e/.47,r=.078*n,i=.402*n,a=.034*n,o=.05*n,s=.086*n,c=.091*n,l=i-r,u=l/1.96,d=(l-u)/2,f=u/2,p=f-d,m=[];for(let e=34;e<=270+1e-6;e+=t){let t=e*pe;m.push({x:s*Math.cos(t),y:p+d+d*Math.sin(t),dx:-s*Math.sin(t),dy:d*Math.cos(t)})}for(let e=90-t;e>=-146-1e-6;e-=t){let t=e*pe;m.push({x:c*Math.cos(t),y:p-f+f*Math.sin(t),dx:c*Math.sin(t),dy:-f*Math.cos(t)})}let h=[],g=[];for(let e of m){let t=Math.hypot(e.dx,e.dy),n=-e.dy/t,i=e.dx/t;h.push([e.x+n*r*.5,e.y+i*r*.5]),g.push([e.x-n*r*.5,e.y-i*r*.5])}let _=h.concat(g.reverse()),v=p+2*d+r/2+a,y=p-2*f-r/2-a,b=[[-o/2,y],[o/2,y],[o/2,v],[-o/2,v]];return[{outer:_},{outer:b}]}function he({height:e=.45,step:t=1.4}={}){let n=e/.45,r=.225*n,i=r-.076*n,a=.118*n,o=Math.acos(a/r),s=Math.acos(a/i),c=[],l=[],u=Math.ceil((2*Math.PI-2*o)/pe/t);for(let e=0;e<=u;e++){let t=o+(2*Math.PI-2*o)*e/u;c.push([r*Math.cos(t),r*Math.sin(t)])}let d=Math.ceil((2*Math.PI-2*s)/pe/t);for(let e=d;e>=0;e--){let t=s+(2*Math.PI-2*s)*e/d;l.push([i*Math.cos(t),i*Math.sin(t)])}let f=c.concat(l),p=.05*n,m=.05*n,h=-.305*n,g=.075*n,_=e=>[[h,e-p/2],[g,e-p/2],[g,e+p/2],[h,e+p/2]];return[{outer:f},{outer:_(m)},{outer:_(-m)}]}function ge(e,t,n=0,r=0,i=e,a=e){let o=Math.max(24,Math.ceil(360/t)),s=[];for(let e=0;e<o;e++){let t=e/o*Math.PI*2;s.push([n+i*Math.cos(t),r+a*Math.sin(t)])}return s}function _e({size:e=.44,step:t=1.2}={}){let n=e/2/29.5,r=29.5*n,i=24.5*n;return[{outer:ge(r,t),holes:[ge(i,t)]},{outer:ge(0,t,0,0,9*n,27*n)}]}function ve(e,{cap:t=.03,cx:n=0,cy:r=0}={}){let i=t*.17,a=t*.34,o={M:{w:t*.96,lines:e=>[[[0,0],[0,t],[e/2,t*.26],[e,t],[e,0]]]},X:{w:t*.72,lines:e=>[[[0,0],[e,t]],[[0,t],[e,0]]]},V:{w:t*.76,lines:e=>[[[0,t],[e/2,0],[e,t]]]},I:{w:0,lines:()=>[[[0,0],[0,t]]]}},s=0,c=[...e].filter(e=>o[e]);c.forEach((e,t)=>{s+=o[e].w+i+(t?a:0)});let l=n-s/2+i/2,u=[];for(let e of c){let n=o[e];for(let e of n.lines(n.w)){let n=e.map(([e,n])=>[l+e,r-t/2+i/2+n*((t-i)/t)]);u.push({outer:fe(n,i)})}l+=n.w+i+a}return u}function ye(e,t,n){e.beginPath();for(let r of t){for(let t of[r.outer,...r.holes||[]])t.forEach(([t,r],i)=>{let[a,o]=n(t,r);i===0?e.moveTo(a,o):e.lineTo(a,o)}),e.closePath();e.fill(`evenodd`),e.beginPath()}}var be=`"Schibsted Grotesk", "Helvetica Neue", "Arial Black", Arial, sans-serif`,xe=`"Geist Mono", "SFMono-Regular", Menlo, Consolas, monospace`,Se=null;function Ce(e=2500){if(Se)return Se;if(typeof document>`u`||!document.fonts||!document.fonts.load)return Promise.resolve(!1);let t=[`800 64px "Schibsted Grotesk"`,`700 64px "Schibsted Grotesk"`,`600 64px "Schibsted Grotesk"`,`500 64px "Geist Mono"`];return Se=Promise.race([Promise.all(t.map(e=>document.fonts.load(e).catch(()=>[]))),new Promise(t=>setTimeout(t,e))]).then(()=>{try{return document.fonts.check(t[0])}catch{return!1}}),Se}var we=()=>new Promise(e=>setTimeout(e,0));function U(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,ctx:n.getContext(`2d`,{willReadFrequently:!0}),w:e,h:t}}function Te(e,t,n,r=0){let i=e.getImageData(0,0,t,n).data,a=new Float32Array(t*n);for(let e=0;e<n;e++){let o=(n-1-e)*t*4+r,s=e*t;for(let e=0;e<t;e++,o+=4)a[s+e]=i[o]*(1/255)}return a}function Ee(e,t,n,r,i=2,a=!1){if(r<=0)return e;let o=Math.max(1,Math.round(r)),s=1/(2*o+1),c=new Float32Array(t*n),l=new Float32Array(t*n),u=e;for(let e=0;e<i;e++){for(let e=0;e<n;e++){let n=e*t,r=0;for(let e=-o;e<=o;e++)r+=u[n+De(e,t,a)];for(let e=0;e<t;e++)c[n+e]=r*s,r+=u[n+De(e+o+1,t,a)]-u[n+De(e-o,t,a)]}for(let e=0;e<t;e++){let r=0;for(let i=-o;i<=o;i++)r+=c[De(i,n,a)*t+e];for(let i=0;i<n;i++)l[i*t+e]=r*s,r+=c[De(i+o+1,n,a)*t+e]-c[De(i-o,n,a)*t+e]}u=l}return l}function De(e,t,n){return n?(e%t+t)%t:e<0?0:e>=t?t-1:e}function Oe(e,t,n,r,i=!1){let a=new Uint8Array(t*n*4);for(let o=0;o<n;o++){let s=o>0?o-1:i?n-1:0,c=o<n-1?o+1:i?0:n-1,l=s*t,u=c*t,d=o*t;for(let n=0;n<t;n++){let o=n>0?n-1:i?t-1:0,s=(e[d+(n<t-1?n+1:i?0:t-1)]-e[d+o])*.5*r,c=(e[u+n]-e[l+n])*.5*r,f=1/Math.sqrt(s*s+c*c+1),p=(d+n)*4;a[p]=(-s*f*.5+.5)*255+.5,a[p+1]=(-c*f*.5+.5)*255+.5,a[p+2]=(f*.5+.5)*255+.5,a[p+3]=255}}return a}function W(e,t,n,{srgb:r=!1,wrap:i=!1,anisotropy:a=16,mips:s=!0}={}){let c=new O(e,t,n,S,A);return c.generateMipmaps=s,c.minFilter=s?o:d,c.magFilter=d,c.wrapS=c.wrapT=i?h:x,c.anisotropy=a,c.colorSpace=r?P:``,c.needsUpdate=!0,c}function ke(e,t,n,r,i,a){let o=new Uint8Array(e*t*4),s=e*t;for(let e=0,t=0;e<s;e++,t+=4)o[t]=n?n[e]*255+.5:0,o[t+1]=r?r[e]*255+.5:0,o[t+2]=i?i[e]*255+.5:0,o[t+3]=a?a[e]*255+.5:255;return o}function Ae(e,{key:t,uniforms:n={},vert:r={},frag:i={}}){return e.userData.u=n,e.onBeforeCompile=e=>{Object.assign(e.uniforms,n);let t=e.vertexShader,a=e.fragmentShader;r.pars&&(t=t.replace(`#include <common>`,`#include <common>
`+r.pars)),r.main&&(t=t.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+r.main)),i.pars&&(a=a.replace(`#include <common>`,`#include <common>
`+i.pars));for(let[e,t]of Object.entries(i.replace||{}))a=a.replace(`#include <${e}>`,t);for(let[e,t]of Object.entries(i.after||{}))a=a.replace(`#include <${e}>`,`#include <${e}>\n${t}`);e.vertexShader=t,e.fragmentShader=a},e.customProgramCacheKey=()=>t,e}var je=class{constructor(){this.list=[]}add(e){return e&&this.list.push(e),e}dispose(){for(let e of this.list)e.dispose?.();this.list.length=0}};function Me(e=1){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ne=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},G={R:.5,H:.05,FZ:.038,RIM_IN:.43,BEAD_IN:.343,BEAD_OUT:.355,SYM_H:.0105,REED_Z:.0415},Pe={usd:{metal:`#D6B26E`,enamel:`#1C2029`,enamelMetal:.55,enamelRough:.3,pattern:0,glow:`#FFD08A`,heads:{top:`ONE DOLLAR`,bottom:`OBVERSE`},symbol:e=>me(e)},eur:{metal:`#C9CDD3`,enamel:`#0B2194`,enamelMetal:.36,enamelRough:.3,pattern:1,glow:`#B8C6FF`,heads:{top:`ONE EURO`,bottom:`OBVERSE`},symbol:e=>he(e)}},Fe={top:`HEADS YOU SPEND`,bottom:`TAILS YOU EARN`},Ie={pars:`
    uniform float uGlow;
    uniform float uHover;
    uniform vec3 uGlowColor;
  `,glow:`
    {
      float obvF = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.5);
      totalEmissiveRadiance += uGlowColor * (obvF * (uGlow * 1.5 + uHover * 0.12));
    }
  `},Le={pars:`
    varying vec3 vObvPos;
    varying vec3 vObvT;
    varying vec3 vObvB;
  `,main:`
    vObvPos = transformed;
    vObvT = normalize(normalMatrix * vec3(1.0, 0.0, 0.0));
    vObvB = normalize(normalMatrix * vec3(0.0, 1.0, 0.0));
  `},Re=`
  {
    vec2 p = vObvPos.xy;
    float r = max(length(p), 1e-4);
    float th = atan(p.y, p.x);
    vec2 er = p / r;
    vec2 et = vec2(-er.y, er.x);
    float phase;
    vec2 grad;
    if (uPattern < 0.5) {
      // rosette: wavy concentric rings with 24 petals, the wave twisting slowly outward
      float k = 1.0 / 0.0058;
      float n = 24.0;
      float A = 0.9;
      float tw = 11.0;
      float arg = n * th + tw * r;
      phase = k * r + A * sin(arg);
      grad = er * (k + A * cos(arg) * tw) + et * (A * cos(arg) * n / r);
    } else {
      // sunburst: fine radial lines with a slight curl
      float n = 320.0;
      float curl = 2.2;
      phase = n * (th + curl * r) / 6.2831853;
      grad = (et / r + er * curl) * (n / 6.2831853);
    }
    float fw = fwidth(phase);
    float fade = smoothstep(0.14, 0.4, fw);
    float amp = uGuilloche * (1.0 - fade);
    float slope = clamp(sin(6.2831853 * phase) * 1.8, -1.0, 1.0);
    vec2 g = normalize(grad) * slope * amp;
    normal = normalize(normal - (vObvT * g.x + vObvB * g.y));
    // once the cut lines are finer than a pixel the field reads as satin, not mirror
    roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.4), fade);
  }
`;function ze(e,t,n){let{ctx:r}=U(t,n);r.fillStyle=`#000`,r.fillRect(0,0,t,n),r.fillStyle=`#fff`;let i=n*.44;r.font=`700 100px ${be}`;let a=i/(r.measureText(`H`).actualBoundingBoxAscent/100||.71);r.font=`700 ${a}px ${be}`;let o=a*.26,s=1.03,c=(e,t,n)=>{let i=[...e],a=i.map(e=>r.measureText(e).width*s),c=t-(a.reduce((e,t)=>e+t,0)+o*(i.length-1))/2;i.forEach((e,t)=>{r.save(),r.translate(c,n),r.scale(s,1),r.fillText(e,0,0),r.restore(),c+=a[t]+o})};c(e.top,t*.5,n/2+i/2);for(let a of[0,t])r.save(),r.translate(a,n/2),r.rotate(Math.PI),c(e.bottom,0,i/2),r.restore();for(let e of[.25,.75])r.beginPath(),r.arc(t*e,n/2,i*.22,0,Math.PI*2),r.fill();let l=Te(r,t,n,0),u=l;l=Ee(l,t,n,Math.max(1,Math.round(n/80)),2,!0);let d=Oe(l,t,n,n/128*2.6,!0);for(let e=0,t=3;e<u.length;e++,t+=4)d[t]=Math.min(255,Math.max(0,(u[e]*.6+l[e]*.4)*255+.5));let f=W(d,t,n,{wrap:!1});return f.wrapS=h,f}function Be(e,{level:t,knurl:n,bag:r}){let i=t!==`low`,o=Pe[e],s=new a;s.name=`obv-coin-`+e;let l=[],u=e=>(l.push(r.add(e)),e),d={uGlow:{value:0},uHover:{value:0},uGlowColor:{value:new M(o.glow)}},p=(e,t={})=>r.add(Ae(new c({color:o.metal,metalness:1,roughness:e,...t}),{key:`obv-coin-metal`,uniforms:d,frag:{pars:Ie.pars,after:{emissivemap_fragment:Ie.glow}}})),m=p(.13),h=p(.22),g=p(.09),_=p(.14),v=r.add(n.clone());v.repeat.set(1/.084,1/.084),v.needsUpdate=!0;let y=p(.22,{normalMap:v,normalScale:new C(1,1)}),b={uPattern:{value:o.pattern},uGuilloche:{value:i?.3:.1}},x=i?o.enamelRough:.09,S=i?o.enamelMetal:o.enamelMetal*.3,w=r.add(Ae(i?new ee({color:o.enamel,metalness:S,roughness:x,clearcoat:1,clearcoatRoughness:.035}):new c({color:o.enamel,metalness:S,roughness:x}),{key:`obv-coin-enamel`,uniforms:b,vert:Le,frag:{pars:`uniform float uPattern;
uniform float uGuilloche;
varying vec3 vObvPos;
varying vec3 vObvT;
varying vec3 vObvB;`,after:{normal_fragment_maps:Re}}})),T={uEnamel:{value:new M(o.enamel)},uMetal:{value:new M(o.metal)},uBand:{value:new N(S,x,.16,0)}},D=e=>r.add(Ae(i?new ee({color:`#ffffff`,metalness:1,roughness:1,clearcoat:1,clearcoatRoughness:.035,normalMap:e}):new c({color:`#ffffff`,metalness:1,roughness:1,normalMap:e}),{key:`obv-coin-band`,uniforms:T,frag:{pars:`uniform vec3 uEnamel;
uniform vec3 uMetal;
uniform vec4 uBand;`,after:{metalnessmap_fragment:`
            float obvM = texture2D(normalMap, vNormalMapUv).a;
            diffuseColor.rgb = mix(uEnamel, uMetal, obvM);
            metalnessFactor = mix(uBand.x, 1.0, obvM);
            roughnessFactor = mix(uBand.y, uBand.z, obvM);
          `,lights_physical_fragment:`
            #ifdef USE_CLEARCOAT
              material.clearcoat *= 1.0 - 0.8 * obvM;
            #endif
          `}}})),{R:O,H:k,FZ:A,RIM_IN:j,BEAD_IN:P,BEAD_OUT:F,SYM_H:I,REED_Z:L}=G,R=oe([[j,A],[.4335,A],[.4395,k-6e-4],[.464,k+6e-4],[.4885,k-6e-4],[O,.0385],[O,-.0385],[.4885,-k+6e-4],[.464,-k-6e-4],[.4395,-k+6e-4],[.4335,-A],[j,-A]],[0,.0022,.0055,.3,.004,.0035,.0035,.004,.3,.0055,.0022,0],{arcStep:i?Math.PI/9:Math.PI/6,splitLine:(e,t,n,r)=>{let i=[];if(Math.min(e,n)<.48||r===t)return i;for(let e of[L,-L]){let n=(e-t)/(r-t);n>1e-4&&n<.9999&&i.push(n)}return i}}),z=R.findIndex(e=>e.x>.48&&Math.abs(e.y-L)<1e-7),te=R.findIndex(e=>e.x>.48&&Math.abs(e.y+L)<1e-7),ne=R.slice(0,z+1),re=R.slice(z,te+1),B=i?160:120,ie=i?256:128,ae=u(le(ne,{segments:ie})),se=u(le(re,{segments:B*(i?4:3),reed:{count:B,depth:.0032,weight:e=>1-Ne(.0368,L,Math.abs(e.y))}})),V=(e,t,n=s)=>{let r=new f(e,t);return r.castShadow=!0,n.add(r),r};V(se,h);let ce=new a,H=new a;H.rotation.y=Math.PI,s.add(ce,H);for(let e of[ce,H])V(ae,m,e);let ue=e=>({x:e,y:A,tx:1,ty:0}),fe=u(le([ue(0),ue(.12),ue(P)],{segments:ie,seam:!0,uv:(e,t)=>[.5+e.x*Math.cos(t)/(2*j),.5+e.x*Math.sin(t)/(2*j)]})),pe=u(le(oe([[P,A],[P+.0016,A],[P+.0036,A+.0028],[F-.0036,A+.0028],[F-.0016,A],[F,A]],[0,8e-4,.0016,.0016,8e-4,0],{arcStep:Math.PI,minSteps:1}),{segments:ie})),me=u(le([ue(F),ue(j)],{segments:ie,seam:!0,theta0:-Math.PI/2,uv:(e,t,n)=>[1-n,(e.x-F)/(j-F)]})),he=i?4096:2048,ge=i?128:64,ye=r.add(ze(o.heads,he,ge)),be=r.add(ze(Fe,he,ge));for(let[e,t]of[[ce,ye],[H,be]])V(fe,w,e),V(pe,_,e),V(me,D(t),e);let xe=i?2:3.5,Se={z0:A,height:I,bevel:.0062,steps:i?3:2,sink:.0025};V(u(de(o.symbol({step:xe}),Se)),[y,g],ce),V(u(de(_e({size:.44,step:xe}),Se)),[y,g],H),V(u(de(ve(`MMXXVI`,{cap:.03,cy:-.287}),{z0:A,height:.0042,bevel:.0017,steps:i?2:1,sink:.002})),g,H);let Ce=[m,h,g,_,y,w];s.traverse(e=>{if(e.isMesh)for(let t of[].concat(e.material))Ce.includes(t)||Ce.push(t)});let we=[m,h,g,_,y],U=1,Te=0,Ee=()=>{for(let e of Ce)e.envMapIntensity=U*(we.includes(e)?1+.2*Te:1)};return{kind:e,root:s,radius:O,thickness:2*k,materials:Ce,anchors:{symbol:new E(0,0,A+I),rim:new E(Math.SQRT1_2*.464,Math.SQRT1_2*.464,k),edge:new E(O,0,0)},set({glow:e,hover:t}={}){e!==void 0&&(d.uGlow.value=e),t!==void 0&&(Te=t,d.uHover.value=t,Ee())},setEnvIntensity(e){U=e,Ee()},update(){},triangles(){let e=0;return s.traverse(t=>{t.isMesh&&(e+=t.geometry.index.count/3)}),e},dispose(){}}}var K={W:.92,H:1.46,T:.022,R:.065,EI:.0045},q={x:-.24,y:.3,w:.15,h:.185,r:.022,lift:.0011},Ve={graphite:{base:`#464A50`,baseMetal:1,rough:.2,aniso:.55,grain:1,coat:0,cut:`#6F737B`,cutMetal:1,cutRough:.5,band:`#2D3BE8`,bandMetal:1,bandRough:.34,chamfer:`#9EA3AB`,chamferMetal:1,chamferRough:.12},ivory:{base:`#EEEAE1`,gain:1.3,baseMetal:0,rough:.13,aniso:0,grain:0,coat:1,cut:`#A4A9B0`,cutMetal:1,cutRough:.34,band:`#EEEAE1`,bandMetal:0,bandRough:.2,chamfer:`#BFC3C9`,chamferMetal:1,chamferRough:.12},gold:{base:`#D8BC85`,baseMetal:1,rough:.2,aniso:.5,grain:1,coat:0,cut:`#A88E5C`,cutMetal:1,cutRough:.5,band:`#C2A262`,bandMetal:1,bandRough:.3,chamfer:`#E8CF97`,chamferMetal:1,chamferRough:.11}};function He(e,t){let n=Ve[e],r=e=>new M(e),i=r(n.base).multiplyScalar(n.gain||1),a=r(n.cut),o=r(n.band).multiplyScalar(n.gain||1),s=r(n.chamfer);t[0].set(i.r,i.g,i.b,n.baseMetal),t[1].set(n.rough,n.aniso,n.grain,n.coat),t[2].set(a.r,a.g,a.b,n.cutMetal),t[3].set(n.cutRough,n.bandRough,n.chamferRough,0),t[4].set(o.r,o.g,o.b,n.bandMetal),t[5].set(s.r,s.g,s.b,n.chamferMetal)}var Ue={pars:`varying vec3 vObvPos;`,main:`vObvPos = transformed;`},We=`
  varying vec3 vObvPos;
  uniform vec4 uFinA[6];
  uniform vec4 uFinB[6];
  uniform float uSweep;
  uniform float uSweepLight;
  uniform float uGlow;
  uniform vec3 uGlowColor;
  uniform sampler2D uFrostTex;
  uniform float uFrost;
  uniform float uFrostRep;
  uniform vec2 uOffset;
  #define OBV_HALF vec2(0.46, 0.73)
  #define OBV_RAD 0.065
  // finish B lies behind the sweep line (which runs from the lower left corner to the upper right)
  float obvSweepK(vec2 p) {
    float s = dot(p, vec2(0.3802, 0.9249));
    return 1.0 - smoothstep(uSweep - 0.01, uSweep + 0.01, s);
  }
  float obvSweepBand(vec2 p) {
    float s = dot(p, vec2(0.3802, 0.9249)) - uSweep;
    return uSweepLight * (exp(-s * s / 0.0011) + 0.22 * exp(-s * s / 0.01));
  }
  // frost grows from the card's edge inward along a noisy front
  // returns x = frost opacity (thin and translucent at the front, opaque deeper in), y = front glow
  vec2 obvFrost(vec2 p, out vec4 fr) {
    fr = vec4(0.5);
    if (uFrost < 0.001) return vec2(0.0); // a uniform branch: no frost, no texture read
    fr = texture2D(uFrostTex, p * uFrostRep);
    vec2 q = abs(p) - (OBV_HALF - OBV_RAD);
    float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - OBV_RAD;
    float depth = max(-sd, 0.0);
    float grow = 0.53 * pow(uFrost, 1.5) - depth + (fr.r - 0.5) * 0.13;
    float cover = smoothstep(-0.004, 0.012, grow);
    float thick = smoothstep(0.0, 0.08, grow);
    float front = (1.0 - smoothstep(0.0, 0.02, abs(grow))) * (1.0 - smoothstep(0.9, 1.0, uFrost));
    return vec2(cover * (0.42 + 0.58 * thick) * (0.82 + 0.18 * fr.a), front);
  }
  // frost scatters light like snow: brighter than a physical albedo, slightly blue
  vec3 obvIce(vec4 fr) {
    return vec3(1.1, 1.16, 1.25) * (0.8 + 0.3 * fr.a);
  }
`,Ge=`
  vec2 obvP = vObvPos.xy + uOffset;
  float obvKB = obvSweepK(obvP);
  vec4 obvF0 = mix(uFinA[0], uFinB[0], obvKB);
  vec4 obvF1 = mix(uFinA[1], uFinB[1], obvKB);
  vec4 obvF2 = mix(uFinA[2], uFinB[2], obvKB);
  vec4 obvF3 = mix(uFinA[3], uFinB[3], obvKB);
  vec4 obvMask = texture2D(uMask, vNormalMapUv);
  float obvCut = obvMask.r;
  float obvInlay = obvMask.g;
  vec3 obvCol = mix(obvF0.rgb, obvF2.rgb, obvCut);
  float obvMet = mix(obvF0.a, obvF2.a, obvCut);
  float obvRough = mix(obvF1.x, obvF3.x, obvCut);
  obvCol = mix(obvCol, vec3(0.008, 0.009, 0.011), obvInlay);
  obvMet = mix(obvMet, 0.0, obvInlay);
  obvRough = mix(obvRough, 0.17, obvInlay);
  float obvSolid = 1.0 - max(obvCut, obvInlay);
  float obvAniso = obvF1.y * obvSolid;
  float obvGrain = obvF1.z * obvSolid;
  // brushed lines: each stroke a touch lighter or darker and rougher or smoother, so the grain shows
  vec4 obvGr = texture2D(uGrain, vNormalMapUv * uGrainRep);
  float obvLine = (obvGr.a - 0.5) * obvGrain;
  obvCol *= 1.0 + obvLine * 0.4;
  obvRough = clamp(obvRough + obvLine * 0.12, 0.04, 1.0);
  float obvCoat = mix(obvF1.w, 0.0, obvCut) + obvInlay * 0.7;
  vec4 obvFr;
  vec2 obvFz = obvFrost(obvP, obvFr);
  obvCol = mix(obvCol, obvIce(obvFr), obvFz.x);
  obvMet = mix(obvMet, 0.0, obvFz.x);
  obvRough = mix(obvRough, 0.3 + 0.22 * obvFr.r, obvFz.x);
  obvAniso *= 1.0 - obvFz.x;
  obvGrain *= 1.0 - obvFz.x;
  obvCoat = mix(obvCoat, 0.5, obvFz.x);
  diffuseColor.rgb = obvCol;
  metalnessFactor = obvMet;
  roughnessFactor = obvRough;
`,Ke=`
  vec3 mapN = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0;
  mapN.xy *= normalScale;
  vec3 obvG = obvGr.xyz * 2.0 - 1.0;
  mapN.xy += obvG.xy * obvGrain * 0.9;
  mapN.xy = mix(mapN.xy, (obvFr.gb * 2.0 - 1.0) * 0.55, obvFz.x);
  normal = normalize(tbn * mapN);
`,qe=`
  #ifdef USE_ANISOTROPY
    material.anisotropy = saturate(obvAniso);
    material.alphaT = mix(pow2(material.roughness), 1.0, pow2(material.anisotropy));
  #endif
  #ifdef USE_CLEARCOAT
    material.clearcoat = saturate(obvCoat);
  #endif
`,Je=`
  {
    totalEmissiveRadiance += vec3(1.0, 0.97, 0.92) * obvSweepBand(obvP) * 1.05;
    float obvFres = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0);
    totalEmissiveRadiance += uGlowColor * (uGlow * obvFres * 1.4);
    totalEmissiveRadiance += vec3(0.5, 0.74, 1.0) * obvFz.y * 0.35;
  }
`,Ye=`
  vec2 obvP = vObvPos.xy;
  float obvKB = obvSweepK(obvP);
  vec4 obvF1 = mix(uFinA[1], uFinB[1], obvKB);
  vec4 obvF3 = mix(uFinA[3], uFinB[3], obvKB);
  vec4 obvF4 = mix(uFinA[4], uFinB[4], obvKB);
  vec4 obvF5 = mix(uFinA[5], uFinB[5], obvKB);
  float obvBand = 1.0 - smoothstep(0.0058, 0.0068, abs(vObvPos.z));
  vec3 obvCol = mix(obvF5.rgb, obvF4.rgb, obvBand);
  float obvMet = mix(obvF5.a, obvF4.a, obvBand);
  float obvRough = mix(obvF3.z, obvF3.y, obvBand);
  float obvCoat = obvF1.w * obvBand;
  float obvAniso = 0.0;
  vec4 obvFr;
  vec2 obvFz = obvFrost(obvP * 0.999, obvFr);
  obvCol = mix(obvCol, obvIce(obvFr), obvFz.x);
  obvMet = mix(obvMet, 0.0, obvFz.x);
  obvRough = mix(obvRough, 0.36, obvFz.x);
  diffuseColor.rgb = obvCol;
  metalnessFactor = obvMet;
  roughnessFactor = obvRough;
`,Xe=`
  vec2 obvP = vObvPos.xy + uOffset;
  float obvAniso = 0.0;
  float obvCoat = 0.0;
  vec4 obvFr;
  vec2 obvFz = obvFrost(obvP, obvFr);
  diffuseColor.rgb = mix(diffuseColor.rgb, obvIce(obvFr), obvFz.x);
  metalnessFactor = mix(metalnessFactor, 0.0, obvFz.x);
  roughnessFactor = mix(roughnessFactor, 0.34, obvFz.x);
`;function Ze(e,t,n,r){let i=[],a=[[e/2-n,t/2-n,0],[-e/2+n,t/2-n,90],[-e/2+n,-t/2+n,180],[e/2-n,-t/2+n,270]];for(let[e,t,o]of a)for(let a=0;a<=r;a++){let s=(o+90*a/r)*Math.PI/180;i.push([e+n*Math.cos(s),t+n*Math.sin(s),Math.cos(s),Math.sin(s)])}return i}function Qe(e,t,n,r){let{W:a,H:o,R:s,EI:c}=K,l=Ze(a-2*c,o-2*c,s-c,n),u=l.map(([e,t])=>new C(e,t)),d=v.triangulateShape(u,[]),f=[],p=[],m=[],h=[];for(let[n,i]of l)f.push(n,i,e),p.push(0,0,t),m.push(r?(a/2-n)/a:(n+a/2)/a,(i+o/2)/o);for(let[e,n,r]of d){let i=u[e],a=u[n],o=u[r];(a.x-i.x)*(o.y-i.y)-(a.y-i.y)*(o.x-i.x)>=0==t>0?h.push(e,n,r):h.push(e,r,n)}let g=new y;return g.setAttribute(`position`,new i(f,3)),g.setAttribute(`normal`,new i(p,3)),g.setAttribute(`uv`,new i(m,2)),g.setIndex(h),g.computeBoundingSphere(),g}function $e(e,t){let{W:n,H:r,T:i,R:a,EI:o}=K,s=i/2,c=oe([[-o,s],[-.0026,s],[0,s-.0026],[0,-s+.0026],[-.0026,-s],[-o,-s]],[0,.0011,.0011,.0011,.0011,0],{arcStep:t}),l=Ze(n,r,a,e);l.push(l[0]);let u=c.length,d=l.length,f=new Float32Array(u*d*3),p=new Float32Array(u*d*3),m=new Float32Array(u*d*2),h=0,g=0;for(let e=0;e<u;e++){let t=c[e],n=-t.ty,r=t.tx;for(let i=0;i<d;i++){let[a,o,s,c]=l[i];f[h]=a+s*t.x,f[h+1]=o+c*t.x,f[h+2]=t.y,p[h]=s*n,p[h+1]=c*n,p[h+2]=r,h+=3,m[g++]=i/(d-1),m[g++]=e/(u-1)}}let _=[];for(let e=0;e<u-1;e++)for(let t=0;t<d-1;t++){let n=e*d+t,r=(e+1)*d+t,i=(e+1)*d+t+1,a=e*d+t+1;_.push(n,r,i,n,i,a)}let v=new y;return v.setAttribute(`position`,new k(f,3)),v.setAttribute(`normal`,new k(p,3)),v.setAttribute(`uv`,new k(m,2)),v.setIndex(_),v.computeBoundingSphere(),v}function et(e,t){return e.font=t.replace(/\d+(\.\d+)?px/,`100px`),e.measureText(`H`).actualBoundingBoxAscent/100||.71}function J(e,t,n,{x:r,y:i,cap:a,weight:o=700,family:s=be,track:c=0,align:l=`left`,rot:u=0}){let d=`${o} 100px ${s}`,f=a*t/et(e,d);e.font=`${o} ${f}px ${s}`;let p=[...n],m=c*f,h=p.map(t=>e.measureText(t).width),g=h.reduce((e,t)=>e+t,0)+m*(p.length-1);e.save(),e.translate(r,i),e.rotate(u);let _=l===`center`?-g/2:l===`right`?-g:0;return p.forEach((t,n)=>{e.fillText(t,_,0),_+=h[n]+m}),e.restore(),g/t}function tt(e,t,n,r){let i=e=>(e+K.W/2)*r,a=e=>(K.H/2-e)*r;e.fillStyle=`#fff`,e.strokeStyle=`#fff`,ye(e,_e({size:.105,step:3}).map(e=>({outer:e.outer.map(([e,t])=>[e-.315,t+.6]),holes:(e.holes||[]).map(e=>e.map(([e,t])=>[e-.315,t+.6]))})),(e,t)=>[i(e),a(t)]),e.lineCap=`round`,e.lineWidth=.0085*r;for(let t=0;t<4;t++){let n=(.016+t*.0165)*r;e.beginPath(),e.arc(i(-.065),a(q.y),n,-.72,.72),e.stroke()}let o=[.285,.565];e.lineWidth=Math.max(1,.0011*r);for(let t=0;t<24;t++){let n=t/24*Math.PI*2;e.beginPath(),e.arc(i(o[0]+Math.cos(n)*.043),a(o[1]+Math.sin(n)*.043),.072*r,0,Math.PI*2),e.stroke()}e.lineWidth=Math.max(1,.0022*r),e.beginPath(),e.arc(i(o[0]),a(o[1]),.128*r,0,Math.PI*2),e.stroke(),J(e,r,`OBVERSE`,{x:i(.405),y:a(-.64),cap:.066,weight:800,track:.02,rot:-Math.PI/2}),J(e,r,`DEBIT`,{x:i(-.37),y:a(-.505),cap:.021,weight:700,track:.2});for(let t=0;t<4;t++)e.beginPath(),e.arc(i(-.361+t*.026),a(-.603),.0075*r,0,Math.PI*2),e.fill();J(e,r,`4821`,{x:i(-.245),y:a(-.62),cap:.034,weight:500,family:xe,track:.04})}function nt(e,t,n,r,i){let a=e=>(e+K.W/2)*r,o=e=>(K.H/2-e)*r;i.fillStyle=`#fff`,i.fillRect(0,o(.555),t,(.555-.4)*r),e.fillStyle=`#fff`,e.strokeStyle=`#fff`,J(e,r,`YOUR NAME`,{x:a(-.37),y:o(.2),cap:.03,weight:600,track:.14});let s=(t,n)=>{for(let i=0;i<4;i++)e.beginPath(),e.arc(a(t+.008+i*.024),o(n+.017),.0068*r,0,Math.PI*2),e.fill()},c=-.37;c+=J(e,r,`4821`,{x:a(c),y:o(.06),cap:.036,weight:500,family:xe,track:.04})+.032,s(c,.06),c+=.11,s(c,.06),c+=.11,J(e,r,`7730`,{x:a(c),y:o(.06),cap:.036,weight:500,family:xe,track:.04}),J(e,r,`VALID THRU`,{x:a(-.37),y:o(-.05),cap:.015,weight:600,track:.2}),J(e,r,`11/30`,{x:a(-.37),y:o(-.105),cap:.03,weight:500,family:xe,track:.06}),e.lineWidth=Math.max(1,.0014*r);for(let t=0;t<4;t++)e.beginPath(),e.moveTo(a(-.37),o(-.4-t*.022)),e.lineTo(a(t===3?.02:.12),o(-.4-t*.022)),e.stroke();J(e,r,`OBVERSE CONCEPT CARD`,{x:a(-.37),y:o(-.52),cap:.0125,weight:600,track:.22}),J(e,r,`ILLUSTRATIVE, NOT A PAYMENT CARD`,{x:a(-.37),y:o(-.55),cap:.0125,weight:600,track:.22}),ye(e,_e({size:.13,step:3}).map(e=>({outer:e.outer.map(([e,t])=>[e+.3,t-.575]),holes:(e.holes||[]).map(e=>e.map(([e,t])=>[e+.3,t-.575]))})),(e,t)=>[a(e),o(t)])}function rt(e,t,n){let r=n/K.H,i=U(t,n),a=U(t,n);for(let e of[i,a])e.ctx.fillStyle=`#000`,e.ctx.fillRect(0,0,t,n);e(i.ctx,t,n,r,a.ctx);let o=Te(i.ctx,t,n,0),s=Te(a.ctx,t,n,0),c=Ee(o,t,n,1,2),l=new Float32Array(t*n);for(let e=0;e<l.length;e++)l[e]=1-c[e]-s[e]*.15;let u=Oe(l,t,n,2.8),d=ke(t,n,c,s,null,null);return{normal:W(u,t,n),mask:W(d,t,n)}}function it(e){let t=e,n=Math.round(e*q.h/q.w),r=t/q.w,{ctx:i}=U(t,n);i.fillStyle=`#000`,i.fillRect(0,0,t,n),i.strokeStyle=`#fff`,i.lineWidth=.0036*r,i.lineCap=`butt`;let a=e=>(e+q.w/2)*r,o=e=>(q.h/2-e)*r,s=(e,t,n,r)=>{i.beginPath(),i.moveTo(a(e),o(t)),i.lineTo(a(n),o(r)),i.stroke()},c=.026;s(-.026,q.h/2,-.026,.034),s(-.026,-.034,-.026,-q.h/2),s(c,q.h/2,c,.034),s(c,-.034,c,-q.h/2);for(let e of[1,-1])s(-q.w/2,e*.031,-.026,e*.031),s(c,e*.031,q.w/2,e*.031);i.beginPath(),i.roundRect(a(-.026),o(.034),c*2*r,.068*r,.012*r),i.stroke(),s(-.012,0,.012,0);let l=Ee(Te(i,t,n,0),t,n,1,2),u=Oe(l.map(e=>1-e),t,n,1.6),d=new Uint8Array(t*n*4),f=new Uint8Array(t*n*4);for(let e=0,t=0;e<l.length;e++,t+=4){let n=l[e],r=255-n*170;d[t]=r,d[t+1]=r,d[t+2]=r,d[t+3]=255,f[t]=255,f[t+1]=(.3+n*.4)*255,f[t+2]=255,f[t+3]=255}return{normal:W(u,t,n),color:W(d,t,n,{srgb:!0}),orm:W(f,t,n)}}function at({level:e,grain:t,frost:n,bag:r}){let i=e!==`low`,{W:o,H:s,T:l}=K,u=new a;u.name=`obv-card`;let d=Array.from({length:6},()=>new N),p=Array.from({length:6},()=>new N);He(`graphite`,d),He(`graphite`,p);let m={uFinA:{value:d},uFinB:{value:p},uSweep:{value:-10},uSweepLight:{value:0},uGlow:{value:0},uGlowColor:{value:new M(`#9FB0FF`)},uFrostTex:{value:n},uFrost:{value:0},uFrostRep:{value:1.9}},h=t,g=i?2048:1024,_=Math.round(g*o/s),v=rt(tt,_,g),y=rt(nt,_,g);for(let e of[v.normal,v.mask,y.normal,y.mask])r.add(e);let b=e=>{let t={...m,uMask:{value:e.mask},uGrain:{value:h},uGrainRep:{value:new C(2.6,2.2)},uOffset:{value:new C(0,0)}},n=new ee({color:`#ffffff`,metalness:1,roughness:.3,normalMap:e.normal,anisotropy:1,anisotropyRotation:Math.PI/2});return r.add(Ae(n,{key:`obv-card-face`,uniforms:t,vert:Ue,frag:{pars:We+`
uniform sampler2D uMask;
uniform sampler2D uGrain;
uniform vec2 uGrainRep;`,after:{metalnessmap_fragment:Ge,lights_physical_fragment:qe,emissivemap_fragment:Je},replace:{normal_fragment_maps:Ke}}}))},x=b(v),S=b(y),w=r.add(Ae(new c({color:`#ffffff`,metalness:1,roughness:.2}),{key:`obv-card-edge`,uniforms:{...m,uOffset:{value:new C(0,0)}},vert:Ue,frag:{pars:We,after:{metalnessmap_fragment:Ye,lights_physical_fragment:`#ifdef USE_CLEARCOAT
material.clearcoat = saturate(obvCoat * (1.0 - obvFz.x));
#endif`,emissivemap_fragment:Je}}})),T=i?24:12,D=[r.add(Qe(l/2,1,T,!1)),r.add(Qe(-l/2,-1,T,!0)),r.add($e(T,i?Math.PI/10:Math.PI/6))],O=(e,t)=>{let n=new f(e,t);return n.castShadow=!0,u.add(n),n};O(D[0],x),O(D[1],S),O(D[2],w);let k=it(i?512:256);for(let e of Object.values(k))r.add(e),e.repeat.set(1/q.w,1/q.h),e.offset.set(.5,.5);let A={...m,uOffset:{value:new C(0,0)}},j=(e,t)=>r.add(Ae(e,{key:t,uniforms:A,vert:Ue,frag:{pars:We,after:{metalnessmap_fragment:Xe,emissivemap_fragment:Je}}})),P=j(new ee({color:`#E8CC8C`,metalness:1,roughness:1,map:k.color,normalMap:k.normal,roughnessMap:k.orm,metalnessMap:k.orm}),`obv-card-chip`),F=j(new ee({color:`#E8CC8C`,metalness:1,roughness:.16}),`obv-card-chip`),I=r.add(de([{outer:Ze(q.w,q.h,q.r,i?8:4).map(([e,t])=>[e,t])}],{z0:l/2,height:q.lift,bevel:7e-4,steps:i?3:2,sink:6e-4}));I.translate(q.x,q.y,0),O(I,[P,F]);let L=[x,S,w,P,F],R=`graphite`,z=-1,te=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,ne=()=>{He(R,d),He(R,p),m.uSweep.value=-10,m.uSweepLight.value=0,z=-1},re={root:u,width:o,height:s,thickness:l,materials:L,finish:R,anchors:{chip:new E(q.x,q.y,l/2+q.lift),contactless:new E(-.04,q.y,l/2),number:new E(-.27,-.6,l/2),mark:new E(-.315,.6,l/2),edge:new E(o/2,0,0)},setFinish(e,{instant:t=!1}={}){if(!Ve[e])return;if(z>=0&&ne(),e===R){re.finish=e;return}let n=R;if(R=e,re.finish=e,t){ne();return}He(n,d),He(e,p),z=0,m.uSweep.value=-.95},set({frost:e,glow:t}={}){e!==void 0&&(m.uFrost.value=Math.min(1,Math.max(0,e))),t!==void 0&&(m.uGlow.value=t)},setEnvIntensity(e){for(let t of L)t.envMapIntensity=e},update(e=0){if(z<0)return;z+=e/.9;let t=Math.min(1,z);m.uSweep.value=-.95+1.9*te(t),m.uSweepLight.value=Math.sin(Math.PI*t),z>=1&&ne()},triangles(){let e=0;return u.traverse(t=>{t.isMesh&&(e+=t.geometry.index.count/3)}),e},dispose(){}};return re}var ot={pars:`attribute vec2 obvReed;
varying vec2 vObvReed;
varying vec3 vObvT;`,main:`
    vObvReed = obvReed;
    vec3 obvTan = vec3(-transformed.y, transformed.x, 0.0) + vec3(1e-6, 0.0, 0.0);
    #ifdef USE_INSTANCING
      obvTan = mat3(instanceMatrix) * obvTan;
    #endif
    vObvT = normalize(normalMatrix * obvTan);
  `},st=te.lights_fragment_begin.replace(`i < NUM_DIR_LIGHTS;`,`i < 1;`),ct=`
  {
    float obvFade = smoothstep(0.22, 0.5, fwidth(vObvReed.x));
    float obvS = clamp(sin(6.2831853 * vObvReed.x) * 1.6, -1.0, 1.0);
    normal = normalize(normal + vObvT * (obvS * 0.42 * vObvReed.y * (1.0 - obvFade)));
    roughnessFactor = mix(roughnessFactor, 0.42, vObvReed.y * obvFade);
  }
`;function lt(e){let t=U(e,e),n=U(e,e),r=e/2,i=(e,t)=>[r+e/G.R*r,r-t/G.R*r];t.ctx.fillStyle=`#D6B26E`,t.ctx.fillRect(0,0,e,e),n.ctx.fillStyle=`rgb(0, 51, 255)`,n.ctx.fillRect(0,0,e,e);let a=G.RIM_IN/G.R*r;t.ctx.fillStyle=`#20252F`,t.ctx.beginPath(),t.ctx.arc(r,r,a,0,Math.PI*2),t.ctx.fill(),n.ctx.fillStyle=`rgb(0, 56, 140)`,n.ctx.beginPath(),n.ctx.arc(r,r,a,0,Math.PI*2),n.ctx.fill(),t.ctx.strokeStyle=`#D6B26E`,t.ctx.lineWidth=Math.max(1,.008/G.R*r),t.ctx.beginPath(),t.ctx.arc(r,r,.349/G.R*r,0,Math.PI*2),t.ctx.stroke(),t.ctx.fillStyle=`#D6B26E`,ye(t.ctx,me({step:4}),i),n.ctx.fillStyle=`rgb(0, 51, 255)`,n.ctx.strokeStyle=`rgb(0, 51, 255)`,n.ctx.lineWidth=t.ctx.lineWidth,n.ctx.beginPath(),n.ctx.arc(r,r,.349/G.R*r,0,Math.PI*2),n.ctx.stroke(),ye(n.ctx,me({step:4}),i);let s=(e,t)=>{let n=new L(e);return n.colorSpace=t?P:``,n.anisotropy=8,n.minFilter=o,n};return{map:s(t.c,!0),orm:s(n.c,!1)}}function ut({level:e,bag:t}){let n=e!==`low`,{R:r,H:i,FZ:a,RIM_IN:o}=G,s=oe([[0,a],[o,a],[.4395,i],[.4885,i],[r,.0385],[r,-.0385],[.4885,-i],[0,-i]],[0,.0022,.0045,.004,.0035,.0035,.004,0],{arcStep:Math.PI,minSteps:1}),l=n?32:24,u=n?160:120,d=t.add(le(s,{segments:l,seam:!0,uv:(e,t)=>{let n=Math.min(e.x,r)/r;return[.5+.5*n*Math.cos(t),.5+.5*n*Math.sin(t)]}})),f=l+1,p=new Float32Array(s.length*f*2);s.forEach((e,t)=>{let n=+(e.x>.497&&Math.abs(e.y)<.0388);for(let e=0;e<f;e++)p[(t*f+e)*2]=e/l*u,p[(t*f+e)*2+1]=n}),d.setAttribute(`obvReed`,new k(p,2));let{map:m,orm:h}=lt(n?256:128);return t.add(m),t.add(h),{geometry:d,material:t.add(Ae(new c({map:m,roughnessMap:h,metalnessMap:h,metalness:1,roughness:1}),{key:`obv-stack-coin-2`,vert:ot,frag:{pars:`varying vec2 vObvReed;
varying vec3 vObvT;`,after:{normal_fragment_maps:ct},replace:{lights_fragment_begin:st}}}))}}var dt=e=>e-Math.floor(e),ft=e=>1-2*Math.abs(dt(e)-.5);function pt(e=256,t=8){let n=new Float32Array(e*e);for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=(i+.5)/e*t,o=(r+.5)/e*t,s=ft(a+o),c=ft(a-o);n[r*e+i]=Math.min(s,c,.86)}return W(Oe(n,e,e,.62/(2*t/e),!0),e,e,{wrap:!0})}function Y(e,t){let n=Me(t);return Float32Array.from({length:e},()=>n())}function mt(e,t){let n=t.length,r=Math.floor(e),i=e-r,a=t[(r%n+n)%n],o=t[((r+1)%n+n)%n],s=i*i*(3-2*i);return a+(o-a)*s}function ht(e=256,t=1024,n=7){let r=Y(t,n),i=Y(t/4,n+1),a=Y(t/16,n+2),o=Y(64,n+3),s=new Float32Array(e*t);for(let n=0;n<t;n++)for(let t=0;t<e;t++){let c=mt(t/e*8+n*.37,o)*1.6,l=n+c,u=mt(l,r)*.55+mt(l/4,i)*.3+mt(l/16,a)*.15;s[n*e+t]=u}let c=Oe(s,e,t,.9,!0);for(let n=0,r=2;n<e*t;n++,r+=4)c[r+1]=Math.max(0,Math.min(255,s[n]*255));return W(c,e,t,{wrap:!0})}function gt(e=512,t=60,n=11){let r=Me(n),i=t,a=new Float32Array(i*i),o=new Float32Array(i*i),s=new Float32Array(i*i),c=new Float32Array(i*i),l=new Float32Array(i*i);for(let e=0;e<i*i;e++){a[e]=r(),o[e]=r();let t=r()*Math.PI*2,n=.25+r()*.45;s[e]=Math.cos(t)*n,c[e]=Math.sin(t)*n,l[e]=r()<.18?.6+r()*.4:r()*.25}let u=[Y(256,n+5),Y(1024,n+6),Y(4096,n+7)],d=(e,t,n,r)=>{let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=(e,t)=>r[(t%n+n)%n*n+(e%n+n)%n],l=o*o*(3-2*o),u=s*s*(3-2*s),d=c(i,a)+(c(i+1,a)-c(i,a))*l;return d+(c(i,a+1)+(c(i+1,a+1)-c(i,a+1))*l-d)*u},f=Y(16,n+9),p=new Uint8Array(e*e*4);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=(n+.5)/e,m=(t+.5)/e,h=d(r*4,m*4,4,f)*Math.PI*2.5,g=Math.cos(h),_=Math.sin(h),v=r*i,y=m*i,b=Math.floor(v),x=Math.floor(y),S=99,C=99,w=0;for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++){let n=((b+t)%i+i)%i,r=((x+e)%i+i)%i*i+n,s=b+t+a[r]-v,c=x+e+o[r]-y,l=s*g+c*_,u=-s*_+c*g,d=l*l*.14+u*u;d<S?(C=S,S=d,w=r):d<C&&(C=d)}let T=Math.sqrt(C)-Math.sqrt(S),E=Math.max(0,1-T/.12),D=d(r*16,m*16,16,u[0])*.5+d(r*32,m*32,32,u[1])*.3+d(r*64,m*64,64,u[2])*.2,O=d(r*16+3.7,m*16+1.3,16,u[0]),k=s[w]*.55*(1-E*.6),A=-_*k+c[w]*.12,j=g*k+s[w]*.12,M=(t*e+n)*4;p[M]=D*255,p[M+1]=(A*.5+.5)*255,p[M+2]=(j*.5+.5)*255,p[M+3]=Math.min(1,O*.55+l[w]*.3+E*.25)*255}return W(p,e,e,{wrap:!0})}async function _t({level:e=`high`}={}){let t=e===`low`?`low`:`high`,n=t===`high`;await Ce();let r=performance.now(),i=new je,a=i.add(pt(n?256:128,8)),o=i.add(ht(n?256:128,n?1024:512)),s=i.add(gt(n?512:256,n?60:36)),c=Be(`usd`,{level:t,knurl:a,bag:i});await we();let l=Be(`eur`,{level:t,knurl:a,bag:i});await we();let u=at({level:t,grain:o,frost:s,bag:i}),d=performance.now()-r,f={},p=null,m=1,h=()=>[...u.materials,...c.materials,...l.materials,...Object.values(f).map(e=>e.material)];return{level:t,card:u,usd:c,eur:l,stats:{buildMs:Math.round(d)},makeStackCoin(e=t){let n=e===`low`||t===`low`?`low`:`high`;return f[n]||(f[n]=ut({level:n,bag:i}),f[n].material.envMap=p,f[n].material.envMapIntensity=m),{geometry:f[n].geometry,material:f[n].material}},setEnv(e,t=1){p=e||null,m=t;for(let e of h())e.envMap=p,e.envMapIntensity=t;c.setEnvIntensity(t),l.setEnvIntensity(t),u.setEnvIntensity(t)},update(e=0){u.update(e),c.update(e),l.update(e)},triangles(){return{card:u.triangles(),usd:c.triangles(),eur:l.triangles()}},dispose(){u.dispose(),c.dispose(),l.dispose(),i.dispose();for(let e of Object.keys(f))delete f[e]}}}var vt=Object.assign({"../objects/studio.js":()=>e(()=>import(`./studio-BVFEJoAA.js`),__vite__mapDeps([0,1,2]))}),yt=`
  precision highp float;
  varying vec2 vUv;
  uniform float uDark;
  ${ae}

  // a soft rounded rectangle light seen from the centre: c = its direction, hs = half sizes in
  // tangent units, soft = edge softness
  float panel(vec3 d, vec3 c, vec3 upHint, vec2 hs, float soft) {
    float k = dot(d, c);
    if (k <= 0.0) return 0.0;
    vec3 t1 = normalize(cross(upHint, c));
    vec3 t2 = cross(c, t1);
    vec2 p = vec2(dot(d, t1), dot(d, t2)) / k;
    vec2 q = abs(p) - hs + soft;
    float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - soft;
    return 1.0 - smoothstep(-soft * 0.6, soft * 0.6, sd);
  }

  void main() {
    float lon = (vUv.x - 0.5) * 2.0 * PI;
    float lat = (vUv.y - 0.5) * PI;
    vec3 d = vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon));
    vec3 Y = vec3(0.0, 1.0, 0.0);

    // ---------------- studio (on paper) ----------------
    // the paper below and around (warm, bright), a softer grey above
    vec3 paper = vec3(0.78, 0.74, 0.68);
    vec3 ceil = vec3(0.16, 0.16, 0.17);
    vec3 st = mix(paper * 0.55, ceil, smoothstep(-0.25, 0.55, d.y));
    // a dark band round the horizon behind the objects so the edges and bevels catch contrast
    st *= 1.0 - 0.6 * smoothstep(0.35, -0.2, d.z) * (1.0 - smoothstep(0.0, 0.5, abs(d.y)));
    // black flags between the sources
    st *= 1.0 - 0.92 * panel(d, normalize(vec3(0.38, 0.12, 0.92)), Y, vec2(0.09, 0.9), 0.05);
    st *= 1.0 - 0.9 * panel(d, normalize(vec3(-0.9, 0.05, 0.42)), Y, vec2(0.16, 0.9), 0.08);
    // the lights
    st += vec3(1.0, 0.98, 0.95) * 3.2 * panel(d, normalize(vec3(0.0, 0.94, 0.34)), vec3(0.0, 0.0, -1.0), vec2(0.55, 0.32), 0.12);
    st += vec3(1.0, 0.96, 0.9) * 7.0 * panel(d, normalize(vec3(-0.55, 0.42, 0.72)), Y, vec2(0.22, 0.34), 0.07);
    st += vec3(0.95, 0.97, 1.0) * 4.0 * panel(d, normalize(vec3(0.74, 0.16, 0.62)), Y, vec2(0.04, 0.62), 0.02);
    st += vec3(1.0) * 1.6 * panel(d, normalize(vec3(0.05, 0.08, 1.0)), Y, vec2(0.7, 0.05), 0.03);
    st += vec3(1.0, 0.95, 0.88) * 5.0 * panel(d, normalize(vec3(0.82, 0.28, -0.5)), Y, vec2(0.05, 0.7), 0.02);
    st += vec3(0.9, 0.94, 1.0) * 3.5 * panel(d, normalize(vec3(-0.8, 0.3, -0.52)), Y, vec2(0.05, 0.6), 0.02);

    // ---------------- vault (dark bands) ----------------
    vec3 va = vec3(0.004, 0.0045, 0.006);
    va += vec3(0.02, 0.022, 0.03) * smoothstep(-0.2, 0.6, d.y);
    va += vec3(0.16, 0.22, 1.0) * 5.5 * panel(d, normalize(vec3(-0.86, 0.18, -0.46)), Y, vec2(0.05, 0.75), 0.03);
    va += vec3(0.1, 0.13, 0.7) * 1.4 * panel(d, normalize(vec3(-0.7, 0.1, 0.7)), Y, vec2(0.18, 0.4), 0.1);
    va += vec3(1.0, 0.74, 0.42) * 4.6 * panel(d, normalize(vec3(0.84, 0.24, -0.48)), Y, vec2(0.05, 0.7), 0.03);
    va += vec3(1.0, 0.8, 0.55) * 1.1 * panel(d, normalize(vec3(0.6, 0.35, 0.72)), Y, vec2(0.2, 0.3), 0.1);
    va += vec3(0.8, 0.84, 0.95) * 0.9 * panel(d, normalize(vec3(0.0, 0.94, 0.34)), vec3(0.0, 0.0, -1.0), vec2(0.45, 0.28), 0.12);
    va += vec3(0.7, 0.74, 0.85) * 0.35 * panel(d, normalize(vec3(-0.2, 0.15, 0.97)), Y, vec2(0.5, 0.35), 0.15);

    gl_FragColor = vec4(mix(st, va, uDark), 1.0);
  }
`,bt=class{constructor(e,t,{size:n=512}={}){this.renderer=e,this.fs=t,this.size=n,this.rt=this.makeRT(n),this.mat=B(yt,{uDark:{value:0}}),this.pmrem=new re(e),this.cubeUV=null,this.last=null,this.ext=null,this.extOwned=[],this.ready=this.loadExternal()}async loadExternal(){let e=vt[`../objects/studio.js`];if(e)try{let t=await e(),n=t.createStudioEnvironment||t.default;if(typeof n!=`function`)return;let r=async e=>{let t=n(this.renderer,e,{size:this.size});return t&&typeof t.then==`function`&&(t=await t),t?(this.extOwned.push(t),t.isTexture?t:t.texture||null):null},i=await r(`studio`),a=await r(`vault`);i&&(this.ext={studio:i,vault:a||i})}catch(e){console.warn(`[obverse] objects/studio.js failed, using the engine studio`,e)}}makeRT(e){return new D(e,e/2,{type:u,depthBuffer:!1,magFilter:d,minFilter:d,generateMipmaps:!1,colorSpace:l})}update(e){let t=this._out||={texture:null,gain:1};if(this.ext)return t.texture=e<.5?this.ext.studio:this.ext.vault,t.gain=.35+.65*Math.min(1,Math.abs(e-.5)*2.2+0),t;if(this.last===null||Math.abs(this.last-e)>.012||e!==this.last&&(e===0||e===1)){this.last=e;let t=this.renderer,n=t.getRenderTarget();this.mat.uniforms.uDark.value=e,this.fs.render(t,this.mat,this.rt),this.rt.texture.mapping=303,this.cubeUV?this.pmrem.fromEquirectangular(this.rt.texture,this.cubeUV):this.cubeUV=this.pmrem.fromEquirectangular(this.rt.texture),t.setRenderTarget(n)}return t.texture=this.cubeUV.texture,t.gain=1,t}invalidate(){this.last=null}dispose(){this.rt.dispose(),this.cubeUV?.dispose(),this.pmrem.dispose(),this.mat.dispose();for(let e of this.extOwned)try{typeof e.dispose==`function`?e.dispose():e.texture?.dispose?.()}catch{}}},xt=`
  vec3 down13(sampler2D t, vec2 uv, vec2 tx, bool karis) {
    vec3 a = texture(t, uv + tx * vec2(-2.0, 2.0)).rgb;
    vec3 b = texture(t, uv + tx * vec2(0.0, 2.0)).rgb;
    vec3 c = texture(t, uv + tx * vec2(2.0, 2.0)).rgb;
    vec3 d = texture(t, uv + tx * vec2(-2.0, 0.0)).rgb;
    vec3 e = texture(t, uv).rgb;
    vec3 f = texture(t, uv + tx * vec2(2.0, 0.0)).rgb;
    vec3 g = texture(t, uv + tx * vec2(-2.0, -2.0)).rgb;
    vec3 h = texture(t, uv + tx * vec2(0.0, -2.0)).rgb;
    vec3 i = texture(t, uv + tx * vec2(2.0, -2.0)).rgb;
    vec3 j = texture(t, uv + tx * vec2(-1.0, 1.0)).rgb;
    vec3 k = texture(t, uv + tx * vec2(1.0, 1.0)).rgb;
    vec3 l = texture(t, uv + tx * vec2(-1.0, -1.0)).rgb;
    vec3 m = texture(t, uv + tx * vec2(1.0, -1.0)).rgb;
    if (karis) {
      vec3 g0 = (j + k + l + m) * 0.25, g1 = (a + b + d + e) * 0.25, g2 = (b + c + e + f) * 0.25, g3 = (d + e + g + h) * 0.25, g4 = (e + f + h + i) * 0.25;
      float w0 = 1.0 / (1.0 + luma(g0)), w1 = 1.0 / (1.0 + luma(g1)), w2 = 1.0 / (1.0 + luma(g2)), w3 = 1.0 / (1.0 + luma(g3)), w4 = 1.0 / (1.0 + luma(g4));
      w0 *= 0.5; w1 *= 0.125; w2 *= 0.125; w3 *= 0.125; w4 *= 0.125;
      return (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
    }
    return e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  }
`,St=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  uniform float uThreshold, uKnee;
  ${ae}
  ${xt}
  void main() {
    vec3 c = down13(tSrc, vUv, uTexel, true);
    float br = max(max(c.r, c.g), c.b);
    float rq = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    rq = rq * rq / (4.0 * uKnee + 1e-4);
    float contrib = max(rq, br - uThreshold) / max(br, 1e-4);
    gl_FragColor = vec4(min(c * contrib, vec3(48.0)), 1.0);
  }
`,Ct=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  ${ae}
  ${xt}
  void main() { gl_FragColor = vec4(down13(tSrc, vUv, uTexel, false), 1.0); }
`,wt=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  uniform float uScatter;
  void main() {
    vec2 t = uTexel;
    vec3 c = texture(tSrc, vUv).rgb * 4.0;
    c += (texture(tSrc, vUv + vec2(t.x, 0.0)).rgb + texture(tSrc, vUv - vec2(t.x, 0.0)).rgb + texture(tSrc, vUv + vec2(0.0, t.y)).rgb + texture(tSrc, vUv - vec2(0.0, t.y)).rgb) * 2.0;
    c += texture(tSrc, vUv + t).rgb + texture(tSrc, vUv - t).rgb + texture(tSrc, vUv + vec2(t.x, -t.y)).rgb + texture(tSrc, vUv + vec2(-t.x, t.y)).rgb;
    gl_FragColor = vec4(c / 16.0 * uScatter, 1.0);
  }
`,Tt=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tColor, tBloom;
  uniform float uBloom, uTone;
  ${ae}
  void main() {
    vec3 c = texture(tColor, vUv).rgb + texture(tBloom, vUv).rgb * uBloom;
    vec3 s = toSRGB(toneMap(c, uTone));
    s += (hash12(gl_FragCoord.xy * 1.37 + 17.0) - 0.5) / 255.0;
    gl_FragColor = vec4(clamp(s, 0.0, 1.0), 1.0);
  }
`,Et=class{constructor(e){this.fs=e,this.levels=[],this.pre=B(St,{tSrc:{value:null},uTexel:{value:new C},uThreshold:{value:.9},uKnee:{value:.55}}),this.down=B(Ct,{tSrc:{value:null},uTexel:{value:new C}}),this.up=B(wt,{tSrc:{value:null},uTexel:{value:new C},uScatter:{value:.82}},{blending:5,blendEquation:100,blendSrc:201,blendDst:201,transparent:!0}),this.final=B(Tt,{tColor:{value:null},tBloom:{value:null},uBloom:{value:.08},uTone:{value:1}})}setSize(e,t,n=5){for(let e of this.levels)e.dispose();this.levels=[];let r=Math.max(1,Math.round(e/2)),i=Math.max(1,Math.round(t/2));for(let e=0;e<n;e++)this.levels.push(new D(r,i,{type:u,depthBuffer:!1,magFilter:d,minFilter:d,generateMipmaps:!1,wrapS:x,wrapT:x})),r=Math.max(1,Math.round(r/2)),i=Math.max(1,Math.round(i/2))}bloom(e,t,n,r){let i=this.levels;this.pre.uniforms.tSrc.value=t,this.pre.uniforms.uTexel.value.set(1/n,1/r),this.fs.render(e,this.pre,i[0]);for(let t=1;t<i.length;t++)this.down.uniforms.tSrc.value=i[t-1].texture,this.down.uniforms.uTexel.value.set(1/i[t-1].width,1/i[t-1].height),this.fs.render(e,this.down,i[t]);for(let t=i.length-1;t>0;t--)this.up.uniforms.tSrc.value=i[t].texture,this.up.uniforms.uTexel.value.set(1/i[t].width,1/i[t].height),this.fs.render(e,this.up,i[t-1],!1);return i[0].texture}dispose(){for(let e of this.levels)e.dispose();this.pre.dispose(),this.down.dispose(),this.up.dispose(),this.final.dispose()}},Dt=`
  uniform vec3 uL;     // toward the light, world
  uniform vec4 uPlane; // n.xyz, d: the receiving plane n.p = d
  void main() {
    vec4 p = vec4(position, 1.0);
    #ifdef USE_INSTANCING
      p = instanceMatrix * p;
    #endif
    vec4 w = modelMatrix * p;
    float dist = dot(uPlane.xyz, w.xyz) - uPlane.w;
    float den = max(dot(uPlane.xyz, uL), 0.05);
    w.xyz -= uL * (max(dist, 0.0) / den);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,Ot=`
  uniform vec4 uCh;
  void main() { gl_FragColor = uCh; }
`,kt=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tSrc;
  uniform vec2 uDir;   // one texel along the blur axis
  uniform vec4 uSigma; // per channel, texels
  void main() {
    vec4 acc = vec4(0.0);
    float wsum = 0.0;
    vec4 st = uSigma / 3.0;
    for (int i = -9; i <= 9; i++) {
      float fi = float(i);
      float w = exp(-0.5 * fi * fi / 9.0);
      vec4 o = fi * st;
      acc.r += texture(tSrc, vUv + uDir * o.r).r * w;
      acc.g += texture(tSrc, vUv + uDir * o.g).g * w;
      acc.b += texture(tSrc, vUv + uDir * o.b).b * w;
      acc.a += texture(tSrc, vUv + uDir * o.a).a * w;
      wsum += w;
    }
    gl_FragColor = acc / wsum;
  }
`,At=[new N(1,0,0,0),new N(0,1,0,0),new N(0,0,1,0),new N(0,0,0,1)],jt=class{constructor(e){this.fs=e,this.mats=At.map(e=>new g({uniforms:{uL:{value:new E(-.22,.32,1).normalize()},uPlane:{value:new N(0,0,1,-1)},uCh:{value:e}},vertexShader:Dt,fragmentShader:Ot,side:2,depthTest:!1,depthWrite:!1,blending:5,blendEquation:104,blendSrc:201,blendDst:201,transparent:!1})),this.blur=B(kt,{tSrc:{value:null},uDir:{value:new C},uSigma:{value:new N(1,1,1,1)}}),this.rtA=null,this.rtB=null,this.rtC=null,this.w=0,this.h=0}setSize(e,t){let n=Math.max(16,Math.round(e/3)),r=Math.max(16,Math.round(t/3));if(n===this.w&&r===this.h)return;this.w=n,this.h=r,this.rtA?.dispose(),this.rtB?.dispose(),this.rtC?.dispose();let i={type:u,depthBuffer:!1,minFilter:d,magFilter:d,generateMipmaps:!1};this.rtA=new D(n,r,i),this.rtB=new D(n,r,i),this.rtC=new D(n,r,{...i,generateMipmaps:!0,minFilter:o})}get texture(){return this.rtC?.texture||null}render(e,t,n,r,i){if(!this.rtA)return;let a=t.overrideMaterial,o=e.autoClear;e.setRenderTarget(this.rtA),e.setClearColor(0,0),e.clear(!0,!1,!1),e.autoClear=!1;let s=r.map(e=>e.group?e.group.visible:!1);for(let a=0;a<r.length;a++){let o=r[a];if(!o.group||!s[a]||!o.on)continue;for(let e=0;e<r.length;e++)r[e].group&&(r[e].group.visible=e===a);let c=this.mats[a];c.uniforms.uPlane.value.copy(o.plane),c.uniforms.uL.value.copy(i),t.overrideMaterial=c,e.render(t,n)}for(let e=0;e<r.length;e++)r[e].group&&(r[e].group.visible=s[e]);t.overrideMaterial=a,e.autoClear=o,this.blur.uniforms.uSigma.value.set(r[0]?.sigma||1,r[1]?.sigma||1,r[2]?.sigma||1,r[3]?.sigma||1),this.blur.uniforms.tSrc.value=this.rtA.texture,this.blur.uniforms.uDir.value.set(1/this.w,0),this.fs.render(e,this.blur,this.rtB),this.blur.uniforms.tSrc.value=this.rtB.texture,this.blur.uniforms.uDir.value.set(0,1/this.h),this.fs.render(e,this.blur,this.rtC)}dispose(){this.rtA?.dispose(),this.rtB?.dispose(),this.rtC?.dispose();for(let e of this.mats)e.dispose();this.blur.dispose()}},X={months:12,radius:3.35,maxCoins:30,thick:.1},Mt=X.maxCoins+4;function Nt(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}var Pt=class{constructor(){this.group=new a,this.group.name=`obv-stacks`,this.mesh=null,this.level=new Float32Array(X.months),this.target=new Float32Array(X.months),this.m=new s,this.q=new I,this.p=new E,this.sv=new E,this.flat=new I().setFromAxisAngle(new E(1,0,0),-Math.PI/2),this.tmpQ=new I,this.up=new E(0,1,0),this.xAxis=new E(1,0,0),this.tq=new I,this.visible=!1}build(e){!e||!e.geometry||(this.mesh=new j(e.geometry,e.material,X.months*Mt),this.mesh.instanceMatrix.setUsage(b),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.name=`obv-stack-coins`,this.group.add(this.mesh),this.material=e.material)}setTargets(e,t,n){let r=Math.min(Math.max(Math.sqrt(Math.max(t,0)/25e3),.3),1.25),i=e*X.months;for(let e=0;e<X.months;e++){let t=(e+1)/X.months,a=Math.max(1,Math.round((3+24*t**1.15)*r)),o=Math.min(Math.max(i-e,0),1);this.target[e]=Math.min(Math.round(a*o*n),X.maxCoins)}}tallest(){let e=-1,t=.5;for(let n=0;n<X.months;n++)this.level[n]>=t&&(t=this.level[n],e=n);return e}angle(e){return(e-(X.months-1))*2*Math.PI/X.months}topLocal(e,t){let n=this.angle(e),r=Math.max(this.level[e],0);return t.set(Math.sin(n)*X.radius,Math.floor(r+.001)*X.thick,Math.cos(n)*X.radius)}update(e,t){if(!this.mesh)return;let n=!1;for(let r=0;r<X.months;r++){let i=this.target[r],a=this.level[r];if(t)this.level[r]=i;else if(a!==i){let t=Math.max(14,Math.abs(i-a)*4.5)*e;this.level[r]=Math.abs(i-a)<=t?i:a+Math.sign(i-a)*t}(this.level[r]>.001||i>0)&&(n=!0)}if(this.visible=n,this.group.visible=n,!n){this.mesh.count=0;return}let r=0,i=X.radius,a=X.thick;for(let e=0;e<X.months;e++){let t=this.level[e],n=this.target[e];if(t<=.001&&n<=0)continue;let o=this.angle(e),s=Math.sin(o)*i,c=Math.cos(o)*i,l=t<=n,u=Math.min(l?n:Math.ceil(t),Mt);for(let i=u-1;i>=0;i--){let o=1,u=0;if(l?o=Math.min(Math.max((t-i+2)/3,0),1):i>=n&&(u=Math.min(Math.max(i+1-t,0),1)),o<=0||u>=1)continue;let d=e*97+i*13,f=(Nt(d)-.5)*.045,p=(Nt(d+7)-.5)*.045,m=Math.max(1-o*o,u*u),h=(i+.5)*a+m*1.7,g=(.55+.45*Math.min(o*3,1))*(1-.5*u);this.p.set(s+f,h,c+p),this.tmpQ.setFromAxisAngle(this.up,Nt(d+3)*Math.PI*2+m*2.5),this.q.copy(this.tmpQ).multiply(this.flat),m>.001&&this.q.multiply(this.tq.setFromAxisAngle(this.xAxis,m*.9)),this.sv.set(g,g,g),this.m.compose(this.p,this.q,this.sv),this.mesh.setMatrixAt(r++,this.m)}}this.mesh.count=r,this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.mesh?.dispose()}},Ft=class{constructor(){this.doc=[],this.view=[];for(let e=0;e<4;e++)this.view.push({x0:0,y0:0,x1:0,y1:0});this.count=0}measure(){if(typeof document>`u`)return;let e=window.scrollY,t=window.scrollX,n=document.querySelectorAll(`[data-dark]`),r=[];for(let i of n){let n=i.getBoundingClientRect();n.height<=0||n.width<=0||r.push({x0:n.left+t,y0:n.top+e,x1:n.right+t,y1:n.bottom+e})}r.sort((e,t)=>e.y0-t.y0);let i=[];for(let e of r){let t=i[i.length-1];t&&e.y0<=t.y1+1&&Math.abs(e.x0-t.x0)<2&&Math.abs(e.x1-t.x1)<2?t.y1=Math.max(t.y1,e.y1):i.push({...e})}this.doc=i}update(e,t,n,r){let i=0;for(let n of this.doc){let a=n.y0-e,o=n.y1-e;if(o<=0||a>=r)continue;if(i>=4)break;let s=this.view[i++];s.x0=n.x0-t,s.x1=n.x1-t,s.y0=a,s.y1=o}return this.count=i,i}darkAt(e,t,n){let r=0;for(let i=0;i<this.count;i++){let a=this.view[i],o=Math.max(a.x0-e,0,e-a.x1),s=Math.max(a.y0-t,0,t-a.y1),c=Math.hypot(o,s),l=c<=0?1:Math.max(0,1-c/n);l>r&&(r=l)}return r*r*(3-2*r)}},It=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tScene, tShadow;
  uniform vec2 uRes;        // drawing buffer px
  uniform float uDpr;       // drawing buffer px per CSS px
  uniform float uScroll;    // CSS px
  uniform vec4 uBand[4];    // viewport CSS px: x0, y0, x1, y1 (y down)
  uniform float uBandN;
  uniform vec3 uPaper, uVault, uCobalt, uWarm; // display colours (sRGB 0..1)
  uniform vec4 uObj[3];     // CSS px: centre x, y, radius, pool weight
  uniform vec4 uShStr;      // shadow strength per channel
  uniform float uVig, uGrain, uSceneGain, uTone;
  ${ae}

  void main() {
    vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y); // buffer px, top left origin
    vec2 css = px / uDpr;
    // ---- the bands: hard edges on the device pixel grid, like the DOM's own backgrounds ----
    float band = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uBandN) break;
      vec4 r = floor(uBand[i] * uDpr + 0.5);
      if (px.x >= r.x && px.x < r.z && px.y >= r.y && px.y < r.w) band = 1.0;
    }
    vec2 q = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
    float rr = length(q);
    // ---- paper ----
    vec3 paper = uPaper * (1.0 - uVig * smoothstep(0.38, 1.25, rr));
    // the soft shadow (a core and a long tail), cool, multiplied in
    vec4 sh = texture(tShadow, vUv) * 0.7 + textureLod(tShadow, vUv, 2.5) * 0.3;
    float s = clamp(dot(sh, uShStr), 0.0, 0.8);
    paper *= vec3(1.0) - s * vec3(0.34, 0.33, 0.29);
    // ---- the vault ----
    vec3 vault = uVault * (1.0 - 0.55 * smoothstep(0.3, 1.2, rr));
    float pool = 0.0, warm = 0.0;
    for (int i = 0; i < 3; i++) {
      vec4 o = uObj[i];
      if (o.w <= 0.0) continue;
      vec2 d = (css - o.xy) / max(o.z * 2.1, 1.0);
      float k = exp(-dot(d, d) * 1.6);
      pool += o.w * k;
      vec2 d2 = (css - o.xy - vec2(o.z * 0.9, -o.z * 0.4)) / max(o.z * 1.6, 1.0);
      warm += o.w * exp(-dot(d2, d2) * 2.2);
    }
    vault += uCobalt * 0.13 * min(pool, 1.3) + uWarm * 0.035 * min(warm, 1.0);
    vec3 bg = mix(paper, vault, band);
    // fine grain, fixed to the page (it scrolls with the content), weaker in the dark
    float g = hash12(floor(vec2(css.x, css.y + uScroll) * uDpr) + 0.5) - 0.5;
    float g2 = hash12(floor(vec2(css.x, css.y + uScroll) * uDpr * 0.5) + 17.5) - 0.5;
    bg += (g * 0.65 + g2 * 0.35) * uGrain * mix(1.0, 0.45, band);
    vec3 lin = inverseToneMap(toLinear(clamp(bg, 0.0, 1.0)), uTone);
    // ---- the 3D on top (premultiplied) ----
    vec4 sc = texture(tScene, vUv);
    vec3 col = sc.rgb * uSceneGain + lin * (1.0 - sc.a);
    gl_FragColor = vec4(col, 1.0);
  }
`,Lt=e=>new E((e>>16&255)/255,(e>>8&255)/255,(e&255)/255);function Rt(){return B(It,{tScene:{value:null},tShadow:{value:null},uRes:{value:new C(1,1)},uDpr:{value:1},uScroll:{value:0},uBand:{value:[new N,new N,new N,new N]},uBandN:{value:0},uPaper:{value:Lt(15921128)},uVault:{value:Lt(855569)},uCobalt:{value:Lt(2964456)},uWarm:{value:Lt(14070382)},uObj:{value:[new N,new N,new N]},uShStr:{value:new N(.6,.6,.6,.5)},uVig:{value:.045},uGrain:{value:.022},uSceneGain:{value:1},uTone:{value:1}})}var zt=[`card`,`usd`,`eur`],Bt={card:Math.hypot(.46,.73),usd:.505,eur:.505},Vt={field:()=>e(()=>import(`./field-Dlnl5d8i.js`),__vite__mapDeps([3,1,4,5])),dust:()=>e(()=>import(`./dust-CZaN2O4S.js`),__vite__mapDeps([6,7,8,1])),sparks:()=>e(()=>import(`./sparks-BgA4eBkB.js`),__vite__mapDeps([9,7,8,1])),trails:()=>e(()=>import(`./trails-D2_DWM2r.js`),__vite__mapDeps([10,1,5])),glints:()=>e(()=>import(`./glints-Do9OokYo.js`),__vite__mapDeps([11,1,4])),skin:()=>e(()=>import(`./skin-nhzeimks.js`),__vite__mapDeps([12,1]))},Ht=Object.keys(Vt);function Ut(){if(typeof window>`u`)return Ht;let e=new URLSearchParams(window.location.search).get(`fx`);return e===null?Ht:e===`0`||e===`off`||e===`none`?[]:e.split(`,`).map(e=>e.trim()).filter(e=>Vt[e])}var Wt=class{constructor(e){this.stage=e,this.renderer=e.renderer,this.root=new a,this.root.name=`obv-fx`,e.scene.add(this.root),this.mods={},this.off=new Set,this.failed={},this.queue=[],this.prev={},this.ctx={t:0,dt:0,rm:!1,tier:e.tier,mobile:!1,W:1,H:1,pxW:1,pxH:1,dpr:1,camera:e.camera,scene:e.scene,envTex:null,dark:0,g:{},chapter:`hero`,pointer:{x:0,y:0,cx:0,cy:0,active:!1,type:`mouse`},objs:{},cluster:{pos:new E,radius:1,sx:0,sy:0,sr:0},events:[]};for(let t of zt)this.ctx.objs[t]={id:t,visible:!1,root:e.pivots[t],pos:new E,quat:new I,scale:1,radius:1,vel:new E,speed:0,spin:0,sx:0,sy:0,sr:0,svx:0,svy:0,dark:0},this.prev[t]={pos:new E,quat:new I,sx:0,sy:0,ok:!1};this.names=Ut(),this.ready=Promise.all(this.names.map(e=>this.load(e))),this.gov={age:0,sum:0,n:0,t:0,shed:!1}}governor(e){let t=this.gov;if(!(t.shed||e<=0)){if(t.age+=e,t.age<6||this.stage.tier!==`low`){t.sum=0,t.n=0,t.t=0;return}if(t.sum+=e,t.n++,t.t+=e,!(t.t<3)){if(t.sum/t.n>.034){t.shed=!0;for(let e of[`dust`,`trails`])this.off.add(e),this.mods[e]?.object3d&&(this.mods[e].object3d.visible=!1);console.info(`[obverse] fx: a slow device, the dust and trails rest for this visit`)}t.sum=0,t.n=0,t.t=0}}}async load(e){try{let t=(await Vt[e]()).default,n=new t(this);n.object3d&&this.root.add(n.object3d),this.mods[e]=n,this.stage.rtScene&&this.call(e,`resize`,this.stage.size.x,this.stage.size.y,this.stage.px.x,this.stage.px.y),this.call(e,`warm`,this.renderer,this.stage.camera)}catch(t){this.failed[e]=String(t&&t.message?t.message:t),console.warn(`[obverse] fx ${e} did not load`,t)}}call(e,t,...n){let r=this.mods[e];if(!(!r||typeof r[t]!=`function`||this.off.has(e)))try{return r[t](...n)}catch(n){this.off.add(e),this.failed[e]=`${t}: ${n&&n.message?n.message:n}`,r.object3d&&(r.object3d.visible=!1),console.warn(`[obverse] fx ${e} switched off after an error in ${t}()`,n);return}}each(e,...t){for(let n in this.mods)this.call(n,e,...t)}emit(e,t={}){this.queue.push({type:e,...t})}resize(e,t,n,r){this.each(`resize`,e,t,n,r)}update(e,t,n={}){let r=this.stage,i=this.ctx,a=!!e.reduceMotion;a||this.governor(t),i.t=e.t??i.t+t,i.dt=a?0:t,i.rm=a,i.tier=r.tier,i.W=r.size.x,i.H=r.size.y,i.pxW=r.px.x,i.pxH=r.px.y,i.dpr=r.px.x/Math.max(r.size.x,1),i.mobile=i.W/Math.max(i.H,1)<.82,i.envTex=r.envTex,i.dark=r.dark,i.g=e.g,i.chapter=e.chapter||`hero`;let o=n.pointer;o&&(i.pointer.x=o.x,i.pointer.y=o.y,i.pointer.active=!!o.active,i.pointer.type=o.type||`mouse`,i.pointer.cx=(o.x*.5+.5)*i.W,i.pointer.cy=(.5-o.y*.5)*i.H);let s=t>0?1-Math.exp(-t/.05):0,c=0,l=0,u=0,d=i.cluster.pos.set(0,0,0);for(let e of zt){let n=i.objs[e],o=this.prev[e],f=r.pivots[e],p=r.objOut[e];if(n.visible=!!p.visible&&f.visible,f.getWorldPosition(n.pos),f.getWorldQuaternion(n.quat),n.scale=r.scaleOf[e],n.radius=Bt[e]*n.scale,n.sx=p.x,n.sy=p.y,n.sr=p.r,n.dark=r.darkOf[e],o.ok&&t>1e-4&&!a){let e=(n.pos.x-o.pos.x)/t,r=(n.pos.y-o.pos.y)/t,i=(n.pos.z-o.pos.z)/t;n.vel.x+=(e-n.vel.x)*s,n.vel.y+=(r-n.vel.y)*s,n.vel.z+=(i-n.vel.z)*s;let a=Math.min(Math.abs(n.quat.dot(o.quat)),1),c=2*Math.acos(a)/t;n.spin+=(c-n.spin)*s,n.svx+=((p.x-o.sx)/t-n.svx)*s,n.svy+=((p.y-o.sy)/t-n.svy)*s}else n.vel.set(0,0,0),n.spin=0,n.svx=0,n.svy=0;if(n.speed=n.vel.length(),o.pos.copy(n.pos),o.quat.copy(n.quat),o.sx=p.x,o.sy=p.y,o.ok=f.visible,n.visible){let e=Math.max(n.radius,.001);d.addScaledVector(n.pos,e),l+=n.sx*e,u+=n.sy*e,c+=e}}let f=i.cluster;if(c>0){d.multiplyScalar(1/c),f.sx=l/c,f.sy=u/c;let e=0,t=0;for(let n of zt){let r=i.objs[n];r.visible&&(e=Math.max(e,r.pos.distanceTo(d)+r.radius),t=Math.max(t,Math.hypot(r.sx-f.sx,r.sy-f.sy)+r.sr))}f.radius=e,f.sr=t}let p=i.events;if(p.length=0,e.events&&e.events.length){for(let t of e.events)p.push(t);e.events.length=0}if(this.queue.length){for(let e of this.queue)p.push(e);this.queue.length=0}for(let e of p)this.each(`onEvent`,e,i);this.each(`update`,i)}afterComposite(e,t){this.each(`afterComposite`,e,t)}afterBloom(e,t){this.each(`afterBloom`,e,t)}api(){return{emit:(e,t)=>this.emit(e,t),mods:this.mods,failed:this.failed,loaded:()=>Object.keys(this.mods),set:(e,t)=>{t?(this.off.delete(e),this.mods[e]?.object3d&&(this.mods[e].object3d.visible=!0)):(this.off.add(e),this.mods[e]?.object3d&&(this.mods[e].object3d.visible=!1))},ctx:this.ctx}}dispose(){this.each(`dispose`),this.stage.scene.remove(this.root)}},Z=Math.PI/180,Gt=(e,t,n)=>Math.min(Math.max(e,t),n),Q=(e,t,n)=>e+(t-e)*n,Kt=e=>e*e*e*(e*(e*6-15)+10),qt={high:{dprCap:2,maxPx:46e5,samples:4,level:`high`,env:512},low:{dprCap:1.5,maxPx:24e5,samples:4,level:`low`,env:256}},$=[`card`,`usd`,`eur`],Jt=new E(-.42,.6,.68).normalize(),Yt=new E(-.2,.3,1).normalize(),Xt=1.35,Zt={card:Math.hypot(.46,.73),usd:.505,eur:.505},Qt=[[`card`,`chip`],[`card`,`contactless`],[`card`,`number`],[`card`,`mark`],[`usd`,`symbol`],[`eur`,`symbol`]],$t=class{constructor(e,{tier:t=`high`,onProgress:r,onReady:i,objectsLoader:o=null}={}){this.canvas=e,this.tier=t,this.cfg=qt[t]||qt.high,this.onProgress=r,this.onReady=i,this.objectsLoader=o||_t;let s=this.renderer=new ne({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1});s.outputColorSpace=l,s.toneMapping=0,s.setClearColor(0,0),this.onRestored=()=>{this.env?.invalidate()},e.addEventListener(`webglcontextrestored`,this.onRestored),this.scene=new _,this.camera=new w(n.fov,1,.1,60),this.camera.position.set(0,0,n.dist),this.camera.lookAt(0,0,0),this.key=new z(16774890,1.6),this.key.position.copy(Jt).multiplyScalar(10),this.fill=new z(15265535,.35),this.fill.position.set(6,1,5),this.rimC=new z(4873471,.4),this.rimC.position.set(-7,2.4,-5),this.rimG=new z(16763274,.3),this.rimG.position.set(7,3,-4),this.scene.add(this.key,this.fill,this.rimC,this.rimG),this.pivots={},this.proxies={};for(let e of $){let t=new a;t.name=`obv-`+e,t.visible=!1;let n=e===`card`?new F(.96,1.5,.06):new T(.53,.53,.16,28).rotateX(Math.PI/2),r=new f(n,new m);r.visible=!1,r.userData.obj=e,t.add(r),this.pivots[e]=t,this.proxies[e]=r,this.scene.add(t)}this.stacks=new Pt,this.scene.add(this.stacks.group),this.bands=new Ft,this.fs=new ie,this.post=new Et(this.fs),this.shadows=new jt(this.fs),this.comp=Rt(),this.env=new bt(s,this.fs,{size:this.cfg.env}),this.fx=new Wt(this),this.size=new C(1,1),this.px=new C(1,1),this.dpr=1,this.aspect=1,this.rtScene=null,this.rtComp=null,this.resScale=1,this.tone=new URLSearchParams(window.location.search).get(`tone`)===`aces`?`aces`:`neutral`,this.t=0,this.isReady=!1,this.objects=null,this.finish=null,this.envTex=null,this.envGain=1,this.dark=0,this.v=new E,this.v2=new E,this.v3=new E,this.q=new I,this.q2=new I,this.q3=new I,this.e=new R(0,0,0,`YXZ`),this.ax={x:new E(1,0,0),y:new E(0,1,0),z:new E(0,0,1)},this.ray=new p,this.ndc=new C,this.ringQ=new I,this.ringTiltQ=new I,this.ringN=new E,this.rideLocal=new E,this.hop={idx:-2,t:9,from:new E},this.planes=[new N,new N,new N,new N],this.casters=[0,1,2,3].map(()=>({group:null,plane:null,sigma:1,on:!0})),this.objOut={};for(let e of $)this.objOut[e]={x:0,y:0,r:0,visible:!1};this.anchorOut={};for(let[e,t]of Qt)this.anchorOut[e+`.`+t]={x:0,y:0,visible:!1};this.darkOf={card:0,usd:0,eur:0},this.scaleOf={card:1,usd:1,eur:1},this.progress=.05,this.load()}setProgress(e){this.progress=Math.max(this.progress,e),this.onProgress?.(this.progress)}async load(){try{this.setProgress(.15);let[e]=await Promise.all([this.objectsLoader({level:this.cfg.level}),this.env.ready.catch(()=>null)]);this.objects=e;for(let t of $){let n=e[t];n&&n.root&&this.pivots[t].add(n.root)}try{this.stacks.build(e.makeStackCoin?.(this.cfg.level))}catch(e){console.warn(`[obverse] stack coin failed`,e)}this.setProgress(.8);let t=this.env.update(0);e.setEnv?.(t.texture,t.gain),this.envTex=t.texture,this.envGain=t.gain,this.warmUp(),this.setProgress(.95),this.isReady=!0,this.onReady?.()}catch(e){console.error(`[obverse] the objects failed to load; the stage runs without them`,e),this.failedObjects=e,this.isReady=!0,this.onReady?.()}}warmUp(){let e=this.renderer;this.rtScene||this.resize(this.canvas.clientWidth||window.innerWidth,this.canvas.clientHeight||window.innerHeight,!0);for(let e of $)this.pivots[e].visible=!0;let t=this.stacks,n=t.mesh;n&&(t.group.visible=!0,t.group.position.set(0,-50,0),n.count=1,n.setMatrixAt(0,new s),n.instanceMatrix.needsUpdate=!0);try{e.compile(this.scene,this.camera);let n=this.casters,r=this.planes[0].set(0,0,1,-2);for(let e=0;e<4;e++)n[e].group=e<3?this.pivots[$[e]]:t.group,n[e].plane=r,n[e].sigma=2,n[e].on=!0;this.shadows.render(e,this.scene,this.camera,n,Yt),e.setRenderTarget(this.rtScene),e.render(this.scene,this.camera),e.setRenderTarget(null)}catch(e){console.warn(`[obverse] warm-up`,e)}n&&(n.count=0,t.group.visible=!1);for(let e of $)this.pivots[e].visible=!1}applyTier(e){this.tier=e,this.cfg=qt[e]||qt.high,this.resize(this.size.x,this.size.y,!0)}resize(e,t,n=!1){if(e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),!n&&e===this.size.x&&t===this.size.y)return;this.size.set(e,t),this.aspect=e/t;let r=Math.min(window.devicePixelRatio||1,this.cfg.dprCap)*this.resScale,i=this.cfg.maxPx*this.resScale**2;e*t*r*r>i&&(r=Math.sqrt(i/(e*t))),this.dpr=r;let a=this.renderer;a.setPixelRatio(r),a.setSize(e,t,!1);let o=Math.max(1,Math.round(e*r)),s=Math.max(1,Math.round(t*r));this.px.set(o,s),this.rtScene?.dispose(),this.rtComp?.dispose(),this.rtScene=new D(o,s,{type:u,samples:this.cfg.samples,depthBuffer:!0,minFilter:d,magFilter:d,generateMipmaps:!1}),this.rtComp=new D(o,s,{type:u,depthBuffer:!1,minFilter:d,magFilter:d,generateMipmaps:!1}),this.post.setSize(o,s,5),this.shadows.setSize(e,t),this.fx?.resize(e,t,o,s),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setResScale(e){this.resScale=Gt(e,.5,1),this.resize(this.size.x,this.size.y,!0)}viewToWorld(e,n,r,i){let a=t(r);return i.set(e*a*this.aspect,n*a,r)}poseQuat(e,t){return this.e.set(e.rx*Z,e.ry*Z,e.rz*Z,`YXZ`),t.setFromEuler(this.e),e.wy&&t.premultiply(this.q3.setFromAxisAngle(this.ax.y,e.wy*Z)),e.lx&&t.multiply(this.q3.setFromAxisAngle(this.ax.x,e.lx*Z)),e.ly&&t.multiply(this.q3.setFromAxisAngle(this.ax.y,e.ly*Z)),t}localQuat(e,t){return t.identity(),e.lx&&t.multiply(this.q3.setFromAxisAngle(this.ax.x,e.lx*Z)),e.ly&&t.multiply(this.q3.setFromAxisAngle(this.ax.y,e.ly*Z)),t}place(e,n){let i=this.aspect,a=!!e.reduceMotion,o=e.g,s=this.stacks,c=t(o.ringZ),l=o.ringS*2*c;s.group.position.set(o.ringX*c*i,o.ringY*c,o.ringZ),this.ringTiltQ.setFromAxisAngle(this.ax.x,o.ringTilt*Z),this.ringQ.copy(this.ringTiltQ).multiply(this.q3.setFromAxisAngle(this.ax.y,o.ringYawLive*Z)),s.group.quaternion.copy(this.ringQ),s.group.scale.setScalar(l),s.setTargets(o.grow,this.deposit??25e3,o.stk),s.update(n,a),s.group.updateMatrixWorld(!0),this.ringN.copy(this.ax.y).applyQuaternion(this.ringTiltQ),this.ringScale=l;let u=s.tallest(),d=u<0?X.months-1:u,f=this.hop,p=s.topLocal(d,this.v3);p.y+=X.thick*.5*Xt+.32+.05*Math.sin(this.t*1.7),f.idx===-2?(f.idx=d,this.rideLocal.copy(p),f.t=9):d!==f.idx&&(f.from.copy(this.rideLocal),f.idx=d,f.t=a?9:0),f.t+=n;let m=Gt(f.t/.55,0,1);m<1?(this.rideLocal.lerpVectors(f.from,p,Kt(m)),this.rideLocal.y+=1.6*Math.sin(Math.PI*m)):this.rideLocal.copy(p);let h=m<1?360*Kt(m):0;for(let n of $){let i=e[n],a=this.pivots[n],o=t(i.z),c=i.s*2*o/r[n],u=this.viewToWorld(i.x,i.y,i.z,a.position),d=this.poseQuat(i,a.quaternion),f=n===`card`?0:i.ride*+!!s.visible;if(f>.001){let e=this.v,t=this.q,r;n===`usd`?(e.copy(this.rideLocal),s.group.localToWorld(e),r=l*Xt,t.copy(this.ringQ).multiply(this.q2.setFromAxisAngle(this.ax.x,-Math.PI/2+.26)),t.multiply(this.q2.setFromAxisAngle(this.ax.x,h*Z)),t.multiply(this.localQuat(i,this.q2))):(r=l*1.7,e.set(0,.87,0),s.group.localToWorld(e),t.copy(this.ringTiltQ).multiply(this.q2.setFromAxisAngle(this.ax.y,i.ry*Z)),t.multiply(this.localQuat(i,this.q2))),u.lerp(e,f),d.slerp(t,f),c=Q(c,r,f)}if(n===`usd`&&i.st>.001){let e=i.st,t=this.q2.setFromAxisAngle(this.ax.x,i.tt*Z),n=i.alpha*Z,r=this.v2.set(0,c*(.5*Math.sin(n)+.05*Math.cos(n)),0).applyQuaternion(t),a=this.viewToWorld(i.x,i.y,i.z,this.v3);r.add(a);let o=this.q.copy(t).multiply(this.q3.setFromAxisAngle(this.ax.y,i.psi*Z)).multiply(this.q3.setFromAxisAngle(this.ax.x,-(Math.PI/2-n))).multiply(this.q3.setFromAxisAngle(this.ax.z,i.roll*Z));i.lx&&o.multiply(this.q3.setFromAxisAngle(this.ax.x,i.lx*Z)),u.lerp(r,e),d.slerp(o,e)}i.jump&&(u.y+=i.jump*o),a.scale.setScalar(Math.max(c,1e-4)),this.scaleOf[n]=c,a.visible=!!this.objects?.[n]&&i.vis>.5}this.scene.updateMatrixWorld()}measureObjects(){let e=this.camera,t=this.size.x,n=this.size.y,r=this.v2.set(1,0,0).applyQuaternion(e.quaternion),i=0,a=0;for(let o of $){let s=this.pivots[o],c=this.objOut[o],l=this.v.copy(s.position),u=Zt[o]*this.scaleOf[o],d=this.v3.copy(l).addScaledVector(r,u).project(e);l.project(e),c.x=(l.x*.5+.5)*t,c.y=(.5-l.y*.5)*n,c.r=Math.abs((d.x-l.x)*.5*t),c.visible=s.visible&&c.x+c.r>0&&c.x-c.r<t&&c.y+c.r>0&&c.y-c.r<n&&l.z<1;let f=this.bands.darkAt(c.x,c.y,n*.22);if(this.darkOf[o]=f,c.visible){let e=Math.max(c.r,1);i+=f*e,a+=e}}return a>0?i/a:this.bands.darkAt(t*.5,n*.5,n*.3)}anchors(){let e=this.anchorOut;if(!this.objects)return e;let t=this.camera,n=this.size.x,r=this.size.y;for(let[i,a]of Qt){let o=e[i+`.`+a],s=this.objects[i],c=s?.anchors?.[a];if(!c||!this.pivots[i].visible){o.visible=!1;continue}let l=this.v.copy(c).applyMatrix4(s.root.matrixWorld);s.root.getWorldQuaternion(this.q);let u=this.v2.set(0,0,1).applyQuaternion(this.q),d=this.v3.copy(t.position).sub(l).normalize(),f=u.dot(d);l.project(t),o.x=(l.x*.5+.5)*n,o.y=(.5-l.y*.5)*r,o.visible=f>.2&&l.z<1&&o.x>-10&&o.x<n+10&&o.y>-10&&o.y<r+10}return e}pick(e,t){if(!this.objects)return null;this.ndc.set(e,t),this.ray.setFromCamera(this.ndc,this.camera);let n=null,r=1/0;for(let e of $){if(!this.pivots[e].visible||!this.objOut[e].visible)continue;let t=this.ray.intersectObject(this.proxies[e],!1);t.length&&t[0].distance<r&&(r=t[0].distance,n=e)}return n}render(e,n,r={}){if(!this.rtScene)return;let i=this.renderer,a=!!e.reduceMotion;this.t+=a?0:n,this.deposit=r.deposit;let o=this.size.x,s=this.size.y;this.bands.update(r.scrollY||0,r.scrollX||0,o,s),this.place(e,a?0:n);let c=this.measureObjects();this.dark+=(c-this.dark)*(a?1:1-Math.exp(-n/.18));let l=Gt(this.dark,0,1),u=this.objects;if(u){if(e.finish&&e.finish!==this.finish){try{u.card?.setFinish?.(e.finish,{instant:this.finish===null||a})}catch(e){console.warn(`[obverse] setFinish`,e)}this.finish=e.finish}try{u.card?.set?.({frost:e.frost,glow:this.darkOf.card*.22}),u.usd?.set?.({glow:this.darkOf.usd*.32,hover:e.usd.hov}),u.eur?.set?.({glow:this.darkOf.eur*.32,hover:e.eur.hov})}catch(e){this.warnedSet||(this.warnedSet=!0,console.warn(`[obverse] object set()`,e))}u.update?.(a?0:n)}let d=this.env.update(l),f=d.gain*Q(1,.9,l);u&&d.texture&&(d.texture!==this.envTex||Math.abs(f-this.envGain)>.012)&&(u.setEnv?.(d.texture,f),this.envTex=d.texture,this.envGain=f),this.key.intensity=Q(1.5,.55,l),this.fill.intensity=Q(.3,.1,l),this.rimC.intensity=Q(.35,2.6,l),this.rimG.intensity=Q(.25,1.9,l);let p=e.sway?.x||0,m=e.sway?.y||0;this.key.position.set(Jt.x*10+p*3.5,Jt.y*10+m*2.5,Jt.z*10);let h=this.fx;h&&this.isReady&&h.update(e,a?0:n,r);let g=this.casters,_=l<.995,v=this.comp.uniforms.uShStr.value;if(_&&u){let n=this.planes[3].set(this.ringN.x,this.ringN.y,this.ringN.z,this.ringN.dot(this.stacks.group.position));for(let r=0;r<3;r++){let i=$[r],a=this.pivots[i],o=e[i],s=g[r];s.group=a;let c=Gt(.42+.3*(o.z+.6),.3,1.3)*Math.min(1,.55+this.scaleOf[i]/(i===`card`?2.2:1.6)),l=i!==`card`&&o.ride>.5&&this.stacks.visible;s.plane=l?this.planes[r].copy(n):this.planes[r].set(0,0,1,a.position.z-c-.05*this.scaleOf[i]);let u=l?this.stacks.group.position.z:a.position.z-c,d=this.shadows.h/(2*t(u));s.sigma=Math.max((l?.08:.17*c)*d,.6),s.on=a.visible;let f=+!!this.objOut[i].visible;v.setComponent(r,f*(l?.45:(i===`card`?.62:.68)*Gt(1.15-c*.35,.55,1))*(1-this.darkOf[i]))}let r=g[3];r.group=this.stacks.group,r.plane=n,r.sigma=Math.max(.22*this.ringScale*(this.shadows.h/(2*t(this.stacks.group.position.z))),.6),r.on=this.stacks.visible,v.w=this.stacks.visible?.5:0,h&&(h.root.visible=!1),this.shadows.render(i,this.scene,this.camera,g,Yt),h&&(h.root.visible=!0)}else v.set(0,0,0,0);i.setRenderTarget(this.rtScene),i.setClearColor(0,0),i.clear(!0,!0,!1),i.render(this.scene,this.camera);let y=this.comp.uniforms;y.tScene.value=this.rtScene.texture,y.tShadow.value=this.shadows.texture,y.uRes.value.set(this.px.x,this.px.y),y.uDpr.value=this.px.x/o,y.uScroll.value=r.scrollY||0;let b=this.bands.count;y.uBandN.value=b;for(let e=0;e<4;e++){let t=this.bands.view[e];e<b?y.uBand.value[e].set(t.x0,t.y0,t.x1,t.y1):y.uBand.value[e].set(0,0,0,0)}for(let e=0;e<3;e++){let t=$[e],n=this.objOut[t];y.uObj.value[e].set(n.x,n.y,Math.max(n.r,1),n.visible?this.darkOf[t]:0)}this.fs.render(i,this.comp,this.rtComp),h&&this.isReady&&h.afterComposite(i,{target:this.rtComp,scene:this.rtScene.texture,comp:y,pxW:this.px.x,pxH:this.px.y});let x=this.post.bloom(i,this.rtScene.texture,this.px.x,this.px.y);h&&this.isReady&&h.afterBloom(i,{bloom:x,levels:this.post.levels,scene:this.rtScene.texture,pxW:this.px.x,pxH:this.px.y});let S=this.post.final.uniforms;S.tColor.value=this.rtComp.texture,S.tBloom.value=x,S.uBloom.value=Q(.05,.16,l),S.uTone.value=y.uTone.value=this.tone===`aces`?0:1,this.fs.render(i,this.post.final,null)}dispose(){this.canvas.removeEventListener(`webglcontextrestored`,this.onRestored),this.fx?.dispose(),this.rtScene?.dispose(),this.rtComp?.dispose(),this.post.dispose(),this.shadows.dispose(),this.env.dispose(),this.comp.dispose(),this.stacks.dispose();for(let e of $)this.proxies[e].geometry.dispose(),this.proxies[e].material.dispose();this.objects?.dispose?.(),this.fs.dispose(),this.renderer.dispose()}};export{$t as Stage};