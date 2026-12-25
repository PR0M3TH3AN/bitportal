// packages/sdk/src/hyperspace.ts
var HYPERSPACE = {
  /** The pattern's time for each second of the day's: streaks pass at 4 to 5 metres a second, about half as fast as in the main door. */
  pace: 0.5,
  /** The pattern's time starts again at 0 here, for the shader's precision (each 68 minutes, a single step). */
  loop: 2048,
  /** The streaks' own blue: the main door's (`MAIN_DOOR_HYPERSPACE`, gate-size.ts; a test holds them the same). */
  blue: "#5aa8ff",
  /** Walls of streaks drawn in a headset. */
  layers: 2,
  /** The pattern's own ground, as sRGB: drawn plain until its program is ready, so that nothing goes dark. */
  ground: [30, 64, 100],
  /** The most a drawing's own clock may be from the day's before it goes there at once: after a pause, say. */
  slack: 0.05
};
var hyperspaceTime = (ms) => ms / 1e3 * HYPERSPACE.pace % HYPERSPACE.loop;
function hyperspaceClock(day = Date.now) {
  let at = NaN;
  return (seconds, moving) => {
    if (!moving) return at = NaN, 0;
    const now = hyperspaceTime(day());
    const own = at + Math.max(0, seconds) * HYPERSPACE.pace;
    const off = now - own;
    return at = Math.abs(off) < HYPERSPACE.slack ? own + off * 0.05 : now;
  };
}
var hyperspaceField = `
      float hash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
      vec3 hyperspace(vec3 D, vec2 o, float axial, bool surrounding){
        float into = abs(D.z) + 1e-4;
        vec2 dxy = D.xy;
        vec3 c = uBlue * 0.05;
        float a = dot(dxy, dxy) + 1e-6;
        for (int i = 0; i < 3; i++) {
          if (float(i) >= uLayers) break;
          float fi = float(i);
          float R = 1.5 + fi * 0.75;
          float b = dot(o, dxy);
          float cc = dot(o, o) - R * R;
          float t = (-b + sqrt(max(b * b - a * cc, 0.0))) / a;
          vec2 q = o + dxy * t;
          // Signed distance keeps the same particles continuous through the side view.
          float w = surrounding ? axial + t * D.z : t * into;
          float ang = atan(q.y, q.x) / 6.2831853 + 0.5;
          float N = 70.0 + fi * 40.0;
          float cell = floor(ang * N);
          float h = hash(cell + fi * 101.0);
          float across = abs(fract(ang * N) - 0.5);
          float line = 1.0 - smoothstep(0.0, 0.18, across);
          float seg = fract(w * (0.07 + 0.05 * h) + uTime * (0.55 + 0.6 * h) + h * 9.0);
          float streak = (1.0 - smoothstep(0.0, 0.42, seg)) * smoothstep(0.0, 0.03, seg) * step(0.35, h);
          float fade = exp(-abs(w) * 0.045);
          if (!surrounding) fade *= smoothstep(0.0, 1.2, w);
          vec3 tint = mix(uBlue * 1.25, vec3(0.85, 0.94, 1.0), streak * streak * 0.6 + 0.1 * h);
          c += tint * line * streak * fade * (1.1 - fi * 0.22);
          // Diffuse blue light only. No opaque surface at the particle radii.
          c += uBlue * 0.05 * fade * (1.0 - fi * 0.3);
        }
        // Far away, down the axis: a dark heart with a few still stars.
        float far = 1.0 - smoothstep(0.0, 0.35, length(dxy) / into);
        vec2 sp = D.xy / into * 45.0;
        vec2 sc = floor(sp);
        float star = step(0.9, hash(sc.x + sc.y * 57.0)) * (1.0 - smoothstep(0.0, 0.12, length(fract(sp) - 0.5)));
        c = mix(c, vec3(0.0, 0.005, 0.02) + star * vec3(0.55, 0.7, 1.0) * 0.5, far * 0.85);
        return c;
      }`;

