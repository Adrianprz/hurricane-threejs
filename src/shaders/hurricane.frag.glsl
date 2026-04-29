uniform vec3 color;
uniform float opacity;
uniform float uDrawProgress;
varying float vAlpha;
varying float vY;

void main() {
  float h = (vY + 2.0) / 6.0;
  float edge = 1.0 - smoothstep(uDrawProgress, uDrawProgress + 0.03, h);
  float finalAlpha = opacity * vAlpha * edge;
  
  if(finalAlpha < 0.001) discard;

  gl_FragColor = vec4(color, finalAlpha);
}
