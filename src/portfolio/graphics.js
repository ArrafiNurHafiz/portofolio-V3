// Motion samples and packed local geometry. Dimensions are metres in camera space.
const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
const mix = (a, b, t) => a + (b - a) * t;
const fit = (x, a, b) => clamp((x - a) / (b - a));
function smooth(x, a, b) {
  let t = fit(x, a, b);
  return t * t * (3 - 2 * t);
}
const { sin, cos, PI } = Math;
function mul(a, b) {
  const c = [];
  for (let i = 0; i < 9; ++i) {
    let j = i % 3,
      k = i - j;
    c.push(a[k] * b[j] + a[k + 1] * b[3 + j] + a[k + 2] * b[6 + j]);
  }
  return c;
}
const X = (a) => [1, 0, 0, 0, cos(a), -sin(a), 0, sin(a), cos(a)];
const Y = (a) => [cos(a), 0, sin(a), 0, 1, 0, -sin(a), 0, cos(a)];
const Z = (a) => [cos(a), -sin(a), 0, sin(a), cos(a), 0, 0, 0, 1];
const chain = (...m) => m.reduce(mul);
function quat(x, y, z, w) {
  const k = 2 / (x * x + y * y + z * z + w * w);
  return [
    1 - k * (y * y + z * z),
    k * (x * y - z * w),
    k * (x * z + y * w),
    k * (x * y + z * w),
    1 - k * (x * x + z * z),
    k * (y * z - x * w),
    k * (x * z - y * w),
    k * (y * z + x * w),
    1 - k * (x * x + y * y),
  ];
}
function sample(buf, frame, width, start = 0) {
  let a = Math.floor(frame),
    b = Math.ceil(frame),
    f = frame - a;
  return Array.from({ length: width }, (_, j) =>
    mix(buf[start + a * width + j], buf[start + b * width + j], f),
  );
}
function keyGeometry(buffer) {
  const src = new DataView(buffer),
    n = src.getUint32(0, true),
    count = src.getUint32(4, true);
  const vertices = new Float32Array(n * 9),
    indices = new Uint16Array(count);
  let p = 8;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 6; j++, p += 2) vertices[i * 9 + j] = src.getInt16(p, true) / 30000;
    vertices[i * 9 + 8] = src.getUint8(p++);
  }
  for (let i = 0; i < count; i++, p += 2) indices[i] = src.getUint16(p, true);
  return { vertices, indices, dynamic: false };
}
// Blend the four joint influences per vertex. A small interactive bend is
// weighted independently per finger after the recorded catch finishes.
function handGeometry(buf) {
  const n = 8441,
    indices = new Uint16Array(buf, 0, 46266);
  let ptr = indices.byteLength;
  function take(T, len) {
    let a = new T(buf, ptr, len);
    ptr += a.byteLength;
    return a;
  }
  const pos = take(Uint16Array, n * 3),
    norm = take(Uint16Array, n * 3),
    uv = take(Uint16Array, n * 2);
  const joints = take(Uint8Array, n * 4),
    weights = take(Uint16Array, n * 4),
    fingers = take(Uint8Array, n * 4);
  const frames = take(Float32Array, 46 * 36 * 7),
    vertices = new Float32Array(n * 9),
    bones = new Float32Array(36 * 12);
  for (let i = 0; i < n; i++) {
    vertices[i * 9 + 6] = uv[i * 2] / 65535;
    vertices[i * 9 + 7] = uv[i * 2 + 1] / 65535;
    vertices[i * 9 + 8] = 5;
  }
  function pose(frame, hover) {
    for (let i = 0; i < 36; i++) {
      const a = Math.floor(frame),
        b = Math.ceil(frame),
        f = frame - a,
        s = (a * 36 + i) * 7,
        t = (b * 36 + i) * 7;
      let sign = 0;
      for (let j = 0; j < 4; j++) sign += frames[s + j] * frames[t + j];
      const q = Array.from({ length: 4 }, (_, j) =>
        mix(frames[s + j], (sign < 0 ? -1 : 1) * frames[t + j], f),
      );
      bones.set(quat(...q), i * 12);
      for (let j = 4; j < 7; j++) bones[i * 12 + j + 5] = mix(frames[s + j], frames[t + j], f);
    }
    for (let i = 0; i < n; i++) {
      let k = i * 3,
        x = pos[k] / 262140 - 0.125,
        y = pos[k + 1] / 262140 - 0.125,
        z = pos[k + 2] / 262140 - 0.125;
      let a = norm[k] / 32767.5 - 1,
        b = norm[k + 1] / 32767.5 - 1,
        c = norm[k + 2] / 32767.5 - 1;
      let px = 0.0105761,
        py = -1.22526085,
        pz = 0.0485146,
        nx = 0,
        ny = 0,
        nz = 0,
        bend = 0;
      for (let j = 0; j < 4; j++) {
        let id = i * 4 + j,
          r = joints[id] * 12,
          w = weights[id] / 65535;
        bend += (fingers[id] / 255) * hover[j];
        if (!w) continue;
        px += (bones[r] * x + bones[r + 1] * y + bones[r + 2] * z + bones[r + 9]) * w;
        py += (bones[r + 3] * x + bones[r + 4] * y + bones[r + 5] * z + bones[r + 10]) * w;
        pz += (bones[r + 6] * x + bones[r + 7] * y + bones[r + 8] * z + bones[r + 11]) * w;
        nx += (bones[r] * a + bones[r + 1] * b + bones[r + 2] * c) * w;
        ny += (bones[r + 3] * a + bones[r + 4] * b + bones[r + 5] * c) * w;
        nz += (bones[r + 6] * a + bones[r + 7] * b + bones[r + 8] * c) * w;
      }
      k = i * 9;
      vertices[k] = px;
      vertices[k + 1] = -pz - 0.009 * bend;
      vertices[k + 2] = py + 0.006 * bend;
      vertices[k + 3] = nx;
      vertices[k + 4] = -nz;
      vertices[k + 5] = ny;
      vertices[k + 8] = 5 + bend;
    }
  }
  return { vertices, indices, pose, dynamic: true };
}
function stagePose(track, u, layout, mx, my, hover, press, entrance) {
  const { width: w, height: h, kx, ky, kw } = layout;
  const frame = clamp(u / 5.5) * 115;
  const [roll, spin, dx, dy, dz] = sample(track, frame, 5);
  const lift = smooth(u, 0, 0.98),
    catching = smooth(frame, 68, 96),
    light = smooth(u, 5.5, 6) * (1 - smooth(u, 7.5, 8.5));
  const rise = 1 - entrance,
    small = w < 901;
  const focus = mix(
    (kw * 0.4769) / (0.04 * 3.03),
    mix(
      Math.min(h * (small ? 1.01 : 2.19), w * (small ? 1.61 : 1.01)),
      Math.min(h * (small ? 2.42 : 2.72), w * 4.08),
      smooth(frame, 68, 96),
    ),
    lift,
  );
  const ox = mix(kx, w * 0.5, lift),
    oy = mix(ky, h * (small ? 0.5 : 0.49), lift);
  const angle = -roll;
  const startTurn = -0.43 * (1 - lift);
  // The key's embossed face stays upright at the catch after the 180° camera roll.
  const rot = chain(
    Z(angle + 0.105 * (1 - lift)),
    Y(-spin + mx * (0.18 - 0.116 * catching)),
    X(-0.63 * (1 - lift) - 0.27 * catching + my * (0.15 - 0.084 * catching)),
    Z(startTurn + PI * smooth(frame, 49, 93) - 0.08 * hover - rise * 0.42),
    Y(rise * 0.82),
  );
  const size = mix(0.04, 0.041, catching);
  const y = -dz + 0.006 * catching - 0.003 * press + 0.003 * hover + 0.042 * rise;
  const key = {
    rot,
    scale: size,
    offset: [
      (dx + 0.0017 * catching) * cos(angle) - y * sin(angle),
      dx * sin(angle) + y * cos(angle),
      dy + 0.022 * catching + 0.065 * rise,
    ],
  };
  const handFrame = clamp(((frame - 71) * 45) / 44, 0, 45);
  const hand = { rot: Z(angle), scale: 1, offset: [0, 0, 0] };
  return { key, hand, ox, oy, focus, light, handFrame, frame, hover, press, lift, roll };
}

