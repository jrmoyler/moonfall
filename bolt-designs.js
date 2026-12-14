import {boltArt} from "./polish.js";
// Flight calligraphy in projectile space. x crosses the projectile, u runs
// from the end of its wake through the collision point at .79. Each drawing
// keeps its tip on the firing line, leaving the actual trajectory unchanged.
const patterns = [
  [
    "storm/arc-relay", // three arcing contacts and a travelling discharge
    "wire(a-.5*abs(sin(11.7*u)),.035)+disc(vec2(x-.49*sin(11.7*u),fract(3.7*u-2.9*t)-.5),.145)",
  ],
  [
    "foundry/bellwether-seam", // scalloped bell and clapper
    "wire(a-.24-.46*pow(1.-fract(3.*u+.6*t),3.),.033)+.8*wire(fract(3.*u+.6*t)-.15,.02)*step(a,.53)",
  ],
  [
    "matrix-atelier/needlecamera",
    "wire(max(a,abs(h))-.58,.04)+wire(r-.36,.035)+ribbon(h-.54*sin(t*5.)*x,.024,.63,a)",
  ],
  [
    "matrix-atelier/beadchain",
    "wire(length(vec2(x-.3*sin(u*10.+3.*t),.84*d))-.28,.057)+.55*wire(x-.3*sin(u*10.+3.*t),.028)",
  ],
  [
    "wind/carrier-current",
    "wire(x-.7*w,.042)+.72*wire(x-.46*w,.022)+.44*wire(x-.22*w,.014)",
  ],
  [
    "matrix-atelier/galaxywheel",
    "wire(r-.65,.027)+wire(r-.43-.13*cos(5.*theta+4.*t-6.*r),.053)+disc(vec2(x,h),.22)",
  ],
  [
    "matrix-atelier/chimneycoil",
    "wire(a-.69*pow(max(0.,1.-abs(2.8*u-1.27)),.55),.036)+.72*wire(a-.43*abs(sin(6.*u+t*4.)),.045)",
  ],
  [
    "catalyst:sound:echo-bridge",
    "ribbon(d+.61*a*a,.045,.75,a)+.65*wire(a-.61,.025)",
  ],
  [
    "fire/fuel-draft",
    "wire(a-.72*(1.-u)+.12*sin(17.*u+t*8.),.065)+.56*disc(vec2(x,d),.23)",
  ],
  [
    "matrix-atelier/fulgurkite",
    "wire(a+abs(3.6*u-1.87)-.69,.052)+wire(x-.25*sin(26.*u+t*9.),.026)*step(u,.47)",
  ],
  [
    "matrix-atelier/heliograph",
    "wire(r-.54,.044)+wire(a-.19,.026)+ribbon(h,.035+.028*cos(8.*t),.81,a)",
  ],
  [
    "matrix-atelier/heliopausesail",
    "ribbon(h+.75*a*a-.55,.046,.8,a)+wire(a-.68*abs(sin(3.97*u)),.035)+.49*wire(x-.18*w,.02)",
  ],
  [
    "matrix-atelier/impossible-stair",
    "wire(x-.33*(mod(floor(8.*u-t),4.)-1.5),.084)+.58*ribbon(fract(8.*u-t)-.5,.03,.5,a)",
  ],
  [
    "mechanics/weave/infernal-circuit",
    "wire(max(a,abs(h)*.75)-.46,.04)+.83*wire(a-.61,.034)*step(.48,fract(u*7.+4.*t))",
  ],
  [
    "mechanics/weave/jetstream-loom",
    "wire(a-.62*abs(w),.037)+.53*wire(a-.33*abs(cos(u*10.+3.*t)),.024)",
  ],
  [
    "codex/latebolt",
    "wire(length(vec2(x,h+.34))-.57,.041)+ribbon(a-.37*abs(h+.34),.047,.49,abs(h+.34))+.6*wire(x,.04)*step(.5,d+.5)",
  ],
  [
    "matrix-atelier/livingrubric",
    "ribbon(h-.27*sin(5.*x+3.*t),.05,.77,a)+wire(a-.53,.034)*step(-.6,h)*step(h,.53)+wire(a-.23,.025)",
  ],
  [
    "matrix-atelier/luxweaver",
    "wire(a+abs(d)-.54,.044)+.66*wire(a-.67*abs(cos(5.*u-t*4.)),.019)",
  ],
  [
    "matrix-atelier/marrow-lamprey",
    "wire(r-.51,.05)+ribbon(r-.35-.11*cos(9.*theta-3.*t),.032,.55,r)+wire(x+.4*w,.061)*step(u,.45)",
  ],
  [
    "matrix-atelier/missing-carriage",
    "wire(max(abs(a-.45),abs(d)*.6)-.22,.03)*step(.16,abs(h))",
  ],
  [
    "matrix-atelier/monolithcascade",
    "wire(max(abs(x-.25*sign(sin(16.*u+2.*t)))-.37,abs(d)-.28),.042)",
  ],
  [
    "matrix-atelier/nautiluswake",
    "wire(r-.68,.031)+ribbon(fract(2.3*r-.15915*theta+.71*t)-.5,.052,.65,r)+.75*wire(x-.52*w,.024)*step(u,.41)",
  ],
  [
    "matrix-atelier/negative-keel",
    "wire(x-.56+.85*u,.045)+wire(x+.65*abs(sin(3.95*u)),.054)+.61*wire(a-.32,.019)*step(0.,d)",
  ],
  [
    "mechanics/weave/neural-thunder-grid",
    "wire(a-.51,.03)+ribbon(d-.29*x,.033,.56,a)+disc(vec2(a-.51,d-.29*x),.126)",
  ],
  [
    "matrix-atelier/painted-ladies",
    "wire(length(vec2(a-.44,h-.31))-.31-.065*sin(12.*t),.04)+wire(length(vec2(a-.32,h+.24))-.22,.027)+wire(a-.19,.025)",
  ],
  [
    "codex/penumbra",
    "wire(x-.49*w,.03)+.64*(1.-smoothstep(.46,.63,abs(x-.21*w)))*step(.13,a)",
  ],
  [
    "matrix-atelier/pilgrimstairs",
    "ribbon(d,.055,.69*(1.-u)+.16,a)+wire(a-.76*(1.-u),.033)",
  ],
  [
    "codex/pulsar",
    "wire(x-.72*w,.052)+disc(vec2(x-.72*w,h-.25*sin(t*7.)),.196)+.51*wire(x-.21*w,.026)",
  ],
  [
    "matrix-atelier/red-seamstress",
    "wire(x-.46*w,.035)+wire(x+.46*w,.035)*step(0.,d)+wire(length(vec2(x,2.*h))-.47,.04)",
  ],
  [
    "codex/redshift",
    "wire(a-.62*max(0.,.83-u),.042)+.65*wire(a-.56,.032)*step(.47,u)+.75*wire(x,.066)",
  ],
  [
    "matrix-atelier/rochelimit",
    "wire(length(vec2(x,.61*h))-.58,.038)+disc(vec2(x-.58*cos(6.*t),.61*h-.58*sin(6.*t)),.17)+wire(r-.25,.051)",
  ],
  [
    "mechanics/weave/runic-compiler",
    "wire(max(a,abs(h))-.6,.03)+wire(a+abs(h)-.55,.034)+disc(vec2(a-.59,d),.096)",
  ],
  [
    "codex/secondself",
    "wire(abs(x-.13*w)-.44,.056)+disc(vec2(abs(x-.13*w)-.44,h-.45),.131)",
  ],
  [
    "matrix-atelier/brandskipper",
    "disc(vec2(x-.55*sin(14.*u+2.*t),d),.27)+.64*wire(x-.55*sin(14.*u+2.*t),.033)",
  ],
  [
    "arcane/spell-weave",
    "wire(a-.51*abs(w),.039)+wire(a-.51*abs(cos(10.*u+3.*t)),.022)",
  ],
  [
    "matrix-atelier/stormstitch",
    "ribbon(fract(5.*u+1.3*t+.63*x)-.5,.035,.58,a)+wire(x+.19*w,.043)",
  ],
  [
    "matrix-atelier/taluszipper",
    "wire(abs(a-.33)+abs(d+.13*sign(x))-.25,.046)+.72*wire(x,.038)",
  ],
  [
    "matrix-atelier/tidalterrace",
    "wire(a-.28-.14*floor(3.*u),.049)+.75*wire(a-.26-.12*w,.03)",
  ],
  [
    "codex/umbral",
    "ribbon(h-.84*x,.101,.75,a)+wire(a-.68,.04)*step(h,.57)+.54*wire(x-.44*w,.022)",
  ],
  [
    "matrix-atelier/trilithon",
    "wire(a-.51,.064)*step(h,.49)+ribbon(h-.51,.071,.79,a)+ribbon(h+.41+.15*w,.042,.69,a)",
  ],
];
for (const [uid,body] of Object.entries(boltArt)){
 const existing=patterns.find(row=>row[0]===uid);
 if(existing)existing[1]=body;
 else patterns.push([uid,body]);
}
const ids = new Map(patterns.map(([uid], index) => [uid, uid in boltArt ? 600 + index : index + 100]));
export const boltDesign = (uid) => ids.get(uid) ?? 0;
export const boltGLSL = `
float disc(vec2 p,float radius) {
  return 1.-smoothstep(radius*.58,radius+.065,length(p));
}
float ribbon(float delta,float width,float extent,float axis) {
  return wire(delta,width)*(1.-smoothstep(extent,extent+.075,axis));
}
float boltDesignInk(int id,float x,float u,float t) {
  float a=abs(x), h=(u-.535)*3.44;
  float r=length(vec2(x,h)), theta=atan(h,x+.00001);
  float d=fract(3.6*u+t*1.76)-.5, w=sin(10.*u+3.*t);
  ${patterns.map(([uid, body]) => "if(id==" + ids.get(uid) + ") return " + body + ";").join("\n  ")}
  return 0.;
}
`;
