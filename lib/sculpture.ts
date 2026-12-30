// Each row of particles follows one thread around a closed parametric curve.
// The vertex shader moves the threads, so the CPU only uploads the seeds once.
const vertex = `
precision highp float;
attribute vec4 seed;
uniform float scene;
uniform float time;
uniform vec2 turn;
uniform float scale;
varying vec3 ink;
const float TAU = 6.2831853;

mat2 rotate(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

vec3 path(float t) {
  if (scene < 0.5) {
    return vec3(sin(t) + 2.0*sin(2.0*t), cos(t) - 2.0*cos(2.0*t), -1.15*sin(3.0*t)) * 0.226;
  }
  if (scene < 1.5) {
    return vec3(.53*cos(t), .53*sin(t), .21*sin(3.0*t + time*.28));
  }
  return vec3(.68*cos(t), .35*sin(2.0*t), .38*sin(t));
}

void main() {
  float u = seed.x, v = seed.y, rand = seed.z, dust = seed.w;
  float t = u * TAU + time * .085;
  vec3 p = path(t);
  vec3 tangent = normalize(path(t+.002)-p);
  vec3 across = normalize(cross(tangent, vec3(0.,0.,1.)));
  vec3 up = cross(across, tangent);
  float angle = v*TAU + 2.*t + .52*sin(3.*t-time*.33) + .18*time;
  float wave = cos(3.*angle - 4.*t + .55*time);
  float radius = .157 + .018*wave;
  if (scene > .5 && scene < 1.5) radius = .29 + .067*wave;
  if (scene > 1.5) radius = .206 + .038*wave;
  radius += (rand-.5)*.003 + dust*(.6+.16*sin(6.*t+time));
  vec3 normal = cos(angle)*across + sin(angle)*up;
  p += radius * normal;
  p.xy *= rotate(-.46);
  p.yz *= rotate(.12*sin(time*.32)+turn.y);
  p.xz *= rotate(.15*cos(time*.24)+turn.x);
  float depth = clamp(.59 + 1.58*p.z, .088, 1.0);
  float shine = .5+.5*sin(v*TAU*5. + 4.0*t - time*.63);
  float field = .13 + .87*pow(shine, 2.);
  float glint = pow(rand, 9.0);
  vec3 blue = mix(vec3(.018,.115,.76), vec3(.245,.625,1.), depth*field);
  ink = mix(blue,vec3(.83,.96,1.),glint*.47) * (.28 + 1.38*field) * (.78+rand*.45) * depth;
  ink *= (1. - smoothstep(.1,.64, dust)) * (1.0 + .4*glint);
  gl_Position = vec4(p.xy * (1.+p.z*.11), 0., 1.);
  gl_PointSize = max(1.0,scale * (1.62 + .94*glint + depth*.49 + dust*.95));
}
`;

const fragment = `
precision mediump float;
varying vec3 ink;
void main() {
  vec2 r = gl_PointCoord * 2.0 - 1.0;
  float shape = max(0., 1.-dot(r,r));
  gl_FragColor = vec4(ink*shape, 1.);
}
`;

function threads(rows: number, columns: number) {
  let state = 712;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const points = new Float32Array(rows * columns * 4);
  let i = 0;
  for (let row = 0; row < rows; row++) {
    const phase = random();
    for (let j = 0; j < columns; j++) {
      points[i++] = (j + phase + random() * .12) / columns;
      points[i++] = row / rows;
      points[i++] = random();
      points[i++] = Math.pow(random(), 28);
    }
  }
  return points;
}

export function createSculpture(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const seeds = threads(104, 1300);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  const seed = gl.getAttribLocation(program, "seed");
  gl.enableVertexAttribArray(seed);
  gl.vertexAttribPointer(seed, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);

  const scene = gl.getUniformLocation(program, "scene");
  const time = gl.getUniformLocation(program, "time");
  const turn = gl.getUniformLocation(program, "turn");
  const scale = gl.getUniformLocation(program, "scale");
  return {
    draw(index: number, seconds: number, x: number, y: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(scene, index);
      gl.uniform1f(time, seconds);
      gl.uniform2f(turn, x, y);
      gl.uniform1f(scale, canvas.width / 580);
      gl.drawArrays(gl.POINTS, 0, seeds.length / 4);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
