import { sealGLSL } from "./seal-designs.js";
import { boltGLSL } from "./bolt-designs.js";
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
uniform float clock;
uniform vec3 ink;
uniform int mark;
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
float wire(float d,float w){return 1.-smoothstep(w,w+clamp(fwidth(d),.003,.12),abs(d));}
void radiance(float s){
 gl_FragColor=vec4(mix(ink,vec3(1.),smoothstep(1.,2.,s)),clamp(s*.88,0.,1.));
}`;
// The first three schools also drive non-inscribed projectiles. Use one shader
// program per pass, with a uniform selector to avoid compilation on first cast.
export const motifs = [
  "frost",
  "fire",
  "storm",
  "void",
  "gravity",
  "cosmic",
  "time",
  "motion",
  "water",
  "wind",
  "sound",
  "nature",
  "poison",
  "blood",
  "earth",
  "crystal",
  "holy",
  "light",
  "arcane",
  "illusion",
  "shadow",
  "force",
  "tech",
];
const etching = `
uniform int motif;
float fold(float a,float count){
 float sector=6.2831853/count;
 return abs(mod(a+.5*sector,sector)-.5*sector);
}
float engraving(vec2 p,float r,float a,float t){
 float b=fold(a+.09*t,6.);
 vec2 q=r*vec2(cos(b),sin(b));
 float x=q.x,y=q.y;
 if(motif==0){ // dendrites
   return wire(y,.009)+wire(y-abs(mod(x,.21)-.105),.007)*step(y,.1)*step(.18,x);
 }
 if(motif==1){ // molten crust
   vec2 flow=p*5.+vec2(sin(a*3.+t),cos(a*3.+t))*r*.7;
   float n=grain(flow-t*.55)+.45*grain(flow*2.+t*.37);
   return wire(n-.73,.02)*r+.5*smoothstep(.72,1.1,n);
 }
 if(motif==2){
   float j=grain(p*8.+floor(t*10.))-.5;
   return wire(sin(3.*a+r*5.-t*2.)+.9*j,.045)*r;
 }
 if(motif==3) return wire(r-.41,.025)+.7*wire(r-.55-.09*sin(2.*a+7.*r-t),.009);
 if(motif==4) return wire(fract(2.7*r+.477465*a+t*.75)-.5,.024)*r;
 if(motif==5) return wire(length(q-vec2(.36,.0))-.29,.008)+wire(length(q-vec2(.69,.0))-.045,.012);
 if(motif==6) return wire(fold(a-t,60.),.008)*step(.62,r)+wire(fold(a-t*.3,3.)*r,.012)*step(r,.58);
 if(motif==7) return wire(fract(4.*r-2.*t-.8*fold(a,4.))-.5,.05);
 if(motif==8) return wire(fract(r*3.+grain(p*4.+t)*.55-.9*t)-.5,.04);
 if(motif==9) return wire(fold(a+r*3.-t,3.)-.5*r,.026)*r;
 if(motif==10) return wire(r-.53-.1*sin(a*12.+t*4.)-.08*sin(a*7.-t*6.),.015)+.55*wire(r-.36,.005);
 if(motif==11) return wire(y-.16*sin(4.*x),.01)+.54*wire(y,.004)*step(x,.78);
 if(motif==12) return wire(length(fract(p*3.+.09*t)-.5)-.25-.13*sin(t*3.+floor(p.x*3.)),.04);
 if(motif==13) return wire(y-.45*x*sqrt(max(0.,.73-x)),.016)+.5*exp(-8.*y)*step(x,.71);
 if(motif==14) return wire(fract(4.*x+grain(p*6.+.1*t)*.42)-.5,.045);
 if(motif==15) return wire(y+.45*abs(x-.48)-.16,.01)+wire(y,.005)*step(.12,x)*step(x,.84);
 if(motif==16) return wire(max(abs(p.x),abs(p.y))-.51,.009)+wire(abs(p.x)+abs(p.y)-.72,.012);
 if(motif==17) return wire(r-.31-.38*pow(1.-fold(a,8.)*2.54,4.),.012);
 if(motif==18) return wire(x-.49,.008)+wire(fold(a-.14*t,3.)*r-.15,.007)*step(r,.48);
 if(motif==19) return wire(length(q-vec2(.38,.14*sin(t)))-.34,.012);
 if(motif==20) return wire(length(p-vec2(.16*sin(t),0.))-.48,.014)+wire(r-.54,.007);
 if(motif==21) return wire(fract(4.*max(abs(p.x),abs(p.y))-t)-.5,.04);
 return wire(min(abs(x-.42),abs(y-.12)),.012)*step(.35,x)+wire(x-.64,.01)*step(y,.09);
}
`;
const flight =
  common +
  etching +
  boltGLSL +
  `
