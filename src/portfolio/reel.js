import { useProgram } from "./graphics.js";

// A flexible print, projected in units of one card width. The extra margin holds its shadow.
const vertex = `
attribute vec2 point;
uniform vec2 scale, cursor;
uniform float time, offset, spread, reveal, fan;
varying vec2 uv;
varying float light;
mat2 turn(float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)); }
void main() {
  uv = point;
  float side = clamp(offset, -1., 1.);
  float edge = abs(side);
  float front = 1. - edge;
  float bend = sin(side * 3.14159);
  float wave = time * 1.35 + 1.8 * offset;
  vec3 p = vec3(point.x, point.y * .625, 0.);
  float curl = .32 * bend + .46 * (1. - reveal) + .018 * sin(wave);
  p.z += (p.x * p.x - .16) * curl;
  p.y += .026 * bend * sin(4. * p.x);
  p.yz = turn(.08 * cursor.y + .025 * sin(wave) + .72 * (1. - reveal)) * p.yz;
  p.xz = turn(-.45 * side + .12 * cursor.x * front + .26 * bend) * p.xz;
  p.xy = turn(.14 * side + .018 * sin(wave) - .045 * front + .38 * (1. - reveal)) * p.xy;
  p.z -= .54 * edge + .75 * (1. - reveal);
  p.xy *= 2.1 / (2.1 - p.z);
  p.y += .012 * sin(wave) + .018 * cursor.y - .038 * edge + .055 * abs(bend) + .32 * (1. - reveal);
  p.y += fan * side;
  p.x += (spread + .18 * abs(bend)) * offset * (.25 + .75 * reveal) + .025 * cursor.x * (1. + edge);
  light = 1. - .26 * edge + curl * point.x * .56;
  gl_Position = vec4(p.xy * scale * vec2(1., -1.), 0., 1.);
}`;

const fragment = `
precision highp float;
uniform sampler2D photo;
uniform float offset, time;
uniform vec2 cursor;
varying vec2 uv;
varying float light;
void main() {
  vec2 edge = abs(uv) - .5;
  if (max(edge.x, edge.y) > 0.) {
    vec2 d = max((abs(uv - vec2(.007,.037)) - .493) * vec2(1.,.625), 0.);
    gl_FragColor = vec4(0., 0., 0., .32 * exp(-dot(d,d) * 680.));
    return;
  }
  vec2 image = uv / vec2(.958,.933) + .5;
  vec3 color = texture2D(photo, image).rgb;
  if (max(abs(image.x - .5),abs(image.y - .5)) > .5) color = vec3(1.,.97,.90);
  float stripe = uv.x + uv.y * .29 - .45 * cursor.x + offset * 1.3 + .42 * sin(time * .84);
  float sheen = exp(-stripe * stripe * 31.) * (.045 + .13 * min(1., abs(offset)));
  gl_FragColor = vec4(color * light + sheen, 1.);
}`;

export function createReel(canvas, images) {
  const gl = canvas.getContext("webgl", { antialias: true, depth: false });
  if (!gl) return null;
  const program = useProgram(gl, vertex, fragment);
  const loc = Object.fromEntries(
    ["scale", "cursor", "spread", "offset", "time", "reveal", "fan"].map((name) => [
      name,
      gl.getUniformLocation(program, name),
    ]),
  );
  // A strip of vertical slices keeps the page curl smooth even in close-up.
  const points = new Float32Array(49 * 4);
  for (let i = 0; i <= 48; i++) {
    points[i * 4] = points[i * 4 + 2] = (i / 48 - 0.5) * 1.22;
    points[i * 4 + 1] = -0.68;
    points[i * 4 + 3] = 0.68;
  }
  const mesh = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  const point = gl.getAttribLocation(program, "point");
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const textures = [];
  function draw(index, position) {
    const id = (index + images.length) % images.length;
    const img = images[id];
    if (!textures[id]) {
      // The browser can know the dimensions before the full texture is available.
      if (!img.complete || !img.naturalWidth) return false;
      textures[id] = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, textures[id]);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    } else gl.bindTexture(gl.TEXTURE_2D, textures[id]);
    gl.uniform1f(loc.offset, index - position);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, points.length / 2);
    return true;
  }
  return {
    resize(width, height, size) {
      const ratio = Math.min(devicePixelRatio, 2, 2400 / width, 1600 / height);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(loc.scale, (size * 2) / width, (size * 2) / height);
      const fan = Math.min(0.3, Math.max(0, (height / size - 0.88) * 0.43));
      gl.uniform1f(loc.fan, fan);
      gl.uniform1f(loc.spread, Math.max(0.8, (width / size) * 0.44) - fan * 0.74);
    },
    render(position, reveal, time, x, y) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(loc.time, time);
      gl.uniform2f(loc.cursor, x, y);
      gl.uniform1f(loc.reveal, reveal);
      const nearest = Math.round(position);
      for (let step = 2; step > 0; step--) {
        draw(nearest - step, position);
        draw(nearest + step, position);
      }
      return draw(nearest, position);
    },
    dispose() {
      textures.forEach((texture) => gl.deleteTexture(texture));
      gl.deleteBuffer(mesh);
      gl.deleteProgram(program);
    },
  };
}
