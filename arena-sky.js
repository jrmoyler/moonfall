// Everything around and above the floor: the sea or void below the island, the
// storm that closes the ring, airborne life, foot marks and the final grade.
import * as T from "three";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { NOISE } from "./arena-ground.js";

/* ---- the drop beyond the island ---- */
export function makeOcean(grit) {
  const uniforms = {
    t: { value: 0 },
    biome: { value: 0 },
    decay: { value: 0 },
    grit: { value: grit },
  };
  const ocean = new T.Mesh(
    new T.PlaneGeometry(210, 210),
    new T.ShaderMaterial({
      uniforms,
      vertexShader:
        "varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 p;uniform float t,biome,decay;
${NOISE}
vec2 h2(vec2 c){return texture2D(grit,(mod(c,256.)+.5)/256.).xy;}
// Border distance and id of drifting plates.
vec3 plates(vec2 q){
  vec2 n=floor(q),f=q-n;float a=9.,b=9.,id=0.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 g=vec2(i,j),h=h2(n+g),r=g+.15+.7*h-f;float d=length(r);
    if(d<a){b=a;a=d;id=h.x+h.y*.37;}else if(d<b)b=d;
  }
  return vec3(b-a,id,a);
}
void main(){
  float r=length(p),shore=exp(-max(0.,r-32.)*.16);
  vec3 c;
  if(biome<.5){
    // Moonlit cloud sea below the observatory.
    vec2 q=p*.11+vec2(t*.03,-t*.018);
    float a=vn(q)+.5*vn(q*2.1+vec2(t*.05,3.))+.25*vn(q*4.3-vec2(t*.06,0.))+.12*vn(q*9.1);
    vec2 s=q-vec2(.09,.11);
    float b=vn(s)+.5*vn(s*2.1+vec2(t*.05,3.))+.25*vn(s*4.3-vec2(t*.06,0.))+.12*vn(s*9.1);
    float body=smoothstep(.62,1.32,a),lit=clamp((a-b)*2.4+.38,0.,1.);
    c=mix(vec3(.004,.010,.026),mix(vec3(.020,.041,.080),vec3(.150,.205,.290),lit),body);
    c*=mix(1.,.45,shore);
  } else if(biome<1.5){
    // Pack ice: wind-scoured floes, black leads and refrozen slush.
    vec2 w=p+.9*vec2(vn(p*.6),vn(p*.6+9.));
    vec3 f=plates(w*.16+vec2(t*.004,0.));
    float lead=smoothstep(.012,.055,f.x+.03*vn(p*2.3));
    vec3 h=plates(w*.47+4.);
    lead*=mix(.72,1.,smoothstep(.0,.035,h.x));
    float grain=.6*vn(p*vec2(.5,1.7))+.4*vn(p*3.1);
    vec3 snow=mix(vec3(.17,.22,.28),vec3(.34,.38,.41),grain)*(.72+.4*f.y);
    vec3 water=mix(vec3(.006,.026,.043),vec3(.022,.095,.120),vn(p*.8+t*.12));
    c=mix(water,snow,lead);
    c+=vec3(.05,.10,.12)*smoothstep(.02,.0,abs(f.x-.05));
  } else {
    // Lava lake: cooled rafts that split and glow along their borders.
    vec2 w=p+1.1*vec2(vn(p*.42+t*.05),vn(p*.42+vec2(9.,t*.04)));
    vec3 f=plates(w*.21+vec2(t*.012,-t*.007));
    float crust=vn(p*1.9)*.6+vn(p*4.7)*.4;
    vec3 h=plates(w*.62+7.);
    float melt=1.-smoothstep(.012,.13,f.x+.07*(crust-.5));
    // Hairline fractures cross the older rafts; ropes wrinkle their skin.
    float hair=(1.-smoothstep(.0,.05,h.x))*smoothstep(.35,.75,vn(p*.16+5.));
    float rope=.5+.5*sin(26.*vn(w*.42)+5.*crust);
    float heat=clamp(max(melt,.5*hair)+.18*shore*(1.-crust),0.,1.);
    c=mix(vec3(.020,.015,.016)*(.45+.6*crust+.5*rope)*(.8+.5*f.y),vec3(.42,.045,.006),heat);
    c=mix(c,vec3(.86,.27,.032),smoothstep(.66,1.,heat*(.78+.40*vn(p*.7-t*.3))));
  }
  float a=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,a*vec3(1.1,.30,.42)+vec3(.012,.0,.004),decay*.7);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    }),
  );
  ocean.rotation.x = -Math.PI / 2;
  return ocean;
}

