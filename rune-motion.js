// Each blade is a pen stroke. Choose its path by the spell's subject,
// then its element. The launch, sustain and contact share this score.
const paths = [
  [
    /lance|rail|pierc|stake|tap|needle|line|pin\b|dart|spear|arrow|bolt|rivet|spit|shuriken|tack|beam/i,
    ["light", "motion"],
  ],
  [
    /bloom|seed|briar|moss|spore|vine|leaf|canopy|forest|garden|thorn|root|lotus|petal/i,
    ["nature", "poison"],
  ],
  [
    /fork|fracture|storm|spark|thunder|lightning|rupture|crack|shock|zap|shatter|quake/i,
    ["storm", "force"],
  ],
  [
    /coil|serpent|twist|whip|marrow|arter|vein|suture|thread|seam|weave|braid|stitch|venom/i,
    ["blood", "arcane"],
  ],
  [
    /orbit|eclipse|halo|wheel|sphere|ring|cycle|saturn|clock|pendulum|celestial/i,
    ["cosmic", "time"],
  ],
  [
    /cage|ward|wall|gate|bastion|lattice|shield|barrier|fort|sanct|tower|pillar|cathedral|vault|bell/i,
    ["earth"],
  ],
  [
    /veil|mist|wave|tide|surge|rain|flood|undertow|cascade|ebb|stream|flow|river|current/i,
    ["water", "wind"],
  ],
  [
    /maw|rift|void|well|singular|vacuum|collapse|vortex|sink|drain|hollow|implo|gravit/i,
    ["gravity", "void"],
  ],
  [
    /gem|prism|shard|ice\b|geode|glass|facet|mirror|crystal|lens|glaci|ruby|diamond/i,
    ["frost", "crystal"],
  ],
  [
    /crown|wing|votive|ascen|ignite|ignition|flame|ember|torch|fire|burn|cinder|dawn/i,
    ["fire", "holy"],
  ],
  [
    /echo|choir|chord|pulse|signal|sound|resonan|disson|chain|swarm|meter|relay|chorus/i,
    ["sound", "tech"],
  ],
  [
    /scythe|swing|sword|cut|slice|blade|slash|crescent|reap|riposte|shear|guillotine/i,
    ["shadow", "illusion"],
  ],
];

export function motionScores(entries) {
  const used = new Set(),
    scores = new Map();
  // Resolve duplicate scores in stable UID order. A collision changes the
  // phrasing, never the path, and never depends on wire or display order.
  for (const { uid, label, element } of [...entries].sort((a, b) =>
    a.uid < b.uid ? -1 : a.uid > b.uid ? 1 : 0,
  )) {
    let path = paths.findIndex(([pattern]) => pattern.test(label));
    if (path < 0)
      path = paths.findIndex(([, elements]) => elements.includes(element));
    if (path < 0) throw Error("Missing animation family for " + uid);
    let key = 0;
    for (const c of uid) key = (Math.imul(31, key) + c.charCodeAt(0)) >>> 0;
    // Six gestures, two to six strokes and twelve cadences per subject.
    const count = 6 * 5 * 12;
    let slot = key % count;
    for (let step = 0; used.has(path * count + slot); step++) {
      if (step >= count) throw Error("Animation capacity exceeded for " + uid);
      slot = (slot + 37) % count;
    }
    used.add(path * count + slot);
    scores.set(uid, [
      path,
      slot % 6,
      2 + (Math.floor(slot / 6) % 5),
      Math.floor(slot / 30),
    ]);
  }
  return scores;
}

// Geometry only. No palette or random phase is needed to distinguish paths.
// Pen width, angular sweep and reach evolve independently. Distribution
// stays centered around the original projectile axis or field.
export const penMotion = `
  int path=int(score.x), gesture=int(score.y);
  float strokes=score.z, cadence=score.w;
  if(i>=strokes){gl_Position=vec4(2.,2.,2.,1.);enamel=vec4(0.);return;}
  float order=mod(cadence,3.);
  float rank=order<1.?i:(order<2.?strokes-1.-i:abs(i-(strokes-1.)*.5)*2.);
  float beat=motion.w*(3.+2.*floor(cadence/3.))+age*PI-rank*1.35;
  float bend=sin(beat-PI*u), swell=.5+.5*cos(beat);
  float reach=1., sweep=0., spanScale=1.;
  if(gesture==0){ // Draw in, thrust
    reach=.61+.68*pow(swell,3.);spanScale=1.4-.8*swell;
  }else if(gesture==1){ // Counter-rotating pairs
    sweep=signum*(beat*.65+u*PI);
  }else if(gesture==2){ // Fold and unfold
    sweep=signum*swell*2.*env;spanScale=.35+1.25*swell;
  }else if(gesture==3){ // Crest travelling outwards
    float crest=pow(max(0.,cos(beat-TAU*u)),3.);
    w*=.52+2.1*crest;spanScale=.7+.87*crest;lift+=.52*crest*env;
  }else if(gesture==4){ // Salvo
    float release=smoothstep(.05,.87,swell);
    reach=.48+.77*release;alpha*=.38+.62*release;sweep=-bend;
  }else{ // Scissor
    sweep=signum*(.3+1.8*bend);reach=.96+.23*signum*bend;
  }
  if(path==0){ // Fletching
    spanScale*=.27+1.25*smoothstep(.49,.86,u);reach*=1.29;
    w*=.7+1.25*smoothstep(.55,.71,u);
  }else if(path==1){ // Petal unfurls
    sweep+=1.5*u*u;lift+=env*(.48+swell);
    w*=2.55*env;spanScale*=1.5*env;
  }else if(path==2){ // Alternating elbows
    float elbow=abs(fract(u*4.)-.5)*2.;
    sweep+=elbow*signum*(.62+.48*swell);lift+=elbow*env;
  }else if(path==3){ // Double helix
    sweep+=signum*(TAU*u-beat);spanScale*=.87;
    lift+=.42*sin(TAU*u-beat)*env;
  }else if(path==4){ // Orrery
    sweep+=TAU*u+beat*.35;reach*=.78;
    lift+=env*(.62+.57*cos(TAU*u));
  }else if(path==5){ // Portcullis
    float top=smoothstep(.12,.25,u)-smoothstep(.75,.88,u);
    lift+=top*1.24;spanScale*=.31+top;w*=1.6;
    sweep+=signum*step(.5,u)*.48;
  }else if(path==6){ // Breaking wave
    sweep+=sin(u*TAU-beat)*.8;lift+=.57*env*(1.+bend);w*=1.5;
  }else if(path==7){ // Accretion
    sweep-=u*u*7.+beat*.54;spanScale*=1.89*(1.-u);reach*=.77;
  }else if(path==8){ // Facet
    float facet=1.-abs(2.*u-1.);
    w*=2.6*facet;spanScale*=1.8*facet;lift+=facet;
    sweep+=signum*facet*.82;
  }else if(path==9){ // Flame crown
    lift+=u*(.84+.73*swell);sweep+=u*.63*bend;
    spanScale*=1.72*(1.-u);w*=2.*(1.-u*u);
  }else if(path==10){ // Beaded harmonics
    float node=.5+.5*cos(3.*TAU*u-beat);
    w*=.4+1.97*node;spanScale*=.43+node;lift+=node*.45;
  }else{ // Sickle
    sweep+=signum*(PI*u+beat*.67);w*=2.5*(1.-u);
    spanScale*=1.61*env;reach*=.84;
  }
  a=phase+i*TAU/strokes;
`;
