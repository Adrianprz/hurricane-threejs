attribute float aAlpha;
varying float vAlpha;
varying float vY;

void main() {
  vAlpha = aAlpha;
  vY = position.y;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
