/**
 * Rotates the bottle in the product photo without redrawing it.
 *
 * A round bottle keeps its outline, water and reflections while it turns; only what
 * is on its surface moves. So the photo stays put, and the difference between it and
 * `baseUrl` (the same photo without logo, droplets and ridges, see
 * scripts/make-bottle-base.py) slides around the curve. Facing the front, the result
 * is the photo itself.
 */
export interface RotatingBottle {
  /** Stops all rendering while `false`. */
  setActive(active: boolean): void;
  dispose(): void;
}

interface RotatingBottleOptions {
  photo: HTMLImageElement;
  baseUrl: string;
  /** The browser dropped the WebGL context: show the plain photo again. */
  onContextLost: () => void;
}

const SPIN_SPEED = 0.9; // radians per second
const DRAG_SPEED = 0.012; // radians per pixel

/** Row, left edge and right edge of the bottle, in photo pixels. */
const OUTLINE = [
  [134, 312, 408],
  [142, 304, 416],
  [196, 303, 417],
  [204, 301, 419],
  [210, 311, 411],
  [225, 310, 411],
  [240, 299, 422],
  [258, 286, 436],
  [280, 273, 450],
  [305, 263, 458],
  [335, 253, 467],
  [365, 250, 470],
  [395, 251, 470],
  [480, 252, 469],
  [552, 252, 469],
  [560, 250, 469],
  [585, 254, 467],
  [605, 260, 460],
  [630, 264, 457],
  [660, 261, 458],
  [680, 258, 461],
  [700, 253, 466],
  [720, 251, 469],
  [760, 251, 469],
  [790, 254, 466],
  [815, 261, 459],
  [828, 275, 445],
  [836, 300, 420],
];

const VERTEX_SHADER = `#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform sampler2D uPhoto;
uniform sampler2D uBase;
uniform vec3 uOutline[${OUTLINE.length}];
uniform vec2 uSize;
uniform float uAngle;
out vec4 color;
const float PI = 3.14159265;

// Details near the outline are too squeezed in the photo to be moved.
float movable(float u) {
  return 1.0 - smoothstep(0.7, 0.9, abs(u));
}

float onLogo(float u) {
  return 1.0 - smoothstep(0.955, 0.99, abs(u));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 edges = uOutline[0].yz;
  for (int i = 1; i < ${OUTLINE.length}; i++) {
    vec3 a = uOutline[i - 1];
    vec3 b = uOutline[i];
    if (p.y >= a.x) edges = mix(a.yz, b.yz, clamp((p.y - a.x) / (b.x - a.x), 0.0, 1.0));
  }
  float center = (edges.x + edges.y) * 0.5;
  float radius = (edges.y - edges.x) * 0.5;
  float u = (p.x - center) / radius;

  float theta = asin(clamp(u, -1.0, 1.0));
  // The photo shows one side; the back repeats it, so the logo comes round twice per turn.
  float source = mod(theta - uAngle + PI * 0.5, PI) - PI * 0.5;
  float logoRows = smoothstep(438.0, 446.0, p.y) * (1.0 - smoothstep(512.0, 520.0, p.y));
  float turned = smoothstep(0.0, 0.45, abs(sin(uAngle)));
  float s = sin(source);

  // Sampled before branching so the mipmap level is always defined.
  vec2 from = vec2(center + s * radius, p.y) / uSize;
  vec3 photoFrom = texture(uPhoto, from).rgb;
  vec3 baseFrom = texture(uBase, from).rgb;
  vec3 plain = textureLod(uPhoto, p / uSize, 0.0).rgb;
  vec3 base = textureLod(uBase, p / uSize, 0.0).rgb;

  // The photo has no usable detail for the bottle's sides. Fill them with the front's
  // droplets and ridges a quarter turn round, so no side of the bottle looks blank.
  float side = sin(mod(theta - uAngle, PI) - PI * 0.5);
  vec2 sideFrom = vec2(center + side * radius, p.y) / uSize;
  vec3 sideDetail = texture(uPhoto, sideFrom).rgb - texture(uBase, sideFrom).rgb;
  float fill = (1.0 - movable(s)) * movable(side) * movable(u) * turned;

  vec3 surface = base + (photoFrom - baseFrom) * movable(s) + sideDetail * fill +
    (plain - base) * (1.0 - movable(u));
  // Ink filters the light behind it, so the logo multiplies instead of adding.
  vec3 ink = mix(vec3(1.0), photoFrom / max(baseFrom, 0.02), onLogo(s));
  vec3 rest = mix(vec3(1.0), plain / max(base, 0.02), 1.0 - onLogo(u));
  vec3 label = base * ink * rest;
  bool inside = abs(u) < 1.0 && p.y > 136.0 && p.y < 832.0;
  color = vec4(inside ? mix(surface, label, logoRows) : plain, 1.0);
}`;

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Could not create shader');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Bottle shader failed: ${gl.getProgramInfoLog(program)}`);
  }
  return program;
}

