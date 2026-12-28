// A closed mesh built from sections through the blade, shoulder and collar.
// Radius, front depth, squared profile (0 is circular), material, occlusion.
const sections = [
  [0.963, 0.001, 1, 1, 0.97],
  [0.943, 0.006, 1, 1, 1],
  [0.795, 0.043, 0.94, 1, 1],
  [0.774, 0.047, 0.93, 2, 0.95],
  [0.75, 0.044, 0.9, 0, 0.79],
  [0.721, 0.042, 0.86, 0, 0.76],
  [0.674, 0.049, 0.8, 0, 0.98],
  [0.58, 0.061, 0.67, 0, 0.92],
  [0.422, 0.062, 0.25, 0, 0.55],
  [0.371, 0.063, 0, 0, 0.24],
  [0.363, 0.066, 0, 1, 0.7],
  [0.354, 0.081, 0, 1, 0.94],
  [0.348, 0.082, 0, 0, 0.77],
  [0.341, 0.078, 0, 0, 0.38],
  [0.336, 0.081, 0, 2, 0.89],
  [0.328, 0.082, 0, 2, 0.96],
  [0.324, 0.081, 0, 0, 0.55],
  [0.304, 0.081, 0, 3, 0.88],
  [0.299, 0.077, 0, 1, 0.91],
  [0.293, 0.071, 0, 0, 0.3],
  [0.289, 0.072, 0, 0, 0.57],
  [0.271, 0.073, 0, 4, 0.91],
  [0, 0.073, 0, 4, 1],
];

function buildMesh() {
  const data = [],
    n = 160;
  function section([r, z, shape], i, sign) {
    const a = (i * 2 * Math.PI) / n;
    // Concave cutting edges between the four tips, with a central ridge.
    const k = Math.abs(Math.sin(a * 2));
    const reach = r * (1 - shape * ((0.64 * k) / (0.54 + k)));
    return [reach * Math.cos(a), reach * Math.sin(a), z * sign];
  }
  function vertex(p, kind, ao) {
    data.push(...p, kind, ao);
  }
  function strip(outside, inside, sign) {
    for (let i = 0; i < n; i++) {
      const a = section(outside, i, sign),
        b = section(outside, i + 1, sign);
      const c = section(inside, i + 1, sign),
        d = section(inside, i, sign);
      const kind = inside[3];
      vertex(a, kind, outside[4]);
      vertex(b, kind, outside[4]);
      vertex(c, kind, inside[4]);
      vertex(c, kind, inside[4]);
      vertex(d, kind, inside[4]);
      vertex(a, kind, outside[4]);
    }
  }
  for (const sign of [1, -1]) {
    for (let i = 1; i < sections.length; i++) strip(sections[i - 1], sections[i], sign);
  }
  strip([0.963, -0.001, 1, 1, 1], sections[0], 1);
  return new Float32Array(data);
}

const vertexSource = `#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec2 material;
uniform vec3 pose;
out vec3 model;
out vec3 world;
out vec2 surface;
mat2 rotate(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void main(){
 model=point;
 vec3 p=point;
 p.xy=rotate(-pose.x)*p.xy;
 p.yz=rotate(-pose.y)*p.yz;
 p.xz=rotate(pose.z)*p.xz;
 world=p;
 surface=material;
 gl_Position=vec4(p.xy,-p.z,1.-.16*p.z);
}`;

