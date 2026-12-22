// Three arena floors. A single shader pass bakes stone, seams, moss, snow, ice
// and lava channels into two textures when the arena changes; the live material
// only samples them and adds light, drifting cloud shadow and eclipse decay.
//
// Value targets: dielectric albedo stays inside the usual PBR window (sRGB 30
// to 240), and the walkable floor keeps a narrow, muted range so characters,
// spells and warning circles own the bright and saturated end.
import * as T from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { artwork } from "./arena-inlay.js";

export const FLOOR = 32; // metres

export const NOISE = `
uniform sampler2D grit;
float vn(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return texture2D(grit,(i+f+.5)/256.).r;
}`;

const bakeShader = `
precision highp float;
precision highp int;
#define texture2D texture
layout(location=0) out vec4 outA;
layout(location=1) out vec4 outB;
in vec2 vUv;
uniform sampler2D ink, moonstone;
uniform float realm, texel;
uniform vec2 walls[16];
uniform vec2 seals[4];
uniform vec2 pools[6];
${NOISE}
vec4 hash(vec2 c){ return texelFetch(grit,ivec2(mod(c,256.)),0); }
float fbm(vec2 p){
  float s=0.,a=.5;
  for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+vec2(17.3,9.1); a*=.5; }
  return s/.9375;
}
// Distance to the nearest cell border, then cell id, then centre distance.
vec4 voro(vec2 p){
  vec2 n=floor(p),f=p-n,mg=vec2(0.),mr=vec2(0.); float md=9.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 g=vec2(i,j),r=g+.12+.76*hash(n+g).xy-f; float d=dot(r,r);
    if(d<md){md=d;mr=r;mg=g;}
  }
  float e=9.;
  for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
    vec2 g=mg+vec2(i,j),r=g+.12+.76*hash(n+g).xy-f;
    if(dot(mr-r,mr-r)>.0001) e=min(e,dot(.5*(mr+r),normalize(r-mr)));
  }
  return vec4(e,n+mg,sqrt(md));
}
// Courses of cut stone that follow the circle.
vec4 course(vec2 p,float from,float w,float len){
  float r=length(p),b=(r-from)/w,k=floor(b),mid=from+(k+.5)*w,n=max(5.,floor(6.2831853*mid/len+.5));
  float s=(atan(p.y,p.x)/6.2831853+.5+hash(vec2(k,7.)).x)*n,j=floor(s),a=fract(s); b=fract(b);
  return vec4(min(min(b,1.-b)*w,min(a,1.-a)*6.2831853*r/n),k,mod(j,n),0.);
}
vec4 paving(vec2 p,vec2 size){
  float k=floor(p.y/size.y); p.x+=size.x*(.5*mod(k,2.)+.3*hash(vec2(k,31.)).x);
  vec2 q=p/size,c=floor(q),f=q-c;
  return vec4(min(min(f.x,1.-f.x)*size.x,min(f.y,1.-f.y)*size.y),c,0.);
}
// Cooling joints: a jittered triangular lattice, so most stones have five to
// seven sides and no two rows line up.
vec2 knot(vec2 g){ return vec2(g.x+.5*mod(g.y,2.),g.y)+.54*(hash(g).xy-.5); }
vec4 basalt(vec2 p){
  p.y*=1.1547; vec2 n=floor(p),mg=n,mr=vec2(0.); float md=9.;
  for(int j=-1;j<=1;j++)for(int i=-2;i<=1;i++){
    vec2 g=n+vec2(i,j),r=(knot(g)+vec2(.25,.5)-p)*vec2(1.,.866); float d=dot(r,r);
    if(d<md){md=d;mr=r;mg=g;}
  }
  float e=9.;
  for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
    vec2 r=(knot(mg+vec2(i,j))+vec2(.25,.5)-p)*vec2(1.,.866);
    if(dot(mr-r,mr-r)>.0001) e=min(e,dot(.5*(mr+r),normalize(r-mr)));
  }
  return vec4(e,mg,0.);
}
vec3 stoneC; float stoneH, rough, metal, glow, seam;
// One stone: bevel, per-stone tilt and value, dark joint.
void lay(vec4 cell,vec3 tone,float wear,float gap,float relief){
  vec4 id=hash(cell.yz+3.);
  float top=smoothstep(0.,gap,cell.x-wear);
  seam=1.-top;
  stoneC=tone*(.80+.36*id.x)*mix(.34,1.,top);
  stoneH=relief*top+.006*(id.y-.5);
}
void mooncourt(vec2 p,float r,vec4 I){
  float big=fbm(p*.09+4.),mid=fbm(p*.42),fine=fbm(p*3.1);
  float wear=.045*fine;
  // Marble inside the moon ring, slate court outside it.
  vec3 marble=mix(vec3(.158,.170,.188),vec3(.238,.234,.224),mid);
  float vein=abs(fbm(p*.62+2.6*vec2(mid,big))-.5);
  marble*=mix(.62,1.,smoothstep(0.,.055,vein));
  vec3 slate=mix(vec3(.040,.049,.063),vec3(.074,.080,.087),mid);
  if(r<12.92){
    lay(course(p,0.,1.86,2.7),marble,wear*.7,.05,.018); rough=.42+.25*fine;
  } else if(r<16.35){
    lay(course(p,12.92,3.43,6.4),slate*.72,wear*.4,.05,.012); rough=.38+.2*fine;
  } else if(r<28.9){
    vec4 v=voro(p*.43+.12*vec2(mid,big)); v.x*=2.33;
    vec4 id=hash(v.yz+11.);
    vec3 tone=mix(slate,marble*.62,step(.80,id.z));
    tone=mix(tone,tone*vec3(.82,1.06,1.02),id.w*.7);
    lay(v,tone,wear,.075,.030); rough=.58+.25*fine;
  } else {
    vec4 v=voro(p*.62+7.); v.x*=1.61;
    lay(v,mix(vec3(.052,.058,.066),vec3(.105,.099,.086),mid),wear*1.7,.12,.055); rough=.74;
  }
  // Moss settles in the joints, then spills over the outer court.
  float damp=smoothstep(.50,.74,fbm(p*.21+19.)+.20*smoothstep(12.,31.,r)-.22*smoothstep(13.,8.,r));
  float tuft=fbm(p*4.6);
  float moss=max(damp*seam,smoothstep(.56,.84,damp*(.45+.7*tuft)));
  stoneC=mix(stoneC,mix(vec3(.022,.036,.018),vec3(.050,.071,.030),tuft),moss*.88);
  stoneH+=moss*(.012+.022*tuft); rough=mix(rough,.95,moss);
  // Fallen amber leaves, as on the astrolabe plate.
  vec4 lf=voro(p*2.1+31.); vec4 li=hash(lf.yz+5.);
  float leaf=step(.965,li.x+.03*damp)*(1.-smoothstep(.10,.15,lf.w))*smoothstep(15.,27.,r);
  stoneC=mix(stoneC,vec3(.19,.095,.030),leaf*.8);
  // Polished medallions of the moon ring.
  float pale=smoothstep(.3,.7,I.b);
  float crater=texture2D(moonstone,p*.31).g;
  stoneC=mix(stoneC,vec3(.205,.205,.196)*(.55+.6*fine)*(.75+.8*crater),pale);
  rough=mix(rough,.35,pale);
  glow=I.g;
}
void rime(vec2 p,float r,vec4 I){
  float big=fbm(p*.085+2.),mid=fbm(p*.37+5.),fine=fbm(p*3.3);
  // Drifts wander over the path edges instead of following the ruler.
  float path=texture(ink,vUv+.030*(vec2(fbm(p*.42+3.),fbm(p*.42+23.))-.5)).b;
  // Swept paths show the cut paving; everything between them lies under snow.
  vec2 q=mat2(.8660254,.5,-.5,.8660254)*p;
  vec3 flag=mix(vec3(.060,.080,.101),vec3(.108,.127,.143),mid);
  lay(paving(q,vec2(2.1,1.35)),flag,.05*fine,.07,.026); rough=.55+.2*fine;
  float frost=seam*.55+smoothstep(.52,.74,fbm(p*1.35+8.))*.42;
  stoneC=mix(stoneC,vec3(.165,.196,.222),frost); rough=mix(rough,.82,frost);
  // Wind-packed drifts: long ripples across a slow swell.
  vec2 w=vec2(p.x*.92+p.y*.39,p.y*.92-p.x*.39);
  float ripple=fbm(vec2(w.x*.34,w.y*1.35)+1.2*mid);
  float cover=1.-path+.42*(mid-.5)+.5*(big-.5)+.55*smoothstep(26.,31.5,r);
  float snow=smoothstep(.34,.62,cover+.20*(fine-.5));
  float depth=snow*(.05+.10*smoothstep(.5,1.2,cover)+.075*ripple);
  vec3 pack=mix(vec3(.132,.160,.194),vec3(.238,.258,.274),smoothstep(.25,.8,ripple*.6+mid*.5));
  stoneC=mix(stoneC,pack,snow); stoneH=mix(stoneH,depth,snow); rough=mix(rough,.88,snow);
  // Dormant knot beds: thorn and vine lying flat under the frost.
  float vine=smoothstep(.2,.7,I.g)*(1.-.35*fine);
  stoneC=mix(stoneC,mix(vec3(.026,.045,.043),vec3(.120,.160,.165),smoothstep(.55,.8,fbm(p*4.+3.))),vine*.86);
  stoneH+=vine*.03; rough=mix(rough,.8,vine);
  for(int i=0;i<6;i++){
    float l=length(p-pools[i]);
    float shore=3.5+.24*(fbm(p*.9)-.5)-l;
    if(shore<-1.) continue;
    float ice=smoothstep(-.03,.05,shore);
    // Two sheets of fracture lines give the pool an apparent depth.
    vec4 a=voro(p*.46+.5*vec2(mid,fine)+float(i)*5.),b=voro(p*.95+.6*vec2(fine,mid)+float(i)*9.);
    float crack=(1.-smoothstep(0.,.016,a.x))*smoothstep(.3,.5,fbm(p*.8+2.)),deep=1.-smoothstep(0.,.07,b.x);
    float cloud=smoothstep(.42,.75,fbm(p*.9+float(i)*3.));
    vec3 c=mix(vec3(.014,.058,.080),vec3(.030,.128,.158),clamp(smoothstep(.2,3.4,l)*.6+.4*fine,0.,1.));
    c=mix(c,vec3(.115,.205,.225),cloud*.35+deep*.22);
    c=mix(c,vec3(.36,.43,.45),crack*.8);
    c=mix(c,vec3(.250,.272,.288),smoothstep(.42,0.,shore)*.85);
    stoneC=mix(stoneC,c,ice);
    rough=mix(rough,.10+.35*crack+.3*cloud*fine+.5*smoothstep(.4,0.,shore),ice);
    stoneH=mix(stoneH+.05*smoothstep(-.9,-.05,shore),-.03+.006*crack,ice);
    glow=max(glow,ice*smoothstep(.1,.7,shore));
  }
}
void caldera(vec2 p,float r,vec4 I){
  float big=fbm(p*.10+13.),mid=fbm(p*.5),fine=fbm(p*3.7);
  // Columnar basalt seen end-on.
  vec4 h=basalt(p*.70); h.x*=1.43;
  vec3 tone=mix(vec3(.0190,.0200,.0230),vec3(.044,.0445,.048),mid*.65+.35*hash(h.yz).z);
  lay(h,tone,.05*fine,.085,.034); rough=.50+.36*fine;
  stoneH+=.016*(hash(h.yz+9.).w-.5)*(1.-seam);
  // Elsewhere the flow froze smooth: ropes of pahoehoe bury the columns.
  float ropy=smoothstep(.44,.58,fbm(p*.15+27.));
  float rope=fbm(p*.7+1.7*vec2(fbm(p*.33),fbm(p*.33+5.)));
  rope=.5+.5*sin(rope*34.);
  vec3 skin=mix(vec3(.0180,.0188,.0215),vec3(.037,.0375,.041),.55*rope+.45*mid);
  stoneC=mix(stoneC,skin*(.8+.4*fine),ropy); stoneH=mix(stoneH,.022+.016*rope,ropy); seam*=1.-ropy;
  // Wind-laid ash softens whole areas of the pavement.
  float ash=smoothstep(.46,.66,fbm(p*.19+41.)+.25*(fine-.5));
  stoneC=mix(stoneC,mix(vec3(.058,.060,.066),vec3(.104,.104,.107),fine),ash*.80);
  stoneH=mix(stoneH,.034+.02*fbm(p*1.1),ash*.75); rough=mix(rough,.93,ash);
  // Fissures follow the borders of large plates and thin toward the centre.
  vec2 q=p*.118+.085*vec2(fbm(p*.55),fbm(p*.55+9.));
  float d=voro(q+3.).x/.118;
  float open=smoothstep(.40,.68,vn(p*.17+5.))*(.30+.70*smoothstep(9.,30.,r))*smoothstep(4.9,6.4,r);
  float width=.015+.17*open;
  float lava=(1.-smoothstep(width*.55,width,d))*smoothstep(.04,.12,open);
  float halo=exp(-max(0.,d-width)*2.1)*open;
  // The sun sigil and the broken channel ring burn from the inlay sheet.
  float carved=smoothstep(.30,.72,I.g);
  float crust=smoothstep(.45,.62,fbm(p*2.2+70.));
  lava=max(lava,carved)*(1.-.62*crust);
  halo=max(halo,smoothstep(0.,.3,I.g)*.55);
  // Outer shelf: the crust breaks up before the lava sea.
  float rim=smoothstep(28.6,31.8,r+2.2*(mid-.5));
  float sd=voro(p*.55+.2*vec2(mid,fine)+8.).x/.55;
  lava=max(lava,rim*(1.-smoothstep(.03,.13,sd))*(1.-.4*crust)); halo=max(halo,rim*.8*exp(-sd*2.4));
  float scorch=smoothstep(.75,0.,d-width)*open;
  stoneC=mix(stoneC,vec3(.0165,.0145,.0142),max(scorch*.7,lava));
  stoneH-=.05*lava; rough=mix(rough,.82,scorch);
  glow=clamp(.42*halo*halo+.72*lava,0.,1.);
}
void main(){
  vec2 p=vec2(vUv.x*2.-1.,1.-vUv.y*2.)*32.;
  float r=length(p);
  vec4 I=texture(ink,vUv);
  rough=.7; metal=0.; glow=0.; seam=0.;
  if(realm<.5) mooncourt(p,r,I); else if(realm<1.5) rime(p,r,I); else caldera(p,r,I);
  // Inlay: brass, silver or dark bronze, set flush and rubbed by feet.
  float line=smoothstep(.22,.62,I.r),scuff=.55+.45*smoothstep(.25,.6,fbm(p*1.9+3.));
  vec3 inlay=realm<.5?vec3(.40,.262,.112):realm<1.5?vec3(.40,.455,.49):vec3(.225,.118,.066);
  float hold=realm>.5&&realm<1.5?.45+.55*I.b:1.;
  line*=scuff*hold;
  stoneC=mix(stoneC,inlay,line);
  metal=line*.85; rough=mix(rough,.36,line); stoneH=mix(stoneH,.02,line);
  // Pillar and seal footings: worked collars with settled contact shade.
  float shade=1.;
  for(int i=0;i<16;i++) shade*=mix(.30,1.,smoothstep(.95,2.15,length(p-walls[i])));
  for(int i=0;i<4;i++) shade*=mix(.70,1.,smoothstep(1.5,2.02,length(p-seals[i])));
  shade*=mix(1.,.62,smoothstep(30.6,32.,r));
  // Slow value drift hides repetition across the court.
  float drift=.80+.40*fbm(p*.055+51.);
  vec3 c=max(stoneC*shade*drift,vec3(.0132));
  vec2 n=clamp(-vec2(dFdx(stoneH),dFdy(stoneH))/texel*(realm>1.5?1.5:1.25),-.92,.92);
  outA=vec4(sqrt(min(c,vec3(.87))),glow);
  outB=vec4(n*.5+.5,clamp(rough,.06,1.),metal);
}`;