function createTexture(gl: WebGL2RenderingContext, unit: number, image: HTMLImageElement) {
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const anisotropic = gl.getExtension('EXT_texture_filter_anisotropic');
  if (anisotropic) gl.texParameteri(gl.TEXTURE_2D, anisotropic.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  return texture;
}

/** Throws if the device has no hardware-accelerated WebGL; the caller keeps the photo. */
export async function createRotatingBottle(
  canvas: HTMLCanvasElement,
  { photo, baseUrl, onContextLost }: RotatingBottleOptions
): Promise<RotatingBottle> {
  const base = new Image();
  base.src = baseUrl;
  await Promise.all([photo.decode(), base.decode()]);

  const gl = canvas.getContext('webgl2', { alpha: false, failIfMajorPerformanceCaveat: true });
  if (!gl) throw new Error('WebGL is not available');

  canvas.width = photo.naturalWidth;
  canvas.height = photo.naturalHeight;
  gl.viewport(0, 0, canvas.width, canvas.height);

  const program = createProgram(gl);
  gl.useProgram(program);
  const textures = [createTexture(gl, 0, photo), createTexture(gl, 1, base)];
  gl.uniform1i(gl.getUniformLocation(program, 'uPhoto'), 0);
  gl.uniform1i(gl.getUniformLocation(program, 'uBase'), 1);
  gl.uniform2f(gl.getUniformLocation(program, 'uSize'), canvas.width, canvas.height);
  gl.uniform3fv(gl.getUniformLocation(program, 'uOutline'), OUTLINE.flat());
  const angleLocation = gl.getUniformLocation(program, 'uAngle');

  let angle = 0;
  let flick = 0;
  let dragging = false;
  let dragX = 0;
  let previous = 0;
  let frame = 0;

  const draw = () => {
    gl.uniform1f(angleLocation, angle);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const loop = (now: number) => {
    // Capped, so returning to the tab does not make the bottle jump.
    const delta = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
    previous = now;
    flick *= Math.exp(-(dragging ? 12 : 2) * delta);
    if (!dragging) {
      // Linger a little whenever the logo faces the front.
      const pace = 0.4 + 0.6 * Math.sin(angle) ** 2;
      angle += (SPIN_SPEED * pace + flick) * delta;
    }
    draw();
    frame = requestAnimationFrame(loop);
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    dragging = true;
    dragX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!dragging) return;
    const moved = (e.clientX - dragX) * DRAG_SPEED;
    dragX = e.clientX;
    angle += moved;
    // Remembered so the bottle keeps spinning after a flick.
    flick = Math.max(-9, Math.min(9, moved * 60));
  };
  const onPointerUp = () => {
    dragging = false;
  };
  const onLost = () => {
    cancelAnimationFrame(frame);
    onContextLost();
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('webglcontextlost', onLost);
  draw();

  return {
    setActive(active) {
      cancelAnimationFrame(frame);
      previous = 0;
      if (active) frame = requestAnimationFrame(loop);
    },
    dispose() {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('webglcontextlost', onLost);
      textures.forEach((texture) => gl.deleteTexture(texture));
      gl.deleteProgram(program);
    },
  };
}
