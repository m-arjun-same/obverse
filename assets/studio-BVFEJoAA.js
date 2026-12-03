import{$ as e,L as t,O as n,P as r,U as i,Xt as a,Yt as o,gn as s,nt as c}from"./three.core-zelGVD5N.js";import{t as l}from"./three.module-BPUaK0vX.js";var u=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,d=`
  precision highp float;
  varying vec2 vUv;
  uniform float uMode;
  #define PI 3.141592653589793

  // a soft rounded rectangle light seen from the centre of the sphere: c = its direction, half sizes
  // in tangent units (tan of the half angles), soft = edge softness; brighter toward its middle
  float panel(vec3 d, vec3 c, vec3 upHint, vec2 hs, float soft) {
    float k = dot(d, c);
    if (k <= 0.0) return 0.0;
    vec3 t1 = normalize(cross(upHint, c));
    vec3 t2 = cross(c, t1);
    vec2 p = vec2(dot(d, t1), dot(d, t2)) / k;
    vec2 q = abs(p) - hs + soft;
    float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - soft;
    float edge = 1.0 - smoothstep(-soft * 0.6, soft * 0.6, sd);
    vec2 u = p / hs;
    return edge * (1.0 - 0.22 * clamp(dot(u, u), 0.0, 1.0));
  }

  vec3 studio(vec3 d) {
    float e = d.y;
    // bright walls: champagne gold needs reflections near 1.0 to read as gold, not bronze
    vec3 wall = mix(vec3(0.42, 0.412, 0.4), vec3(0.64, 0.632, 0.62), smoothstep(0.0, 0.85, e));
    // a lit seamless sweep below (so rims reflect warm light underneath), darkening toward the nadir
    vec3 floorC = mix(vec3(0.17, 0.164, 0.155), vec3(0.05), smoothstep(-0.08, -0.95, e));
    vec3 c = mix(floorC, wall, smoothstep(-0.07, 0.04, e));
    // black flag on the camera side, so faces turned to the viewer stay deep
    c *= 1.0 - 0.45 * panel(d, normalize(vec3(0.0, 0.08, 1.0)), vec3(0.0, 1.0, 0.0), vec2(0.95, 0.5), 0.35);
    vec3 W = vec3(1.0, 0.985, 0.965);
    // big overhead softbox
    c += W * 2.8 * panel(d, normalize(vec3(0.0, 1.0, 0.32)), vec3(0.0, 0.0, -1.0), vec2(0.62, 0.42), 0.08);
    // long strips: key front left, fill front right, rims behind
    c += W * 7.0 * panel(d, normalize(vec3(-0.78, 0.18, 0.6)), vec3(0.0, 1.0, 0.0), vec2(0.075, 0.9), 0.02);
    c += W * 3.6 * panel(d, normalize(vec3(0.82, 0.1, 0.56)), vec3(0.0, 1.0, 0.0), vec2(0.05, 0.8), 0.016);
    c += W * 9.0 * panel(d, normalize(vec3(-0.86, 0.22, -0.46)), vec3(0.0, 1.0, 0.0), vec2(0.06, 0.9), 0.02);
    c += W * 7.5 * panel(d, normalize(vec3(0.88, 0.16, -0.44)), vec3(0.0, 1.0, 0.0), vec2(0.06, 0.9), 0.02);
    // a thin low bar in front (one crisp line across faces and rims)
    c += W * 2.2 * panel(d, normalize(vec3(0.0, -0.16, 1.0)), vec3(0.0, 1.0, 0.0), vec2(0.75, 0.016), 0.008);
    // a soft high panel in front (lacquer sheen) and one behind, high
    c += W * 1.4 * panel(d, normalize(vec3(0.18, 0.5, 0.85)), vec3(0.0, 1.0, 0.0), vec2(0.32, 0.16), 0.08);
    c += W * 1.2 * panel(d, normalize(vec3(0.0, 0.55, -0.84)), vec3(0.0, 1.0, 0.0), vec2(0.5, 0.2), 0.08);
    return c;
  }

  vec3 vault(vec3 d) {
    float e = d.y;
    vec3 c = mix(vec3(0.0012, 0.0013, 0.0016), vec3(0.005, 0.0055, 0.0075), smoothstep(-0.1, 0.7, e));
    vec3 cobalt = vec3(0.07, 0.11, 1.0);
    vec3 gold = vec3(1.0, 0.64, 0.28);
    c += cobalt * 10.0 * panel(d, normalize(vec3(-0.92, 0.12, -0.26)), vec3(0.0, 1.0, 0.0), vec2(0.05, 0.95), 0.02);
    c += gold * 8.0 * panel(d, normalize(vec3(0.92, 0.08, -0.3)), vec3(0.0, 1.0, 0.0), vec2(0.05, 0.95), 0.02);
    c += cobalt * 2.4 * panel(d, normalize(vec3(-0.62, 0.3, 0.72)), vec3(0.0, 1.0, 0.0), vec2(0.04, 0.5), 0.02);
    c += gold * 2.0 * panel(d, normalize(vec3(0.62, 0.24, 0.74)), vec3(0.0, 1.0, 0.0), vec2(0.04, 0.5), 0.02);
    // broad, dim coloured washes so faces turned a little to either side pick up the strip colours
    c += cobalt * 0.22 * panel(d, normalize(vec3(-0.7, 0.15, 0.5)), vec3(0.0, 1.0, 0.0), vec2(0.6, 0.7), 0.4);
    c += gold * 0.2 * panel(d, normalize(vec3(0.7, 0.1, 0.5)), vec3(0.0, 1.0, 0.0), vec2(0.6, 0.7), 0.4);
    c += vec3(0.8, 0.85, 1.0) * 0.9 * panel(d, normalize(vec3(0.0, 1.0, 0.25)), vec3(0.0, 0.0, -1.0), vec2(0.5, 0.35), 0.1);
    c += vec3(0.9, 0.92, 1.0) * 1.4 * panel(d, normalize(vec3(0.0, -0.1, 1.0)), vec3(0.0, 1.0, 0.0), vec2(0.6, 0.02), 0.01);
    c += vec3(0.85, 0.88, 1.0) * 0.5 * panel(d, normalize(vec3(0.12, 0.42, 0.9)), vec3(0.0, 1.0, 0.0), vec2(0.3, 0.14), 0.1);
    return c;
  }

  void main() {
    float lon = (vUv.x - 0.5) * 2.0 * PI;
    float lat = (vUv.y - 0.5) * PI;
    vec3 d = vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon));
    vec3 col = uMode < 0.5 ? studio(d) : vault(d);
    gl_FragColor = vec4(col, 1.0);
  }
`;function f(f,p=`studio`,{size:m=512}={}){let h=m*4,g=new s(h,h/2,{type:n,depthBuffer:!1,magFilter:r,minFilter:r,generateMipmaps:!1,colorSpace:t}),_=new a({vertexShader:u,fragmentShader:d,uniforms:{uMode:{value:+(p===`vault`)}},depthTest:!1,depthWrite:!1}),v=new c(2,2),y=new i(v,_);y.frustumCulled=!1;let b=new o;b.add(y);let x=new e(-1,1,1,-1,0,1),S=f.getRenderTarget();f.setRenderTarget(g),f.render(b,x),f.setRenderTarget(S),g.texture.mapping=303;let C=new l(f),w=C.fromEquirectangular(g.texture);C.dispose(),g.dispose(),_.dispose(),v.dispose();let T=w.texture;return T.name=`obv-studio-`+p,T.dispose=()=>w.dispose(),T}export{f as createStudioEnvironment};