// packages/sdk/src/stars.ts
var VERTEX = `#version 300 es
in vec2 corner;
uniform mat4 proj, view;
out vec3 ray;
void main() {
  ray = (inverse(proj) * vec4(corner, -1.0, 1.0)).xyz * mat3(view);
  gl_Position = vec4(corner, 0.0, 1.0);
}`;
var FRAGMENT = `#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 front, eye, uBlue;
uniform float uTime, uLayers, opening;
out vec4 colour;
${hyperspaceField}
void main() {
  vec3 v = normalize(ray);
  vec3 right = vec3(-front.z, 0.0, front.x);
  vec3 D = vec3(dot(v, right), v.y, dot(v, front));
  float alpha = 1.0;
  if (opening > 0.0) alpha = smoothstep(-min(0.16, 0.3 * opening), 0.0, 1.0 - D.z - 2.16 * opening * opening);
  vec3 c = hyperspace(D, vec2(dot(eye, right), eye.y), dot(eye, front), true);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  colour = vec4(c * alpha, alpha);
}`;
var NAMES = ["proj", "view", "front", "eye", "uBlue", "uTime", "uLayers", "opening"];
var linear = (hex) => [1, 3, 5].map((i) => {
  const v = parseInt(hex.slice(i, i + 2), 16) / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
});
function createStars(gl, o = {}) {
  if (!gl || gl.isContextLost()) return null;
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  const program = gl.createProgram();
  const shape = gl.createVertexArray();
  const corners = gl.createBuffer();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(program, 0, "corner");
  gl.linkProgram(program);
  gl.bindVertexArray(shape);
  gl.bindBuffer(gl.ARRAY_BUFFER, corners);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  const blue = linear(HYPERSPACE.blue);
  const [r, g, b] = HYPERSPACE.ground.map((v) => v / 255);
  let at = null;
  let done = false;
  return {
    draw(views, { time, front = [0, -1], open = 0 }) {
      if (done || gl.isContextLost()) return "lost";
      if (!at && (!parallel || gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR))) {
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return "lost";
        at = Object.fromEntries(NAMES.map((n) => [n, gl.getUniformLocation(program, n)]));
      }
      const alpha = open > 0 ? 0 : 1;
      gl.clearColor(r * alpha, g * alpha, b * alpha, alpha);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (!at) return "ground";
      gl.useProgram(program);
      gl.bindVertexArray(shape);
      gl.uniform3f(at.front, front[0], 0, front[1]);
      gl.uniform3f(at.uBlue, blue[0], blue[1], blue[2]);
      gl.uniform1f(at.uTime, time);
      gl.uniform1f(at.uLayers, o.layers ?? HYPERSPACE.layers);
      gl.uniform1f(at.opening, Math.min(1, Math.max(0, open)));
      for (const v of views) {
        gl.viewport(v.x, v.y, v.width, v.height);
        gl.uniformMatrix4fv(at.proj, false, v.proj);
        gl.uniformMatrix4fv(at.view, false, v.view);
        gl.uniform3f(at.eye, v.eye?.[0] ?? 0, v.eye?.[1] ?? 0, v.eye?.[2] ?? 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      gl.bindVertexArray(null);
      return "stars";
    },
    dispose() {
      if (done) return;
      done = true;
      gl.deleteProgram(program);
      gl.deleteBuffer(corners);
      gl.deleteVertexArray(shape);
    }
  };
}
function flatView(width, height, fov = 70) {
  const f = 1 / Math.tan(fov * Math.PI / 360);
  return { x: 0, y: 0, width, height, proj: [f * height / width, 0, 0, 0, 0, f, 0, 0, 0, 0, -1, -1, 0, 0, -0.1, 0], view: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] };
}

export {
  HYPERSPACE,
  hyperspaceTime,
  hyperspaceClock,
  hyperspaceField,
  createStars,
  flatView
};