// Stone relief from the cliff photograph: slope in RG, value in B.
function grainMap(cliff) {
  const n = 512,
    canvas = document.createElement("canvas");
  canvas.width = canvas.height = n;
  const c = canvas.getContext("2d", { willReadFrequently: true });
  c.drawImage(cliff, 0, 0, n, n);
  const src = c.getImageData(0, 0, n, n).data,
    lum = new Float32Array(n * n),
    out = new Uint8ClampedArray(n * n * 4);
  for (let i = 0; i < n * n; i++)
    lum[i] =
      (src[4 * i] * 0.3 + src[4 * i + 1] * 0.59 + src[4 * i + 2] * 0.11) / 255;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = y * n + x,
        row = y * n,
        up = ((y + n - 1) % n) * n + x,
        down = ((y + 1) % n) * n + x;
      out[4 * i] =
        128 + 420 * (lum[row + ((x + n - 1) % n)] - lum[row + ((x + 1) % n)]);
      out[4 * i + 1] = 128 + 420 * (lum[up] - lum[down]);
      out[4 * i + 2] = lum[i] * 255;
      out[4 * i + 3] = 255;
    }
  return repeat(new T.DataTexture(new Uint8Array(out.buffer), n, n), 4);
}
function repeat(map, anisotropy = 1) {
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = anisotropy;
  map.needsUpdate = true;
  return map;
}
export function gritMap() {
  const data = new Uint8Array(256 * 256 * 4);
  let s = 90210;
  for (let i = 0; i < data.length; i++)
    data[i] = (s = (s * 16807) % 2147483647) >> 11;
  const map = repeat(new T.DataTexture(data, 256, 256));
  map.minFilter = T.LinearFilter;
  map.generateMipmaps = false;
  return map;
}
export function rendererName(renderer) {
  const gl = renderer.getContext(),
    info = gl.getExtension("WEBGL_debug_renderer_info");
  return info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
}