void main(){
 float x=st.x,u=.5-.5*st.y,t=clock;
 vec2 p=vec2(x,(u-.79)*4.);
 float r=length(p),a=atan(p.y,p.x+.00001);
 float v=1.65*exp(-r*6.)+.35*exp(-r*2.8);
 float trail=1.-smoothstep(.71,.8,u);
 float wave=sin(13.*u+t*8.)*(1.-u)*.38;
 if(motif==0||motif==15||motif==14){
   v+=wire(abs(x)+abs(u-.73)*1.8-.34,.02)+wire(x,.021);
   v+=wire(abs(x)-(.76-u)*1.25,.01)*smoothstep(.29,.6,u)*trail;
 }else if(motif==1||motif==12||motif==13){
   vec2 flow=vec2(x*3.,u*7.+t*9.);
   float n=grain(flow)+.5*grain(flow*2.13)+.25*grain(flow*4.37);
   float plume=abs(x+.24*(n-.8))-.5*min(u,1.8*(1.-u))*(n-.23);
   v+=1.13*(1.-smoothstep(-.24,.12,plume))+.4*wire(plume-.12,.015);
 }else if(motif==2||motif==22){
   float tick=floor(t*21.);
   float arc=(grain(vec2(u*16.,tick))-.5)*.86*(1.-u);
   v+=wire(x-arc,.034)+.63*wire(x+arc*.7+.15*sin(u*21.),.012)+.36*exp(-abs(x-arc)*5.);
 }else if(motif==3||motif==4||motif==20){
   float wake=abs(x)-.4*(1.-u);
   v+=trail*(wire(wake,.015)+.4*wire(wake+.1*sin(u*31.+t*5.),.009));
 }else if(motif==6||motif==7||motif==21){
   float dash=fract(6.*u+t*4.+.8*abs(x));
   v+=trail*(wire(dash-.5,.038)*smoothstep(0.,.31,.52-abs(x))+.42*wire(x,.01));
 }else if(motif==16||motif==17||motif==18){
   v+=trail*(wire(x,.024)+.5*wire(abs(x)-.18,.005)+.31*exp(-abs(x)*6.));
 }else if(motif==10||motif==11||motif==5){
   v+=trail*(wire(abs(x)-.27*abs(sin(u*16.+t*2.)),.014)+.62*wire(x,.014));
 }else{
   v+=trail*(wire(x-wave,.022)+.72*wire(x+wave*1.45,.01)+.5*exp(-abs(x)*7.));
 }
 if(mark==1) {
   v+=trail*wire(abs(x)-.44,.024)*step(.42,fract(6.*u+2.*t));
 }else if(mark==3){
   v+=trail*wire(x-.56*sin(u*17.+t*6.),.023);
 }else if(mark==5){
   v+=trail*wire(abs(x)-.68*fract(u*4.+t*2.),.023);
 }else if(mark==6){
   v+=trail*wire(abs(x)-.61*abs(sin(5.*u)),.018);
 }else if(mark==8){
   v+=trail*wire(abs(x)-.53*abs(cos(13.*u)),.024);
 }else if(mark==7) {
   float wing=abs(x)*(.89+.27*sin(17.*t));
   v+=trail*wire(wing-.72*sin(u*4.),.052);
   v+=trail*wire(wing-.49*sin(u*4.+.32),.026);
 }else if(mark==2){
   v+=wire(abs(x)-.59*abs(sin(9.*u)),.025)*trail;
 }else if(mark==4){
   v+=wire(fract(5.*u+t*3.+x*x)-.5,.04)*trail*(1.-smoothstep(.2,.74,abs(x)));
 }
 v+=.57*engraving(p*1.69,r*1.69,a,t)*(1.-smoothstep(.42,.59,r));
 if((mark>=100 && mark<200)||mark>=600)v=1.25*exp(-r*6.)+.24*v+boltDesignInk(mark,x,u,t);
 radiance(v*smoothstep(0.,.27,u)*(1.-smoothstep(.89,1.,u))*(1.-smoothstep(.81,1.,abs(x))));
}`;
const circle =
  common +
  etching +
  sealGLSL +
  `
