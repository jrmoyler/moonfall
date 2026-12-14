// Interior field motifs leave the boundary ring free for range estimation.
export const fields = {
  "codex/reliquarydawn":
    "wire(x+.76*y-.54,.032)+wire(r-.32-.1*u,.028)+wire(x-.52,.018)*step(y,.39)",
  "matrix-expansion/resonance-theft":
    "wire(y-.37-.13*sin(p.x*9.+3.*t),.047)+wire(r-.62,.018)*step(.32,x)",
  "codex/rimehalo":
    "wire(length(sectorSeal(r,a+t*.33,6.)-vec2(.51,0.))-.147,.038)+wire(r-.27,.029)",
  "matrix-atelier/rotarygap":
    "wire(r-.56,.058)*step(.15,fold(a+t,4.))+wire(x-.29+.09*sin(10.*p.y+t*7.),.039)",
  "matrix-atelier/royal-imprimatur":
    "wire(x+.59*p.y-.42,.043)*step(-.22,p.y)+wire(y-.4,.042)*step(x,.45)",
  "matrix-atelier/ruby-diving-bell":
    "wire(length(vec2(p.x,p.y*.8))-.46,.062)+wire(y-.16-.07*u,.032)*step(.4,x)",
  "catalyst:arcane:rune-doubler": "wire(length(vec2(x-.31,p.y))-.29,.052)",
  "codex/runemeteor":
    "wire(length(p-vec2(-.23,.2))-.26,.05)+wire(abs(p.x+p.y)-.19,.035)*step(.03,p.x)",
  "foundry/scarlet-consort":
    "wire(r-.45-.15*sin(2.*a+t),.069)+wire(r-.19,.034)",
  "handcast/drone":
    "wire(max(x,y)-.4,.054)+wire(r-.65,.051)*step(.32,fold(a+t,4.))",
  "codex/seraph":
    "wire(y-.24-.47*x,.041)*step(.08,x)+wire(y-.56*x,.024)*step(.17,x)+wire(r-.25,.032)",
  "foundry/service-swarm":
    "wire(length(sectorSeal(r,a+t,3.)-vec2(.41,0.))-.195,.056)+wire(r-.63,.024)",
  "codex/shadepuppet":
    "1.26*wire(r-.58-.12*cos(3.*a+2.*t),.05)+wire(length(vec2(x-.25,p.y))-.13,.041)",
  "codex/sigilgate":
    "wire(abs(p.x)-.39,.05)*step(y,.52)+wire(y-.52,.043)*step(x,.47)+wire(r-.21,.032)",
  "codex/sinter":
    "wire(max(x-.56,y-.36),.054)+wire(abs(p.x+.4*p.y)-.24,.035)*step(y,.32)",
  "matrix-atelier/skin-and-rim":
    "wire(r-.63,.052)+wire(r-.37-.09*sin(9.*a+t*6.),.038)",
  "mechanics/stance/skybreaker-form":
    "wire(abs(y-.27)-.37*x,.048)+wire(x-.56,.024)*step(y,.36)",
  "matrix-atelier/slagladle":
    "1.35*wire(length(p+vec2(.2,0.))-.347,.06)+wire(y-.084,.044)*step(.13,p.x)",
  "codex/slingwell": "wire(r-.4-.28*sin(a+2.*t+5.*r),.052)+wire(r-.64,.024)",
  "matrix-atelier/spectralbinary":
    "wire(length(vec2(x-.34,y))-.216-.06*u,.05)+wire(r-.64,.023)",
  "matrix-expansion/spellwrights-gambit":
    "wire(abs(x-y)-.22,.044)*step(r,.64)+wire(x+y-.78,.024)",
  "collective/spore":
    "wire(length(sectorSeal(r,a+.25*t,5.)-vec2(.45,0.))-.18,.036)+wire(r-.23,.041)",
  "casting/lance": "wire(x+.49*y-.31,.064)+wire(x-.55,.037)*step(y,.41)",
  "vfx-shots-2/starfall":
    "1.33*wire(length(sectorSeal(r,a-.4*t,4.)-vec2(.49,0.))-.164,.058)+wire(r-.34,.039)",
  "matrix-new/starfall": "wire(r-.48-.17*cos(5.*a+t),.052)+wire(r-.25,.024)",
  "mechanics/worldshape/stormground":
    "wire(abs(p.x-.18*sign(sin(8.*p.y+2.*t)))-.354,.043)+wire(y-.5,.035)*step(.23,x)",
  "casting/gyro":
    "wire(length(rotSeal(p,t)*vec2(1.,2.3))-.67,.05)+wire(length(rotSeal(p,-t)*vec2(2.3,1.))-.6,.047)",
  "matrix-expansion/strata-exchange":
    "wire(y-.34+.33*x,.064)+wire(y-.56+.33*x,.032)+wire(r-.68,.025)",
};
export const bolts = {
  "mechanics/convergence/sacred-concordance":
    ".67*wire(a-.55,.034)*step(.36,d+.5)+.39*ribbon(h,.035,.6,a)",
  "mechanics/weave/sanctum-concord":
    ".74*wire(r-.52,.042)+.58*wire(a-.32,.026)*step(u,.51)",
  "foundry/second-lien":
    "wire(a-.58,.063)+wire(r-.44,.057)+disc(vec2(a-.58,d),.13)",
  "codex/seedstorm": "disc(vec2(x-.5*w,d),.245)+wire(x+.56*w,.044)",
  "foundry/shade-staple":
    "1.26*wire(max(a-.48,abs(h)-.63),.066)+wire(a-.7,.039)",
  "codex/shearorbit":
    "wire(length(vec2(x,h*.66))-.55,.043)+disc(vec2(x-.55*cos(7.*t),h*.66-.55*sin(7.*t)),.19)",
  "codex/shearstep": "wire(x-.45*sign(d),.072)+ribbon(d,.043,.55,a)",
  "catalyst:light:sightline":
    "wire(r-.56,.052)+ribbon(h,.045,.81,a)+wire(a-.24,.021)",
  "codex/sigilvolley": "wire(max(a,abs(h))-.55,.039)+wire(a+abs(h)-.52,.039)",
  "mechanics/convergence/singularity-infusion":
    "disc(vec2(x,fract(2.6*u-2.*t)-.5),.163)+wire(x,.022)*step(h,.43)",
  "matrix-atelier/skipjack-trio":
    "wire(length(vec2(x,d))-.31,.048)+wire(a-.52,.026)",
  "matrix-atelier/brandskipper":
    "1.1*disc(vec2(x-.53*w,d),.27)+wire(x-.53*w,.066)+wire(x+.37*w,.023)",
  "codex/slingvolley": "wire(a-.64*abs(sin(4.*u)),.056)+ribbon(d,.031,.39,a)",
  "tech/smart-seeker":
    "wire(a+.67*abs(h)-.69,.052)+wire(a-.52,.054)*step(u,.52)+disc(vec2(x,h),.2)",
  "codex/solarlash":
    "wire(x-.69*w,.069)+wire(x-.41*w,.034)+disc(vec2(x-.69*w,d),.15)",
  "catalyst:crystal:split-prism":
    ".59*wire(a+abs(h)-.61,.042)+.52*wire(x-.35,.033)*step(u,.45)",
  "codex/subtone": "wire(d+.48*a*a,.069)*step(a,.72)+wire(a-.61,.034)",
};
