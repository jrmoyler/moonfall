import {fieldArt} from "./polish.js";
// A seal is drawn in units of its combat radius. Every design leaves the
// outer telegraph clear. Most moving features live beyond the caster's feet.
const designs = {
  // Aperture vanes close over an ember, then recoil in a single hot spiral.
  "catalyst:fire:ash-shutter":
    "wire(fold(a+.86*r+t*.48,7.)-.22,.032)*step(.28,r)+wire(r-.33-.04*u,.025)",
  "mechanics/counter/backdraft-reprisal":
    "wire(r-.52-.22*sin(3.*a-5.*r+3.*t),.044)+.52*wire(r-.39-.2*sin(3.*a-5.*r+3.*t),.012)",
  // A growing infection and barbed brambles.
  "mechanics/worldshape/blight-territory":
    "wire(grain(p*4.+t*.42)+.23*grain(p*9.-t)-.66,.045)+.38*smoothstep(.48,.8,grain(p*4.+t*.42))",
  "mechanics/counter/briar-retribution":
    "wire(r-.41-.38*pow(max(0.,cos(8.*a+t)),3.),.022)+wire(r-.5-.06*sin(8.*a+t),.015)",
  // A two-mass orbit, and a succession of nested roof ridges.
  "foundry/counterweight-court":
    "wire(length(abs(rotSeal(p,t*.8))-vec2(.52,0.))-.18,.03)+wire(abs(rotSeal(p,t*.8).y)-.035,.011)*step(r,.36)+.42*wire(r-.52,.013)",
  "foundry/court-of-eaves":
    "wire(fract(2.18*(y+.58*x)-t*.26)-.5,.07)*step(x,.62)+.61*wire(x-.59,.012)*step(y,.43)",
  "mechanics/stance/crimson-archon":
    "wire(abs(x-.41)-.32*max(0.,.72-p.y),.02)*step(y,.61)+wire(r-.59-.14*cos(5.*a-t),.013)",
  "mechanics/counter/dissonance-break":
    "wire(p.y-.4*sin(p.x*13.+t*6.)*sin(p.x*4.),.035)+wire(y-.55-.08*sin(p.x*24.-t*4.),.014)",
  "tech/drone-fabrication":
    "wire(boxSeal(abs(p)-vec2(.39),vec2(.155+.035*u)),.032)+wire(min(x,y)-.39,.012)*step(max(x,y),.46)",
  "mechanics/stance/eternal-second":
    "wire(fold(a+t*.33,12.),.044)*step(.54,r)+wire(fold(a-t*1.48,2.)*r,.019)*step(r,.67)+wire(r-.49,.018)",
  // Two opposed lightning fractures and a grounded bus with straight tines.
  "mechanics/counter/feedback-execution":
    "wire(abs(p.x-.34*p.y)-.32-.2*grain(vec2(p.y*10.,floor(t*9.))),.032)+wire(y-.44-.12*x,.017)",
  "catalyst:storm:grounding-comb":
    "wire(fract(4.*p.x)-.5,.088)*step(y,.42+.15*sin(p.x*13.+t*5.))+wire(p.y+.44,.035)",
  "mechanics/worldshape/jetstream-province":
    "wire(fract(2.1*(p.y+.2*sin(p.x*5.-t*3.)))-.5,.059)*(.62+.38*sin(5.*p.x-t*3.))+.58*wire(r-.67,.014)",
  "force/kinetic-bulwark":
    "wire(max(x*.92+y*.38,y*.92+x*.38)-.62-.035*u,.035)+wire(max(x*.92+y*.38,y*.92+x*.38)-.45,.015)",
  "foundry/lee-notch":
    "wire(x+.66*p.y-.13-.06*u,.035)+wire(x+.66*p.y-.54,.023)",
  "matrix-atelier/matchbook":
    "wire(fract(3.3*p.x)-.5,.046)*step(y,.5)*step(x,.64)+wire(length(vec2(fract(3.3*p.x)-.5,(p.y-.42)*2.))-.2-.05*u,.038)*step(x,.64)",
  "foundry/mercy-seat":
    "wire(min(max(x-.19,y-.74),max(x-.64,y-.18)),.029)+wire(r-.44-.04*u,.012)",
  "mechanics/counter/newtonian-judgment":
    "wire(x-.44*abs(sin(3.*t+p.y*2.)),.035)+wire(length(p-vec2(.43*sin(t*3.),.42))-.15,.03)",
  "catalyst:sound:null-beat":
    "wire(y-.07,.016)*step(.26,x)+wire(r-.26-.035*u,.036)+wire(x-.59,.032)*step(y,.39)",
  "mechanics/counter/null-verdict":
    "wire(abs(x-y)-.04,.022)*step(.32,r)+wire(r-.34-.035*u,.046)",
  "foundry/pressure-door":
    "wire(boxSeal(vec2(x-.31,y),vec2(.23+.025*u,.52)),.028)+wire(y-.28,.016)*step(x,.54)",
  "foundry/quarter-rest":
    "wire(length(vec2(x,y)-vec2(.42))-.17-.025*u,.024)+wire(max(x,y)-.39,.018)*step(min(x,y),.22)",
  "time/rewind-loop":
    "wire(r-.58,.031)*step(.29,fold(a+1.45*t,3.)) + wire(abs(r-.58)-.45*fold(a+1.45*t-.3,3.),.024)*step(abs(r-.58),.16)",
  "catalyst:nature:root-sieve":
    "wire(x-.44-.095*sin(11.*y+3.*t),.025)+wire(x-.18-.23*y,.02)+wire(y-.52,.014)*step(x,.45)",
  "catalyst:void:rune-erasure":
    "wire(r-.57,.041)*step(.1,abs(p.x-p.y)) + wire(abs(p.x-p.y)-.14-.04*u,.024)",
  // Gothic arches in the nave and droplets flowing into a common heart.
  "foundry/sailing-cathedral":
    "wire(length(vec2(x+.31,p.y-.18))-.89,.025)*step(.18,p.y)+wire(x-.58,.025)*step(p.y,.18)+wire(y-.48,.015)*step(x,.42)",
  "blood/sanguine-apotheosis":
    "wire(length(sectorSeal(r,a+t*.41,5.)-vec2(.51,0.))-.14-.04*u,.026)+wire(fold(a+t*.41,5.)*r,.015)*step(r,.36)",
  "catalyst:nature:sap-splint":
    "wire(x-.31,.035)*step(y,.63)+wire(fract(2.35*(p.y+.35*p.x)-.19*t)-.5,.061)*step(x,.36)",
  "catalyst:wind:scent-shear":
    "wire(y-.34-.2*sin(4.*p.x+t*3.),.036)+.54*wire(y-.48-.21*sin(4.*p.x+t*3.),.014)",
  "mechanics/stance/seraphic-judgment":
    "wire(abs(y-.05)-.4*sin(4.*x+t*.35),.026)+wire(r-.67,.017)*step(.23,y)",
  "foundry/service-swarm":
    "wire(length(sectorSeal(r,a+t*.78,7.)-vec2(.62,0.))-.083,.032)+.69*wire(length(sectorSeal(r,a-t,3.)-vec2(.32,0.))-.105,.018)",
  "mechanics/counter/sigil-interception":
    "wire(r*cos(fold(a+t*.58,3.))-.37,.022)+wire(r*cos(fold(a-t*.58,3.))-.37,.022)",
  "matrix-atelier/slagladle":
    "wire(length(vec2(p.x,p.y+.2))-.46,.041)+wire(x-.08,.019)*step(.25,p.y)+.45*smoothstep(.38,.7,grain(p*8.+t))*step(length(vec2(p.x,p.y+.2)),.41)",
  "foundry/sluice-return":
    "wire(y-.52,.025)*step(x,.51)+wire(fract((x+.24*y)*3.+t)-.5,.057)*step(y,.51)",
  "nature/symbiosis":
    "wire(length(vec2(x-.25,p.y))-.42-.035*u,.027)+wire(y-.11*sin(x*5.),.012)*step(x,.64)",
  "mechanics/stance/the-elderwild-avatar":
    "wire(fold(a+.16*sin(r*6.+t*2.),5.)-.22*sin(4.2*r),.035)*step(.2,r)+wire(r-.31,.017)",
  "mechanics/worldshape/the-endless-dusk":
    "wire(r-.64,.023)+wire(length(p-vec2(.21,.13*u))-.52,.024)+.4*step(r,.64)*step(.52,length(p-vec2(.21,.13*u)))",
  "mechanics/worldshape/the-inverted-expanse":
    "wire(fract(1.45/(r+.24)+t*.63)-.5,.068)*step(.29,r)+wire(fold(a+.34*t,4.)*r,.012)",
  "foundry/triage-moss":
    "wire(min(max(x-.14,y-.56),max(x-.56,y-.14)),.021)+wire(length(abs(p)-vec2(.39))-.096-.04*u,.029)",
  "foundry/twelvefold-blight":
    "wire(length(sectorSeal(r,a+.2*t,12.)-vec2(.64,0.))-.102-.025*u,.021)+wire(r-.4-.045*sin(12.*a+2.4*t),.02)",
  "catalyst:arcane:unbinding":
    "wire(length(abs(rotSeal(p,t*.45))-vec2(.28,0.))-.39,.029)*step(.17,y)+wire(y-.166,.018)*step(x,.55)",
  "water/undertow-recall":
    "wire(fract(2.25*r+t*.64+.14*sin(3.*a-t*2.))-.5,.063)*step(.19,r)",
  "mechanics/counter/undertow-reversal":
    "wire(length(rotSeal(p,t*.93)-vec2(.41,0.))-.3,.034)+wire(length(rotSeal(p,t*.93)+vec2(.41,0.))-.3,.034)+wire(r-.74,.012)",
  "mechanics/counter/vacuum-riposte":
    "wire(r-.61-.13*sin(4.*a-t*2.),.032)*step(.16,fold(a,4.))+wire(fold(a,4.)*r,.021)*step(.31,r)",
  "mechanics/counter/divine-intercession":
    "wire(length(sectorSeal(r,a+.21*t,8.)-vec2(.49,0.))-.21,.019)+wire(r-.24,.03)",
  "catalyst:tech:phase-scrambler":
    "wire(abs(fract(3.*x+.4*sin(9.*y+t*4.))-.5)-.13,.04)*step(.12,r)+wire(y-.48,.02)",
};

Object.assign(designs,fieldArt);
const ids = new Map(Object.keys(designs).map((uid, i) => [uid, uid in fieldArt ? 200 + i : 10 + i]));
export function sealDesign(uid) {
  return ids.get(uid) ?? 0;
}
export const sealGLSL = `
vec2 rotSeal(vec2 p,float t){return mat2(cos(t),-sin(t),sin(t),cos(t))*p;}
vec2 sectorSeal(float r,float a,float count){
 float b=fold(a,count);
 return r*vec2(cos(b),sin(b));
}
float boxSeal(vec2 p,vec2 b){vec2 d=abs(p)-b;return max(d.x,d.y);}
float sealDesignInk(int id,vec2 p,float r,float a,float t){
 float x=abs(p.x),y=abs(p.y),u=sin(4.*t);
 ${Object.entries(designs)
   .map(([uid, expr]) => "if(id==" + ids.get(uid) + ")return " + expr + ";")
   .join("\n ")}
 return 0.;
}`;
