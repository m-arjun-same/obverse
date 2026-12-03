import{$t as e,H as t,U as n,Xt as r,a as i,b as a,dn as o,fn as s,i as c,pn as l,rt as u}from"./three.core-zelGVD5N.js";import{t as d}from"./glsl-CpBxiLa0.js";var f=.5,p=300,m=1100,h=.45,g=.035,_=250,v=900,y=.55,b=.2,x=.9,S=1.15,C=.03,w=6,T=5,E=.06,D=28,O=256,k=5.2,A=3.6,j=3.4,M=.75,N=.5,P=.9,F=.16,I=1.1,ee=1.6,L=2.8,R=.26,z=.12,B=.45,V=.3,H=.78,U=.512,W=[.436,.731],G=[`usd`,`eur`,`card`],K={usd:0,eur:1,card:2},q=.004,J=`
  attribute vec3 aPrev;
  attribute vec3 aNext;
  attribute vec4 aData; // side (-1 or 1), u (age 0 head .. 1 tail), e (emission), kind + phase / 2
  uniform vec2 uRes;    // drawing buffer px
  uniform float uDpr, uWidth, uWidthDark, uDark, uHalo, uTaper;
  varying float vDist;  // signed distance from the centre line, buffer px
  varying float vHalf;  // half width of the core, buffer px
  varying vec3 vData;   // u, e, kind + phase / 2
  void main() {
    mat4 pv = projectionMatrix * viewMatrix;
    vec4 c = pv * vec4(position, 1.0);
    vec4 cp = pv * vec4(aPrev, 1.0);
    vec4 cn = pv * vec4(aNext, 1.0);
    vec2 hr = 0.5 * uRes;
    vec2 s = c.xy / c.w * hr, sp = cp.xy / cp.w * hr, sn = cn.xy / cn.w * hr;
    vec2 d0 = s - sp, d1 = sn - s;
    float l0 = length(d0), l1 = length(d1);
    vec2 t1 = l1 > 1e-3 ? d1 / l1 : (l0 > 1e-3 ? d0 / l0 : vec2(1.0, 0.0));
    vec2 t0 = l0 > 1e-3 ? d0 / l0 : t1;
    vec2 tg = t0 + t1;
    float lt = length(tg);
    tg = lt > 1e-3 ? tg / lt : t1;
    vec2 n = vec2(-tg.y, tg.x);
    float miter = 1.0 / max(dot(n, vec2(-t0.y, t0.x)), 0.62);
    float u = aData.y, e = aData.z;
    // width: sharp at the head, full a little behind it, tapering to nothing at the tail; a faint
    // stretch is narrower too, so a ribbon grows out of nothing as the motion picks up
    float w = mix(uWidth, uWidthDark, uDark) * uDpr * (aData.w >= 2.0 ? 1.2 : 1.0);
    w *= mix(0.45, 1.0, smoothstep(0.0, 0.06, u)) * pow(1.0 - u, uTaper) * (0.4 + 0.6 * sqrt(e));
    float half_ = 0.5 * w;
    float ext = max(half_, 0.5) * uHalo + 1.5; // the sheen and the anti-aliased margin
    c.xy += n * (aData.x * ext * min(miter, 1.6)) / hr * c.w;
    vDist = aData.x * ext;
    vHalf = half_;
    vData = aData.yzw;
    gl_Position = c;
  }
`,Y=`
  precision highp float;
  uniform vec2 uRes;
  uniform float uDpr, uTone, uBandN, uHalo;
  uniform vec4 uBand[4];
  uniform vec3 uInk[7];   // display sRGB: gold head, gold tail, silver (euro tail), cobalt (euro head), iris cobalt, violet, gold
  uniform vec3 uLight[7]; // scene linear, the same in light
  uniform float uInkAlpha, uInkHalo, uGlow, uThread, uLightI, uLightHalo, uLightA, uFade;
  varying float vDist;
  varying float vHalf;
  varying vec3 vData;
  ${d}
  vec3 ramp(vec3 a[7], float kind, float u, float ph) {
    if (kind < 0.5) return mix(a[0], a[1], smoothstep(0.0, 1.0, u));
    if (kind < 1.5) return mix(a[3], a[2], smoothstep(0.15, 0.8, u));
    // iris: cobalt to violet to gold along the ribbon
    float x = clamp(u * 1.2 + ph * 0.16, 0.0, 1.0) * 2.0;
    return x < 1.0 ? mix(a[4], a[5], smoothstep(0.0, 1.0, x)) : mix(a[5], a[6], smoothstep(1.0, 2.0, x));
  }
  void main() {
    float u = vData.x, e = vData.y;
    float kind = floor(vData.z), ph = fract(vData.z) * 2.0;
    float d = abs(vDist);
    // the core: an exact anti-aliased edge; under a pixel wide it becomes a hairline that dims
    float hw = max(vHalf, 0.5);
    float cov = clamp(hw + 0.5 - d, 0.0, 1.0) * min(vHalf / 0.5, 1.0);
    // the sheen round it
    float hs = hw * uHalo * 0.55;
    float halo = exp(-d * d / (hs * hs)) * (1.0 - cov);
    float fade = e * pow(1.0 - u, uFade);
    if ((cov + halo) * fade <= 0.0) discard;
    float g = exp(-d * d / max(hw * hw * 0.5, 0.25));
    float mid = g * cov; // brightest down the middle
    float head = 1.0 - smoothstep(0.0, 0.3, u);
    // the dark bands, on the device pixel grid like the composite
    vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
    float band = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uBandN) break;
      vec4 r = floor(uBand[i] * uDpr + 0.5);
      if (px.x >= r.x && px.x < r.z && px.y >= r.y && px.y < r.w) band = 1.0;
    }
    vec3 l = ramp(uLight, kind, u, ph);
    vec4 o;
    if (band < 0.5) {
      // ink that covers the paper, a little light of its own, and a hot thread near the head
      // (the light is the ink's own saturated colour, so on paper it deepens the ink instead of
      // washing it out, and over the dark card the same stroke still shows)
      vec3 ink = inverseToneMap(toLinear(ramp(uInk, kind, u, ph)), uTone);
      float a = (cov * uInkAlpha + halo * uInkHalo) * fade;
      vec3 glow = ink * (uGlow * (mid + 0.3 * halo) + uThread * mid * head * head) * fade;
      vec3 hot = (ink + vec3(0.25, 0.22, 0.18)) * uThread * 0.3 * mid * head * head * head * fade;
      o = vec4(ink * a + glow + hot, a);
    } else {
      // light: an HDR core whiter at the head, a soft sheen, mostly additive
      float hot = 0.9 * head * head * mid;
      vec3 col = mix(l, vec3(1.0, 0.96, 0.9) * max(max(l.r, l.g), l.b), 0.3 * hot);
      float k = (cov * (0.4 + 0.6 * g) * (1.0 + hot) + halo * uLightHalo) * fade;
      o = vec4(col * uLightI * k, (cov + 0.3 * halo) * fade * uLightA);
    }
    gl_FragColor = o;
  }
`,X=e=>new s((e>>16&255)/255,(e>>8&255)/255,(e&255)/255),Z=(e,t,n)=>new s(e,t,n),Q=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)},$=class{constructor(e,t,n){this.obj=e,this.kind=K[e],this.local=t,this.phase=n,this.vk=e===`card`?h:1,this.x=new Float32Array(O),this.y=new Float32Array(O),this.z=new Float32Array(O),this.vx=new Float32Array(O),this.vy=new Float32Array(O),this.vz=new Float32Array(O),this.t=new Float32Array(O),this.e=new Float32Array(O),this.r=new Int32Array(O),this.head=0,this.n=0,this.run=0,this.v=0,this.spin=0,this.lastE=0,this.px=0,this.py=0,this.pz=0,this.pt=0,this.sx=0,this.sy=0,this.ok=!1,this.ox=0,this.oy=0,this.oz=0,this.tx=0,this.ty=0,this.tz=0,this.rad=1,this.wx=0,this.wy=0,this.wz=0,this.qx=0,this.qy=0,this.qz=0,this.cx=0,this.cy=0,this.ck=1,this.a0x=0,this.a0y=0,this.a0z=0,this.a1x=0,this.a1y=0,this.a1z=0,this.bx=0,this.by=0,this.bz=0}push(e,t,n,r,i,a,o,s){let c=this.head;this.x[c]=e,this.y[c]=t,this.z[c]=n,this.t[c]=r,this.e[c]=i,this.r[c]=this.run,this.vx[c]=a,this.vy[c]=o,this.vz[c]=s,this.head=(c+1)%O,this.n<O&&this.n++}sample(e,t,n,r,i=0){let a=0,o=0,s=0;if(this.ok&&t>1e-5){let e=1-Math.exp(-t/g);this.v+=(Math.hypot(this.wx-this.px,this.wy-this.py,this.wz-this.pz)*this.ck/t-this.v)*e;let n=y/t;a=(this.qx-this.ox)*n,o=(this.qy-this.oy)*n,s=(this.qz-this.oz)*n;let r=Math.hypot(this.qx,this.qy,this.qz);if(r>1e-6){let e=x*Math.hypot(a,o,s)/r;a+=this.qx*e,o+=this.qy*e,s+=this.qz*e}let i=Math.hypot(a,o,s),c=S*this.rad/b;if(i>c){let e=c/i;a*=e,o*=e,s*=e}let l=1-Math.exp(-t/C);this.tx+=(a-this.tx)*l,this.ty+=(o-this.ty)*l,this.tz+=(s-this.tz)*l,a=this.tx,o=this.ty,s=this.tz}let c=this.wx,l=this.wy,u=this.wz;if(i>0){let e=Math.exp(-i/b),t=b*(1-e);c+=a*t,l+=o*t,u+=s*t,a*=e,o*=e,s*=e}let d=Q(p*this.vk,m*this.vk,this.v)*n*r;d>q?(this.lastE<=q&&this.ok&&this.push(this.px+c-this.wx,this.py+l-this.wy,this.pz+u-this.wz,this.pt,0,a,o,s),this.push(c,l,u,e,d,a,o,s)):this.lastE>q&&(this.push(c,l,u,e,0,a,o,s),this.run++),this.lastE=d>q?d:0,this.px=this.wx,this.py=this.wy,this.pz=this.wz,this.pt=e,this.sx=this.cx,this.sy=this.cy,this.ox=this.qx,this.oy=this.qy,this.oz=this.qz,this.ok=!0}cut(){this.lastE>q&&this.run++,this.lastE=0,this.ok=!1,this.v=0,this.spin=0,this.tx=0,this.ty=0,this.tz=0}age(e,t){for(;this.n>0;){let t=(this.head-this.n+O)%O;if(e-this.t[t]<f)break;this.n--}if(t<=0)return;let n=Math.exp(-t/b),r=b*(1-n);for(let e=0,t=(this.head-this.n+O)%O;e<this.n;e++,t=(t+1)%O)this.x[t]+=this.vx[t]*r,this.y[t]+=this.vy[t]*r,this.z[t]+=this.vz[t]*r,this.vx[t]*=n,this.vy[t]*=n,this.vz[t]*=n}},te=class{constructor(d){this.fx=d,this.clock=0,this.W=1,this.H=1,this.emitters=[],this.byObj={};for(let e of G){let t=[];if(e===`card`){let n=0;for(let[r,i]of[[1,1],[-1,1],[-1,-1],[1,-1]])t.push(new $(e,new s(r*W[0],i*W[1],0),n++%4/4))}else for(let n=0;n<4;n++){let r=n*Math.PI/2+Math.PI/2;t.push(new $(e,new s(Math.cos(r)*U,Math.sin(r)*U,0),n/4))}this.byObj[e]=t,this.emitters.push(...t)}this.st={};for(let e of G)this.st[e]={ok:!1,has0:!1,p0:new s,t0:0,p1:new s,t1:0,q1:new u,s1:1,sx:0,sy:0,csx:0,csy:0};let f=this.maxV=this.emitters.length*O*4,p=e=>({x:new Float32Array(e),y:new Float32Array(e),z:new Float32Array(e),u:new Float32Array(e),e:new Float32Array(e),sx:new Float32Array(e),sy:new Float32Array(e)});this.run_=p(O),this.pts_=p(f/2);let m=this.geo=new i;this.aPos=new c(new Float32Array(f*3),3).setUsage(a),this.aPrev=new c(new Float32Array(f*3),3).setUsage(a),this.aNext=new c(new Float32Array(f*3),3).setUsage(a),this.aData=new c(new Float32Array(f*4),4).setUsage(a),this.aIdx=new c(new Uint16Array(f*3),1).setUsage(a),m.setAttribute(`position`,this.aPos),m.setAttribute(`aPrev`,this.aPrev),m.setAttribute(`aNext`,this.aNext),m.setAttribute(`aData`,this.aData),m.setIndex(this.aIdx),m.setDrawRange(0,0),m.boundingSphere=new e(new s,1e4);let h=[new l,new l,new l,new l];this.mat=new r({vertexShader:J,fragmentShader:Y,uniforms:{uRes:{value:new o(1,1)},uDpr:{value:1},uTone:{value:1},uWidth:{value:k},uWidthDark:{value:A},uDark:{value:0},uHalo:{value:j},uBand:{value:h},uBandN:{value:0},uInk:{value:[X(11041314),X(9396758),X(8226456),X(2964456),X(2964456),X(6568148),X(11436328)]},uLight:{value:[Z(1,.68,.26),Z(1,.52,.14),Z(.8,.86,1),Z(.2,.3,1),Z(.24,.34,1),Z(.6,.3,1),Z(1,.68,.26)]},uInkAlpha:{value:P},uInkHalo:{value:F},uGlow:{value:I},uThread:{value:ee},uLightI:{value:L},uLightHalo:{value:R},uLightA:{value:z},uFade:{value:M},uTaper:{value:N}},transparent:!0,depthTest:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:201,blendDstAlpha:205}),this.mesh=new n(m,this.mat),this.mesh.name=`obv-fx-trails`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.object3d=this.mesh,this.pv=new t,this.q=new u,this.p=new s,this.w=new s,this.scr={x:0,y:0,k:1},this.stats={verts:0,tris:0},this.h=new s,this.vl={};for(let e of G)this.vl[e]={on:!1,coin:e!==`card`,c:new s,n:new s,cam:new s,qi:new u,hx:1,hy:1}}warm(e,t){let n=this.mesh.visible;this.mesh.visible=!0;try{e.compile(this.mesh,t,this.fx.stage.scene)}catch{}this.mesh.visible=n}resize(e,t,n,r){this.W=e,this.H=t,this.mat.uniforms.uRes.value.set(n,r),this.mat.uniforms.uDpr.value=n/Math.max(e,1)}project(e,t,n){let r=this.pv.elements,i=r[3]*e+r[7]*t+r[11]*n+r[15],a=(r[0]*e+r[4]*t+r[8]*n+r[12])/i,o=(r[1]*e+r[5]*t+r[9]*n+r[13])/i;return this.scr.x=(a*.5+.5)*this.W,this.scr.y=(.5-o*.5)*this.H,this.scr.k=.5*this.H*r[5]/i,this.scr}place(e,t,n,r){for(let i of e){let e=this.w.copy(i.local).multiplyScalar(r).applyQuaternion(n);i.qx=e.x,i.qy=e.y,i.qz=e.z,i.wx=e.x+t.x,i.wy=e.y+t.y,i.wz=e.z+t.z;let a=this.project(i.wx,i.wy,i.wz);i.cx=a.x,i.cy=a.y,i.ck=a.k}}update(e){let t=this.mesh;if(e.rm){for(let e of this.emitters)e.n=0,e.cut();for(let e of G)this.st[e].ok=!1;t.visible=!1;return}let n=e.dt,r=this.clock;this.clock+=n;let i=this.clock;this.W=e.W,this.H=e.H;let a=e.camera;this.pv.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let o=Math.min(Math.max(e.g?.fx??1,0),1);for(let t of G){let a=e.objs[t],s=this.st[t],c=this.byObj[t];for(let e of c)e.age(i,n);if(!a.visible||n<=0){if(!a.visible){s.ok=!1;for(let e of c)e.cut()}continue}let l=a.pos,u=a.quat,d=a.scale;for(let e of c)e.rad=a.radius;let f=!s.ok;if(!f){let e=Math.hypot(a.sx-s.sx,a.sy-s.sy),t=2*Math.acos(Math.min(Math.abs(s.q1.dot(u)),1));(e>260+5e3*n||t>2.6)&&(f=!0)}if(f){this.place(c,l,u,d);for(let e of c)e.cut(),e.sample(i,0,0,0),e.a1x=e.qx,e.a1y=e.qy,e.a1z=e.qz;s.ok=!0,s.has0=!1,s.p1.copy(l),s.t1=i,s.q1.copy(u),s.s1=d,s.sx=a.sx,s.sy=a.sy;continue}this.place(c,l,u,d);let p=0;for(let e of c)p=Math.max(p,Math.hypot(e.cx-e.sx,e.cy-e.sy)),e.bx=e.qx,e.by=e.qy,e.bz=e.qz;let m=2*Math.acos(Math.min(Math.abs(s.q1.dot(u)),1)),h=Math.min(Math.max(Math.ceil(Math.max(p/T,m/E)),1),D),y=n/h,b=1-Math.exp(-y/g),x=s.t0,S=s.t1,C=i,w=s.has0&&S-x>1e-4&&C-S>1e-4;for(let e=1;e<=h;e++){let t=e/h,a=r+t*n,f=this.p,p=0,m=0,g=1;w&&(p=(a-S)*(a-C)/((x-S)*(x-C)),m=(a-x)*(a-C)/((S-x)*(S-C)),g=(a-x)*(a-S)/((C-x)*(C-S))),e===h?f.copy(l):w?f.set(s.p0.x*p+s.p1.x*m+l.x*g,s.p0.y*p+s.p1.y*m+l.y*g,s.p0.z*p+s.p1.z*m+l.z*g):f.lerpVectors(s.p1,l,t);let T=s.s1+(d-s.s1)*t,E=!1;for(let n of c){let r=n.bx,i=n.by,a=n.bz;if(e<h){let e=!1;if(w){r=n.a0x*p+n.a1x*m+n.bx*g,i=n.a0y*p+n.a1y*m+n.by*g,a=n.a0z*p+n.a1z*m+n.bz*g;let o=Math.hypot(n.a1x,n.a1y,n.a1z)*(1-t)+Math.hypot(n.bx,n.by,n.bz)*t,s=Math.hypot(r,i,a);if(s>.3*o){let t=o/s;r*=t,i*=t,a*=t,e=!0}}if(!e){E||=(this.q.slerpQuaternions(s.q1,u,t),!0);let e=this.w.copy(n.local).multiplyScalar(T).applyQuaternion(this.q);r=e.x,i=e.y,a=e.z}}n.qx=r,n.qy=i,n.qz=a,n.wx=r+f.x,n.wy=i+f.y,n.wz=a+f.z;let o=this.project(n.wx,n.wy,n.wz);n.cx=o.x,n.cy=o.y,n.ck=o.k}let D=0;for(let e of c)e.spin+=(Math.hypot(e.qx-e.ox,e.qy-e.oy,e.qz-e.oz)*e.ck/y-e.spin)*b,e.spin>D&&(D=e.spin);let O=Q(_,v,D);for(let e of c){let t=D>.001?e.spin/D:1;e.sample(a,y,o,1-O+O*Q(.12,.55,t),i-a)}}for(let e of c)e.a0x=e.a1x,e.a0y=e.a1y,e.a0z=e.a1z,e.a1x=e.bx,e.a1y=e.by,e.a1z=e.bz;s.p0.copy(s.p1),s.t0=s.t1,s.has0=!0,s.p1.copy(l),s.t1=i,s.q1.copy(u),s.s1=d,s.sx=a.sx,s.sy=a.sy}this.build(i,e)}veil(e,t,n,r){if(!e.on)return 1;let i=e.cam,a=t-i.x,o=n-i.y,s=r-i.z,c=a*e.n.x+o*e.n.y+s*e.n.z;if(Math.abs(c)<1e-6)return 1;let l=((e.c.x-i.x)*e.n.x+(e.c.y-i.y)*e.n.y+(e.c.z-i.z)*e.n.z)/c;if(l<=1)return 1;let u=this.h.set(i.x+a*l-e.c.x,i.y+o*l-e.c.y,i.z+s*l-e.c.z).applyQuaternion(e.qi);return B+.55*Q(V,H,e.coin?Math.hypot(u.x,u.y)/e.hx:Math.max(Math.abs(u.x)/e.hx,Math.abs(u.y)/e.hy))}build(e,t){let n=this.aPos.array,r=this.aPrev.array,i=this.aNext.array,a=this.aData.array,o=this.aIdx.array,s=0,c=0;for(let e of G){let n=t.objs[e],r=this.vl[e];r.on=n.visible,r.on&&(r.c.copy(n.pos),r.qi.copy(n.quat).invert(),r.n.set(0,0,1).applyQuaternion(n.quat),r.cam.copy(t.camera.position),r.hx=(r.coin?.5:.46)*n.scale,r.hy=.73*n.scale)}for(let t of this.emitters){if(t.n<2)continue;let l=this.vl[t.obj],u=t.kind+Math.min(t.phase,.999)*.5,d=(t.head-t.n+O)%O,p=0;for(;p<t.n;){let m=t.r[(d+p)%O],h=1;for(;p+h<t.n&&t.r[(d+p+h)%O]===m;)h++;let g=!1;if(h>=2){for(let e=0;e<h;e++)if(t.e[(d+p+e)%O]>q){g=!0;break}}if(g&&s+2*h<this.maxV){let m=this.run_;for(let n=0;n<h;n++){let r=(d+p+n)%O,i=t.x[r],a=t.y[r],o=t.z[r];m.x[n]=i,m.y[n]=a,m.z[n]=o,m.u[n]=Math.min(Math.max((e-t.t[r])/f,0),1),m.e[n]=t.e[r]>0?t.e[r]*this.veil(l,i,a,o):0;let s=this.project(i,a,o);m.sx[n]=s.x,m.sy[n]=s.y}let g=this.pts_,_=0,v=(this.maxV-s)/2;for(let e=0;e<h;e++){if(e>0){let t=Math.hypot(m.sx[e]-m.sx[e-1],m.sy[e]-m.sy[e-1]),n=Math.min(Math.ceil(t/w)-1,8,v-_-(h-e)-1);if(n>0){let t=Math.max(e-2,0),r=e-1,i=e,a=Math.min(e+1,h-1);for(let e=1;e<=n;e++){let o=e/(n+1),s=o*o,c=s*o,l=-.5*c+s-.5*o,u=1.5*c-2.5*s+1,d=-1.5*c+2*s+.5*o,f=.5*c-.5*s;g.x[_]=m.x[t]*l+m.x[r]*u+m.x[i]*d+m.x[a]*f,g.y[_]=m.y[t]*l+m.y[r]*u+m.y[i]*d+m.y[a]*f,g.z[_]=m.z[t]*l+m.z[r]*u+m.z[i]*d+m.z[a]*f,g.u[_]=m.u[r]+(m.u[i]-m.u[r])*o,g.e[_]=m.e[r]+(m.e[i]-m.e[r])*o,_++}}}g.x[_]=m.x[e],g.y[_]=m.y[e],g.z[_]=m.z[e],g.u[_]=m.u[e],g.e[_]=m.e[e],_++}for(let e=0;e<_;e++){let t=g.x[e],l=g.y[e],d=g.z[e],f=Math.max(e-1,0),p=Math.min(e+1,_-1),m=g.x[f],h=g.y[f],v=g.z[f],y=g.x[p],b=g.y[p],x=g.z[p];e===0&&(m=2*t-y,h=2*l-b,v=2*d-x),e===_-1&&(y=2*t-m,b=2*l-h,x=2*d-v);let S=g.u[e],C=g.e[e];for(let e=-1;e<=1;e+=2){let o=s*3,c=s*4;n[o]=t,n[o+1]=l,n[o+2]=d,r[o]=m,r[o+1]=h,r[o+2]=v,i[o]=y,i[o+1]=b,i[o+2]=x,a[c]=e,a[c+1]=S,a[c+2]=C,a[c+3]=u,s++}if(e>0){let e=s-4;o[c++]=e,o[c++]=e+1,o[c++]=e+2,o[c++]=e+1,o[c++]=e+3,o[c++]=e+2}}}p+=h}}let l=this.mesh;if(this.stats.verts=s,this.stats.tris=c/3,c===0){l.visible=!1,this.geo.setDrawRange(0,0);return}for(let[e,t]of[[this.aPos,s*3],[this.aPrev,s*3],[this.aNext,s*3],[this.aData,s*4],[this.aIdx,c]])e.clearUpdateRanges(),e.addUpdateRange(0,t),e.needsUpdate=!0;this.geo.setDrawRange(0,c),l.visible=!0;let u=this.mat.uniforms,d=this.fx.stage.bands,p=Math.min(d.count,4);u.uBandN.value=p;for(let e=0;e<4;e++){let t=d.view[e];e<p?u.uBand.value[e].set(t.x0,t.y0,t.x1,t.y1):u.uBand.value[e].set(0,0,0,0)}u.uDark.value=t.dark,u.uTone.value=this.fx.stage.tone===`aces`?0:1}dispose(){this.geo.dispose(),this.mat.dispose()}};export{te as default};