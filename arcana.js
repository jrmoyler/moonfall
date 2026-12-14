import * as T from "three";

// XZ planes face the arena camera. The origin tracks the simulation's collision point.
const vertex = `
varying vec2 st;
void main(){
 st=uv*2.-1.;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const common = `
varying vec2 st;
uniform float clock,school;
uniform vec3 ink;
float hash21(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float grain(vec2 p){
 vec2 f=fract(p),i=floor(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),
 mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);
}
float wire(float d,float w){return 1.-smoothstep(w,w+max(.003,fwidth(d)),abs(d));}
void radiance(float s){
 gl_FragColor=vec4(mix(ink,vec3(1.),smoothstep(.8,1.6,s)),clamp(s,0.,1.));
}`;
const flight =
  common +
  `
void main(){
 float x=st.x,u=.5-.5*st.y,t=clock;
 float tail=smoothstep(0.,.18,u);
 float head=length(vec2(x,(u-.79)*3.5));
 float v=1.1*exp(-head*5.);
 if(school<.5){
   float facets=abs(x)+abs(u-.74)*1.45;
   v+=wire(facets-.26,.035)+wire(x,.03);
   v+=wire(abs(x)-(.79-u)*.88,.018)*smoothstep(.35,.57,u)*step(u,.79);
 }else if(school<1.5){
   vec2 p=vec2(x*3.,u*7.+t*9.);
   float n=grain(p)+.5*grain(p*2.13)+.25*grain(p*4.37);
   float plume=abs(x+.24*(n-.8))-.53*u*(n-.25);
   v+=1.25*(1.-smoothstep(-.22,.12,plume));
 }else{
   float tick=floor(t*27.);
   float arc=(grain(vec2(u*16.,tick))-.5)*.88*(1.-u);
   v+=wire(x-arc,.044)+.76*wire(x+arc*.7+.15*sin(u*21.),.019);
   v+=.36*exp(-abs(x-arc)*5.);
 }
 radiance(v*tail*(1.-smoothstep(.81,1.,u)));
}`;
const circle =
  common +
  `
void main(){
 float r=length(st),a=atan(st.y,st.x),t=clock;
 float s=wire(r-.96,.007)+.45*wire(r-.87,.005);
 float teeth=abs(fract(a*7.639437+t*.37)-.5);
 s+=wire(teeth,.055)*step(.86,r)*step(r,.96);
 if(school<.5){
  float b=abs(mod(a+t*.08+.523599,1.047198)-.523599);
  vec2 p=r*vec2(cos(b),sin(b));
  s+=.7*wire(p.y,.006)+.55*wire(p.y-abs(mod(p.x,.22)-.11),.005)*step(p.y,.095);
 }else if(school<1.5){
  vec2 p=st*4.+vec2(cos(a+t),sin(a+t))*r;
  float lava=grain(p-t*.41)+.4*grain(p*2.+t*.35);
  s+=.68*wire(lava-.74,.025)*r+.17*lava;
 }else{
  float j=grain(st*9.+floor(t*13.))-.5;
  s+=.88*wire(sin(3.*a+r*5.-t*2.)+.9*j,.043)*r;
 }
 s+=.18*exp(-abs(r-fract(t/.6))*18.);
 radiance(s*(1.-smoothstep(.97,1.,r)));
}`;
export function magic() {
  const clock = { value: 0 },
    cache = new Map();
  const plane = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  function material(school, color, area) {
    const key = school + color + area;
    if (!cache.has(key))
      cache.set(
        key,
        new T.ShaderMaterial({
          uniforms: {
            clock,
            school: { value: school },
            ink: { value: new T.Color(color) },
          },
          vertexShader: vertex,
          fragmentShader: area ? circle : flight,
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
          side: T.DoubleSide,
          forceSinglePass: true,
        }),
      );
    return cache.get(key);
  }
  return { clock, plane, material };
}

export function brocade(mat) {
  mat.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec2 weave;\n" +
      s.vertexShader.replace(
        "#include <uv_vertex>",
        "#include <uv_vertex>\nweave=uv;",
      );
    s.fragmentShader =
      "varying vec2 weave;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
   #include <color_fragment>
   vec2 p=abs(weave-.5);
   float border=max(p.x,p.y);
   float emblem=abs(p.x*1.3+p.y-.27);
   float thread=min(abs(border-.45),min(abs(border-.482),emblem));
   float line=1.-smoothstep(.006,.009+fwidth(thread),thread);
   float star=1.-smoothstep(.12,.145,sqrt(p.x)*.5+sqrt(p.y)*.32);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.96,.56,.15),max(line,star));
   `,
      );
  };
}

// Preserve the imported normal maps and PBR response; light only the silhouette.
export function mantle(material, index, charge) {
  const mat = material.clone();
  const edge = new T.Color(["#ff793c", "#40f8da", "#d7afff"][index - 1]);
  mat.onBeforeCompile = (s) => {
    s.uniforms.rimColor = { value: edge };
    s.uniforms.wind = charge;
    s.fragmentShader =
      "uniform vec3 rimColor;uniform float wind;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
    float grazing=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.8);
    outgoingLight+=rimColor*(.035+.58*grazing+wind*(.06+.44*grazing));
    #include <opaque_fragment>
   `,
      );
  };
  return mat;
}

export function wardGlass(color) {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { ink: { value: color }, clock: { value: 0 } },
    vertexShader: `varying vec3 n,p;void main(){
     n=normalMatrix*normal;p=position;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
    fragmentShader: `varying vec3 n,p;uniform vec3 ink;uniform float clock;
   void main(){
     float edge=pow(1.-abs(normalize(n).z),2.4);
     float band=exp(-24.*abs(p.y-1.55*sin(clock*4.)));
     gl_FragColor=vec4(ink,.055+edge*.82+band*.4);
   }`,
  });
}
