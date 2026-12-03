import{O as e,P as t,c as n,dn as r,fn as i,gn as a,pn as o}from"./three.core-zelGVD5N.js";import{n as s}from"./fullscreen-t3iLgeNK.js";var c=8,l=3.2,u=1.5,d=7,f=2.2,p=16,m=7,h=2.5,g=1,_=3,v=.3,y=3.6,b=8,x=1.6,S=.8,C=.55,w=.9,T=[1,.95,.86],E=[.92,.95,1],D=`
  precision highp float;
  uniform sampler2D tScene;
  uniform vec2 uSize;  // the 3D pass, px
  uniform float uT, uK;
  uniform float uRing; // px: the radius the surround is read at
  uniform float uKs;   // a glint must outshine its surround this many times
  uniform float uCap;  // ... up to this: anything brighter always stars
  float peak(vec3 c) { return max(c.r, max(c.g, c.b)); }
  float ex(vec3 c, float t) {
    float m = peak(c);
    float s = clamp(m - t + uK, 0.0, 2.0 * uK);
    return max(s * s / (4.0 * uK + 1e-4), m - t);
  }
  void main() {
    ivec2 p = ivec2(gl_FragCoord.xy) * 2;
    ivec2 mx = ivec2(uSize) - 1;
    // the surround, on a ring of taps: a speck of light stands far above it, a wide face does not
    vec2 uv = (vec2(p) + 1.0) / uSize, r = uRing / uSize, d = r * 0.7071;
    float sr = peak(texture(tScene, uv + vec2(r.x, 0.0)).rgb) + peak(texture(tScene, uv - vec2(r.x, 0.0)).rgb)
      + peak(texture(tScene, uv + vec2(0.0, r.y)).rgb) + peak(texture(tScene, uv - vec2(0.0, r.y)).rgb)
      + peak(texture(tScene, uv + d).rgb) + peak(texture(tScene, uv - d).rgb)
      + peak(texture(tScene, uv + vec2(d.x, -d.y)).rgb) + peak(texture(tScene, uv + vec2(-d.x, d.y)).rgb);
    float t = max(uT, min(uKs * sr * 0.125, uCap));
    float e = ex(texelFetch(tScene, min(p, mx), 0).rgb, t)
      + ex(texelFetch(tScene, min(p + ivec2(1, 0), mx), 0).rgb, t)
      + ex(texelFetch(tScene, min(p + ivec2(0, 1), mx), 0).rgb, t)
      + ex(texelFetch(tScene, min(p + ivec2(1, 1), mx), 0).rgb, t);
    gl_FragColor = vec4(min(e * 0.25, 64.0));
  }
`,O=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tSrc;
  uniform vec2 uOff; // tap offsets, uv
  uniform float uSoft;
  void main() {
    float e = texture(tSrc, vUv + uOff * vec2(-1.0, -1.0)).r + texture(tSrc, vUv + uOff * vec2(1.0, -1.0)).r
      + texture(tSrc, vUv + uOff * vec2(-1.0, 1.0)).r + texture(tSrc, vUv + uOff * vec2(1.0, 1.0)).r;
    e *= 0.25;
    gl_FragColor = vec4(e * e / (e + uSoft));
  }
`,k=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tSrc;
  uniform vec2 uD0, uD1; // one texel along each line, uv
  uniform vec4 uA;       // each arm's falloff per texel
  uniform float uStep;   // 1, 4, 16
  void main() {
    vec4 c = vec4(0.0);
    for (int s = 0; s < 4; s++) {
      float fs = float(s) * uStep;
      vec4 w = exp(log(uA) * fs);
      c.r += w.r * texture(tSrc, vUv + uD0 * fs).r;
      c.g += w.g * texture(tSrc, vUv - uD0 * fs).g;
      c.b += w.b * texture(tSrc, vUv + uD1 * fs).b;
      c.a += w.a * texture(tSrc, vUv - uD1 * fs).a;
    }
    gl_FragColor = c;
  }
`,A=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tA, tB, tSrc;
  uniform vec4 uOnA, uOnB;
  uniform float uArms, uGain;
  uniform vec3 uTint;
  void main() {
    // every arm starts with the source itself: count it once
    float star = dot(texture(tA, vUv), uOnA) + dot(texture(tB, vUv), uOnB) - (uArms - 1.0) * texture(tSrc, vUv).r;
    gl_FragColor = vec4(uTint * max(star, 0.0) * uGain, 1.0);
  }
