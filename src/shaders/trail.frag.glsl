uniform float time;
uniform float offset;
uniform float speed;
uniform float fadeIn;
varying vec2 vUv;

void main() {

  float t = vUv.x;
  float local = mod(time * speed + offset, 2.0);
  float d = local - t;

  float trail = smoothstep(0.4, 0.0, d) * step(0.0, d);
  float head = smoothstep(0.05, 0.0, d) * step(0.0, d);

  float alpha = (trail + head * 1.5) * fadeIn;

  float width = pow(smoothstep(1.0, 0.0, t), 2.0);

  vec3 color = vec3(1.0, 0.5, 0.2) * alpha * 2.0;

  gl_FragColor = vec4(color, alpha * width);
}
