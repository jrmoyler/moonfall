// Combat silhouettes for the 120–239 review group. The shared edge of every
// seal still describes its true in-game radius.
export const fields = {
  // A three-lobed chalice, then a dark core and infalling stars.
  "collective/crimson":
    "wire(r-.48-.19*cos(3.*a+.19*u),.031)+wire(y-.59*x,.017)*step(y,.32)",
  "codex/darkwell":
    "wire(r-.43-.034*u,.047)+wire(length(sectorSeal(r,a+t+2.*r,5.)-vec2(.645,0.))-.075,.037)",
  "atlas/sanctuary":
    "wire(min(max(y-.65,x-.135),max(y-.135,x-.65)),.039)+wire(r-.47,.018)",
  "codex/dustmarch":
    "wire(length(vec2(x-.31,p.y-.4*sin(2.4*t+4.*p.x)))-.144,.037)+wire(y-.63,.022)*step(x,.37)",
  "matrix-expansion/equivalence-engine":
    "wire(y-.19-.06*u,.045)*step(x,.5)+wire(r-.65,.03)*step(.22,fold(a+.5*t,4.))",
  "vfx-shots-2/horizon":
    "wire(length(p*vec2(1.,2.2))-.71,.038)+wire(r-.42,.035)+wire(y-.07,.016)*step(.42,x)",
  "matrix-expansion/false-victory":
    "wire(y-.55*x-.12,.035)*step(.12,x)+wire(r-.62,.018)*step(.37,fold(a+t*.36,3.))",
  "foundry/feint-loom":
    "wire(abs(p.x+.46*p.y)-.32,.048)+wire(abs(p.y-.46*p.x)-.32,.035)",
  "matrix-atelier/fulcrum-flip":
    "wire(p.y-p.x*.48*u-.1,.048)+wire(x+.62*p.y,.027)*step(y,.48)*step(p.y,0.)+wire(p.y+.48,.03)*step(x,.32)",
  "codex/fulgur":
    "wire(x-.27-.15*grain(vec2(7.*p.y,floor(t*8.))),.042)+wire(y-.49,.026)*step(x,.48)",
  "matrix-atelier/iceauger":
    "1.45*wire(r-.72+.67*fold(a-2.6*r+t,4.),.052)+wire(r-.21,.045)+wire(fold(a-2.6*r+t,4.)-.29,.027)*step(.25,r)",
  "codex/calving":
    "wire(x-.1-.17*grain(vec2(p.y*8.,3.))-.06*u,.037)+wire(y-.41+.3*x,.026)*step(.3,x)",
};
// A fan already emits three shots. Keep its etchings open at the tail to
// retain negative space where the trajectories meet.
export const bolts = {
  "foundry/collapsed-exchange":
    ".68*wire(a-.49*abs(h),.042)*step(abs(h),.86)+.47*ribbon(h+.74,.04,.44,a)",
  "foundry/copper-tap":
    "wire(a-.61,.06)*step(abs(h),.59)+wire(x-.45*sign(sin(19.*u+t*3.))+.19*w,.065)+disc(vec2(x,h),.26)",
  "mechanics/weave/cryostasis-mesh":
    ".59*wire(abs(d)+.68*a-.47,.045)+.57*wire(a-.64,.03)",
  "mechanics/convergence/cybernetic-integration":
    ".65*ribbon(d,.058,.46,a)*step(u,.68)+.44*wire(a-.45,.026)*step(abs(h),.58)",
  "mechanics/weave/distributed-combat-network":
    ".84*disc(vec2(a-.49,d),.19)+.51*wire(a-.49,.044)",
  "codex/doppel":
    "wire(length(vec2(a-.35,h))-.29,.046)+ribbon(a-.35,.038,.58,-h)*step(h,.03)",
  "catalyst:wind:draft-stair":
    ".72*ribbon(h-.29*floor(4.*x),.058,.68,a)+.46*ribbon(h+.53-.29*floor(4.*x),.048,.67,a)",
  "collective/dune":
    "wire(h-.41+.7*a*a,.055)+wire(h+.13+.7*a*a,.039)+wire(h+.65+.7*a*a,.027)",
  "linear-ext/earth":
    "wire(a+.42*h-.36,.06)*step(-.64,h)*step(h,.8)+ribbon(h+.64,.06,.67,a)",
  "crystal/facet-split": ".74*wire(a+.73*abs(h)-.49,.04)",
  "catalyst:illusion:false-bearing":
    ".67*wire(x-.43*sin(9.*u+4.*t),.045)+.35*disc(vec2(x+.31,h),.18)",
  "matrix-expansion/faultwake-bastion":
    "wire(max(a,abs(h))-.58,.048)+ribbon(a-.26,.041,.57,abs(h))",
  "codex/filament":
    "wire(x-.58*w,.064)+.64*wire(x-.36*w,.025)+disc(vec2(x-.58*w,d),.135)",
  "linear/ice":
    "wire(a+.48*abs(h)-.44,.05)+wire(a+.59*h-.16,.038)*step(-.97,h)*step(h,.06)",
  "codex/gimbal":
    "wire(r-.58,.039)+wire(length(vec2(x*cos(t)*1.6+h*sin(t)*1.6,h*cos(t)-x*sin(t)))-.44,.035)",
  "handcast/glacial":
    ".72*wire(a+.56*h-.25,.049)*step(-.44,h)*step(h,.44)+.45*ribbon(h+.45,.036,.5,a)",
  "codex/glamour": "wire(r-.51-.15*sin(theta*4.+t*4.),.05)+.7*wire(r-.27,.027)",
  "codex/glasstide":
    "wire(x+.39*cos(9.*u-4.*t)-.21,.045)+wire(x+.39*cos(9.*u-4.*t)+.21,.045)",
  "foundry/glass-wedge": ".65*wire(a-.41+.56*h,.053)*step(-.35,h)*step(h,.7)",
  "codex/glissando": "ribbon(d+.42*x,.048,.64,a)+wire(a-.56,.035)*step(.39,u)",
  "matrix-atelier/gloammoth":
    "wire(length(vec2(a-.37,h-.18))-.336,.051)+wire(length(vec2(a-.24,h+.34))-.193,.04)",
  "codex/glyphs":
    "wire(max(abs(d)*1.4,a)-.43,.053)+.62*wire(a-.71,.036)*step(.48,u)",
};
