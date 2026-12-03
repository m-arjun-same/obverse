var e=`
  #ifndef PI
  #define PI 3.141592653589793
  #endif
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  vec3 toLinear(vec3 c) {
    c = max(c, 0.0);
    return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
  }
  vec3 toSRGB(vec3 c) {
    c = max(c, 0.0);
    return mix(12.92 * c, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  }
  vec3 toneACES(vec3 x) {
    x = max(x, 0.0);
    return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
  }
  vec3 inverseTone(vec3 y) {
    y = clamp(y, 0.0, 0.985);
    vec3 a = 2.51 - 2.43 * y;
    vec3 b = 0.03 - 0.59 * y;
    vec3 c = -0.14 * y;
    return (-b + sqrt(max(b * b - 4.0 * a * c, 0.0))) / (2.0 * a);
  }
  float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  // Khronos PBR Neutral (three's NeutralToneMapping): identity below 0.76 apart from a small dark
  // offset, then a soft shoulder with a little desaturation. Truest colours for the enamel and gold.
  vec3 toneNeutral(vec3 color) {
    const float S = 0.76;
    const float D = 0.15;
    color = max(color, 0.0);
    float x = min(color.r, min(color.g, color.b));
    float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
    color -= offset;
    float peak = max(color.r, max(color.g, color.b));
    if (peak < S) return color;
    float d = 1.0 - S;
    float newPeak = 1.0 - d * d / (peak + d - S);
    color *= newPeak / peak;
    float g = 1.0 - 1.0 / (D * (peak - newPeak) + 1.0);
    return mix(color, vec3(newPeak), g);
  }
  // its exact inverse (display-linear in, scene-linear out), for the page background
  vec3 inverseNeutral(vec3 y) {
    const float S = 0.76;
    const float D = 0.15;
    y = clamp(y, 0.0, 0.995);
    float d = 1.0 - S;
    float np = max(y.r, max(y.g, y.b));
    vec3 c = y;
    if (np >= S) {
      float peak = d * d / (1.0 - np) - d + S;
      float g = 1.0 - 1.0 / (D * (peak - np) + 1.0);
      c = (y - g * np) / (1.0 - g) * (peak / np);
    }
    float cm = min(c.r, min(c.g, c.b));
    if (cm >= 0.04) return c + 0.04;
    float xm = sqrt(max(cm, 0.0) / 6.25);
    return c + (xm - cm);
  }
  // the curve in use: uTone 1 = Neutral (default), 0 = the ACES fit
  vec3 toneMap(vec3 c, float mode) { return mode > 0.5 ? toneNeutral(c) : toneACES(c); }
  vec3 inverseToneMap(vec3 y, float mode) { return mode > 0.5 ? inverseNeutral(y) : inverseTone(y); }
`;export{e as t};