const vertexShader = `
precision highp float;
attribute vec3 point, normal, surface;
uniform mat3 rotation;
uniform vec3 shift;
uniform float size;
uniform vec4 projection;
varying vec3 eye,n,s;
void main(){
 eye=rotation*(point*size)+shift;
 n=rotation*normal;
 s=surface;
 float w=-eye.z;
 gl_Position=vec4(eye.xy*projection.xy+projection.zw*w,1.02*w-.12,w);
}`;
const fragmentShader = `
precision highp float;
varying vec3 eye,n,s;
uniform float glow,phase,clock;
uniform sampler2D atlas;
uniform vec2 cursor;
float grain(vec2 v){
 vec3 p=fract(vec3(v.xyx)*vec3(.1031,.103,.0973));
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
vec3 tile(float i){
 vec2 st=.5*(s.xy+vec2(mod(i,2.),floor(i*.5)));
 return texture2D(atlas,vec2(st.x,1.-st.y)).rgb;
}
void main(){
 vec3 N=normalize(n),V=normalize(-eye);
 vec3 L=normalize(vec3(.58,.64,.9)+vec3(cursor*.24,0.));
 float rough=grain(gl_FragCoord.xy)-.5;
 float shine=pow(max(0.,dot(N,normalize(L+V))),44.);
 float edge=pow(1.-max(0.,dot(N,V)),3.);
 vec3 rgb;
 if(s.z>4.5){
  float i=floor(phase);
  rgb=mix(tile(i),tile(i+1.),max(fract(phase),clamp(s.z-5.,0.,1.)));
  rgb=rgb*vec3(1.55,1.39,1.28)+vec3(.075,.041,.028);
  float rim=pow(max(dot(N,normalize(vec3(-.68,-.42,.25))),0.),3.);
  rgb+=vec3(1.,.47,.23)*(.16*edge+.35*rim+shine*.55)*(.36+glow)
     +vec3(.34,.55,.94)*glow*max(0.,N.x)*edge*.65;
  rgb*=1.-.46*exp(-850.*dot(eye.xy-vec2(0.,.034),eye.xy-vec2(0.,.034)));
 }else{
  vec3 base=vec3(1.,.355,.07);
  if(s.z>.5)base=vec3(1.,.927,.78);
  if(s.z>1.5)base=vec3(.132,.12,.112);
  if(s.z>2.5)base=vec3(.33,.075,.022);
  if(s.z>3.5)base=vec3(.64,.58,.49);
  float lambert=max(0.,dot(N,L));
  float soft=max(0.,dot(N,normalize(vec3(-.5,.78,.17))));
  float bounce=max(0.,dot(N,vec3(.38,-.9,.17)));
  rgb=base*(vec3(.46,.32,.24)+lambert*.68+.16*soft+.18*bounce);
  float strip=pow(max(dot(N,normalize(vec3(-.7,.36,.51))),0.),18.);
  rgb+=vec3(1.,.89,.72)*(.33*shine+strip*.16+edge*.12);
  rgb+=glow*(vec3(.82,.29,.06)*(.13+.5*edge)+vec3(.33,.53,1.)*edge*max(N.x,0.));
  rgb+=rough*.057;
 }
 vec3 bands=.5+.5*cos(6.28318*(N.y*.48+eye.x*4.+clock*.14+vec3(.25,.08,.67)));
 float sweep=pow(max(0.,cos(11.*eye.x+9.*eye.y+clock*1.7)),4.);
 rgb+=glow*bands*(edge*.39+shine*.7+.06)*sweep;
 gl_FragColor=vec4(rgb+rough*.014,1.);
}`;
export function useProgram(gl, vertex, fragment) {
  const program = gl.createProgram();
  for (const [kind, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const sh = gl.createShader(kind);
    gl.shaderSource(sh, source);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program, sh);
    gl.deleteShader(sh);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  return program;
}

function createGL(canvas, keyMesh, handMesh, image) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: "high-performance",
  });
  if (!gl) return null;
  const program = useProgram(gl, vertexShader, fragmentShader);
  const loc = Object.fromEntries(
    ["rotation", "size", "shift", "projection", "glow", "phase", "clock", "cursor", "atlas"].map(
      (x) => [x, gl.getUniformLocation(program, x)],
    ),
  );
  const attrs = ["point", "normal", "surface"].map((x) => gl.getAttribLocation(program, x));
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) =>
    gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE),
  );
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.uniform1i(loc.atlas, 0);
  gl.enable(gl.DEPTH_TEST);
  function upload(mesh) {
    const v = gl.createBuffer(),
      el = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, v);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, mesh.dynamic ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, el);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
    return ({ rot: r, offset, scale }) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, v);
      if (mesh.dynamic) gl.bufferSubData(gl.ARRAY_BUFFER, 0, mesh.vertices);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, el);
      attrs.forEach((a, j) => {
        gl.enableVertexAttribArray(a);
        gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 36, j * 12);
      });
      gl.uniformMatrix3fv(loc.rotation, false, [
        r[0],
        r[3],
        r[6],
        r[1],
        r[4],
        r[7],
        r[2],
        r[5],
        r[8],
      ]);
      gl.uniform3fv(loc.shift, offset);
      gl.uniform1f(loc.size, scale);
      gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
    };
  }
  const drawKey = upload(keyMesh),
    drawHand = upload(handMesh);
  return function draw(P, { width: w, height: h }, mx, my) {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(
      loc.projection,
      (P.focus * 2) / w,
      (P.focus * 2) / h,
      (2 * P.ox) / w - 1,
      1 - (2 * P.oy) / h,
    );
    gl.uniform1f(loc.clock, P.time || 0);
    gl.uniform1f(loc.glow, P.light);
    gl.uniform2f(loc.cursor, mx, my);
    gl.uniform1f(loc.phase, 2 * (1 - Math.pow(1 - fit(P.handFrame, 20, 40), 3)));
    for (const key of P.instances || [P.key]) drawKey(key);
    if (P.handFrame > 0) drawHand(P.hand);
  };
}