export function makeGround(renderer, cliff, atlas, grit) {
  const uniforms = {
    groundA: { value: null },
    groundB: { value: null },
    grain: { value: grainMap(cliff) },
    grit: { value: grit },
    realm: { value: 0 },
    clock: { value: 0 },
    ring: { value: 40 },
    eclipse: { value: 0 },
    cloudTint: { value: new T.Color() },
    glowTint: { value: new T.Color() },
  };
  const material = new T.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  material.defines = { ...material.defines, LITE: 0 };
  material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader =
      "varying vec2 court;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\ncourt=vec2(position.x,-position.y);",
      );
    s.fragmentShader =
      `varying vec2 court;
uniform sampler2D groundA,groundB,grain;
uniform float realm,clock,ring,eclipse;
uniform vec3 cloudTint,glowTint;
${NOISE}
` +
      s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `vec2 guv=vec2(court.x,-court.y)/64.+.5;
vec3 chip=texture2D(grain,court*.31).rgb;
// A grain-sized nudge breaks up magnified texels into natural chipped edges.
guv+=(chip.rg-.5)*.00042;
vec4 layA=texture2D(groundA,guv),layB=texture2D(groundB,guv);
#if LITE == 0
chip=mix(chip,texture2D(grain,mat2(.62,.78,-.78,.62)*court*.123).rgb,.45);
#endif
float tooth=smoothstep(.2,.55,layB.b)*(1.-.85*layB.a)*(realm>.5&&realm<1.5?.35:1.);
diffuseColor.rgb*=layA.rgb*layA.rgb*mix(1.,.72+.62*chip.b,tooth*.7);`,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          "float roughnessFactor=clamp(layB.b+(chip.b-.5)*.18*tooth,.07,1.);",
        )
        .replace(
          "#include <metalnessmap_fragment>",
          "float metalnessFactor=layB.a;",
        )
        .replace(
          "#include <normal_fragment_maps>",
          `vec2 slope=(layB.rg*2.-1.)*vec2(1.,-1.)+(chip.rg*2.-1.)*.30*tooth;
normal=normalize((viewMatrix*vec4(normalize(vec3(slope.x,1.,slope.y)),0.)).xyz);`,
        )
        .replace(
          "#include <emissivemap_fragment>",
          `if(realm>1.5){
  float flow=vn(court*.85+vec2(clock*.16,-clock*.11));
  #if LITE == 0
  flow=.6*flow+.4*vn(court*2.6-vec2(clock*.21,clock*.07));
  #endif
  float heat=layA.a*(.50+.62*flow);
  totalEmissiveRadiance+=glowTint*heat*sqrt(heat)*.92+vec3(.34,.15,.012)*smoothstep(.50,.90,heat);
} else if(realm>.5){
  totalEmissiveRadiance+=glowTint*layA.a*(.55+.45*vn(court*1.3+clock*.12));
} else totalEmissiveRadiance+=glowTint*layA.a*(.55+.35*sin(clock*1.3+court.x*2.1+court.y*1.7));`,
        )
        .replace(
          "#include <lights_fragment_end>",
          `#include <lights_fragment_end>
// Broken cloud drifts over the court: pools of key light between soft shade.
vec2 wind=vec2(clock*.34,clock*.13);
float cover=vn((court+wind)*.135);
#if LITE == 0
cover=.68*cover+.32*vn((court+wind*1.4)*.31+7.);
#endif
float open=smoothstep(.30,.66,cover);
reflectedLight.directDiffuse*=mix(cloudTint,vec3(1.14),open);
reflectedLight.directSpecular*=.45+.55*open;`,
        )
        .replace(
          "#include <opaque_fragment>",
          `float reach=length(court);
// Beyond the closing ring the stone dies: colour drains and red veins open.
if(eclipse>0.){
  float lost=smoothstep(ring-.05,ring+.9,reach);
  if(lost>0.){
    float n=vn(court*.95+vec2(clock*.09,0.)),k=vn(court*2.3-vec2(0.,clock*.17));
    float vein=pow(1.-abs(2.*(.58*n+.42*k)-1.),20.)*smoothstep(.25,.70,vn(court*.31+3.));
    float ashen=dot(outgoingLight,vec3(.2126,.7152,.0722));
    float beat=.72+.28*sin(clock*3.1-reach*1.4);
    vec3 decay=ashen*vec3(.40,.17,.22)*(.55+.6*k)+vec3(.52,.022,.052)*vein*beat+vec3(.032,.004,.012);
    outgoingLight=mix(outgoingLight,decay,lost*eclipse);
  }
  float edge=reach-ring;
  outgoingLight+=eclipse*(vec3(1.05,.12,.20)*exp(-abs(edge)*7.)+vec3(.085,.007,.018)*exp(-abs(edge)*1.1));
}
#include <opaque_fragment>`,
        );
  };
  const soft = /swiftshader|llvmpipe|software/i.test(rendererName(renderer));
  let target = null,
    key = "";
  function bake(match, compact) {
    const size = Math.min(
      globalThis.moonBake ?? (soft ? 2048 : compact ? 2048 : 3072),
      renderer.capabilities.maxTextureSize,
    );
    const at = (list) => list.map((o) => [o.x, o.z]);
    const id = JSON.stringify([
      size,
      match.arena,
      at(match.pools),
      at(match.walls),
      at(match.seals),
    ]);
    if (id === key) return;
    key = id;
    if (!target || target.width !== size) {
      target?.dispose();
      target = new T.WebGLRenderTarget(size, size, {
        count: 2,
        depthBuffer: false,
        generateMipmaps: true,
        minFilter: T.LinearMipmapLinearFilter,
        anisotropy: compact ? 2 : 8,
      });
      uniforms.groundA.value = target.textures[0];
      uniforms.groundB.value = target.textures[1];
    }
    const ink = new T.CanvasTexture(artwork(size, match));
    ink.generateMipmaps = false;
    ink.minFilter = T.LinearFilter;
    const plate = repeat(new T.Texture(atlas));
    const pad = (list, n) =>
      Array.from(
        { length: n },
        (_, i) => new T.Vector2(list[i]?.x ?? 999, list[i]?.z ?? 999),
      );
    const press = new T.RawShaderMaterial({
      glslVersion: T.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        ink: { value: ink },
        moonstone: { value: plate },
        grit: { value: grit },
        realm: { value: match.arena },
        texel: { value: (2 * FLOOR) / size },
        walls: { value: pad(match.walls, 16) },
        seals: { value: pad(match.seals, 4) },
        pools: { value: pad(match.pools, 6) },
      },
      vertexShader:
        "in vec3 position;in vec2 uv;out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: bakeShader,
    });
    const quad = new FullScreenQuad(press),
      held = renderer.getRenderTarget(),
      shadows = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(target);
    quad.render(renderer);
    renderer.setRenderTarget(held);
    renderer.shadowMap.autoUpdate = shadows;
    // The sources are only needed for the pass; the two baked maps are reused.
    press.dispose();
    ink.dispose();
    plate.dispose();
  }
  return {
    material,
    uniforms,
    get target() {
      return target;
    },
    // The baked maps live only on the GPU: a lost WebGL context takes them.
    forget() {
      target?.dispose();
      target = null;
      key = "";
    },
    enter(match, compact, look) {
      bake(match, compact);
      uniforms.realm.value = match.arena;
      uniforms.cloudTint.value.setRGB(...look.cloud);
      uniforms.glowTint.value.setRGB(...look.glow);
      const lite = compact ? 1 : 0;
      if (material.defines.LITE !== lite) {
        material.defines.LITE = lite;
        material.needsUpdate = true;
      }
    },
  };
}