/* ---- the storm wall: nested shells eroded by rising noise ---- */
export function makeStorm(grit) {
  const shells = 5,
    seg = 144,
    rows = 5,
    pos = [],
    idx = [];
  // Outermost first, so the nearer sheets blend over the deeper ones.
  for (let s = shells - 1; s >= 0; s--)
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= seg; i++) {
        const a = (i / seg) * Math.PI * 2;
        pos.push(Math.sin(a) + s * 10, j / rows, Math.cos(a));
      }
  const w = seg + 1;
  for (let s = 0; s < shells; s++)
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < seg; i++) {
        const a = (s * (rows + 1) + j) * w + i;
        idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
      }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const storm = new T.Mesh(
    g,
    new T.ShaderMaterial({
      transparent: true,
      premultipliedAlpha: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: {
        time: { value: 0 },
        radius: { value: 32 },
        power: { value: 0 },
        grit: { value: grit },
      },
      vertexShader: `uniform float radius;varying vec3 w;varying vec2 d;varying float h,layer;
void main(){
  layer=floor((position.x+5.)/10.);
  d=vec2(position.x-layer*10.,position.z);h=position.y;
  // Tall behind the fight, knee high where it would cover the player.
  float back=smoothstep(.45,-.55,d.y);
  float rise=mix(.8,6.0,back)*(1.+.10*layer);
  float r=radius+layer*(.42+.16*layer)+h*h*(.5+.8*back);
  w=vec3(d.x*r,h*rise,d.y*r);
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,
      fragmentShader: `uniform float time,power;varying vec3 w;varying vec2 d;varying float h,layer;
${NOISE}
void main(){
  vec2 q=w.xz-normalize(d)*(w.y*.72-time*1.25)+layer*17.3;
  float n=.52*vn(q*.42+time*.08)+.31*vn(q*1.05)+.17*vn(q*2.7);
  float body=smoothstep(h*.62+.10,h*.62+.52,n);
  float a=body*(1.-smoothstep(.55,1.,h))*mix(.30,.46,step(.5,layer))*power;
  float hot=pow(1.-h,4.)*(.35+.9*n)*step(layer,1.5);
  vec3 smoke=mix(vec3(.050,.006,.020),vec3(.27,.022,.060),n*(1.-h));
  // A slow pulse of buried light rolls round the ring.
  float ember=smoothstep(.55,.85,vn(d*3.+vec2(time*.5,layer*5.)))*smoothstep(.45,.8,n)*step(.5,layer);
  vec3 glow=vec3(1.,.09,.15)*hot*.42+vec3(.55,.05,.09)*ember*(1.-h);
  gl_FragColor=vec4(smoke*a+glow*power*(.12+.88*body),a);
  #include <colorspace_fragment>
}`,
    }),
  );
  storm.frustumCulled = false;
  storm.renderOrder = 2;
  const each = seg * rows * 6;
  return {
    mesh: storm,
    update(t, radius, power, compact) {
      storm.visible = power > 0 && radius > 0.05;
      const u = storm.material.uniforms;
      u.time.value = t;
      u.radius.value = radius;
      u.power.value = power;
      // Deck keeps the two inner sheets.
      g.setDrawRange(compact ? each * 3 : 0, compact ? each * 2 : Infinity);
    },
  };
}

/* ---- airborne life: one draw call for every arena ---- */
export function makeMotes(rng) {
  const count = 1500,
    g = new T.BufferGeometry();
  g.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      Array.from({ length: count * 3 }, () => rng()),
      3,
    ),
  );
  g.setAttribute(
    "seed",
    new T.Float32BufferAttribute(
      Array.from({ length: count }, () => rng()),
      1,
    ),
  );
  const uniforms = {
    time: { value: 0 },
    realm: { value: 0 },
    gust: { value: 1 },
    zoom: { value: 50 },
    ring: { value: 40 },
    peril: { value: 0 },
    centre: { value: new T.Vector2() },
    span: { value: new T.Vector2(42, 42) },
  };
  const motes = new T.Points(
    g,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `uniform float time,realm,gust,zoom,ring,peril;uniform vec2 centre,span;
attribute float seed;varying float fade;varying vec3 tint;
void main(){
  float s=seed,t=time,size;vec3 p=position;
  vec2 drift;float y;
  if(realm<.5){
    // One in nine is a moth of light that loops and flutters.
    float moth=step(.89,s);
    float a=t*(.5+s)+position.x*40.;
    drift=vec2(sin(a),cos(a*.83+2.))*mix(.5,1.9,moth);
    y=mix(fract(p.y+t*.02)*5.,1.1+.8*sin(a*1.7),moth);
    float flap=.55+.45*sin(t*17.+s*90.);
    fade=mix(.16+.16*sin(t*1.2+s*60.),.75*flap,moth);
    tint=mix(vec3(.70,.84,1.),vec3(1.,.86,.55),moth);size=mix(.055,.13,moth);
  } else if(realm<1.5){
    // Snow falls in sheets; gusts lean the whole field together.
    float g=gust*(.55+.45*sin(t*.31+p.x*2.))*(.6+.4*sin(t*.83));
    drift=vec2(t*(1.3+1.1*s)+3.2*g+.35*sin(t*1.6+s*70.),t*.55+1.1*g);
    y=(1.-fract(p.y+t*(.13+.10*s)))*7.;
    fade=.44;tint=vec3(.86,.94,1.);size=.05+.075*s*s;
  } else {
    // Cinders ride the heat and cool as they climb.
    float u=fract(p.y+t*(.06+.13*s));
    drift=vec2(sin(t*1.3+s*50.)*.6+u*2.4,cos(t*1.1+s*33.)*.6);
    y=u*u*7.+.05;fade=(1.-u)*(.62+.38*sin(t*11.+s*99.));
    tint=mix(vec3(1.,.13,.02),vec3(1.,.62,.18),(1.-u)*s);size=.045+.07*s;
  }
  // Wrap in world space, so the field stays put while the lens moves.
  vec2 xz=p.xz*span+drift;
  xz=centre+mod(xz-centre+span*.5,span)-span*.5;
  vec3 w=vec3(xz.x,y,xz.y);
  // Past the ring every mote becomes a rising red ember.
  float out_=smoothstep(ring-.2,ring+.8,length(xz))*peril;
  float u=fract(p.y+t*(.25+.3*s));
  w.y=mix(w.y,u*4.5,out_);
  tint=mix(tint,vec3(1.,.07,.13),out_);fade=mix(fade,(1.-u)*.95,out_);size=mix(size,.075,out_);
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
  gl_PointSize=max(1.5,size*zoom);
}`,
      fragmentShader: `varying float fade;varying vec3 tint;void main(){
  float d=length(gl_PointCoord-.5)*2.;
  gl_FragColor=vec4(tint,fade*(1.-smoothstep(.15,1.,d)));
}`,
    }),
  );
  motes.frustumCulled = false;
  motes.renderOrder = 3;
  return {
    mesh: motes,
    update(t, realm, focus, zoom, w, view, ring, peril, compact, still) {
      g.setDrawRange(0, compact ? 420 : count);
      uniforms.time.value = still ? t * 0.25 : t;
      uniforms.realm.value = realm;
      uniforms.gust.value = still ? 0 : 1;
      uniforms.centre.value.set(focus.x, focus.z);
      uniforms.span.value.set(w + 6, view * 1.5 + 6);
      uniforms.zoom.value = zoom;
      uniforms.ring.value = ring;
      uniforms.peril.value = peril;
    },
  };
}

/* ---- contact shade and identity ring under every mage, one draw call ---- */
export function makeFooting() {
  const count = 16,
    plane = new T.PlaneGeometry(5.2, 5.2);
  plane.rotateX(-Math.PI / 2);
  const g = new T.InstancedBufferGeometry();
  g.index = plane.index;
  g.setAttribute("position", plane.attributes.position);
  const spot = new T.InstancedBufferAttribute(new Float32Array(count * 4), 4),
    kind = new T.InstancedBufferAttribute(new Float32Array(count * 2), 2);
  spot.setUsage(T.DynamicDrawUsage);
  kind.setUsage(T.DynamicDrawUsage);
  g.setAttribute("spot", spot);
  g.setAttribute("kind", kind);
  g.instanceCount = 0;
  const uniforms = {
    time: { value: 0 },
    thrown: { value: 0 },
    sunward: { value: new T.Vector2(0, 1) },
    tint: { value: new T.Color("#73ffe8") },
  };
  const mesh = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      premultipliedAlpha: true,
      depthWrite: false,
      vertexShader: `attribute vec4 spot;attribute vec2 kind;varying vec2 q;varying vec4 s;varying vec2 k;
void main(){q=position.xz*spot.w;s=spot;k=kind;
gl_Position=projectionMatrix*viewMatrix*vec4(spot.x+q.x,.057,spot.y+q.y,1.);}`,
      fragmentShader: `uniform float time,thrown;uniform vec2 sunward;uniform vec3 tint;
varying vec2 q;varying vec4 s;varying vec2 k;
float band(float d,float w){float a=fwidth(d)*.75+.004;return 1.-smoothstep(w-a,w+a,abs(d));}
void main(){
  float r=length(q);
  // Contact core, plus a sun-aligned cast shape when shadow maps are off.
  float shade=.62*exp(-r*r*3.4);
  float l=clamp(dot(q,sunward),0.,1.75);
  float body=length(q-sunward*l)/mix(.50,.34,l/1.75);
  shade=max(shade,thrown*.58*(1.-smoothstep(.45,1.25,body))*(1.-l/3.2));
  vec3 c=vec3(.004,.007,.018)*shade;float a=shade;
  vec2 f=vec2(sin(s.z),cos(s.z));
  float along=dot(q,f),side=dot(q,vec2(f.y,-f.x)),ang=atan(side,along);
  if(k.x>1.5){
    // You: a keyline-backed ring, a facing chevron and a slow three-part orbit.
    float pulse=.5+.5*sin(time*3.2);
    float ring=band(r-.98,.050),orbit=band(r-1.22,.022)*smoothstep(.15,.3,abs(sin(ang*1.5+time*.9)));
    float nose=max(abs(side)*.86+(along-1.70)*.5,1.34-along-abs(side)*.45);
    float tip=1.-smoothstep(-.012,.02,nose);
    float dark=max(max(band(r-.98,.115),band(r-1.22,.055)*.6),1.-smoothstep(.03,.075,nose));
    a=max(a,dark*.85);c*=1.-dark*.5;
    float pool=(1.-smoothstep(.2,1.9,r))*.10+.14*exp(-abs(r-.98)*6.);
    float ink=clamp(max(max(ring,tip),orbit*.75),0.,1.);
    c=mix(c,tint*(1.05+.12*pulse),ink)+tint*pool*(1.-ink);
    a=max(a,ink);
  } else if(k.x>.5){
    float ring=band(r-.79,.026)*smoothstep(.12,.2,abs(sin(ang*2.)));
    float dark=band(r-.79,.085);
    a=max(a,dark*.82);
    c=mix(c,vec3(1.,.20,.13),ring);a=max(a,ring);
  }
  if(a+c.r+c.b<.004)discard;
  gl_FragColor=vec4(c,a)*k.y;
  #include <colorspace_fragment>
}`,
    }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  return {
    mesh,
    update(match, t, compact, sun) {
      let n = 0;
      for (const m of match.mages) {
        if (m.absent || !(m.hp > 0) || n >= count) continue;
        const you = m === match.me,
          big = m.warden ? 1.7 : 1;
        spot.setXYZW(n, m.x, m.z, m.yaw, big);
        kind.setXY(n, you ? 2 : 1, 1);
        n++;
      }
      g.instanceCount = n;
      spot.needsUpdate = kind.needsUpdate = true;
      const [x, , z] = sun,
        d = Math.hypot(x, z) || 1;
      uniforms.sunward.value.set(-x / d, -z / d);
      uniforms.thrown.value = compact ? 1 : 0;
      uniforms.time.value = t;
    },
  };
}

/* ---- the one full-screen finish: grade, tone curve, vignette, encode ---- */
export function gradePass() {
  return new ShaderPass(
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tDiffuse: { value: null },
        cold: { value: new T.Vector3(1, 1, 1) },
        warm: { value: new T.Vector3(1, 1, 1) },
        sat: { value: 1 },
        vignette: { value: 0.3 },
        heat: { value: 0 },
        eclipse: { value: 0 },
        time: { value: 0 },
      },
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `uniform sampler2D tDiffuse;uniform vec3 cold,warm;uniform float sat,vignette,heat,eclipse,time;varying vec2 v;
// Khronos PBR Neutral: 1:1 below the shoulder, so school colours stay true.
vec3 neutral(vec3 c){
  const float start=.8-.04,fade=.15;
  float x=min(c.r,min(c.g,c.b)),off=x<.08?x-6.25*x*x:.04;c-=off;
  float peak=max(c.r,max(c.g,c.b));if(peak<start)return c;
  float d=1.-start,top=1.-d*d/(peak+d-start);c*=top/peak;
  return mix(c,vec3(top),1.-1./(fade*(peak-top)+1.));
}
void main(){
  vec2 q=v-.5;float edge=dot(q,q)*2.;
  // Heat shimmer lives at the frame edge and never bends the duel.
  vec2 uv=v+heat*.0011*smoothstep(.22,.75,edge)*vec2(sin(v.y*92.+time*4.1),cos(v.x*61.+time*3.3));
  vec3 c=texture2D(tDiffuse,uv).rgb;
  float l=dot(c,vec3(.2126,.7152,.0722));
  c*=mix(cold,warm,smoothstep(.03,.55,l));
  c=max(mix(vec3(l),c,sat),0.);
  float dim=1.-vignette*smoothstep(.10,.95,edge);
  c*=dim;
  c=mix(c,c*vec3(1.05,.62,.68)+vec3(.045,.0,.010)*edge,eclipse*smoothstep(.12,.9,edge)*.8);
  c=neutral(c);
  c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
  gl_FragColor=vec4(c,1.);
}`,
    }),
  );
}