// Same indexed triangles, camera and skeletal pose for browsers without WebGL.
// Rasterize with a bounded depth buffer; use per-vertex lighting on this path.
function createSoftware(canvas, keyMesh, handMesh, image) {
  const ctx = canvas.getContext("2d"),
    tex = document.createElement("canvas");
  tex.width = tex.height = 1024;
  const tc = tex.getContext("2d");
  tc.drawImage(image, 0, 0, 1024, 1024);
  const albedo = tc.getImageData(0, 0, 1024, 1024).data;
  const colors = [
    [255, 96, 22],
    [255, 242, 212],
    [33, 29, 25],
    [80, 20, 5],
    [164, 145, 128],
  ];
  const v = new Float32Array(Math.max(keyMesh.vertices.length, handMesh.vertices.length));
  let imageData, depth, w, h, out;
  function mesh(m, model, P, dpr, mx, my) {
    const { vertices: a, indices: idx } = m,
      { rot: r, offset: t, scale: l } = model;
    let phase = 2 * (1 - Math.pow(1 - fit(P.handFrame, 20, 40), 3)),
      lx = 0.58 + 0.24 * mx,
      ly = 0.64 + 0.24 * my,
      li = 1 / Math.hypot(lx, ly, 0.9);
    for (let k = 0; k < a.length; k += 9) {
      let x = a[k],
        y = a[k + 1],
        z = a[k + 2],
        A = a[k + 3],
        B = a[k + 4],
        C = a[k + 5];
      let px = t[0] + l * (r[0] * x + r[1] * y + r[2] * z),
        py = t[1] + l * (r[3] * x + r[4] * y + r[5] * z),
        pz = t[2] + l * (r[6] * x + r[7] * y + r[8] * z);
      let nx = r[0] * A + r[1] * B + r[2] * C,
        ny = r[3] * A + r[4] * B + r[5] * C,
        nz = r[6] * A + r[7] * B + r[8] * C;
      const iz = -1 / pz;
      v[k] = (P.ox + px * iz * P.focus) * dpr;
      v[k + 1] = (P.oy - py * iz * P.focus) * dpr;
      v[k + 2] = iz;
      const edge = Math.pow(1 - clamp(nz), 3),
        spec = Math.pow(clamp(nx * 0.26 + ny * 0.292 + nz * 0.92), 45);
      if (m.dynamic) {
        const i = Math.floor(phase),
          u = Math.floor(a[k + 6] * 511),
          vv = 511 - Math.floor(a[k + 7] * 511);
        const p = 4 * ((i % 2) * 512 + u + (vv + (i < 2 ? 512 : 0)) * 1024);
        const q = 4 * (((i + 1) % 2) * 512 + u + (vv + (i < 1 ? 512 : 0)) * 1024);
        const blend = Math.max(clamp(a[k + 8] - 5), phase - i),
          rim =
            (0.4 + P.light) *
            (0.15 * edge + 0.36 * Math.pow(clamp(-nx * 0.8 - ny * 0.5 + nz * 0.3), 3) + spec * 0.5);
        v[k + 3] = mix(albedo[p], albedo[q], blend) * 1.55 + 19 + 255 * rim;
        v[k + 4] = mix(albedo[p + 1], albedo[q + 1], blend) * 1.4 + 10 + 120 * rim;
        v[k + 5] =
          mix(albedo[p + 2], albedo[q + 2], blend) * 1.25 +
          7 +
          60 * rim +
          140 * P.light * edge * clamp(nx);
      } else {
        const col = colors[a[k + 8]];
        const lam =
          Math.max(0, (nx * lx + ny * ly + nz * 0.9) * li) * 0.68 +
          0.16 * clamp(-nx * 0.5 + ny * 0.78 + nz * 0.17) +
          0.18 * clamp(nx * 0.38 - ny * 0.9 + nz * 0.17);
        const shine =
          255 *
          (0.33 * spec +
            0.16 * Math.pow(clamp(-0.7 * nx + 0.36 * ny + 0.51 * nz), 18) +
            0.12 * edge);
        v[k + 3] = col[0] * (0.46 + lam) + shine + P.light * 36;
        v[k + 4] = col[1] * (0.32 + lam) + shine * 0.89 + P.light * 15;
        v[k + 5] = col[2] * (0.24 + lam) + shine * 0.72 + P.light * 7;
      }
    }
    for (let k = 0; k < idx.length; k += 3) {
      let i = idx[k] * 9,
        j = idx[k + 1] * 9,
        b = idx[k + 2] * 9;
      const x0 = v[i],
        y0 = v[i + 1],
        x1 = v[j],
        y1 = v[j + 1],
        x2 = v[b],
        y2 = v[b + 1];
      const dx = x1 - x0,
        dy = y1 - y0,
        ex = x2 - x0,
        ey = y2 - y0,
        area = dx * ey - dy * ex;
      if (Math.abs(area) < 0.001) continue;
      const left = Math.max(0, Math.ceil(Math.min(x0, x1, x2))),
        right = Math.min(w - 1, Math.floor(Math.max(x0, x1, x2)));
      const top = Math.max(0, Math.ceil(Math.min(y0, y1, y2))),
        bottom = Math.min(h - 1, Math.floor(Math.max(y0, y1, y2)));
      const du = ey / area,
        dv = -dy / area;
      for (let y = top; y <= bottom; y++) {
        let u = ((left - x0) * ey - (y - y0) * ex) / area,
          vv = ((y - y0) * dx - (left - x0) * dy) / area;
        for (let x = left; x <= right; x++, u += du, vv += dv) {
          const z = 1 - u - vv;
          if (z < -0.00001 || u < -0.00001 || vv < -0.00001) continue;
          let p = y * w + x,
            dist = z * v[i + 2] + u * v[j + 2] + vv * v[b + 2];
          if (dist <= depth[p]) continue;
          depth[p] = dist;
          p *= 4;
          const noise = (((((x * 1271 + y * 9713) ^ ((x + y) * 3871)) >>> 3) % 17) - 8) * 0.75;
          for (let c = 0; c < 3; c++)
            out[p + c] = z * v[i + c + 3] + u * v[j + c + 3] + vv * v[b + c + 3] + noise;
          out[p + 3] = 255;
        }
      }
    }
  }
  return (P, layout, mx, my) => {
    if (!imageData || canvas.width !== w || canvas.height !== h) {
      w = canvas.width;
      h = canvas.height;
      imageData = ctx.createImageData(w, h);
      out = imageData.data;
      depth = new Float32Array(w * h);
    }
    depth.fill(0);
    out.fill(0);
    for (const key of P.instances || [P.key]) mesh(keyMesh, key, P, w / layout.width, mx, my);
    if (P.handFrame > 0) mesh(handMesh, P.hand, P, w / layout.width, mx, my);
    ctx.putImageData(imageData, 0, 0);
  };
}

export {
  clamp,
  mix,
  fit,
  smooth,
  X,
  Y,
  Z,
  chain,
  quat,
  sample,
  keyGeometry,
  handGeometry,
  stagePose,
  createGL,
  createSoftware,
};