void main(){
 float r=length(st),a=atan(st.y,st.x+.00001),t=clock;
 float s=.96*wire(r-.961,.007)+.36*wire(r-.84,.004);
 float b=fold(a-.11*t,12.);
 s+=wire(abs(r-.9)+b*.54-.052,.005);
 s+=.26*exp(-abs(r-.945)*21.);
 float inner=engraving(st,r,a,t);
 float d=fold(a+.16*t,6.);
 float accent=0.;
 if(mark==1) accent=wire(r*cos(d)-.62,.018)+wire(d*r,.012)*step(.62,r);
 if(mark==2) accent=wire(r-.73+.35*fold(a,10.),.022)+wire(d,.028)*step(.4,r);
 if(mark==3) accent=wire(sin(3.*a+10.*r-3.*t),.09)*r;
 if(mark==4) accent=wire(fract(r*3.-t)-.5,.061);
 if(mark==5) accent=wire(fract((st.x+.25*st.y)*3.)-.5,.055);
 if(mark==6) accent=wire(abs(st.x)+abs(st.y)-.79,.015)+wire(max(abs(st.x),abs(st.y))-.56,.016);
 if(mark==7) accent=wire(r-.35-.28*sin(4.*a+t),.02);
 if(mark==8) accent=wire(r-.51-.29*cos(3.*a-2.*t),.025);
 if((mark>=10 && mark<100)||(mark>=200 && mark<600))accent=sealDesignInk(mark,st,r,a,t);
 s+=((mark==0?1.:mark>=10?.25:.58)*inner+.9*accent)*(1.-smoothstep(.77,.85,r));
 s+=.18*exp(-abs(r-fract(t/.6))*18.);
 radiance(s*(1.-smoothstep(.97,1.,r)));
}`;
export function magic() {
  const clock = { value: 0 },
    cache = new Map();
  const plane = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  function material(school, color, area, element, mark = 0) {
    const index = motifs.indexOf(element);
    const motif = index < 0 ? school : index;
    const key = motif + color + area + mark;
    if (!cache.has(key)) {
      // Preserve the hue of dark swatches while lifting their brightest
      // linear channel enough to read against the slate and snow.
      const ink = new T.Color(color);
      ink.multiplyScalar(
        Math.max(1, 0.66 / Math.max(0.01, ink.r, ink.g, ink.b)),
      );
      cache.set(
        key,
        new T.ShaderMaterial({
          uniforms: {
            clock,
            mark: { value: mark },
            motif: { value: motif },
            ink: { value: ink.lerp(new T.Color(1, 1, 1), 0.065) },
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
    }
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
    fragmentShader: `varying vec3 n,p;uniform vec3 ink;
uniform int mark;uniform float clock;
   void main(){
     float edge=pow(1.-abs(normalize(n).z),2.4);
     float band=exp(-24.*abs(p.y-1.55*sin(clock*4.)));
     gl_FragColor=vec4(ink,.055+edge*.82+band*.4);
   }`,
  });
}