const fragmentSource = `#version 300 es
precision highp float;
in vec3 model;
in vec3 world;
in vec2 surface;
uniform sampler2D engraving;
uniform sampler2D grain;
uniform float sweep;
out vec4 color;
float band(float x,float spread){return exp(-x*x/(spread*spread));}
float maskAt(vec2 uv){return texture(engraving,uv).r;}
vec3 filmic(vec3 x){
 return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(.4545));
}
void main(){
 vec2 p=model.xy;
 float r=length(p);
 float angle=atan(p.y,p.x);
 vec3 n=normalize(cross(dFdx(world),dFdy(world)));
 vec3 v=normalize(vec3(0.,0.,4.)-world);
 int kind=int(surface.x+.5);
 bool blade=kind==1, copper=kind==2, hub=kind==4;
 // Directional grind follows the long axis of each arm. Concentric
 // lathe marks replace it across the collar.
 vec2 axis=abs(p.x)>abs(p.y)?p:p.yx;
 vec2 uv=hub||kind==3?vec2(angle*.32,r*9.):axis*vec2(.52,8.5);
 vec3 grit=texture(grain,uv).rgb-.5;
 vec3 dents=texture(grain,p*.15).rgb-.5;
 float brush=grit.x+.33*grit.z;
 float rough=clamp((blade?.21:copper?.23:.45)+brush*.16+dents.y*.085,.12,.62);
 float ao=surface.y;
 float etch=0.;
 vec2 bump=vec2(0.);
 if(hub){
 vec2 coords=p*vec2(1.68,-1.68)+.5;
 etch=maskAt(coords);
 bump=vec2(maskAt(coords+vec2(.004,0))-maskAt(coords-vec2(.004,0)),
 maskAt(coords-vec2(0,.004))-maskAt(coords+vec2(0,.004)));
 }
 // Shallow milled fullers and four flush fasteners catch the raking light.
 float slot=0.;
 if(kind==0&&r>.382){
 float span=.045*(1.-smoothstep(.38,.68,r));
 float dist=abs(axis.y)-span;
 float zone=smoothstep(.39,.44,r)*(1.-smoothstep(.57,.65,r));
 slot=(1.-smoothstep(-.005,.002,dist))*zone;
 vec2 normal=abs(p.x)>abs(p.y)?vec2(0.,sign(p.y)):vec2(sign(p.x),0.);
 bump-=normal*band(dist,.005)*zone;
 ao*=1.-slot*.76;
 }
 float pin=length(abs(p)-vec2(.281));
 if(pin<.024){
 ao*=.24+.76*smoothstep(.0,.005,abs(pin-.019));
 if(pin<.016){blade=true;bump+=(abs(p)-.281)*sign(p)*38.;}
 }
 // Project model-space height gradients onto the actual moving surface.
 vec2 grad=vec2(dot(bump,dFdx(p)),dot(bump,dFdy(p)));
 n=normalize(n+vec3(grad*105.+grit.xy*.046+dents.xy*.055,0.));
 vec3 refl=reflect(-v,n);
 float fres=pow(1.-max(0.,dot(v,n)),4.);
 vec3 tint=blade?vec3(.34,.38,.44):copper?vec3(.68,.22,.036):hub?vec3(.052,.062,.079):vec3(.082,.097,.115);
 if(kind==3)tint*=.48;
 tint*=1.+.21*brush+.12*dents.x;
 // A cool overhead softbox and a narrow amber strip reflected in the steel.
 float x=refl.x+.33*world.x-.25*refl.y;
 float y=refl.y+.84*world.y+.47*world.x;
 float key=band(y-.51,.04+rough*.18)+.18*band(x+.42,.22)+.52*band(y+.24,.075);
 float sweepLight=band(x-.73*y-sweep,.038+rough*.18);
 float warm=band(y+.53,.082)+.36*band(x-.64,.1);
 float wrap=.11+.16*max(0.,dot(n,normalize(vec3(-.7,.6,.34))));
 vec3 lit=tint*(wrap+vec3(.73,.84,1.)*(key*2.1+sweepLight*1.83)+vec3(3.8,.64,.11)*warm);
 lit*=ao;
 lit+=fres*vec3(.95,.39,.14);
 if(kind==3){
 float notch=step(.83,cos(64.*angle))*smoothstep(.31,.316,r);
 lit+=vec3(.65,.31,.105)*notch;
 }
 if(copper) lit+=vec3(.38,.055,.005);
 if(hub){
 vec3 lettering=mix(vec3(1.42,1.16,.85),vec3(1.7,.38,.04),(1.-smoothstep(-.05,-.02,p.y)));
 lit=mix(lit,lettering*(.84+.33*sweepLight+.12*brush),etch);
 }
 color=vec4(filmic(lit),1.);
}`;

function labelMap(title) {
  const map = document.createElement("canvas");
  map.width = map.height = 1024;
  const ctx = map.getContext("2d");
  const parts = title.toUpperCase().split(" ");
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.fillStyle = "white";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "400 160px Anton, Impact, sans-serif";
  ctx.fillText(parts.slice(0, 2).join(" "), 512, 446, 862);
  ctx.font = '800 92px "Manrope Variable", sans-serif';
  ctx.letterSpacing = "12px";
  ctx.fillText(parts.slice(2).join(" "), 518, 617, 760);
  return map;
}

export function createSteel(title, resolution) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = resolution;
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, depth: true });
  if (!gl) return null;
  function shader(type, src) {
    const stage = gl.createShader(type);
    gl.shaderSource(stage, src);
    gl.compileShader(stage);
    return stage;
  }
  const program = gl.createProgram();
  const vert = shader(gl.VERTEX_SHADER, vertexSource),
    frag = shader(gl.FRAGMENT_SHADER, fragmentSource);
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  gl.deleteShader(vert);
  gl.deleteShader(frag);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Intro shader:", gl.getShaderInfoLog(frag) || gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const vertices = buildMesh(),
    buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
  gl.enableVertexAttribArray(1);
  const textures = [];
  function texture(id, name, source) {
    gl.activeTexture(gl.TEXTURE0 + id);
    const tex = gl.createTexture();
    textures.push(tex);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (id === 0) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform1i(gl.getUniformLocation(program, name), id);
  }
  let seed = 91;
  const bytes = new Uint8Array(256 * 256 * 4);
  for (let i = 0; i < bytes.length; i++) {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0;
    bytes[i] = seed >>> 24;
  }
  texture(0, "engraving", labelMap(title));
  texture(1, "grain", bytes);
  const pose = gl.getUniformLocation(program, "pose"),
    sweep = gl.getUniformLocation(program, "sweep");
  gl.enable(gl.DEPTH_TEST);
  return {
    render(spin, pitch, yaw, t) {
      if (gl.isContextLost()) return null;
      gl.uniform3f(pose, spin, pitch, yaw);
      gl.uniform1f(sweep, 1.9 * (t - 3.02));
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, vertices.length / 5);
      return canvas;
    },
    dispose() {
      textures.forEach((tex) => gl.deleteTexture(tex));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