`,j=(e,t,n)=>e+(t-e)*n,M=class{constructor(a){this.fx=a,this.object3d=null,this.level=1,this.dark=0,this.lines=_,this.div=2,this.dpr=1,this.mobile=!1,this.pxW=0,this.pxH=0,this.rt={},this.rtOpts={type:e,depthBuffer:!1,minFilter:t,magFilter:t,generateMipmaps:!1,wrapS:n,wrapT:n},this.bright=s(D,{tScene:{value:null},uSize:{value:new r(1,1)},uT:{value:c},uK:{value:u},uRing:{value:d},uKs:{value:f},uCap:{value:p}}),this.source=s(O,{tSrc:{value:null},uOff:{value:new r},uSoft:{value:h}}),this.streak=s(k,{tSrc:{value:null},uD0:{value:new r},uD1:{value:new r},uA:{value:new o(.9,.9,.9,.9)},uStep:{value:1}}),this.add=s(A,{tA:{value:null},tB:{value:null},tSrc:{value:null},uOnA:{value:new o(1,1,1,1)},uOnB:{value:new o(0,0,0,0)},uArms:{value:4},uGain:{value:1},uTint:{value:new i(1,1,1)}},{blending:5,blendEquation:100,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,transparent:!0})}build(){for(let e in this.rt)this.rt[e].dispose();if(this.rt={},!this.pxW||!this.pxH)return;let e=Math.max(1,Math.round(this.pxW/2)),t=Math.max(1,Math.round(this.pxH/2)),n=this.div===2?e:Math.max(1,Math.round(e/2)),r=this.div===2?t:Math.max(1,Math.round(t/2)),i=this.rtOpts;this.rt={half:new a(e,t,i),src:new a(n,r,i),a0:new a(n,r,i),a1:new a(n,r,i),b0:new a(n,r,i),b1:new a(n,r,i)},this.sw=n,this.sh=r}resize(e,t,n,r){this.pxW=n,this.pxH=r,this.build()}warm(e){let t=this.fx.stage.fs,n=t.mesh.material;try{for(let n of[this.bright,this.source,this.streak,this.add])t.mesh.material=n,e.compile(t.scene,t.camera)}catch{}t.mesh.material=n}update(e){this.level=Math.min(Math.max(e.g?.fx??1,0),1),this.dark=Math.min(Math.max(e.dark,0),1);let t=e.tier===`low`;this.lines=t?2:_,this.dpr=e.dpr||1,this.mobile=e.mobile;let n=t?4:2;n!==this.div&&(this.div=n,this.build())}arms(e,t,n,r,i,a,o,s,c){let l=this.streak.uniforms,u=this.sw,d=this.sh;l.uD0.value.set(Math.cos(i)/u,Math.sin(i)/d),l.uD1.value.set(Math.cos(a)/u,Math.sin(a)/d);let f=Math.exp(-1/o),p=s>0?Math.exp(-1/s):.5;l.uA.value.set(f,f,p,p);let m=this.rt.src,h=n;for(let i=0;i<c;i++)l.tSrc.value=m.texture,l.uStep.value=4**i,t.render(e,this.streak,h),m=h,h=h===n?r:n;return m}afterBloom(e,t){let n=this.rt;if(!n.half||this.level<=.001||!t.levels||!t.levels[0])return;let r=this.fx.stage.fs,i=this.dark,a=this.bright.uniforms;a.tScene.value=t.scene,a.uSize.value.set(t.pxW,t.pxH),a.uT.value=j(c,l,i),a.uRing.value=d*this.dpr,a.uCap.value=j(p,m,i),r.render(e,this.bright,n.half);let o=this.source.uniforms;o.tSrc.value=n.half.texture;let s=this.div===2?.5:1;o.uOff.value.set(s/n.half.width,s/n.half.height),o.uSoft.value=j(h,g,i),r.render(e,this.source,n.src);let u=this.lines,f=Math.PI/u,_=j(y,b,i)*(this.mobile?S:1)*this.dpr/this.div,D=_*x*3<16?2:3,O=this.arms(e,r,n.a0,n.a1,v,v+f,_*x,_,D),k=null;u>2&&(k=this.arms(e,r,n.b0,n.b1,v+2*f,0,_,0,D));let A=this.add.uniforms;A.tA.value=O.texture,A.tB.value=k?k.texture:O.texture,A.uOnB.value.set(+!!k,+!!k,0,0),A.tSrc.value=n.src.texture,A.uArms.value=u*2;let M=Math.max(this.fx.stage.post?.final?.uniforms?.uBloom?.value??.08,.02);A.uGain.value=j(C,w,i)*this.level/M,A.uTint.value.set(j(T[0],E[0],i),j(T[1],E[1],i),j(T[2],E[2],i)),r.render(e,this.add,t.levels[0],!1)}dispose(){for(let e in this.rt)this.rt[e].dispose();this.bright.dispose(),this.source.dispose(),this.streak.dispose(),this.add.dispose()}};export{M as default};