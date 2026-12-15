import{E as e,Gt as t,Ht as n,Kt as r,Nr as i,Pr as a,Tr as o,V as s,_ as c,ai as l,at as u,cn as d,en as f,ft as p,ii as m,l as h,lr as g,lt as _,mn as v,nt as y,oi as b,pn as x,q as S,tn as C,u as ee,ut as te,yn as ne,z as re}from"./three.core-DmEIKn_3.js";import{t as ie}from"./lil-gui.esm-BsdZdNnU.js";import{_ as w,a as T,c as ae,d as oe,f as se,g as ce,h as le,i as E,l as ue,m as de,o as D,p as fe,r as pe,s as O,t as k,u as me,v as he,y as ge}from"./Layers-qPZCd3Ed.js";import{t as _e}from"./createRuntime-CRAiC2my.js";var ve=(e,t,n)=>e<t?t:e>n?n:e,A=e=>ve(e,0,1),j=(e,t,n)=>e+(t-e)*n,ye=(e,t,n)=>{let r=A((n-e)/(t-e||1e-6));return r*r*(3-2*r)},M=(e,t)=>e+Math.random()*(t-e);function be(e){let t=Math.sin(e*127.1)*43758.5453123;return t-Math.floor(t)}var N={linear:e=>e,inQuad:e=>e*e,outQuad:e=>e*(2-e),inOutQuad:e=>e<.5?2*e*e:-1+(4-2*e)*e,inCubic:e=>e*e*e,outCubic:e=>1-(1-e)**3,inOutCubic:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,outQuint:e=>1-(1-e)**5,outExpo:e=>e>=1?1:1-2**(-10*e),outBack:e=>1+2.70158*(e-1)**3+1.70158*(e-1)**2,outElastic:e=>{if(e===0||e===1)return e;let t=2*Math.PI/3;return 2**(-10*e)*Math.sin((e*10-.75)*t)+1},pop:e=>Math.sin(Math.min(1,e)*Math.PI)**.6},P=Object.freeze({IDLE:`idle`,TRAVEL:`travel`,IMPACT:`impact`,FADE:`fade`,DONE:`done`}),xe=new l(0,1,0),Se=class{constructor(e,t){this.element=e,this.ctx=t,this.group=new y,this.group.name=`Ability:${e}`,this.group.layers.set(k.VFX),this.group.matrixAutoUpdate=!1,this.phase=P.IDLE,this.origin=new l,this.direction=new l(0,0,1),this.side=new l(1,0,0),this.length=1,this.front=0,this.u=0,this.position=new l,this.age=0,this.impactTime=0,this.fadeTime=0,this.light=null,this.lightColor=new c,this.lightBoost=0,this.createShaders(),this.createParticles()}get config(){return w[this.element]}get isActive(){return this.phase!==P.IDLE&&this.phase!==P.DONE}get isFinished(){return this.phase===P.DONE}get isPersistent(){return!1}get wantsCamera(){return this.isActive}dismiss(){}get instanceCount(){return 0}createShaders(){}createParticles(){}onSpawn(){}onTravel(e){}onImpact(){}onFade(e,t){}onDestroy(){}get impactDuration(){return 1.1}get fadeDuration(){return 1.2}lightShimmer(){return .9+.1*Math.sin(this.age*9.3)*Math.sin(this.age*3.7)}spawn(e,t,n){this.origin.set(e.x,0,e.z),this.direction.copy(t).setY(0).normalize(),this.side.crossVectors(this.direction,xe).normalize(),this.length=Math.max(.1,n),this.front=0,this.u=0,this.age=0,this.impactTime=0,this.fadeTime=0,this.lightBoost=0,this.phase=P.TRAVEL,this.position.copy(this.origin),this.light=this.ctx.lights.acquire(),this.group.visible=!0,this.onSpawn()}pointAt(e,t){return t.copy(this.origin).addScaledVector(this.direction,e*this.length)}advance(e){let t=this.config.speed*w.global.speed,n=N.outQuad(A(this.age/.08));this.front+=t*n*e;let r=this.u;return this.u=A(this.front/this.length),this.pointAt(this.u,this.position),this.u>=1&&r<1}update(e){if(this.isActive)switch(this.age+=e,this.phase){case P.TRAVEL:{let t=this.advance(e);this.onTravel(e),this._updateLight(e,1),t&&(this.phase=P.IMPACT,this.impactTime=0,this.onImpact());break}case P.IMPACT:{this.impactTime+=e;let t=A(this.impactTime/this.impactDuration);this.onFade(e,t),this._updateLight(e,1-N.inQuad(t)*.45),t>=1&&(this.phase=P.FADE,this.fadeTime=0);break}case P.FADE:{this.fadeTime+=e;let t=A(this.fadeTime/this.fadeDuration);this.onFade(e,1+t),this._updateLight(e,(1-t)*.35),t>=1&&(this.phase=P.DONE);break}default:break}}_updateLight(e,t){if(!this.light)return;let n=this.config;this.lightColor.copy(E(n.lightColor));let r=this.lightShimmer();this.ctx.lights.set(this.light,this.position,this.lightColor,n.lightIntensity*t*r+this.lightBoost,n.lightRadius*(1+this.lightBoost*.02),e),this.lightBoost=Math.max(0,this.lightBoost-this.lightBoost*4.5*e-.5*e)}destroy(){this.onDestroy(),this.ctx.lights.release(this.light),this.light=null,this.group.visible=!1,this.phase=P.IDLE}dispose(){this.group.parent?.remove(this.group)}},F=`
#ifndef COMMON_LIB_INCLUDED
#define COMMON_LIB_INCLUDED

#include <packing>

/**
 * Depth-based soft particle fade.
 * sceneDepth is a packed-RGBA depth prepass of the opaque scene.
 * Returns 0 where the fragment intersects geometry, 1 when well in front of it.
 */
float softFade(sampler2D sceneDepth, vec2 screenUV, float fragViewZ, float near, float far, float fadeDist) {
  float packed = unpackRGBAToDepth(texture2D(sceneDepth, screenUV));
  float sceneViewZ = perspectiveDepthToViewZ(packed, near, far);
  return clamp((fragViewZ - sceneViewZ) / max(fadeDist, 1e-4), 0.0, 1.0);
}

/** Standard Schlick-ish rim term. */
float fresnelTerm(vec3 viewDir, vec3 normal, float power, float scale) {
  return clamp(scale * pow(1.0 - abs(dot(normalize(viewDir), normalize(normal))), power), 0.0, 4.0);
}

/** Threshold dissolve with an emissive burn edge. Returns vec2(alphaMask, edge). */
vec2 dissolveMask(float noiseValue, float threshold, float edgeWidth) {
  float mask = step(threshold, noiseValue);
  // Illuminate the surviving side only while the cut advances.
  float width = max(edgeWidth, 0.0001);
  float edge = mask * (1.0 - smoothstep(0.0, width, noiseValue - threshold))
             * smoothstep(0.0, width, threshold) * step(0.0001, edgeWidth);
  return vec2(mask, clamp(edge, 0.0, 1.0));
}

/** 4-stop gradient sampled by t in 0..1 (core → mid → edge → tail). */
vec3 gradient4(vec3 c0, vec3 c1, vec3 c2, vec3 c3, float t) {
  t = clamp(t, 0.0, 1.0);
  vec3 a = mix(c0, c1, smoothstep(0.0, 0.34, t));
  vec3 b = mix(a, c2, smoothstep(0.30, 0.68, t));
  return mix(b, c3, smoothstep(0.64, 1.0, t));
}

/** Screen-space UV of the current fragment (needs the clip position). */
vec2 screenUVFromClip(vec4 clipPos) {
  return (clipPos.xy / clipPos.w) * 0.5 + 0.5;
}

/** Anti-aliased step using screen-space derivatives where available. */
float aastep(float threshold, float value) {
  float afwidth = fwidth(value) * 0.7;
  return smoothstep(threshold - afwidth, threshold + afwidth, value);
}

#endif
`,Ce=`
  attribute float aSeed;
  attribute float aBirth;
  attribute float aGrow;
  attribute float aChar;

  varying vec3  vLocal;
  varying vec3  vWorld;
  varying vec3  vNormalW;
  varying vec3  vView;
  varying vec3  vAxis;
  varying float vSeed;
  varying float vBirth;
  varying float vGrow;
  varying float vChar;

  void main() {
    vLocal = position;
    vSeed = aSeed;
    vBirth = aBirth;
    vGrow = aGrow;
    vChar = aChar;

    vec3 objectNormal = normal;
    vec3 objectAxis = vec3(0.0, 1.0, 0.0);
    vec4 world;

    #ifdef USE_INSTANCING
      // A blade is scaled (radius, height, radius), which is anisotropic — the
      // instance matrix would tip every normal toward the long axis. Dividing by
      // the squared column lengths is the inverse-transpose three itself uses.
      mat3 im = mat3(instanceMatrix);
      vec3 invScale = vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2]));
      objectNormal = im * (objectNormal / invScale);
      objectAxis = im * (objectAxis / invScale);
      world = modelMatrix * instanceMatrix * vec4(position, 1.0);
    #else
      world = modelMatrix * vec4(position, 1.0);
    #endif

    vWorld = world.xyz;
    vNormalW = normalize(mat3(modelMatrix) * objectNormal);
    vAxis = normalize(mat3(modelMatrix) * objectAxis);
    vView = cameraPosition - world.xyz;

    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,we=`
  uniform float uTime;
  uniform sampler2D uEnvMap;
  uniform vec3  uSunDir;

  uniform vec3  uColorChar;
  uniform vec3  uColorEmber;
  uniform vec3  uColorFlame;
  uniform vec3  uColorCore;
  uniform vec3  uColorRock;
  uniform vec3  uColorRim;
  uniform vec3  uColorAsh;

  uniform float uRock;
  uniform float uFlameScale;
  uniform float uFlameStretch;
  uniform float uFlameSpeed;
  uniform float uFlameGain;
  uniform float uCurl;
  uniform float uSharp;
  uniform float uHeatBias;
  uniform float uSoot;
  uniform float uSootHeight;
  uniform float uRim;
  uniform float uRimPower;
  uniform float uTipStart;
  uniform float uTipGlow;
  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform float uEnvIntensity;
  uniform float uSpecular;
  uniform float uBirthGlow;

  uniform float uFrontRough;
  uniform float uFrontWidth;
  uniform float uFrontGlow;
  uniform float uCharRough;
  uniform float uCharEdge;
  uniform float uCharGlow;
  uniform float uAshDrain;

  uniform float uGlow;
  uniform float uOpacity;
  uniform float uGlobalGlow;

  varying vec3  vLocal;
  varying vec3  vWorld;
  varying vec3  vNormalW;
  varying vec3  vView;
  varying vec3  vAxis;
  varying float vSeed;
  varying float vBirth;
  varying float vGrow;
  varying float vChar;

  ${O}
  ${F}

  vec2 equirectUv(vec3 dir) {
    return vec2(atan(dir.z, dir.x) * 0.15915494 + 0.5,
                asin(clamp(dir.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vView);
    // Double-sided, because the burn-down opens a blade up and you end up
    // looking at the inside of one. Flip, or it shades inside out.
    if (dot(N, V) < 0.0) N = -N;

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float h = clamp(vLocal.y, 0.0, 1.0);

    /* ---- the combustion front: nothing above it has caught yet ---- */
    // The roughness is added back on before the noise is taken off again, so a
    // fully lit blade (aGrow = 1) can never cut into itself.
    float ragged = snoise01(vLocal * 5.5 + vSeed * 7.0) * uFrontRough;
    float front  = vGrow * (1.0 + uFrontRough) - ragged;
    if (h > front) discard;
    float igniting = smoothstep(front - uFrontWidth, front, h) *
                     (1.0 - smoothstep(0.985, 1.0, vGrow));

    /* ---- the burn-down: the point goes to ash first ---- */
    // The same construction, run from the other end. The cut line is how far down the
    // blade the fire has eaten; at aChar = 0 it sits above the tip and takes
    // nothing away.
    float ashRim = 0.0;
    if (vChar > 0.001) {
      float bite = snoise01(vLocal * 4.2 - vSeed * 3.3) * uCharRough;
      float line = 1.0 - vChar * (1.0 + uCharRough) + bite;
      if (h > line) discard;
      ashRim = smoothstep(line - uCharEdge, line, h);
    }

    /* ---- the flame running up the blade ---- */
    // Scrolled *down* the noise so the pattern climbs, squashed on the axis so
    // the structures come out as tongues rather than as blobs.
    vec3 fp = vec3(vLocal.xz * uFlameScale,
                   vLocal.y * uFlameScale * uFlameStretch - uTime * uFlameSpeed + vSeed * 9.0);
    float warp = fbm3(fp * 0.55 + vec3(0.0, 0.0, uTime * uFlameSpeed * 0.3)) * uCurl;
    float soft = fbm4(fp + warp) * 0.5 + 0.5;
    // Ridged noise has the hard lip a flame edge has; fbm alone is all shoulder.
    float lips = ridged(fp * 0.85 + warp * 1.3, 4);
    float flame = clamp(mix(soft, lips * 1.15, 0.45), 0.0, 1.0);

    /* ---- where on the blade it is allowed to be hot ---- */
    float shape = mix(0.22, 1.0, pow(h, uHeatBias));                  // toward the point
    shape *= mix(1.0 - uSoot, 1.0, smoothstep(0.0, uSootHeight, h));  // choked at the foot
    shape += pow(1.0 - ndv, uRimPower) * uRim;                        // hot silhouette

    // Per-blade flicker, seeded off the instance so no two blades gutter
    // together — a whole crown breathing in unison reads as one flat card.
    float flicker = 1.0 + uFlicker * snoise(vec3(vSeed * 31.0, uTime * uFlickerSpeed, vSeed * 7.0));

    float heat = flame * shape * uFlameGain * flicker;
    // The contrast curve. This is what makes tongues instead of a wash.
    heat = mix(heat, smoothstep(0.34, 0.62, heat), uSharp);
    heat += igniting * uFrontGlow * 0.3;
    heat = clamp(heat * (1.0 - vChar * uAshDrain), 0.0, 1.6);

    vec3 fire = gradient4(uColorChar, uColorEmber, uColorFlame, uColorCore, heat);

    /* ---- the stone under it, if any is asked for ---- */
    vec3 L = -uSunDir;
    vec3 refl = reflect(-V, N);
    vec3 stone = vec3(0.0);
    if (uRock > 0.001) {
      float diff = 0.18 + 0.82 * clamp(dot(N, L), 0.0, 1.0);
      vec3 env = texture2D(uEnvMap, equirectUv(refl)).rgb * uEnvIntensity;
      float sun = pow(max(dot(refl, L), 0.0), 60.0) * uSpecular;
      stone = (mix(uColorRock, uColorAsh, vChar) * diff +
               env * (0.3 + 0.7 * pow(1.0 - ndv, 2.0)) +
               uColorRim * sun) * uRock;
    }

    float tip = smoothstep(uTipStart, 1.0, h) * (0.35 + 0.65 * flame);

    // Emission is superlinear in heat: the difference between orange and
    // white-hot has to be a difference in *level*, not only in hue, or the bloom
    // pass has nothing to find.
    vec3 color = stone * (1.0 - clamp(heat, 0.0, 1.0));
    color += fire * (0.22 + 1.4 * heat);
    color += uColorCore * tip * uTipGlow;
    color += uColorCore * igniting * uFrontGlow;
    color += uColorEmber * ashRim * uCharGlow;
    color += uColorCore * vBirth * uBirthGlow;
    color *= uGlow;

    // Soft ceiling. Every term above stacks at the hot end; a Reinhard rolloff
    // leaves anything under ~1 alone and asymptotes at 1/0.14 ≈ 7, so the
    // sliders keep biting at the top of their range without flattening the blade
    // into a white cutout.
    color /= 1.0 + color * 0.14;

    // Opaque: this is a solid thing standing in the world, and the crown has to
    // occlude itself or the far wall of blades shows through the near one.
    float alpha = clamp(uOpacity, 0.0, 1.0);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`;function Te(){let e=new o({transparent:!0,depthWrite:!0,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:{uTime:T.uTime,uEnvMap:T.uEnvMap,uGlobalGlow:T.uGlobalGlow,uSunDir:{value:new l(0,-1,0)},uColorChar:{value:new c},uColorEmber:{value:new c},uColorFlame:{value:new c},uColorCore:{value:new c},uColorRock:{value:new c},uColorRim:{value:new c},uColorAsh:{value:new c},uRock:{value:0},uFlameScale:{value:3.4},uFlameStretch:{value:.34},uFlameSpeed:{value:1.35},uFlameGain:{value:1.35},uCurl:{value:.55},uSharp:{value:.62},uHeatBias:{value:1.25},uSoot:{value:.55},uSootHeight:{value:.3},uRim:{value:.5},uRimPower:{value:2.2},uTipStart:{value:.66},uTipGlow:{value:1.6},uFlicker:{value:.22},uFlickerSpeed:{value:7.5},uEnvIntensity:{value:.35},uSpecular:{value:1.2},uBirthGlow:{value:2.6},uFrontRough:{value:.4},uFrontWidth:{value:.14},uFrontGlow:{value:3.2},uCharRough:{value:.5},uCharEdge:{value:.09},uCharGlow:{value:3.4},uAshDrain:{value:.85},uGlow:{value:1},uOpacity:{value:1}},vertexShader:Ce,fragmentShader:we}),t=e.uniforms;return e.userData.sync=()=>{let e=w.pyre,n=w.global,r=w.environment;t.uColorChar.value.copy(E(e.colorChar)),t.uColorEmber.value.copy(E(e.colorEmber)),t.uColorFlame.value.copy(E(e.colorFlame)),t.uColorCore.value.copy(E(e.colorCore)),t.uColorRock.value.copy(E(e.colorRock)),t.uColorRim.value.copy(E(e.colorRim)),t.uColorAsh.value.copy(E(e.colorAsh)),t.uRock.value=e.rock,t.uFlameScale.value=e.flameScale*n.noiseFrequency,t.uFlameStretch.value=e.flameStretch,t.uFlameSpeed.value=e.flameSpeed*n.noiseSpeed,t.uFlameGain.value=e.flameGain*n.shaderIntensity,t.uCurl.value=e.curl*n.noiseStrength,t.uSharp.value=e.sharp,t.uHeatBias.value=e.heatBias,t.uSoot.value=e.soot,t.uSootHeight.value=Math.max(.01,e.sootHeight),t.uRim.value=e.rim*n.fresnel,t.uRimPower.value=e.rimPower,t.uTipStart.value=e.tipStart,t.uTipGlow.value=e.tipGlow,t.uFlicker.value=e.flicker,t.uFlickerSpeed.value=e.flickerSpeed*n.noiseSpeed,t.uEnvIntensity.value=e.envIntensity,t.uSpecular.value=e.specular,t.uBirthGlow.value=e.birthGlow*.75,t.uFrontRough.value=e.frontRough*n.noiseStrength,t.uFrontWidth.value=e.frontWidth,t.uFrontGlow.value=e.frontGlow*.81,t.uCharRough.value=e.charRough*n.noiseStrength,t.uCharEdge.value=e.charEdge,t.uCharGlow.value=e.charGlow,t.uAshDrain.value=e.ashDrain,t.uGlow.value=e.glow*n.glow,t.uOpacity.value=e.opacity*n.opacity;let i=Math.cos(r.sunElevation);t.uSunDir.value.set(-Math.cos(r.sunAzimuth)*i,-Math.sin(r.sunElevation),-Math.sin(r.sunAzimuth)*i).normalize()},e.userData.sync(),e}var Ee=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,De=`
  uniform float uTime;
  uniform float uQuadSize;    // metres the quad covers, edge to edge
  uniform float uRadius;      // footprint radius, metres
  uniform float uBoundary;    // thickness of the band that is the edge
  uniform float uBoundaryGlow;
  uniform float uFill;
  uniform float uFalloff;
  uniform float uPlates;
  uniform float uCrackScale;
  uniform float uCrackWidth;
  uniform float uCracks;
  uniform float uVeins;
  uniform float uVeinScale;
  uniform float uWarp;
  uniform float uCrawl;
  uniform float uEmbers;
  uniform float uEmberScale;
  uniform float uRings;
  uniform float uRingSpeed;
  uniform float uSweep;
  uniform float uSweepSpeed;
  uniform float uCore;
  uniform float uCoreSize;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uBurn;        // 0..1 — how far the fire has spread
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorField;
  uniform vec3  uColorEdge;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}

  #define TAU 6.28318530718

  void main() {
    /* ---- uv → metres, measured from the centre of the footprint ---- */
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float d = length(p);

    float outer = uRadius + uBoundary * 0.4;
    float inner = max(0.01, uRadius - uBoundary * 0.6);

    float aa = fwidth(d) + 0.02;
    if (d > outer + aa * 4.0) discard;

    /* ---- how far the fire has actually got ---- */
    // The front is dragged out of round by an angular lookup — the one place an
    // angular function is the right tool, because this *is* a boundary.
    vec2  bearing = d > 1e-4 ? p / d : vec2(1.0, 0.0);
    float tongues = 0.76 + 0.32 * snoise(vec3(bearing * 3.4, uSeed * 6.0));
    float reach   = uBurn * outer * tongues;
    float burnt   = smoothstep(reach, reach - uBoundary * 1.6, d);
    if (burnt < 0.004) discard;

    float band = smoothstep(outer + aa, outer - aa, d) * smoothstep(inner - aa, inner + aa, d);
    float interior = smoothstep(inner + aa, inner - aa, d);
    float radial = clamp(d / inner, 0.0, 1.0);

    /* ---- the crust, and the molten seams between its plates ---- */
    vec2  cell  = voronoi2(p * uCrackScale + uSeed * 20.0);
    float seams = smoothstep(uCrackWidth, 0.0, cell.x) * uCracks;
    float plate = mix(0.3, 1.0, cell.y) * uPlates;

    /* ---- runnels of fire crawling over it ---- */
    float warp = fbm3(vec3(p * 0.5, uTime * 0.15 + uSeed)) * uWarp;
    float fil  = ridged(vec3(p * uVeinScale + warp, uSeed * 11.0 - uTime * uCrawl), 4);
    float veins = smoothstep(0.62, 0.95, fil) * uVeins * (0.3 + 0.7 * radial);

    /* ---- single embers glittering in the crust ---- */
    float embers = pow(max(0.0, snoise(vec3(p * uEmberScale, uSeed * 9.0 + uTime * 0.9))), 7.0) *
                   uEmbers * interior;

    /* ---- heat rings travelling outward, away from the middle ---- */
    float ring = 0.5 + 0.5 * cos((radial * uRings - uTime * uRingSpeed) * TAU);
    ring = pow(ring, 8.0) * interior;

    /* ---- a slow sweep, so a standing crater is never quite still ---- */
    float ang = atan(p.y, p.x) / TAU + 0.5;
    float sweepPhase = fract(ang - uTime * uSweepSpeed);
    float sweep = pow(1.0 - sweepPhase, 6.0) * smoothstep(0.0, 0.05, sweepPhase) * uSweep * interior;

    /* ---- the pool of melt in the middle ---- */
    float core = smoothstep(uCoreSize * uRadius, 0.0, d) * uCore;

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float wash  = interior * pow(radial, uFalloff) * uFill * plate;
    float body  = (wash + veins * 0.7) * breathe;
    float lines = (band * uBoundaryGlow + seams * interior + ring * 0.5 + sweep + core + embers) * breathe;

    float alpha = clamp(body + lines, 0.0, 1.0) * burnt * uFade * uOpacity;
    if (alpha < 0.004) discard;

    vec3 color = uColorField * body + uColorEdge * lines;
    // The advancing lip is where the ground is actually catching, so it stays
    // hotter than anything behind it while it travels.
    color += uColorEdge * smoothstep(uBoundary * 1.2, 0.0, abs(d - reach)) * 1.2 *
             step(0.02, uBurn) * step(uBurn, 0.985);

    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`;function Oe(){let e=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uQuadSize:{value:12},uRadius:{value:4.2},uBoundary:{value:.42},uBoundaryGlow:{value:3},uFill:{value:.22},uFalloff:{value:1.6},uPlates:{value:.8},uCrackScale:{value:2},uCrackWidth:{value:.22},uCracks:{value:1.2},uVeins:{value:1},uVeinScale:{value:1.5},uWarp:{value:.6},uCrawl:{value:.16},uEmbers:{value:.9},uEmberScale:{value:5},uRings:{value:2.2},uRingSpeed:{value:.55},uSweep:{value:.35},uSweepSpeed:{value:-.1},uCore:{value:1.4},uCoreSize:{value:.3},uPulse:{value:.3},uPulseSpeed:{value:2.4},uBurn:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uColorField:{value:new c(1,.35,.07)},uColorEdge:{value:new c(1,.82,.48)}}),vertexShader:Ee,fragmentShader:De});return e.userData.sync=t=>{let n=w.pyre,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uBurn.value=t.burn,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uBoundary.value=n.fieldBoundary,i.uBoundaryGlow.value=n.fieldBoundaryGlow,i.uFill.value=n.fieldFill,i.uFalloff.value=n.fieldFalloff,i.uPlates.value=n.fieldPlates,i.uCrackScale.value=n.fieldCrackScale*r.noiseFrequency,i.uCrackWidth.value=n.fieldCrackWidth,i.uCracks.value=n.fieldCracks*r.shaderIntensity,i.uVeins.value=n.fieldVeins*r.shaderIntensity,i.uVeinScale.value=n.fieldVeinScale*r.noiseFrequency,i.uWarp.value=n.fieldWarp*r.noiseStrength,i.uCrawl.value=n.fieldCrawl*r.noiseSpeed,i.uEmbers.value=n.fieldEmbers*r.shaderIntensity,i.uEmberScale.value=n.fieldEmberScale*r.noiseFrequency,i.uRings.value=n.fieldRings,i.uRingSpeed.value=n.fieldRingSpeed,i.uSweep.value=n.fieldSweep,i.uSweepSpeed.value=n.fieldSweepSpeed,i.uCore.value=n.fieldCore,i.uCoreSize.value=n.fieldCoreSize,i.uPulse.value=n.fieldPulse,i.uPulseSpeed.value=n.fieldPulseSpeed,i.uOpacity.value=n.fieldOpacity*r.opacity,i.uColorField.value.copy(E(n.colorField)),i.uColorEdge.value.copy(E(n.colorFieldEdge))},e}var ke=`
  uniform float uTime;
  uniform float uFlare;
  uniform float uBillow;
  uniform float uScale;
  uniform float uFlow;
  uniform float uSeed;

  varying vec2  vUv;
  varying vec3  vWorld;
  varying float vViewZ;

  ${O}

  void main() {
    vUv = uv;

    vec3 pos = position;
    vec2 outward = normalize(pos.xz + vec2(1e-5));

    // Flame leans outward as it climbs — much less than cold air spills, which
    // is why this ships far below the Glacial Crown veil flare.
    pos.xz *= 1.0 + uFlare * pow(clamp(uv.y, 0.0, 1.0), 1.6);

    // Metre-scale lobes, so the wall bulges and pinches around the ring.
    float lobe = snoise(vec3(outward * uScale * 1.4, uTime * uFlow * 0.5 + uSeed));
    pos.xz += outward * lobe * uBillow * (0.25 + 0.75 * uv.y);

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorld = world.xyz;

    vec4 mv = viewMatrix * world;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Ae=`
  uniform float uTime;
  uniform float uScale;
  uniform float uStretch;
  uniform float uFlow;
  uniform float uErode;
  uniform float uFalloff;
  uniform float uSoftFade;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorVeil;
  uniform vec3  uColorCrest;
  uniform vec3  uColorSmoke;
  uniform float uGlobalGlow;

  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec2  vUv;
  varying vec3  vWorld;
  varying float vViewZ;

  ${O}
  ${F}

  void main() {
    float up = clamp(vUv.y, 0.0, 1.0);

    // Sampled in world space so the wall does not swim when the ring is
    // re-scaled, squashed on Y so the structures are licks rather than clouds,
    // and scrolled the opposite way to the Glacial Crown's curtain: that one
    // pours down, this one climbs.
    vec3 sp = vec3(vWorld.xz * uScale, vWorld.y * uScale * uStretch - uTime * uFlow + uSeed * 7.0);
    float fil = ridged(sp, 4);

    // Erode harder with height: the top of the wall is mostly gaps.
    float threshold = mix(0.48, 0.95, up * uErode);
    float flame = smoothstep(threshold, threshold + 0.2, fil);

    // Weighted to the floor, and pinched off right at it so the wall does not
    // end in a hard line where it meets the ground.
    float profile = pow(1.0 - up, uFalloff) * smoothstep(0.0, 0.06, up);

    float alpha = flame * profile * uFade * uOpacity;
    if (alpha < 0.004) discard;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    // Temperature falls with height, and rises where the sheet is thick.
    float heat = clamp((1.0 - up) * mix(0.55, 1.35, flame), 0.0, 1.0);
    vec3 color = gradient4(uColorSmoke, uColorVeil, uColorCrest, uColorCrest, heat);

    gl_FragColor = vec4(color * uGlobalGlow, clamp(alpha, 0.0, 1.0));
  }
`;function je(){let e=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uFlare:{value:.18},uBillow:{value:.3},uScale:{value:1.6},uStretch:{value:.35},uFlow:{value:1.6},uErode:{value:.75},uFalloff:{value:1.5},uSoftFade:{value:.7},uSeed:{value:0},uFade:{value:1},uOpacity:{value:.85},uColorVeil:{value:new c(1,.29,.03)},uColorCrest:{value:new c(1,.85,.54)},uColorSmoke:{value:new c(.16,.07,.04)}}),vertexShader:ke,fragmentShader:Ae});return e.userData.sync=t=>{let n=w.pyre,r=w.global,i=e.uniforms;i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uFlare.value=n.veilFlare,i.uBillow.value=n.veilBillow*r.noiseStrength,i.uScale.value=n.veilScale*r.noiseFrequency,i.uStretch.value=n.veilStretch,i.uFlow.value=n.veilFlow*r.noiseSpeed,i.uErode.value=n.veilErode,i.uFalloff.value=n.veilFalloff,i.uSoftFade.value=n.veilSoftFade,i.uOpacity.value=n.veil*r.opacity,i.uColorVeil.value.copy(E(n.colorVeil)),i.uColorCrest.value.copy(E(n.colorVeilCrest)),i.uColorSmoke.value.copy(E(n.colorVeilSmoke))},e}var Me=`
  varying vec2 vUv;
  varying vec3 vWorld;

  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Ne=`
  uniform float uTime;
  uniform float uStrength;
  uniform float uFrequency;
  uniform float uSpeed;
  uniform float uFalloff;
  uniform float uSeed;
  uniform float uShaderIntensity;

  varying vec2 vUv;
  varying vec3 vWorld;

  ${O}

  void main() {
    // Scrolled downward through the noise so the cells appear to rise: hot air
    // over a fire goes exactly one way, and a haze that drifts sideways or sits
    // still is the fastest way to lose the read.
    vec3 np = vec3(vWorld.xz * uFrequency, vWorld.y * uFrequency * 0.55 - uTime * uSpeed + uSeed);
    float nx = snoise(np);
    float ny = snoise(np + vec3(19.3, 7.7, 31.1));

    // Strongest just off the floor and gone by the top, so the warp sits where
    // the fire actually is instead of hanging over the crown as a dome.
    float mask = pow(1.0 - clamp(vUv.y, 0.0, 1.0), uFalloff) * smoothstep(0.0, 0.06, vUv.y);

    float strength = uStrength * uShaderIntensity * mask;
    if (strength < 0.002) discard;

    gl_FragColor = vec4(vec2(nx, ny) * 0.5 + 0.5, strength, mask);
  }
`;function Pe(){let e=new o({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:D({uStrength:{value:1},uFrequency:{value:2.4},uSpeed:{value:1.6},uFalloff:{value:1.2},uSeed:{value:0}}),vertexShader:Me,fragmentShader:Ne});return e.userData.sync=t=>{let n=w.pyre,r=w.global,i=e.uniforms;i.uSeed.value=t.seed,i.uStrength.value=n.haze*t.fade*r.distortion,i.uFrequency.value=n.hazeFrequency*r.noiseFrequency,i.uSpeed.value=n.hazeSpeed*r.noiseSpeed,i.uFalloff.value=n.hazeFalloff},e}var Fe=Math.PI*2,Ie=[0,.12,.22,.35,.5,.62,.75,.92];function Le(e,t){return e<=0||e>=1?0:ye(e<t?0:1,t,e)}function Re(e,t,n=1,r=.35){return(t+(1-t)*(1-e)**1.15)*(1+(n-1)*Le(e,ve(r,.02,.98)))}function ze({seed:e=1,sides:t=6,taper:n=.13,roughness:r=.28,bend:i=.22,belly:a=1,bellyAt:o=.35}={}){let s=Math.max(3,Math.round(t)),c=Math.min(.9,Math.max(.01,n)),l=be(e*1.77)*Fe,u=Math.cos(l),d=Math.sin(l),f=e=>i*.5*e**1.6,p=[];for(let t=0;t<s;t++){let n=(be(e*3.13+t*7.7)-.5)*(Fe/s)*.55*r*3;p.push(t/s*Fe+n)}let m=Ie.map((t,n)=>{let i=Re(t,c,a,o)*.5,s=f(t),l=t+(be(e*5.9+n*2.3)-.5)*.06*r*(t>0);return p.map((a,o)=>{let c=1+(be(e*11.1+n*13.7+o*3.9)-.5)*r*1.3*(.35+.65*t),f=Math.max(.002,i*c);return[Math.cos(a)*f+u*s,l,Math.sin(a)*f+d*s]})}),h=f(1),g=[u*h+(be(e*17.3)-.5)*.09*r,1,d*h+(be(e*19.7)-.5)*.09*r],_=[0,0,0],v=[],y=e=>v.push(e[0],e[1],e[2]);for(let e=0;e<m.length-1;e++){let t=m[e],n=m[e+1];for(let e=0;e<s;e++){let r=(e+1)%s;y(t[e]),y(t[r]),y(n[e]),y(t[r]),y(n[r]),y(n[e])}}let b=m[m.length-1],x=m[0];for(let e=0;e<s;e++){let t=(e+1)%s;y(b[e]),y(b[t]),y(g),y(_),y(x[t]),y(x[e])}let C=new ee;return C.setAttribute(`position`,new S(v,3)),C.computeVertexNormals(),C}function Be({seed:e=1,rings:t=44,sides:n=12,taper:r=.05,swell:i=1.3,swellAt:a=.16,roughness:o=.12,flatten:s=.84}={}){let c=Math.max(6,Math.round(t)),l=Math.max(4,Math.round(n)),u=ve(r,.005,.6),d=ve(s,.35,1.6),f=t=>{let n=u+(1-u)*(1-t)**.85,r=1+(i-1)*Le(t,ve(a,.02,.98)),s=1+Math.sin(t*9.4+e*3.1)*.05*o*3;return Math.max(.004,n*r*s)},p=[],m=[],h=[],g=[],_=l+1;for(let e=0;e<=c;e++){let t=e/c,n=f(t),r=1/(c*2),i=(f(Math.min(1,t+r))-f(Math.max(0,t-r)))/(2*r);for(let e=0;e<=l;e++){let r=e/l,a=r*Fe,o=Math.cos(a),s=Math.sin(a);p.push(o*n,t,s*n*d),h.push(r,t);let c=o,u=s/d,f=-i*.5,g=Math.hypot(c,f,u)||1;m.push(c/g,f/g,u/g)}}for(let e=0;e<c;e++)for(let t=0;t<l;t++){let n=e*_+t,r=n+1,i=n+_,a=i+1;g.push(n,i,r,r,i,a)}let v=new ee;return v.setIndex(g),v.setAttribute(`position`,new S(p,3)),v.setAttribute(`normal`,new S(m,3)),v.setAttribute(`uv`,new S(h,2)),v.computeBoundingSphere(),v}function Ve(e=72,t=24){let n=Math.max(2,Math.round(e)),r=Math.max(1,Math.round(t)),a=new Float32Array(n*2*3);for(let e=0;e<n;e++){let t=e/(n-1),r=e*6;a[r+0]=t,a[r+1]=-1,a[r+3]=t,a[r+4]=1}let o=new Uint16Array((n-1)*6);for(let e=0;e<n-1;e++){let t=e*2,n=e*6;o[n+0]=t,o[n+1]=t+1,o[n+2]=t+2,o[n+3]=t+1,o[n+4]=t+3,o[n+5]=t+2}let s=new Float32Array(r);for(let e=0;e<r;e++)s[e]=e;let c=new te;return c.setAttribute(`position`,new h(a,3)),c.setAttribute(`aStrand`,new _(s,1)),c.setIndex(new h(o,1)),c.instanceCount=r,c.boundingSphere=new i(new l,1e4),c}function He(e=2,t=8){let n=Math.max(1,Math.round(t)),r=new u(1,Math.max(0,Math.round(e))),a=new te;a.setAttribute(`position`,r.getAttribute(`position`).clone()),r.index&&a.setIndex(r.index.clone());let o=new Float32Array(n);for(let e=0;e<n;e++)o[e]=e;return a.setAttribute(`aOrb`,new _(o,1)),a.instanceCount=n,a.boundingSphere=new i(new l,1e4),r.dispose(),a}function Ue(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=e-i,c=t-a,l=n-o,u=e=>e*e*(3-2*e),d=u(s),f=u(c),p=u(l),m=(e,t,n)=>be((i+e)*157.1+(a+t)*311.7+(o+n)*74.7+r*13.3)*2-1,h=(e,t,n)=>e+(t-e)*n,g=h(m(0,0,0),m(1,0,0),d),_=h(m(0,1,0),m(1,1,0),d),v=h(m(0,0,1),m(1,0,1),d),y=h(m(0,1,1),m(1,1,1),d);return h(h(g,_,f),h(v,y,f),p)}function We(e,t,n,r,i=3){let a=0,o=.5,s=1;for(let c=0;c<i;c++)a+=o*Ue(e*s,t*s,n*s,r+c*7),s*=2.07,o*=.5;return a}function Ge(e=1,t=1){let n=new u(.5,t),r=n.attributes.position,i=new l;for(let t=0;t<r.count;t++){i.fromBufferAttribute(r,t);let n=We(i.x*3.4,i.y*3.4,i.z*3.4,e,3),a=1-Math.abs(i.y)*.18;i.multiplyScalar((1+n*.42)*a),r.setXYZ(t,i.x,i.y,i.z)}return n.deleteAttribute(`normal`),n.deleteAttribute(`uv`),n.computeVertexNormals(),n}function Ke(e=7,t=7){let n=[];for(let r=0;r<t;r++){let i=r/t*Math.PI*2+(be(e*3.1+r*1.7)-.5)*.75,a=.5*(.72+be(e*7.7+r*2.3)*.5);n.push([Math.cos(i)*a,.06+be(e+r*5.5)*.16,Math.sin(i)*a])}let r=[],i=e=>r.push(e[0],e[1],e[2]),a=[0,.25,0];for(let e=0;e<t;e++){let r=n[e],o=n[(e+1)%t],s=[r[0],-1,r[2]],c=[o[0],-1,o[2]];i(a),i(o),i(r),i(r),i(o),i(s),i(o),i(c),i(s),i([0,-1,0]),i(s),i(c)}let o=new ee;return o.setAttribute(`position`,new S(r,3)),o.computeVertexNormals(),o}function qe(e=11){let t=(t,n)=>Array.from({length:4},(r,i)=>{let a=i/4*Math.PI*2+Math.PI/4,o=Math.cos(a)*Math.SQRT2,s=Math.sin(a)*Math.SQRT2,c=1+We(o*2,t*3,s*2,e,2)*.07;return[o*n*c,t,s*n*c]}),n=[],r=e=>n.push(e[0],e[1],e[2]),i=(e,t)=>{for(let n=0;n<4;n++){let i=(n+1)%4;r(t[n]),r(t[i]),r(e[n]),r(t[i]),r(e[i]),r(e[n])}},a=t(0,.6),o=t(.045,.575),s=t(.05,.5),c=t(.87,.32),l=[0,1,0];i(a,o),i(o,s),i(s,c);for(let e=0;e<4;e++){let t=(e+1)%4;r(c[e]),r(l),r(c[t]),r([0,0,0]),r(a[e]),r(a[t])}let u=new ee;return u.setAttribute(`position`,new S(n,3)),u.computeVertexNormals(),u}function Je(e=3,t=.14,n=.075){let r=new Map,i=(e,t,n)=>e>0|(t>0?2:0)|(n>0?4:0);for(let a of[-1,1])for(let o of[-1,1])for(let s of[-1,1]){let c=i(a,o,s),l=t=>(be(e*17.3+c*5.1+t*2.7)-.5)*2*n,u=[a*(.5+l(1)),o*(.5+l(2)),s*(.5+l(3))],d=t*(.55+be(e*3.7+c*9.4)*.9);r.set(c,{sign:[a,o,s],v:[[u[0],u[1]-o*d,u[2]-s*d],[u[0]-a*d,u[1],u[2]-s*d],[u[0]-a*d,u[1]-o*d,u[2]]]})}let a=[],o=[0,0,0],s=(e,t,n)=>{let r=t[0]-e[0],i=t[1]-e[1],s=t[2]-e[2],c=n[0]-e[0],l=n[1]-e[1],u=n[2]-e[2],d=i*u-s*l,f=s*c-r*u,p=r*l-i*c,m=(e[0]+t[0]+n[0])/3-o[0],h=(e[1]+t[1]+n[1])/3-o[1],g=(e[2]+t[2]+n[2])/3-o[2],[_,v,y]=d*m+f*h+p*g>0?[e,t,n]:[e,n,t];a.push(_[0],_[1],_[2],v[0],v[1],v[2],y[0],y[1],y[2])},c=(e,t,n,r)=>{s(e,t,n),s(e,n,r)};for(let e=0;e<3;e++)for(let t of[-1,1]){let n=[];for(let a of[-1,1])for(let o of[-1,1]){let s=[0,0,0];s[e]=t,s[(e+1)%3]=a,s[(e+2)%3]=o,n.push(r.get(i(s[0],s[1],s[2])).v[e])}c(n[0],n[1],n[3],n[2])}for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3;for(let a of[-1,1])for(let o of[-1,1]){let s=[0,0,0],l=[0,0,0];s[e]=-1,l[e]=1,s[t]=l[t]=a,s[n]=l[n]=o;let u=r.get(i(s[0],s[1],s[2])),d=r.get(i(l[0],l[1],l[2]));c(u.v[t],u.v[n],d.v[n],d.v[t])}}for(let e of r.values())s(e.v[0],e.v[1],e.v[2]);let l=new ee;return l.setAttribute(`position`,new S(a,3)),l.computeVertexNormals(),l}var I=Object.freeze({SOFT:0,SMOKE:1,STREAK:2,LEAF:3,CHIP:4,RING:5}),Ye={start:3,origin:3,velocity:3,color:3,spawn:1,life:1,size:1,seed:1,spin:1};new c;var Xe=new l,Ze=class{constructor({name:e,capacity:t=2e3,shape:n=I.SOFT,additive:a=!0,curl:s=!1,stretch:u=!1,swirl:d=!1,lit:f=!1,softFade:p=.6}){this.name=e,this.capacity=t,this.cursor=0;let m=new te;m.setAttribute(`position`,new h(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),m.setAttribute(`uv`,new h(new Float32Array([0,0,1,0,1,1,0,1]),2)),m.setIndex(new h(new Uint16Array([0,1,2,0,2,3]),1)),this.data={},this.attributes={};for(let[e,n]of Object.entries(Ye)){let r=new Float32Array(t*n),i=new _(r,n).setUsage(re);this.data[e]=r,this.attributes[e]=i,m.setAttribute(`a${e[0].toUpperCase()}${e.slice(1)}`,i)}this.data.life.fill(0),m.instanceCount=t,m.boundingSphere=new i(new l,1e4),this.geometry=m;let g={SHAPE:n};s&&(g.USE_CURL=``),u&&(g.USE_STRETCH=``),d&&(g.USE_SWIRL=``),f&&(g.USE_LIT=``),this.material=new o({defines:g,transparent:!0,depthWrite:!1,depthTest:!0,blending:a?2:1,side:2,toneMapped:!1,uniforms:D({uGravity:{value:new l(0,-4.5,0)},uDrag:{value:.9},uTurbulence:{value:.6},uTurbFrequency:{value:.45},uTurbSpeed:{value:.35},uSwirl:{value:0},uSwirlExpand:{value:.4},uSpeedScale:{value:1},uSizeScale:{value:1},uLifeScale:{value:1},uEndSize:{value:.4},uSizeIn:{value:.08},uFadeIn:{value:.08},uFadeOut:{value:.55},uOpacity:{value:1},uGlow:{value:1},uStretch:{value:.15},uSoftFade:{value:p},uColor0:{value:new c(1,1,1)},uColor1:{value:new c(1,.7,.3)},uColor2:{value:new c(.6,.15,.05)},uColor3:{value:new c(.08,.06,.06)},uLightDir:{value:new l(.4,.8,.35).normalize()},uSoftness:{value:1}}),vertexShader:Qe,fragmentShader:$e}),this.mesh=new r(m,this.material),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.layers.set(k.VFX),this.mesh.renderOrder=a?12:10,this.mesh.name=`Particles:${e}`,this._ranges=[],this._dirty=!1}get object3D(){return this.mesh}get uniforms(){return this.material.uniforms}emit(e,t){if(e<=0)return;e=Math.min(e,this.capacity);let{position:n,radius:r=0,direction:i=null,speed:a=1,speedVariance:o=.35,spread:s=.5,inherit:c=null,anchor:l=null,size:u=.2,sizeVariance:d=.4,life:f=1,lifeVariance:p=.3,spin:m=0,tint:h=null,time:g=0}=t,_=this.data;for(let t=0;t<e;t++){let e=this.cursor;this.cursor=(this.cursor+1)%this.capacity,this._markDirty(e);let t=e*3,v=0,y=0,b=0;if(r>0){let e=r*Math.cbrt(Math.random()),t=Math.random()*Math.PI*2,n=Math.acos(2*Math.random()-1),i=Math.sin(n);v=e*i*Math.cos(t),y=e*Math.cos(n),b=e*i*Math.sin(t)}_.start[t+0]=n.x+v,_.start[t+1]=n.y+y,_.start[t+2]=n.z+b;let x=l??n;_.origin[t+0]=x.x,_.origin[t+1]=x.y,_.origin[t+2]=x.z,i?Xe.copy(i):Xe.set(0,1,0),s>0&&(Xe.x+=(Math.random()-.5)*2*s,Xe.y+=(Math.random()-.5)*2*s,Xe.z+=(Math.random()-.5)*2*s),Xe.normalize().multiplyScalar(a*(1+(Math.random()-.5)*2*o)),c&&Xe.add(c),_.velocity[t+0]=Xe.x,_.velocity[t+1]=Xe.y,_.velocity[t+2]=Xe.z,_.spawn[e]=g,_.life[e]=Math.max(.05,f*(1+(Math.random()-.5)*2*p)),_.size[e]=Math.max(.001,u*(1+(Math.random()-.5)*2*d)),_.seed[e]=Math.random(),_.spin[e]=(Math.random()-.5)*2*m,h?(_.color[t+0]=h.r,_.color[t+1]=h.g,_.color[t+2]=h.b):(_.color[t+0]=1,_.color[t+1]=1,_.color[t+2]=1)}}countLive(e){let{spawn:t,life:n}=this.data,r=this.uniforms.uLifeScale.value,i=0;for(let a=0;a<this.capacity;a++){let o=e-t[a];o>=0&&o<=n[a]*r&&i++}return i}_markDirty(e){this._dirty=!0;let t=this._ranges,n=t[t.length-1];n&&e===n[0]+n[1]?n[1]++:t.push([e,1])}flush(){if(this._dirty){for(let[e,t]of Object.entries(Ye)){let n=this.attributes[e];n.needsUpdate=!0,n.clearUpdateRanges?.();for(let[e,r]of this._ranges)n.addUpdateRange?.(e*t,r*t)}this._ranges.length=0,this._dirty=!1}}setGradient(e,t,n,r){let i=this.uniforms;i.uColor0.value.copy(e),i.uColor1.value.copy(t),i.uColor2.value.copy(n),i.uColor3.value.copy(r??n)}reset(){this.data.life.fill(0),this.data.spawn.fill(-1e4);for(let e of Object.keys(Ye))this.attributes[e].needsUpdate=!0;this._ranges.length=0,this._dirty=!1,this.cursor=0}dispose(){this.geometry.dispose(),this.material.dispose()}},Qe=`
  uniform float uTime;
  uniform vec3  uGravity;
  uniform float uDrag;
  uniform float uTurbulence;
  uniform float uTurbFrequency;
  uniform float uTurbSpeed;
  uniform float uSwirl;
  uniform float uSwirlExpand;
  uniform float uSpeedScale;
  uniform float uSizeScale;
  uniform float uLifeScale;
  uniform float uEndSize;
  uniform float uSizeIn;
  uniform float uStretch;

  attribute vec3  aStart;
  attribute vec3  aOrigin;
  attribute vec3  aVelocity;
  attribute vec3  aColor;
  attribute float aSpawn;
  attribute float aLife;
  attribute float aSize;
  attribute float aSeed;
  attribute float aSpin;

  varying vec2  vUv;
  varying float vT;
  varying float vSeed;
  varying vec3  vTint;
  varying float vViewZ;
  varying vec3  vNormalish;

  ${O}

  void main() {
    vUv = uv;
    vSeed = aSeed;
    vTint = aColor;

    float life = aLife * uLifeScale;
    float age = uTime - aSpawn;
    float t = age / max(life, 1e-4);
    vT = t;

    // Dead particles are pushed outside the clip volume; the GPU discards the
    // whole triangle before rasterisation.
    if (age < 0.0 || t > 1.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    vec3 vel = aVelocity * uSpeedScale;

    // Analytic exponential drag — exact, and independent of frame rate.
    float k = max(uDrag, 1e-3);
    float travel = (1.0 - exp(-k * age)) / k;
    vec3 pos = aStart + vel * travel + 0.5 * uGravity * age * age;

    #ifdef USE_SWIRL
      // Orbit a travelling anchor: the anchor drifts with the emitter velocity
      // while the particle's offset rotates and expands around it.
      vec3 anchor = aOrigin + vel * travel;
      vec3 rel = aStart - aOrigin;
      float ang = uSwirl * age + aSeed * 6.2831;
      float c = cos(ang), s = sin(ang);
      vec3 rotated = vec3(rel.x * c - rel.z * s, rel.y, rel.x * s + rel.z * c);
      rotated *= 1.0 + uSwirlExpand * t;
      pos = anchor + rotated + vec3(0.0, 0.5 * uGravity.y * age * age, 0.0);
    #endif

    // Turbulence: a cheap deterministic wobble, optionally upgraded to real
    // curl noise for the heavier smoke/flame systems.
    #ifdef USE_CURL
      pos += curlNoise(aStart * uTurbFrequency + vec3(0.0, uTime * uTurbSpeed, 0.0) + aSeed * 4.0)
             * uTurbulence * age;
    #else
      vec3 wobble = vec3(
        sin(age * 3.1 + aSeed * 41.0),
        cos(age * 2.3 + aSeed * 17.0),
        sin(age * 2.7 + aSeed * 73.0)
      );
      pos += wobble * uTurbulence * age * 0.55;
    #endif

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewZ = mvPosition.z;

    // Size over lifetime.
    float grow = smoothstep(0.0, max(uSizeIn, 1e-3), t);
    float size = aSize * uSizeScale * mix(1.0, uEndSize, t) * grow;

    vec2 corner = position.xy * size;

    #ifdef USE_STRETCH
      vec3 velView = (modelViewMatrix * vec4(vel, 0.0)).xyz;
      vec2 dir = normalize(velView.xy + vec2(1e-5));
      vec2 perp = vec2(-dir.y, dir.x);
      float stretch = 1.0 + uStretch * length(vel);
      corner = dir * (position.y * size * stretch) + perp * (position.x * size);
      vNormalish = vec3(dir, 0.0);
    #else
      float rot = aSpin * age + aSeed * 6.2831;
      corner = rot2(rot) * corner;
      vNormalish = normalize(vec3(position.xy, 0.75));
    #endif

    mvPosition.xy += corner;
    gl_Position = projectionMatrix * mvPosition;
  }
`,$e=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uFadeIn;
  uniform float uFadeOut;
  uniform float uSoftFade;
  uniform float uSoftness;
  uniform vec3  uColor0;
  uniform vec3  uColor1;
  uniform vec3  uColor2;
  uniform vec3  uColor3;
  uniform vec3  uLightDir;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vT;
  varying float vSeed;
  varying vec3  vTint;
  varying float vViewZ;
  varying vec3  vNormalish;

  ${O}
  ${F}

  float shapeMask(vec2 uv) {
    vec2 c = (uv - 0.5) * 2.0;
    float d = length(c);

    #if SHAPE == 0                       // SOFT
      return smoothstep(1.0, 0.0, d);

    #elif SHAPE == 1                     // SMOKE
      float n = fbm3(vec3(c * 1.6, vSeed * 21.0 + uTime * 0.25));
      return smoothstep(1.0, 0.05, d + n * 0.42) * 0.9;

    #elif SHAPE == 2                     // STREAK
      float core = smoothstep(1.0, 0.0, abs(c.x) * 3.4);
      float len = smoothstep(1.0, 0.0, abs(c.y));
      return core * len;

    #elif SHAPE == 3                     // LEAF
      float w = max(0.0, 1.0 - c.y * c.y);
      float body = smoothstep(w * 0.62, w * 0.30, abs(c.x));
      float vein = smoothstep(0.06, 0.0, abs(c.x)) * 0.35;
      return clamp(body - vein * 0.4, 0.0, 1.0);

    #elif SHAPE == 4                     // CHIP
      float ang = atan(c.y, c.x);
      float r = 0.62 + 0.24 * sin(ang * 5.0 + vSeed * 30.0) + 0.1 * sin(ang * 9.0 - vSeed * 11.0);
      return smoothstep(r, r - 0.14, d);

    #else                                // RING
      return smoothstep(0.14, 0.0, abs(d - 0.82));
    #endif
  }

  void main() {
    if (vT < 0.0 || vT > 1.0) discard;

    float mask = shapeMask(vUv);
    if (mask <= 0.004) discard;

    // Alpha over lifetime.
    float fade = smoothstep(0.0, max(uFadeIn, 1e-3), vT) *
                 (1.0 - smoothstep(clamp(uFadeOut, 0.0, 0.999), 1.0, vT));

    float alpha = mask * fade * uOpacity;

    // Soft particles: fade out where the quad intersects opaque geometry.
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    vec3 color = gradient4(uColor0, uColor1, uColor2, uColor3, vT) * vTint;

    #ifdef USE_LIT
      // Cheap wrapped diffuse so opaque debris does not read as flat silhouettes.
      float ndl = dot(normalize(vNormalish), uLightDir) * 0.5 + 0.5;
      color *= mix(0.45, 1.25, ndl);
    #endif

    color *= uGlow * uGlobalGlow;

    // Non-premultiplied: three's Additive/Normal blend modes both multiply by
    // the source alpha themselves.
    gl_FragColor = vec4(color, alpha);
  }
`,et=class{constructor(e){this.scene=e,this.systems=new Map}get(e,t){let n=this.systems.get(e);return n||(n=new Ze({name:e,...t}),this.systems.set(e,n),this.scene.add(n.object3D)),n}flush(){for(let e of this.systems.values())e.flush()}countLive(e){let t=0;for(let n of this.systems.values())t+=n.countLive(e);return t}reset(){for(let e of this.systems.values())e.reset()}dispose(){for(let e of this.systems.values())this.scene.remove(e.object3D),e.dispose();this.systems.clear()}},L=class{constructor(e=30){this.rate=e,this._accumulator=0}tick(e,t=this.rate){this._accumulator+=t*w.global.emissionRate*e;let n=Math.floor(this._accumulator);return this._accumulator-=n,Math.min(n,240)}reset(){this._accumulator=0}},tt=class{constructor(e,t=null,n=0){this.factory=e,this.reset=t,this.free=[],this.activeCount=0;for(let t=0;t<n;t++)this.free.push(e())}acquire(){let e=this.free.pop()??this.factory();return this.activeCount++,e}release(e){e&&(this.reset?.(e),this.free.push(e),this.activeCount=Math.max(0,this.activeCount-1))}dispose(e){e&&this.free.forEach(e),this.free.length=0,this.activeCount=0}},R=Object.freeze({SCORCH:0,RIPPLE:1,CRACK:2,SHOCKWAVE:3,DUSTRING:4,FOAM:5,FROST:6,ARC:7}),nt=`
  uniform vec3 uLightDir;      // world space, toward the sun
  varying vec2 vUv;
  varying vec3 vLight;         // the same direction, in the decal's own frame

  void main() {
    vUv = uv;

    // Decals are spawned with a random yaw to decorrelate their noise, so a key
    // direction taken straight from world space would light every patch from a
    // different side of the room. Rotate it into the quad's frame once, here:
    // the fragment stage's c.x runs along local +X and c.y along local -Z.
    vec3 ax = normalize(modelMatrix[0].xyz);
    vec3 ay = normalize(modelMatrix[1].xyz);
    vec3 az = normalize(modelMatrix[2].xyz);
    vLight = normalize(vec3(dot(uLightDir, ax), dot(uLightDir, ay), -dot(uLightDir, az)));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,rt=`
  uniform float uTime;
  uniform float uAge;        // 0..1 normalised lifetime
  uniform float uSeed;
  uniform float uIntensity;
  uniform float uWidth;      // crack / ring thickness
  uniform float uRadius;     // footprint radius in metres, for world-scaled grain
  uniform vec3  uColorA;
  uniform vec3  uColorB;
  uniform float uGlobalGlow;
  varying vec2 vUv;
  varying vec3 vLight;

  ${O}
  ${F}

  /**
   * Depth of settled snow at q (metres from the centre of the patch), ~0..1.
   *
   * Three scales, because that is what makes powder read as powder rather than
   * as a texture: banked drifts you can see the shape of, the shouldered slabs
   * where the crust has packed and cracked, and a fine grain on top for the
   * light to catch. It is a *height* field — the FROST decal differentiates it
   * for a normal, which is the whole reason the patch stops looking flat.
   */
  float snowDepth(vec2 q, float seed, float sharpness) {
    float drift = fbm3(vec3(q * 0.85, seed)) * 0.5 + 0.5;
    vec2  cell  = voronoi2(q * (1.4 + sharpness * 0.9) + seed * 7.0);
    float slabs = smoothstep(0.0, 0.55, cell.x) * 0.30 + cell.y * 0.12;
    float grain = snoise01(vec3(q * (7.0 + sharpness * 5.0), seed * 3.0)) * 0.15;
    return drift * 0.60 + slabs + grain;
  }

  void main() {
    vec2 c = (vUv - 0.5) * 2.0;
    float d = length(c);
    if (d > 1.0) discard;

    float alpha = 0.0;
    vec3 color = uColorA;
    float fadeOut = 1.0 - smoothstep(0.55, 1.0, uAge);

    #if DECAL == 0                                   /* SCORCH */
      float n = fbm3(vec3(c * 2.4, uSeed * 13.0));
      float burn = smoothstep(1.0, 0.15, d + n * 0.45);
      float embers = pow(max(0.0, snoise(vec3(c * 6.0, uSeed * 9.0 + uTime * 0.35))), 4.0);
      alpha = burn * (0.85 * fadeOut);
      color = mix(uColorA, uColorB, embers * (1.0 - uAge));
      color += embers * uColorB * 2.5 * (1.0 - smoothstep(0.0, 0.6, uAge));

    #elif DECAL == 1                                 /* RIPPLE */
      float radius = mix(0.05, 1.0, sqrt(uAge));
      float ring = smoothstep(uWidth, 0.0, abs(d - radius));
      float inner = smoothstep(radius, radius - 0.35, d) * 0.22;
      float wobble = 0.75 + 0.25 * snoise(vec3(c * 5.0, uSeed * 4.0 + uTime));
      alpha = (ring * wobble + inner) * fadeOut;
      color = mix(uColorA, uColorB, ring);

    #elif DECAL == 2                                 /* CRACK */
      float ang = atan(c.y, c.x);
      float branch = ridged(vec3(cos(ang), sin(ang), uSeed * 5.0) * 2.6, 4);
      float spread = smoothstep(0.0, 0.45, uAge);
      float radial = smoothstep(spread, spread * 0.35, d);
      float crack = smoothstep(0.55 - uWidth * 0.35, 0.85, branch) * radial;
      float glow = crack * (1.0 - smoothstep(0.1, 0.8, uAge));
      alpha = clamp(crack * 0.95 * fadeOut, 0.0, 1.0);
      color = mix(uColorA, uColorB, glow);
      color += uColorB * glow * 1.8;

    #elif DECAL == 3                                 /* SHOCKWAVE */
      float radius = mix(0.0, 1.0, pow(uAge, 0.55));
      float ring = smoothstep(uWidth, 0.0, abs(d - radius));
      alpha = ring * (1.0 - uAge) * 0.9;
      color = mix(uColorA, uColorB, ring);

    #elif DECAL == 4                                 /* DUSTRING */
      float radius = mix(0.1, 1.0, pow(uAge, 0.4));
      float n = fbm3(vec3(c * 3.1, uSeed * 7.0 + uTime * 0.2));
      float puff = smoothstep(radius, radius * 0.35, d) * (0.6 + n * 0.5);
      alpha = puff * (1.0 - uAge) * 0.7;
      color = mix(uColorA, uColorB, n * 0.5 + 0.5);

    #elif DECAL == 6                                 /* FROST */
      // Snow driven into the ground where the cold went through it.
      //
      // The old version drove its silhouette off atan(), and an angular lookup
      // hands every radius along a bearing the same lobe value — which is
      // literally how you draw a star, and a star is what it drew. Everything
      // here is sampled in the *plane* instead, and the patch is **shaded** off
      // a height field rather than tinted through a mask: cheap forward
      // differences give a normal, the scene's own key direction lights it, and
      // the result banks and catches light like powder instead of reading as a
      // blue-and-white transfer stuck to the floor.
      //
      // uWidth (the "crystal sharpness" slider) is the grain frequency.
      float seed = uSeed * 37.0;
      float sharp = clamp(uWidth, 0.05, 4.0);
      // Sample in metres, so a small rime patch and the broad sheet under an
      // impact have the same size of grain and read as the same substance.
      vec2 q = c * max(0.35, uRadius);

      /* ---- the drift: a ragged reach, never a disc ---- */
      vec2 warp = vec2(fbm3(vec3(q * 0.55, seed)), fbm3(vec3(q * 0.55, seed + 5.7))) * 0.45;
      float lobes = fbm3(vec3(q * 0.8 + warp, seed + 13.0));
      float grow = pow(uAge, 0.30);
      float reach = d * (1.0 - lobes * 0.40);
      float cover = smoothstep(grow, grow - 0.38, reach);
      if (cover < 0.004) discard;

      /* ---- relief ---- */
      float e = 0.16;                               // metres between taps
      float h  = snowDepth(q, seed, sharp);
      float hx = snowDepth(q + vec2(e, 0.0), seed, sharp);
      float hy = snowDepth(q + vec2(0.0, e), seed, sharp);
      // A shallow bump: snow is soft, and a steep fake normal reads as gravel.
      vec3 nrm = normalize(vec3((h - hx) / e * 0.30, 1.0, (h - hy) / e * 0.30));

      float lambert = clamp(dot(nrm, normalize(vLight)), 0.0, 1.0);
      // Snow scatters deep, so its own shadow never goes black — it goes blue.
      float shade = 0.36 + 0.64 * pow(lambert, 0.8);

      /* ---- how thickly it lies ---- */
      // Thick in the middle, breaking into scattered grains at the rim, so the
      // patch has no printed outline anywhere.
      float lie = smoothstep(0.10, 0.52, cover * (0.34 + 0.78 * h));

      alpha = lie * fadeOut * 0.95;
      color = mix(uColorB * 0.55, mix(uColorA, vec3(1.0), 0.45), shade);

      // Ice glints where the crust catches the light — stepped in time so they
      // twinkle as the patch settles rather than crawling.
      float glint = smoothstep(0.90, 1.0, snoise01(vec3(q * 9.0, floor(uTime * 7.0) * 0.37 + seed)));
      color += glint * pow(lambert, 2.0) * 1.5 * (1.0 - smoothstep(0.0, 0.7, uAge));

      // The advancing lip is still freezing, so it stays lit while it travels.
      float lip = smoothstep(0.10, 0.0, abs(reach - grow)) * (1.0 - smoothstep(0.0, 0.5, uAge));
      color = mix(color, mix(uColorB, vec3(1.0), 0.6), lip * 0.55);
      alpha = clamp(alpha + lip * cover * 0.25 * fadeOut, 0.0, 1.0);

    #elif DECAL == 5                                 /* FOAM */
      // A sheet of foam thrown outward by the impact, which then drains from
      // the middle and dries back into a ring, over wet stone that darkens and
      // slowly evaporates.
      float front = mix(0.12, 1.0, pow(uAge, 0.42));
      float n = fbm3(vec3(c * 2.6, uSeed * 17.0 + uTime * 0.12));
      // Water runs outward in fingers, so the front is never a clean circle.
      float ang = atan(c.y, c.x);
      float fingers = 0.68 + 0.32 * snoise(vec3(cos(ang), sin(ang), uSeed * 3.0) * 3.5);
      float edge = d + n * 0.26;
      float reach = front * fingers;

      float sheet = smoothstep(reach, reach - 0.3, edge);
      float drain = smoothstep(reach * uAge * 0.9 - 0.05, reach * uAge + 0.3, edge + n * 0.12);
      float foam = sheet * mix(1.0, drain, smoothstep(0.12, 0.85, uAge));

      // Cell noise turns the sheet into bubbles instead of flat white paint.
      vec2 cell = voronoi2(c * 9.0 + uSeed * 30.0);
      float bubbles = smoothstep(0.55, 0.04, cell.x);
      float rim = smoothstep(0.09, 0.0, abs(edge - reach)) * (1.0 - uAge);

      float wet = sheet * (1.0 - smoothstep(0.3, 1.0, uAge));
      float mask = clamp(foam * (0.5 + 0.65 * bubbles) + rim * 0.9, 0.0, 1.0);
      alpha = clamp(wet * 0.5 + mask, 0.0, 1.0) * fadeOut;
      color = mix(uColorA, uColorB, clamp(mask * 1.3, 0.0, 1.0));

    #else                                            /* ARC */
      // The burn a bolt leaves where it earthed itself.
      //
      // The filament field is sampled in the *plane*, never on the angle. An
      // angular function hands every radius along a given bearing the same
      // value, which draws dead-straight spokes out of the centre — a firework,
      // not a burn. Sampling in 2D and warping the lookup lets the filaments
      // meander and fork the way current actually does. uWidth is how finely it
      // splits.
      float warp = fbm3(vec3(c * 1.7, uSeed * 3.0)) * 0.5;
      float fil = ridged(vec3(c * (2.4 + uWidth * 4.0) + warp, uSeed * 11.0), 4);
      float veins = smoothstep(0.70, 0.96, fil);

      // A ragged front that opens outward, so the mark spreads from the strike
      // rather than appearing whole.
      float grow = pow(uAge, 0.35);
      float edge = d + fbm3(vec3(c * 2.2, uSeed * 5.0)) * 0.25;
      float front = smoothstep(grow, grow * 0.15, edge);
      float hot = veins * front * (1.0 - smoothstep(0.0, 0.45, uAge));

      alpha = clamp(veins * front * 1.1, 0.0, 1.0) * fadeOut;
      color = mix(uColorA, uColorB, clamp(veins * 1.4, 0.0, 1.0));
      color += uColorB * hot * 1.8;
    #endif

    alpha *= uIntensity;
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`,it=class{constructor(e){this.group=new y,this.group.name=`GroundDecals`,e.add(this.group),this.geometry=new v(1,1).rotateX(-Math.PI/2),this.active=[],this.pools=new Map}_poolFor(e){let t=this.pools.get(e);return t||(t=new tt(()=>this._createDecal(e),e=>{e.mesh.visible=!1,this.group.remove(e.mesh)}),this.pools.set(e,t)),t}_createDecal(e){let t=e===R.RIPPLE||e===R.SHOCKWAVE||e===R.ARC,n=new o({defines:{DECAL:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:t?2:1,toneMapped:!1,uniforms:D({uAge:{value:0},uSeed:{value:Math.random()},uIntensity:{value:1},uWidth:{value:.12},uRadius:{value:1},uColorA:{value:new c(.1,.06,.05)},uColorB:{value:new c(1,.5,.15)}}),vertexShader:nt,fragmentShader:rt}),i=new r(this.geometry,n);return i.layers.set(k.VFX),i.renderOrder=t?8:6,i.frustumCulled=!1,{mesh:i,material:n,type:e,age:0,life:1,radius:1,growth:0}}spawn(e,t,n={}){let{radius:r=2,life:i=2,colorA:a=null,colorB:o=null,intensity:s=1,width:c=.12,growth:l=0,height:u=.02}=n,d=this._poolFor(e).acquire(),f=d.material.uniforms;return d.age=0,d.life=Math.max(.05,i),d.radius=r,d.growth=l,f.uAge.value=0,f.uSeed.value=Math.random(),f.uIntensity.value=s,f.uWidth.value=c,f.uRadius.value=r,a&&f.uColorA.value.copy(a),o&&f.uColorB.value.copy(o),d.mesh.position.set(t.x,u,t.z),d.mesh.rotation.y=Math.random()*Math.PI*2,d.mesh.scale.setScalar(r*2),d.mesh.visible=!0,this.group.add(d.mesh),this.active.push(d),d}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.age+=e;let r=n.age/n.life;n.material.uniforms.uAge.value=r,n.growth!==0&&n.mesh.scale.setScalar(n.radius*2*(1+n.growth*r)),r>=1&&(this.active.splice(t,1),this._poolFor(n.type).release(n))}}clear(){for(let e of this.active)this._poolFor(e.type).release(e);this.active.length=0}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.material.dispose());this.pools.clear(),this.geometry.dispose(),this.group.parent?.remove(this.group)}},at=320,ot=3,st=Math.ceil(at/ot),ct=Math.PI*2,lt=Object.freeze({RING:0,SKIRT:1,CORE:2}),z={},B=new l,ut=new l,dt=new l,ft=new l,pt=new l,mt=new l(0,1,0),ht=new d,gt=new ne,_t=new ne;function vt(e,t){let n=e-t;return Math.atan2(Math.sin(n),Math.cos(n))}var yt=class extends Se{constructor(e){super(`pyre`,e)}createShaders(){this.material=Te(),this._shapeKey=``,this.meshes=[],this.seedAttributes=[],this.birthAttributes=[],this.growAttributes=[],this.charAttributes=[];for(let e=0;e<ot;e++){let t=this._buildGeometry(e),n=new _(new Float32Array(st),1),r=new _(new Float32Array(st),1),i=new _(new Float32Array(st),1),a=new _(new Float32Array(st),1);for(let e=0;e<st;e++)n.array[e]=Math.random()*10;t.setAttribute(`aSeed`,n),t.setAttribute(`aBirth`,r),t.setAttribute(`aGrow`,i),t.setAttribute(`aChar`,a);let o=new p(t,this.material,st);o.castShadow=!1,o.receiveShadow=!1,o.frustumCulled=!1,o.count=0,o.layers.set(k.WORLD),o.renderOrder=2,this.group.add(o),this.meshes.push(o),this.seedAttributes.push(n),this.birthAttributes.push(r),this.growAttributes.push(i),this.charAttributes.push(a)}this.fieldGeometry=new v(1,1,1,1).rotateX(-Math.PI/2),this.fieldMaterial=Oe(),this.field=new r(this.fieldGeometry,this.fieldMaterial),this.field.name=`EmberField`,this.field.layers.set(k.VFX),this.field.renderOrder=7,this.field.frustumCulled=!1,this.field.visible=!1,this.group.add(this.field),this.veilGeometry=new e(1,1,1,72,12,!0),this.veilMaterial=je(),this.veil=new r(this.veilGeometry,this.veilMaterial),this.veil.name=`FlameVeil`,this.veil.layers.set(k.VFX),this.veil.renderOrder=9,this.veil.frustumCulled=!1,this.veil.visible=!1,this.group.add(this.veil),this.hazeGeometry=new e(1,1,1,32,6,!0),this.hazeMaterial=Pe(),this.haze=new r(this.hazeGeometry,this.hazeMaterial),this.haze.name=`PyreHaze`,this.haze.layers.set(k.DISTORTION),this.haze.frustumCulled=!1,this.haze.visible=!1,this.group.add(this.haze),this.records=[];for(let e=0;e<at;e++)this.records.push({role:lt.SKIRT,angle:0,radial:0,late:!1,rubble:!1,heightJitter:0,radiusJitter:0,leanJitter:0,fanJitter:0,yaw:0,stagger:0,eruptTime:-1,breached:!1,guttered:!1});this._activeCount=0,this._drawn=0,this._seed=0,this._openTime=0,this._entryAngle=0,this._scorchDistance=0,this._state={centre:new l},this._fieldState={radius:1,quadSize:1,burn:0,fade:1,seed:0},this._veilState={fade:1,seed:0},this._hazeState={fade:1,seed:0}}_buildGeometry(e){let t=w.pyre;return ze({seed:7.1+e*23.9,sides:t.facets,taper:t.taper,roughness:t.roughness,bend:t.bend,belly:t.belly,bellyAt:t.bellyAt})}_syncGeometry(){let e=w.pyre,t=`${Math.round(e.facets)}|${e.taper.toFixed(3)}|${e.roughness.toFixed(3)}|${e.bend.toFixed(3)}|${e.belly.toFixed(3)}|${e.bellyAt.toFixed(3)}`;if(t!==this._shapeKey){this._shapeKey=t;for(let e=0;e<ot;e++){let t=this.meshes[e],n=t.geometry,r=this._buildGeometry(e);r.setAttribute(`aSeed`,this.seedAttributes[e]),r.setAttribute(`aBirth`,this.birthAttributes[e]),r.setAttribute(`aGrow`,this.growAttributes[e]),r.setAttribute(`aChar`,this.charAttributes[e]),t.geometry=r,n.dispose()}}}createParticles(){let e=this.ctx.particles;this.smoke=e.get(`pyre.smoke`,{capacity:3600,shape:I.SMOKE,additive:!1,curl:!0,softFade:1.2}),this.smoke.uniforms.uDrag.value=1.6,this.smoke.uniforms.uEndSize.value=4.2,this.smoke.uniforms.uSizeIn.value=.12,this.smoke.uniforms.uFadeIn.value=.12,this.smoke.uniforms.uFadeOut.value=.3,this.cinders=e.get(`pyre.cinders`,{capacity:3e3,shape:I.CHIP,additive:!1,lit:!0,softFade:.25}),this.cinders.uniforms.uDrag.value=.2,this.cinders.uniforms.uEndSize.value=.7,this.cinders.uniforms.uFadeOut.value=.7,this.embers=e.get(`pyre.embers`,{capacity:3600,shape:I.STREAK,additive:!0,curl:!0,stretch:!0,softFade:.4}),this.embers.uniforms.uDrag.value=.9,this.embers.uniforms.uEndSize.value=.12,this.embers.uniforms.uSizeIn.value=.05,this.embers.uniforms.uFadeIn.value=.05,this.embers.uniforms.uFadeOut.value=.4,this.embers.uniforms.uStretch.value=.4,this.updraft=e.get(`pyre.updraft`,{capacity:2600,shape:I.SOFT,additive:!0,swirl:!0,softFade:.5}),this.updraft.uniforms.uDrag.value=.5,this.updraft.uniforms.uEndSize.value=.35,this.updraft.uniforms.uSizeIn.value=.08,this.updraft.uniforms.uFadeIn.value=.1,this.updraft.uniforms.uFadeOut.value=.45,this.smokeEmitter=new L,this.emberEmitter=new L,this.updraftEmitter=new L,this.scorchEmitter=new L,this.ringEmitter=new L}get instanceCount(){return this._drawn}get impactDuration(){return Math.max(.2,w.pyre.lifetime*w.global.lifetime)}get fadeDuration(){let e=w.pyre;return Math.max(.2,e.burnDelay+e.burnSweep+e.burnStagger+e.ashTime)}get radius(){return Math.max(.05,w.pyre.zoneRadius)}lightShimmer(){let e=this.age;return .84+.16*Math.sin(e*21.3)*Math.sin(e*7.9)+.07*Math.sin(e*43.7)}_centrePoint(e){return this.pointAt(1,e).setY(0)}_handPoint(e){let t=w.pyre;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_openAmount(){let e=Math.max(.02,w.pyre.snapTime);return N.outCubic(A(this._openTime/e))}_coolAmount(){if(this.phase!==P.FADE)return 0;let e=w.pyre.burnDelay*.4;return A((this.fadeTime-e)/Math.max(.05,this.fadeDuration-e))}_spikePosition(e,t,n){let r=this._state.centre,i=this.radius,a;return a=e.role===lt.RING?i*(t.ringSeat+e.radial*t.ringScatter):e.role===lt.CORE?i*t.coreSpread*e.radial:i*(t.skirtSeat+e.radial**+t.skirtBias*t.skirtBand),n.set(r.x+Math.cos(e.angle)*a,0,r.z+Math.sin(e.angle)*a)}_spikeHeight(e,t,n){let r;if(e.role===lt.RING){let n=Math.sin(e.angle*3+this._seed)*.62+Math.sin(e.angle*5-this._seed*2.1)*.38;r=t.ringHeight*(1+t.ringWave*n)}else r=e.role===lt.CORE?t.coreHeight*j(1,.55,e.radial):t.skirtHeight*j(.55,1.2,1-Math.abs(e.radial-.5)*2);return r*=1+e.heightJitter*t.heightJitter*n.randomness,e.rubble&&(r*=t.rubbleScale),Math.max(.02,r)}_spikeRadius(e,t,n){let r=e.role===lt.RING?1:e.role===lt.CORE?1.35:.85,i=1+e.radiusJitter*t.radiusJitter*n.randomness;return Math.max(.01,t.radius*r*i*(e.rubble?1.35:1))}_spikeLean(e,t,n){return(e.role===lt.RING?t.ringLean:e.role===lt.CORE?t.coreLean:t.skirtLean)*(1+e.leanJitter*t.leanJitter*n.randomness)}onSpawn(){let e=w.pyre;this.smokeEmitter.reset(),this.emberEmitter.reset(),this.updraftEmitter.reset(),this.scorchEmitter.reset(),this.ringEmitter.reset(),this._scorchDistance=0,this._openTime=0,this._seed=Math.random()*100,this._entryAngle=Math.atan2(-this.direction.z,-this.direction.x);let t=Math.min(at,Math.max(1,Math.round(e.spikeCount*e.density))),n=Math.round(t*A(e.ringShare)),r=Math.round(t*A(e.coreShare)),i=Math.round(t*A(e.lateShare));this._activeCount=t;for(let a=0;a<t;a++){let o=this.records[a];o.eruptTime=-1,o.breached=!1,o.guttered=!1,o.yaw=Math.random()*ct,o.stagger=Math.random(),o.heightJitter=M(-1,1),o.radiusJitter=M(-1,1),o.leanJitter=M(-1,1),o.fanJitter=M(-1,1),a<n?(o.role=lt.RING,o.angle=(a+M(-.4,.4))/Math.max(1,n)*ct,o.radial=M(-1,1),o.rubble=Math.random()<e.rubble*.35):a<n+r?(o.role=lt.CORE,o.angle=Math.random()*ct,o.radial=Math.sqrt(Math.random()),o.rubble=!1):(o.role=lt.SKIRT,o.angle=Math.random()*ct,o.radial=Math.random(),o.rubble=Math.random()<e.rubble),o.late=o.role===lt.SKIRT&&a>=t-i}for(let e=t;e<at;e++)this.records[e].eruptTime=-1;for(let e=0;e<ot;e++)this.meshes[e].count=0;this._drawn=0,this.field.visible=!1,this.veil.visible=!1,this.haze.visible=!1,this._sync(1),this._muzzleFx()}_scheduleEruption(){let e=w.pyre,t=Math.max(.2,e.lifetime*w.global.lifetime);for(let n=0;n<this._activeCount;n++){let r=this.records[n],i;i=r.late?t*(.12+r.stagger*A(e.bloomSpread)):r.role===lt.RING?Math.abs(vt(r.angle,this._entryAngle))/Math.PI*e.sweepTime+r.stagger*e.stagger:r.role===lt.CORE?e.coreDelay+r.stagger*e.stagger:e.skirtDelay+r.radial*e.skirtWave+r.stagger*e.stagger,r.eruptTime=this.age+i}}_emergence(e,t){if(e.eruptTime<0)return-1;let n=this.age-e.eruptTime;if(n<0)return-1;let r=Math.max(.02,t.riseTime);if(n<=r){let e=A(n/r);return j(N.outCubic(e),N.outExpo(e),A(t.riseSnap))}let i=n-r;return 1+t.creep*(1-Math.exp(-i/Math.max(.05,t.creepTime)))}_ignition(e,t){return e.eruptTime<0?0:A((this.age-e.eruptTime)/Math.max(.02,t.riseTime*.8))}_charAmount(e,t){if(this.phase!==P.FADE)return 0;let n=t.burnDelay+e.stagger*t.burnStagger;if(e.role===lt.RING){let r=Math.abs(vt(e.angle,this._entryAngle))/Math.PI;n+=(1-r)*t.burnSweep}return A((this.fadeTime-n)/Math.max(.05,t.ashTime))}_updateSpikes(){let e=w.pyre,t=w.global,n=Math.max(.02,e.birthFade),r=[0,0,0];for(let i=0;i<this._activeCount;i++){let a=this.records[i],o=i%ot,s=i/ot|0,c=this._emergence(a,e);if(c<0){ht.position.set(0,-999,0),ht.quaternion.identity(),ht.scale.setScalar(1e-4),ht.updateMatrix(),this.meshes[o].setMatrixAt(s,ht.matrix),this.birthAttributes[o].array[s]=0,this.growAttributes[o].array[s]=0,this.charAttributes[o].array[s]=0,r[o]=Math.max(r[o],s+1);continue}let l=this._spikeHeight(a,e,t),u=this._spikeRadius(a,e,t),d=this._charAmount(a,e);!a.breached&&c>.2&&(a.breached=!0,this._breachFx(a,e,t,u)),!a.guttered&&d>.1&&(a.guttered=!0,this._gutterFx(a,e,t,u,l));let f=a.angle+a.fanJitter*e.fan;dt.set(Math.cos(f),0,Math.sin(f)),dt.lengthSq()<1e-6&&dt.copy(this.direction),dt.normalize(),ft.crossVectors(mt,dt).normalize(),_t.setFromAxisAngle(ft,this._spikeLean(a,e,t)),gt.setFromAxisAngle(mt,a.yaw*e.twist),_t.multiply(gt);let p=Math.min(1,c),m=l*(1+Math.max(0,c-1));this._spikePosition(a,e,ht.position),ht.position.y=(p-1)*m*.92,d>0&&(ht.position.y-=N.inCubic(d)*m*e.sink),ht.quaternion.copy(_t),ht.scale.set(u,m,u).multiplyScalar(j(.82,1,p)),ht.updateMatrix(),this.meshes[o].setMatrixAt(s,ht.matrix),this.birthAttributes[o].array[s]=A(1-(this.age-a.eruptTime)/n),this.growAttributes[o].array[s]=this._ignition(a,e),this.charAttributes[o].array[s]=d,r[o]=Math.max(r[o],s+1)}this._drawn=0;for(let e=0;e<ot;e++)this.meshes[e].count=r[e],this.meshes[e].instanceMatrix.needsUpdate=!0,this.birthAttributes[e].needsUpdate=!0,this.growAttributes[e].needsUpdate=!0,this.charAttributes[e].needsUpdate=!0,this._drawn+=r[e]}_sync(e){let t=w.pyre,n=w.global,r=this.phase===P.TRAVEL;this._centrePoint(this._state.centre),this._syncGeometry(),this.material.userData.sync();let i=this._state.centre,a=this.radius,o=r?0:this._openAmount(),s=this._coolAmount(),c=o*(1-s),l=this._fieldState;l.radius=a,l.quadSize=(a+t.fieldBoundary+.8)*2,l.burn=c,l.fade=e,l.seed=this._seed,this.fieldMaterial.userData.sync(l),this.field.visible=!r&&c>.002&&e>.002,this.field.position.set(i.x,t.fieldHeight,i.z),this.field.scale.set(l.quadSize,1,l.quadSize);let u=Math.max(.05,t.veilHeight*N.outCubic(o)),d=this._veilState;d.fade=e*(1-s),d.seed=this._seed,this.veilMaterial.userData.sync(d),this.veil.visible=!r&&t.veil>.001&&o>.02&&d.fade>.004,this.veil.position.set(i.x,u*.5,i.z),this.veil.scale.set(a*t.veilRadius,u,a*t.veilRadius),this.veil.rotation.y=this._seed+this.age*t.veilSpin*ct;let f=Math.max(.05,t.hazeHeight*N.outCubic(o)),p=this._hazeState;p.fade=e*(1-s*.7),p.seed=this._seed,this.hazeMaterial.userData.sync(p),this.haze.visible=!r&&t.haze>.001&&o>.02&&p.fade>.004,this.haze.position.set(i.x,f*.5,i.z),this.haze.scale.set(a*t.hazeRadius,f,a*t.hazeRadius),this.smoke.setGradient(E(t.colorSmokeA),E(t.colorSmokeB),E(t.colorSmokeC),E(t.colorSmokeD)),this.smoke.uniforms.uGravity.value.set(0,t.smokeRise,0),this.smoke.uniforms.uSizeScale.value=t.smokeSize*n.particleSize,this.smoke.uniforms.uLifeScale.value=t.smokeLifetime*.5*n.particleLifetime,this.smoke.uniforms.uSpeedScale.value=t.smokeSpeed*n.particleSpeed,this.smoke.uniforms.uOpacity.value=t.smokeOpacity*n.opacity,this.smoke.uniforms.uTurbulence.value=t.smokeTurbulence*n.turbulence,this.cinders.setGradient(E(t.colorCinderA),E(t.colorCinderB),E(t.colorCinderC),E(t.colorCinderD)),this.cinders.uniforms.uGravity.value.set(0,t.cinderGravity,0),this.cinders.uniforms.uSizeScale.value=t.cinderSize*n.particleSize*7,this.cinders.uniforms.uLifeScale.value=n.particleLifetime,this.cinders.uniforms.uSpeedScale.value=n.particleSpeed,this.cinders.uniforms.uOpacity.value=n.opacity,this.embers.setGradient(E(t.colorEmberA),E(t.colorEmberB),E(t.colorEmberC),E(t.colorEmberD)),this.embers.uniforms.uGravity.value.set(0,t.emberRise,0),this.embers.uniforms.uSizeScale.value=t.emberSize*n.particleSize*7,this.embers.uniforms.uLifeScale.value=t.emberLifetime*.5*n.particleLifetime,this.embers.uniforms.uSpeedScale.value=n.particleSpeed,this.embers.uniforms.uOpacity.value=n.opacity,this.embers.uniforms.uGlow.value=t.emberGlow*n.glow,this.embers.uniforms.uTurbulence.value=t.emberTurbulence*n.turbulence,this.embers.uniforms.uStretch.value=t.emberStretch,this.updraft.setGradient(E(t.colorUpdraftA),E(t.colorUpdraftB),E(t.colorUpdraftC),E(t.colorUpdraftD)),this.updraft.uniforms.uGravity.value.set(0,t.updraftLift,0),this.updraft.uniforms.uSizeScale.value=t.updraftSize*n.particleSize*7,this.updraft.uniforms.uLifeScale.value=t.updraftLifetime*.5*n.particleLifetime,this.updraft.uniforms.uSpeedScale.value=n.particleSpeed,this.updraft.uniforms.uOpacity.value=n.opacity,this.updraft.uniforms.uGlow.value=t.updraftGlow*n.glow,this.updraft.uniforms.uSwirl.value=t.updraftSwirl,this.updraft.uniforms.uSwirlExpand.value=t.updraftExpand}_muzzleFx(){let e=w.pyre,t=w.global;this._handPoint(B),z.position=B,z.radius=.18,z.direction=ut.copy(this.direction).multiplyScalar(.7).setY(.45).normalize(),z.speed=e.cinderSpeed*.9,z.speedVariance=.8,z.spread=.85,z.inherit=null,z.anchor=null,z.size=.11,z.sizeVariance=.7,z.life=e.cinderLifetime*.8,z.lifeVariance=.5,z.spin=7,z.tint=null,z.time=T.uTime.value,this.cinders.emit(Math.round(16*t.particleCount),z),z.speed=e.emberSpeed*.9,z.spread=.9,z.size=.08,z.life=e.emberLifetime*.7,z.spin=0,this.embers.emit(Math.round(34*t.particleCount),z),this.ctx.flash.trigger(E(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.5*t.explosionIntensity}_frontFx(e){let t=w.pyre,n=w.global,r=T.uTime.value,i=Math.round(this.smokeEmitter.tick(e,t.smokeRate*.4)*n.particleCount);i>0&&(z.position=B.copy(this.position).setY(.15),z.radius=.45,z.direction=ut.set(0,1,0),z.speed=t.smokeSpeed,z.speedVariance=.7,z.spread=.9,z.inherit=null,z.anchor=null,z.size=.65,z.sizeVariance=.5,z.life=t.smokeLifetime*.7,z.lifeVariance=.4,z.spin=.5,z.tint=null,z.time=r,this.smoke.emit(i,z));let a=Math.round(this.emberEmitter.tick(e,t.emberRate*.45)*n.particleCount);a>0&&(z.position=B.copy(this.position).setY(.3),z.radius=.4,z.direction=ut.set(0,1,0),z.speed=t.emberSpeed,z.speedVariance=.8,z.spread=.8,z.size=.07,z.sizeVariance=.6,z.life=t.emberLifetime*.8,z.lifeVariance=.5,z.spin=0,z.time=r,this.embers.emit(a,z));let o=1/Math.max(.05,t.trailScorchRate);for(;this.front-this._scorchDistance>=o;){this._scorchDistance+=o;let e=A(this._scorchDistance/this.length);this.pointAt(e,B),B.x+=this.side.x*M(-.9,.9),B.z+=this.side.z*M(-.9,.9),this.ctx.decals.spawn(R.SCORCH,B,{radius:t.trailScorchRadius*M(.55,1.1),life:t.scorchLife*.8,intensity:t.scorchIntensity,colorA:E(t.colorScorch),colorB:E(t.colorScorchEmber)})}}_breachFx(e,t,n,r){let i=T.uTime.value;this._spikePosition(e,t,B).setY(.08),z.position=B,z.radius=r*.9,z.direction=ut.set(Math.cos(e.angle)*.6,1,Math.sin(e.angle)*.6).normalize(),z.speed=t.cinderSpeed,z.speedVariance=.7,z.spread=.7,z.inherit=null,z.anchor=null,z.size=.1,z.sizeVariance=.7,z.life=t.cinderLifetime,z.lifeVariance=.45,z.spin=7,z.tint=null,z.time=i,this.cinders.emit(Math.round(t.breachCinders*n.particleCount),z),z.direction=ut.set(0,1,0),z.speed=t.emberSpeed*1.2,z.spread=.35,z.size=.07,z.life=t.emberLifetime,z.spin=0,this.embers.emit(Math.round(t.breachEmbers*n.particleCount),z),Math.random()<.3&&(z.direction=ut.set(0,1,0),z.speed=t.smokeSpeed*.7,z.spread=.9,z.size=.5,z.sizeVariance=.5,z.life=t.smokeLifetime*.7,z.spin=.5,this.smoke.emit(Math.round(2*n.particleCount),z)),e.role===lt.RING&&Math.random()<.5&&(this._spikePosition(e,t,B),this.ctx.decals.spawn(R.SCORCH,B,{radius:r*t.scorchCollar*M(.7,1.3),life:t.scorchLife,intensity:t.scorchIntensity*.9,colorA:E(t.colorScorch),colorB:E(t.colorScorchEmber)}))}_gutterFx(e,t,n,r,i){let a=T.uTime.value;this._spikePosition(e,t,B).setY(i*.75),z.position=B,z.radius=r*1.2,z.direction=ut.set(Math.cos(e.angle)*.35,1,Math.sin(e.angle)*.35).normalize(),z.speed=t.emberSpeed*.9,z.speedVariance=.8,z.spread=.55,z.inherit=null,z.anchor=null,z.size=.08,z.sizeVariance=.7,z.life=t.emberLifetime*1.3,z.lifeVariance=.5,z.spin=0,z.tint=null,z.time=a,this.embers.emit(Math.round(t.gutterEmbers*n.particleCount),z),z.direction=ut.set(0,-.3,0).normalize(),z.speed=t.cinderSpeed*.35,z.spread=.9,z.size=.09,z.life=t.cinderLifetime*1.2,z.spin=6,this.cinders.emit(Math.round(t.gutterCinders*n.particleCount),z),Math.random()<.45&&(z.direction=ut.set(0,1,0),z.speed=t.smokeSpeed*.9,z.spread=.8,z.size=.6,z.life=t.smokeLifetime,z.spin=.5,this.smoke.emit(Math.round(3*n.particleCount),z))}_fieldFx(e,t){let n=w.pyre,r=w.global,i=T.uTime.value,a=this._state.centre,o=this.radius,s=this._openAmount(),c=Math.round(this.smokeEmitter.tick(e,n.smokeRate*t)*r.particleCount);if(c>0){let e=Math.random()*ct,t=o*M(.8,1.08);B.set(a.x+Math.cos(e)*t,M(.1,n.ringHeight*.6)*s,a.z+Math.sin(e)*t),z.position=B,z.radius=o*.16,z.direction=ut.set(Math.cos(e)*.55,1,Math.sin(e)*.55).normalize(),z.speed=n.smokeSpeed,z.speedVariance=.7,z.spread=.65,z.inherit=null,z.anchor=null,z.size=.9,z.sizeVariance=.5,z.life=n.smokeLifetime,z.lifeVariance=.4,z.spin=.4,z.tint=null,z.time=i,this.smoke.emit(c,z)}let l=Math.round(this.emberEmitter.tick(e,n.emberRate*t)*r.particleCount);if(l>0){let e=Math.random()*ct,t=o*M(.82,1.02);B.set(a.x+Math.cos(e)*t,M(.1,n.ringHeight)*s,a.z+Math.sin(e)*t),z.position=B,z.radius=o*.1,z.direction=ut.set(Math.cos(e)*.3,1,Math.sin(e)*.3).normalize(),z.speed=n.emberSpeed,z.speedVariance=.85,z.spread=.6,z.inherit=null,z.anchor=null,z.size=.07,z.sizeVariance=.6,z.life=n.emberLifetime,z.lifeVariance=.5,z.spin=0,z.tint=null,z.time=i,this.embers.emit(l,z)}let u=Math.round(this.updraftEmitter.tick(e,n.updraftRate*t)*r.particleCount);if(u>0){let e=Math.random()*ct,t=o*n.updraftInset*Math.sqrt(Math.random());B.set(a.x+Math.cos(e)*t,M(.05,.4),a.z+Math.sin(e)*t),z.position=B,z.radius=.1,z.direction=ut.set(0,1,0),z.speed=n.updraftSpeed,z.speedVariance=.5,z.spread=.18,z.inherit=null,z.anchor=pt.set(a.x,B.y,a.z),z.size=.09,z.sizeVariance=.7,z.life=n.updraftLifetime,z.lifeVariance=.45,z.spin=0,z.tint=null,z.time=i,this.updraft.emit(u,z),z.anchor=null}let d=this.scorchEmitter.tick(e,n.scorchRate*t);for(let e=0;e<d;e++){let e=Math.random()*ct,t=o*M(.7,1.05);B.set(a.x+Math.cos(e)*t,0,a.z+Math.sin(e)*t),this.ctx.decals.spawn(R.SCORCH,B,{radius:n.scorchRadius*M(.7,1.3),life:n.scorchLife,intensity:n.scorchIntensity,colorA:E(n.colorScorch),colorB:E(n.colorScorchEmber)})}let f=this.ringEmitter.tick(e,n.ringRate*t);for(let e=0;e<f;e++)this.ctx.decals.spawn(R.SHOCKWAVE,a,{radius:o*1.1,life:.8,width:.05,intensity:.5,colorA:E(n.colorShockA),colorB:E(n.colorShockB)})}onTravel(e){this._sync(1),this._updateSpikes(),this.position.y=.35,this._frontFx(e),this.ctx.shake.rumble(w.pyre.rumble*w.global.cameraShake,e)}onImpact(){let e=w.pyre,t=w.global,n=T.uTime.value;this._openTime=0,this._scheduleEruption(),this._centrePoint(B),B.y=.5,this._centrePoint(B),this.ctx.decals.spawn(R.SHOCKWAVE,B,{radius:e.shockRadius*t.explosionIntensity,life:.8,width:.05,intensity:1,colorA:E(e.colorShockA),colorB:E(e.colorShockB)}),this.ctx.decals.spawn(R.CRACK,B,{radius:this.radius*e.fractureSpread,life:e.scorchLife,width:e.fractureWidth,intensity:e.fractureIntensity,colorA:E(e.colorScorch),colorB:E(e.colorFracture)}),this.ctx.decals.spawn(R.SCORCH,B,{radius:this.radius*e.scorchSpread,life:e.scorchLife*1.4,intensity:e.scorchIntensity,colorA:E(e.colorScorch),colorB:E(e.colorScorchEmber)}),this._centrePoint(B).setY(.4),z.position=B,z.radius=this.radius*.5,z.direction=ut.set(0,1,0),z.speed=e.cinderSpeed*1.7,z.speedVariance=.8,z.spread=1,z.inherit=null,z.anchor=null,z.size=.14,z.sizeVariance=.8,z.life=e.cinderLifetime*1.3,z.lifeVariance=.5,z.spin=9,z.tint=null,z.time=n,this.cinders.emit(Math.round(e.burstCinders*t.particleCount),z),z.radius=this.radius*.8,z.speed=e.smokeSpeed*2.4,z.spread=1,z.size=1.3,z.life=e.smokeLifetime*1.3,z.spin=.6,this.smoke.emit(Math.round(e.burstSmoke*t.particleCount),z),z.radius=this.radius*.6,z.speed=e.emberSpeed*1.6,z.spread=.9,z.size=.09,z.life=e.emberLifetime*1.2,z.spin=0,this.embers.emit(Math.round(e.burstEmbers*t.particleCount),z),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),21),this.ctx.flash.trigger(E(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.5*t.explosionIntensity}onFade(e,t){let n=w.pyre;this._openTime+=e;let r=t<=1?1:1-N.inQuad(A(t-1));this._sync(r),this._updateSpikes(),this._centrePoint(this.position),this.position.y=n.ringHeight*A(n.lightHeight)*this._openAmount(),this._fieldFx(e,r*(t<=1?1:.35)),this.ctx.shake.rumble(n.holdShake*r*w.global.cameraShake,e)}onDestroy(){this._activeCount=0,this._drawn=0;for(let e=0;e<ot;e++)this.meshes[e].count=0;this.field.visible=!1,this.veil.visible=!1,this.haze.visible=!1}dispose(){for(let e of this.meshes)e.geometry.dispose(),e.dispose();this.material.dispose(),this.fieldGeometry.dispose(),this.fieldMaterial.dispose(),this.veilGeometry.dispose(),this.veilMaterial.dispose(),this.hazeGeometry.dispose(),this.hazeMaterial.dispose(),super.dispose()}},bt=12,xt=`
  attribute vec4 aShape;  // x length (m), y base radius (m), z lean A, w curl C
  attribute vec4 aWave;   // x amplitude, y phase, z twist, w frequency
  attribute vec4 aLife;   // x emerged 0..1, y strike flash, z seed, w sink (m)

  uniform float uTime;

  varying vec2  vUv;
  varying vec3  vWorld;
  varying vec3  vNormalW;
  varying vec3  vView;
  varying float vT;
  varying float vGirth;
  varying float vSeed;
  varying float vEmerge;
  varying float vFlash;

  float angleAt(float s) {
    return aShape.z * s +
           aShape.w * s * s +
           aWave.x * sin(s * aWave.w * 6.28318530718 + aWave.y) * s;
  }

  // Centreline offset at t, for a unit-length arm: x along the bend, y up.
  vec2 centreAt(float t) {
    float dt = t / float(${bt});
    float th = angleAt(0.0);
    vec2 prev = vec2(sin(th), cos(th));
    vec2 acc = vec2(0.0);
    for (int i = 1; i <= ${bt}; i++) {
      float s = dt * float(i);
      float a = angleAt(s);
      vec2 cur = vec2(sin(a), cos(a));
      acc += (prev + cur) * 0.5 * dt;
      prev = cur;
    }
    return acc;
  }

  void main() {
    vUv = uv;
    vT = position.y;
    vGirth = length(position.xz);
    vSeed = aLife.z;
    vEmerge = aLife.x;
    vFlash = aLife.y;

    float t = position.y;
    float th = angleAt(t);

    // The frame the cross-section is carried on. It is exact for a planar bend:
    // the tangent is the direction the integral was accumulating, the in-plane
    // normal is that tangent turned a quarter turn, and the binormal never
    // moves — which is why this needs no rotation-minimising pass.
    vec3 T = vec3(sin(th), cos(th), 0.0);
    vec3 N = vec3(cos(th), -sin(th), 0.0);
    vec3 B = vec3(0.0, 0.0, 1.0);

    // Roll the section around the tangent as it climbs, so the sucker face
    // turns with the arm instead of facing one fixed way up a curling limb.
    float roll = aWave.z * t;
    float cr = cos(roll);
    float sr = sin(roll);
    vec2 off = position.xz * aShape.y;
    vec2 rolled = vec2(off.x * cr - off.y * sr, off.x * sr + off.y * cr);
    vec2 nrm = vec2(normal.x * cr - normal.z * sr, normal.x * sr + normal.z * cr);

    vec2 spine = centreAt(t) * aShape.x;
    vec3 local = vec3(spine.x, spine.y - aLife.w, 0.0) + N * rolled.x + B * rolled.y;
    vec3 localN = normalize(N * nrm.x + T * normal.y + B * nrm.y);

    vec4 world;
    #ifdef USE_INSTANCING
      // The instance matrix is a translation and a yaw only — the length and the
      // thickness are attributes, not scales, precisely so the bend is not
      // squashed by an anisotropic transform on the way out. That also means it
      // is rigid, and the normal needs no inverse transpose.
      world = modelMatrix * instanceMatrix * vec4(local, 1.0);
      localN = mat3(instanceMatrix) * localN;
    #else
      world = modelMatrix * vec4(local, 1.0);
    #endif

    vWorld = world.xyz;
    vNormalW = normalize(mat3(modelMatrix) * localN);
    vView = cameraPosition - world.xyz;

    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,St=`
  uniform float uTime;
  uniform sampler2D uEnvMap;
  uniform vec3  uSunDir;

  uniform vec3  uColorSkin;
  uniform vec3  uColorDeep;
  uniform vec3  uColorBelly;
  uniform vec3  uColorFlush;
  uniform vec3  uColorBiolume;
  uniform vec3  uColorSucker;
  uniform vec3  uColorRim;

  uniform float uMottle;
  uniform float uMottleScale;
  uniform float uMottleWarp;
  uniform float uBellyBlend;
  uniform float uDepthShade;

  uniform float uChroma;
  uniform float uChromaScale;
  uniform float uChromaSpeed;
  uniform float uChromaSharp;
  uniform float uChromaWarp;

  uniform float uSuckers;
  uniform float uSuckerDensity;
  uniform float uSuckerSize;
  uniform float uSuckerSpan;
  uniform float uRowSpacing;
  uniform float uSuckerRelief;
  uniform float uSuckerGlow;
  uniform float uSuckerStart;

  uniform float uBiolume;
  uniform float uBiolumeScale;
  uniform float uBiolumeSpeed;
  uniform float uBiolumePulse;

  uniform float uSpecular;
  uniform float uGloss;
  uniform float uEnvIntensity;
  uniform float uRim;
  uniform float uRimPower;
  uniform float uTranslucency;

  uniform float uFrontRough;
  uniform float uFrontWidth;
  uniform float uFrontGlow;
  uniform float uFlashGain;

  uniform float uGlow;
  uniform float uOpacity;
  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying vec3  vWorld;
  varying vec3  vNormalW;
  varying vec3  vView;
  varying float vT;
  varying float vGirth;
  varying float vSeed;
  varying float vEmerge;
  varying float vFlash;

  ${O}
  ${F}

  #define TAU 6.28318530718
  #define PI 3.14159265359

  vec2 equirectUv(vec3 dir) {
    return vec2(atan(dir.z, dir.x) * 0.15915494 + 0.5,
                asin(clamp(dir.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vView);
    if (dot(N, V) < 0.0) N = -N;
    float ndv = clamp(dot(N, V), 0.0, 1.0);

    /* ---- how far out of the rift this arm has come ---- */
    // Identical construction to the Pyre Crown's combustion front, and for the
    // same reason: an arm that is *revealed* along its own length climbs out of
    // the ground, where an arm that is translated up slides out of a hole.
    float ragged = snoise01(vec3(vUv.x * 3.0, vT * 6.0, vSeed * 7.0)) * uFrontRough;
    float front = vEmerge * (1.0 + uFrontRough) - ragged;
    if (vT > front) discard;
    float breaching = smoothstep(front - uFrontWidth, front, vT) *
                      (1.0 - smoothstep(0.985, 1.0, vEmerge));

    /* ---- where we are on the arm ---- */
    float aw = vUv.x * TAU;
    if (aw > PI) aw -= TAU;              // -π..π, 0 on the sucker face
    vec2 dir = vec2(cos(aw), sin(aw));   // seam-free coordinate around the arm
    float ventral = 0.5 + 0.5 * cos(aw); // 1 underneath, 0 over the back

    /* ---- mottled skin ---- */
    vec3 mp = vec3(dir * 1.6, vT * uMottleScale + vSeed * 4.0);
    float warp = fbm3(mp * 0.7) * uMottleWarp;
    float mottle = mix(0.5, fbm4(mp + warp) * 0.5 + 0.5, uMottle);

    vec3 skin = mix(uColorDeep, uColorSkin, mottle);
    // Pale underneath, and paler still right on the sucker face.
    skin = mix(skin, uColorBelly, pow(ventral, 1.6) * uBellyBlend);
    // Dark where it leaves the rift: the base of the arm is still in the hole.
    skin *= mix(1.0 - uDepthShade, 1.0, smoothstep(0.0, 0.22, vT));

    /* ---- chromatophore waves running the length of it ---- */
    // Sped up by the strike flash, so an arm that has just hit the ground
    // visibly floods before it settles back.
    float speed = uChromaSpeed * (1.0 + vFlash * 2.5);
    float band = sin((vT * uChromaScale - uTime * speed + mottle * uChromaWarp) * TAU);
    float flush = pow(max(0.0, band), uChromaSharp) * uChroma * (0.35 + 0.65 * vFlash + 0.3);
    skin = mix(skin, uColorFlush, clamp(flush, 0.0, 1.0));

    /* ---- two staggered rows of suckers down the ventral face ---- */
    float cup = 0.0;
    float rim = 0.0;
    if (uSuckers > 0.001) {
      float across = aw / max(0.05, uRowSpacing);
      float rowIdx = floor(across) + 0.5;          // rows sit at ±0.5
      float fr = across - rowIdx;
      // Packed tighter toward the point, and staggered row against row — which
      // is what makes it read as an arm rather than as a strip of polka dots.
      float along = pow(vT, 0.8) * uSuckerDensity + rowIdx;
      float fs = fract(along) - 0.5;

      float dd = length(vec2(fs, fr)) * 2.0;
      // Wider where the arm is thick, so the rows shrink with the limb they
      // are sitting on instead of crawling to the point at full size.
      float size = uSuckerSize * clamp(0.55 + vGirth * 0.6, 0.35, 1.0);
      float mask = step(abs(rowIdx), 0.9) *                    // the two inner rows only
                   smoothstep(uSuckerSpan, uSuckerSpan * 0.4, abs(aw)) *
                   smoothstep(uSuckerStart, uSuckerStart + 0.06, vT) *
                   smoothstep(1.0, 0.86, vT) * uSuckers;

      cup = smoothstep(size, size - 0.22, dd) * mask;
      rim = (smoothstep(size, size - 0.14, dd) - smoothstep(size * 0.6, size * 0.6 - 0.18, dd)) * mask;
    }

    /* ---- shading ---- */
    vec3 L = -uSunDir;
    // The cups are relief, not paint: they take light out of the bowl and put a
    // lit lip around it. Cheaper than perturbing the normal and, on something
    // this curved, indistinguishable.
    float relief = 1.0 - cup * uSuckerRelief + rim * uSuckerRelief * 0.8;
    float lambert = clamp(dot(N, L), 0.0, 1.0);
    float wrap = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0); // soft terminator — flesh scatters
    float diffuse = (0.22 + 0.78 * mix(lambert, wrap * wrap, 0.6)) * relief;

    vec3 refl = reflect(-V, N);
    vec3 env = texture2D(uEnvMap, equirectUv(refl)).rgb * uEnvIntensity;
    vec3 H = normalize(L + V);
    float spec = pow(clamp(dot(N, H), 0.0, 1.0), uGloss) * uSpecular * relief;
    float fres = pow(1.0 - ndv, uRimPower);

    // Light coming through the thin end of the arm.
    float thin = smoothstep(0.45, 1.0, vT) * pow(clamp(dot(-N, L) * 0.5 + 0.5, 0.0, 1.0), 2.0);

    vec3 color = skin * diffuse;
    color += env * (0.25 + 0.75 * fres) * skin;
    color += vec3(spec);
    color += uColorRim * fres * uRim;
    color += uColorFlush * thin * uTranslucency;

    /* ---- what light it makes itself ---- */
    // Bioluminescence: veins crawling up the arm, and the sucker rims, which is
    // where a curling limb reads brightest — the inside of the curl is the side
    // that faces you across the ring.
    float veins = pow(max(0.0, snoise(vec3(dir * 2.2, vT * uBiolumeScale - uTime * uBiolumeSpeed + vSeed))), 3.0);
    float pulse = 1.0 + uBiolumePulse * sin(uTime * 2.1 + vSeed * 9.0 + vT * 3.0);
    float lume = (veins * 0.7 + rim * uSuckerGlow) * uBiolume * pulse;
    color += uColorBiolume * (lume + vFlash * uFlashGain * (0.35 + rim));
    color += uColorSucker * rim * 0.35;

    // The wet lip where the arm is still coming out of the ground.
    color += uColorBiolume * breaching * uFrontGlow;

    color *= uGlow;
    // Same Reinhard ceiling every other material here uses: the sliders keep
    // biting at the top without flattening the arm into a white cutout.
    color /= 1.0 + color * 0.16;

    float alpha = clamp(uOpacity, 0.0, 1.0);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`;function Ct(){let e=new o({transparent:!0,depthWrite:!0,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:{uTime:T.uTime,uEnvMap:T.uEnvMap,uGlobalGlow:T.uGlobalGlow,uSunDir:{value:new l(0,-1,0)},uColorSkin:{value:new c},uColorDeep:{value:new c},uColorBelly:{value:new c},uColorFlush:{value:new c},uColorBiolume:{value:new c},uColorSucker:{value:new c},uColorRim:{value:new c},uMottle:{value:.6},uMottleScale:{value:3.4},uMottleWarp:{value:.5},uBellyBlend:{value:.75},uDepthShade:{value:.55},uChroma:{value:.55},uChromaScale:{value:2.2},uChromaSpeed:{value:.5},uChromaSharp:{value:3},uChromaWarp:{value:.6},uSuckers:{value:1},uSuckerDensity:{value:26},uSuckerSize:{value:.66},uSuckerSpan:{value:.8},uRowSpacing:{value:.44},uSuckerRelief:{value:.6},uSuckerGlow:{value:1.1},uSuckerStart:{value:.05},uBiolume:{value:.9},uBiolumeScale:{value:2.4},uBiolumeSpeed:{value:.8},uBiolumePulse:{value:.35},uSpecular:{value:1.6},uGloss:{value:48},uEnvIntensity:{value:.5},uRim:{value:.7},uRimPower:{value:3},uTranslucency:{value:.45},uFrontRough:{value:.3},uFrontWidth:{value:.1},uFrontGlow:{value:2.2},uFlashGain:{value:1.6},uGlow:{value:1},uOpacity:{value:1}},vertexShader:xt,fragmentShader:St}),t=e.uniforms;return e.userData.sync=()=>{let e=w.kraken,n=w.global,r=w.environment;t.uColorSkin.value.copy(E(e.colorSkin)),t.uColorDeep.value.copy(E(e.colorSkinDeep)),t.uColorBelly.value.copy(E(e.colorBelly)),t.uColorFlush.value.copy(E(e.colorFlush)),t.uColorBiolume.value.copy(E(e.colorBiolume)),t.uColorSucker.value.copy(E(e.colorSucker)),t.uColorRim.value.copy(E(e.colorRim)),t.uMottle.value=e.mottle,t.uMottleScale.value=e.mottleScale*n.noiseFrequency,t.uMottleWarp.value=e.mottleWarp*n.noiseStrength,t.uBellyBlend.value=e.bellyBlend,t.uDepthShade.value=e.depthShade,t.uChroma.value=e.chroma*n.shaderIntensity,t.uChromaScale.value=e.chromaScale,t.uChromaSpeed.value=e.chromaSpeed*n.noiseSpeed,t.uChromaSharp.value=e.chromaSharp,t.uChromaWarp.value=e.chromaWarp*n.noiseStrength,t.uSuckers.value=e.suckers,t.uSuckerDensity.value=e.suckerDensity,t.uSuckerSize.value=e.suckerSize,t.uSuckerSpan.value=e.suckerSpan,t.uRowSpacing.value=e.suckerRows,t.uSuckerRelief.value=e.suckerRelief,t.uSuckerGlow.value=e.suckerGlow,t.uSuckerStart.value=e.suckerStart,t.uBiolume.value=e.biolume*n.shaderIntensity,t.uBiolumeScale.value=e.biolumeScale*n.noiseFrequency,t.uBiolumeSpeed.value=e.biolumeSpeed*n.noiseSpeed,t.uBiolumePulse.value=e.biolumePulse,t.uSpecular.value=e.specular,t.uGloss.value=Math.max(2,e.gloss),t.uEnvIntensity.value=e.envIntensity,t.uRim.value=e.rim*n.fresnel,t.uRimPower.value=e.rimPower,t.uTranslucency.value=e.translucency,t.uFrontRough.value=e.frontRough*n.noiseStrength,t.uFrontWidth.value=e.frontWidth,t.uFrontGlow.value=e.frontGlow,t.uFlashGain.value=e.strikeFlash,t.uGlow.value=e.glow*n.glow,t.uOpacity.value=e.opacity*n.opacity;let i=Math.cos(r.sunElevation);t.uSunDir.value.set(-Math.cos(r.sunAzimuth)*i,-Math.sin(r.sunElevation),-Math.sin(r.sunAzimuth)*i).normalize()},e.userData.sync(),e}var wt=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Tt=`
  uniform float uTime;
  uniform float uQuadSize;    // metres the quad covers, edge to edge
  uniform float uRadius;      // footprint radius, metres
  uniform float uBoundary;    // thickness of the band that is the edge
  uniform float uBoundaryGlow;
  uniform float uFill;
  uniform float uFalloff;
  uniform float uPlates;
  uniform float uCrackScale;
  uniform float uCrackWidth;
  uniform float uCracks;
  uniform float uSpiral;
  uniform float uSpiralArms;
  uniform float uSpiralTwist;
  uniform float uSpin;
  uniform float uWarp;
  uniform float uCrawl;
  uniform float uSparks;
  uniform float uSparkScale;
  uniform float uRings;
  uniform float uRingSpeed;
  uniform float uGlyphRing;
  uniform float uGlyphSeat;
  uniform float uGlyphTicks;
  uniform float uThroat;
  uniform float uThroatSize;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uOpen;        // 0..1 — how far the water has spread
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorWater;
  uniform vec3  uColorEdge;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}

  #define TAU 6.28318530718

  void main() {
    /* ---- uv → metres, measured from the centre of the footprint ---- */
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float d = length(p);

    float outer = uRadius + uBoundary * 0.4;
    float inner = max(0.01, uRadius - uBoundary * 0.6);

    float aa = fwidth(d) + 0.02;
    if (d > outer + aa * 4.0) discard;

    /* ---- how far the water has actually got ---- */
    vec2  bearing = d > 1e-4 ? p / d : vec2(1.0, 0.0);
    float tongues = 0.78 + 0.3 * snoise(vec3(bearing * 3.1, uSeed * 6.0));
    float reach   = uOpen * outer * tongues;
    float flooded = smoothstep(reach, reach - uBoundary * 1.6, d);
    if (flooded < 0.004) discard;

    float band = smoothstep(outer + aa, outer - aa, d) * smoothstep(inner - aa, inner + aa, d);
    float interior = smoothstep(inner + aa, inner - aa, d);
    float radial = clamp(d / inner, 0.0, 1.0);
    float ang = atan(p.y, p.x);

    /* ---- the maelstrom ---- */
    // Shearing the angle by the radius is the whole spiral: at the rim the arms
    // are nearly radial, and they wind tighter every metre they run inward.
    float warp = fbm3(vec3(p * 0.45, uTime * 0.2 + uSeed)) * uWarp;
    float phase = ang * uSpiralArms + (1.0 - radial) * uSpiralTwist * TAU - uTime * uSpin * TAU + warp;
    float arms = pow(0.5 + 0.5 * cos(phase), 3.0) * uSpiral * interior * (0.25 + 0.75 * radial);

    /* ---- the drowned crust, lit from between its plates ---- */
    vec2  cell  = voronoi2(p * uCrackScale + uSeed * 20.0);
    float seams = smoothstep(uCrackWidth, 0.0, cell.x) * uCracks;
    float plate = mix(0.28, 1.0, cell.y) * uPlates;

    /* ---- cold sparks drifting in the water ---- */
    float sparks = pow(max(0.0, snoise(vec3(p * uSparkScale, uSeed * 9.0 - uTime * uCrawl))), 7.0) *
                   uSparks * interior;

    /* ---- swell rings running back in toward the throat ---- */
    float ring = 0.5 + 0.5 * cos((radial * uRings - uTime * uRingSpeed) * TAU);
    ring = pow(ring, 8.0) * interior;

    /* ---- the summoning ring: a thin second boundary, ticked ---- */
    float seat = uGlyphSeat * uRadius;
    float ticks = mix(1.0, pow(0.5 + 0.5 * cos(ang * uGlyphTicks), 6.0), 0.85);
    float glyph = smoothstep(uBoundary * 0.22, 0.0, abs(d - seat)) * ticks * uGlyphRing;

    /* ---- the throat in the middle — the mouth, and the anvil ---- */
    float throat = smoothstep(uThroatSize * uRadius, 0.0, d) * uThroat;

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float body  = (interior * pow(radial, uFalloff) * uFill * plate + arms * 0.8) * breathe;
    float lines = (band * uBoundaryGlow + seams * interior + ring * 0.5 + glyph + throat + sparks) * breathe;

    float alpha = clamp(body + lines, 0.0, 1.0) * flooded * uFade * uOpacity;
    if (alpha < 0.004) discard;

    vec3 color = uColorWater * body + uColorEdge * lines;
    // The advancing lip is where the stone is actually giving way, so it stays
    // brighter than anything behind it while it travels.
    color += uColorEdge * smoothstep(uBoundary * 1.2, 0.0, abs(d - reach)) * 1.3 *
             step(0.02, uOpen) * step(uOpen, 0.985);

    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`;function Et(){let e=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uQuadSize:{value:12},uRadius:{value:4.6},uBoundary:{value:.5},uBoundaryGlow:{value:1.6},uFill:{value:.5},uFalloff:{value:1.2},uPlates:{value:.7},uCrackScale:{value:2.4},uCrackWidth:{value:.2},uCracks:{value:1.3},uSpiral:{value:.7},uSpiralArms:{value:3},uSpiralTwist:{value:.9},uSpin:{value:.12},uWarp:{value:.7},uCrawl:{value:.5},uSparks:{value:1.1},uSparkScale:{value:5},uRings:{value:3.2},uRingSpeed:{value:.6},uGlyphRing:{value:.9},uGlyphSeat:{value:.62},uGlyphTicks:{value:18},uThroat:{value:1.5},uThroatSize:{value:.3},uPulse:{value:.3},uPulseSpeed:{value:1.4},uOpen:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uColorWater:{value:new c(.05,.4,.5)},uColorEdge:{value:new c(.4,1,.9)}}),vertexShader:wt,fragmentShader:Tt});return e.userData.sync=t=>{let n=w.kraken,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uOpen.value=t.open,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uBoundary.value=n.fieldBoundary,i.uBoundaryGlow.value=n.fieldBoundaryGlow,i.uFill.value=n.fieldFill,i.uFalloff.value=n.fieldFalloff,i.uPlates.value=n.fieldPlates,i.uCrackScale.value=n.fieldCrackScale*r.noiseFrequency,i.uCrackWidth.value=n.fieldCrackWidth,i.uCracks.value=n.fieldCracks*r.shaderIntensity,i.uSpiral.value=n.fieldSpiral*r.shaderIntensity,i.uSpiralArms.value=Math.round(n.fieldSpiralArms),i.uSpiralTwist.value=n.fieldSpiralTwist,i.uSpin.value=n.fieldSpin,i.uWarp.value=n.fieldWarp*r.noiseStrength,i.uCrawl.value=n.fieldCrawl*r.noiseSpeed,i.uSparks.value=n.fieldSparks*r.shaderIntensity,i.uSparkScale.value=n.fieldSparkScale*r.noiseFrequency,i.uRings.value=n.fieldRings,i.uRingSpeed.value=n.fieldRingSpeed,i.uGlyphRing.value=n.fieldGlyphRing*r.shaderIntensity,i.uGlyphSeat.value=n.fieldGlyphSeat,i.uGlyphTicks.value=Math.round(n.fieldGlyphTicks),i.uThroat.value=n.fieldThroat,i.uThroatSize.value=n.fieldThroatSize,i.uPulse.value=n.fieldPulse,i.uPulseSpeed.value=n.fieldPulseSpeed,i.uOpacity.value=n.fieldOpacity*r.opacity,i.uColorWater.value.copy(E(n.colorField)),i.uColorEdge.value.copy(E(n.colorFieldEdge))},e}var Dt=`
  uniform float uTime;
  uniform float uLean;
  uniform float uBillow;
  uniform float uScale;
  uniform float uFlow;
  uniform float uSeed;

  varying vec2  vUv;
  varying vec3  vWorld;
  varying float vViewZ;

  ${O}

  void main() {
    vUv = uv;

    vec3 pos = position;
    vec2 outward = normalize(pos.xz + vec2(1e-5));

    // A negative uLean closes the curtain over the rift, which is what makes the
    // ring read as a mouth rather than as a fountain.
    pos.xz *= 1.0 + uLean * pow(clamp(uv.y, 0.0, 1.0), 1.4);

    float lobe = snoise(vec3(outward * uScale * 1.3, uTime * uFlow * 0.35 + uSeed));
    pos.xz += outward * lobe * uBillow * (0.3 + 0.7 * uv.y);

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorld = world.xyz;

    vec4 mv = viewMatrix * world;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Ot=`
  uniform float uTime;
  uniform float uScale;
  uniform float uStretch;
  uniform float uFlow;
  uniform float uSwirl;
  uniform float uErode;
  uniform float uFalloff;
  uniform float uSoftFade;
  uniform float uGlint;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorBrine;
  uniform vec3  uColorFoam;
  uniform vec3  uColorInk;
  uniform float uGlobalGlow;

  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec2  vUv;
  varying vec3  vWorld;
  varying float vViewZ;

  ${O}
  ${F}

  void main() {
    float up = clamp(vUv.y, 0.0, 1.0);

    // Sampled in world space so the curtain does not swim when the ring is
    // re-scaled. Dragged around the ring by uSwirl and settling downward with
    // uFlow — the opposite of the Pyre Crown's veil, which climbs.
    vec3 sp = vec3(vWorld.xz * uScale + uTime * uSwirl,
                   vWorld.y * uScale * uStretch + uTime * uFlow + uSeed * 7.0);
    float fil = ridged(sp, 4);

    float threshold = mix(0.42, 0.9, up * uErode);
    float sheet = smoothstep(threshold, threshold + 0.25, fil);

    float profile = pow(1.0 - up, uFalloff) * smoothstep(0.0, 0.08, up);

    float alpha = sheet * profile * uFade * uOpacity;
    if (alpha < 0.004) discard;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    // Ink at the floor where it is thickest, brine through the body, and foam
    // where the sheet tears — the bright fringe that gives spray its edge.
    float tear = smoothstep(0.35, 0.85, sheet);
    vec3 color = mix(uColorInk, uColorBrine, up * 0.7 + 0.3);
    color = mix(color, uColorFoam, tear * (0.35 + 0.65 * up));

    // Droplets catching the light as the sheet falls.
    float glint = pow(max(0.0, snoise(vec3(vWorld.xz * 6.0, vWorld.y * 3.0 - uTime * 2.0))), 8.0);
    color += uColorFoam * glint * uGlint;

    gl_FragColor = vec4(color * uGlobalGlow, clamp(alpha, 0.0, 1.0));
  }
`;function kt(){let e=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:D({uLean:{value:-.12},uBillow:{value:.35},uScale:{value:1.1},uStretch:{value:.6},uFlow:{value:.5},uSwirl:{value:.14},uErode:{value:.8},uFalloff:{value:1.3},uSoftFade:{value:1.6},uGlint:{value:.8},uSeed:{value:0},uFade:{value:1},uOpacity:{value:.6},uColorBrine:{value:new c(.12,.3,.36)},uColorFoam:{value:new c(.75,.95,1)},uColorInk:{value:new c(.03,.05,.08)}}),vertexShader:Dt,fragmentShader:Ot});return e.userData.sync=t=>{let n=w.kraken,r=w.global,i=e.uniforms;i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uLean.value=n.veilLean,i.uBillow.value=n.veilBillow,i.uScale.value=n.veilScale*r.noiseFrequency,i.uStretch.value=n.veilStretch,i.uFlow.value=n.veilFlow*r.noiseSpeed,i.uSwirl.value=n.veilSwirl*r.noiseSpeed,i.uErode.value=n.veilErode,i.uFalloff.value=n.veilFalloff,i.uSoftFade.value=n.veilSoftFade,i.uGlint.value=n.veilGlint*r.glow,i.uOpacity.value=n.veil*r.opacity,i.uColorBrine.value.copy(E(n.colorVeil)),i.uColorFoam.value.copy(E(n.colorVeilFoam)),i.uColorInk.value.copy(E(n.colorVeilInk))},e}var At=26,jt=Object.freeze({ARM:0,WHIP:1}),Mt=2,Nt=Math.PI*2,Pt=Object.freeze({ARM:0,WHIP:1}),V={},H=new l,Ft=new l,It=new l,Lt=new l,Rt=new l(0,1,0),zt=new d;function Bt(e,t){let n=e-t;return Math.atan2(Math.sin(n),Math.cos(n))}var Vt=class extends Se{constructor(e){super(`kraken`,e)}createShaders(){this.material=Ct(),this._shapeKey=``,this.meshes=[],this.shapeAttributes=[],this.waveAttributes=[],this.lifeAttributes=[];for(let e=0;e<Mt;e++){let t=this._buildGeometry(e),n=new _(new Float32Array(At*4),4),r=new _(new Float32Array(At*4),4),i=new _(new Float32Array(At*4),4);t.setAttribute(`aShape`,n),t.setAttribute(`aWave`,r),t.setAttribute(`aLife`,i);let a=new p(t,this.material,At);a.castShadow=!1,a.receiveShadow=!1,a.frustumCulled=!1,a.count=0,a.layers.set(k.WORLD),a.renderOrder=2,this.group.add(a),this.meshes.push(a),this.shapeAttributes.push(n),this.waveAttributes.push(r),this.lifeAttributes.push(i)}this.fieldGeometry=new v(1,1,1,1).rotateX(-Math.PI/2),this.fieldMaterial=Et(),this.field=new r(this.fieldGeometry,this.fieldMaterial),this.field.name=`AbyssField`,this.field.layers.set(k.VFX),this.field.renderOrder=7,this.field.frustumCulled=!1,this.field.visible=!1,this.group.add(this.field),this.veilGeometry=new e(1,1,1,64,10,!0),this.veilMaterial=kt(),this.veil=new r(this.veilGeometry,this.veilMaterial),this.veil.name=`BrineVeil`,this.veil.layers.set(k.VFX),this.veil.renderOrder=9,this.veil.frustumCulled=!1,this.veil.visible=!1,this.group.add(this.veil),this.records=[];for(let e=0;e<At;e++)this.records.push({role:Pt.ARM,slot:0,angle:0,splay:0,seatJitter:0,lengthJitter:0,thickJitter:0,turnJitter:0,twistJitter:0,wavePhase:0,waveJitter:0,cyclePhase:0,stagger:0,breached:!1,lastStrike:-1});this._activeCount=0,this._drawn=0,this._seed=0,this._openTime=0,this._entryAngle=0,this._slickDistance=0,this._finaleFired=!1,this._state={centre:new l},this._fieldState={radius:1,quadSize:1,open:0,fade:1,seed:0},this._veilState={fade:1,seed:0},this._pose={lean:0,curl:0,wave:0,twist:0,flash:0,squash:1},this._strike={time:0,finale:!1,wind:1}}_buildGeometry(e){let t=w.kraken,n=e===jt.WHIP;return Be({seed:3.7+e*17.3,rings:Math.round(t.rings),sides:Math.round(t.sides),taper:n?t.taper*.35:t.taper,swell:n?1+(t.swell-1)*.4:t.swell,swellAt:t.swellAt,roughness:t.armRoughness,flatten:t.flatten})}_syncGeometry(){let e=w.kraken,t=`${Math.round(e.rings)}|${Math.round(e.sides)}|${e.taper.toFixed(3)}|${e.swell.toFixed(3)}|${e.swellAt.toFixed(3)}|${e.armRoughness.toFixed(3)}|${e.flatten.toFixed(3)}`;if(t!==this._shapeKey){this._shapeKey=t;for(let e=0;e<Mt;e++){let t=this.meshes[e],n=t.geometry,r=this._buildGeometry(e);r.setAttribute(`aShape`,this.shapeAttributes[e]),r.setAttribute(`aWave`,this.waveAttributes[e]),r.setAttribute(`aLife`,this.lifeAttributes[e]),t.geometry=r,n.dispose()}}}createParticles(){let e=this.ctx.particles;this.ink=e.get(`kraken.ink`,{capacity:3600,shape:I.SMOKE,additive:!1,curl:!0,softFade:1.1}),this.ink.uniforms.uDrag.value=1.9,this.ink.uniforms.uEndSize.value=4,this.ink.uniforms.uSizeIn.value=.1,this.ink.uniforms.uFadeIn.value=.1,this.ink.uniforms.uFadeOut.value=.35,this.spray=e.get(`kraken.spray`,{capacity:3600,shape:I.SOFT,additive:!1,lit:!0,curl:!0,softFade:.3}),this.spray.uniforms.uDrag.value=.7,this.spray.uniforms.uEndSize.value=.55,this.spray.uniforms.uSizeIn.value=.06,this.spray.uniforms.uFadeOut.value=.45,this.debris=e.get(`kraken.debris`,{capacity:2600,shape:I.CHIP,additive:!1,lit:!0,softFade:.25}),this.debris.uniforms.uDrag.value=.15,this.debris.uniforms.uEndSize.value=.75,this.debris.uniforms.uFadeOut.value=.75,this.motes=e.get(`kraken.motes`,{capacity:2600,shape:I.SOFT,additive:!0,swirl:!0,curl:!0,softFade:.5}),this.motes.uniforms.uDrag.value=2.6,this.motes.uniforms.uEndSize.value=.5,this.motes.uniforms.uSizeIn.value=.1,this.motes.uniforms.uFadeIn.value=.18,this.motes.uniforms.uFadeOut.value=.5,this.inkEmitter=new L,this.sprayEmitter=new L,this.moteEmitter=new L,this.slickEmitter=new L,this.rippleEmitter=new L}get instanceCount(){return this._drawn}get impactDuration(){return Math.max(.6,w.kraken.lifetime*w.global.lifetime)}get fadeDuration(){let e=w.kraken;return Math.max(.2,e.withdrawDelay+e.withdrawTime+e.withdrawStagger)}get radius(){return Math.max(.05,w.kraken.zoneRadius)}lightShimmer(){let e=this.age;return .82+.18*Math.sin(e*1.7)*Math.sin(e*.9)+.04*Math.sin(e*11.3)}_centrePoint(e){return this.pointAt(1,e).setY(0)}_handPoint(e){let t=w.kraken;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_openAmount(){let e=Math.max(.02,w.kraken.openTime);return N.outCubic(A(this._openTime/e))}_closeAmount(){if(this.phase!==P.FADE)return 0;let e=w.kraken.withdrawDelay*.5;return A((this.fadeTime-e)/Math.max(.05,this.fadeDuration-e))}_seatRadius(e,t){let n=this.radius;return e.role===Pt.ARM?n*(t.ringSeat+e.seatJitter*t.ringScatter):n*(t.whipSeat+e.seatJitter*t.whipScatter)}_bendBearing(e,t){return e.angle+Math.PI+e.splay*t.splay}_armLength(e,t){let n=this.radius*(Math.PI/2)*t.reach,r=e.role===Pt.ARM?1:t.whipLength;return Math.max(.2,n*r*(1+e.lengthJitter*t.lengthJitter*w.global.randomness))}_armThickness(e,t){let n=e.role===Pt.ARM?1:t.whipThickness;return Math.max(.01,t.thickness*n*(1+e.thickJitter*t.thicknessJitter*w.global.randomness))}_strikeTurn(e,t){return t.strikeTurn*(1+Math.abs(e.turnJitter)*t.turnJitter)}_strikePoint(e,t,n){let r=this._state.centre,i=this._seatRadius(e,t),a=this._bendBearing(e,t),o=this._armLength(e,t),s=Math.max(.05,this._strikeTurn(e,t)),c=o*(1-Math.cos(s))/s,l=o*Math.sin(s)/s;return n.set(r.x+Math.cos(e.angle)*i+Math.cos(a)*c,Math.max(0,l),r.z+Math.sin(e.angle)*i+Math.sin(a)*c)}onSpawn(){let e=w.kraken;this.inkEmitter.reset(),this.sprayEmitter.reset(),this.moteEmitter.reset(),this.slickEmitter.reset(),this.rippleEmitter.reset(),this._slickDistance=0,this._openTime=0,this._finaleFired=!1,this._seed=Math.random()*100,this._entryAngle=Math.atan2(-this.direction.z,-this.direction.x);let t=Math.max(.05,e.density),n=Math.max(1,Math.round(e.armCount*t)),r=Math.max(0,Math.round(e.whipCount*t)),i=Math.min(At,n+r),a=Math.min(n,i);this._activeCount=i;let o=[0,0];for(let e=0;e<i;e++){let t=this.records[e],n=e<a;t.role=n?Pt.ARM:Pt.WHIP;let r=n?jt.ARM:jt.WHIP;t.slot=o[r]++;let s=n?a:Math.max(1,i-a);t.angle=((n?e:e-a)+(n?0:.5)+M(-.3,.3))/s*Nt,t.splay=M(-1,1),t.seatJitter=M(-1,1),t.lengthJitter=M(-1,1),t.thickJitter=M(-1,1),t.turnJitter=M(-1,1),t.twistJitter=M(-1,1),t.waveJitter=M(-1,1),t.wavePhase=Math.random()*Nt,t.cyclePhase=Math.random(),t.stagger=Math.random(),t.breached=!1,t.lastStrike=-1}for(let e=i;e<At;e++)this.records[e].lastStrike=-1;for(let e=0;e<Mt;e++)this.meshes[e].count=0;this._drawn=0,this.field.visible=!1,this.veil.visible=!1,this._sync(1),this._muzzleFx()}_armDelay(e,t){let n=Math.abs(Bt(e.angle,this._entryAngle))/Math.PI,r=e.role===Pt.ARM?0:t.whipDelay;return n*t.sweepTime+e.stagger*t.stagger+r}_cyclePeriod(e,t){let n=e.role===Pt.ARM?1:t.whipPeriod;return Math.max(.25,t.smashPeriod*n)}_cycleFit(e,t){let n=e.rearTime+e.strikeTime+e.holdTime+e.peelTime;return n>1e-4?Math.min(1,t/n):1}_strikeTime(e,t,n,r){let i=this._strike,a=this._cyclePeriod(e,t),o=this._cycleFit(t,a),s=Math.max(.05,t.riseTime),c=(t.holdTime+t.peelTime)*o,l=(t.rearTime+t.strikeTime)*o,u=s+l+e.cyclePhase*a*A(t.cycleScatter),d=this.impactDuration-t.finaleLead-r;if(d>0){let e=Math.floor((d-c-l-u)/a),t=e>=0?u+e*a+c:s;if(n>=t)return i.time=d,i.finale=!0,i.wind=A(Math.max(.02,d-t)/Math.max(.02,l)),i}if(n<u)i.time=u;else{let e=u+Math.floor((n-u)/a)*a;i.time=n<e+c?e:e+a}return i.finale=!1,i.wind=1,i}_solvePose(e,t,n,r,i,a){let o=this._pose,s=t.waveIdle*(1+e.waveJitter*.4);if(r<1){let n=N.outCubic(r);return o.lean=j(t.coilLean,t.idleLean,n),o.curl=j(t.coilCurl,t.idleCurl,n),o.wave=j(t.waveCoil,s,n),o.twist=t.twist*(1+e.twistJitter*.5)*j(1.6,1,n),o.flash=0,o.squash=j(1.35,1,n),o}o.twist=t.twist*(1+e.twistJitter*.5),o.squash=1,o.flash=0;let c=(t.rearTime+t.strikeTime)*i*a,l=Math.max(.02,Math.min(t.strikeTime*i,c*.6)),u=Math.max(.02,c-l),d=Math.max(.02,t.holdTime*i),f=Math.max(.02,t.peelTime*i),p=this._strikeTurn(e,t);if(n<-(u+l))o.lean=t.idleLean,o.curl=t.idleCurl,o.wave=s;else if(n<-l){let e=N.outCubic(A((n+u+l)/u));o.lean=j(t.idleLean,t.rearLean,e),o.curl=j(t.idleCurl,t.rearCurl,e),o.wave=j(s,t.waveRear,e)}else if(n<0){let e=A(1+n/l),r=e*e;o.lean=j(t.rearLean,p,r),o.curl=j(t.rearCurl,0,r),o.wave=j(t.waveRear,t.waveStrike,r),o.squash=1+r*t.strikeSquash}else if(n<d){let e=A(n/d),r=Math.exp(-e*5)*Math.sin(n*t.settleSpeed)*t.settle;o.lean=p,o.curl=r,o.wave=t.waveStrike,o.flash=1-N.outQuad(e),o.squash=1+t.strikeSquash*(1-e)*.6}else{let e=N.inOutCubic(A((n-d)/f));o.lean=j(p,t.idleLean,e),o.curl=j(0,t.idleCurl,e),o.wave=j(t.waveStrike,s,e)}return o}_updateArms(){let e=w.kraken,t=[0,0],n=this._openTime,r=Math.max(.05,e.riseTime),i=this.phase===P.FADE;for(let a=0;a<this._activeCount;a++){let o=this.records[a],s=o.role===Pt.ARM?jt.ARM:jt.WHIP,c=o.slot;t[s]=Math.max(t[s],c+1);let l=this._armDelay(o,e),u=n-l,d=this._cycleFit(e,this._cyclePeriod(o,e));if(u<0){zt.position.set(0,-999,0),zt.quaternion.identity(),zt.updateMatrix(),this.meshes[s].setMatrixAt(c,zt.matrix),this._parkAttributes(s,c);continue}let f=A(u/r),p=this._strikeTime(o,e,u,l),m=p.time,h=p.finale,g=u-m,_=this._solvePose(o,e,g,f,d,p.wind);g>=0&&o.lastStrike!==m&&f>=1&&(o.lastStrike=m,this._strikePoint(o,e,It),this._smashFx(o,e,It,h)),!o.breached&&f>.15&&(o.breached=!0,this._breachFx(o,e));let v=0;if(i){let t=e.withdrawDelay+o.stagger*e.withdrawStagger;v=N.inOutCubic(A((this.fadeTime-t)/Math.max(.05,e.withdrawTime)))}let y=this._armLength(o,e)*(1-v*.96),b=f*(1-v*.15),x=this._armThickness(o,e)*_.squash*(1-v*.3),S=this._seatRadius(o,e),C=this._bendBearing(o,e),ee=this._state.centre;zt.position.set(ee.x+Math.cos(o.angle)*S,0,ee.z+Math.sin(o.angle)*S),zt.quaternion.setFromAxisAngle(Rt,-C),zt.updateMatrix(),this.meshes[s].setMatrixAt(c,zt.matrix);let te=v*e.withdrawSink;this._writeAttributes(s,c,o,_,y,x,b,te)}this._drawn=0;for(let e=0;e<Mt;e++)this.meshes[e].count=t[e],this.meshes[e].instanceMatrix.needsUpdate=!0,this.shapeAttributes[e].needsUpdate=!0,this.waveAttributes[e].needsUpdate=!0,this.lifeAttributes[e].needsUpdate=!0,this._drawn+=t[e]}_writeAttributes(e,t,n,r,i,a,o,s){let c=w.kraken,l=t*4,u=this.shapeAttributes[e].array;u[l+0]=i,u[l+1]=a,u[l+2]=r.lean,u[l+3]=r.curl;let d=this.waveAttributes[e].array;d[l+0]=r.wave,d[l+1]=n.wavePhase-this.age*c.waveSpeed*Nt,d[l+2]=r.twist,d[l+3]=Math.max(.1,c.waveFreq*(1+n.waveJitter*.25));let f=this.lifeAttributes[e].array;f[l+0]=o,f[l+1]=r.flash,f[l+2]=n.wavePhase*1.7+n.cyclePhase*3.3,f[l+3]=s}_parkAttributes(e,t){let n=t*4,r=this.shapeAttributes[e].array,i=this.waveAttributes[e].array,a=this.lifeAttributes[e].array;for(let e=0;e<4;e++)r[n+e]=0,i[n+e]=0,a[n+e]=0;i[n+3]=1}_sync(e){let t=w.kraken,n=w.global,r=this.phase===P.TRAVEL;this._centrePoint(this._state.centre),this._syncGeometry(),this.material.userData.sync();let i=this._state.centre,a=this.radius,o=r?0:this._openAmount(),s=this._closeAmount(),c=o*(1-s),l=this._fieldState;l.radius=a,l.quadSize=(a+t.fieldBoundary+.8)*2,l.open=c,l.fade=e,l.seed=this._seed,this.fieldMaterial.userData.sync(l),this.field.visible=!r&&c>.002&&e>.002,this.field.position.set(i.x,t.fieldHeight,i.z),this.field.scale.set(l.quadSize,1,l.quadSize);let u=Math.max(.05,t.veilHeight*N.outCubic(o)),d=this._veilState;d.fade=e*(1-s),d.seed=this._seed,this.veilMaterial.userData.sync(d),this.veil.visible=!r&&t.veil>.001&&o>.02&&d.fade>.004,this.veil.position.set(i.x,u*.5,i.z),this.veil.scale.set(a*t.veilRadius,u,a*t.veilRadius),this.veil.rotation.y=this._seed+this.age*t.veilSpin*Nt,this.ink.setGradient(E(t.colorInkA),E(t.colorInkB),E(t.colorInkC),E(t.colorInkD)),this.ink.uniforms.uGravity.value.set(0,t.inkRise,0),this.ink.uniforms.uSizeScale.value=t.inkSize*n.particleSize,this.ink.uniforms.uLifeScale.value=t.inkLifetime*.5*n.particleLifetime,this.ink.uniforms.uSpeedScale.value=t.inkSpeed*n.particleSpeed,this.ink.uniforms.uOpacity.value=t.inkOpacity*n.opacity,this.ink.uniforms.uTurbulence.value=t.inkTurbulence*n.turbulence,this.spray.setGradient(E(t.colorSprayA),E(t.colorSprayB),E(t.colorSprayC),E(t.colorSprayD)),this.spray.uniforms.uGravity.value.set(0,t.sprayGravity,0),this.spray.uniforms.uSizeScale.value=t.spraySize*n.particleSize*7,this.spray.uniforms.uLifeScale.value=t.sprayLifetime*.5*n.particleLifetime,this.spray.uniforms.uSpeedScale.value=n.particleSpeed,this.spray.uniforms.uOpacity.value=t.sprayOpacity*n.opacity,this.spray.uniforms.uTurbulence.value=t.sprayTurbulence*n.turbulence,this.debris.setGradient(E(t.colorDebrisA),E(t.colorDebrisB),E(t.colorDebrisC),E(t.colorDebrisD)),this.debris.uniforms.uGravity.value.set(0,t.debrisGravity,0),this.debris.uniforms.uSizeScale.value=t.debrisSize*n.particleSize*7,this.debris.uniforms.uLifeScale.value=n.particleLifetime,this.debris.uniforms.uSpeedScale.value=n.particleSpeed,this.debris.uniforms.uOpacity.value=n.opacity,this.motes.setGradient(E(t.colorMoteA),E(t.colorMoteB),E(t.colorMoteC),E(t.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,t.moteDrift,0),this.motes.uniforms.uSizeScale.value=t.moteSize*n.particleSize*7,this.motes.uniforms.uLifeScale.value=t.moteLifetime*.5*n.particleLifetime,this.motes.uniforms.uSpeedScale.value=n.particleSpeed,this.motes.uniforms.uOpacity.value=n.opacity,this.motes.uniforms.uGlow.value=t.moteGlow*n.glow,this.motes.uniforms.uSwirl.value=t.moteSwirl,this.motes.uniforms.uSwirlExpand.value=t.moteExpand,this.motes.uniforms.uTurbulence.value=t.moteTurbulence*n.turbulence}_muzzleFx(){let e=w.kraken,t=w.global;this._handPoint(H),V.position=H,V.radius=.2,V.direction=Ft.copy(this.direction).multiplyScalar(.8).setY(.3).normalize(),V.speed=e.sprayFxSpeed*.9,V.speedVariance=.8,V.spread=.85,V.inherit=null,V.anchor=null,V.size=.1,V.sizeVariance=.7,V.life=e.sprayLifetime*.7,V.lifeVariance=.5,V.spin=0,V.tint=null,V.time=T.uTime.value,this.spray.emit(Math.round(26*t.particleCount),V),V.speed=e.inkSpeed*1.2,V.spread=.9,V.size=.5,V.life=e.inkLifetime*.5,V.spin=.4,this.ink.emit(Math.round(10*t.particleCount),V),this.ctx.flash.trigger(E(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.4*t.explosionIntensity}_frontFx(e){let t=w.kraken,n=w.global,r=T.uTime.value,i=Math.round(this.inkEmitter.tick(e,t.inkRate*.35)*n.particleCount);i>0&&(V.position=H.copy(this.position).setY(.12),V.radius=.5,V.direction=Ft.set(0,1,0),V.speed=t.inkSpeed*.7,V.speedVariance=.7,V.spread=.95,V.inherit=null,V.anchor=null,V.size=.6,V.sizeVariance=.5,V.life=t.inkLifetime*.6,V.lifeVariance=.4,V.spin=.4,V.tint=null,V.time=r,this.ink.emit(i,V));let a=Math.round(this.sprayEmitter.tick(e,t.sprayRate*.5)*n.particleCount);a>0&&(V.position=H.copy(this.position).setY(.2),V.radius=.45,V.direction=Ft.set(0,1,0),V.speed=t.sprayFxSpeed*.8,V.speedVariance=.8,V.spread=.8,V.size=.07,V.sizeVariance=.6,V.life=t.sprayLifetime*.7,V.lifeVariance=.5,V.spin=0,V.time=r,this.spray.emit(a,V));let o=1/Math.max(.05,t.trailSlickRate);for(;this.front-this._slickDistance>=o;){this._slickDistance+=o;let e=A(this._slickDistance/this.length);this.pointAt(e,H),H.x+=this.side.x*M(-.9,.9),H.z+=this.side.z*M(-.9,.9),this.ctx.decals.spawn(R.FOAM,H,{radius:t.trailSlickRadius*M(.6,1.15),life:t.slickLife*.7,intensity:t.slickIntensity,colorA:E(t.colorSlick),colorB:E(t.colorFoam)})}}_breachFx(e,t){let n=w.global,r=T.uTime.value,i=this._state.centre,a=this._seatRadius(e,t);H.set(i.x+Math.cos(e.angle)*a,.1,i.z+Math.sin(e.angle)*a),V.position=H,V.radius=this._armThickness(e,t)*1.6,V.direction=Ft.set(Math.cos(e.angle)*.5,1,Math.sin(e.angle)*.5).normalize(),V.speed=t.sprayFxSpeed,V.speedVariance=.7,V.spread=.7,V.inherit=null,V.anchor=null,V.size=.09,V.sizeVariance=.7,V.life=t.sprayLifetime,V.lifeVariance=.45,V.spin=0,V.tint=null,V.time=r,this.spray.emit(Math.round(t.breachSpray*n.particleCount),V),V.direction=Ft.set(0,1,0),V.speed=t.inkSpeed*.8,V.spread=.9,V.size=.55,V.sizeVariance=.5,V.life=t.inkLifetime*.8,V.spin=.4,this.ink.emit(Math.round(t.breachInk*n.particleCount),V),e.role===Pt.ARM&&(V.direction=Ft.set(Math.cos(e.angle)*.8,1,Math.sin(e.angle)*.8).normalize(),V.speed=t.debrisSpeed*.7,V.spread=.6,V.size=.09,V.life=t.debrisLifetime,V.spin=8,this.debris.emit(Math.round(t.breachDebris*n.particleCount),V),H.y=0,this.ctx.decals.spawn(R.RIPPLE,H,{radius:this.radius*.35,life:.9,width:.1,intensity:.8,colorA:E(t.colorRippleA),colorB:E(t.colorRippleB)}))}_smashFx(e,t,n,r){let i=w.global,a=T.uTime.value,o=e.role===Pt.ARM,s=(o?1:t.whipPower)*(r?t.finalePower:1);H.copy(n).setY(.05),this.ctx.decals.spawn(R.SHOCKWAVE,H,{radius:this.radius*t.smashShock*s,life:.7,width:.05,intensity:.9*s,colorA:E(t.colorShockA),colorB:E(t.colorShockB)}),(o||r)&&this.ctx.decals.spawn(R.DUSTRING,H,{radius:this.radius*t.smashDust*s,life:.9,intensity:.7,colorA:E(t.colorDust),colorB:E(t.colorFoam)}),V.position=H,V.radius=.35*s,V.direction=Ft.set(0,1,0),V.speed=t.debrisSpeed*s,V.speedVariance=.8,V.spread=1,V.inherit=null,V.anchor=null,V.size=.11,V.sizeVariance=.8,V.life=t.debrisLifetime,V.lifeVariance=.5,V.spin=10,V.tint=null,V.time=a,this.debris.emit(Math.round(t.smashDebris*s*i.particleCount),V),V.radius=.5*s,V.direction=Ft.set(0,.35,0).normalize(),V.speed=t.sprayFxSpeed*1.8*s,V.speedVariance=.7,V.spread=1,V.size=.1,V.life=t.sprayLifetime,V.spin=0,this.spray.emit(Math.round(t.smashSpray*s*i.particleCount),V),V.radius=.6*s,V.direction=Ft.set(0,1,0),V.speed=t.inkSpeed*1.4,V.spread=1,V.size=.8,V.life=t.inkLifetime,V.spin=.5,this.ink.emit(Math.round(t.smashInk*s*i.particleCount),V),this.ctx.shake.add(t.smashShake*s*i.explosionIntensity*i.cameraShake,1/Math.max(.1,t.smashShakeDecay),26),this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.5*s*i.explosionIntensity),r&&(this._finaleFired||(this._finaleFired=!0,this.ctx.flash.trigger(E(t.colorFlash),t.finaleFlash*i.explosionIntensity),this._centrePoint(H),this.ctx.decals.spawn(R.SHOCKWAVE,H,{radius:t.finaleShock*i.explosionIntensity,life:.9,width:.06,intensity:1,colorA:E(t.colorShockA),colorB:E(t.colorShockB)})))}_fieldFx(e,t){let n=w.kraken,r=w.global,i=T.uTime.value,a=this._state.centre,o=this.radius,s=this._openAmount(),c=Math.round(this.inkEmitter.tick(e,n.inkRate*t)*r.particleCount);if(c>0){let e=Math.random()*Nt,t=o*M(.85,1.1);H.set(a.x+Math.cos(e)*t,M(.05,.5)*s,a.z+Math.sin(e)*t),V.position=H,V.radius=o*.14,V.direction=Ft.set(Math.cos(e)*1.4,.5,Math.sin(e)*1.4).normalize(),V.speed=n.inkSpeed,V.speedVariance=.7,V.spread=.6,V.inherit=null,V.anchor=null,V.size=.95,V.sizeVariance=.5,V.life=n.inkLifetime,V.lifeVariance=.4,V.spin=.35,V.tint=null,V.time=i,this.ink.emit(c,V)}let l=Math.round(this.sprayEmitter.tick(e,n.sprayRate*t)*r.particleCount);if(l>0){let e=Math.random()*Nt,t=o*M(.8,1.02);H.set(a.x+Math.cos(e)*t,M(.3,Math.max(.4,n.thickness*8))*s,a.z+Math.sin(e)*t),V.position=H,V.radius=o*.12,V.direction=Ft.set(Math.cos(e)*.4,-.6,Math.sin(e)*.4).normalize(),V.speed=n.sprayFxSpeed*.5,V.speedVariance=.8,V.spread=.5,V.inherit=null,V.anchor=null,V.size=.06,V.sizeVariance=.6,V.life=n.sprayLifetime*.8,V.lifeVariance=.5,V.spin=0,V.tint=null,V.time=i,this.spray.emit(l,V)}let u=Math.round(this.moteEmitter.tick(e,n.moteRate*t)*r.particleCount);if(u>0){let e=Math.random()*Nt,t=o*n.moteInset*Math.sqrt(Math.random());H.set(a.x+Math.cos(e)*t,M(.1,n.moteSeat),a.z+Math.sin(e)*t),V.position=H,V.radius=.15,V.direction=Ft.set(0,1,0),V.speed=n.moteSpeed,V.speedVariance=.7,V.spread=.6,V.inherit=null,V.anchor=Lt.set(a.x,H.y,a.z),V.size=.08,V.sizeVariance=.8,V.life=n.moteLifetime,V.lifeVariance=.45,V.spin=0,V.tint=null,V.time=i,this.motes.emit(u,V),V.anchor=null}let d=this.slickEmitter.tick(e,n.slickRate*t);for(let e=0;e<d;e++){let e=Math.random()*Nt,t=o*M(.75,1.1);H.set(a.x+Math.cos(e)*t,0,a.z+Math.sin(e)*t),this.ctx.decals.spawn(R.FOAM,H,{radius:n.slickRadius*M(.7,1.3),life:n.slickLife,intensity:n.slickIntensity,colorA:E(n.colorSlick),colorB:E(n.colorFoam)})}let f=this.rippleEmitter.tick(e,n.rippleRate*t);for(let e=0;e<f;e++)this.ctx.decals.spawn(R.RIPPLE,a,{radius:o*1.15,life:1.1,width:.07,intensity:.55,colorA:E(n.colorRippleA),colorB:E(n.colorRippleB)})}onTravel(e){this._sync(1),this._updateArms(),this.position.y=.3,this._frontFx(e),this.ctx.shake.rumble(w.kraken.rumble*w.global.cameraShake,e)}onImpact(){let e=w.kraken,t=w.global,n=T.uTime.value;this._openTime=0,this._centrePoint(H),this.ctx.decals.spawn(R.SHOCKWAVE,H,{radius:e.tearShock*t.explosionIntensity,life:.8,width:.05,intensity:1,colorA:E(e.colorShockA),colorB:E(e.colorShockB)}),this.ctx.decals.spawn(R.SCORCH,H,{radius:this.radius*e.slickSpread,life:e.slickLife*1.4,intensity:e.slickIntensity,colorA:E(e.colorDrowned),colorB:E(e.colorFieldEdge)}),this._centrePoint(H).setY(.35),V.position=H,V.radius=this.radius*.55,V.direction=Ft.set(0,1,0),V.speed=e.sprayFxSpeed*1.6,V.speedVariance=.8,V.spread=1,V.inherit=null,V.anchor=null,V.size=.12,V.sizeVariance=.8,V.life=e.sprayLifetime*1.2,V.lifeVariance=.5,V.spin=0,V.tint=null,V.time=n,this.spray.emit(Math.round(e.tearSpray*t.particleCount),V),V.radius=this.radius*.75,V.speed=e.inkSpeed*2,V.spread=1,V.size=1.2,V.life=e.inkLifetime*1.3,V.spin=.5,this.ink.emit(Math.round(e.tearInk*t.particleCount),V),V.radius=this.radius*.6,V.speed=e.debrisSpeed*1.1,V.spread=.9,V.size=.1,V.life=e.debrisLifetime*1.2,V.spin=9,this.debris.emit(Math.round(e.tearDebris*t.particleCount),V),this.ctx.shake.add(e.tearShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),19),this.ctx.flash.trigger(E(e.colorFlash),e.tearFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.2*t.explosionIntensity}onFade(e,t){let n=w.kraken;this._openTime+=e;let r=t<=1?1:1-N.inQuad(A(t-1));this._sync(r),this._updateArms(),this._centrePoint(this.position),this.position.y=n.lightHeight,this._fieldFx(e,r*(t<=1?1:.4)),this.ctx.shake.rumble(n.holdShake*r*w.global.cameraShake,e)}onDestroy(){this._activeCount=0,this._drawn=0;for(let e=0;e<Mt;e++)this.meshes[e].count=0;this.field.visible=!1,this.veil.visible=!1}dispose(){for(let e of this.meshes)e.geometry.dispose(),e.dispose();this.material.dispose(),this.fieldGeometry.dispose(),this.fieldMaterial.dispose(),this.veilGeometry.dispose(),this.veilMaterial.dispose(),super.dispose()}},Ht=`
  // Pointy-top hex grid in 2D. The two candidate cells are offset by (0.5, 0.5)
  // so the half-step lands exactly on the alternation, and whichever centre is
  // closer wins. The cell-centre output is what the rest of the shader uses
  // for paneling.
  vec4 hexCell(vec2 p) {
    vec2 s = vec2(1.7320508, 1.0); // sqrt(3), 1
    vec2 a = mod(p, s) - s * 0.5;
    vec2 b = mod(p + s * 0.5, s) - s * 0.5;
    vec2 gA = floor(p / s) * s + s * 0.5;
    vec2 gB = floor((p + s * 0.5) / s) * s;
    float dA = dot(a, a);
    float dB = dot(b, b);
    if (dA < dB) return vec4(a, gA);
    return vec4(b, gB);
  }
`,Ut=`
  varying vec3 vPosLocal;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying vec2 vSpherical;

  void main() {
    vPosLocal = position;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vViewDir = normalize(cameraPosition - wp.xyz);

    // A pair of stable spherical coordinates from the local position. The y
    // axis is the pole, so atan(x, z) is a clean longitude and the latitude
    // is derived from y — the seam sits at the back, which is fine for a
    // sphere you can orbit around.
    vSpherical = vec2(atan(position.x, position.z), position.y);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Wt=`
  #define PI  3.141592653589793
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uFade;
  uniform float uPulse;

  uniform float uRadius;

  uniform sampler2D uEnvMap;
  uniform float uEnvIntensity;
  uniform float uEnvRoughness;
  uniform float uReflectivity;
  uniform float uFresnelPower;
  uniform float uSpecular;
  uniform float uSpecSharp;
  uniform float uShellDiffuse;
  uniform float uShellRipple;
  uniform vec3  uLightDir;

  uniform float uPlasmaScale;
  uniform float uPlasmaSpeed;
  uniform float uPlasmaIntensity;
  uniform float uPlasmaCore;
  uniform float uPlasmaWarp;

  uniform float uHexScale;
  uniform float uHexWidth;
  uniform float uHexIntensity;
  uniform float uHexPulse;

  uniform float uArcScale;
  uniform float uArcSpeed;
  uniform float uArcCrawl;
  uniform float uArcWidth;
  uniform float uArcGlowWidth;
  uniform float uArcIntensity;
  uniform float uArcFlicker;
  uniform float uArcRestrike;
  uniform float uArcWarp;
  uniform float uArcCharge;

  uniform float uRimPower;
  uniform float uRimIntensity;
  uniform float uRimWidth;
  uniform float uGlowPower;
  uniform float uGlowIntensity;

  uniform float uDistortion;
  uniform float uOpacity;
  uniform float uGlow;
  uniform vec3  uColorShell;
  uniform vec3  uColorDeep;
  uniform vec3  uColorCore;
  uniform vec3  uColorInner;
  uniform vec3  uColorMid;
  uniform vec3  uColorOuter;
  uniform vec3  uColorEdge;
  uniform vec3  uColorArcCore;
  uniform vec3  uColorArcGlow;
  uniform vec3  uColorHex;
  uniform vec3  uColorPulse;

  varying vec3 vPosLocal;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying vec2 vSpherical;

  ${O}
  ${F}
  ${Ht}
  
  vec2 equirectUv(vec3 dir) {
    return vec2(atan(dir.z, dir.x) * 0.15915494 + 0.5,
                asin(clamp(dir.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  }

  vec3 sampleEnv(vec3 dir, float rough) {
    dir = normalize(dir);
    vec3 c = texture2D(uEnvMap, equirectUv(dir)).rgb;
    if (rough > 0.002) {
      vec3 t1 = normalize(cross(dir, vec3(0.0, 1.0, 0.0) + vec3(1e-3)));
      vec3 t2 = cross(dir, t1);
      float s = rough * 0.5;
      c += texture2D(uEnvMap, equirectUv(dir + t1 * s)).rgb;
      c += texture2D(uEnvMap, equirectUv(dir - t1 * s)).rgb;
      c += texture2D(uEnvMap, equirectUv(dir + t2 * s)).rgb;
      c += texture2D(uEnvMap, equirectUv(dir - t2 * s)).rgb;
      c *= 0.2;
    }
    return c;
  }

  /**
   * Bend the normal by the gradient of an fbm field, so the mirror image
   * ripples the way it does over a charged skin. Two extra taps in a tangent
   * frame built from the normal — the sphere carries no tangent attribute.
   */
  vec3 rippleNormal(vec3 N, vec3 p, float scale, float amp) {
    if (amp < 1e-3) return N;
    vec3 t1 = normalize(cross(N, vec3(0.0, 1.0, 0.0) + vec3(1e-3)));
    vec3 t2 = cross(N, t1);
    float e = 0.18;
    float h0 = fbm3(p * scale);
    float h1 = fbm3((p + t1 * e) * scale);
    float h2 = fbm3((p + t2 * e) * scale);
    vec3 grad = (t1 * (h1 - h0) + t2 * (h2 - h0)) / e;
    return normalize(N - grad * amp);
  }


  /**
   * The surface discharge — the flat electricity crawling over the black skin.
   *
   * A ridged multifractal is a field whose *spines* are sharp lines, so slicing
   * a narrow band off the top of it gives a forked filament net; thresholding a
   * plain fbm the way the old molten veins did gives soft blobs instead, which
   * is why they read as lava rather than as current. The domain warp is what
   * buckles those spines into the wandering, branching path a discharge takes
   * across a surface — without it the field reads as marble.
   *
   * Re-rolling the sample point on the strike index is what makes the net
   * *re-strike* rather than drift: past a beat the whole pattern is a different
   * one, which the eye reads as a flash.
   *
   * Returns (core, glow): the thin white-hot filament, and the wider coloured
   * bleed around it.
   */
  vec2 surfaceArcs(vec3 p, float strike) {
    float t = uTime * uArcSpeed;
    vec3 w = vec3(
      snoise(p * 0.85 + vec3(0.0, t, strike * 5.1)),
      snoise(p * 0.85 + vec3(13.7, 4.1, 9.3) + strike * 2.3),
      snoise(p * 0.85 + vec3(31.1, 17.5, 5.2) - t * 0.5)
    ) * uArcWarp;

    vec3 q = p + w + vec3(strike * 7.31, t * uArcCrawl, strike * 3.7);
    // ridged() sums four octaves at 0.5, 0.25, 0.125 and 0.0625, so it tops
    // out at 0.9375. Normalising puts a spine at 1.0, which lets both widths
    // below be read straight off the slider as a fraction of the field.
    float r = ridged(q, 4) * 1.0666667;

    float core = smoothstep(1.0 - max(uArcWidth, 1e-3), 1.0, r);
    float glow = smoothstep(1.0 - max(uArcWidth + uArcGlowWidth, 2e-3), 1.0, r);
    return vec2(core, glow);
  }

  void main() {
    vec3 Ng = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    float pt = uTime * uPlasmaSpeed;
    float strike = floor(uTime * max(uArcRestrike, 0.01));

    /* --- 1. the rippled surface --- */
    vec3 N = rippleNormal(Ng, vPosLocal + vec3(0.0, pt * 0.35, 0.0), uShellRipple, uDistortion);
    // Fresnel on the *geometric* normal — feeding the rippled one in here
    // makes the silhouette crawl, which reads as a wobbling outline.
    float ndv = clamp(dot(Ng, V), 0.0, 1.0);
    float fres = pow(1.0 - ndv, max(uFresnelPower, 0.05));

    /* --- 2. the discharge on the skin --- */
    vec2 arc = surfaceArcs(vPosLocal * uArcScale, strike);
    // A slow, coarse mask that keeps whole regions of the ball quiet, so the
    // net looks like current finding a path rather than a texture wrapped
    // uniformly around a sphere. It drifts and re-rolls with the strike, so
    // the live patch moves.
    float chargeField = fbm3(vPosLocal * uArcScale * 0.22 +
                             vec3(strike * 2.7, uTime * uArcSpeed * 0.35, 0.0)) * 0.5 + 0.5;
    float charge = mix(1.0, smoothstep(0.34, 0.72, chargeField), clamp(uArcCharge, 0.0, 1.0));
    // Quantised stutter: lightning gutters, it does not breathe.
    float stutter = 1.0 - uArcFlicker * hash11(floor(uTime * 34.0) + strike * 0.7 + floor(vPosLocal.y * 6.0));
    arc *= charge * stutter;

    /* --- a faint charge bleeding through the shell --- */
    vec3 warpP = vPosLocal * uPlasmaScale + vec3(0.0, pt, 0.0);
    vec3 warp = vec3(
      snoise(warpP),
      snoise(warpP + vec3(13.7, 4.1, 9.3)),
      snoise(warpP + vec3(31.1, 17.5, 5.2))
    ) * uPlasmaWarp;
    float field = fbm4(vPosLocal * uPlasmaScale + warp + vec3(0.0, pt, 0.0)) * 0.5 + 0.5;
    float sub = pow(field, max(uPlasmaCore, 0.05));

    /* --- 3. the room --- */
    vec3 refl = reflect(-V, N);
    vec3 env = sampleEnv(refl, uEnvRoughness) * uEnvIntensity;
    // Schlick: uReflectivity head-on, driven to a full mirror at the limb. The
    // filament cores are the one thing that suppresses it — a channel that is
    // actively conducting is not a mirror.
    float reflAmt = mix(clamp(uReflectivity, 0.0, 1.0), 1.0, fres) * (1.0 - arc.x * 0.55);

    /* --- 4. the key highlight --- */
    vec3 L = normalize(uLightDir);
    float spec = pow(max(dot(refl, L), 0.0), max(uSpecSharp, 1.0)) * uSpecular;
    float diff = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0);

    /* --- the optional hex paneling --- */
    float hexLayer = 0.0;
    if (uHexIntensity > 1e-3 || uHexPulse > 1e-3) {
      vec2 hexUV = vec2(vSpherical.x * uRadius, vSpherical.y * uRadius * 1.6) * uHexScale;
      vec4 hex = hexCell(hexUV);
      float edge = 1.0 - smoothstep(0.0, uHexWidth, length(hex.xy));
      float panelHash = hash11(dot(hex.zw, vec2(12.3, 7.7)));
      float panelBreath = 0.5 + 0.5 * sin(uTime * 1.7 + panelHash * TAU);
      hexLayer = edge * (uHexIntensity * (0.4 + 0.6 * panelBreath) + uHexPulse * uPulse);
    }

    /* --- 5. the Fresnel light --- */
    // Two terms with different falloffs, each on its own power so the halo and
    // the edge can be shaped independently — sharing uFresnelPower with the
    // reflection above would tie the silhouette's look to how mirrored the
    // limb is. The wide one is the atmosphere the corona shell used to fake,
    // and because it is a function of the *body's* own normal it stays glued
    // to the silhouette instead of floating around it. The tight one is the
    // hard edge on the outline itself.
    float wide = pow(1.0 - ndv, max(uGlowPower, 0.05));
    float rimF = pow(1.0 - ndv, max(uRimPower, 0.05));
    float rimBand = smoothstep(1.0 - uRimWidth, 1.0, rimF + 0.2);

    /* --- assemble --- */
    // The shell: near black, lit only enough to hold a form where neither the
    // room nor the discharge is doing the work. Everything bright on this ball
    // is added on top of this.
    vec3 col = mix(uColorDeep, uColorShell, diff) * (0.25 + uShellDiffuse * diff);
    col += uColorMid * sub * uPlasmaIntensity * 0.12;

    // The room, and the glint off it.
    col += env * reflAmt;
    col += uColorCore * spec * reflAmt;

    // Panels, when they are switched on.
    col += uColorHex * hexLayer;

    // The discharge: a coloured bleed, then the white-hot filament on top of
    // it. The core is deliberately several times the glow — a thin line that
    // clips to white through the bloom is what reads as current.
    col += uColorArcGlow * arc.y * uArcIntensity;
    col += uColorArcCore * arc.x * uArcIntensity * 2.4;

    // The Fresnel light, and a lift where the discharge runs out to the limb.
    col += uColorOuter * wide * uGlowIntensity;
    col += uColorEdge * rimBand * uRimIntensity;
    col += uColorInner * fres * arc.y * uRimIntensity * 0.5;

    // Pulse: pushes the hot side toward white and lifts the whole ball.
    col = mix(col, uColorPulse, uPulse * 0.3);
    col *= 1.0 + uPulse * 0.7;
    col *= uGlow;

    // Soft ceiling. The room's HDR, the glint and the discharge all stack, and
    // the bloom downstream is happier with a rolloff than with a hard clamp:
    // this leaves anything under ~1 alone and asymptotes at 1/0.08.
    col /= 1.0 + col * 0.08;

    // Solid. The ball is an object, not a volume — the transparency the old
    // body leaned on is most of what made it read as smoke.
    float alpha = uOpacity * uFade;
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,Gt=`
  varying vec2 vLocal;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    // Metres from the disc's own centre. The geometry is a unit plane with the
    // -90° X rotation baked into its attributes, so its local coordinates are
    // (x, 0, z) spanning ±0.5 — position.xy is a degenerate axis, and a raw
    // local radius is in unit-plane space while every radius uniform below is
    // in metres. Going through the model matrix gives both a real second axis
    // and the scale, so uPlatformRadius and the ring spacing finally mean what
    // they say.
    vLocal = wp.xz - vec2(modelMatrix[3].x, modelMatrix[3].z);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Kt=`
  #define PI  3.141592653589793
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uFade;
  uniform float uPulse;
  uniform float uShellRadius;
  uniform float uPlatformRadius;

  uniform float uRingCount;
  uniform float uRingWidth;
  uniform float uRingGlow;
  uniform float uRingPulse;
  uniform float uInnerGlow;
  uniform float uInnerRadius;
  uniform float uHexScale;
  uniform float uHexIntensity;
  uniform float uPulseFrequency;

  uniform float uOpacity;
  uniform float uGlow;
  uniform vec3  uColorRing;
  uniform vec3  uColorInner;
  uniform vec3  uColorEdge;
  uniform vec3  uColorHex;
  uniform vec3  uColorDeep;

  varying vec2 vLocal;

  ${O}
  ${F}
  ${Ht}

  void main() {
    vec2 p = vLocal;
    float r = length(p);
    if (r > uPlatformRadius) discard;
    float a = atan(p.y, p.x);
    float rn = r / max(uPlatformRadius, 0.01);

    /* --- concentric rings --- */
    float rings = 0.0;
    for (int i = 0; i < 16; i++) {
      if (float(i) >= uRingCount) break;
      float t = (float(i) + 0.5) / uRingCount;
      float ringR = t * uPlatformRadius;
      float d = abs(r - ringR);
      rings = max(rings, 1.0 - smoothstep(0.0, uRingWidth, d));
    }
    // Radar sweep — a single arc that crawls around the disc.
    float sweep = smoothstep(0.06, 0.0, abs(mod(a - uTime * 0.5, TAU) - PI)) * 0.6;

    /* --- the hot inner band, directly under the sphere --- */
    float inner = 1.0 - smoothstep(uInnerRadius * 0.4, uInnerRadius, r);
    inner *= mix(0.7, 1.0, uPulse * uRingPulse + 0.5);

    /* --- hex grain --- */
    vec2 hexUV = p * uHexScale;
    vec4 hex = hexCell(hexUV);
    float hexEdge = 1.0 - smoothstep(0.0, 0.06, length(hex.xy));
    float hexHash = hash11(dot(hex.zw, vec2(7.13, 113.17)));
    float hexBreath = 0.5 + 0.5 * sin(uTime * 1.3 + hexHash * TAU);
    float hexLayer = hexEdge * uHexIntensity * (0.3 + 0.7 * hexBreath);

    /* --- pulse rings travelling outward --- */
    float pulse = 0.0;
    float pTime = uTime * uPulseFrequency;
    for (int i = 0; i < 3; i++) {
      float phase = fract(pTime - float(i) * 0.33);
      float pr = phase * uPlatformRadius;
      float pd = abs(r - pr);
      pulse += (1.0 - phase) * (1.0 - smoothstep(0.0, 0.15, pd));
    }

    /* --- assembly --- */
    vec3 col = uColorDeep * 0.4;
    col += uColorRing * rings * uRingGlow;
    col += uColorRing * sweep * 0.4;
    col += uColorInner * inner * uInnerGlow;
    col += uColorEdge * inner * 1.4;
    col += uColorHex * hexLayer * 0.6;
    col += uColorEdge * pulse * 0.7;

    // Fade out toward the rim of the disc.
    float edgeFade = 1.0 - smoothstep(uPlatformRadius * 0.85, uPlatformRadius, r);
    float alpha = (rings * 0.4 + hexLayer * 0.3 + inner * 0.9 + pulse * 0.5) * edgeFade * uOpacity * uFade;
    if (alpha < 0.003) discard;

    col *= uGlow;
    gl_FragColor = vec4(col, alpha);
  }
`;function qt(){let e=new o({transparent:!0,depthWrite:!0,depthTest:!0,blending:2,side:0,toneMapped:!1,uniforms:D({uSeed:{value:0},uFade:{value:1},uPulse:{value:0},uRadius:{value:1},uEnvMap:T.uEnvMap,uEnvIntensity:{value:1.15},uEnvRoughness:{value:.08},uReflectivity:{value:.55},uFresnelPower:{value:2.6},uSpecular:{value:3.4},uSpecSharp:{value:220},uShellDiffuse:{value:.3},uShellRipple:{value:3},uPlasmaScale:{value:2.4},uPlasmaSpeed:{value:.45},uPlasmaIntensity:{value:.5},uPlasmaCore:{value:2.2},uPlasmaWarp:{value:.5},uHexScale:{value:6},uHexWidth:{value:.18},uHexIntensity:{value:0},uHexPulse:{value:0},uArcScale:{value:3.2},uArcSpeed:{value:.6},uArcCrawl:{value:.5},uArcWidth:{value:.07},uArcGlowWidth:{value:.16},uArcIntensity:{value:1.6},uArcFlicker:{value:.35},uArcRestrike:{value:5},uArcWarp:{value:.6},uArcCharge:{value:.7},uRimPower:{value:2.6},uRimIntensity:{value:2.2},uRimWidth:{value:.45},uGlowPower:{value:4},uGlowIntensity:{value:1.6},uDistortion:{value:.12},uOpacity:{value:1},uGlow:{value:1.2},uColorShell:{value:new c(.05,.04,.045)},uColorDeep:{value:new c(.012,.008,.01)},uColorCore:{value:new c(1,.97,.85)},uColorInner:{value:new c(1,.82,.4)},uColorMid:{value:new c(1,.45,.12)},uColorOuter:{value:new c(1,.25,.06)},uColorEdge:{value:new c(1,.15,.03)},uColorArcCore:{value:new c(1,1,.95)},uColorArcGlow:{value:new c(1,.55,.1)},uColorHex:{value:new c(1,.65,.2)},uColorPulse:{value:new c(1,1,.92)}}),vertexShader:Ut,fragmentShader:Wt});return e.userData.sync=t=>{let n=w.electrical,r=w.global,i=e.uniforms;i.uSeed.value=t.seed,i.uFade.value=t.fade,i.uPulse.value=t.pulse,i.uRadius.value=t.sphereRadius,i.uEnvIntensity.value=n.envIntensity*r.shaderIntensity,i.uEnvRoughness.value=n.envRoughness,i.uReflectivity.value=n.reflectivity,i.uFresnelPower.value=n.fresnelPower,i.uSpecular.value=n.specular*r.shaderIntensity,i.uSpecSharp.value=n.specSharp,i.uShellDiffuse.value=n.shellDiffuse,i.uShellRipple.value=n.shellRipple*r.noiseFrequency,i.uPlasmaScale.value=n.plasmaScale*r.noiseFrequency,i.uPlasmaSpeed.value=n.plasmaSpeed*r.noiseSpeed,i.uPlasmaIntensity.value=n.plasmaIntensity*r.shaderIntensity,i.uPlasmaCore.value=n.plasmaCore,i.uPlasmaWarp.value=n.plasmaWarp*r.noiseStrength,i.uHexScale.value=n.hexScale,i.uHexWidth.value=n.hexWidth,i.uHexIntensity.value=n.hexIntensity*r.shaderIntensity,i.uHexPulse.value=n.hexPulse,i.uArcScale.value=n.surfaceArcScale*r.noiseFrequency,i.uArcSpeed.value=n.surfaceArcSpeed*r.noiseSpeed,i.uArcCrawl.value=n.surfaceArcCrawl,i.uArcWidth.value=n.surfaceArcWidth,i.uArcGlowWidth.value=n.surfaceArcGlowWidth,i.uArcIntensity.value=n.surfaceArcIntensity*r.shaderIntensity,i.uArcFlicker.value=n.surfaceArcFlicker,i.uArcRestrike.value=n.surfaceArcRestrike,i.uArcWarp.value=n.surfaceArcWarp*r.noiseStrength,i.uArcCharge.value=n.surfaceArcCharge,i.uRimPower.value=n.rimPower,i.uRimIntensity.value=n.rimIntensity*r.shaderIntensity,i.uRimWidth.value=n.rimWidth,i.uGlowPower.value=n.fresnelGlowPower,i.uGlowIntensity.value=n.fresnelGlow*r.shaderIntensity,i.uDistortion.value=n.distortion,i.uOpacity.value=n.opacity*r.opacity,i.uGlow.value=n.glow*r.glow*r.shaderIntensity,e.depthWrite=i.uOpacity.value*t.fade>.5,i.uColorShell.value.copy(E(n.colorShell)),i.uColorDeep.value.copy(E(n.colorDeep)),i.uColorCore.value.copy(E(n.colorCore)),i.uColorInner.value.copy(E(n.colorInner)),i.uColorMid.value.copy(E(n.colorMid)),i.uColorOuter.value.copy(E(n.colorOuter)),i.uColorEdge.value.copy(E(n.colorEdge)),i.uColorArcCore.value.copy(E(n.colorSurfaceArcCore)),i.uColorArcGlow.value.copy(E(n.colorSurfaceArcGlow)),i.uColorHex.value.copy(E(n.colorHex)),i.uColorPulse.value.copy(E(n.colorPulse))},e}function Jt(){let e=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uTime:{value:0},uFade:{value:1},uPulse:{value:0},uShellRadius:{value:1},uPlatformRadius:{value:6},uRingCount:{value:8},uRingWidth:{value:.08},uRingGlow:{value:.8},uRingPulse:{value:.5},uInnerGlow:{value:1},uInnerRadius:{value:1.2},uHexScale:{value:4},uHexIntensity:{value:.4},uPulseFrequency:{value:.7},uOpacity:{value:1},uGlow:{value:1.2},uColorRing:{value:new c(1,.55,.15)},uColorInner:{value:new c(1,.4,.1)},uColorEdge:{value:new c(1,.15,.03)},uColorHex:{value:new c(1,.5,.15)},uColorDeep:{value:new c(.08,.02,.01)}}),vertexShader:Gt,fragmentShader:Kt});return e.userData.sync=t=>{let n=w.electrical,r=w.global,i=e.uniforms;i.uFade.value=t.fade,i.uPulse.value=t.pulse,i.uShellRadius.value=t.shellRadius,i.uPlatformRadius.value=n.platformRadius,i.uRingCount.value=Math.min(16,Math.max(0,Math.round(n.platformRings))),i.uRingWidth.value=n.platformRingWidth,i.uRingGlow.value=n.platformRingGlow*r.shaderIntensity,i.uRingPulse.value=n.pulseStrength,i.uInnerGlow.value=n.platformInnerGlow*r.shaderIntensity,i.uInnerRadius.value=t.shellRadius+n.platformInnerPad,i.uHexScale.value=n.platformHexScale,i.uHexIntensity.value=n.platformHexIntensity*r.shaderIntensity,i.uPulseFrequency.value=n.pulseFrequency,i.uOpacity.value=n.platformOpacity*r.opacity,i.uGlow.value=n.platformGlow*r.glow,i.uColorRing.value.copy(E(n.colorPlatformRing)),i.uColorInner.value.copy(E(n.colorPlatformInner)),i.uColorEdge.value.copy(E(n.colorEdge)),i.uColorHex.value.copy(E(n.colorPlatformHex)),i.uColorDeep.value.copy(E(n.colorPlatformDeep))},e}var Yt=Object.freeze({CORE:0,GLOW:1}),Xt=`
  #define PI  3.141592653589793
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uFade;
  uniform float uPulse;
  uniform vec3  uCenter;
  uniform float uSphereRadius;
  uniform float uArcCount;
  uniform float uArcLength;
  uniform float uArcJitter;
  uniform float uEscape;
  uniform float uCurl;
  uniform float uReach;
  uniform float uUpBias;
  uniform float uStrandVariance;

  uniform float uJitter;
  uniform float uJitterScale;
  uniform float uOctaves;
  uniform float uJitterFalloff;
  uniform float uCrawl;
  uniform float uPinch;
  uniform float uConverge;

  uniform float uWidth;
  uniform float uWidthTip;
  uniform float uWidthScale;
  uniform float uCoreWidth;
  uniform float uFlickerSpeed;
  uniform float uStrandFlash;
  uniform float uBranchFraction;
  uniform float uRate;
  uniform float uLife;
  uniform float uBow;

  attribute float aStrand;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vLive;
  varying float vFlash;
  varying float vViewZ;

  ${O}

  /** Linear value noise — sharp corners, no smoothstep. */
  float vnoise(float x, float seed) {
    float i = floor(x);
    float f = x - i;
    return mix(hash11(i + seed), hash11(i + 1.0 + seed), f) * 2.0 - 1.0;
  }

  vec2 kink(float t, float seed, float span) {
    vec2 o = vec2(0.0);
    float amp = 1.0;
    float freq = max(uJitterScale, 0.01) * span;
    float scroll = uTime * uCrawl;
    for (int i = 0; i < 5; i++) {
      float on = step(float(i), uOctaves - 1.0);
      o.x += on * amp * vnoise(t * freq + scroll, seed + 13.0 * float(i));
      o.y += on * amp * vnoise(t * freq + scroll * 1.17, seed + 71.3 + 13.0 * float(i));
      amp *= uJitterFalloff;
      freq *= 2.0;
      scroll *= 1.63;
    }
    return o;
  }

  void main() {
    float t = position.x;
    float side = position.y;
    vT = t;
    vSide = side;

    /* --- this strand's own clock and shape --- */
    float strand = aStrand;
    float phase = hash11(strand * 3.71 + uSeed * 0.13);
    float cycle = uTime * max(uRate, 0.01) + phase;
    float strike = floor(cycle);
    float k = fract(cycle);
    float seed = hash11(strand * 7.13 + strike * 3.77 + uSeed) * 97.0;

    // Lit for the front of the cycle, dark after — the corona is constantly
    // re-striking, not breathing.
    float life = clamp(uLife, 0.02, 1.0);
    vLive = smoothstep(0.0, 0.06 * life, k) * (1.0 - smoothstep(life * 0.5, life, k));
    // Pulse adds a layer of brightness on top.
    vLive = clamp(vLive * (1.0 + uPulse * 1.5), 0.0, 1.5);

    /* --- endpoints --- */
    // Random direction on the unit sphere. Two unit random pairs, normalised
    // — the input uniform is just an index and the clock.
    vec3 dir = vec3(
      hash11(seed + 1.1) * 2.0 - 1.0,
      hash11(seed + 2.3) * 2.0 - 1.0,
      hash11(seed + 3.7) * 2.0 - 1.0
    );
    dir.y = dir.y * (1.0 - uUpBias) + uUpBias;
    dir = length(dir) > 1e-4 ? normalize(dir) : vec3(0.0, 1.0, 0.0);

    // Per-strand length variance: most arcs are short, a few are dramatic.
    float len = uArcLength * mix(0.4, 1.0, hash11(seed + 4.1) * uStrandVariance + (1.0 - uStrandVariance) * 0.5);

    // Branch: a fraction of strands are demoted to short secondary arcs.
    bool branch = hash11(seed + 5.5) < uBranchFraction;
    if (branch) len *= 0.45;

    // Origin: a point on the sphere surface, slightly displaced by the noise
    // so it does not sit at the exact equator.
    vec3 origin = uCenter + dir * (uSphereRadius * uEscape);
    // Target: along the same direction, with a small lateral wander so the
    // longest arcs do not all point exactly outward.
    vec3 wander = vec3(
      hash11(seed + 6.1) * 2.0 - 1.0,
      hash11(seed + 7.3) * 2.0 - 1.0,
      hash11(seed + 8.7) * 2.0 - 1.0
    ) * uArcJitter;
    vec3 axisEnd = origin + dir * len;
    vec3 target = axisEnd + wander * len * 0.2;

    // The bolt also bends in flight: a perpendicular sway driven by fbm, so
    // the path is not a straight line.
    float midAmount = uCurl * len;
    vec3 mid = mix(origin, target, 0.5);
    vec3 perp = normalize(cross(dir, vec3(0.0, 1.0, 0.0) + vec3(0.001)));
    mid += perp * sin(uTime * 3.0 + strand) * midAmount * 0.4;
    mid += dir * cos(uTime * 2.0 + strand * 0.7) * midAmount * 0.2;

    /* --- frame the kinks live in --- */
    vec3 delta = target - origin;
    float span = max(length(delta), 0.01);
    vec3 axis = delta / span;
    vec3 n1 = perp - axis * dot(perp, axis);
    n1 = length(n1) > 1e-4 ? normalize(n1) : normalize(cross(axis, vec3(0.0, 1.0, 0.0)));
    vec3 n2 = normalize(cross(axis, n1));

    /* --- kinks and bow --- */
    float pinch = max(uPinch, 1e-3);
    float ends = smoothstep(0.0, pinch, t) * smoothstep(0.0, pinch, 1.0 - t);
    vec2 offset = kink(t, seed, span) * uJitter * ends;

    // Bow the mid-span out away from the sphere, scaled by reach.
    vec3 bow = dir * uBow * 0.4;

    vec3 here = mix(origin, target, t) + bow * sin(t * PI) + mid * 0.0;
    here += n1 * offset.x + n2 * offset.y;

    // Tangent by finite difference.
    float step_ = 0.025;
    float ahead = t + step_;
    float flip = 1.0;
    if (ahead > 1.0) { ahead = t - step_; flip = -1.0; }
    vec3 next = mix(origin, target, ahead) + bow * sin(ahead * PI) +
                n1 * kink(ahead, seed, span).x * uJitter * smoothstep(0.0, pinch, ahead) * smoothstep(0.0, pinch, 1.0 - ahead) +
                n2 * kink(ahead, seed, span).y * uJitter * smoothstep(0.0, pinch, ahead) * smoothstep(0.0, pinch, 1.0 - ahead);
    vec3 tangent = (next - here) * flip;
    tangent = length(tangent) > 1e-5 ? normalize(tangent) : axis;

    /* --- camera-facing ribbon --- */
    vec3 toCamera = normalize(cameraPosition - here);
    vec3 binormal = cross(tangent, toCamera);
    float bl = length(binormal);
    binormal = bl > 1e-4 ? binormal / bl : n1;

    /* --- width --- */
    float flash = mix(1.0, hash11(floor(uTime * uFlickerSpeed) + strand * 3.7 + strike), uStrandFlash);
    vFlash = flash;
    vStrand = hash11(seed + 8.4);

    // Rooted at the ball, narrowing toward the tip. A ribbon that pinches to
    // zero at *both* ends reads as a detached filament floating near the
    // sphere; an arc is anchored in the surface it leaves, so the base keeps
    // its full width and only the far end tapers. uWidthTip is that far end's
    // width as a fraction of the base, and the short smoothstep is only there
    // to keep the very first quad from ending in a blunt square cut.
    float taper = mix(1.0, max(uWidthTip, 0.0), t) * smoothstep(0.0, 0.05, t);
    float halfWidth = uWidth * uWidthScale * taper;
    halfWidth *= mix(uCoreWidth, 1.0, vStrand);
    halfWidth *= flash * vLive * uFade;

    vec4 mv = viewMatrix * vec4(here + binormal * side * halfWidth, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Zt=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform float uCoreSharp;
  uniform float uGlowFalloff;
  uniform float uBranchDim;
  uniform float uPassOpacity;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uSoftFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorInner;
  uniform vec3  uColorOuter;
  uniform vec3  uColorHalo;

  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vLive;
  varying float vFlash;
  varying float vViewZ;

  ${O}
  ${F}

  void main() {
    if (vLive <= 0.002) discard;

    float v = clamp(abs(vSide), 0.0, 1.0);

    #ifdef BOLT_GLOW
      float profile = pow(1.0 - v, max(uGlowFalloff, 0.05));
      vec3 color = mix(uColorHalo, uColorOuter, profile);
      float alpha = profile;
    #else
      float profile = pow(1.0 - v, max(uCoreSharp, 0.05));
      vec3 color = mix(uColorOuter, uColorInner, smoothstep(0.0, 0.5, profile));
      color = mix(color, uColorCore, smoothstep(0.45, 1.0, profile));
      float alpha = profile;
    #endif

    // Quantised flicker, not sinusoidal: lightning stutters, it does not breathe.
    float flicker = 1.0 - uFlicker * hash11(floor(uTime * uFlickerSpeed) + uSeed + vT * 7.3);

    alpha *= vLive * flicker * vFlash * uPassOpacity * uOpacity;
    alpha *= mix(1.0, clamp(uBranchDim, 0.0, 1.0), vStrand);

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function Qt(e=Yt.CORE){let t=e===Yt.GLOW,n=new o({defines:t?{BOLT_GLOW:``}:{},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uSeed:{value:0},uFade:{value:1},uPulse:{value:0},uCenter:{value:{x:0,y:0,z:0}},uSphereRadius:{value:1},uArcCount:{value:24},uArcLength:{value:3},uArcJitter:{value:.3},uEscape:{value:1.05},uCurl:{value:.4},uReach:{value:1},uUpBias:{value:.3},uStrandVariance:{value:.7},uJitter:{value:.18},uJitterScale:{value:4},uOctaves:{value:4},uJitterFalloff:{value:.55},uCrawl:{value:3.5},uPinch:{value:.18},uConverge:{value:.5},uWidth:{value:.05},uWidthTip:{value:1},uWidthScale:{value:t?4:1},uCoreWidth:{value:1.5},uCoreSharp:{value:3},uGlowFalloff:{value:2},uPassOpacity:{value:t?.6:1},uSoftFade:{value:.4},uFlicker:{value:.45},uFlickerSpeed:{value:32},uStrandFlash:{value:.5},uBranchFraction:{value:.35},uRate:{value:18},uLife:{value:.45},uBow:{value:.2},uOpacity:{value:1},uGlow:{value:1.4},uColorCore:{value:new c(1,.97,.85)},uColorInner:{value:new c(1,.7,.3)},uColorOuter:{value:new c(1,.3,.05)},uColorHalo:{value:new c(1,.15,.03)}}),vertexShader:Xt,fragmentShader:Zt});return n.userData.sync=e=>{let r=w.electrical,i=w.global,a=n.uniforms,o=e.sphereCenter??e.center;a.uCenter.value.x=o.x,a.uCenter.value.y=o.y,a.uCenter.value.z=o.z,a.uSphereRadius.value=e.sphereRadius,a.uSeed.value=e.seed,a.uFade.value=e.fade,a.uPulse.value=e.pulse,a.uArcCount.value=r.arcCount,a.uArcLength.value=r.arcLength,a.uArcJitter.value=r.arcJitter,a.uEscape.value=r.arcEscape,a.uCurl.value=r.arcCurl,a.uReach.value=r.arcReach,a.uUpBias.value=r.arcUpBias,a.uStrandVariance.value=r.arcVariance,a.uJitter.value=r.arcJitterAmp*i.randomness*i.noiseStrength,a.uJitterScale.value=r.arcJitterFreq*i.noiseFrequency,a.uOctaves.value=Math.round(r.arcOctaves),a.uJitterFalloff.value=r.arcJitterFalloff,a.uCrawl.value=r.arcCrawl*i.noiseSpeed,a.uPinch.value=r.arcPinch,a.uConverge.value=r.arcConverge,a.uWidth.value=r.arcWidth,a.uWidthTip.value=r.arcWidthTip,a.uWidthScale.value=t?r.arcHaloWidth:1,a.uCoreWidth.value=r.arcCoreWidth,a.uCoreSharp.value=r.arcCoreSharp,a.uGlowFalloff.value=r.arcGlowFalloff,a.uPassOpacity.value=t?r.arcHaloOpacity:1,a.uSoftFade.value=r.arcSoftFade,a.uFlicker.value=r.arcFlicker,a.uFlickerSpeed.value=r.arcFlickerSpeed,a.uStrandFlash.value=r.arcStrandFlash,a.uBranchFraction.value=r.arcBranchFraction,a.uRate.value=r.arcRate,a.uLife.value=r.arcLife,a.uBow.value=r.arcBow,a.uOpacity.value=r.arcOpacity*i.opacity,a.uGlow.value=r.arcGlow*i.glow*i.shaderIntensity,a.uColorCore.value.copy(E(r.colorArcCore)),a.uColorInner.value.copy(E(r.colorArcInner)),a.uColorOuter.value.copy(E(r.colorArcOuter)),a.uColorHalo.value.copy(E(r.colorArcHalo))},n}var $t=Object.freeze({FIRE:0,WATER:1,AIR:2,EARTH:3,FROST:4,STORM:5}),en=`
  uniform float uTime;
  uniform float uAge;
  uniform float uDisplace;
  uniform float uSeed;
  uniform float uTurbulence;

  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vDisp;
  varying vec2  vUv;
  varying float vViewZ;

  ${O}

  void main() {
    vUv = uv;

    // Billowing surface: several octaves of noise pushed along the normal,
    // scrolling outward as the burst expands.
    vec3 np = normal * (1.6 + uAge * 1.4) + vec3(uSeed * 13.0) - vec3(0.0, uTime * 0.6, 0.0);
    float n = fbm4(np) * 0.6 + ridged(np * 1.3, 4) * 0.4;
    vDisp = n;

    float amount = uDisplace * (0.35 + uAge * 0.9) * uTurbulence;
    vec3 pos = position + normal * n * amount;

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = cameraPosition - world.xyz;

    vec4 mv = viewMatrix * world;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,tn=`
  uniform float uTime;
  uniform float uAge;
  uniform float uSeed;
  uniform float uIntensity;
  uniform float uFresnel;
  uniform float uOpacity;
  uniform vec3  uColorA;
  uniform vec3  uColorB;
  uniform vec3  uColorC;
  uniform float uGlobalGlow;
  uniform float uShaderIntensity;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vDisp;
  varying vec2  vUv;
  varying float vViewZ;

  ${O}
  ${F}

  void main() {
    float fres = fresnelTerm(vViewDir, vNormalW, 2.2, 1.0) * uFresnel;
    float heat = clamp(vDisp * 0.5 + 0.5, 0.0, 1.0);

    // Dissolve the shell away over the burst's life.
    vec2 dis = dissolveMask(heat, uAge * 1.15 - 0.15, 0.3);

    float alpha = uOpacity;
    vec3 color;

    #if BURST_MODE == 0                     /* FIRE */
      color = gradient4(uColorA, uColorB, uColorC, uColorC * 0.15, 1.0 - heat);
      color += dis.y * uColorA * 3.0;
      alpha *= (1.0 - uAge) * (0.55 + fres * 0.8) * dis.x;

    #elif BURST_MODE == 1                   /* WATER */
      // A splash dome is water with foam riding on it: the billowing noise the
      // vertex stage already computed doubles as the foam mask, so the crests of
      // the dome go white and opaque while the troughs stay deep and glassy.
      float crestFoam = smoothstep(0.5, 0.95, heat);
      float bubbles = smoothstep(0.55, 0.05, voronoi2(vNormalW.xy * 11.0 + vNormalW.z * 4.0 + uSeed).x);
      color = mix(uColorA, uColorB, heat * 0.85);
      color = mix(color, uColorC * (0.75 + 0.5 * bubbles), crestFoam);
      color += uColorC * fres * 0.9;
      alpha *= (1.0 - uAge) * (0.2 + fres * 0.85 + crestFoam * 0.8) * dis.x;

    #elif BURST_MODE == 2                   /* AIR */
      color = mix(uColorA, uColorB, fres);
      alpha *= (1.0 - uAge) * fres * 0.85 * dis.x;

    #elif BURST_MODE == 3                   /* EARTH */
      color = mix(uColorA, uColorB, heat * 0.8);
      alpha *= (1.0 - uAge) * (0.5 + heat * 0.4) * dis.x;

    #elif BURST_MODE == 4                   /* FROST */
      // Freezing vapour rather than an explosion: the billowing noise the vertex
      // stage already computed is reused as a crystallisation mask, so the shell
      // goes glassy and opaque in plates and stays clear between them — it tears
      // apart as it expands instead of fading out as a ball.
      float plates = smoothstep(0.42, 0.95, heat);
      float rime = smoothstep(0.55, 0.05, voronoi2(vNormalW.xy * 9.0 + vNormalW.z * 3.0 + uSeed).x);
      color = mix(uColorA, uColorB, heat * 0.9);
      color = mix(color, uColorC * (0.7 + 0.6 * rime), plates);
      color += uColorC * fres * 1.3;
      alpha *= (1.0 - uAge) * (0.16 + fres * 0.95 + plates * 0.7) * dis.x;

    #else                                   /* STORM */
      // Ionised air, not a fireball. The shell has to stay *empty*: the body of
      // it contributes almost nothing, and what you see is thin filaments
      // racing over the surface plus the fresnel rim. Ridged noise scrolling in
      // the normal direction gives branching arcs that skate across it as it
      // expands. Thresholded hard on purpose — a wide band here fills the shell
      // in and it immediately reads as a rock.
      float fil = ridged(vNormalW * (5.0 + uAge * 7.0) + vec3(uSeed * 9.0) +
                         vec3(0.0, uTime * 3.4, 0.0), 4);
      float arcs = smoothstep(0.80, 0.97, fil) * (1.0 - uAge * 0.6);
      float rim = pow(fres, 1.6);
      color = mix(uColorA, uColorB, heat * 0.5);
      color = mix(color, uColorC, arcs);
      color += uColorC * rim * 1.2 + uColorC * arcs * 2.4;
      alpha *= (1.0 - uAge) * (rim * 0.55 + arcs * 0.9) * dis.x;
    #endif

    // Preserve edge breakup while keeping the figure visible through the lobe.
    alpha = clamp(alpha, 0.0, 1.0) * mix(.47,.86,smoothstep(.12,.82,fres));
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, 0.6);
    if (alpha < 0.004) discard;

    color *= uIntensity * uGlobalGlow * mix(0.7, 1.0, uShaderIntensity);
    gl_FragColor = vec4(color, alpha);
  }
`,nn=class{constructor(e){this.group=new y,this.group.name=`Bursts`,e.add(this.group),this.geometry=new u(1,4),this.pools=new Map,this.active=[]}_poolFor(e){let t=this.pools.get(e);return t||(t=new tt(()=>this._create(e),e=>{e.mesh.visible=!1,this.group.remove(e.mesh)}),this.pools.set(e,t)),t}_create(e){let t=new o({defines:{BURST_MODE:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uAge:{value:0},uSeed:{value:Math.random()},uDisplace:{value:.45},uTurbulence:{value:1},uIntensity:{value:1},uFresnel:{value:1},uOpacity:{value:1},uColorA:{value:new c(1,.9,.6)},uColorB:{value:new c(1,.45,.1)},uColorC:{value:new c(.4,.08,.03)}}),vertexShader:en,fragmentShader:tn}),n=new r(this.geometry,t);return n.layers.set(k.VFX),n.renderOrder=14,n.frustumCulled=!1,{mesh:n,material:t,mode:e,age:0,life:1,radius:1,endRadius:2}}spawn(e,t,n={}){let{radius:r=.4,endRadius:i=3,life:a=.9,intensity:o=1,opacity:s=1,fresnel:c=1,displace:l=.45,turbulence:u=1,colorA:d=null,colorB:f=null,colorC:p=null,squash:m=1}=n,h=this._poolFor(e).acquire(),g=h.material.uniforms;return h.age=0,h.life=Math.max(.05,a),h.radius=r,h.endRadius=i,h.squash=m,g.uAge.value=0,g.uSeed.value=Math.random()*10,g.uIntensity.value=o,g.uOpacity.value=s,g.uFresnel.value=c,g.uDisplace.value=l,g.uTurbulence.value=u,d&&g.uColorA.value.copy(d),f&&g.uColorB.value.copy(f),p&&g.uColorC.value.copy(p),h.mesh.position.copy(t),h.mesh.scale.setScalar(r),h.mesh.visible=!0,this.group.add(h.mesh),this.active.push(h),h}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.age+=e;let r=Math.min(1,n.age/n.life);n.material.uniforms.uAge.value=r;let i=n.radius+(n.endRadius-n.radius)*N.outQuint(r);n.mesh.scale.set(i,i*n.squash,i),r>=1&&(this.active.splice(t,1),this._poolFor(n.mode).release(n))}}clear(){for(let e of this.active)this._poolFor(e.mode).release(e);this.active.length=0}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.material.dispose());this.pools.clear(),this.geometry.dispose(),this.group.parent?.remove(this.group)}},rn=80,an=56,U={},on=new l,sn=new l,cn=new l,ln=Math.PI*2,un=class extends Se{constructor(e){super(`electrical`,e)}createShaders(){this.sphereGeometry=new a(1,64,48),this.sphereMaterial=qt(),this.sphere=new r(this.sphereGeometry,this.sphereMaterial),this.sphere.name=`ElectricalSphere:body`,this.sphere.layers.set(k.VFX),this.sphere.frustumCulled=!1,this.sphere.renderOrder=11,this.sphere.visible=!1,this.group.add(this.sphere),this.platformGeometry=new v(1,1).rotateX(-Math.PI/2),this.platformMaterial=Jt(),this.platform=new r(this.platformGeometry,this.platformMaterial),this.platform.name=`ElectricalSphere:platform`,this.platform.layers.set(k.VFX),this.platform.frustumCulled=!1,this.platform.renderOrder=8,this.platform.visible=!1,this.group.add(this.platform),this.boltGeometry=Ve(an,rn),this.coreBoltMaterial=Qt(Yt.CORE),this.haloBoltMaterial=Qt(Yt.GLOW),this.boltMaterials=[this.coreBoltMaterial,this.haloBoltMaterial],this.boltMeshes=[];for(let[e,t]of this.boltMaterials.entries()){let n=new p(this.boltGeometry,t,rn);n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.set(k.VFX),n.renderOrder=13+e*2,n.count=0,this.group.add(n),this.boltMeshes.push(n)}this._seed=0,this._bloomTime=0,this._pulse=0,this._platformDistance=0,this._state={center:new l,sphereCenter:new l,sphereRadius:1,shellRadius:1,seed:0,fade:1,pulse:0}}createParticles(){let e=this.ctx.particles;this.sparks=e.get(`electrical.sparks`,{capacity:6e3,shape:I.STREAK,additive:!0,stretch:!0,softFade:.25}),this.sparks.uniforms.uDrag.value=1,this.sparks.uniforms.uEndSize.value=.18,this.sparks.uniforms.uSizeIn.value=.02,this.sparks.uniforms.uFadeIn.value=.03,this.sparks.uniforms.uFadeOut.value=.4,this.motes=e.get(`electrical.motes`,{capacity:4e3,shape:I.SOFT,additive:!0,curl:!0,softFade:.4}),this.motes.uniforms.uDrag.value=1.2,this.motes.uniforms.uEndSize.value=.16,this.motes.uniforms.uSizeIn.value=.05,this.motes.uniforms.uFadeIn.value=.08,this.motes.uniforms.uFadeOut.value=.45,this.embers=e.get(`electrical.embers`,{capacity:3e3,shape:I.STREAK,additive:!0,stretch:!0,softFade:.3}),this.embers.uniforms.uDrag.value=.7,this.embers.uniforms.uEndSize.value=.12,this.embers.uniforms.uSizeIn.value=.03,this.embers.uniforms.uFadeIn.value=.05,this.embers.uniforms.uFadeOut.value=.5,this.smoke=e.get(`electrical.smoke`,{capacity:2e3,shape:I.SMOKE,additive:!1,curl:!0,softFade:1}),this.smoke.uniforms.uDrag.value=1.6,this.smoke.uniforms.uEndSize.value=2.5,this.smoke.uniforms.uSizeIn.value=.1,this.smoke.uniforms.uFadeIn.value=.15,this.smoke.uniforms.uFadeOut.value=.35,this.sparkEmitter=new L,this.moteEmitter=new L,this.emberEmitter=new L,this.smokeEmitter=new L}get instanceCount(){return this._arcCount}get impactDuration(){let e=w.electrical;return Math.max(.3,e.snapTime+e.lifetime*w.global.lifetime)}get fadeDuration(){let e=w.electrical;return Math.max(.2,e.collapseTime+e.fadeTime)}get radius(){return Math.max(.1,w.electrical.zoneRadius)}get sphereRadius(){return Math.max(.05,w.electrical.sphereRadius)}get _arcCount(){return Math.max(0,Math.min(rn,Math.round(w.electrical.arcCount)))}_pulseAt(e,t){let n=t.pulseFrequency,r=(.5+.5*Math.sin(e*n*ln))*(.5+.5*Math.sin(e*n*.43*ln+1.7)),i=Math.floor(e*n),a=(e*n-i)*n,o=Math.exp(-a*3)*t.pulseStrength;return A(r*.5+o)}_openAmount(){if(this.phase===P.TRAVEL)return 0;let e=w.electrical;return N.outCubic(A(this._bloomTime/Math.max(.05,e.snapTime)))}_collapseAmount(){if(this.phase!==P.FADE)return 0;let e=w.electrical,t=Math.max(.05,e.collapseTime);return A(this.fadeTime/t)}_hoverHeight(){return w.electrical.hoverHeight}_hoverOffset(e,t){return Math.sin(e*t.hoverSpeed*ln)*t.hoverAmplitude}lightShimmer(){let e=w.electrical,t=Math.floor(this.age*Math.max(1,e.lightFlickerSpeed)),n=Math.abs(Math.sin(t*127.1)*43758.5453)%1;return 1-A(e.lightFlicker)*n*.7}_centrePoint(e){return this.pointAt(1,e).setY(0)}_handPoint(e){let t=w.electrical;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}onSpawn(){this.sparkEmitter.reset(),this.moteEmitter.reset(),this.emberEmitter.reset(),this.smokeEmitter.reset(),this._platformDistance=0,this._bloomTime=0,this._pulse=0,this._seed=Math.random()*100,this._sync(1),this._muzzleFx()}_sync(e){let t=w.electrical,n=w.global;T.uTime.value,this._centrePoint(this._state.center);let r=this._openAmount(),i=this._collapseAmount(),a=j(.001,1,r)*(1-i),o=this.sphereRadius*a;if(this._state.sphereRadius=o,this._state.shellRadius=o,this._state.fade=e,this._state.pulse=this._pulse,this._state.seed=this._seed,this._state.sphereCenter.copy(this._state.center),this._state.sphereCenter.y=this._hoverHeight()+this._hoverOffset(this.age,t),this.sphere.visible=e>.001&&r>.001&&o>.001,this.sphere.visible&&(this.sphere.scale.setScalar(o),this.sphere.position.copy(this._state.sphereCenter),this.sphereMaterial.userData.sync(this._state)),this.platform.visible=e>.001&&r>.001,this.platform.visible){let e=t.platformRadius*2*(.4+.6*r);this.platform.scale.set(e,1,e),this.platform.position.copy(this._state.center),this.platform.position.y=.02,this.platformMaterial.userData.sync(this._state)}let s=this._arcCount;this.boltGeometry.instanceCount=s;for(let t of this.boltMeshes)if(t.count=s,s>0){let n=t.instanceMatrix.array;for(let e=0;e<s;e++)n[e*16+0]=1,n[e*16+5]=1,n[e*16+10]=1,n[e*16+15]=1;t.instanceMatrix.needsUpdate=!0,t.visible=e>.001&&r>.001,t.material.userData.sync(this._state)}else t.visible=!1;this.sparks.setGradient(E(t.colorSparkA),E(t.colorSparkB),E(t.colorSparkC),E(t.colorSparkD)),this.sparks.uniforms.uGravity.value.set(0,t.sparkGravity,0),this.sparks.uniforms.uSizeScale.value=t.sparkSize*n.particleSize*7,this.sparks.uniforms.uLifeScale.value=t.sparkLifetime*.5*n.particleLifetime,this.sparks.uniforms.uSpeedScale.value=n.particleSpeed,this.sparks.uniforms.uOpacity.value=n.opacity,this.sparks.uniforms.uGlow.value=t.sparkGlow*n.glow,this.sparks.uniforms.uStretch.value=t.sparkStretch,this.sparks.uniforms.uTurbulence.value=.25*n.turbulence,this.motes.setGradient(E(t.colorMoteA),E(t.colorMoteB),E(t.colorMoteC),E(t.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,t.moteRise,0),this.motes.uniforms.uSizeScale.value=t.moteSize*n.particleSize*7,this.motes.uniforms.uLifeScale.value=t.moteLifetime*.5*n.particleLifetime,this.motes.uniforms.uSpeedScale.value=n.particleSpeed,this.motes.uniforms.uOpacity.value=n.opacity,this.motes.uniforms.uGlow.value=.9*n.glow,this.motes.uniforms.uTurbulence.value=t.moteTurbulence*n.turbulence,this.embers.setGradient(E(t.colorEmberA),E(t.colorEmberB),E(t.colorEmberC),E(t.colorEmberD)),this.embers.uniforms.uGravity.value.set(0,t.emberRise,0),this.embers.uniforms.uSizeScale.value=t.emberSize*n.particleSize*7,this.embers.uniforms.uLifeScale.value=t.emberLifetime*.5*n.particleLifetime,this.embers.uniforms.uSpeedScale.value=n.particleSpeed,this.embers.uniforms.uOpacity.value=n.opacity,this.embers.uniforms.uGlow.value=t.emberGlow*n.glow,this.embers.uniforms.uTurbulence.value=t.emberTurbulence*n.turbulence,this.embers.uniforms.uStretch.value=t.emberStretch,this.smoke.setGradient(E(t.colorSmokeA),E(t.colorSmokeB),E(t.colorSmokeC),E(t.colorSmokeD)),this.smoke.uniforms.uGravity.value.set(0,t.smokeRise,0),this.smoke.uniforms.uSizeScale.value=t.smokeSize*n.particleSize,this.smoke.uniforms.uLifeScale.value=t.smokeLifetime*.5*n.particleLifetime,this.smoke.uniforms.uSpeedScale.value=t.smokeSpeed*n.particleSpeed,this.smoke.uniforms.uOpacity.value=t.smokeOpacity*n.opacity,this.smoke.uniforms.uTurbulence.value=.3*n.turbulence}_muzzleFx(){let e=w.electrical,t=w.global;this._handPoint(on),this.ctx.bursts.spawn($t.STORM,on,{radius:e.muzzleSize*.2,endRadius:e.muzzleSize*t.explosionIntensity,life:.3,intensity:e.muzzleIntensity,opacity:.9,fresnel:1.5,displace:.5,colorA:E(e.colorMuzzleA),colorB:E(e.colorMuzzleB),colorC:E(e.colorMuzzleC)}),U.position=on,U.radius=.2,U.direction=sn.copy(this.direction),U.speed=e.sparkSpeed*1.5,U.speedVariance=.85,U.spread=.9,U.inherit=null,U.anchor=null,U.size=.18,U.sizeVariance=.7,U.life=e.sparkLifetime,U.lifeVariance=.5,U.spin=0,U.tint=null,U.time=T.uTime.value,this.sparks.emit(Math.round(45*t.particleCount),U),this.ctx.flash.trigger(E(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.8*t.explosionIntensity}_frontFx(e){let t=w.electrical,n=w.global,r=T.uTime.value,i=Math.round(this.sparkEmitter.tick(e,t.sparkRate)*n.particleCount);i>0&&(U.position=this.position,U.radius=.4,U.direction=sn.copy(this.direction).multiplyScalar(.4).setY(.6).normalize(),U.speed=t.sparkSpeed,U.speedVariance=.85,U.spread=.95,U.inherit=null,U.anchor=null,U.size=.14,U.sizeVariance=.7,U.life=t.sparkLifetime,U.lifeVariance=.5,U.spin=0,U.tint=null,U.time=r,this.sparks.emit(i,U));let a=1/Math.max(.05,t.platformScorchRate);for(;this.front-this._platformDistance>=a;){this._platformDistance+=a;let e=A(this._platformDistance/this.length);this.pointAt(e,on),on.x+=this.side.x*M(-.6,.6),on.z+=this.side.z*M(-.6,.6),this.ctx.decals.spawn(R.SCORCH,on,{radius:t.platformScorchRadius*M(.6,1.2),life:t.platformScorchLife,intensity:t.platformScorchIntensity,colorA:E(t.colorScorch),colorB:E(t.colorEmber)})}}_fieldFx(e,t){let n=w.electrical,r=w.global,i=T.uTime.value,a=this._state.sphereCenter,o=this._state.sphereRadius;if(o<.05)return;let s=1+this._pulse*(n.pulseParticleBoost-1),c=Math.round(this.sparkEmitter.tick(e,n.fieldSparkRate*s*t)*r.particleCount);if(c>0)for(let e=0;e<c;e++){let e=Math.random()*ln,t=Math.acos(2*Math.random()-1),r=Math.sin(t)*Math.cos(e),s=Math.cos(t),c=Math.sin(t)*Math.sin(e);on.set(a.x+r*o,a.y+s*o,a.z+c*o),U.position=on,U.radius=.05,U.direction=sn.set(r,s,c).normalize(),U.speed=n.fieldSparkSpeed,U.speedVariance=.85,U.spread=.6,U.size=.08,U.sizeVariance=.7,U.life=n.fieldSparkLifetime,U.lifeVariance=.55,U.spin=0,U.tint=null,U.time=i,this.sparks.emit(1,U)}let l=Math.round(this.moteEmitter.tick(e,n.fieldMoteRate*s*t)*r.particleCount);if(l>0)for(let e=0;e<l;e++){let e=Math.random()*ln,t=Math.acos(2*Math.random()-1),r=Math.sin(t)*Math.cos(e),s=Math.cos(t),c=Math.sin(t)*Math.sin(e);on.set(a.x+r*o,a.y+s*o,a.z+c*o),U.position=on,U.radius=.05,U.direction=sn.set(r,s*.5,c).normalize(),U.speed=n.fieldMoteSpeed,U.speedVariance=.8,U.spread=.7,U.size=.06,U.sizeVariance=.6,U.life=n.fieldMoteLifetime,U.lifeVariance=.5,U.spin=0,U.tint=null,U.time=i,this.motes.emit(1,U)}let u=Math.round(this.emberEmitter.tick(e,n.fieldEmberRate*s*t)*r.particleCount);if(u>0)for(let e=0;e<u;e++){let e=Math.random()*ln,t=Math.sqrt(Math.random())*o*1.3;on.set(a.x+Math.cos(e)*t,.1,a.z+Math.sin(e)*t),U.position=on,U.radius=.1,U.direction=sn.set(0,1,0),U.speed=n.fieldEmberSpeed,U.speedVariance=.7,U.spread=.7,U.size=.05,U.sizeVariance=.6,U.life=n.fieldEmberLifetime,U.lifeVariance=.5,U.spin=0,U.tint=null,U.time=i,this.embers.emit(1,U)}let d=Math.round(this.smokeEmitter.tick(e,n.fieldSmokeRate*t)*r.particleCount);if(d>0)for(let e=0;e<d;e++){let e=Math.random()*ln,t=Math.sqrt(Math.random())*o*1.4;on.set(a.x+Math.cos(e)*t,.2,a.z+Math.sin(e)*t),U.position=on,U.radius=.2,U.direction=sn.set(Math.cos(e)*.3,1,Math.sin(e)*.3).normalize(),U.speed=n.fieldSmokeSpeed,U.speedVariance=.7,U.spread=.85,U.size=.7,U.sizeVariance=.5,U.life=n.fieldSmokeLifetime,U.lifeVariance=.4,U.spin=.4,U.tint=null,U.time=i,this.smoke.emit(1,U)}}onTravel(e){this._sync(1),this._pulse=0,this.position.y=.4,this._frontFx(e),this.ctx.shake.rumble(w.electrical.rumble*w.global.cameraShake,e)}onImpact(){let e=w.electrical,t=w.global,n=T.uTime.value;this._bloomTime=0,this._centrePoint(cn),on.copy(cn),on.y=.3,this.ctx.decals.spawn(R.SHOCKWAVE,cn,{radius:e.shockRadius*t.explosionIntensity,life:.7,width:.05,intensity:1,colorA:E(e.colorShockA),colorB:E(e.colorShockB)}),this.ctx.decals.spawn(R.SCORCH,cn,{radius:e.scorchRadius*t.explosionIntensity,life:e.scorchLife,intensity:e.scorchIntensity,colorA:E(e.colorScorch),colorB:E(e.colorEmber)}),U.position=on,U.radius=e.sphereRadius,U.direction=sn.set(0,1,0),U.speed=e.sparkSpeed*1.8,U.speedVariance=.85,U.spread=1,U.inherit=null,U.anchor=null,U.size=.18,U.sizeVariance=.8,U.life=e.sparkLifetime*1.4,U.lifeVariance=.5,U.spin=0,U.tint=null,U.time=n,this.sparks.emit(Math.round(e.burstSparks*t.particleCount),U),U.radius=e.sphereRadius*.8,U.speed=e.emberSpeed*1.6,U.spread=.85,U.size=.12,U.life=e.emberLifetime*1.3,U.spin=6,this.embers.emit(Math.round(e.burstEmbers*t.particleCount),U),U.radius=e.sphereRadius*1.2,U.speed=e.smokeSpeed*2,U.spread=1,U.size=1.4,U.life=e.smokeLifetime*1.3,U.spin=.5,this.smoke.emit(Math.round(35*t.particleCount),U),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),24),this.ctx.flash.trigger(E(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.5*t.explosionIntensity}onFade(e,t){let n=w.electrical;this._bloomTime+=e;let r=t<=1?1:1-N.inCubic(A(t-1));this._pulse=t<=1?this._pulseAt(this._bloomTime,n):0,this._sync(r),this.position.copy(this._state.sphereCenter),this._fieldFx(e,r*(t<=1?1:.3)),t<=1&&this.ctx.shake.rumble(n.holdShake*r*w.global.cameraShake,e)}onDestroy(){this.boltGeometry.instanceCount=0;for(let e of this.boltMeshes)e.count=0;this.sphere.visible=!1,this.platform.visible=!1;for(let e of this.boltMaterials)e.uniforms.uFade.value=0}dispose(){this.sphereGeometry.dispose(),this.platformGeometry.dispose(),this.sphereMaterial.dispose(),this.platformMaterial.dispose(),this.boltGeometry.dispose();for(let e of this.boltMaterials)e.dispose();super.dispose()}};function dn(e,t=1){let n=new C({color:16777215,roughness:.92,metalness:.02,flatShading:!0}),r={uColorRock:{value:E(w.earth.colorRock).clone()},uColorDark:{value:E(w.earth.colorRockDark).clone()},uColorMoss:{value:E(w.earth.colorMoss).clone()},uGlowColor:{value:new c(1,.45,.12)},uGlow:{value:0},uMoss:{value:t}};return e.registerShadowCasterWithPatch(n,e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
         varying vec3 vRockWorld;
         varying vec3 vRockLocal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         vRockLocal = transformed;
         #ifdef USE_INSTANCING
           vRockWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
         #else
           vRockWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
         #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         uniform vec3 uColorRock;
         uniform vec3 uColorDark;
         uniform vec3 uColorMoss;
         uniform vec3 uGlowColor;
         uniform float uGlow;
         uniform float uMoss;
         varying vec3 vRockWorld;
         varying vec3 vRockLocal;
         ${O}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           // Strata and grain.
           float strata = snoise01(vRockLocal * vec3(2.0, 9.0, 2.0));
           float grain = fbm3(vRockWorld * 5.5) * 0.5 + 0.5;
           vec3 rock = mix(uColorDark, uColorRock, strata * 0.6 + grain * 0.5);

           // Moss clings to upward-facing surfaces.
           vec3 upView = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
           float upness = clamp(dot(normalize(normal), upView), 0.0, 1.0);
           float moss = smoothstep(0.55, 0.95, upness) * smoothstep(0.35, 0.7, grain);
           rock = mix(rock, uColorMoss, moss * 0.65 * uMoss);

           // A thin seam of heat where the rock was torn out of the ground.
           // Keep the threshold tight: a wide band turns the boulders into
           // glowing tiger stripes.
           float crack = smoothstep(0.90, 0.99, 1.0 - abs(strata - 0.5) * 2.0);
           diffuseColor.rgb *= rock;
           totalEmissiveRadiance += uGlowColor * crack * uGlow;
         }`)}),n.userData.uniforms=r,n.userData.sync=(e=0)=>{let t=w.earth,n=w.global;r.uColorRock.value.copy(E(t.colorRock)),r.uColorDark.value.copy(E(t.colorRockDark)),r.uColorMoss.value.copy(E(t.colorMoss)),r.uGlowColor.value.copy(E(t.lightColor)),r.uGlow.value=e*t.glow*n.glow},n}function fn(e){let t=new f({color:16777215,metalness:0,roughness:.08,transmission:.95,ior:1.5,thickness:.45,attenuationColor:new c(1,.84,.29),attenuationDistance:.4,transparent:!0,opacity:.55,emissive:new c(.16,.1,.02),emissiveIntensity:.4,flatShading:!0,side:0}),n={uTime:T.uTime,uColorRock:{value:E(w.earth.colorRock).clone()},uColorDark:{value:E(w.earth.colorRockDark).clone()},uColorMoss:{value:E(w.earth.colorMoss).clone()},uGlowColor:{value:new c(1,.45,.12)},uGlow:{value:0}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
         varying vec3 vGlassWorld;
         varying vec3 vGlassLocal;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
         vGlassWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vGlassLocal = transformed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         uniform float uTime;
         uniform vec3 uColorRock;
         uniform vec3 uColorDark;
         uniform vec3 uColorMoss;
         uniform vec3 uGlowColor;
         uniform float uGlow;
         varying vec3 vGlassWorld;
         varying vec3 vGlassLocal;
         ${O}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           float strata = snoise01(vGlassLocal * vec3(2.0, 9.0, 2.0));
           float grain = fbm3(vGlassWorld * 5.5) * 0.5 + 0.5;
           vec3 rock = mix(uColorDark, uColorRock, strata * 0.6 + grain * 0.5);

           vec3 upView = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
           float upness = clamp(dot(normalize(normal), upView), 0.0, 1.0);
           float moss = smoothstep(0.55, 0.95, upness) * smoothstep(0.35, 0.7, grain);
           rock = mix(rock, uColorMoss, moss * 0.4);

           float crack = smoothstep(0.90, 0.99, 1.0 - abs(strata - 0.5) * 2.0);
           diffuseColor.rgb *= rock;
           totalEmissiveRadiance += uGlowColor * crack * uGlow;
         }`)}),t.userData.uniforms=n,t.userData.sync=(e=0)=>{let r=w.earth,i=w.global;n.uColorRock.value.copy(E(r.colorRock)),n.uColorDark.value.copy(E(r.colorRockDark)),n.uColorMoss.value.copy(E(r.colorMoss)),n.uGlowColor.value.copy(E(r.lightColor)),n.uGlow.value=e*r.glow*i.glow,t.color.copy(E(r.glassColor)),t.transmission=r.glassTransmission,t.roughness=r.glassRoughness,t.ior=r.glassIor,t.thickness=r.glassThickness,t.attenuationColor.copy(E(r.glassAttenuationColor)),t.attenuationDistance=r.glassAttenuationDistance,t.opacity=r.glassOpacity,t.emissive.copy(E(r.glassEmissive)),t.emissiveIntensity=r.glassEmissiveStrength},t}var pn=96,mn=420,hn=64,gn=Math.PI*2,W={},_n=new l,vn=new l,yn=new l,bn=new l,xn=new l;new l(0,1,0);var G=new d,Sn=new s,Cn=new ne,wn=new c,Tn=new c,En=class extends Se{constructor(e){super(`earth`,e)}createShaders(){let e=this.ctx.environment;this.plateMaterial=dn(e,.06),this.plateGeometry=Ke(Math.random()*100,7),this.plates=new p(this.plateGeometry,this.plateMaterial,mn),this.plates.castShadow=!0,this.plates.receiveShadow=!0,this.plates.frustumCulled=!1,this.plates.count=0,this.plates.layers.set(k.WORLD),this.group.add(this.plates),this.rockMaterial=dn(e,.3),this.rockGeometry=Ge(Math.random()*100,1),this.rocks=new p(this.rockGeometry,this.rockMaterial,pn),this.rocks.castShadow=!0,this.rocks.receiveShadow=!0,this.rocks.frustumCulled=!1,this.rocks.count=0,this.rocks.layers.set(k.WORLD),this.group.add(this.rocks),this.towerMaterial=fn(e),this.towerGeometry=qe(Math.random()*50),this.tower=new r(this.towerGeometry,this.towerMaterial),this.tower.castShadow=!1,this.tower.receiveShadow=!0,this.tower.frustumCulled=!1,this.tower.visible=!1,this.tower.layers.set(k.WORLD),this.group.add(this.tower),this.towerOutlineMaterial=new o({transparent:!0,depthWrite:!1,depthTest:!0,side:1,blending:2,toneMapped:!1,uniforms:{uTime:T.uTime,uColor:{value:new c(1,.84,.29)},uThickness:{value:.06},uStrength:{value:1.6},uPulseSpeed:{value:2.4},uPulseDepth:{value:.6}},vertexShader:`
        uniform float uThickness;
        void main() {
          // Push the vertex along its world-space normal by uThickness.
          // Doing the offset in world space (not local) keeps the shell
          // a constant metric thickness regardless of the tower's
          // scale, which is animated at runtime.
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
          worldPos.xyz += worldNormal * uThickness;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uTime;
        uniform float uStrength;
        uniform float uPulseSpeed;
        uniform float uPulseDepth;

        void main() {
          float pulse = mix(1.0, 0.5 + 0.5 * sin(uTime * uPulseSpeed * 6.28318530718), uPulseDepth);
          gl_FragColor = vec4(uColor * uStrength * pulse, 1.0);
        }
      `}),this.towerOutline=new r(this.towerGeometry,this.towerOutlineMaterial),this.towerOutline.frustumCulled=!1,this.towerOutline.renderOrder=1,this.towerOutline.layers.set(k.WORLD),this.tower.add(this.towerOutline),this.rockRecords=[];for(let e=0;e<pn;e++)this.rockRecords.push({active:!1,emitted:!1,ring:!1,base:new l,radial:new l(1,0,0),spread:0,sizeScale:1,sizeVariation:0,scaleJitter:new l(1,1,1),riseJitter:1,spinJitter:0,tiltJitter:0,lifeJitter:0,age:0});this.plateRecords=[];for(let e=0;e<mn;e++)this.plateRecords.push({active:!1,cracked:!1,apron:!1,base:new l,side:new l(1,0,0),lateralNorm:0,yaw:0,sizeJitter:1,thicknessJitter:1,tiltJitter:0,tiltHeading:0,liftUp:!0,liftJitter:1,paintAge:0,crackJitter:1,crackOverride:1/0});this._rockCursor=0,this._plateCursor=0,this._towerAge=-1}createParticles(){let e=this.ctx.particles;this.dust=e.get(`earth.dust`,{capacity:2600,shape:I.SMOKE,additive:!1,curl:!0,softFade:1.1}),this.dust.uniforms.uGravity.value.set(0,.25,0),this.dust.uniforms.uDrag.value=2.1,this.dust.uniforms.uEndSize.value=3,this.dust.uniforms.uFadeIn.value=.12,this.dust.uniforms.uFadeOut.value=.3,this.debris=e.get(`earth.debris`,{capacity:2200,shape:I.CHIP,additive:!1,lit:!0,softFade:.25}),this.debris.uniforms.uGravity.value.set(0,-13,0),this.debris.uniforms.uDrag.value=.25,this.debris.uniforms.uEndSize.value=.9,this.debris.uniforms.uFadeOut.value=.75,this.dustEmitter=new L,this.debrisEmitter=new L}get instanceCount(){let e=0;for(let t of this.rockRecords)t.active&&e++;for(let t of this.plateRecords)t.active&&e++;return this._towerAge>=0&&e++,e}get impactDuration(){let e=w.earth;return Math.max(.6,e.towerRiseTime+Math.max(0,e.towerHold))}get fadeDuration(){return 1.9}onSpawn(){this.dustEmitter.reset(),this.debrisEmitter.reset();for(let e of this.rockRecords)e.active=!1;for(let e of this.plateRecords)e.active=!1;this.rocks.count=0,this.plates.count=0,this._rockCursor=0,this._plateCursor=0,this._nextRockDistance=0,this._nextPlateDistance=0,this._towerAge=-1,this.tower.visible=!1,this.tower.rotation.set(0,0,0);let e=w.earth,t=Math.min(Math.max(0,e.startOffset),this.length-.5);t>0&&(this.origin.addScaledVector(this.direction,t),this.length-=t,this.position.copy(this.origin));let n=Math.max(.1,e.plateSize*.45/Math.max(.2,e.crustDensity));this._plateAcross=Math.max(2,Math.round(e.crustWidth/n)),this._plateRowSpacing=Math.max(n,this.length*this._plateAcross/(mn-hn))}_outlinePulse(){if(this._towerAge<0)return 0;let e=w.earth,t=this._towerAge,n=A((t-(Math.max(.05,e.towerRiseTime)+Math.max(0,e.towerHold)))/1.5);return(e.outlinePulseOnImpact*Math.exp(-t*e.outlinePulseRampDown)+e.outlinePulseSettle)*(1-n)}_syncUniforms(){let e=w.earth,t=w.global;this.plateMaterial.userData.sync(.09),this.rockMaterial.userData.sync(.12),this.towerMaterial.userData.sync(.05),this.towerOutlineMaterial.uniforms.uColor.value.copy(E(e.outlineColor)),this.towerOutlineMaterial.uniforms.uThickness.value=e.outlineThickness,this.towerOutlineMaterial.uniforms.uStrength.value=e.outlineStrength*this._outlinePulse(),this.towerOutlineMaterial.uniforms.uPulseSpeed.value=e.outlinePulseSpeed,this.towerOutlineMaterial.uniforms.uPulseDepth.value=e.outlinePulseDepth;let n=E(e.colorRock),r=E(e.colorRockDark);this.dust.setGradient(wn.copy(n).multiplyScalar(1.35),n,r,Tn.copy(r).multiplyScalar(.6)),this.dust.uniforms.uSizeScale.value=e.dustSize*t.particleSize,this.dust.uniforms.uLifeScale.value=e.dustLifetime*.5*t.particleLifetime,this.dust.uniforms.uOpacity.value=e.dustAmount*.55*t.opacity,this.dust.uniforms.uTurbulence.value=.45*t.turbulence,this.debris.setGradient(n,n,r,r),this.debris.uniforms.uSizeScale.value=e.debrisSize*t.particleSize*7,this.debris.uniforms.uLifeScale.value=t.particleLifetime,this.debris.uniforms.uSpeedScale.value=t.particleSpeed,this.debris.uniforms.uOpacity.value=t.opacity}_spawnPlate(e,t,n,r,i){let a=this.plateRecords[this._plateCursor];this._plateCursor=(this._plateCursor+1)%mn,a.active=!0,a.cracked=!1,a.apron=r,a.base.copy(e).setY(0),a.side.copy(t),a.lateralNorm=n,a.yaw=Math.random()*gn,a.sizeJitter=M(.85,1.35),a.thicknessJitter=M(.7,1.4),a.paintAge=this.age+i,a.crackJitter=M(.85,1.35),a.crackOverride=1/0,a.tiltJitter=M(.2,1),a.tiltHeading=Math.random()*gn,a.liftUp=Math.random()<.55,a.liftJitter=a.liftUp?M(.25,1):M(.3,1.1)}_apronRadius(e){return Math.max(.6,e.towerRockRadius*1.7)}_platePosition(e,t,n){let r=e.apron?this._apronRadius(t):t.crustWidth;return n.copy(e.base).addScaledVector(e.side,e.lateralNorm*r)}_plateSizeScale(e){return e.apron?j(1,.6,A(Math.abs(e.lateralNorm))):j(1,.55,A(Math.abs(e.lateralNorm)*2))}_plateCrackTime(e,t){let n;if(e.apron){let r=Math.abs(e.lateralNorm)*this._apronRadius(t);n=Math.min(t.crackDelay,.1)+r*.05}else n=t.crackDelay*e.crackJitter;return Math.min(e.crackOverride,e.paintAge+Math.max(.02,n))}_paveRow(e){let t=w.earth,n=this._plateAcross,r=this._plateRowSpacing/Math.max(.05,t.crustWidth);for(let t=0;t<n;t++){let i=(t+.5)/n-.5+M(-.3,.3)*r,a=A(Math.abs(i)*2);Math.random()<a*a*.45||(bn.copy(e).addScaledVector(this.direction,M(-.45,.45)*this._plateRowSpacing),this._spawnPlate(bn,this.side,i,!1,M(0,.06)))}}_paveDisc(e,t){let n=this._apronRadius(w.earth);for(let r=0;r<t;r++){let t=Math.random()*gn,r=Math.sqrt(Math.random());yn.set(Math.cos(t),0,Math.sin(t)),this._spawnPlate(e,yn,r,!0,r*n*.02)}}_fractureFx(e,t,n){let r=w.earth,i=w.global,a=T.uTime.value;W.position=this._platePosition(e,r,_n).setY(.08),W.radius=t*.45,W.direction=vn.set(Math.cos(e.tiltHeading)*n,1.6,Math.sin(e.tiltHeading)*n).normalize(),W.speed=r.debrisVelocity*.4,W.speedVariance=.8,W.spread=.8,W.inherit=null,W.anchor=null,W.size=.1,W.sizeVariance=.7,W.life=r.debrisLifetime*.7,W.lifeVariance=.5,W.spin=7,W.tint=null,W.time=a,this.debris.emit(Math.round(2*i.particleCount),W),Math.random()<.35&&(W.speed=.5,W.spread=1,W.size=.4,W.sizeVariance=.5,W.life=r.dustLifetime*.6,W.spin=.6,this.dust.emit(Math.round(2*r.dustAmount*i.particleCount),W))}_updatePlates(e){let t=w.earth,n=w.global,r=this.age,i=Math.max(.03,t.paintTime),a=Math.max(.05,t.crackSharpness);for(let o=0;o<mn;o++){let s=this.plateRecords[o],c=s.active?A((r-s.paintAge)/i):0;if(c<=0){G.position.set(0,-999,0),G.scale.setScalar(1e-4),G.quaternion.identity(),G.updateMatrix(),this.plates.setMatrixAt(o,G.matrix);continue}let l=Math.max(.05,t.plateSize*this._plateSizeScale(s)*s.sizeJitter),u=Math.max(.02,t.plateThickness*s.thicknessJitter),d=t.plateTilt*s.tiltJitter*n.randomness,f=s.liftUp?t.plateLift*s.liftJitter:-t.plateLift*t.crackDepth*s.liftJitter,p=0,m=0,h=this._plateCrackTime(s,t);if(r>=h){s.cracked||(s.cracked=!0,this._fractureFx(s,l,d));let e=r-h,t=N.outBack(A(e/a)),n=N.inOutCubic(A((e-a)/1.1));p=t,m=f*(t-n*.45)}else s.cracked=!1;let g=N.outQuint(c),_=e>0?N.inCubic(e):0,v=j(.86,1,g),y=Math.sin(Math.abs(d*p))*l*.5*(s.liftUp?1:.5);Sn.set(Math.cos(s.tiltHeading)*d*p,s.yaw,Math.sin(s.tiltHeading)*d*p,`YXZ`),Cn.setFromEuler(Sn),this._platePosition(s,t,G.position),G.position.addScaledVector(s.side,(s.lateralNorm>=0?1:-1)*p*t.plateSpread),G.position.y=m+y-(1-g)*u*1.6-_*(u*1.8+Math.max(0,m)+.3),G.quaternion.copy(Cn),G.scale.set(l*v,u,l*v),G.updateMatrix(),this.plates.setMatrixAt(o,G.matrix),e>=1&&(s.active=!1)}this.plates.count=mn,this.plates.instanceMatrix.needsUpdate=!0}_spawnRock(e,t,n,r,i=1,a=0){let o=this.rockRecords[this._rockCursor];this._rockCursor=(this._rockCursor+1)%pn,o.active=!0,o.emitted=!1,o.ring=r,o.age=-a,o.base.copy(e).setY(0),o.radial.copy(t),o.spread=n,o.sizeScale=i,o.sizeVariation=M(-.45,.65),o.scaleJitter.set(M(.85,1.25),M(.8,1.3),M(.85,1.25)),o.riseJitter=.6+Math.random()*.8,o.spinJitter=M(-1,1),o.tiltJitter=M(-.5,.5),o.lifeJitter=M(0,.5)}_rockPosition(e,t,n,r){let i=e.ring?e.spread*t.towerRockRadius:e.spread*t.crustWidth*n.randomness;return r.copy(e.base).addScaledVector(e.radial,i)}_rockScale(e,t,n,r){let i=t.rockRandomness*n.randomness,a=Math.max(.01,t.rockSize*e.sizeScale*(1+e.sizeVariation*i));return r.copy(e.scaleJitter).multiplyScalar(a)}_rockLife(e,t,n){return e.ring?Math.max(.05,t.towerRiseTime+Math.max(0,t.towerHold)):t.lifetime*.8+t.sinkDelay+e.lifeJitter*t.rockRandomness*n.randomness}_rockBreachFx(e,t){let n=w.earth;W.position=_n.copy(e).setY(.1),W.radius=t*.6,W.direction=vn.set(0,1,0),W.speed=n.debrisVelocity,W.speedVariance=.6,W.spread=.7,W.inherit=null,W.anchor=null,W.size=.14,W.sizeVariance=.7,W.life=n.debrisLifetime,W.lifeVariance=.4,W.spin=6,W.tint=null,W.time=T.uTime.value,this.debris.emit(Math.round(6*w.global.particleCount),W),this.ctx.decals.spawn(R.DUSTRING,e,{radius:t*1.6,life:1.1,intensity:n.dustAmount*.7,colorA:E(n.colorRock),colorB:E(n.colorRockDark)})}_updateRocks(e,t){let n=w.earth,r=w.global;for(let i=0;i<pn;i++){let a=this.rockRecords[i];if(a.active&&(a.age+=e,a.age>=0&&!a.emitted&&(a.emitted=!0,this._rockBreachFx(this._rockPosition(a,n,r,bn),this._rockScale(a,n,r,xn).x))),!a.active||a.age<0){G.position.set(0,-999,0),G.scale.setScalar(1e-4),G.quaternion.identity(),G.updateMatrix(),this.rocks.setMatrixAt(i,G.matrix);continue}let o=a.age,s=this._rockLife(a,n,r),c=n.riseHeight*a.riseJitter*(.5+n.groundDisplacement);this._rockScale(a,n,r,xn);let l=Math.max(.08,1/Math.max(.5,n.riseSpeed)),u;if(o<l)u=N.outBack(o/l)*c;else if(o<s){let e=(o-l)/Math.max(.001,s-l);u=c*(1-N.inCubic(e)*.12)}else{let e=A((o-s)/.8);u=c*(1-N.inOutCubic(e))-e*xn.y}if(t>0&&(u-=N.inCubic(t)*(c+xn.y*1.5)),o>s+.85||t>=1){a.active=!1;continue}let d=a.tiltJitter*n.rockRandomness*r.randomness;Sn.set(d,a.spinJitter*n.tumble*o,d*.6),Cn.setFromEuler(Sn),this._rockPosition(a,n,r,G.position),G.position.y=u-xn.y*.25,G.quaternion.copy(Cn),G.scale.copy(xn),G.updateMatrix(),this.rocks.setMatrixAt(i,G.matrix)}this.rocks.count=pn,this.rocks.instanceMatrix.needsUpdate=!0}onTravel(e){this._syncUniforms();let t=w.earth;for(;this.front>=this._nextPlateDistance&&this.u<1;){let e=A(this._nextPlateDistance/Math.max(1e-4,this.length));this.pointAt(e,_n),this._paveRow(_n),this._nextPlateDistance+=this._plateRowSpacing}let n=Math.max(.25,t.rockSpacing/Math.max(.05,t.rockCount));for(;this.front>=this._nextRockDistance&&this.u<1;){let e=A(this._nextRockDistance/Math.max(1e-4,this.length));this.pointAt(e,_n),this._spawnRock(_n,this.side,M(-1,1)*.35,!1,1,t.crackDelay*.9),this._nextRockDistance+=n}this._updatePlates(0),this._updateRocks(e,0),this._emitDust(e),this.ctx.shake.rumble(.05*t.shakeIntensity,e)}_emitDust(e){let t=w.earth,n=w.global,r=T.uTime.value,i=Math.round(this.dustEmitter.tick(e,18*t.dustAmount)*n.particleCount);i>0&&(W.position=_n.copy(this.position).setY(.12),W.radius=t.crustWidth*.4,W.direction=vn.set(0,1,0),W.speed=1.1,W.speedVariance=.7,W.spread=.9,W.inherit=null,W.anchor=null,W.size=.7,W.sizeVariance=.5,W.life=t.dustLifetime,W.lifeVariance=.4,W.spin=.7,W.tint=null,W.time=r,this.dust.emit(i,W));let a=Math.round(this.debrisEmitter.tick(e,t.pebbleRate)*n.particleCount);a>0&&(W.position=_n.copy(this.position).setY(.15),W.radius=.4,W.direction=vn.copy(this.direction).multiplyScalar(.4).setY(1),W.speed=t.debrisVelocity*.55,W.speedVariance=.7,W.spread=.8,W.size=.08,W.sizeVariance=.6,W.life=t.debrisLifetime*.8,W.spin=8,W.time=r,this.debris.emit(a,W))}onImpact(){let e=w.earth,t=w.global,n=T.uTime.value;this._towerAge=0,this.tower.visible=!0,this.tower.position.copy(this.position),this.tower.position.y=-e.towerHeight,this.tower.rotation.set(0,Math.random()*gn,0),this.tower.scale.set(e.towerWidth,e.towerHeight,e.towerWidth),this._paveDisc(this.position,hn);for(let t of this.plateRecords){if(!t.active||t.cracked)continue;let n=this._platePosition(t,e,_n).distanceTo(this.position);t.crackOverride=Math.min(t.crackOverride,this.age+.05+n*.035)}let r=Math.min(pn-8,Math.round(e.towerRocks));for(let e=0;e<r;e++){let t=e/r*gn+M(-.35,.35);yn.set(Math.cos(t),0,Math.sin(t)),this._spawnRock(this.position,yn,M(.55,1.6),!0,M(.35,.95),M(0,.3))}_n.copy(this.position).setY(.4),this.ctx.bursts.spawn($t.EARTH,_n,{radius:e.towerWidth*.5,endRadius:e.towerWidth*3.2*t.explosionIntensity,life:1.2,intensity:.55,opacity:.75*e.dustAmount,displace:.5,squash:.5,colorA:E(e.colorRock),colorB:E(e.colorRockDark),colorC:E(e.colorRockDark)}),this.ctx.decals.spawn(R.SHOCKWAVE,this.position,{radius:e.towerWidth*3.5*t.explosionIntensity,life:.8,width:.07,intensity:.8,colorA:E(e.colorRock),colorB:E(e.lightColor)}),_n.copy(this.position).setY(.3),W.position=_n,W.radius=e.towerWidth*.7,W.direction=vn.set(0,1,0),W.speed=e.debrisVelocity*2.1,W.speedVariance=.7,W.spread=.85,W.inherit=null,W.anchor=null,W.size=.2,W.sizeVariance=.8,W.life=e.debrisLifetime*1.4,W.lifeVariance=.5,W.spin=9,W.tint=null,W.time=n,this.debris.emit(Math.round(190*t.particleCount),W),W.speed=3,W.spread=1,W.size=1.7,W.life=e.dustLifetime*1.6,W.spin=.8,this.dust.emit(Math.round(120*t.particleCount),W),this.ctx.shake.add(.55*e.shakeIntensity*t.explosionIntensity,1/Math.max(.1,e.shakeDuration),17),this.ctx.flash.trigger(E(e.colorRock),e.explosionFlash*t.explosionIntensity*.3),this.lightBoost=e.lightIntensity*1.5*t.explosionIntensity,this._syncUniforms()}_towerBaseFx(e){let t=w.earth,n=w.global,r=T.uTime.value,i=Math.round(this.dustEmitter.tick(e,70*t.dustAmount)*n.particleCount);i<=0||(W.position=_n.copy(this.position).setY(.25),W.radius=t.towerWidth*.9,W.direction=vn.set(0,1,0),W.speed=1.6,W.speedVariance=.8,W.spread=1,W.inherit=null,W.anchor=null,W.size=1.2,W.sizeVariance=.6,W.life=t.dustLifetime*1.1,W.lifeVariance=.4,W.spin=.6,W.tint=null,W.time=r,this.dust.emit(i,W),W.speed=t.debrisVelocity*.7,W.size=.12,W.life=t.debrisLifetime*.8,W.spin=8,this.debris.emit(Math.round(i*.4),W))}onFade(e){let t=w.earth;this._syncUniforms();let n=0;if(this._towerAge>=0){this._towerAge+=e;let r=this._towerAge,i=Math.max(.05,t.towerRiseTime),a=i+Math.max(0,t.towerHold),o=A(r/i);n=A((r-a)/1.5);let s=t.towerHeight,c=N.outQuint(o);this.tower.scale.set(t.towerWidth,s,t.towerWidth),this.tower.position.y=-s*(1-c)-N.inCubic(n)*s*1.2;let l=Math.max(0,r-i);this.tower.rotation.z=o<1?0:Math.sin(l*21)*.022*Math.exp(-l*4.5),this.tower.visible=n<1,o<1?(this._towerBaseFx(e),this.ctx.shake.rumble(.18*t.shakeIntensity,e)):r<t.shakeDuration+i&&this.ctx.shake.rumble(.08*t.shakeIntensity,e)}this._updatePlates(n),this._updateRocks(e,n)}onDestroy(){this.tower.visible=!1,this._towerAge=-1;for(let e of this.rockRecords)e.active=!1;for(let e of this.plateRecords)e.active=!1;this.rocks.count=0,this.plates.count=0}dispose(){this.rockGeometry.dispose(),this.plateGeometry.dispose(),this.towerGeometry.dispose(),this.rockMaterial.dispose(),this.plateMaterial.dispose(),this.towerMaterial.dispose(),this.towerOutlineMaterial.dispose(),this.rocks.dispose(),this.plates.dispose(),super.dispose()}},Dn=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform vec3  uCentre;
  uniform float uRadius;
  uniform float uWidth;
  uniform float uSpin;

  varying float vAngle;
  varying float vSide;

  void main() {
    float t = position.x;
    float side = position.y;
    vAngle = t;
    vSide = side;

    float a = (t + uTime * uSpin) * TAU;
    vec3 dir = vec3(sin(a), 0.0, cos(a));
    vec3 world = uCentre + dir * (uRadius + side * uWidth);

    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`,On=`
  uniform float uTime;
  uniform float uDashes;
  uniform float uDashGap;
  uniform float uSpin;
  uniform float uLead;        // bearing of the cursor, as a 0..1 fraction
  uniform float uLeadStrength;
  uniform float uIntensity;
  uniform float uReveal;
  uniform float uInvalid;
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorEdge;
  uniform vec3  uColorInvalid;
  uniform float uGlobalGlow;

  varying float vAngle;
  varying float vSide;

  void main() {
    float profile = 1.0 - clamp(abs(vSide), 0.0, 1.0);
    profile = pow(profile, 1.6);

    // The dash pattern is welded to the strip's own parameter, and the vertex
    // shader is what rotates the strip — so the dashes creep with the ring
    // rather than sitting still in the world while it turns under them.
    float dash = 1.0;
    if (uDashes > 0.5) {
      float phase = fract(vAngle * uDashes);
      dash = 1.0 - smoothstep(1.0 - uDashGap, 1.0 - uDashGap + 0.12, phase);
    }

    // The lead marker is pinned to a *world* bearing, so it has to undo the
    // spin the vertex shader applied. Shortest way round, 0..0.5.
    float world = fract(vAngle + uTime * uSpin);
    float delta = abs(fract(world - uLead + 0.5) - 0.5);
    float lead = smoothstep(0.12, 0.0, delta) * uLeadStrength;

    float alpha = profile * (dash * uIntensity + lead) * uReveal * uOpacity;
    if (alpha < 0.004) discard;

    vec3 color = mix(uColorEdge, uColorCore, clamp(lead + profile * 0.4, 0.0, 1.0));
    color = mix(color, uColorInvalid, uInvalid);

    gl_FragColor = vec4(color * uGlobalGlow, clamp(alpha, 0.0, 1.0));
  }
`,kn=class{constructor(e){this.config=e,this.geometry=Ve(e.reachSegments+1,1),this.material=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uCentre:{value:new l},uRadius:{value:20},uWidth:{value:.05},uSpin:{value:.03},uDashes:{value:64},uDashGap:{value:.42},uLead:{value:0},uLeadStrength:{value:.9},uIntensity:{value:.7},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new c(.92,.97,1)},uColorEdge:{value:new c(.49,.42,1)},uColorInvalid:{value:new c(1,.41,.36)}}),vertexShader:Dn,fragmentShader:On}),this.mesh=new r(this.geometry,this.material),this.mesh.name=`ReachRing`,this.mesh.layers.set(k.VFX),this.mesh.renderOrder=5,this.mesh.frustumCulled=!1}get object3D(){return this.mesh}update(e,t,n,r,i){let a=this.config,o=this.material.uniforms;o.uCentre.value.set(e.x,a.height,e.z),o.uRadius.value=Math.max(.2,n),o.uWidth.value=a.reachWidth,o.uSpin.value=a.reachSpin,o.uDashes.value=Math.max(0,Math.round(a.reachDashes)),o.uDashGap.value=a.reachDashGap,o.uLead.value=(t/(Math.PI*2)%1+1)%1,o.uLeadStrength.value=a.reachLead,o.uIntensity.value=a.reach,o.uReveal.value=r,o.uInvalid.value=+!i,o.uOpacity.value=a.opacity*w.global.opacity,o.uColorCore.value.copy(E(a.colorCore)),o.uColorEdge.value.copy(E(a.colorEdge)),o.uColorInvalid.value.copy(E(a.colorInvalid)),this.mesh.visible=a.reach>.001}dispose(){this.geometry.dispose(),this.material.dispose()}},An=`
  float archDistance(vec2 p, float hw, float spring) {
    return p.y <= spring
      ? hw - abs(p.x)
      : hw - length(vec2(p.x, p.y - spring));
  }
`,jn=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Mn=`
  uniform float uTime;
  uniform float uQuadW;
  uniform float uQuadD;
  uniform float uHalfWidth;   // half the clear span, metres
  uniform float uDepth;       // half-depth of the slot, metres
  uniform float uJambPad;
  uniform float uEdge;
  uniform float uEdgeGlow;
  uniform float uSoftness;
  uniform float uFill;
  uniform float uTicks;
  uniform float uTickWidth;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uReveal;
  uniform float uInvalid;
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorEdge;
  uniform vec3  uColorInvalid;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}

  #define TAU 6.28318530718

  float sdBox(vec2 p, vec2 b) {
    vec2 d = abs(p) - b;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
  }

  void main() {
    vec2 p = vec2((vUv.x - 0.5) * uQuadW, (vUv.y - 0.5) * uQuadD);

    // The slot sweeps open from the middle of the span outward, so the
    // threshold is drawn *by* the caster rather than switched on.
    float span = uHalfWidth * Easing_outCubic(uReveal);

    float slot = sdBox(p, vec2(span, uDepth)) - 0.1;
    float padL = length(p - vec2(-span, 0.0)) - uJambPad;
    float padR = length(p - vec2( span, 0.0)) - uJambPad;
    float d = min(slot, min(padL, padR));

    float aa = fwidth(d) + uSoftness;
    if (d > uEdge + aa * 3.0) discard;

    float outline = (1.0 - smoothstep(uEdge - aa, uEdge + aa, abs(d))) * uEdgeGlow;
    float interior = smoothstep(aa, -aa, d);

    // Rungs across the slot: the stones will land on a spacing, and the rungs
    // are the reading of that spacing before anything is built.
    float rung = 0.0;
    if (uTicks > 0.5) {
      float phase = fract((p.x / max(0.05, span * 2.0) + 0.5) * uTicks);
      rung = (1.0 - smoothstep(uTickWidth, uTickWidth + 0.05, abs(phase - 0.5)))
             * interior * smoothstep(0.0, 0.35, 1.0 - abs(p.y) / max(0.05, uDepth));
    }

    // A centre line down the middle of the wall — where the surface will hang.
    float spine = (1.0 - smoothstep(0.02, 0.05, abs(p.y))) * interior;

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float fill = interior * uFill;
    float lines = (outline + rung * 0.7 + spine * 0.5) * breathe;

    float alpha = clamp(fill + lines, 0.0, 1.0) * uOpacity * uReveal;
    if (alpha < 0.004) discard;

    vec3 color = uColorEdge * fill + uColorCore * lines;
    color = mix(color, uColorInvalid * (fill + lines), uInvalid);
    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,Nn=`
  uniform float uTime;
  uniform float uQuadW;
  uniform float uQuadH;
  uniform float uHalfWidth;
  uniform float uSpring;
  uniform float uLine;
  uniform float uGlow;
  uniform float uFill;
  uniform float uFillFalloff;
  uniform float uDashes;
  uniform float uDashGap;
  uniform float uScroll;
  uniform float uNoise;
  uniform float uNoiseScale;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uReveal;      // 0..1 overall
  uniform float uDraw;        // 0..1 how far up the contour has been drawn
  uniform float uInvalid;
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorEdge;
  uniform vec3  uColorInvalid;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}
  ${An}

  #define TAU 6.28318530718

  void main() {
    vec2 p = vec2((vUv.x - 0.5) * uQuadW, vUv.y * uQuadH);

    float hw = max(0.05, uHalfWidth);
    float spring = max(0.05, uSpring);
    float d = archDistance(p, hw, spring);

    float aa = fwidth(d) + 0.012;
    if (d < -uLine - aa * 3.0) discard;

    /* --- how far up the contour we have got --- */
    // Arc length from the floor, along the jamb and then round the arch, in
    // metres — the same parameter the stones are ordered by when they fly in.
    float along = p.y <= spring
      ? p.y
      : spring + atan(max(p.y - spring, 0.0), max(abs(p.x), 1e-4)) * hw;
    float total = spring + hw * 1.5708;
    float drawn = smoothstep(uDraw * total + 0.35, uDraw * total - 0.25, along);

    /* --- the contour line, dashed and climbing --- */
    float line = 1.0 - smoothstep(uLine - aa, uLine + aa, abs(d));
    float dash = 1.0;
    if (uDashes > 0.05) {
      float phase = fract((along - uTime * uScroll) * uDashes);
      dash = 1.0 - smoothstep(1.0 - uDashGap, 1.0 - uDashGap + 0.15, phase);
    }
    line *= mix(0.35, 1.0, dash) * drawn;

    /* --- the wash inside the opening --- */
    float interior = smoothstep(-aa, aa, d) * drawn;
    // Weighted to the contour, not the middle: what is being promised is where
    // the stone goes, and a flat panel of light reads as a wall.
    float wash = pow(clamp(1.0 - d / max(0.2, hw), 0.0, 1.0), uFillFalloff);
    float n = fbm3(vec3(p * uNoiseScale, uTime * 0.25)) * 0.5 + 0.5;
    wash *= mix(1.0, n, uNoise);

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float fill = interior * wash * uFill;
    float lines = line * uGlow * breathe;

    float alpha = clamp(fill + lines, 0.0, 1.0) * uOpacity * uReveal;
    if (alpha < 0.004) discard;

    vec3 color = uColorEdge * fill + uColorCore * lines;
    color = mix(color, uColorInvalid * (fill + lines), uInvalid);
    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,Pn=class{constructor(){this.group=new y,this.group.name=`GateIndicator`,this.group.matrixAutoUpdate=!1,this.thresholdGeometry=new v(1,1,1,1).rotateX(-Math.PI/2),this.thresholdMaterial=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uQuadW:{value:6},uQuadD:{value:3},uHalfWidth:{value:1.8},uDepth:{value:.55},uJambPad:{value:.62},uEdge:{value:.075},uEdgeGlow:{value:2.4},uSoftness:{value:.05},uFill:{value:.24},uTicks:{value:9},uTickWidth:{value:.055},uPulse:{value:.2},uPulseSpeed:{value:1.8},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new c(.95,1,.85)},uColorEdge:{value:new c(.43,.88,.16)},uColorInvalid:{value:new c(1,.41,.36)}}),vertexShader:jn,fragmentShader:`
        float Easing_outCubic(float t) { return 1.0 - pow(1.0 - clamp(t, 0.0, 1.0), 3.0); }
        ${Mn}
      `}),this.threshold=new r(this.thresholdGeometry,this.thresholdMaterial),this.threshold.name=`GateThreshold`,this.threshold.layers.set(k.VFX),this.threshold.renderOrder=5,this.threshold.frustumCulled=!1,this.ghostGeometry=new v(1,1,1,1).translate(0,.5,0),this.ghostMaterial=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uQuadW:{value:6},uQuadH:{value:5},uHalfWidth:{value:1.8},uSpring:{value:2.5},uLine:{value:.075},uGlow:{value:2.2},uFill:{value:.14},uFillFalloff:{value:1.4},uDashes:{value:1.6},uDashGap:{value:.42},uScroll:{value:1.1},uNoise:{value:.35},uNoiseScale:{value:1.3},uPulse:{value:.2},uPulseSpeed:{value:1.8},uReveal:{value:0},uDraw:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new c(.95,1,.85)},uColorEdge:{value:new c(.43,.88,.16)},uColorInvalid:{value:new c(1,.41,.36)}}),vertexShader:jn,fragmentShader:Nn}),this.ghost=new r(this.ghostGeometry,this.ghostMaterial),this.ghost.name=`GateGhost`,this.ghost.layers.set(k.VFX),this.ghost.renderOrder=6,this.ghost.frustumCulled=!1,this.reach=new kn(w.gate),this.group.add(this.threshold,this.ghost,this.reach.object3D),this.group.visible=!1}get object3D(){return this.group}update(e,t,n,r,i,a,o,s){let c=w.gate,l=c.opacity*w.global.opacity,u=+!s,d=A(o),f=Math.max(.1,r*.5),p=Math.max(.1,i),m=e.x+Math.sin(t)*n,h=e.z+Math.cos(t)*n,g=(f+c.jambPad+.4)*2,_=(c.thresholdDepth+c.jambPad+.4)*2,v=this.thresholdMaterial.uniforms;v.uQuadW.value=g,v.uQuadD.value=_,v.uHalfWidth.value=f,v.uDepth.value=c.thresholdDepth,v.uJambPad.value=c.jambPad,v.uEdge.value=c.edge,v.uEdgeGlow.value=c.edgeGlow,v.uSoftness.value=c.softness,v.uFill.value=c.fill,v.uTicks.value=Math.max(0,Math.round(c.ticks)),v.uTickWidth.value=c.tickWidth,v.uPulse.value=c.pulse,v.uPulseSpeed.value=c.pulseSpeed,v.uReveal.value=d,v.uInvalid.value=u,v.uOpacity.value=l,v.uColorCore.value.copy(E(c.colorCore)),v.uColorEdge.value.copy(E(c.colorEdge)),v.uColorInvalid.value.copy(E(c.colorInvalid)),this.threshold.position.set(m,c.height,h),this.threshold.rotation.set(0,t,0),this.threshold.scale.set(g,1,_);let y=(f+.5)*2,b=p+f+.6,x=this.ghostMaterial.uniforms;x.uQuadW.value=y,x.uQuadH.value=b,x.uHalfWidth.value=f,x.uSpring.value=p,x.uLine.value=c.ghostLine,x.uGlow.value=c.ghostGlow*c.ghost,x.uFill.value=c.ghostFill*c.ghost,x.uFillFalloff.value=c.ghostFillFalloff,x.uDashes.value=c.ghostDashes,x.uDashGap.value=c.ghostDashGap,x.uScroll.value=c.ghostScroll,x.uNoise.value=c.ghostNoise,x.uNoiseScale.value=c.ghostNoiseScale,x.uPulse.value=c.pulse,x.uPulseSpeed.value=c.pulseSpeed,x.uReveal.value=d,x.uDraw.value=N.outCubic(A(d/Math.max(.05,c.ghostRise))),x.uInvalid.value=u,x.uOpacity.value=l,x.uColorCore.value.copy(E(c.colorCore)),x.uColorEdge.value.copy(E(c.colorEdge)),x.uColorInvalid.value.copy(E(c.colorInvalid)),this.ghost.position.set(m,.01,h),this.ghost.rotation.set(0,t,0),this.ghost.scale.set(y,b,1),this.ghost.visible=c.ghost>.001,this.reach.update(e,t,a,d,s)}setVisible(e){this.group.visible=e}dispose(){this.thresholdGeometry.dispose(),this.thresholdMaterial.dispose(),this.ghostGeometry.dispose(),this.ghostMaterial.dispose(),this.reach.dispose()}},Fn=160,In=[17,43],Ln=Math.PI/2,K={},Rn=new l,zn=new l,Bn=new l,Vn=new l,Hn=new l,Un=new l,Wn=new l,Gn=new l,Kn=new l,qn=new l,Jn=new l,Yn=new l(0,1,0),Xn=new d,Zn=new t,Qn=new t().makeScale(1e-4,1e-4,1e-4).setPosition(0,-999,0),$n=new ne,er=new ne,tr=new s,nr=new c,rr=new c,ir=220,ar=e=>e-Math.floor(e),or=e=>ar(Math.sin(e*127.1+311.7)*43758.5453);function sr(t,n,r){let i=new e(.34,.5,1.3,10,6,!1);i.rotateZ(Math.PI/2);let a=i.attributes.position;for(let e=0;e<a.count;e++){let i=a.getX(e),o=a.getY(e),s=a.getZ(e),c=Math.atan2(s,o),l=i/1.3+.5,u=1+.11*Math.sin(c*5+t+l*3),d=1+r*Math.exp(-(((l-(.25+.5*or(t)))*5)**2)),f=1+.08*(or(t*9.1+e*.37)-.5),p=u*d*f,m=Math.sin(l*Math.PI)*n;a.setXYZ(e,i,o*p+m*.18,s*p)}return i.computeVertexNormals(),i}function cr(){let e=[[0,0,0],[-.2,.28,.05],[.2,.28,.05],[-.27,.62,.07],[.27,.62,.07],[0,.34,.1],[0,1,.02],[-.1,.85,.05],[.1,.85,.05]],t=[0,1,5,0,5,2,1,3,5,2,5,4,3,7,5,4,5,8,7,6,5,8,5,6],n=new ee;return n.setAttribute(`position`,new h(new Float32Array(e.flat()),3)),n.setIndex(t),n.computeVertexNormals(),n}var lr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ur=`
  uniform float uTime;
  uniform float uQuadW;
  uniform float uQuadH;
  uniform float uHalfWidth;   // half the clear span, metres
  uniform float uSpring;      // height of the springing line, metres
  uniform float uOpen;        // 0..1 aperture — the surface floods the opening
  uniform float uSpin;
  uniform float uTwist;
  uniform float uFocus;       // height of the vortex focus, × uSpring
  uniform float uTurbulence;
  uniform float uNoiseScale;
  uniform float uFlow;
  uniform float uCore;
  uniform float uCoreSize;
  uniform float uColumn;
  uniform float uRim;         // the glow that hugs the arch
  uniform float uRimWidth;    // how far into the opening it reaches, metres
  uniform float uRimFalloff;  // how fast it gives way to the middle
  uniform float uRimHot;      // the white lip right against the stone
  uniform float uUpdraft;
  uniform float uClear;       // how far the middle of the funnel opens up
  uniform float uClearSize;   // radius of that clearing, × the half-span
  uniform float uClearFalloff;
  uniform float uHalo;
  uniform float uHaloWidth;
  uniform float uIgnite;      // 0..1 spike the moment the gate lights
  uniform float uSurface;     // 0 = the vortex, 1 = the halo around it
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorMid;
  uniform vec3  uColorDeep;
  uniform vec3  uColorRim;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${An}

  #define TAU 6.28318530718

  void main() {
    /* ---- uv → metres, measured from the middle of the threshold ---- */
    vec2 p = vec2((vUv.x - 0.5) * uQuadW, vUv.y * uQuadH);

    float hw = max(0.05, uHalfWidth * uOpen);
    float spring = max(0.05, uSpring * uOpen);
    float d = archDistance(p, hw, spring);
    float aa = fwidth(d) + 0.012;
    float inside = smoothstep(-aa, aa, d);

    /* ---- the halo: light spilling out onto the stones ---- */
    if (uSurface > 0.5) {
      float beyond = max(-d, 0.0);
      float glow = exp(-beyond / max(0.03, uHaloWidth));
      float alpha = glow * (1.0 - inside) * uHalo * uOpen;
      // Nothing glows below the floor line, or the halo reads as a puddle the
      // gate is floating on.
      alpha *= smoothstep(-0.15, 0.3, p.y);
      alpha *= uOpacity;
      if (alpha < 0.004) discard;

      vec3 haloColor = mix(uColorRim, uColorMid, 0.4) * (1.0 + uIgnite * 1.8);
      gl_FragColor = vec4(haloColor * uGlobalGlow * alpha, alpha);
      return;
    }

    if (inside < 0.004) discard;

    /* ---- the wisps ---- */
    vec2 q = vec2(p.x, p.y - spring * uFocus);
    float r = length(q) / max(0.2, hw);

    // The sampling frame is *sheared* about the focus, harder toward the
    // middle, rather than a spiral being drawn into it. Differential rotation
    // is what makes a surface read as turning; a literal log-spiral band reads
    // as a decal stuck over the opening, which is exactly what it looked like.
    float rot = uTime * uSpin * TAU + uTwist / max(r, 0.22);
    float cs = cos(rot);
    float sn = sin(rot);
    vec2 sheared = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs);

    // Two octaves, the second warped by the first: long curved wisps that fold
    // over each other, the way smoke caught in a draught does.
    float n1 = fbm3(vec3(sheared * uNoiseScale, uTime * uFlow));
    float n2 = fbm3(vec3(sheared * uNoiseScale * 2.1 + n1 * 1.6, uTime * uFlow * 1.3 + 7.0));
    float wisp = clamp(0.5 + (n1 * 0.55 + n2 * 0.75) * uTurbulence, 0.0, 1.0);

    /* ---- where the light sits ---- */
    // Driven by the distance *into the opening*, so the bright band follows the
    // jambs up and round the keystone — it hugs the arch the way light does
    // where a portal meets its frame. The middle is the dimmest part of the
    // surface, and that contrast is the whole depth of the thing: a gate lit
    // evenly from edge to edge is a sheet of paper.
    float edge = pow(clamp(1.0 - d / max(0.05, uRimWidth), 0.0, 1.0), uRimFalloff);

    // Fog in the middle, the gate's own green in the wisps, and more of it the
    // closer to the frame you get.
    vec3 color = mix(uColorDeep, uColorMid, wisp * (0.45 + 0.5 * edge));
    color = mix(color, uColorRim, clamp(edge * uRim, 0.0, 1.0));
    // The white lip right against the stone. A high power, so it is a lip and
    // not a wash — this is the only part of the surface allowed to blow out.
    color += uColorCore * pow(edge, 4.0) * uRimHot;

    /* ---- what is left hanging in the middle ---- */
    float core = pow(clamp(1.0 - r / max(0.05, uCoreSize), 0.0, 1.0), 2.0) * uCore;
    float column = exp(-abs(p.x) / max(0.05, hw * 0.5)) * uColumn;
    // Tinted with the body colour rather than the core white: whatever light is
    // left in the middle is haze hanging in the opening, not a lamp behind it.
    color += uColorMid * (core + column * (0.4 + 0.6 * wisp));

    // Light streaming up the inside of the jambs — the read that says the gate
    // is pouring energy rather than hanging it.
    float updraft = fbm3(vec3(p.x * 3.0, p.y * 0.7 - uTime * 1.7, 11.0)) * 0.5 + 0.5;
    color += uColorRim * updraft * edge * uUpdraft * 0.5;

    color *= 1.0 + uIgnite * 2.2;

    /* ---- the way through ---- */
    // A gate is a hole in the world, so the middle of the funnel opens up: the
    // alpha falls away toward the focus and the scene behind shows through it,
    // while the surface stays solid out at the frame. The wisps still cross the
    // clearing — what opens is the *space between* them — so a wisp sweeping
    // through the middle still catches the light on its way past.
    float clearing = uClear * pow(clamp(1.0 - r / max(0.05, uClearSize), 0.0, 1.0), uClearFalloff);
    float body = clamp(0.9 + 0.1 * wisp + edge, 0.0, 1.0);
    float alpha = inside * uOpacity * mix(body, body * (0.2 + 0.55 * wisp), clearing);
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,dr=class extends Se{constructor(e){super(`portal`,e)}createShaders(){let e=this.ctx.environment;this.stoneMaterial=dn(e,1),this.stoneGeometries=In.map((e,t)=>sr(e,.5+t*.4,.22+t*.1)),this.stoneMeshes=this.stoneGeometries.map((e,t)=>{let n=new p(e,this.stoneMaterial,Fn);return n.name=`PortalBoughs:${t}`,n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,n.layers.set(k.WORLD),this.group.add(n),n}),this.surfaceGeometry=new v(1,1,1,1).translate(0,.5,0),this.surfaceMaterial=this._createSurfaceMaterial(!1),this.surface=new r(this.surfaceGeometry,this.surfaceMaterial),this.surface.name=`PortalSurface`,this.surface.layers.set(k.VFX),this.surface.renderOrder=3,this.surface.frustumCulled=!1,this.surface.visible=!1,this.group.add(this.surface),this.haloMaterial=this._createSurfaceMaterial(!0),this.halo=new r(this.surfaceGeometry,this.haloMaterial),this.halo.name=`PortalHalo`,this.halo.layers.set(k.VFX),this.halo.renderOrder=4,this.halo.frustumCulled=!1,this.halo.visible=!1,this.group.add(this.halo),this.leafGeometry=cr(),this.leafMaterial=new C({color:16777215,roughness:.55,metalness:0,side:2}),this.leafMesh=new p(this.leafGeometry,this.leafMaterial,ir),this.leafMesh.name=`PortalLeaves`,this.leafMesh.frustumCulled=!1,this.leafMesh.count=0,this.leafMesh.layers.set(k.WORLD),this.group.add(this.leafMesh);for(let e=0;e<ir;e++)this.leafMesh.setColorAt(e,rr.setRGB(1,1,1));this.leafRecords=[];for(let e=0;e<ir;e++)this.leafRecords.push({contour:0,offset:0,yaw:0,roll:0,pitch:0,size:1,delay:0,phase:0,shade:0});this._leafCount=0,this.stoneRecords=[];for(let e=0;e<Fn;e++)this.stoneRecords.push({active:!1,landed:!1,keystone:!1,variant:e%In.length,contour:0,course:0,delay:0,depthJitter:0,sizeJitter:new l(1,1,1),tiltJitter:new l,spinAxis:new l(0,1,0),spinAmount:0,arcJitter:1,startJitter:1});this._stoneCount=0,this._seamDistance=0,this._buildAge=-1,this._portalAge=-1,this._closeAge=-1,this._yaw=0}_createSurfaceMaterial(e){return new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:e?2:1,side:2,toneMapped:!1,uniforms:{uTime:T.uTime,uGlobalGlow:T.uGlobalGlow,uQuadW:{value:4},uQuadH:{value:4},uHalfWidth:{value:1.8},uSpring:{value:2.5},uOpen:{value:0},uSpin:{value:.22},uTwist:{value:1.1},uFocus:{value:.62},uTurbulence:{value:.55},uNoiseScale:{value:2.2},uFlow:{value:.35},uCore:{value:1.35},uCoreSize:{value:.42},uColumn:{value:.6},uRim:{value:.9},uRimWidth:{value:.95},uRimFalloff:{value:2.2},uRimHot:{value:1.2},uUpdraft:{value:.8},uClear:{value:1},uClearSize:{value:.66},uClearFalloff:{value:1.5},uHalo:{value:1.1},uHaloWidth:{value:.55},uIgnite:{value:0},uSurface:{value:+!!e},uOpacity:{value:1},uColorCore:{value:new c(.96,1,.85)},uColorMid:{value:new c(.47,.94,.15)},uColorDeep:{value:new c(.07,.25,.08)},uColorRim:{value:new c(.78,1,.43)}},vertexShader:lr,fragmentShader:ur})}createParticles(){let e=this.ctx.particles;this.motes=e.get(`portal.motes`,{capacity:2400,shape:I.SOFT,additive:!0,curl:!0,softFade:.5}),this.motes.uniforms.uGravity.value.set(0,.35,0),this.motes.uniforms.uDrag.value=.7,this.motes.uniforms.uEndSize.value=.15,this.motes.uniforms.uFadeIn.value=.18,this.motes.uniforms.uFadeOut.value=.55,this.motes.uniforms.uTurbFrequency.value=.7,this.mist=e.get(`portal.mist`,{capacity:1200,shape:I.SMOKE,additive:!1,curl:!0,softFade:1}),this.mist.uniforms.uGravity.value.set(0,.5,0),this.mist.uniforms.uDrag.value=1.8,this.mist.uniforms.uEndSize.value=2.6,this.mist.uniforms.uFadeIn.value=.25,this.mist.uniforms.uFadeOut.value=.5,this.dust=e.get(`portal.dust`,{capacity:1600,shape:I.SMOKE,additive:!1,curl:!0,softFade:1}),this.dust.uniforms.uGravity.value.set(0,.2,0),this.dust.uniforms.uDrag.value=2.2,this.dust.uniforms.uEndSize.value=2.8,this.dust.uniforms.uFadeOut.value=.35,this.debris=e.get(`portal.debris`,{capacity:1400,shape:I.CHIP,additive:!1,lit:!0,softFade:.25}),this.debris.uniforms.uGravity.value.set(0,-13,0),this.debris.uniforms.uDrag.value=.25,this.debris.uniforms.uEndSize.value=.9,this.debris.uniforms.uFadeOut.value=.7,this.moteEmitter=new L,this.mistEmitter=new L,this.seamEmitter=new L}get instanceCount(){return this._stoneCount}get impactDuration(){return 1/0}get fadeDuration(){return Math.max(.2,w.portal.closeTime)}get isPersistent(){return!0}get wantsCamera(){return!this.isActive||this._closeAge>=0?!1:this._portalAge<0||this._portalAge<w.portal.openTime+.6}lightShimmer(){let e=w.portal;if(this._portalAge<0)return .05;let t=A(this._portalAge/Math.max(.05,e.openTime)),n=1-e.lightFlicker*(.5+.5*Math.sin(this.age*7.3)*Math.sin(this.age*2.1)),r=this._closeAge>=0?1-A(this._closeAge/(this.fadeDuration*.5)):1;return t*n*r}onSpawn(){this.moteEmitter.reset(),this.mistEmitter.reset(),this.seamEmitter.reset();for(let e of this.stoneRecords)e.active=!1;for(let e of this.stoneMeshes)e.count=0;this.leafMesh.count=0,this._leafCount=0,this._stoneCount=0,this._buildAge=-1,this._portalAge=-1,this._closeAge=-1,this._seamDistance=0,this._ignite=0,this.surface.visible=!1,this.halo.visible=!1,this._yaw=Math.atan2(this.direction.x,this.direction.z);let e=w.portal,t=w.global;this.ctx.flash.trigger(E(e.colorCastFlash),e.castFlash*t.explosionIntensity),K.position=this._handPoint(Rn),K.radius=.18,K.direction=zn.copy(this.direction).setY(.35).normalize(),K.speed=4.2,K.speedVariance=.7,K.spread=.7,K.inherit=null,K.anchor=null,K.size=e.moteSize*1.2,K.sizeVariance=.7,K.life=e.moteLife*.5,K.lifeVariance=.5,K.spin=0,K.tint=null,K.time=T.uTime.value,this.motes.emit(Math.round(26*t.particleCount),K)}_contourLength(e){return Math.max(.2,e.gateHeight)+Math.max(.1,e.gateWidth*.5)*Ln}_contourFrame(e,t,n,r){let i=Math.max(.1,n.gateWidth*.5),a=Math.max(.2,n.gateHeight),o=e<0?-1:1,s=A(Math.abs(e))*this._contourLength(n);if(s<=a)r.set(o*i,s,0),Un.set(0,1,0),Wn.set(o,0,0);else{let e=Math.min(Ln,(s-a)/i),t=Math.cos(e),n=Math.sin(e);r.set(o*i*t,a+i*n,0),Un.set(-o*n,t,0),Wn.set(o*t,n,0)}let c=n.stoneSize*.45+t*Math.max(.05,n.stoneCourseStep);return r.addScaledVector(Wn,c),r}_handPoint(e){let t=w.portal;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_toWorld(e,t){return t.copy(this.position).setY(0).addScaledVector(this.side,e.x).addScaledVector(Yn,e.y).addScaledVector(this.direction,e.z)}_spawnStone(e,t,n){if(this._stoneCount>=Fn)return;let r=this.stoneRecords[this._stoneCount++],i=w.portal.stoneRandomness*w.global.randomness;r.active=!0,r.landed=!1,r.keystone=Math.abs(e)>=.999,r.contour=e,r.course=t,r.delay=n,r.depthJitter=M(-1,1),r.sizeJitter.set(1+M(-.18,.3)*i,1+M(-.25,.2)*i,1+M(-.2,.35)*i),r.tiltJitter.set(M(-1,1),M(-1,1),M(-1,1)),r.spinAxis.set(M(-1,1),M(-1,1),M(-1,1)).normalize(),r.spinAmount=M(-1,1),r.arcJitter=M(.6,1.4),r.startJitter=M(.75,1.3)}_layArch(){let e=w.portal;this._stoneCount=0;for(let e of this.stoneRecords)e.active=!1;let t=Math.max(1,Math.round(e.stoneCourses)),n=Math.max(3,Math.round(this._contourLength(e)/Math.max(.15,e.stoneStep)));for(let r=0;r<t;r++){let t=r*.07;for(let i=-1;i<=1;i+=2)for(let a=0;a<n;a++){let o=(a+.5)/n*i;this._spawnStone(o,r,Math.abs(o)*e.buildTime+t)}this._spawnStone(1,r,e.buildTime+t+.05)}let r=Math.min(Fn-this._stoneCount,10);for(let e=0;e<r;e++){let n=M(.02,.3)*(e%2==0?1:-1);this._spawnStone(n,t-1+M(.55,1.5),M(0,.35))}this._leafCount=ir;for(let t=0;t<ir;t++){let n=this.leafRecords[t];n.contour=(t%2==0?1:-1)*M(.04,1),n.offset=M(.1,1.4),n.yaw=M(-1,1),n.roll=M(0,Math.PI*2),n.pitch=M(.2,1.2),n.size=M(.55,1.25),n.phase=M(0,6.28),n.shade=Math.random(),n.delay=Math.abs(n.contour)*e.buildTime+e.stoneFly*.5+M(0,.5)}}_updateLeaves(){let e=w.portal;if(this._buildAge<0||this._leafCount===0){this.leafMesh.count=0;return}let t=this._closeAge>=0,n=Math.max(.2,e.closeTime),r=this.age;for(let i=0;i<this._leafCount;i++){let a=this.leafRecords[i],o=N.outCubic(A((this._buildAge-a.delay)/.55))*a.size*e.leafSize;if(t&&(o*=1-N.inCubic(A(this._closeAge/(n*.6)))),o<.002){this.leafMesh.setMatrixAt(i,Qn);continue}this._contourFrame(a.contour,a.offset,e,Bn),Bn.z+=a.yaw*e.gateDepth*.4,this._toWorld(Bn,Vn),zn.copy(this.side).multiplyScalar(Wn.x).addScaledVector(Yn,Wn.y).multiplyScalar(1-a.pitch*.4).addScaledVector(this.side,Un.x*a.pitch*.5).addScaledVector(Yn,Un.y*a.pitch*.5).addScaledVector(this.direction,a.yaw*.6).normalize(),$n.setFromUnitVectors(Yn,zn),er.setFromAxisAngle(zn,a.roll+Math.sin(r*1.6+a.phase)*.18),$n.premultiply(er),Xn.position.copy(Vn),Xn.quaternion.copy($n),Xn.scale.setScalar(o),Xn.updateMatrix(),this.leafMesh.setMatrixAt(i,Xn.matrix),rr.copy(E(e.colorLeaf)).lerp(E(e.colorLeafLight),a.shade),this.leafMesh.setColorAt(i,rr)}this.leafMesh.count=this._leafCount,this.leafMesh.instanceMatrix.needsUpdate=!0,this.leafMesh.instanceColor&&(this.leafMesh.instanceColor.needsUpdate=!0)}_landFx(e,t,n){let r=w.portal,i=w.global;K.position=Rn.copy(e),K.radius=t*.5,K.direction=zn.set(M(-.4,.4),-.4,M(-.4,.4)).normalize(),K.speed=r.debrisVelocity*(n?1.4:.7),K.speedVariance=.7,K.spread=.9,K.inherit=null,K.anchor=null,K.size=r.debrisSize,K.sizeVariance=.7,K.life=r.debrisLifetime*.8,K.lifeVariance=.5,K.spin=8,K.tint=null,K.time=T.uTime.value,this.debris.emit(Math.round((n?26:5)*i.particleCount),K),K.speed=.9,K.spread=1,K.size=r.dustSize*(n?1.6:.8),K.sizeVariance=.5,K.life=r.dustLifetime*.7,K.spin=.6,this.dust.emit(Math.round((n?22:4)*r.dustAmount*i.particleCount),K),this.ctx.shake.add((n?r.keystoneShake:r.landShake)*r.shakeIntensity*i.explosionIntensity,n?1.4:4.5,n?15:22)}_hideStone(e){for(let t of this.stoneMeshes)t.setMatrixAt(e,Qn)}_updateStones(e){let t=w.portal,n=w.global,r=Math.max(.05,t.stoneFly),i=this._closeAge>=0,a=Math.max(.2,t.closeTime);if(this._buildAge<0){for(let e of this.stoneMeshes)e.count=0;return}for(let e=0;e<Fn;e++){let n=this.stoneRecords[e],o=this._buildAge-n.delay;if(!n.active||o<0){this._hideStone(e);continue}this._contourFrame(n.contour,n.course,t,Bn),Bn.z+=n.depthJitter*Math.max(0,t.gateDepth*.5-t.stoneSize*.3),this._toWorld(Bn,Vn),Hn.copy(Vn).addScaledVector(this.side,Wn.x*t.stoneArc*n.arcJitter),Hn.y=-t.stoneStart*n.startJitter;let s=A(o/r),c=N.outCubic(s);Xn.position.lerpVectors(Hn,Vn,c);let l=Math.sin(Math.PI*s)*t.stoneArc*.35*n.spinAmount;Xn.position.addScaledVector(this.side,Un.x*l),Xn.position.y+=Un.y*l,s>=1&&!n.landed&&(n.landed=!0,this._landFx(Vn,t.stoneSize,n.keystone)),Gn.copy(this.side).multiplyScalar(Un.x).addScaledVector(Yn,Un.y).normalize(),Kn.copy(this.side).multiplyScalar(Wn.x).addScaledVector(Yn,Wn.y).normalize(),qn.crossVectors(Gn,Kn).normalize(),Zn.makeBasis(Gn,Kn,qn),$n.setFromRotationMatrix(Zn);let u=t.stoneTilt*w.global.randomness;if(tr.set(n.tiltJitter.x*u,n.tiltJitter.y*u,n.tiltJitter.z*u),$n.multiply(er.setFromEuler(tr)),s<1){let e=1-s;er.setFromAxisAngle(n.spinAxis,n.spinAmount*t.stoneSpin*e*e),$n.premultiply(er)}if(Jn.copy(n.sizeJitter).multiplyScalar(Math.max(.02,t.stoneSize)),Jn.x*=1.18,Jn.y*=.86,i){let e=(1-A(Math.abs(n.contour)))*a*.4,r=A((this._closeAge-e)/(a*.55)),i=N.inCubic(r);Xn.position.y-=i*(Vn.y+t.stoneSize*2+.6),Xn.position.addScaledVector(this.side,Wn.x*i*.35),er.setFromAxisAngle(n.spinAxis,n.spinAmount*i*2.2),$n.premultiply(er),Jn.multiplyScalar(1-i*.2)}Xn.quaternion.copy($n),Xn.scale.copy(Jn),Xn.updateMatrix();for(let t=0;t<this.stoneMeshes.length;t++)t===n.variant?this.stoneMeshes[t].setMatrixAt(e,Xn.matrix):this.stoneMeshes[t].setMatrixAt(e,Qn)}for(let e of this.stoneMeshes)e.count=Fn,e.instanceMatrix.needsUpdate=!0;this._buildAge>=0&&this._portalAge<0&&this.ctx.shake.rumble(.05*t.shakeIntensity*n.explosionIntensity,e)}_aperture(){let e=w.portal;if(this._portalAge<0)return 0;let t=N.outCubic(A(this._portalAge/Math.max(.05,e.openTime)));return this._closeAge<0?t:t*(1-N.inCubic(A(this._closeAge/(this.fadeDuration*.45))))}_syncUniforms(){let e=w.portal,t=w.global,n=E(e.colorRock),r=E(e.colorRockDark),i=this.stoneMaterial.userData.uniforms;i.uColorRock.value.copy(n),i.uColorDark.value.copy(r),i.uColorMoss.value.copy(E(e.colorMoss)),i.uGlowColor.value.copy(E(e.colorMid)),i.uGlow.value=0;let a=Math.max(0,e.overlap),o=Math.max(.1,e.gateWidth*.5)+a,s=Math.max(.2,e.gateHeight)+a,c=(o+e.haloWidth+.5)*2,l=s+o+e.haloWidth+.5,u=this._aperture();for(let t of[this.surfaceMaterial,this.haloMaterial]){let n=t.uniforms;n.uQuadW.value=c,n.uQuadH.value=l,n.uHalfWidth.value=o,n.uSpring.value=s,n.uOpen.value=u,n.uSpin.value=e.spin,n.uTwist.value=e.twist,n.uFocus.value=e.focus,n.uTurbulence.value=e.turbulence,n.uNoiseScale.value=e.noiseScale,n.uFlow.value=e.flow,n.uCore.value=e.core,n.uCoreSize.value=e.coreSize,n.uColumn.value=e.column,n.uRim.value=e.rim,n.uRimWidth.value=e.rimWidth,n.uRimFalloff.value=e.rimFalloff,n.uRimHot.value=e.rimHot,n.uUpdraft.value=e.updraft,n.uClear.value=e.clear,n.uClearSize.value=e.clearSize,n.uClearFalloff.value=e.clearFalloff,n.uHalo.value=e.halo,n.uHaloWidth.value=e.haloWidth,n.uIgnite.value=this._ignite,n.uColorCore.value.copy(E(e.colorCore)),n.uColorMid.value.copy(E(e.colorMid)),n.uColorDeep.value.copy(E(e.colorDeep)),n.uColorRim.value.copy(E(e.colorRim))}this.surfaceMaterial.uniforms.uOpacity.value=e.surfaceOpacity*t.opacity,this.haloMaterial.uniforms.uOpacity.value=t.opacity;for(let e of[this.surface,this.halo])e.position.copy(this.position).setY(.01),e.rotation.set(0,this._yaw,0),e.scale.set(c,l,1),e.visible=u>.002;this.halo.visible=this.halo.visible&&e.halo>.001;let d=E(e.colorCore),f=E(e.colorMid),p=E(e.colorRim),m=E(e.colorDeep);this.motes.setGradient(d,p,f,m),this.motes.uniforms.uSizeScale.value=e.moteSize*t.particleSize*6,this.motes.uniforms.uLifeScale.value=e.moteLife*.5*t.particleLifetime,this.motes.uniforms.uOpacity.value=t.opacity,this.motes.uniforms.uSpeedScale.value=t.particleSpeed,this.motes.uniforms.uTurbulence.value=.55*t.turbulence,this.mist.setGradient(f,f,m,m),this.mist.uniforms.uSizeScale.value=e.mistSize*t.particleSize,this.mist.uniforms.uLifeScale.value=e.mistLife*.5*t.particleLifetime,this.mist.uniforms.uOpacity.value=.5*t.opacity,this.mist.uniforms.uTurbulence.value=.4*t.turbulence,this.dust.setGradient(nr.copy(n).multiplyScalar(1.3),n,r,r),this.dust.uniforms.uSizeScale.value=e.dustSize*t.particleSize,this.dust.uniforms.uLifeScale.value=e.dustLifetime*.5*t.particleLifetime,this.dust.uniforms.uOpacity.value=e.dustAmount*.6*t.opacity;let h=E(e.colorLeafLight),g=E(e.colorLeaf);this.debris.setGradient(h,g,g,r),this.debris.uniforms.uSizeScale.value=e.debrisSize*t.particleSize*7,this.debris.uniforms.uLifeScale.value=t.particleLifetime,this.debris.uniforms.uSpeedScale.value=t.particleSpeed,this.debris.uniforms.uOpacity.value=t.opacity}onTravel(e){this._syncUniforms();let t=w.portal,n=w.global,r=T.uTime.value,i=Math.round(this.seamEmitter.tick(e,90)*n.particleCount);i>0&&(K.position=Rn.copy(this.position).setY(.1),K.radius=.28,K.direction=zn.set(0,1,0),K.speed=1.6,K.speedVariance=.8,K.spread=.85,K.inherit=null,K.anchor=null,K.size=t.moteSize,K.sizeVariance=.7,K.life=t.moteLife*.45,K.lifeVariance=.5,K.spin=0,K.tint=null,K.time=r,this.motes.emit(i,K)),this.front-this._seamDistance>2.2&&(this._seamDistance=this.front,this.ctx.decals.spawn(R.ARC,this.position,{radius:M(.9,1.6),life:2.4,width:.1,intensity:.5,colorA:E(t.colorMid),colorB:E(t.colorDeep)})),this._updateStones(e),this._updateLeaves()}onImpact(){let e=w.portal,t=w.global;this._buildAge=0,this._yaw=Math.atan2(this.direction.x,this.direction.z),this._layArch(),this.ctx.decals.spawn(R.SHOCKWAVE,this.position,{radius:Math.max(e.gateWidth,2)*1.4*t.explosionIntensity,life:.9,width:.07,intensity:.8,colorA:E(e.colorRim),colorB:E(e.colorMid)}),this.ctx.decals.spawn(R.DUSTRING,this.position,{radius:Math.max(e.gateWidth,2)*.9,life:1.6,intensity:e.dustAmount*.8,colorA:E(e.colorRock),colorB:E(e.colorRockDark)});let n=T.uTime.value,r=e.gateWidth*.5;for(let i=0;i<7;i++)Bn.set(M(-r-.6,r+.6),.1,M(-.5,.5)*e.gateDepth),this._toWorld(Bn,Rn),K.position=Rn,K.radius=.35,K.direction=zn.set(0,1,0),K.speed=1.9,K.speedVariance=.7,K.spread=.9,K.inherit=null,K.anchor=null,K.size=e.dustSize*1.2,K.sizeVariance=.5,K.life=e.dustLifetime,K.lifeVariance=.4,K.spin=.7,K.tint=null,K.time=n,this.dust.emit(Math.round(9*e.dustAmount*t.particleCount),K),K.speed=e.debrisVelocity,K.size=e.debrisSize,K.life=e.debrisLifetime,K.spin=8,this.debris.emit(Math.round(7*t.particleCount),K);this.ctx.shake.add(.3*e.shakeIntensity*t.explosionIntensity,2.2,18),this.lightBoost=e.lightIntensity*.25*t.explosionIntensity,this._syncUniforms()}_ignitePortal(){let e=w.portal,t=w.global;this._portalAge=0,this._ignite=1,Bn.set(0,Math.max(.2,e.gateHeight)*.6,0),this._toWorld(Bn,Rn),this.ctx.bursts.spawn($t.AIR,Rn,{radius:Math.max(.3,e.gateWidth*.25),endRadius:Math.max(1,e.gateWidth)*1.6*t.explosionIntensity,life:.85,intensity:.9,opacity:.55,displace:.35,squash:1,colorA:E(e.colorCore),colorB:E(e.colorMid),colorC:E(e.colorDeep)}),this.ctx.decals.spawn(R.SHOCKWAVE,this.position,{radius:Math.max(e.gateWidth,2)*1.8*t.explosionIntensity,life:.7,width:.05,intensity:1,colorA:E(e.colorCore),colorB:E(e.colorRim)}),K.position=Rn,K.radius=Math.max(.3,e.gateWidth*.35),K.direction=zn.set(0,1,0),K.speed=3.4,K.speedVariance=.8,K.spread=1,K.inherit=null,K.anchor=null,K.size=e.moteSize*1.4,K.sizeVariance=.7,K.life=e.moteLife,K.lifeVariance=.5,K.spin=0,K.tint=null,K.time=T.uTime.value,this.motes.emit(Math.round(150*t.particleCount),K),this.ctx.flash.trigger(E(e.colorMid),e.explosionFlash*t.explosionIntensity),this.ctx.shake.add(.35*e.shakeIntensity*t.explosionIntensity,2.6,16),this.lightBoost=e.lightIntensity*.8*t.explosionIntensity}_openingPoint(e,t){let n=Math.max(.1,e.gateWidth*.5),r=Math.max(.2,e.gateHeight),i=0,a=0;for(let e=0;e<4;e++){i=M(-n,n),a=M(0,r+n);let e=a-r;if(a<=r||i*i+e*e<=n*n)break;i=0,a=r*.5}return Bn.set(i,a,M(-.25,.25)*e.gateDepth),this._toWorld(Bn,t)}_standingFx(e){let t=w.portal,n=w.global,r=T.uTime.value,i=this._aperture();if(i<.05)return;let a=Math.round(this.moteEmitter.tick(e,t.moteRate*i)*n.particleCount);a>0&&(K.position=this._openingPoint(t,Rn),K.radius=.12,K.direction=zn.set(M(-.2,.2),1,M(-.2,.2)),K.speed=t.moteRise,K.speedVariance=.7,K.spread=.5,K.inherit=null,K.anchor=null,K.size=t.moteSize,K.sizeVariance=.8,K.life=t.moteLife,K.lifeVariance=.5,K.spin=0,K.tint=null,K.time=r,this.motes.emit(a,K));let o=Math.round(this.mistEmitter.tick(e,t.mistRate*i)*n.particleCount);o>0&&(Bn.set(M(-1,1)*t.gateWidth*.45,M(0,.5),M(-1,1)*t.gateDepth*.6),K.position=this._toWorld(Bn,Rn),K.radius=.3,K.direction=zn.set(0,1,0),K.speed=.7,K.speedVariance=.8,K.spread=.9,K.size=t.mistSize,K.sizeVariance=.5,K.life=t.mistLife,K.lifeVariance=.4,K.spin=.4,K.time=r,this.mist.emit(o,K))}onFade(e){let t=w.portal;if(this._buildAge>=0&&(this._buildAge+=e),this._portalAge>=0&&(this._portalAge+=e),this._closeAge>=0&&(this._closeAge+=e),this._portalAge<0&&this._closeAge<0){let e=t.buildTime+t.stoneFly+Math.max(0,t.openDelay);this._buildAge>=e&&this._ignitePortal()}this._ignite=Math.max(0,this._ignite-e*2.6),this.position.y=this._portalAge>=0?t.lightHeight:0,this._syncUniforms(),this._updateStones(e),this._updateLeaves(),this._closeAge<0&&this._standingFx(e)}dismiss(){if(!this.isActive||this._closeAge>=0)return;this._closeAge=0,this.phase=P.FADE,this.fadeTime=0;let e=w.portal,t=w.global;this._portalAge>=0&&(Bn.set(0,Math.max(.2,e.gateHeight)*.6,0),this._toWorld(Bn,Rn),this.ctx.bursts.spawn($t.AIR,Rn,{radius:Math.max(1,e.gateWidth)*.7,endRadius:Math.max(.3,e.gateWidth*.15),life:.6,intensity:1.1,opacity:.6,displace:.3,colorA:E(e.colorCore),colorB:E(e.colorMid),colorC:E(e.colorDeep)}),this.ctx.shake.add(.22*e.shakeIntensity*t.explosionIntensity,3,18))}onDestroy(){this.surface.visible=!1,this.halo.visible=!1;for(let e of this.stoneMeshes)e.count=0;this.leafMesh.count=0,this._leafCount=0,this._stoneCount=0,this._buildAge=-1,this._portalAge=-1,this._closeAge=-1;for(let e of this.stoneRecords)e.active=!1}dispose(){for(let e of this.stoneGeometries)e.dispose();for(let e of this.stoneMeshes)e.dispose();this.stoneMaterial.dispose(),this.leafGeometry.dispose(),this.leafMaterial.dispose(),this.leafMesh.dispose(),this.surfaceGeometry.dispose(),this.surfaceMaterial.dispose(),this.haloMaterial.dispose(),super.dispose()}},fr=`
  float ringRadiusAt(float angle, float radius, float lobes, float lobeDepth) {
    return radius * (1.0 + lobeDepth * cos(angle * lobes));
  }

  float ringDistance(vec2 p, float radius, float lobes, float lobeDepth) {
    return ringRadiusAt(atan(p.y, p.x), radius, lobes, lobeDepth) - length(p);
  }

  /**
   * Where a point sits along the contour, signed, measured **from the bottom**.
   *
   * 0 is the foot of the ring, ±1 the crown, and the sign is which way round
   * you got there — the exact parameter the segments are laid and ordered by,
   * so the runes light in step with the stone that carries them.
   */
  float ringContour(vec2 p) {
    float t = (atan(p.y, p.x) + 1.5707963) / 3.14159265;
    return t > 1.0 ? -(2.0 - t) : t;
  }
`,pr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,mr=`
  uniform float uTime;
  uniform float uQuadSize;    // metres across the quad
  uniform float uRadius;      // ring radius, metres
  uniform float uLobes;
  uniform float uLobeDepth;
  uniform float uBand;        // thickness of the contour band, metres
  uniform float uGlow;
  uniform float uSoftness;
  uniform float uFill;
  uniform float uFillFalloff;
  uniform float uSpokes;
  uniform float uSpokeWidth;
  uniform float uSpokeLength;
  uniform float uTicks;
  uniform float uTickWidth;
  uniform float uTickLength;
  uniform float uSpin;
  uniform float uNoise;
  uniform float uNoiseScale;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uReveal;
  uniform float uSweep;       // 0..1 how far round the contour has been drawn
  uniform float uInvalid;
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorEdge;
  uniform vec3  uColorInvalid;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}
  ${fr}

  #define TAU 6.28318530718

  void main() {
    vec2 p = (vUv - 0.5) * uQuadSize;
    float turn = uTime * uSpin * TAU;
    // Everything but the reveal is drawn in a slowly turning frame, so the
    // sigil reads as a mechanism idling rather than as a decal.
    vec2 q = vec2(p.x * cos(turn) - p.y * sin(turn), p.x * sin(turn) + p.y * cos(turn));

    float d = ringDistance(q, max(0.1, uRadius), uLobes, uLobeDepth);

    // The sigil is drawn *from the foot of the ring outward in both
    // directions* — the order the segments will arrive in.
    float contour = abs(ringContour(q));
    float drawn = smoothstep(uSweep + 0.12, uSweep - 0.08, contour);

    float aa = fwidth(d) + uSoftness;
    if (d < -uBand - uTickLength - aa * 3.0) discard;

    float band = (1.0 - smoothstep(uBand - aa, uBand + aa, abs(d))) * uGlow * drawn;

    // Ticks stepping outward from the band: one per segment of the ring.
    float cell = fract(contour * max(1.0, uTicks));
    float tick = (1.0 - smoothstep(uTickWidth, uTickWidth + 0.08, abs(cell - 0.5)))
               * (1.0 - smoothstep(0.0, uTickLength, max(-d - uBand, 0.0)))
               * step(-d, uTickLength + uBand) * step(0.0, -d) * drawn;

    // Spokes: the courses, read inward from the contour.
    float spokePhase = fract(atan(q.y, q.x) / TAU * max(1.0, uSpokes));
    float spoke = (1.0 - smoothstep(uSpokeWidth, uSpokeWidth + 0.1, abs(spokePhase - 0.5)))
                * smoothstep(0.0, 0.35, d / max(0.05, uRadius))
                * smoothstep(uSpokeLength, uSpokeLength * 0.55, d / max(0.05, uRadius))
                * drawn;

    float interior = smoothstep(-aa, aa, d) * drawn;
    float wash = pow(clamp(1.0 - d / max(0.2, uRadius), 0.0, 1.0), uFillFalloff);
    float n = fbm3(vec3(p * uNoiseScale, uTime * 0.3)) * 0.5 + 0.5;
    wash *= mix(1.0, n, uNoise);

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float fill = interior * wash * uFill;
    float lines = (band + tick * 0.8 + spoke * 0.45) * breathe;

    float alpha = clamp(fill + lines, 0.0, 1.0) * uOpacity * uReveal;
    if (alpha < 0.004) discard;

    vec3 color = uColorEdge * fill + uColorCore * lines;
    color = mix(color, uColorInvalid * (fill + lines), uInvalid);
    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,hr=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uLobes;
  uniform float uLobeDepth;
  uniform float uLine;
  uniform float uGlow;
  uniform float uFill;
  uniform float uFillFalloff;
  uniform float uDashes;      // dashes per metre along the contour
  uniform float uDashGap;
  uniform float uScroll;
  uniform float uNoise;
  uniform float uNoiseScale;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uReveal;
  uniform float uInvalid;
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorEdge;
  uniform vec3  uColorInvalid;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}
  ${fr}

  #define TAU 6.28318530718

  void main() {
    vec2 p = (vUv - 0.5) * uQuadSize;
    float d = ringDistance(p, max(0.1, uRadius), uLobes, uLobeDepth);

    float aa = fwidth(d) + 0.012;
    if (d < -uLine - aa * 3.0) discard;

    float line = 1.0 - smoothstep(uLine - aa, uLine + aa, abs(d));
    if (uDashes > 0.05) {
      // Arc length round the contour, in metres, so the dash spacing is a real
      // measurement and does not stretch with the radius.
      float along = ringContour(p) * 3.14159265 * max(0.1, uRadius);
      float phase = fract((along - uTime * uScroll) * uDashes);
      line *= mix(0.35, 1.0, 1.0 - smoothstep(1.0 - uDashGap, 1.0 - uDashGap + 0.15, phase));
    }

    float interior = smoothstep(-aa, aa, d);
    float wash = pow(clamp(1.0 - d / max(0.2, uRadius), 0.0, 1.0), uFillFalloff);
    float n = fbm3(vec3(p * uNoiseScale, uTime * 0.25)) * 0.5 + 0.5;
    wash *= mix(1.0, n, uNoise);

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float fill = interior * wash * uFill;
    float lines = line * uGlow * breathe;

    float alpha = clamp(fill + lines, 0.0, 1.0) * uOpacity * uReveal;
    if (alpha < 0.004) discard;

    vec3 color = uColorEdge * fill + uColorCore * lines;
    color = mix(color, uColorInvalid * (fill + lines), uInvalid);
    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,gr=class{constructor(){this.group=new y,this.group.name=`RingIndicator`,this.group.matrixAutoUpdate=!1,this.sigilGeometry=new v(1,1,1,1).rotateX(-Math.PI/2),this.sigilMaterial=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uQuadSize:{value:6},uRadius:{value:2},uLobes:{value:6},uLobeDepth:{value:.03},uBand:{value:.16},uGlow:{value:2.3},uSoftness:{value:.05},uFill:{value:.16},uFillFalloff:{value:1.6},uSpokes:{value:12},uSpokeWidth:{value:.16},uSpokeLength:{value:.55},uTicks:{value:24},uTickWidth:{value:.35},uTickLength:{value:.3},uSpin:{value:.05},uNoise:{value:.3},uNoiseScale:{value:1.2},uPulse:{value:.22},uPulseSpeed:{value:2},uReveal:{value:0},uSweep:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new c(.92,.99,1)},uColorEdge:{value:new c(.18,.85,1)},uColorInvalid:{value:new c(1,.41,.36)}}),vertexShader:pr,fragmentShader:mr}),this.sigil=new r(this.sigilGeometry,this.sigilMaterial),this.sigil.name=`RingSigil`,this.sigil.layers.set(k.VFX),this.sigil.renderOrder=5,this.sigil.frustumCulled=!1,this.ghostGeometry=new v(1,1,1,1),this.ghostMaterial=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uQuadSize:{value:6},uRadius:{value:2},uLobes:{value:6},uLobeDepth:{value:.03},uLine:{value:.07},uGlow:{value:2},uFill:{value:.12},uFillFalloff:{value:1.5},uDashes:{value:2.2},uDashGap:{value:.45},uScroll:{value:.8},uNoise:{value:.3},uNoiseScale:{value:1.2},uPulse:{value:.22},uPulseSpeed:{value:2},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new c(.92,.99,1)},uColorEdge:{value:new c(.18,.85,1)},uColorInvalid:{value:new c(1,.41,.36)}}),vertexShader:pr,fragmentShader:hr}),this.ghost=new r(this.ghostGeometry,this.ghostMaterial),this.ghost.name=`RingGhost`,this.ghost.layers.set(k.VFX),this.ghost.renderOrder=6,this.ghost.frustumCulled=!1,this.reach=new kn(w.ring),this.group.add(this.sigil,this.ghost,this.reach.object3D),this.group.visible=!1}get object3D(){return this.group}update(e,t,n,r,i,a,o,s){let c=w.ring,l=c.opacity*w.global.opacity,u=+!s,d=A(o),f=e.x+Math.sin(t)*n,p=e.z+Math.cos(t)*n,m=(r*(1+c.lobeDepth)+c.band+c.tickLength+.4)*2,h=this.sigilMaterial.uniforms;h.uQuadSize.value=m,h.uRadius.value=r,h.uLobes.value=Math.max(0,Math.round(c.lobes)),h.uLobeDepth.value=c.lobeDepth,h.uBand.value=c.band,h.uGlow.value=c.bandGlow,h.uSoftness.value=c.softness,h.uFill.value=c.fill,h.uFillFalloff.value=c.fillFalloff,h.uSpokes.value=Math.max(1,Math.round(c.spokes)),h.uSpokeWidth.value=c.spokeWidth,h.uSpokeLength.value=c.spokeLength,h.uTicks.value=Math.max(1,Math.round(c.ticks)),h.uTickWidth.value=c.tickWidth,h.uTickLength.value=c.tickLength,h.uSpin.value=c.spin,h.uNoise.value=c.noise,h.uNoiseScale.value=c.noiseScale,h.uPulse.value=c.pulse,h.uPulseSpeed.value=c.pulseSpeed,h.uReveal.value=d,h.uSweep.value=N.outCubic(A(d/Math.max(.05,c.sweep))),h.uInvalid.value=u,h.uOpacity.value=l,h.uColorCore.value.copy(E(c.colorCore)),h.uColorEdge.value.copy(E(c.colorEdge)),h.uColorInvalid.value.copy(E(c.colorInvalid)),this.sigil.position.set(f,c.height,p),this.sigil.rotation.set(0,t,0),this.sigil.scale.set(m,1,m);let g=(r*(1+c.lobeDepth)+c.ghostLine+.35)*2,_=this.ghostMaterial.uniforms;_.uQuadSize.value=g,_.uRadius.value=r,_.uLobes.value=Math.max(0,Math.round(c.lobes)),_.uLobeDepth.value=c.lobeDepth,_.uLine.value=c.ghostLine,_.uGlow.value=c.ghostGlow*c.ghost,_.uFill.value=c.ghostFill*c.ghost,_.uFillFalloff.value=c.ghostFillFalloff,_.uDashes.value=c.ghostDashes,_.uDashGap.value=c.ghostDashGap,_.uScroll.value=c.ghostScroll,_.uNoise.value=c.ghostNoise,_.uNoiseScale.value=c.ghostNoiseScale,_.uPulse.value=c.pulse,_.uPulseSpeed.value=c.pulseSpeed,_.uReveal.value=d,_.uInvalid.value=u,_.uOpacity.value=l,_.uColorCore.value.copy(E(c.colorCore)),_.uColorEdge.value.copy(E(c.colorEdge)),_.uColorInvalid.value.copy(E(c.colorInvalid));let v=N.outBack(A((d-(1-c.ghostRise))/Math.max(.05,c.ghostRise))),y=-Math.PI*.5*(1-v),b=.01+v*(r*(1+c.lobeDepth)+i);this.ghost.position.set(f,b,p),this.ghost.rotation.set(y,t,0,`YXZ`),this.ghost.scale.set(g,g,1),this.ghost.visible=c.ghost>.001,this.reach.update(e,t,a,d,s)}setVisible(e){this.group.visible=e}dispose(){this.sigilGeometry.dispose(),this.sigilMaterial.dispose(),this.ghostGeometry.dispose(),this.ghostMaterial.dispose(),this.reach.dispose()}},_r=220,vr=[61,97],yr=Math.PI/2,br=Math.PI*2,q={},xr=new l,Sr=new l,J=new l,Cr=new l,wr=new l,Tr=new l,Er=new l,Dr=new l,Or=new l,kr=new l,Ar=new l(0,1,0),jr=new d,Mr=new t,Nr=new t().makeScale(1e-4,1e-4,1e-4).setPosition(0,-999,0),Pr=new ne,Fr=new ne,Ir=new s,Lr=new c,Rr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,zr=`
  uniform float uTime;
  uniform float uQuadSize;    // metres across the quad
  uniform float uRadius;      // the clear radius, metres
  uniform float uLobes;
  uniform float uLobeDepth;
  uniform float uIris;        // 0..1 how far the pool has filled outward
  uniform float uChurn;       // how hard that filling edge boils
  uniform float uSpin;        // turns/second the pool shears
  uniform float uTwist;       // how much harder the middle turns than the rim
  uniform float uTurbulence;
  uniform float uNoiseScale;
  uniform float uFlow;
  uniform float uRipples;     // rings across the radius
  uniform float uRippleSpeed; // how fast they run inward
  uniform float uRippleDepth;
  uniform float uRim;         // the light that hugs the segments
  uniform float uRimWidth;    // how far into the pool it reaches, metres
  uniform float uRimFalloff;
  uniform float uRimHot;      // the white lip right against the stone
  uniform float uEye;         // the dark at the middle — the way through
  uniform float uEyeSize;     // its radius, × the clear radius
  uniform float uEyeClear;    // how much of the scene behind shows through it
  uniform float uSparkle;     // motes caught in the pool
  uniform float uSparkleScale;
  uniform float uHalo;
  uniform float uHaloWidth;
  uniform float uRunes;       // the band of marks on the segments
  uniform float uRuneCount;   // marks per half of the contour
  uniform float uRuneRadius;  // how far outside the contour the band sits, m
  uniform float uRuneWidth;
  uniform float uRuneGap;
  uniform float uLock;        // 0..1 how much of that band has locked
  uniform float uIgnite;      // 0..1 spike the moment the rift lights
  uniform float uSurface;     // 0 = the pool, 1 = the halo and the runes
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorMid;
  uniform vec3  uColorDeep;
  uniform vec3  uColorRim;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${fr}

  #define TAU 6.28318530718

  /**
   * Motes hanging in the pool.
   *
   * A jittered point per cell of a rotating grid, most cells empty, each one
   * twinkling on its own clock. Cheap, and it is the single detail that stops
   * a vortex from reading as a gradient: something has to be *in* the water for
   * the eye to believe there is water.
   */
  float motes(vec2 q, float scale, float time) {
    vec2 g = q * scale;
    vec2 cell = floor(g);
    float h = hash13(vec3(cell, 3.0));
    if (h < 0.86) return 0.0;
    vec2 jitter = (vec2(hash11(h * 11.3), hash11(h * 27.1)) - 0.5) * 0.7;
    float spot = smoothstep(0.16, 0.0, length(fract(g) - 0.5 - jitter));
    return spot * (0.45 + 0.55 * sin(time * (2.0 + h * 7.0) + h * 60.0));
  }

  void main() {
    /* ---- uv → metres, measured from the middle of the ring ---- */
    vec2 p = (vUv - 0.5) * uQuadSize;
    float rr = max(0.1, uRadius);
    float d = ringDistance(p, rr, uLobes, uLobeDepth);
    float r = length(p);
    float aa = fwidth(d) + 0.012;
    float inside = smoothstep(-aa, aa, d);

    /* ---- the halo, and the runes the segments carry ---- */
    if (uSurface > 0.5) {
      float beyond = max(-d, 0.0);
      // The spill only exists once there is something in the ring to spill.
      float glow = exp(-beyond / max(0.03, uHaloWidth)) * uHalo * uIris * (1.0 - inside);

      // The band lights from the foot of the ring outward in both directions,
      // one mark per segment, keeping step with the stone as it lands — which
      // is the whole reason the assembly is legible while it is lying down.
      float contour = abs(ringContour(p));
      float index = floor(contour * max(1.0, uRuneCount));
      float cell = fract(contour * max(1.0, uRuneCount));
      float mark = 1.0 - smoothstep(uRuneGap, uRuneGap + 0.1, abs(cell - 0.5));
      float band = (1.0 - smoothstep(uRuneWidth, uRuneWidth + 0.03, abs(beyond - uRuneRadius)))
                 * step(0.0, -d);
      float lit = smoothstep(uLock + 0.04, uLock - 0.02, contour);
      float flicker = 0.72 + 0.28 * sin(uTime * (3.0 + hash11(index * 1.7) * 6.0) + index * 2.3);
      float runes = band * mark * lit * flicker * uRunes;

      float alpha = clamp(glow + runes, 0.0, 1.0) * uOpacity;
      if (alpha < 0.004) discard;

      vec3 color = mix(uColorRim, uColorMid, 0.35) * glow * (1.0 + uIgnite * 2.0)
                 + mix(uColorCore, uColorRim, 0.35) * runes;
      gl_FragColor = vec4(color * uGlobalGlow * uOpacity, alpha);
      return;
    }

    if (inside < 0.004) discard;

    /* ---- the iris: the pool fills outward, and it boils while it does ---- */
    // Not a disc growing behind a mask. The boundary is eaten into by noise, so
    // the pool arrives as something *poured* — and at full aperture that same
    // noise is the roiling fringe where the water meets the stone.
    float rn = r / rr;
    float churn = fbm3(vec3(p * uNoiseScale * 0.85, uTime * uFlow * 1.6));
    float edge = uIris * (1.0 + uChurn * churn);
    float pool = smoothstep(edge + 0.09, edge - 0.09, rn) * inside;
    if (pool < 0.004) discard;

    /* ---- the water ---- */
    // Sheared about the middle rather than spiralled into it: differential
    // rotation is what makes a surface read as turning, and the shear is
    // strongest at the eye, which is where the depth has to come from.
    float rot = uTime * uSpin * TAU + uTwist / max(rn, 0.2);
    float cs = cos(rot);
    float sn = sin(rot);
    vec2 q = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs);

    float n1 = fbm3(vec3(q * uNoiseScale, uTime * uFlow));
    float n2 = fbm3(vec3(q * uNoiseScale * 2.3 + n1 * 1.5, uTime * uFlow * 1.4 + 9.0));
    float cloud = clamp(0.5 + (n1 * 0.6 + n2 * 0.7) * uTurbulence, 0.0, 1.0);

    // Rings running *inward*. A vortex that only rotates reads as a spinning
    // texture; something has to be falling into it.
    float ripple = 0.5 + 0.5 * sin((rn * uRipples - uTime * uRippleSpeed) * TAU);
    cloud = mix(cloud, cloud * (0.5 + 0.5 * ripple), uRippleDepth);

    /* ---- where the light sits: at the rim, never in the middle ---- */
    float rim = pow(clamp(1.0 - d / max(0.05, uRimWidth), 0.0, 1.0), uRimFalloff);
    float eye = min(1.0, pow(clamp(1.0 - rn / max(0.05, uEyeSize), 0.0, 1.0), 1.7) * uEye);

    vec3 color = mix(uColorDeep, uColorMid, cloud * (0.3 + 0.7 * pow(rn, 1.3)));
    color = mix(color, uColorRim, clamp(rim * uRim, 0.0, 1.0));
    // The one part of the pool allowed to blow out: the lip against the stone.
    color += uColorCore * pow(rim, 5.0) * uRimHot;
    color += uColorCore * motes(q, uSparkleScale, uTime) * uSparkle * (0.35 + 0.65 * rn);
    // And then the eye swallows all of it.
    color = mix(color, uColorDeep * 0.18, eye);
    color *= 1.0 + uIgnite * 2.4;

    // Solid where it meets the stone, thin over the eye — the way through is
    // the middle, which is the exact inverse of how the gate opens.
    float alpha = pool * uOpacity * mix(0.55 + 0.45 * cloud, 1.0, rim) * (1.0 - eye * uEyeClear);
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,Br=class extends Se{constructor(e){super(`aether`,e)}createShaders(){let e=this.ctx.environment;this.segmentMaterial=dn(e,0),this.segmentGeometries=vr.map((e,t)=>Je(e,.16+t*.04,.05+t*.02)),this.segmentMeshes=this.segmentGeometries.map((e,t)=>{let n=new p(e,this.segmentMaterial,_r);return n.name=`RingSegments:${t}`,n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,n.layers.set(k.WORLD),this.group.add(n),n}),this.surfaceGeometry=new v(1,1,1,1),this.surfaceMaterial=this._createSurfaceMaterial(!1),this.surface=new r(this.surfaceGeometry,this.surfaceMaterial),this.surface.name=`RiftHorizon`,this.surface.layers.set(k.VFX),this.surface.renderOrder=3,this.surface.frustumCulled=!1,this.surface.visible=!1,this.group.add(this.surface),this.haloMaterial=this._createSurfaceMaterial(!0),this.halo=new r(this.surfaceGeometry,this.haloMaterial),this.halo.name=`RiftHalo`,this.halo.layers.set(k.VFX),this.halo.renderOrder=4,this.halo.frustumCulled=!1,this.halo.visible=!1,this.group.add(this.halo),this.segmentRecords=[];for(let e=0;e<_r;e++)this.segmentRecords.push({active:!1,landed:!1,crown:!1,variant:e%vr.length,contour:0,course:0,delay:0,depthJitter:0,sizeJitter:new l(1,1,1),tiltJitter:new l,spinAxis:new l(0,1,0),spinAmount:0,swirl:1,swarmJitter:1,swarmSide:1});this._centre=new l,this._ringX=new l(1,0,0),this._ringY=new l(0,1,0),this._ringN=new l(0,0,1),this._segmentCount=0,this._tideDistance=0,this._buildAge=-1,this._riftAge=-1,this._closeAge=-1,this._ignite=0}_createSurfaceMaterial(e){return new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:e?2:1,side:2,toneMapped:!1,uniforms:{uTime:T.uTime,uGlobalGlow:T.uGlobalGlow,uQuadSize:{value:6},uRadius:{value:2},uLobes:{value:6},uLobeDepth:{value:.035},uIris:{value:0},uChurn:{value:.22},uSpin:{value:.1},uTwist:{value:1.4},uTurbulence:{value:.9},uNoiseScale:{value:1.5},uFlow:{value:.3},uRipples:{value:3.5},uRippleSpeed:{value:.5},uRippleDepth:{value:.45},uRim:{value:1},uRimWidth:{value:.8},uRimFalloff:{value:2},uRimHot:{value:1.1},uEye:{value:.9},uEyeSize:{value:.45},uEyeClear:{value:.55},uSparkle:{value:.9},uSparkleScale:{value:2.6},uHalo:{value:1},uHaloWidth:{value:.5},uRunes:{value:1},uRuneCount:{value:11},uRuneRadius:{value:.3},uRuneWidth:{value:.08},uRuneGap:{value:.3},uLock:{value:0},uIgnite:{value:0},uSurface:{value:+!!e},uOpacity:{value:1},uColorCore:{value:new c(.9,1,1)},uColorMid:{value:new c(.2,.83,1)},uColorDeep:{value:new c(.02,.09,.2)},uColorRim:{value:new c(.55,.96,1)}},vertexShader:Rr,fragmentShader:zr})}createParticles(){let e=this.ctx.particles;this.motes=e.get(`aether.motes`,{capacity:2600,shape:I.SOFT,additive:!0,curl:!0,softFade:.5}),this.motes.uniforms.uGravity.value.set(0,0,0),this.motes.uniforms.uDrag.value=.35,this.motes.uniforms.uEndSize.value=.05,this.motes.uniforms.uFadeIn.value=.12,this.motes.uniforms.uFadeOut.value=.75,this.motes.uniforms.uTurbFrequency.value=1.1,this.spray=e.get(`aether.spray`,{capacity:2e3,shape:I.STREAK,additive:!0,stretch:!0,softFade:.35}),this.spray.uniforms.uGravity.value.set(0,-1.2,0),this.spray.uniforms.uDrag.value=1.1,this.spray.uniforms.uEndSize.value=.2,this.spray.uniforms.uFadeOut.value=.55,this.mist=e.get(`aether.mist`,{capacity:1200,shape:I.SMOKE,additive:!1,curl:!0,softFade:1}),this.mist.uniforms.uGravity.value.set(0,-.9,0),this.mist.uniforms.uDrag.value=2.4,this.mist.uniforms.uEndSize.value=3,this.mist.uniforms.uFadeIn.value=.3,this.mist.uniforms.uFadeOut.value=.45,this.debris=e.get(`aether.debris`,{capacity:1400,shape:I.CHIP,additive:!1,lit:!0,softFade:.25}),this.debris.uniforms.uGravity.value.set(0,-12,0),this.debris.uniforms.uDrag.value=.3,this.debris.uniforms.uEndSize.value=.9,this.debris.uniforms.uFadeOut.value=.7,this.moteEmitter=new L,this.sprayEmitter=new L,this.mistEmitter=new L,this.tideEmitter=new L}get instanceCount(){return this._segmentCount}get impactDuration(){return 1/0}get fadeDuration(){return Math.max(.2,w.aether.closeTime)}get isPersistent(){return!0}get wantsCamera(){return!this.isActive||this._closeAge>=0?!1:this._riftAge<0||this._riftAge<w.aether.openTime+.7}_assembleSpan(e){let t=(Math.max(1,Math.round(e.courses))-1)*.06;return Math.max(.1,e.assembleTime)+.05+t+Math.max(.05,e.segmentFly)}_riseProgress(e){if(this._buildAge<0)return 0;let t=this._assembleSpan(e)+Math.max(0,e.riseDelay);return A((this._buildAge-t)/Math.max(.05,e.riseTime))}_lockProgress(e){return this._buildAge<0?0:A((this._buildAge-Math.max(.05,e.segmentFly))/Math.max(.05,e.assembleTime))}_spinAngle(e){if(this._buildAge<0)return 0;let t=N.outCubic(A(this._buildAge/this._assembleSpan(e)));return br*(e.spinTurns*t+e.idleSpin*this._buildAge)}lightShimmer(){let e=w.aether;if(this._riftAge<0)return .04+.06*this._lockProgress(e);let t=A(this._riftAge/Math.max(.05,e.openTime)),n=1-e.lightFlicker*(.5+.5*Math.sin(this.age*e.rippleSpeed*br*.5)),r=this._closeAge>=0?1-A(this._closeAge/(this.fadeDuration*.4)):1;return t*n*r}onSpawn(){this.moteEmitter.reset(),this.sprayEmitter.reset(),this.mistEmitter.reset(),this.tideEmitter.reset();for(let e of this.segmentRecords)e.active=!1;for(let e of this.segmentMeshes)e.count=0;this._segmentCount=0,this._buildAge=-1,this._riftAge=-1,this._closeAge=-1,this._tideDistance=0,this._ignite=0,this.surface.visible=!1,this.halo.visible=!1;let e=w.aether,t=w.global;this.ctx.flash.trigger(E(e.colorCastFlash),e.castFlash*t.explosionIntensity),q.position=this._handPoint(xr),q.radius=.16,q.direction=Sr.copy(this.direction).setY(.28).normalize(),q.speed=7.5,q.speedVariance=.7,q.spread=.5,q.inherit=null,q.anchor=null,q.size=e.spraySize*1.2,q.sizeVariance=.7,q.life=e.sprayLife*.5,q.lifeVariance=.5,q.spin=0,q.tint=null,q.time=T.uTime.value,this.spray.emit(Math.round(30*t.particleCount),q)}_handPoint(e){let t=w.aether;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_updateFrame(){let e=w.aether,t=Math.max(.3,e.ringRadius),n=this._buildAge<0?0:N.outBack(this._riseProgress(e)),r=-yr*(1-n),i=Math.cos(r),a=Math.sin(r);Dr.copy(Ar).multiplyScalar(i).addScaledVector(this.direction,a),Or.copy(this.direction).multiplyScalar(i).addScaledVector(Ar,-a),Er.crossVectors(Dr,Or);let o=this._spinAngle(e),s=Math.cos(o),c=Math.sin(o);this._ringX.copy(Er).multiplyScalar(s).addScaledVector(Dr,c),this._ringY.copy(Dr).multiplyScalar(s).addScaledVector(Er,-c),this._ringN.copy(Or);let l=t*(1+e.lobeDepth)+Math.max(0,e.ringHover);this._centre.copy(this.origin).addScaledVector(this.direction,this.length).setY(j(e.layHeight,l,n))}_contourAngle(e){return-yr+e*Math.PI}_radiusAt(e,t){return Math.max(.3,e.ringRadius)*(1+e.lobeDepth*Math.cos(t*Math.round(e.lobes)))}_segmentFrame(e,t,n,r){let i=this._contourAngle(e),a=Math.cos(i),o=Math.sin(i),s=this._radiusAt(n,i)+n.segmentSize*.45+t*Math.max(.05,n.courseStep);return r.set(a*s,o*s,0),wr.set(-o,a,0),Tr.set(a,o,0),r}_toWorld(e,t){return t.copy(this._centre).addScaledVector(this._ringX,e.x).addScaledVector(this._ringY,e.y).addScaledVector(this._ringN,e.z)}_spawnSegment(e,t,n){if(this._segmentCount>=_r)return;let r=this.segmentRecords[this._segmentCount++],i=w.aether.segmentRandomness*w.global.randomness;r.active=!0,r.landed=!1,r.crown=Math.abs(e)>=.999,r.contour=e,r.course=t,r.delay=n,r.depthJitter=M(-1,1),r.sizeJitter.set(1+M(-.14,.22)*i,1+M(-.2,.16)*i,1+M(-.18,.3)*i),r.tiltJitter.set(M(-1,1),M(-1,1),M(-1,1)),r.spinAxis.set(M(-1,1),M(-1,1),M(-1,1)).normalize(),r.spinAmount=M(-1,1),r.swirl=M(.6,1.4)*(e<0?-1:1),r.swarmJitter=M(.75,1.35),r.swarmSide=M(.25,1)}_layRing(){let e=w.aether;this._segmentCount=0;for(let e of this.segmentRecords)e.active=!1;let t=Math.max(1,Math.round(e.courses)),n=Math.PI*Math.max(.3,e.ringRadius),r=Math.max(3,Math.round(n/Math.max(.12,e.segmentStep)));for(let n=0;n<t;n++){let t=n*.06;for(let i=-1;i<=1;i+=2)for(let a=0;a<r;a++){let o=(a+.5)/r*i;this._spawnSegment(o,n,Math.abs(o)*e.assembleTime+t)}this._spawnSegment(1,n,e.assembleTime+t+.05)}let i=Math.min(_r-this._segmentCount,Math.max(0,Math.round(e.spurs)));for(let e=0;e<i;e++){let n=M(.03,.26)*(e%2==0?1:-1);this._spawnSegment(n,t-1+M(.5,1.7),M(0,.3))}}_lockFx(e,t){let n=w.aether,r=w.global,i=T.uTime.value;q.position=xr.copy(e),q.radius=n.segmentSize*.4,q.direction=Sr.copy(this._ringN),q.speed=n.debrisVelocity*(t?1.5:.6),q.speedVariance=.8,q.spread=1,q.inherit=null,q.anchor=null,q.size=n.debrisSize,q.sizeVariance=.7,q.life=n.debrisLifetime*.8,q.lifeVariance=.5,q.spin=8,q.tint=null,q.time=i,this.debris.emit(Math.round((t?24:4)*r.particleCount),q),q.speed=t?6.5:3,q.spread=.85,q.size=n.spraySize,q.sizeVariance=.6,q.life=n.sprayLife*.45,q.spin=0,this.spray.emit(Math.round((t?40:6)*r.particleCount),q),this.ctx.shake.add((t?n.crownShake:n.lockShake)*n.shakeIntensity*r.explosionIntensity,t?1.5:5,t?14:24),t&&(this.lightBoost=n.lightIntensity*.3*r.explosionIntensity)}_hideSegment(e){for(let t of this.segmentMeshes)t.setMatrixAt(e,Nr)}_updateSegments(e){let t=w.aether,n=w.global,r=Math.max(.05,t.segmentFly),i=this._closeAge>=0,a=Math.max(.2,t.closeTime);if(this._buildAge<0){for(let e of this.segmentMeshes)e.count=0;return}for(let e=0;e<_r;e++){let n=this.segmentRecords[e],o=this._buildAge-n.delay;if(!n.active||o<0){this._hideSegment(e);continue}this._segmentFrame(n.contour,n.course,t,J);let s=Math.atan2(J.y,J.x),c=Math.hypot(J.x,J.y),l=n.depthJitter*Math.max(0,t.ringDepth*.5-t.segmentSize*.3);J.z=l,this._toWorld(J,Cr);let u=A(o/r),d=N.outQuad(u),f=N.inOutCubic(u),p=s+n.swirl*t.swarmTurns*br*(1-d),m=j(c*Math.max(1,t.swarmRadius)*n.swarmJitter,c,f),h=j(n.swarmSide*t.swarmDepth,l,f);J.set(Math.cos(p)*m,Math.sin(p)*m,h),this._toWorld(J,jr.position),u>=1&&!n.landed&&(n.landed=!0,this._lockFx(Cr,n.crown)),Er.copy(this._ringX).multiplyScalar(wr.x).addScaledVector(this._ringY,wr.y),Dr.copy(this._ringX).multiplyScalar(Tr.x).addScaledVector(this._ringY,Tr.y),Or.crossVectors(Er,Dr).normalize(),Mr.makeBasis(Er.normalize(),Dr.normalize(),Or),Pr.setFromRotationMatrix(Mr);let g=t.segmentTilt*w.global.randomness;if(Ir.set(n.tiltJitter.x*g,n.tiltJitter.y*g,n.tiltJitter.z*g),Pr.multiply(Fr.setFromEuler(Ir)),u<1){let e=1-u;Fr.setFromAxisAngle(n.spinAxis,n.spinAmount*t.segmentSpin*e*e),Pr.premultiply(Fr)}if(kr.copy(n.sizeJitter).multiplyScalar(Math.max(.02,t.segmentSize)),kr.x*=1.25,kr.y*=.78,u<1&&kr.multiplyScalar(Math.max(.05,N.outBack(u))),i){let e=(1-A(Math.abs(n.contour)))*a*.35,r=A((this._closeAge-e)/(a*.6)),i=N.inQuad(r);jr.position.addScaledVector(Dr,i*t.scatterOut),jr.position.addScaledVector(Er,i*t.scatterSpin*n.spinAmount),jr.position.y-=i*i*(this._centre.y+1.5),Fr.setFromAxisAngle(n.spinAxis,n.spinAmount*i*3.4),Pr.premultiply(Fr),kr.multiplyScalar(1-i*.25)}jr.quaternion.copy(Pr),jr.scale.copy(kr),jr.updateMatrix();for(let t=0;t<this.segmentMeshes.length;t++)t===n.variant?this.segmentMeshes[t].setMatrixAt(e,jr.matrix):this.segmentMeshes[t].setMatrixAt(e,Nr)}for(let e of this.segmentMeshes)e.count=_r,e.instanceMatrix.needsUpdate=!0;this._riftAge<0&&this.ctx.shake.rumble(.04*t.shakeIntensity*n.explosionIntensity,e)}_aperture(){let e=w.aether;if(this._riftAge<0)return 0;let t=N.outBack(A(this._riftAge/Math.max(.05,e.openTime)));return this._closeAge<0?t:t*(1-N.inCubic(A(this._closeAge/(this.fadeDuration*.4))))}_syncUniforms(){let e=w.aether,t=w.global,n=E(e.colorMetal),r=E(e.colorMetalDark),i=this.segmentMaterial.userData.uniforms;i.uColorRock.value.copy(n),i.uColorDark.value.copy(r),i.uColorMoss.value.copy(r),i.uGlowColor.value.copy(E(e.colorRim)),i.uGlow.value=e.runeGlow*t.glow*this._lockProgress(e)*(.45+.55*this._aperture());let a=Math.max(.3,e.ringRadius),o=((a+Math.max(0,e.overlap))*(1+e.lobeDepth)+e.runeRadius+e.haloWidth+.6)*2,s=this._aperture(),c=this._lockProgress(e);for(let n of[this.surfaceMaterial,this.haloMaterial]){let r=n.uniforms;r.uQuadSize.value=o,r.uRadius.value=a+Math.max(0,e.overlap),r.uLobes.value=Math.max(0,Math.round(e.lobes)),r.uLobeDepth.value=e.lobeDepth,r.uIris.value=s,r.uChurn.value=e.churn,r.uSpin.value=e.spin,r.uTwist.value=e.twist,r.uTurbulence.value=e.turbulence*t.turbulence,r.uNoiseScale.value=e.noiseScale,r.uFlow.value=e.flow,r.uRipples.value=e.ripples,r.uRippleSpeed.value=e.rippleSpeed,r.uRippleDepth.value=e.rippleDepth,r.uRim.value=e.rim,r.uRimWidth.value=e.rimWidth,r.uRimFalloff.value=e.rimFalloff,r.uRimHot.value=e.rimHot,r.uEye.value=e.eye,r.uEyeSize.value=e.eyeSize,r.uEyeClear.value=e.eyeClear,r.uSparkle.value=e.sparkle,r.uSparkleScale.value=e.sparkleScale,r.uHalo.value=e.halo,r.uHaloWidth.value=e.haloWidth,r.uRunes.value=e.runes,r.uRuneCount.value=Math.max(1,Math.round(e.runeCount)),r.uRuneRadius.value=e.runeRadius,r.uRuneWidth.value=e.runeWidth,r.uRuneGap.value=e.runeGap,r.uLock.value=c,r.uIgnite.value=this._ignite,r.uColorCore.value.copy(E(e.colorCore)),r.uColorMid.value.copy(E(e.colorMid)),r.uColorDeep.value.copy(E(e.colorDeep)),r.uColorRim.value.copy(E(e.colorRim))}this.surfaceMaterial.uniforms.uOpacity.value=e.surfaceOpacity*t.opacity,this.haloMaterial.uniforms.uOpacity.value=t.opacity,Mr.makeBasis(this._ringX,this._ringY,this._ringN),Pr.setFromRotationMatrix(Mr);for(let e of[this.surface,this.halo])e.position.copy(this._centre),e.quaternion.copy(Pr),e.scale.set(o,o,1);this.surface.visible=s>.002,this.halo.visible=this._buildAge>=0&&(e.halo>.001||e.runes>.001);let l=E(e.colorCore),u=E(e.colorMid),d=E(e.colorRim),f=E(e.colorDeep);this.motes.setGradient(l,d,u,f),this.motes.uniforms.uSizeScale.value=e.moteSize*t.particleSize*6,this.motes.uniforms.uLifeScale.value=e.moteLife*.5*t.particleLifetime,this.motes.uniforms.uOpacity.value=t.opacity,this.motes.uniforms.uSpeedScale.value=t.particleSpeed,this.motes.uniforms.uTurbulence.value=.6*t.turbulence,this.spray.setGradient(l,l,d,u),this.spray.uniforms.uSizeScale.value=e.spraySize*t.particleSize*7,this.spray.uniforms.uLifeScale.value=e.sprayLife*.5*t.particleLifetime,this.spray.uniforms.uOpacity.value=t.opacity,this.spray.uniforms.uSpeedScale.value=t.particleSpeed,this.mist.setGradient(Lr.copy(u).multiplyScalar(.7),u,f,f),this.mist.uniforms.uSizeScale.value=e.mistSize*t.particleSize,this.mist.uniforms.uLifeScale.value=e.mistLife*.5*t.particleLifetime,this.mist.uniforms.uOpacity.value=.45*t.opacity,this.mist.uniforms.uTurbulence.value=.35*t.turbulence,this.debris.setGradient(Lr.copy(n).multiplyScalar(1.4),n,r,r),this.debris.uniforms.uSizeScale.value=e.debrisSize*t.particleSize*7,this.debris.uniforms.uLifeScale.value=t.particleLifetime,this.debris.uniforms.uSpeedScale.value=t.particleSpeed,this.debris.uniforms.uOpacity.value=t.opacity}onTravel(e){this._updateFrame(),this._syncUniforms();let t=w.aether,n=w.global,r=T.uTime.value,i=Math.round(this.tideEmitter.tick(e,120)*n.particleCount);i>0&&(q.position=xr.copy(this.position).setY(.08),q.radius=.3,q.direction=Sr.copy(this.side).multiplyScalar(M(-1,1)).setY(.5).normalize(),q.speed=3.4,q.speedVariance=.8,q.spread=.6,q.inherit=null,q.anchor=null,q.size=t.spraySize*.9,q.sizeVariance=.7,q.life=t.sprayLife*.4,q.lifeVariance=.5,q.spin=0,q.tint=null,q.time=r,this.spray.emit(i,q)),this.front-this._tideDistance>2.4&&(this._tideDistance=this.front,this.ctx.decals.spawn(R.RIPPLE,this.position,{radius:M(1.1,1.9),life:1.8,width:.08,intensity:.55,colorA:E(t.colorRim),colorB:E(t.colorDeep)})),this._updateSegments(e)}onImpact(){let e=w.aether,t=w.global;this._buildAge=0,this._updateFrame(),this._layRing(),this.ctx.decals.spawn(R.SHOCKWAVE,this.position,{radius:Math.max(e.ringRadius,1)*2.4*t.explosionIntensity,life:.9,width:.06,intensity:.9,colorA:E(e.colorCore),colorB:E(e.colorRim)}),this.ctx.decals.spawn(R.RIPPLE,this.position,{radius:Math.max(e.ringRadius,1)*1.5,life:2.2,width:.1,intensity:.8,colorA:E(e.colorRim),colorB:E(e.colorMid)});let n=T.uTime.value;for(let r=0;r<9;r++){let i=r/9*br;J.set(Math.cos(i)*e.ringRadius,Math.sin(i)*e.ringRadius,M(-.2,.2)),this._toWorld(J,xr),q.position=xr,q.radius=.3,q.direction=Sr.set(0,1,0),q.speed=3.2,q.speedVariance=.8,q.spread=.7,q.inherit=null,q.anchor=null,q.size=e.spraySize,q.sizeVariance=.6,q.life=e.sprayLife*.7,q.lifeVariance=.5,q.spin=0,q.tint=null,q.time=n,this.spray.emit(Math.round(8*t.particleCount),q)}this.ctx.shake.add(.26*e.shakeIntensity*t.explosionIntensity,2.4,20),this.lightBoost=e.lightIntensity*.2*t.explosionIntensity,this._syncUniforms()}_igniteRift(){let e=w.aether,t=w.global;this._riftAge=0,this._ignite=1,xr.copy(this._centre).addScaledVector(this._ringN,Math.max(.3,e.ringRadius)*.35),this.ctx.bursts.spawn($t.WATER,xr,{radius:Math.max(.3,e.ringRadius*.3),endRadius:Math.max(1,e.ringRadius)*1.9*t.explosionIntensity,life:.8,intensity:1,opacity:.5,displace:.4,squash:.75,colorA:E(e.colorCore),colorB:E(e.colorMid),colorC:E(e.colorDeep)}),this.ctx.decals.spawn(R.SHOCKWAVE,this.position,{radius:Math.max(e.ringRadius,1)*2.8*t.explosionIntensity,life:.65,width:.05,intensity:1,colorA:E(e.colorCore),colorB:E(e.colorRim)});let n=T.uTime.value;for(let r of[1,-1])q.position=xr,q.radius=Math.max(.2,e.ringRadius*.55),q.direction=Sr.copy(this._ringN).multiplyScalar(r),q.speed=e.surgeSpeed*(r>0?1:.55),q.speedVariance=.7,q.spread=.45,q.inherit=null,q.anchor=null,q.size=e.spraySize*1.4,q.sizeVariance=.7,q.life=e.sprayLife,q.lifeVariance=.5,q.spin=0,q.tint=null,q.time=n,this.spray.emit(Math.round((r>0?150:60)*t.particleCount),q);this.ctx.flash.trigger(E(e.colorMid),e.explosionFlash*t.explosionIntensity),this.ctx.shake.add(.4*e.shakeIntensity*t.explosionIntensity,2.4,15),this.lightBoost=e.lightIntensity*.9*t.explosionIntensity}_standingFx(e){let t=w.aether,n=w.global,r=T.uTime.value,i=this._aperture();if(i<.05)return;let a=Math.max(.3,t.ringRadius),o=Math.round(this.moteEmitter.tick(e,t.moteRate*i)*n.particleCount);if(o>0){let e=Math.random()*br,n=Math.cos(e),i=Math.sin(e);J.set(n*a*1.12,i*a*1.12,M(-.5,.5)*t.ringDepth),q.position=this._toWorld(J,xr),J.set(-n,-i,0),Sr.copy(this._ringX).multiplyScalar(J.x).addScaledVector(this._ringY,J.y).addScaledVector(this._ringX,-i*t.moteCurl).addScaledVector(this._ringY,n*t.moteCurl).normalize(),q.radius=.1,q.direction=Sr,q.speed=t.moteDraw,q.speedVariance=.5,q.spread=.18,q.inherit=null,q.anchor=null,q.size=t.moteSize,q.sizeVariance=.8,q.life=t.moteLife,q.lifeVariance=.35,q.spin=0,q.tint=null,q.time=r,this.motes.emit(o,q)}let s=Math.round(this.sprayEmitter.tick(e,t.sprayRate*i)*n.particleCount);s>0&&(J.set(M(-1,1)*a*.5,M(-1,1)*a*.5,0),q.position=this._toWorld(J,xr),q.radius=.15,q.direction=Sr.copy(this._ringN).multiplyScalar(Math.random()<.7?1:-1),q.speed=t.sprayRise,q.speedVariance=.9,q.spread=.6,q.size=t.spraySize*.8,q.sizeVariance=.7,q.life=t.sprayLife*.7,q.lifeVariance=.5,q.spin=0,q.time=r,this.spray.emit(s,q));let c=Math.round(this.mistEmitter.tick(e,t.mistRate*i)*n.particleCount);c>0&&(J.set(M(-1,1)*a*.7,-a*M(.55,.95),M(-1,1)*t.ringDepth*.6),q.position=this._toWorld(J,xr),q.radius=.28,q.direction=Sr.set(M(-.3,.3),-1,M(-.3,.3)).normalize(),q.speed=.8,q.speedVariance=.7,q.spread=.5,q.size=t.mistSize,q.sizeVariance=.5,q.life=t.mistLife,q.lifeVariance=.4,q.spin=.3,q.time=r,this.mist.emit(c,q))}onFade(e){let t=w.aether;if(this._buildAge>=0&&(this._buildAge+=e),this._riftAge>=0&&(this._riftAge+=e),this._closeAge>=0&&(this._closeAge+=e),this._updateFrame(),this._riftAge<0&&this._closeAge<0){let e=this._assembleSpan(t)+Math.max(0,t.riseDelay)+t.riseTime+Math.max(0,t.openDelay);this._buildAge>=e&&this._igniteRift()}this._ignite=Math.max(0,this._ignite-e*2.6),this.position.copy(this._centre),this._syncUniforms(),this._updateSegments(e),this._closeAge<0&&this._standingFx(e)}dismiss(){if(!this.isActive||this._closeAge>=0)return;this._closeAge=0,this.phase=P.FADE,this.fadeTime=0;let e=w.aether,t=w.global;this._riftAge>=0&&(this.ctx.bursts.spawn($t.WATER,this._centre,{radius:Math.max(1,e.ringRadius)*.8,endRadius:Math.max(.2,e.ringRadius*.1),life:.55,intensity:1.2,opacity:.6,displace:.35,colorA:E(e.colorCore),colorB:E(e.colorMid),colorC:E(e.colorDeep)}),this.ctx.shake.add(.24*e.shakeIntensity*t.explosionIntensity,3.2,18))}onDestroy(){this.surface.visible=!1,this.halo.visible=!1;for(let e of this.segmentMeshes)e.count=0;this._segmentCount=0,this._buildAge=-1,this._riftAge=-1,this._closeAge=-1;for(let e of this.segmentRecords)e.active=!1}dispose(){for(let e of this.segmentGeometries)e.dispose();for(let e of this.segmentMeshes)e.dispose();this.segmentMaterial.dispose(),this.surfaceGeometry.dispose(),this.surfaceMaterial.dispose(),this.haloMaterial.dispose(),super.dispose()}},Vr=Math.PI/2,Hr=Math.PI*2,Ur={},Wr=new l,Gr=new l,Kr=new l,qr=new l,Jr=new l,Yr=new l,Xr=new l(0,1,0),Zr=new t,Qr=new ne,$r=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ei=`
  uniform float uQuadSize;    // metres across the quad
  uniform float uRadius;      // the clear radius, metres
  uniform float uOpen;        // 0..1 how far the ring has come up
  uniform float uAperture;    // 0..1 how far the way through has opened
  uniform float uRing;        // brightness of the ring
  uniform float uRingWidth;   // how far its bloom reaches outward, metres
  uniform float uRingInner;   // and inward, metres — keep this small
  uniform float uRingHot;     // the white core of the line itself
  uniform float uVoid;        // how black the middle is
  uniform float uVoidWarm;    // warm bounce on the inside of the lip
  uniform float uVoidFeather; // metres the black feathers out into the ring
  uniform float uScribe;      // 0..1 how far round the running spark has got
  uniform float uScribeFeather; // metres of contour the line takes to come up
  uniform float uHead;        // brightness of the running spark itself
  uniform float uHeadSize;    // metres — how big a blob that spark is
  uniform float uTrail;       // metres behind it that are still white-hot
  uniform float uTrailHeat;   // how much hotter than the settled ring that is
  uniform float uSurface;     // 0 = the way through, 1 = the ring
  uniform float uOpacity;
  uniform vec3  uColorRing;
  uniform vec3  uColorHot;
  uniform vec3  uColorVoid;
  uniform vec3  uColorWarm;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  #define TAU 6.28318530718
  #define HALF_PI 1.57079632679

  void main() {
    vec2 p = (vUv - 0.5) * uQuadSize;
    float r = length(p);
    float radius = max(0.1, uRadius);
    float dm = r - radius;              // metres outside the contour, signed

    /* ---- the way through ---- */
    if (uSurface < 0.5) {
      float aperture = uAperture * radius;
      if (aperture < 0.01) discard;
      float hole = smoothstep(aperture, aperture - max(0.02, uVoidFeather), r);
      float alpha = hole * uVoid * uOpacity;
      if (alpha < 0.004) discard;
      // A hint of the fire on the inside of the lip and nothing else. Held
      // deliberately steep and mixed toward the *dead* end of the spark
      // gradient rather than the live one: anything brighter turns the way
      // through into a red plate, and the middle has to go to nearly black or
      // there is no way through to speak of.
      float lip = pow(clamp(r / max(0.05, aperture), 0.0, 1.0), 5.0);
      gl_FragColor = vec4(mix(uColorVoid, uColorWarm, lip * uVoidWarm), alpha);
      return;
    }

    /* ---- the ring the sparks are born on ---- */
    // One falloff with two different widths, NOT two falloffs combined: a
    // one-sided exp is 1 on the side it does not fall off on, so max() of an
    // inward and an outward one is 1 everywhere and floods the whole quad with
    // a flat plate of light. The asymmetry is the point — a long tail outward,
    // nearly a step inward — because light that leaks past the contour is light
    // in the hole, and the hole is the ability.
    float width = dm >= 0.0 ? max(0.02, uRingWidth) : max(0.02, uRingInner);
    float band = exp(-abs(dm) / width);

    // 0..1 round from the foot of the circle, the same zero the emitter counts
    // its turn from — the two have to agree or the sparks come off a place
    // the line has not reached.
    float turn = fract((atan(p.y, p.x) + HALF_PI) / TAU);
    // How far behind the head this piece of contour is, in metres of arc.
    // Negative is ahead of it, and ahead of it there is nothing yet.
    float behind = (uScribe - turn) * TAU * radius;

    // What is NOT drawn is the gap: the arc past the head and short of the
    // seam. Masking on behind alone would be one step at the head and a
    // *cliff* at the seam, where turn wraps 1 to 0 and the mask jumps with it
    // — which slices the ring's bloom down a radial line and hangs a straight
    // edge in the air below the circle. Feathering both ends of the gap instead
    // lets the glow bleed a little back round the start, which is what the
    // beginning of a stroke actually looks like.
    //
    // Both feathers widen with distance off the contour, because the mask is
    // angular and the bloom is not: at the line itself the cut wants to be
    // crisp, and a metre out it wants to be a taper.
    float feather = max(0.02, uScribeFeather) + abs(dm) * 2.5;
    float gap = smoothstep(0.0, feather, -behind)
              * smoothstep(0.0, feather, (1.0 - turn) * TAU * radius);
    float drawn = 1.0 - gap;
    // Still cooling. A settled ring is uRing; a stroke laid down a moment ago
    // is several times that, which is what makes the line read as *drawn*
    // rather than as revealed. Only behind the head — contour it has not
    // reached has nothing to cool from.
    float heat = exp(-max(behind, 0.0) / max(0.05, uTrail)) * uTrailHeat * step(0.0, behind);

    float glow = band * uRing * (1.0 + heat) * drawn;
    // The line itself. Only this is allowed to blow out.
    float core = pow(band, 4.0) * uRingHot * drawn * (1.0 + heat);

    // The running spark. A blob on the contour at the head's own angle, not a
    // piece of the band — it has to sit proud of the line it is laying down.
    float headAngle = -HALF_PI + min(uScribe, 1.0) * TAU;
    float headDist = length(p - vec2(cos(headAngle), sin(headAngle)) * radius);
    float head = exp(-headDist / max(0.03, uHeadSize)) * uHead;

    float fire = (glow + core) * uOpen + head + pow(head, 3.0) * 0.5;
    float alpha = clamp(fire, 0.0, 1.0) * uOpacity;
    if (alpha < 0.004) discard;

    vec3 color = mix(uColorRing, uColorHot, clamp(core + head, 0.0, 1.0));
    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,ti={pyre:yt,kraken:Vt,electrical:un,earth:En,portal:dr,aether:Br,firePortal:class extends Se{constructor(e){super(`firePortal`,e)}createShaders(){this.quadGeometry=new v(1,1,1,1),this.voidMaterial=this._createSurfaceMaterial(!1),this.voidMesh=new r(this.quadGeometry,this.voidMaterial),this.voidMesh.name=`FirePortalVoid`,this.voidMesh.layers.set(k.VFX),this.voidMesh.renderOrder=3,this.voidMesh.frustumCulled=!1,this.voidMesh.visible=!1,this.group.add(this.voidMesh),this.ringMaterial=this._createSurfaceMaterial(!0),this.ringMesh=new r(this.quadGeometry,this.ringMaterial),this.ringMesh.name=`FirePortalRing`,this.ringMesh.layers.set(k.VFX),this.ringMesh.renderOrder=4,this.ringMesh.frustumCulled=!1,this.ringMesh.visible=!1,this.group.add(this.ringMesh),this._centre=new l,this._ringX=new l(1,0,0),this._ringY=new l(0,1,0),this._ringN=new l(0,0,1),this._openAge=-1,this._closeAge=-1,this._lastScribe=0,this._headSpeed=0}_createSurfaceMaterial(e){return new o({transparent:!0,depthWrite:!e,depthTest:!0,blending:e?2:1,side:2,toneMapped:!1,uniforms:{uGlobalGlow:T.uGlobalGlow,uQuadSize:{value:6},uRadius:{value:2},uOpen:{value:0},uAperture:{value:0},uRing:{value:.85},uRingWidth:{value:.18},uRingInner:{value:.06},uRingHot:{value:2.6},uVoid:{value:1},uVoidWarm:{value:.75},uVoidFeather:{value:.3},uScribe:{value:0},uScribeFeather:{value:.16},uHead:{value:0},uHeadSize:{value:.2},uTrail:{value:2.4},uTrailHeat:{value:1.7},uSurface:{value:+!!e},uOpacity:{value:1},uColorRing:{value:new c(1,.55,.12)},uColorHot:{value:new c(1,.96,.86)},uColorVoid:{value:new c(.08,.02,0)},uColorWarm:{value:new c(.35,.07,.01)}},vertexShader:$r,fragmentShader:ei})}createParticles(){this.sparks=this.ctx.particles.get(`firePortal.sparks`,{capacity:6e3,shape:I.STREAK,additive:!0,stretch:!0,softFade:.3}),this.sparkEmitter=new L}get impactDuration(){return 1/0}get fadeDuration(){return Math.max(.2,w.firePortal.closeTime)}get isPersistent(){return!0}get wantsCamera(){if(!this.isActive||this._closeAge>=0)return!1;let e=w.firePortal;return this._openAge<0||this._openAge<e.scribeTime+e.apertureTime+.7}_scribe(e){return this._openAge<0?0:N.inOutQuad(A(this._openAge/Math.max(.05,e.scribeTime)))}_open(e){if(this._openAge<0)return 0;let t=N.outCubic(A(this._openAge/Math.max(.05,e.openTime)));return this._closeAge<0?t:t*(1-A(this._closeAge/(this.fadeDuration*.8)))}_aperture(e){if(this._openAge<0)return 0;let t=Math.max(0,e.scribeTime*A(e.apertureDelay)),n=N.outCubic(A((this._openAge-t)/Math.max(.05,e.apertureTime)));return this._closeAge<0?n:n*(1-N.inCubic(A(this._closeAge/(this.fadeDuration*.6))))}lightShimmer(){let e=w.firePortal;return(1-e.lightFlicker*(.5+.5*Math.sin(this.age*11.3)*Math.sin(this.age*4.1)))*this._open(e)*(.25+.75*this._scribe(e))}onSpawn(){this.sparkEmitter.reset(),this._openAge=-1,this._closeAge=-1,this._lastScribe=0,this._headSpeed=0,this.voidMesh.visible=!1,this.ringMesh.visible=!1}_updateFrame(){let e=w.firePortal,t=Math.max(.3,e.ringRadius),n=Math.cos(e.lean),r=Math.sin(e.lean);this._ringY.copy(Xr).multiplyScalar(n).addScaledVector(this.direction,r),this._ringN.copy(this.direction).multiplyScalar(n).addScaledVector(Xr,-r),this._ringX.crossVectors(this._ringY,this._ringN),this._centre.copy(this.origin).addScaledVector(this.direction,this.length).setY(t+Math.max(0,e.ringHover))}_ringPoint(e,t,n){let r=-Vr+t*Hr,i=Math.cos(r),a=Math.sin(r),o=Math.max(.3,e.ringRadius);return Kr.set(i*o,a*o,0),n.copy(this._centre).addScaledVector(this._ringX,Kr.x).addScaledVector(this._ringY,Kr.y),Jr.copy(this._ringX).multiplyScalar(-a).addScaledVector(this._ringY,i).normalize(),qr.copy(this._ringX).multiplyScalar(i).addScaledVector(this._ringY,a).normalize(),n}_syncUniforms(){let e=w.firePortal,t=w.global,n=Math.max(.3,e.ringRadius),r=(n+Math.max(e.ringWidth,.05)*6+.3)*2,i=this._open(e),a=this._aperture(e),o=this._scribe(e),s=o>=1?2:o,c=e.scribeHead*(1-N.inQuad(o))*(this._closeAge<0);for(let o of[this.voidMaterial,this.ringMaterial]){let l=o.uniforms;l.uQuadSize.value=r,l.uRadius.value=n,l.uOpen.value=i,l.uAperture.value=a,l.uRing.value=e.ring*t.shaderIntensity,l.uRingWidth.value=e.ringWidth,l.uRingInner.value=e.ringInner,l.uRingHot.value=e.ringHot,l.uVoid.value=e.voidDark,l.uVoidWarm.value=e.voidWarm,l.uVoidFeather.value=e.voidFeather,l.uScribe.value=s,l.uScribeFeather.value=e.scribeFeather,l.uHead.value=c*t.shaderIntensity,l.uHeadSize.value=e.scribeHeadSize,l.uTrail.value=e.scribeTrail,l.uTrailHeat.value=e.scribeTrailHeat,l.uColorRing.value.copy(E(e.colorRing)),l.uColorHot.value.copy(E(e.colorBirth)),l.uColorVoid.value.copy(E(e.colorVoid)),l.uColorWarm.value.copy(E(e.colorDeath))}this.voidMaterial.uniforms.uOpacity.value=e.surfaceOpacity,this.ringMaterial.uniforms.uOpacity.value=t.opacity,Zr.makeBasis(this._ringX,this._ringY,this._ringN),Qr.setFromRotationMatrix(Zr);for(let e of[this.voidMesh,this.ringMesh])e.position.copy(this._centre),e.quaternion.copy(Qr),e.scale.set(r,r,1);this.voidMesh.visible=a>.004,this.ringMesh.visible=i>.004||c>.004,this.sparks.setGradient(E(e.colorBirth),E(e.colorEarly),E(e.colorLate),E(e.colorDeath));let l=this.sparks.uniforms;l.uGravity.value.set(0,e.sparkGravity,0),l.uDrag.value=e.sparkDrag,l.uStretch.value=e.sparkStretch,l.uEndSize.value=e.sparkEndSize,l.uFadeIn.value=.02,l.uFadeOut.value=e.sparkFadeOut,l.uTurbulence.value=e.sparkWander*t.turbulence,l.uSizeScale.value=t.particleSize,l.uLifeScale.value=t.particleLifetime,l.uSpeedScale.value=t.particleSpeed,l.uOpacity.value=t.opacity}_throw(e){let t=w.firePortal,n=w.global;if(this._openAge<0||this._closeAge>=0)return;let r=this._scribe(t),i=r<1,a=this._open(t);if(!i&&a<.02)return;let o=Math.max(.3,t.ringRadius);this._headSpeed=e>0?(r-this._lastScribe)*Hr*o/e:0,this._lastScribe=r;let s=i?t.scribeRate:t.sparkRate*a,c=Math.round(this.sparkEmitter.tick(e,s)*n.particleCount);if(c<=0)return;let l=i?Math.min(1,t.scribeTail/(Hr*o)):1,u=i?t.scribeOut:t.sparkOut,d=i?t.scribeSpeed:t.sparkSpeed,f=i?t.scribeSpread:t.sparkSpread,p=T.uTime.value,m=Math.min(24,c),h=Math.max(1,Math.round(c/m));for(let e=0;e<m;e++)this._ringPoint(t,r-Math.random()*l,Wr),Ur.position=Wr,Ur.radius=t.sparkJitter,Ur.direction=Gr.copy(Jr).multiplyScalar(t.sparkSwirl).addScaledVector(qr,u).normalize(),Ur.speed=d,Ur.speedVariance=t.sparkSpeedVariance,Ur.spread=f,Ur.inherit=i?Yr.copy(Jr).multiplyScalar(this._headSpeed*t.scribeInherit):null,Ur.anchor=null,Ur.size=t.sparkSize,Ur.sizeVariance=.8,Ur.life=t.sparkLife,Ur.lifeVariance=t.sparkLifeVariance,Ur.spin=0,Ur.tint=null,Ur.time=p,this.sparks.emit(h,Ur)}onTravel(){this._updateFrame(),this._syncUniforms()}onImpact(){this._openAge=0,this._updateFrame(),this._syncUniforms()}onFade(e){this._openAge>=0&&(this._openAge+=e),this._closeAge>=0&&(this._closeAge+=e),this._updateFrame(),this.position.copy(this._centre),this._syncUniforms(),this._throw(e)}dismiss(){!this.isActive||this._closeAge>=0||(this._closeAge=0,this.phase=P.FADE,this.fadeTime=0)}onDestroy(){this.voidMesh.visible=!1,this.ringMesh.visible=!1,this._openAge=-1,this._closeAge=-1}dispose(){this.quadGeometry.dispose(),this.voidMaterial.dispose(),this.ringMaterial.dispose(),super.dispose()}}},ni=4,ri=class{constructor(e){this.ctx=e,this.active=[],this.selected=se[0],this.pools=new Map;for(let[e,t]of Object.entries(ti))this.pools.set(e,new tt(()=>{let e=new t(this.ctx);return this.ctx.scene.add(e.group),e.group.visible=!1,e}))}select(e){ti[e]&&(this.selected=e)}cast(e,t,n,r=this.selected){if(!ti[r])return null;for(let e of this.active)e.element===r&&e.isPersistent&&e.dismiss();if(this.active.length>=ni){let e=this.active.findIndex(e=>!e.isPersistent);if(e>=0){let[t]=this.active.splice(e,1);t.destroy(),this.pools.get(t.element).release(t)}}let i=this.pools.get(r).acquire();return i.spawn(e,t,n),this.active.push(i),i}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.update(e),n.isFinished&&(this.active.splice(t,1),n.destroy(),this.pools.get(n.element).release(n))}}clear(){for(let e of this.active)e.destroy(),this.pools.get(e.element).release(e);this.active.length=0}get focus(){for(let e=this.active.length-1;e>=0;e--)if(this.active[e].isActive&&this.active[e].wantsCamera)return this.active[e];return null}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.dispose());this.pools.clear()}},ii=class{constructor(){this._listeners=new Map}on(e,t){return this._listeners.has(e)||this._listeners.set(e,new Set),this._listeners.get(e).add(t),()=>this.off(e,t)}off(e,t){this._listeners.get(e)?.delete(t)}emit(e,...t){let n=this._listeners.get(e);if(n)for(let e of n)e(...t)}clear(){this._listeners.clear()}},ai=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,oi=`
  uniform float uTime;
  uniform float uQuadLength;   // length the quad covers, metres
  uniform float uQuadWidth;    // width the quad covers, metres
  uniform float uQuadBack;     // how far behind the caster the quad starts
  uniform float uLength;       // the cast distance itself, metres
  uniform float uStart;        // gap between the caster and the tail
  uniform float uShaftWidth;
  uniform float uHeadLength;
  uniform float uHeadWidth;
  uniform float uRound;
  uniform float uEdge;
  uniform float uEdgeGlow;
  uniform float uSoftness;
  uniform float uFill;
  uniform float uFillFalloff;
  uniform float uStripes;
  uniform float uStripeSharp;
  uniform float uStripeDepth;
  uniform float uScrollSpeed;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uNoise;
  uniform float uNoiseScale;
  uniform float uNoiseSpeed;
  uniform float uCrystals;
  uniform float uCrystalScale;
  uniform float uBaseRing;
  uniform float uBaseRingWidth;
  uniform float uTipGlyph;
  uniform float uTipGlyphSize;
  uniform float uTipSpin;
  uniform float uRangeArc;
  uniform float uReveal;       // 0..1 sweep-out when the cast is armed
  uniform float uInvalid;      // 1 when the target is inside the minimum range
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorEdge;
  uniform vec3  uColorInvalid;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}

  #define TAU 6.28318530718

  float sdBox(vec2 p, vec2 b) {
    vec2 d = abs(p) - b;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
  }

  /* iq's exact triangle SDF — needed because the head is a wide, shallow wedge
     where a cheap half-plane intersection leaves visible corner artefacts. */
  float sdTriangle(vec2 p, vec2 p0, vec2 p1, vec2 p2) {
    vec2 e0 = p1 - p0, e1 = p2 - p1, e2 = p0 - p2;
    vec2 v0 = p - p0, v1 = p - p1, v2 = p - p2;

    vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0.0, 1.0);
    vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0.0, 1.0);
    vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0.0, 1.0);

    float s = sign(e0.x * e2.y - e0.y * e2.x);
    vec2 d = min(min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)),
                     vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
                     vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x)));
    return -sqrt(d.x) * sign(d.y);
  }

  void main() {
    /* ---- uv → metres, measured from the caster ---- */
    vec2 p = vec2((vUv.x - 0.5) * uQuadWidth,
                  (1.0 - vUv.y) * uQuadLength - uQuadBack);

    float length_ = max(uLength, uStart + 0.05);
    float headLen = min(uHeadLength, length_ - uStart);
    float headBase = length_ - headLen;

    /* ---- silhouette ---- */
    float shaft = sdBox(p - vec2(0.0, (uStart + headBase) * 0.5),
                        vec2(uShaftWidth, max(0.001, (headBase - uStart) * 0.5)));
    float head = sdTriangle(p,
                            vec2(-uHeadWidth, headBase),
                            vec2( uHeadWidth, headBase),
                            vec2( 0.0,        length_));
    float d = min(shaft, head) - uRound;

    float aa = fwidth(d) + uSoftness;
    float body = 1.0 - smoothstep(-aa, aa, d);
    float outline = 1.0 - smoothstep(uEdge, uEdge + aa, abs(d));

    /* ---- interior wash ---- */
    // Brighter toward the rim: a flat fill reads as a decal, a rim-weighted one
    // reads as a volume of light lying on the floor.
    float depth = clamp(-d / max(uShaftWidth, 0.05), 0.0, 1.0);
    float interior = pow(1.0 - depth, uFillFalloff);

    // Chevrons running toward the tip. Skewing the phase by |x| turns the flat
    // bands into arrowheads that all point the same way the cast does.
    float phase = (p.y - abs(p.x) * 0.55 - uTime * uScrollSpeed) * uStripes;
    float band = 0.5 + 0.5 * cos(phase * TAU);
    band = pow(band, mix(1.0, 9.0, uStripeSharp));

    float frost = fbm3(vec3(p * uNoiseScale, uTime * uNoiseSpeed)) * 0.5 + 0.5;
    vec2 cell = voronoi2(p * uCrystalScale + 13.7);
    float plates = smoothstep(0.32, 0.0, cell.x);

    float wash = interior;
    wash *= mix(1.0, band, uStripeDepth);
    wash *= mix(1.0, frost, uNoise);
    wash += plates * uCrystals * 0.35 * interior;
    wash *= 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);

    /* ---- furniture ---- */
    float radius = length(p);
    float ring = smoothstep(uBaseRingWidth, 0.0, abs(radius - uBaseRing));

    // A cap arc at maximum reach, clipped to the width of the head so it reads
    // as a range marker instead of a full circle.
    float arc = smoothstep(0.05, 0.0, abs(radius - length_)) *
                smoothstep(uHeadWidth * 2.2, uHeadWidth * 1.1, abs(p.x)) * uRangeArc;

    // A six-fold frost rosette pinned to the impact point.
    vec2 q = p - vec2(0.0, length_);
    float qr = length(q);
    float qa = atan(q.y, q.x) + uTime * uTipSpin * TAU;
    float spokes = smoothstep(0.86, 1.0, abs(cos(qa * 3.0))) *
                   smoothstep(uTipGlyphSize, 0.0, qr);
    float glyphRing = smoothstep(0.045, 0.0, abs(qr - uTipGlyphSize * 0.5));
    float glyph = max(spokes, glyphRing) * uTipGlyph;

    /* ---- the sweep-out when the cast is armed ---- */
    float front = uReveal * (length_ + uTipGlyphSize);
    float sweep = smoothstep(front + 0.25, front - 0.15, p.y);
    float sweepEdge = smoothstep(0.35, 0.0, abs(p.y - front)) * step(uReveal, 0.999);

    /* ---- assemble ---- */
    float fill = body * wash * uFill;
    float lines = outline * uEdgeGlow + ring + arc + glyph;

    float alpha = clamp(fill + lines + sweepEdge * 0.6, 0.0, 1.0) * sweep * uOpacity;
    if (alpha < 0.004) discard;

    vec3 color = uColorEdge * fill + uColorCore * (lines + sweepEdge);
    color = mix(color, uColorInvalid * (fill + lines + sweepEdge), uInvalid);

    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,si=class{constructor(){this.geometry=new v(1,1,1,1).rotateX(-Math.PI/2).translate(0,0,.5),this.material=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uQuadLength:{value:10},uQuadWidth:{value:6},uQuadBack:{value:1},uLength:{value:8},uStart:{value:.9},uShaftWidth:{value:.42},uHeadLength:{value:2.6},uHeadWidth:{value:1.35},uRound:{value:.12},uEdge:{value:.09},uEdgeGlow:{value:2.6},uSoftness:{value:.06},uFill:{value:.3},uFillFalloff:{value:1.1},uStripes:{value:.55},uStripeSharp:{value:.62},uStripeDepth:{value:.55},uScrollSpeed:{value:2.4},uPulse:{value:.28},uPulseSpeed:{value:2.2},uNoise:{value:.45},uNoiseScale:{value:1.6},uNoiseSpeed:{value:.35},uCrystals:{value:.55},uCrystalScale:{value:2.4},uBaseRing:{value:.62},uBaseRingWidth:{value:.06},uTipGlyph:{value:.9},uTipGlyphSize:{value:1.15},uTipSpin:{value:.45},uRangeArc:{value:.55},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new c(.92,.98,1)},uColorEdge:{value:new c(.24,.7,1)},uColorInvalid:{value:new c(1,.41,.36)}}),vertexShader:ai,fragmentShader:oi}),this.mesh=new r(this.geometry,this.material),this.mesh.name=`AimIndicator`,this.mesh.layers.set(k.VFX),this.mesh.renderOrder=5,this.mesh.frustumCulled=!1,this.mesh.visible=!1}get object3D(){return this.mesh}update(e,t,n,r,i){let a=w.aim,o=this.material.uniforms,s=Math.max(a.baseRing,.2)+.4,c=n+Math.max(a.tipGlyphSize,.3)+.5,l=Math.max(a.headWidth,a.shaftWidth,a.baseRing,a.tipGlyphSize)+a.edge+a.round+.5,u=s+c,d=l*2;o.uQuadLength.value=u,o.uQuadWidth.value=d,o.uQuadBack.value=s,o.uLength.value=n,o.uStart.value=a.startOffset,o.uShaftWidth.value=a.shaftWidth,o.uHeadLength.value=a.headLength,o.uHeadWidth.value=a.headWidth,o.uRound.value=a.round,o.uEdge.value=a.edge,o.uEdgeGlow.value=a.edgeGlow,o.uSoftness.value=a.softness,o.uFill.value=a.fill,o.uFillFalloff.value=a.fillFalloff,o.uStripes.value=a.stripes,o.uStripeSharp.value=a.stripeSharp,o.uStripeDepth.value=a.stripeDepth,o.uScrollSpeed.value=a.scrollSpeed,o.uPulse.value=a.pulse,o.uPulseSpeed.value=a.pulseSpeed,o.uNoise.value=a.noise,o.uNoiseScale.value=a.noiseScale,o.uNoiseSpeed.value=a.noiseSpeed,o.uCrystals.value=a.crystals,o.uCrystalScale.value=a.crystalScale,o.uBaseRing.value=a.baseRing,o.uBaseRingWidth.value=a.baseRingWidth,o.uTipGlyph.value=a.tipGlyph,o.uTipGlyphSize.value=a.tipGlyphSize,o.uTipSpin.value=a.tipSpin,o.uRangeArc.value=a.rangeArc,o.uReveal.value=r,o.uInvalid.value=+!i,o.uOpacity.value=a.opacity*w.global.opacity,o.uColorCore.value.copy(E(a.colorCore)),o.uColorEdge.value.copy(E(a.colorEdge)),o.uColorInvalid.value.copy(E(a.colorInvalid)),this.mesh.position.set(e.x-Math.sin(t)*s,a.height,e.z-Math.cos(t)*s),this.mesh.rotation.set(0,t,0),this.mesh.scale.set(d,1,u)}setVisible(e){this.mesh.visible=e}dispose(){this.geometry.dispose(),this.material.dispose()}},ci=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,li=`
  uniform float uTime;
  uniform float uQuadSize;     // metres the quad covers, edge to edge
  uniform float uRadius;       // footprint radius, metres (already snapped)
  uniform float uBoundary;     // thickness of the band
  uniform float uBias;         // how much of that thickness sits outside uRadius
  uniform float uBoundaryGlow;
  uniform float uLiner;
  uniform float uSoftness;
  uniform float uFill;
  uniform float uFillFalloff;
  uniform float uRings;
  uniform float uRingWidth;
  uniform float uRingSpeed;
  uniform float uCrawl;
  uniform float uCrawlScale;
  uniform float uCrawlSpeed;
  uniform float uNoise;
  uniform float uNoiseScale;
  uniform float uTicks;
  uniform float uTickLength;
  uniform float uTickWidth;
  uniform float uTickSpin;
  uniform float uSweep;
  uniform float uSweepSpeed;
  uniform float uCore;
  uniform float uCoreSize;
  uniform float uCrosshair;
  uniform float uCrosshairLength;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uReveal;       // 0..1 snap-out
  uniform float uInvalid;      // 1 when the target is inside the minimum range
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorEdge;
  uniform vec3  uColorInvalid;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}

  #define TAU 6.28318530718

  void main() {
    /* ---- uv → metres, measured from the target; +y is downrange ---- */
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float d = length(p);

    float outer = uRadius + uBoundary * uBias;
    float inner = max(0.01, uRadius - uBoundary * (1.0 - uBias));

    float aa = fwidth(d) + uSoftness;
    if (d > outer + aa * 3.0) discard;

    /* ---- the band that *is* the footprint ---- */
    float band = smoothstep(outer + aa, outer - aa, d) * smoothstep(inner - aa, inner + aa, d);
    // A hard liner on the inside lip: the band alone reads soft at a distance,
    // and the inside lip is the line the player is actually measuring against.
    float liner = 1.0 - smoothstep(uLiner, uLiner + aa, abs(d - inner));

    float interior = smoothstep(inner + aa, inner - aa, d);
    float radial = clamp(d / inner, 0.0, 1.0);

    /* ---- the wash inside it ---- */
    // Weighted to the rim: a flat disc reads as a decal lying on the floor, a
    // rim-weighted one reads as a volume standing inside the boundary.
    float wash = pow(radial, uFillFalloff);
    float n = fbm3(vec3(p * uNoiseScale, uTime * 0.2)) * 0.5 + 0.5;
    wash *= mix(1.0, n, uNoise);

    // Contour rings travelling outward — the read that says "this is a field
    // with a size", not a puddle.
    float ringPhase = radial * uRings - uTime * uRingSpeed;
    float ring = smoothstep(1.0 - uRingWidth, 1.0, 0.5 + 0.5 * cos(ringPhase * TAU));

    // Filaments crawling over the interior, sampled in the *plane* and domain
    // warped. Sampling on atan() would hand every radius along a bearing the
    // same value and draw dead-straight spokes — a firework, not a field.
    float warp = fbm3(vec3(p * 0.4, uTime * 0.15 + 3.1)) * 0.6;
    float fil = ridged(vec3(p * uCrawlScale + warp, uTime * uCrawlSpeed), 4);
    float veins = smoothstep(0.68, 0.95, fil);

    wash += ring * 0.4;
    wash += veins * uCrawl * (0.3 + 0.7 * radial);

    /* ---- furniture ---- */
    float ang = atan(p.y, p.x) / TAU + 0.5;

    // Ticks stepping around the boundary. Deliberate radial marks, so this is
    // the one place an angular function is the right tool.
    float tickPhase = fract(ang * uTicks + uTime * uTickSpin * uTicks);
    float tick = 1.0 - smoothstep(uTickWidth, uTickWidth + 0.06, tickPhase);
    tick *= smoothstep(inner - uTickLength, inner, d) * smoothstep(outer, inner, d);

    // A slow sweep, trailing rather than symmetric, so it reads as rotating.
    // The second term feathers the wrap point: without it the tail meets the
    // head at full brightness and the sweep reads as a hard wedge.
    float sweepPhase = fract(ang - uTime * uSweepSpeed);
    float sweep = pow(1.0 - sweepPhase, 6.0) * smoothstep(0.0, 0.05, sweepPhase) * uSweep * interior;

    float core = smoothstep(uCoreSize, 0.0, d) * uCore;
    float coreRing = (1.0 - smoothstep(0.02, 0.045, abs(d - uCoreSize * 0.8))) * uCore * 0.8;

    // Four arms out of the core, the downrange one longer: with the quad yawed
    // onto the aim, that arm is the heading.
    float armLength = uCrosshairLength * mix(1.0, 1.8, step(0.0, p.y) * step(abs(p.x), abs(p.y)));
    float arms = max(1.0 - smoothstep(0.02, 0.05, abs(p.x)), 1.0 - smoothstep(0.02, 0.05, abs(p.y)));
    arms *= smoothstep(armLength, armLength * 0.25, d) * smoothstep(uCoreSize * 0.5, uCoreSize, d);
    arms *= uCrosshair;

    /* ---- assemble ---- */
    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float fill = interior * wash * uFill * breathe;
    float lines = (liner * 1.3 + tick + core + coreRing + arms + sweep) * breathe;
    float edge = band * uBoundaryGlow * breathe;

    float alpha = clamp(fill + lines + edge, 0.0, 1.0) * uOpacity * uReveal;
    if (alpha < 0.004) discard;

    // The band is drawn halfway between the two colours rather than in the core
    // white the rest of the furniture uses. At the glow it needs to read as the
    // thickest thing on screen it would otherwise clip flat, and the ability
    // loses the one cue that says which cast this circle belongs to.
    vec3 color = uColorEdge * fill + uColorCore * lines + mix(uColorEdge, uColorCore, 0.5) * edge;
    color = mix(color, uColorInvalid * (fill + lines + edge), uInvalid);

    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,ui=class{constructor(){this.group=new y,this.group.name=`ZoneIndicator`,this.group.matrixAutoUpdate=!1,this.discGeometry=new v(1,1,1,1).rotateX(-Math.PI/2),this.discMaterial=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uQuadSize:{value:12},uRadius:{value:4.4},uBoundary:{value:.34},uBias:{value:.35},uBoundaryGlow:{value:2.4},uLiner:{value:.05},uSoftness:{value:.05},uFill:{value:.18},uFillFalloff:{value:1.5},uRings:{value:2},uRingWidth:{value:.05},uRingSpeed:{value:.35},uCrawl:{value:.6},uCrawlScale:{value:1.3},uCrawlSpeed:{value:.45},uNoise:{value:.4},uNoiseScale:{value:1.2},uTicks:{value:24},uTickLength:{value:.42},uTickWidth:{value:.2},uTickSpin:{value:.06},uSweep:{value:.55},uSweepSpeed:{value:.4},uCore:{value:.85},uCoreSize:{value:.4},uCrosshair:{value:.5},uCrosshairLength:{value:1.1},uPulse:{value:.22},uPulseSpeed:{value:2},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new c(.92,.97,1)},uColorEdge:{value:new c(.49,.42,1)},uColorInvalid:{value:new c(1,.41,.36)}}),vertexShader:ci,fragmentShader:li}),this.disc=new r(this.discGeometry,this.discMaterial),this.disc.name=`ZoneFootprint`,this.disc.layers.set(k.VFX),this.disc.renderOrder=5,this.disc.frustumCulled=!1,this.reach=new kn(w.zone),this.group.add(this.disc,this.reach.object3D),this.group.visible=!1}get object3D(){return this.group}update(e,t,n,r,i,a,o){let s=w.zone,c=s.opacity*w.global.opacity,l=+!o,u=A(a),d=Math.sin(Math.PI*u**1.7),f=r*N.outCubic(u)*(1+(s.snap-1)*d),p=(r*Math.max(1,s.snap)+s.boundary+.6)*2,m=this.discMaterial.uniforms;m.uQuadSize.value=p,m.uRadius.value=Math.max(.05,f),m.uBoundary.value=s.boundary,m.uBias.value=s.boundaryBias,m.uBoundaryGlow.value=s.boundaryGlow,m.uLiner.value=s.liner,m.uSoftness.value=s.softness,m.uFill.value=s.fill,m.uFillFalloff.value=s.fillFalloff,m.uRings.value=s.rings,m.uRingWidth.value=s.ringWidth,m.uRingSpeed.value=s.ringSpeed,m.uCrawl.value=s.crawl,m.uCrawlScale.value=s.crawlScale,m.uCrawlSpeed.value=s.crawlSpeed,m.uNoise.value=s.noise,m.uNoiseScale.value=s.noiseScale,m.uTicks.value=Math.max(0,Math.round(s.ticks)),m.uTickLength.value=s.tickLength,m.uTickWidth.value=s.tickWidth,m.uTickSpin.value=s.tickSpin,m.uSweep.value=s.sweep,m.uSweepSpeed.value=s.sweepSpeed,m.uCore.value=s.core,m.uCoreSize.value=s.coreSize,m.uCrosshair.value=s.crosshair,m.uCrosshairLength.value=s.crosshairLength,m.uPulse.value=s.pulse,m.uPulseSpeed.value=s.pulseSpeed,m.uReveal.value=u,m.uInvalid.value=l,m.uOpacity.value=c,m.uColorCore.value.copy(E(s.colorCore)),m.uColorEdge.value.copy(E(s.colorEdge)),m.uColorInvalid.value.copy(E(s.colorInvalid)),this.disc.position.set(e.x+Math.sin(t)*n,s.height,e.z+Math.cos(t)*n),this.disc.rotation.set(0,t,0),this.disc.scale.set(p,1,p),this.reach.update(e,t,i,u,o)}setVisible(e){this.group.visible=e}dispose(){this.discGeometry.dispose(),this.discMaterial.dispose(),this.reach.dispose()}},di=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,fi=`
  uniform float uTime;
  uniform float uQuadSize;    // metres across the quad
  uniform float uRadius;      // the clear radius, metres
  uniform float uLine;        // thickness of the contour, metres
  uniform float uGlow;
  uniform float uFill;        // the little wash there is inside it
  uniform float uFillFalloff;
  uniform float uSweep;       // 0..1 how far round it has been drawn
  uniform float uDashes;      // embers per metre along the contour
  uniform float uDashGap;
  uniform float uScroll;      // metres/second they creep round it
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uReveal;
  uniform float uInvalid;
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorEdge;
  uniform vec3  uColorInvalid;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  #define TAU 6.28318530718

  void main() {
    vec2 p = (vUv - 0.5) * uQuadSize;
    float r = length(p);
    float radius = max(0.1, uRadius);
    float dm = r - radius;
    // 0..1 round from the foot of the circle: the way it is drawn out.
    float turn = fract((atan(p.y, p.x) + 1.5707963) / TAU);

    float aa = fwidth(dm) + 0.012;
    if (dm > uLine * 3.0 + aa * 3.0) discard;

    float edge = uSweep * 1.05;
    float drawn = smoothstep(edge, edge - 0.05, turn);

    float line = 1.0 - smoothstep(uLine - aa, uLine + aa, abs(dm));
    if (uDashes > 0.05) {
      // Arc length round the contour, in metres, so the spacing is a real
      // measurement and does not stretch when the radius is dragged.
      float arc = turn * TAU * radius;
      float phase = fract((arc - uTime * uScroll) * uDashes);
      line *= mix(0.3, 1.0, 1.0 - smoothstep(1.0 - uDashGap, 1.0 - uDashGap + 0.15, phase));
    }

    float interior = smoothstep(aa, -aa, dm) * drawn;
    float wash = pow(clamp(1.0 - max(-dm, 0.0) / max(0.2, uRadius), 0.0, 1.0), uFillFalloff);

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float fill = interior * wash * uFill;
    float lines = line * drawn * uGlow * breathe;

    float alpha = clamp(fill + lines, 0.0, 1.0) * uOpacity * uReveal;
    if (alpha < 0.004) discard;

    vec3 color = uColorEdge * fill + mix(uColorEdge, uColorCore, clamp(lines, 0.0, 1.0)) * lines;
    color = mix(color, uColorInvalid * (fill + lines), uInvalid);
    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,pi=class{constructor(){this.group=new y,this.group.name=`ScribeIndicator`,this.group.matrixAutoUpdate=!1,this.geometry=new v(1,1,1,1),this.material=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uQuadSize:{value:6},uRadius:{value:2},uLine:{value:.055},uGlow:{value:2.1},uFill:{value:.08},uFillFalloff:{value:2.4},uSweep:{value:0},uDashes:{value:1.6},uDashGap:{value:.4},uScroll:{value:.9},uPulse:{value:.2},uPulseSpeed:{value:2.4},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new c(1,.95,.82)},uColorEdge:{value:new c(1,.48,.12)},uColorInvalid:{value:new c(1,.32,.26)}}),vertexShader:di,fragmentShader:fi}),this.circle=new r(this.geometry,this.material),this.circle.name=`ScribeCircle`,this.circle.layers.set(k.VFX),this.circle.renderOrder=6,this.circle.frustumCulled=!1,this.reach=new kn(w.scribe),this.group.add(this.circle,this.reach.object3D),this.group.visible=!1}get object3D(){return this.group}update(e,t,n,r,i,a,o,s){let c=w.scribe,l=A(o),u=this.material.uniforms,d=e.x+Math.sin(t)*n,f=e.z+Math.cos(t)*n,p=(r+c.line*3+.2)*2;u.uQuadSize.value=p,u.uRadius.value=r,u.uLine.value=c.line,u.uGlow.value=c.lineGlow,u.uFill.value=c.fill,u.uFillFalloff.value=c.fillFalloff,u.uSweep.value=N.outCubic(A(l/Math.max(.05,c.sweep))),u.uDashes.value=c.dashes,u.uDashGap.value=c.dashGap,u.uScroll.value=c.scroll,u.uPulse.value=c.pulse,u.uPulseSpeed.value=c.pulseSpeed,u.uReveal.value=l,u.uInvalid.value=+!s,u.uOpacity.value=c.opacity*w.global.opacity,u.uColorCore.value.copy(E(c.colorCore)),u.uColorEdge.value.copy(E(c.colorEdge)),u.uColorInvalid.value.copy(E(c.colorInvalid)),this.circle.position.set(d,r+Math.max(0,i),f),this.circle.rotation.set(0,t,0),this.circle.scale.set(p,p,1),this.reach.update(e,t,a,l,s)}setVisible(e){this.group.visible=e}dispose(){this.geometry.dispose(),this.material.dispose(),this.reach.dispose()}},mi=new x(new l(0,1,0),0),hi={[me.LINE]:w.aim,[me.ZONE]:w.zone,[me.GATE]:w.gate,[me.RING]:w.ring,[me.SCRIBE]:w.scribe},gi=class extends ii{constructor(e){super(),this.camera=e,this.raycaster=new g,this.raycaster.far=500,this.indicator=new si,this.zone=new ui,this.gate=new Pn,this.ring=new gr,this.scribe=new pi,this.group=new y,this.group.name=`AimIndicators`,this.group.add(this.indicator.object3D,this.zone.object3D,this.gate.object3D,this.ring.object3D,this.scribe.object3D),this.element=se[0],this.armed=!1,this.reveal=0,this.origin=new l,this.direction=new l(0,0,1),this.distance=0,this.yaw=0,this.valid=!0,this._pointer=new m,this._hasPointer=!1,this._hit=new l,this._flat=new l}get object3D(){return this.group}get config(){return w[this.element]??w[se[0]]}get shape(){return ce(this.element)}get zoneRadius(){return Math.max(.05,this.config.zoneRadius??1)}get gateWidth(){return Math.max(.2,this.config.gateWidth??3)}get gateHeight(){return Math.max(.2,this.config.gateHeight??2.5)}get ringRadius(){return Math.max(.2,this.config.ringRadius??2)}get ringHover(){return Math.max(0,this.config.ringHover??.25)}setElement(e){w[e]&&(this.element=e)}get isArmed(){return this.armed}get facing(){return this.yaw}setOrigin(e){this.origin.set(e.x,0,e.z)}arm(){this.armed||(this.armed=!0,this.emit(`arm`))}cancel(){this.armed&&(this.armed=!1,this.emit(`cancel`))}toggle(){this.armed?this.cancel():this.arm()}point(e){this._pointer.copy(e),this._hasPointer=!0}confirm(){return this.armed?this.valid?(this.armed=!1,this.emit(`cast`,this.origin,this.direction,this.distance),!0):(this.emit(`reject`),!1):!1}_resolve(){let e=this.config;if(this._hasPointer&&(this.raycaster.setFromCamera(this._pointer,this.camera),this.raycaster.ray.intersectPlane(mi,this._hit)&&(this._flat.copy(this._hit).sub(this.origin),this._flat.y=0,this._flat.lengthSq()>1e-6))){let t=this._flat.length();this.direction.copy(this._flat).multiplyScalar(1/t),this.yaw=Math.atan2(this.direction.x,this.direction.z),this.valid=t>=e.minRange,this.distance=n.clamp(t,Math.max(.2,e.minRange),Math.max(.4,e.range));return}this.valid=!1,this.distance=n.clamp(this.distance,Math.max(.2,e.minRange),Math.max(.4,e.range))}update(e){this._resolve();let t=this.shape,r=Math.max(.01,hi[t]?.reveal??w.aim.reveal),i=+!!this.armed,a=e/r;this.reveal=n.clamp(this.reveal+n.clamp(i-this.reveal,-a,a),0,1);let o=this.reveal>.001;this.indicator.setVisible(o&&t===me.LINE),this.zone.setVisible(o&&t===me.ZONE),this.gate.setVisible(o&&t===me.GATE),this.ring.setVisible(o&&t===me.RING),this.scribe.setVisible(o&&t===me.SCRIBE),o&&(t===me.ZONE?this.zone.update(this.origin,this.yaw,this.distance,this.zoneRadius,this.config.range,this.reveal,this.valid):t===me.GATE?this.gate.update(this.origin,this.yaw,this.distance,this.gateWidth,this.gateHeight,this.config.range,this.reveal,this.valid):t===me.RING?this.ring.update(this.origin,this.yaw,this.distance,this.ringRadius,this.ringHover,this.config.range,this.reveal,this.valid):t===me.SCRIBE?this.scribe.update(this.origin,this.yaw,this.distance,this.ringRadius,this.ringHover,this.config.range,this.reveal,this.valid):this.indicator.update(this.origin,this.yaw,this.distance,this.reveal,this.valid))}dispose(){this.indicator.dispose(),this.zone.dispose(),this.gate.dispose(),this.ring.dispose(),this.scribe.dispose(),this.clear()}},_i=e=>`<svg class="glyph-svg" viewBox="0 0 100 100" aria-hidden="true" fill="none"
     stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,vi=_i(`
  <ellipse cx="50" cy="76" rx="38" ry="12"/>
  <path d="M6 74 Q2 58 4 40 Q16 56 20 72"/>
  <path d="M20 70 Q14 48 18 26 Q32 50 36 66"/>
  <path d="M38 66 Q38 38 48 9 Q58 38 56 65"/>
  <path d="M60 66 Q64 46 80 27 Q84 47 76 69"/>
  <path d="M78 72 Q82 56 96 41 Q98 57 92 73"/>
  <path d="M27 17L30 8M72 19L69 10"/>
`),yi=_i(`
  <ellipse cx="50" cy="76" rx="38" ry="12"/>
  <path d="M11 73 Q4 44 22 30 Q38 18 44 34"/>
  <path d="M31 76 Q24 50 38 40"/>
  <path d="M69 76 Q78 50 63 39"/>
  <path d="M89 73 Q96 44 78 30 Q62 18 56 34"/>
  <path d="M17 62h.01M20 52h.01M25 43h.01M83 62h.01M80 52h.01M75 43h.01"
        stroke-width="7"/>
  <path d="M43 62 L50 55 L57 62 L50 69 Z"/>
`);_i(`
  <circle cx="50" cy="19" r="9"/>
  <path d="M50 30V62"/>
  <path d="M50 38L33 50M50 38L67 50"/>
  <path d="M50 62L38 88M50 62L62 88"/>
  <path d="M22 34C13 44 12 60 19 71"/>
  <path d="M78 34C87 44 88 60 81 71"/>
  <path d="M12 18L20 27H14L20 36"/>
  <path d="M88 18L80 27H86L80 36"/>
`);var bi={pyre:vi,kraken:yi,electrical:_i(`
  <ellipse cx="50" cy="78" rx="38" ry="11"/>
  <circle cx="50" cy="44" r="26"/>
  <path d="M50 18V70" stroke-width="2.4"/>
  <path d="M27 32L20 18M73 32L80 18M50 14L46 6M50 14L54 6"/>
  <path d="M14 78L8 78M86 78L92 78"/>
`),earth:_i(`
  <path d="M5 78 L46 70 L54 70 L95 78 L95 84 L54 76 L46 76 L5 84 Z"/>
  <path d="M14 73 L20 70 M30 71 L36 68 M64 68 L70 71 M82 70 L88 73" stroke-width="3"/>
  <path d="M42 60 L58 60 L60 64 L40 64 Z"/>
  <path d="M44 38 L56 38 L58 60 L42 60 Z"/>
  <path d="M46 22 L54 22 L56 38 L44 38 Z"/>
  <path d="M50 6 L55 22 L45 22 Z"/>
  <path d="M30 64 L38 60 M62 60 L70 64" stroke-width="3.4"/>
`),portal:_i(`
  <path d="M8 92H92"/>
  <path d="M20 92V46C20 30 33 18 50 18C67 18 80 30 80 46V92"/>
  <path d="M32 92V47C32 37 40 29 50 29C60 29 68 37 68 47V92"/>
  <path d="M20 62H32M20 78H32M68 62H80M68 78H80"/>
  <path d="M27 33L36 40M50 18V29M73 33L64 40"/>
  <path d="M52 43C59 44 63 50 62 57C61 66 53 71 45 69C36 67 32 58 34 50"
        stroke-width="3.2"/>
`),aether:_i(`
  <path d="M8 92H92"/>
  <circle cx="50" cy="45" r="34"/>
  <circle cx="50" cy="45" r="25"/>
  <path d="M50 20V11M50 70V79M25 45H16M75 45H84M32 27L26 21M68 27L74 21M32 63L26 69M68 63L74 69"/>
  <path d="M38 76L33 92M62 76L67 92"/>
  <path d="M60 35C69 42 67 55 57 58C46 61 37 52 41 42" stroke-width="3.2"/>
  <path d="M43 33h.01M60 55h.01" stroke-width="5"/>
`),firePortal:_i(`
  <path d="M23 72A32 32 0 0 1 30 25"/>
  <path d="M39 19A32 32 0 0 1 71 23"/>
  <path d="M78 30A32 32 0 0 1 79 66"/>
  <path d="M72 75A32 32 0 0 1 34 79"/>
  <path d="M26 24L14 12M69 21L79 8M83 41L96 34M79 70L92 79M33 83L26 95"
        stroke-width="3"/>
  <path d="M14 55L3 52" stroke-width="3"/>
  <circle cx="50" cy="82" r="5" fill="currentColor" stroke="none"/>
  <path d="M55 86L70 93M52 88L58 98" stroke-width="3"/>
`)};_i(`
  <circle cx="50" cy="19" r="9"/>
  <path d="M50 30V62"/>
  <path d="M50 38L34 48M50 38L66 48"/>
  <path d="M50 62L39 88M50 62L61 88"/>
  <path d="M17 40C17 30 32 24 50 24C68 24 83 30 83 40"/>
  <path d="M83 40C83 50 68 56 50 56C32 56 17 62 17 72"/>
  <path d="M17 72C17 82 32 88 50 88" opacity="0.9"/>
  <path d="M14 84C22 92 78 92 86 84"/>
`),_i(`
  <circle cx="50" cy="19" r="9"/>
  <path d="M50 30V62"/>
  <path d="M50 38L34 48M50 38L66 48"/>
  <path d="M50 62L39 88M50 62L61 88"/>
  <ellipse cx="50" cy="52" rx="36" ry="14" transform="rotate(22 50 52)"/>
  <ellipse cx="50" cy="52" rx="36" ry="14" transform="rotate(-22 50 52)"/>
  <circle cx="82" cy="66" r="4.5" fill="currentColor" stroke="none"/>
  <circle cx="18" cy="66" r="4.5" fill="currentColor" stroke="none"/>
  <path d="M34 34C31 27 34 22 38 19C37 25 42 26 41 33"/>
  <path d="M66 34C69 27 66 22 62 19C63 25 58 26 59 33"/>
`);var xi=`frost-sandbox.presets.v1`,Si=`frost-sandbox.lastPreset`,Ci=class{constructor(){this.presets=this._read()}_read(){try{let e=localStorage.getItem(xi);return e?JSON.parse(e):{}}catch(e){return console.warn(`[PresetManager] could not read presets`,e),{}}}_write(){try{localStorage.setItem(xi,JSON.stringify(this.presets))}catch(e){console.warn(`[PresetManager] could not persist presets`,e)}}get names(){return Object.keys(this.presets).sort()}has(e){return Object.prototype.hasOwnProperty.call(this.presets,e)}save(e){return e?(this.presets[e]=ge(),this._write(),localStorage.setItem(Si,e),!0):!1}load(e){let t=this.presets[e];return t?(le(t),localStorage.setItem(Si,e),!0):!1}duplicate(e){if(!this.has(e))return null;let t=`${e} copy`,n=2;for(;this.has(t);)t=`${e} copy ${n++}`;return this.presets[t]=structuredClone(this.presets[e]),this._write(),t}remove(e){return this.has(e)?(delete this.presets[e],this._write(),!0):!1}reset(){le(structuredClone(oe))}exportJSON(e=null){let t=e&&this.has(e)?this.presets[e]:ge(),n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${(e??`frost-settings`).replace(/\s+/g,`-`).toLowerCase()}.json`,i.click(),URL.revokeObjectURL(r)}exportAll(){let e=new Blob([JSON.stringify(this.presets,null,2)],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`frost-presets.json`,n.click(),URL.revokeObjectURL(t)}importFromFile(){return new Promise(e=>{let t=document.createElement(`input`);t.type=`file`,t.accept=`application/json,.json`,t.onchange=async()=>{let n=t.files?.[0];if(!n)return e({imported:[],applied:!1});try{let t=JSON.parse(await n.text());if(t&&t.global&&t.pyre)le(t),e({imported:[],applied:!0});else{let n=[];for(let[e,r]of Object.entries(t))r&&typeof r==`object`&&(this.presets[e]=r,n.push(e));this._write(),e({imported:n,applied:!1})}}catch(t){console.error(`[PresetManager] import failed`,t),e({imported:[],applied:!1})}},t.click()})}get current(){return w}},wi=class e{constructor(e={}){this.hooks=e,this.presets=new Ci,this.gui=new ie({title:`VFX Editor`,width:330}),this.gui.domElement.style.setProperty(`--title-height`,`30px`),this._presetState={name:`My preset`,selected:this.presets.names[0]??``},this._buildPresets(),this._buildGlobal(),this._buildAim(),this._buildZone(),this._buildGate(),this._buildRingTemplate(),this._buildScribeTemplate(),this._buildPyre(),this._buildKraken(),this._buildElectrical(),this._buildEarth(),this._buildPortal(),this._buildAether(),this._buildFirePortal(),this._buildBoost(),this._buildMagic(),this._buildFire(),this._buildEnvironment(),this._buildPost(),this._buildCamera(),this._buildCharacter(),this.gui.foldersRecursive().forEach(e=>e.close())}static range(e,t,n,r,i,a,o){return e.add(t,n,r,i,a).name(o??n)}static castAnimation(e,t){return e.add(t,`castAnim`,ue).name(`cast animation`)}static gradient(e,t,n,r){let i=e.addFolder(r);return i.addColor(t,`${n}A`).name(`birth`),i.addColor(t,`${n}B`).name(`early`),i.addColor(t,`${n}C`).name(`late`),i.addColor(t,`${n}D`).name(`death`),i}refresh(){this.gui.controllersRecursive().forEach(e=>e.updateDisplay())}toggle(){this._hidden=!this._hidden,this.gui.show(!this._hidden)}_buildPresets(){let e=this.gui.addFolder(`Presets`),t=this._presetState,n=e.add(t,`selected`,this.presets.names.length?this.presets.names:[``]).name(`preset`),r=()=>{let e=this.presets.names;n=n.options(e.length?e:[``]).name(`preset`),n.setValue(e.includes(t.selected)?t.selected:e[0]??``)};e.add(t,`name`).name(`name`),e.add({save:()=>{this.presets.save(t.name),t.selected=t.name,r(),this.hooks.onToast?.(`Saved preset "${t.name}"`)}},`save`).name(`Save preset`),e.add({load:()=>{this.presets.load(t.selected)&&(this.refresh(),this.hooks.onToast?.(`Loaded "${t.selected}"`))}},`load`).name(`Load preset`),e.add({duplicate:()=>{let e=this.presets.duplicate(t.selected);e&&(t.selected=e,r(),this.hooks.onToast?.(`Duplicated to "${e}"`))}},`duplicate`).name(`Duplicate`),e.add({remove:()=>{this.presets.remove(t.selected)&&(r(),this.hooks.onToast?.(`Preset deleted`))}},`remove`).name(`Delete`),e.add({exportOne:()=>this.presets.exportJSON()},`exportOne`).name(`Export current (JSON)`),e.add({exportAll:()=>this.presets.exportAll()},`exportAll`).name(`Export all presets`),e.add({import:async()=>{let e=await this.presets.importFromFile();r(),this.refresh(),this.hooks.onToast?.(e.applied?`Settings imported`:e.imported.length?`Imported ${e.imported.length} preset(s)`:`Nothing imported`)}},`import`).name(`Import JSON…`),e.add({reset:()=>{this.presets.reset(),this.refresh(),this.hooks.onToast?.(`Reset to defaults`)}},`reset`).name(`Reset to defaults`),this.presetFolder=e}_buildGlobal(){let t=this.gui.addFolder(`Global`),n=w.global,r=e.range;r(t,n,`timeScale`,.02,2,.01,`time scale`),r(t,n,`speed`,.1,4,.01,`cast speed`),r(t,n,`lifetime`,.1,4,.01,`lifetime`),r(t,n,`glow`,0,5,.01,`glow intensity`),r(t,n,`shaderIntensity`,0,2,.01,`shader intensity`),r(t,n,`opacity`,0,2,.01,`opacity`),r(t,n,`noiseFrequency`,.1,4,.01,`noise frequency`),r(t,n,`noiseSpeed`,0,4,.01,`noise speed`),r(t,n,`turbulence`,0,4,.01,`turbulence`),r(t,n,`randomness`,0,2,.01,`randomness`),r(t,n,`fresnel`,0,3,.01,`fresnel strength`),r(t,n,`distortion`,0,3,.01,`heat distortion`);let i=t.addFolder(`Particles`);r(i,n,`particleCount`,0,3,.01,`count`),r(i,n,`particleLifetime`,.1,3,.01,`lifetime`),r(i,n,`particleSpeed`,.1,3,.01,`speed`),r(i,n,`particleSize`,.1,3,.01,`size`),r(i,n,`emissionRate`,0,3,.01,`emission rate`);let a=t.addFolder(`Lighting & impact`);r(a,n,`lightIntensity`,0,4,.01,`light intensity`),r(a,n,`lightRadius`,.1,4,.01,`light radius`),r(a,n,`explosionIntensity`,0,3,.01,`impact intensity`),r(a,n,`cameraShake`,0,3,.01,`camera shake`),r(a,n,`animationSpeed`,0,3,.01,`animation speed`),this.globalFolder=t}_buildAim(){let t=this.gui.addFolder(`➤  Aim indicator`),n=w.aim,r=e.range,i=t.addFolder(`Silhouette (metres)`);r(i,n,`shaftWidth`,.05,2,.01,`shaft half-width`),r(i,n,`headLength`,.2,8,.05,`head length`),r(i,n,`headWidth`,.1,5,.01,`head half-width`),r(i,n,`round`,0,.6,.01,`corner rounding`),r(i,n,`startOffset`,0,5,.05,`gap at the caster`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`Rendering`);r(a,n,`edge`,.01,.5,.005,`outline thickness`),r(a,n,`edgeGlow`,0,8,.05,`outline glow`),r(a,n,`softness`,.005,.5,.005,`edge softness`),r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,4,.05,`fill falloff`),r(a,n,`opacity`,0,2,.01,`opacity`),a.addColor(n,`colorCore`).name(`core colour`),a.addColor(n,`colorEdge`).name(`edge colour`),a.addColor(n,`colorInvalid`).name(`too-close colour`);let o=t.addFolder(`Energy & frost`);r(o,n,`stripes`,0,4,.01,`chevrons / metre`),r(o,n,`stripeSharp`,0,1,.01,`chevron sharpness`),r(o,n,`stripeDepth`,0,1,.01,`chevron depth`),r(o,n,`scrollSpeed`,-10,10,.05,`scroll speed`),r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`),r(o,n,`noise`,0,1.5,.01,`frost noise`),r(o,n,`noiseScale`,.1,8,.05,`noise scale`),r(o,n,`noiseSpeed`,0,3,.01,`noise speed`),r(o,n,`crystals`,0,2,.01,`frost plates`),r(o,n,`crystalScale`,.2,10,.05,`plate scale`);let s=t.addFolder(`Rings & rosette`);r(s,n,`baseRing`,0,3,.01,`base ring radius`),r(s,n,`baseRingWidth`,.005,.4,.005,`base ring width`),r(s,n,`tipGlyph`,0,2,.01,`tip rosette`),r(s,n,`tipGlyphSize`,.1,4,.05,`rosette radius`),r(s,n,`tipSpin`,-3,3,.01,`rosette spin`),r(s,n,`rangeArc`,0,2,.01,`range arc`),r(s,n,`reveal`,.01,1,.005,`sweep-out time`)}_buildZone(){let t=this.gui.addFolder(`◎  Far-cast circle`),n=w.zone,r=e.range,i=t.addFolder(`The boundary (metres)`);r(i,n,`boundary`,.02,2,.01,`band thickness`),r(i,n,`boundaryBias`,0,1,.01,`band bias out/in`),r(i,n,`boundaryGlow`,0,8,.05,`band glow`),r(i,n,`liner`,.005,.4,.005,`inner liner`),r(i,n,`softness`,.005,.4,.005,`edge softness`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`The interior`);r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,5,.05,`fill falloff`),r(a,n,`rings`,0,12,.1,`contour rings`),r(a,n,`ringWidth`,.005,.5,.005,`ring width`),r(a,n,`ringSpeed`,-4,4,.01,`ring speed`),r(a,n,`crawl`,0,3,.01,`filaments`),r(a,n,`crawlScale`,.1,8,.05,`filaments / metre`),r(a,n,`crawlSpeed`,-4,4,.01,`filament crawl`),r(a,n,`noise`,0,1.5,.01,`break-up`),r(a,n,`noiseScale`,.1,8,.05,`break-up scale`);let o=t.addFolder(`Ticks, sweep & reticle`);r(o,n,`ticks`,0,96,1,`boundary ticks`),r(o,n,`tickLength`,.05,3,.01,`tick length`),r(o,n,`tickWidth`,.02,.9,.01,`tick duty`),r(o,n,`tickSpin`,-2,2,.005,`tick spin`),r(o,n,`sweep`,0,3,.01,`radar sweep`),r(o,n,`sweepSpeed`,-3,3,.01,`sweep speed`),r(o,n,`core`,0,3,.01,`centre mark`),r(o,n,`coreSize`,.05,3,.01,`centre size`),r(o,n,`crosshair`,0,3,.01,`reticle arms`),r(o,n,`crosshairLength`,.1,6,.05,`arm length`),r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`);let s=t.addFolder(`The reach ring`);r(s,n,`reach`,0,3,.01,`reach brightness`),r(s,n,`reachWidth`,.005,.5,.005,`reach width`),r(s,n,`reachDashes`,0,200,1,`dashes`),r(s,n,`reachDashGap`,0,.95,.01,`dash gap`),r(s,n,`reachSpin`,-1,1,.005,`dash creep`),r(s,n,`reachLead`,0,3,.01,`lead marker`);let c=t.addFolder(`Rendering`);r(c,n,`opacity`,0,2,.01,`opacity`),r(c,n,`reveal`,.01,1,.005,`snap-out time`),r(c,n,`snap`,1,2,.01,`snap overshoot`),c.addColor(n,`colorCore`).name(`core colour`),c.addColor(n,`colorEdge`).name(`fill colour`),c.addColor(n,`colorInvalid`).name(`too-close colour`)}_buildGate(){let t=this.gui.addFolder(`⌂  Gate template`),n=w.gate,r=e.range,i=t.addFolder(`The threshold (metres)`);r(i,n,`thresholdDepth`,.1,3,.01,`slot half-depth`),r(i,n,`jambPad`,.1,2.5,.01,`jamb pad radius`),r(i,n,`edge`,.01,.5,.005,`outline thickness`),r(i,n,`edgeGlow`,0,8,.05,`outline glow`),r(i,n,`softness`,.005,.4,.005,`edge softness`),r(i,n,`fill`,0,1.5,.01,`interior fill`),r(i,n,`ticks`,0,40,1,`rungs`),r(i,n,`tickWidth`,.005,.4,.005,`rung duty`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`The standing arch ghost`);r(a,n,`ghost`,0,3,.01,`master strength`),r(a,n,`ghostLine`,.01,.5,.005,`contour thickness`),r(a,n,`ghostGlow`,0,8,.05,`contour glow`),r(a,n,`ghostFill`,0,1.5,.01,`opening wash`),r(a,n,`ghostFillFalloff`,.1,5,.05,`wash falloff`),r(a,n,`ghostDashes`,0,8,.05,`dashes / metre`),r(a,n,`ghostDashGap`,0,.95,.01,`dash gap`),r(a,n,`ghostScroll`,-6,6,.05,`dash climb (m/s)`),r(a,n,`ghostRise`,.05,1,.01,`drawn floor-up over`),r(a,n,`ghostNoise`,0,1.5,.01,`break-up`),r(a,n,`ghostNoiseScale`,.1,6,.05,`break-up scale`);let o=t.addFolder(`The reach ring`);r(o,n,`reach`,0,3,.01,`reach brightness`),r(o,n,`reachWidth`,.005,.5,.005,`reach width`),r(o,n,`reachDashes`,0,200,1,`dashes`),r(o,n,`reachDashGap`,0,.95,.01,`dash gap`),r(o,n,`reachSpin`,-1,1,.005,`dash creep`),r(o,n,`reachLead`,0,3,.01,`lead marker`);let s=t.addFolder(`Rendering`);r(s,n,`pulse`,0,1,.01,`pulse`),r(s,n,`pulseSpeed`,0,8,.05,`pulse speed`),r(s,n,`opacity`,0,2,.01,`opacity`),r(s,n,`reveal`,.01,1,.005,`draw-out time`),s.addColor(n,`colorCore`).name(`core colour`),s.addColor(n,`colorEdge`).name(`fill colour`),s.addColor(n,`colorInvalid`).name(`too-close colour`)}_buildRingTemplate(){let t=this.gui.addFolder(`◎  Ring template`),n=w.ring,r=e.range,i=t.addFolder(`The contour`);r(i,n,`lobes`,0,16,1,`lobes`),r(i,n,`lobeDepth`,0,.3,.005,`lobe depth`);let a=t.addFolder(`The sigil (metres)`);r(a,n,`band`,.01,.6,.005,`contour thickness`),r(a,n,`bandGlow`,0,8,.05,`contour glow`),r(a,n,`softness`,.005,.4,.005,`edge softness`),r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,5,.05,`fill falloff`),r(a,n,`spokes`,1,40,1,`spokes`),r(a,n,`spokeWidth`,.01,.5,.01,`spoke duty`),r(a,n,`spokeLength`,.05,1,.01,`spoke reach`),r(a,n,`ticks`,1,60,1,`segment ticks`),r(a,n,`tickWidth`,.01,.5,.01,`tick duty`),r(a,n,`tickLength`,.02,1,.01,`tick reach (m)`),r(a,n,`spin`,-1,1,.005,`idle spin`),r(a,n,`noise`,0,1.5,.01,`break-up`),r(a,n,`noiseScale`,.1,6,.05,`break-up scale`),r(a,n,`sweep`,.05,1,.01,`drawn from the foot over`),r(a,n,`height`,.005,.4,.005,`hover height`);let o=t.addFolder(`The tipping ghost`);r(o,n,`ghost`,0,3,.01,`master strength`),r(o,n,`ghostLine`,.01,.5,.005,`contour thickness`),r(o,n,`ghostGlow`,0,8,.05,`contour glow`),r(o,n,`ghostFill`,0,1.5,.01,`opening wash`),r(o,n,`ghostFillFalloff`,.1,5,.05,`wash falloff`),r(o,n,`ghostDashes`,0,8,.05,`dashes / metre`),r(o,n,`ghostDashGap`,0,.95,.01,`dash gap`),r(o,n,`ghostScroll`,-6,6,.05,`dash creep (m/s)`),r(o,n,`ghostNoise`,0,1.5,.01,`break-up`),r(o,n,`ghostNoiseScale`,.1,6,.05,`break-up scale`),r(o,n,`ghostRise`,.05,1,.01,`stood up over`);let s=t.addFolder(`The reach ring`);r(s,n,`reach`,0,3,.01,`reach brightness`),r(s,n,`reachWidth`,.005,.5,.005,`reach width`),r(s,n,`reachDashes`,0,200,1,`dashes`),r(s,n,`reachDashGap`,0,.95,.01,`dash gap`),r(s,n,`reachSpin`,-1,1,.005,`dash creep`),r(s,n,`reachLead`,0,3,.01,`lead marker`);let c=t.addFolder(`Rendering`);r(c,n,`pulse`,0,1,.01,`pulse`),r(c,n,`pulseSpeed`,0,8,.05,`pulse speed`),r(c,n,`opacity`,0,2,.01,`opacity`),r(c,n,`reveal`,.01,1,.005,`draw-out time`),c.addColor(n,`colorCore`).name(`core colour`),c.addColor(n,`colorEdge`).name(`fill colour`),c.addColor(n,`colorInvalid`).name(`too-close colour`)}_buildScribeTemplate(){let t=this.gui.addFolder(`◌  Scribe template`),n=w.scribe,r=e.range,i=t.addFolder(`The circle (metres)`);r(i,n,`line`,.01,.5,.005,`contour thickness`),r(i,n,`lineGlow`,0,8,.05,`contour glow`),r(i,n,`fill`,0,1,.01,`interior wash`),r(i,n,`fillFalloff`,.1,5,.05,`wash falloff`),r(i,n,`dashes`,0,8,.05,`embers / metre`),r(i,n,`dashGap`,0,.95,.01,`ember gap`),r(i,n,`scroll`,-6,6,.05,`ember creep (m/s)`),r(i,n,`sweep`,.05,1,.01,`drawn from the foot over`);let a=t.addFolder(`The reach ring`);r(a,n,`reach`,0,3,.01,`reach brightness`),r(a,n,`reachWidth`,.005,.5,.005,`reach width`),r(a,n,`reachDashes`,0,200,1,`dashes`),r(a,n,`reachDashGap`,0,.95,.01,`dash gap`),r(a,n,`reachSpin`,-1,1,.005,`dash creep`),r(a,n,`reachLead`,0,3,.01,`lead marker`);let o=t.addFolder(`Rendering`);r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`),r(o,n,`opacity`,0,2,.01,`opacity`),r(o,n,`reveal`,.01,1,.005,`draw-out time`),r(o,n,`height`,.005,.4,.005,`reach hover height`),o.addColor(n,`colorCore`).name(`contour core`),o.addColor(n,`colorEdge`).name(`wash colour`),o.addColor(n,`colorInvalid`).name(`too-close colour`)}_buildPyre(){let t=this.gui.addFolder(`☼  Pyre Crown`),n=w.pyre,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,.5,14,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,200,1,`front speed`),r(i,n,`snapTime`,.02,1.5,.01,`burn-out time`),r(i,n,`lifetime`,.2,14,.05,`blaze time`),r(i,n,`burnDelay`,0,4,.01,`delay before it goes out`),r(i,n,`burnSweep`,0,3,.01,`burn-out sweep`),r(i,n,`burnStagger`,0,3,.01,`burn-out stagger`),r(i,n,`ashTime`,.05,5,.01,`burn-down time`),r(i,n,`cooldown`,0,8,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`Where the fire leaves the hand`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(a,n,`castFlash`,0,2,.01,`flash on release`),a.addColor(n,`colorCastFlash`).name(`release flash colour`);let o=t.addFolder(`Filling the footprint`);r(o,n,`spikeCount`,1,320,1,`blades`),r(o,n,`density`,.1,2,.01,`density`),r(o,n,`ringShare`,0,1,.01,`share on the wall`),r(o,n,`coreShare`,0,.5,.01,`share on the pyre`),r(o,n,`lateShare`,0,.5,.01,`share held back`),r(o,n,`ringSeat`,.2,1.4,.01,`wall seat, × footprint`),r(o,n,`ringScatter`,0,.6,.005,`wall jitter, × footprint`),r(o,n,`skirtSeat`,0,1.4,.01,`skirt inner lip, × footprint`),r(o,n,`skirtBand`,.02,1.4,.01,`skirt width, × footprint`),r(o,n,`skirtBias`,.2,3,.01,`skirt crowding`),r(o,n,`coreSpread`,.01,.6,.005,`pyre cluster, × footprint`);let s=t.addFolder(`Silhouette`);r(s,n,`ringHeight`,.2,12,.05,`wall height`),r(s,n,`ringWave`,0,1,.01,`crest unevenness`),r(s,n,`skirtHeight`,.05,6,.05,`skirt height`),r(s,n,`coreHeight`,.2,12,.05,`pyre height`),r(s,n,`heightJitter`,0,1.5,.01,`height jitter`),r(s,n,`ringLean`,-1.5,1.5,.01,`wall lean (0 = a fence)`),r(s,n,`skirtLean`,-1.5,1.5,.01,`skirt lean`),r(s,n,`coreLean`,-1.5,1.5,.01,`pyre lean`),r(s,n,`leanJitter`,0,3,.01,`lean jitter`),r(s,n,`fan`,0,1.6,.01,`splay off the radius`),r(s,n,`twist`,0,1,.01,`random yaw`),r(s,n,`rubble`,0,1,.01,`rubble fraction`),r(s,n,`rubbleScale`,.05,1,.01,`rubble height`);let c=t.addFolder(`The blade`);r(c,n,`radius`,.05,1.2,.005,`base radius`),r(c,n,`radiusJitter`,0,1.5,.01,`radius jitter`),r(c,n,`belly`,.4,3,.01,`belly (1 = a cone)`),r(c,n,`bellyAt`,.05,.95,.01,`widest point up the blade`),r(c,n,`taper`,.01,.9,.01,`tip taper`),r(c,n,`facets`,3,12,1,`facets`),r(c,n,`roughness`,0,1,.01,`facet roughness`),r(c,n,`bend`,0,1.5,.01,`bend`);let l=t.addFolder(`The eruption`);r(l,n,`sweepTime`,0,3,.01,`sweep around the ring`),r(l,n,`skirtDelay`,0,2,.01,`skirt delay`),r(l,n,`skirtWave`,0,2,.01,`skirt wave`),r(l,n,`coreDelay`,0,2,.01,`pyre delay`),r(l,n,`stagger`,0,1,.005,`random stagger`),r(l,n,`bloomSpread`,0,1,.01,`late blades spread`),r(l,n,`riseTime`,.02,1.5,.01,`rise time`),r(l,n,`riseSnap`,0,1,.01,`rise snap (never overshoots)`),r(l,n,`creep`,0,.5,.005,`creep past full height`),r(l,n,`creepTime`,.05,6,.05,`creep time`),r(l,n,`sink`,0,1.5,.01,`sink as it dies`);let u=t.addFolder(`Burning fire`);r(u,n,`opacity`,0,1,.01,`opacity`),r(u,n,`flameGain`,0,4,.01,`heat`),r(u,n,`sharp`,0,1,.01,`tongue edges (0 = a wash)`),r(u,n,`flameScale`,.5,16,.05,`flame scale`),r(u,n,`flameStretch`,.02,2,.01,`stretch along the blade`),r(u,n,`flameSpeed`,-6,6,.01,`climb speed`),r(u,n,`curl`,0,2,.01,`licking (domain warp)`),r(u,n,`heatBias`,.2,6,.01,`crowding to the point`),r(u,n,`soot`,0,1,.01,`soot at the foot`),r(u,n,`sootHeight`,.01,1,.01,`soot height`),r(u,n,`rim`,0,3,.01,`hot silhouette`),r(u,n,`rimPower`,.5,8,.01,`silhouette tightness`),r(u,n,`tipStart`,0,1,.01,`tip start`),r(u,n,`tipGlow`,0,6,.01,`tip glow`),r(u,n,`flicker`,0,1,.01,`gutter depth`),r(u,n,`flickerSpeed`,0,30,.1,`gutter speed`),r(u,n,`rock`,0,2,.01,`charred stone showing through`),r(u,n,`envIntensity`,0,3,.01,`env reflection`),r(u,n,`specular`,0,8,.05,`sun glint`),r(u,n,`glow`,0,4,.01,`glow`),r(u,n,`birthGlow`,0,6,.01,`birth flash`),r(u,n,`birthFade`,.02,3,.01,`birth fade`),u.addColor(n,`colorChar`).name(`voids`),u.addColor(n,`colorEmber`).name(`deep red`),u.addColor(n,`colorFlame`).name(`orange`),u.addColor(n,`colorCore`).name(`white-hot`),u.addColor(n,`colorRock`).name(`stone`),u.addColor(n,`colorRim`).name(`silhouette`),u.addColor(n,`colorAsh`).name(`ash`);let d=t.addFolder(`Combustion front & burn-down`);r(d,n,`frontRough`,0,1.5,.01,`front raggedness`),r(d,n,`frontWidth`,.01,.8,.01,`front width`),r(d,n,`frontGlow`,0,8,.05,`front glow`),r(d,n,`charRough`,0,1.5,.01,`ash-line raggedness`),r(d,n,`charEdge`,.005,.4,.005,`ember rim width`),r(d,n,`charGlow`,0,8,.05,`ember rim glow`),r(d,n,`ashDrain`,0,1,.01,`how far the fire drains out`);let f=t.addFolder(`The crater`);r(f,n,`fieldBoundary`,.02,2,.01,`band thickness`),r(f,n,`fieldBoundaryGlow`,0,8,.05,`band glow`),r(f,n,`fieldFill`,0,2,.01,`interior fill`),r(f,n,`fieldFalloff`,.1,5,.05,`fill falloff`),r(f,n,`fieldPlates`,0,3,.01,`crust break-up`),r(f,n,`fieldCrackScale`,.2,10,.05,`plates / metre`),r(f,n,`fieldCrackWidth`,.02,1,.01,`seam width`),r(f,n,`fieldCracks`,0,4,.01,`molten seams`),r(f,n,`fieldVeins`,0,3,.01,`runnels`),r(f,n,`fieldVeinScale`,.1,8,.05,`runnels / metre`),r(f,n,`fieldWarp`,0,2,.01,`domain warp`),r(f,n,`fieldCrawl`,-4,4,.01,`runnel crawl`),r(f,n,`fieldEmbers`,0,4,.01,`embers in the crust`),r(f,n,`fieldEmberScale`,.5,20,.1,`embers / metre`),r(f,n,`fieldRings`,0,12,.1,`heat rings`),r(f,n,`fieldRingSpeed`,-6,6,.01,`ring speed`),r(f,n,`fieldSweep`,0,3,.01,`sweep`),r(f,n,`fieldSweepSpeed`,-2,2,.01,`sweep speed`),r(f,n,`fieldCore`,0,4,.01,`pool of melt`),r(f,n,`fieldCoreSize`,.02,1,.005,`pool size, × footprint`),r(f,n,`fieldPulse`,0,1,.01,`pulse`),r(f,n,`fieldPulseSpeed`,0,10,.05,`pulse speed`),r(f,n,`fieldOpacity`,0,2,.01,`opacity`),r(f,n,`fieldHeight`,.005,.4,.005,`hover height`),f.addColor(n,`colorField`).name(`crust & runnels`),f.addColor(n,`colorFieldEdge`).name(`band & seams`);let p=t.addFolder(`The wall of flame`);r(p,n,`veil`,0,2,.01,`opacity (0 hides it)`),r(p,n,`veilHeight`,.1,8,.05,`height`),r(p,n,`veilRadius`,.5,1.6,.005,`seat, × footprint`),r(p,n,`veilFlare`,-.5,1.5,.01,`outward lean`),r(p,n,`veilBillow`,0,1.5,.01,`silhouette lobes`),r(p,n,`veilScale`,.1,6,.05,`noise / metre`),r(p,n,`veilStretch`,.05,3,.01,`vertical stretch`),r(p,n,`veilFlow`,-6,6,.01,`climb speed`),r(p,n,`veilErode`,0,1,.01,`erosion with height`),r(p,n,`veilFalloff`,.2,6,.05,`thinning with height`),r(p,n,`veilSpin`,-1,1,.005,`rotation`),r(p,n,`veilSoftFade`,.02,3,.01,`soft intersection`),p.addColor(n,`colorVeil`).name(`body`),p.addColor(n,`colorVeilCrest`).name(`crest (at the floor)`),p.addColor(n,`colorVeilSmoke`).name(`smoke (at the top)`);let m=t.addFolder(`Heat haze`);r(m,n,`haze`,0,4,.01,`strength (0 hides it)`),r(m,n,`hazeHeight`,.2,12,.05,`height`),r(m,n,`hazeRadius`,.5,2.5,.01,`seat, × footprint`),r(m,n,`hazeFrequency`,.2,10,.05,`cells / metre`),r(m,n,`hazeSpeed`,-6,6,.01,`rise speed`),r(m,n,`hazeFalloff`,.2,6,.05,`thinning with height`);let h=t.addFolder(`Scorch & fractures`);r(h,n,`trailScorchRate`,.05,10,.05,`trail scorch / metre`),r(h,n,`trailScorchRadius`,.05,6,.05,`trail scorch radius`),r(h,n,`scorchSpread`,.2,4,.05,`impact scorch, × footprint`),r(h,n,`scorchLife`,.5,20,.1,`scorch lifetime`),r(h,n,`scorchIntensity`,0,2,.01,`scorch intensity`),r(h,n,`scorchCollar`,0,8,.05,`collar, × blade radius`),r(h,n,`scorchRate`,0,20,.1,`rim scorch / sec`),r(h,n,`scorchRadius`,.05,6,.05,`rim scorch radius`),r(h,n,`fractureSpread`,.2,4,.05,`fractures, × footprint`),r(h,n,`fractureWidth`,0,1,.01,`fracture width`),r(h,n,`fractureIntensity`,0,3,.01,`fracture intensity`),r(h,n,`shockRadius`,.5,25,.1,`shockwave radius`),r(h,n,`ringRate`,0,12,.1,`heat rings / sec`),h.addColor(n,`colorScorch`).name(`burnt ground`),h.addColor(n,`colorScorchEmber`).name(`cooling embers`),h.addColor(n,`colorFracture`).name(`molten fracture`),h.addColor(n,`colorShockA`).name(`shockwave ring`),h.addColor(n,`colorShockB`).name(`shockwave crest`);let g=t.addFolder(`Smoke, embers & the updraft`);r(g,n,`smokeRate`,0,900,1,`smoke rate`),r(g,n,`smokeSize`,.05,4,.01,`smoke size`),r(g,n,`smokeSpeed`,0,10,.05,`smoke speed`),r(g,n,`smokeLifetime`,.2,8,.05,`smoke lifetime`),r(g,n,`smokeOpacity`,0,1,.005,`smoke opacity`),r(g,n,`smokeRise`,-3,4,.01,`smoke buoyancy`),r(g,n,`smokeTurbulence`,0,3,.01,`smoke swirl`),r(g,n,`emberRate`,0,900,1,`ember rate`),r(g,n,`emberSize`,.005,.4,.005,`ember size`),r(g,n,`emberSpeed`,0,20,.1,`ember speed`),r(g,n,`emberLifetime`,.1,8,.05,`ember lifetime`),r(g,n,`emberRise`,-3,8,.01,`ember buoyancy`),r(g,n,`emberTurbulence`,0,3,.01,`ember swirl`),r(g,n,`emberStretch`,0,2,.01,`ember streaking`),r(g,n,`emberGlow`,0,4,.01,`ember glow`),r(g,n,`breachEmbers`,0,40,1,`embers on breach`),r(g,n,`gutterEmbers`,0,40,1,`embers on burn-down`),r(g,n,`updraftRate`,0,600,1,`updraft rate`),r(g,n,`updraftSize`,.005,.4,.005,`updraft size`),r(g,n,`updraftSpeed`,0,10,.05,`initial push`),r(g,n,`updraftLifetime`,.2,10,.05,`updraft lifetime`),r(g,n,`updraftLift`,-2,12,.05,`updraft buoyancy`),r(g,n,`updraftSwirl`,-6,6,.01,`column spin`),r(g,n,`updraftExpand`,0,3,.01,`spiral opening`),r(g,n,`updraftGlow`,0,4,.01,`updraft glow`),r(g,n,`updraftInset`,.05,1.4,.01,`rise inset, × footprint`),e.gradient(g,n,`colorSmoke`,`Smoke colour`),e.gradient(g,n,`colorEmber`,`Ember colour`),e.gradient(g,n,`colorUpdraft`,`Updraft colour`);let _=t.addFolder(`Cinders`);r(_,n,`cinderSize`,.005,.5,.005,`cinder size`),r(_,n,`cinderSpeed`,0,30,.1,`cinder speed`),r(_,n,`cinderLifetime`,.1,6,.05,`cinder lifetime`),r(_,n,`cinderGravity`,-50,0,.1,`cinder gravity`),r(_,n,`breachCinders`,0,30,1,`cinders on breach`),r(_,n,`gutterCinders`,0,30,1,`cinders on burn-down`),e.gradient(_,n,`colorCinder`,`Cinder colour`);let v=t.addFolder(`Bloom & blaze`);r(v,n,`burstCinders`,0,600,1,`bloom cinders`),r(v,n,`burstSmoke`,0,400,1,`bloom smoke`),r(v,n,`burstEmbers`,0,600,1,`bloom embers`),r(v,n,`impactShake`,0,3,.01,`shake`),r(v,n,`shakeDuration`,.1,4,.01,`shake duration`),r(v,n,`holdShake`,0,.5,.005,`blaze rumble`),r(v,n,`impactFlash`,0,2,.01,`screen flash`),r(v,n,`rumble`,0,.5,.005,`travel rumble`),v.addColor(n,`colorFlash`).name(`bloom flash colour`);let y=t.addFolder(`Dynamic light`);r(y,n,`lightIntensity`,0,120,.5,`light intensity`),r(y,n,`lightRadius`,.5,50,.1,`light radius`),r(y,n,`lightHeight`,0,1,.01,`height up the crown`),y.addColor(n,`lightColor`).name(`light colour`),this.pyreFolder=t}_buildKraken(){let t=this.gui.addFolder(`🐙  Kraken Crown`),n=w.kraken,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,.5,14,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,200,1,`surge speed`),r(i,n,`openTime`,.02,1.5,.01,`rift tear time`),r(i,n,`lifetime`,1,16,.05,`how long they hammer`),r(i,n,`withdrawDelay`,0,4,.01,`delay before withdrawal`),r(i,n,`withdrawTime`,.05,4,.01,`withdrawal time`),r(i,n,`withdrawStagger`,0,3,.01,`withdrawal stagger`),r(i,n,`withdrawSink`,0,4,.05,`how far it sinks going under`),r(i,n,`cooldown`,0,8,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`Where the cast leaves the hand`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(a,n,`castFlash`,0,2,.01,`flash on release`),a.addColor(n,`colorCastFlash`).name(`release flash colour`);let o=t.addFolder(`Filling the ring`);r(o,n,`armCount`,1,20,1,`heavy arms`),r(o,n,`whipCount`,0,20,1,`thin whips`),r(o,n,`density`,.1,2,.01,`density`),r(o,n,`ringSeat`,.2,1.4,.01,`arm seat, × footprint`),r(o,n,`ringScatter`,0,.6,.005,`arm seat jitter`),r(o,n,`whipSeat`,.2,1.6,.01,`whip seat, × footprint`),r(o,n,`whipScatter`,0,.6,.005,`whip seat jitter`);let s=t.addFolder(`The arm`);r(s,n,`reach`,.3,1.8,.01,`reach (1 = dead centre)`),r(s,n,`lengthJitter`,0,1,.01,`length jitter`),r(s,n,`thickness`,.05,1.2,.01,`base radius`),r(s,n,`thicknessJitter`,0,1,.01,`thickness jitter`),r(s,n,`whipLength`,.1,1.5,.01,`whip length, × an arm`),r(s,n,`whipThickness`,.05,1.5,.01,`whip thickness, × an arm`),r(s,n,`splay`,0,1.4,.01,`aim off the radius, ±`),r(s,n,`rings`,8,80,1,`rings (bend resolution)`),r(s,n,`sides`,5,24,1,`sides`),r(s,n,`taper`,.005,.5,.005,`tip taper`),r(s,n,`swell`,.5,2.5,.01,`muscle swell`),r(s,n,`swellAt`,.02,.95,.01,`where it is thickest`),r(s,n,`armRoughness`,0,1,.01,`muscle segmentation`),r(s,n,`flatten`,.35,1.4,.01,`cross-section flattening`);let c=t.addFolder(`The poses`);r(c,n,`coilLean`,-2,2,.01,`coil lean`),r(c,n,`coilCurl`,0,10,.05,`coil curl`),r(c,n,`idleLean`,-3,3,.01,`idle lean`),r(c,n,`idleCurl`,-3,6,.01,`idle curl`),r(c,n,`rearLean`,-3,3,.01,`rear lean`),r(c,n,`rearCurl`,-3,8,.01,`rear curl`),r(c,n,`strikeTurn`,1.2,5,.01,`strike turn (π lands centre)`),r(c,n,`turnJitter`,0,.6,.005,`turn jitter`),r(c,n,`strikeSquash`,0,1.5,.01,`thickening on the whip`),r(c,n,`settle`,0,1,.01,`ring-out after landing`),r(c,n,`settleSpeed`,2,60,.5,`ring-out speed`),r(c,n,`twist`,-3,3,.01,`roll from rift to point`);let l=t.addFolder(`The travelling wave`);r(l,n,`waveIdle`,0,2,.01,`amplitude at rest`),r(l,n,`waveRear`,0,2,.01,`... while cocked`),r(l,n,`waveStrike`,0,2,.01,`... during the whip`),r(l,n,`waveCoil`,0,2,.01,`... while coming out`),r(l,n,`waveFreq`,.1,5,.01,`waves along the arm`),r(l,n,`waveSpeed`,-3,3,.01,`travel speed`);let u=t.addFolder(`The beat`);r(u,n,`riseTime`,.05,3,.01,`rise out of the rift`),r(u,n,`sweepTime`,0,3,.01,`sweep around the ring`),r(u,n,`stagger`,0,1,.005,`random stagger`),r(u,n,`whipDelay`,0,2,.01,`whip delay`),r(u,n,`smashPeriod`,.25,6,.01,`seconds between strikes`),r(u,n,`whipPeriod`,.1,2,.01,`× that, for the whips`),r(u,n,`cycleScatter`,0,1,.01,`scatter around the ring`),r(u,n,`rearTime`,.05,2,.01,`wind-up`),r(u,n,`strikeTime`,.02,1,.005,`the whip itself`),r(u,n,`holdTime`,.02,2,.01,`pressed on the floor`),r(u,n,`peelTime`,.05,2,.01,`peel back off`),r(u,n,`finaleLead`,0,4,.01,`finale, seconds before the end`);let d=t.addFolder(`The flesh`);r(d,n,`opacity`,0,1,.01,`opacity`),r(d,n,`mottle`,0,1.5,.01,`mottling`),r(d,n,`mottleScale`,.2,12,.05,`blotches along the arm`),r(d,n,`mottleWarp`,0,2,.01,`domain warp`),r(d,n,`bellyBlend`,0,1.5,.01,`pale underside`),r(d,n,`depthShade`,0,1,.01,`darkening at the rift`),r(d,n,`specular`,0,6,.01,`wet highlight`),r(d,n,`gloss`,4,160,1,`highlight tightness`),r(d,n,`envIntensity`,0,3,.01,`env reflection`),r(d,n,`rim`,0,3,.01,`silhouette fresnel`),r(d,n,`rimPower`,.5,8,.01,`fresnel tightness`),r(d,n,`translucency`,0,3,.01,`light through the tip`),r(d,n,`glow`,0,4,.01,`glow`),d.addColor(n,`colorSkin`).name(`skin`),d.addColor(n,`colorSkinDeep`).name(`skin (dark)`),d.addColor(n,`colorBelly`).name(`underside`),d.addColor(n,`colorFlush`).name(`chromatophore flush`),d.addColor(n,`colorRim`).name(`silhouette`);let f=t.addFolder(`Chromatophores & biolume`);r(f,n,`chroma`,0,2,.01,`colour bands`),r(f,n,`chromaScale`,.2,10,.05,`bands along the arm`),r(f,n,`chromaSpeed`,-3,3,.01,`band travel speed`),r(f,n,`chromaSharp`,.5,12,.05,`band sharpness`),r(f,n,`chromaWarp`,0,3,.01,`band break-up`),r(f,n,`biolume`,0,3,.01,`bioluminescence`),r(f,n,`biolumeScale`,.2,10,.05,`veins along the arm`),r(f,n,`biolumeSpeed`,-4,4,.01,`vein crawl`),r(f,n,`biolumePulse`,0,1,.01,`breathing`),r(f,n,`strikeFlash`,0,6,.05,`flood on landing`),f.addColor(n,`colorBiolume`).name(`biolume`);let p=t.addFolder(`Suckers`);r(p,n,`suckers`,0,2,.01,`strength (0 hides them)`),r(p,n,`suckerDensity`,4,90,1,`cups along the arm`),r(p,n,`suckerSize`,.1,1,.01,`cup size`),r(p,n,`suckerSpan`,.1,2,.01,`span around the arm, ±`),r(p,n,`suckerRows`,.1,1.2,.01,`row spacing`),r(p,n,`suckerRelief`,0,1.5,.01,`cup depth`),r(p,n,`suckerGlow`,0,4,.01,`rim glow`),r(p,n,`suckerStart`,0,.5,.005,`where the rows begin`),p.addColor(n,`colorSucker`).name(`cup rims`);let m=t.addFolder(`Coming out of the rift`);r(m,n,`frontRough`,0,1.5,.01,`leading edge raggedness`),r(m,n,`frontWidth`,.01,.8,.01,`lit edge width`),r(m,n,`frontGlow`,0,8,.05,`edge glow`),r(m,n,`breachSpray`,0,80,1,`spray on breach`),r(m,n,`breachInk`,0,40,1,`ink on breach`),r(m,n,`breachDebris`,0,40,1,`stone on breach`);let h=t.addFolder(`The smash`);r(h,n,`smashShock`,0,3,.01,`shock ring, × footprint`),r(h,n,`smashDust`,0,3,.01,`dust ring, × footprint`),r(h,n,`smashDebris`,0,200,1,`stone thrown`),r(h,n,`smashSpray`,0,300,1,`water thrown`),r(h,n,`smashInk`,0,100,1,`ink thrown`),r(h,n,`smashShake`,0,3,.01,`shake per landing`),r(h,n,`smashShakeDecay`,.05,3,.01,`shake decay`),r(h,n,`whipPower`,0,1.5,.01,`a whip landing, × an arm`),r(h,n,`finalePower`,.5,4,.01,`the finale, × an arm`),r(h,n,`finaleFlash`,0,2,.01,`finale screen flash`),r(h,n,`finaleShock`,0,30,.1,`finale ring, metres`);let g=t.addFolder(`The rift`);r(g,n,`fieldBoundary`,.02,2,.01,`band thickness`),r(g,n,`fieldBoundaryGlow`,0,8,.05,`band glow`),r(g,n,`fieldFill`,0,2,.01,`interior fill`),r(g,n,`fieldFalloff`,.1,5,.05,`fill falloff`),r(g,n,`fieldPlates`,0,3,.01,`flagstone break-up`),r(g,n,`fieldCrackScale`,.2,10,.05,`plates / metre`),r(g,n,`fieldCrackWidth`,.02,1,.01,`seam width`),r(g,n,`fieldCracks`,0,4,.01,`lit seams`),r(g,n,`fieldSpiral`,0,3,.01,`the maelstrom`),r(g,n,`fieldSpiralArms`,1,8,1,`spiral arms`),r(g,n,`fieldSpiralTwist`,0,4,.01,`how tightly it winds`),r(g,n,`fieldSpin`,-2,2,.005,`rotation`),r(g,n,`fieldWarp`,0,2,.01,`domain warp`),r(g,n,`fieldCrawl`,-4,4,.01,`spark drift`),r(g,n,`fieldSparks`,0,4,.01,`sparks in the water`),r(g,n,`fieldSparkScale`,.5,20,.1,`sparks / metre`),r(g,n,`fieldRings`,0,12,.1,`swell rings`),r(g,n,`fieldRingSpeed`,-6,6,.01,`ring speed`),r(g,n,`fieldGlyphRing`,0,3,.01,`summoning ring`),r(g,n,`fieldGlyphSeat`,.1,1.2,.01,`its seat, × footprint`),r(g,n,`fieldGlyphTicks`,3,48,1,`marks around it`),r(g,n,`fieldThroat`,0,4,.01,`the throat`),r(g,n,`fieldThroatSize`,.02,1,.005,`throat size, × footprint`),r(g,n,`fieldPulse`,0,1,.01,`pulse`),r(g,n,`fieldPulseSpeed`,0,10,.05,`pulse speed`),r(g,n,`fieldOpacity`,0,2,.01,`opacity`),r(g,n,`fieldHeight`,.005,.4,.005,`hover height`),g.addColor(n,`colorField`).name(`water & spiral`),g.addColor(n,`colorFieldEdge`).name(`band & throat`);let _=t.addFolder(`The curtain of spray`);r(_,n,`veil`,0,2,.01,`opacity (0 hides it)`),r(_,n,`veilHeight`,.1,8,.05,`height`),r(_,n,`veilRadius`,.5,1.6,.005,`seat, × footprint`),r(_,n,`veilLean`,-.8,1.2,.01,`lean (negative closes it over)`),r(_,n,`veilBillow`,0,1.5,.01,`silhouette lobes`),r(_,n,`veilScale`,.1,6,.05,`noise / metre`),r(_,n,`veilStretch`,.05,3,.01,`vertical stretch`),r(_,n,`veilFlow`,-4,4,.01,`settling speed`),r(_,n,`veilSwirl`,-2,2,.01,`drag around the ring`),r(_,n,`veilErode`,0,1,.01,`erosion with height`),r(_,n,`veilFalloff`,.2,6,.05,`thinning with height`),r(_,n,`veilSpin`,-1,1,.005,`rotation`),r(_,n,`veilSoftFade`,.02,4,.01,`soft intersection`),r(_,n,`veilGlint`,0,4,.01,`droplet glints`),_.addColor(n,`colorVeil`).name(`body`),_.addColor(n,`colorVeilFoam`).name(`foam (where it tears)`),_.addColor(n,`colorVeilInk`).name(`ink (at the floor)`);let v=t.addFolder(`Wet stone & fractures`);r(v,n,`trailSlickRate`,.05,10,.05,`trail slick / metre`),r(v,n,`trailSlickRadius`,.05,6,.05,`trail slick radius`),r(v,n,`slickSpread`,.2,4,.05,`drowned sheet, × footprint`),r(v,n,`slickLife`,.5,20,.1,`slick lifetime`),r(v,n,`slickIntensity`,0,2,.01,`slick intensity`),r(v,n,`slickRate`,0,20,.1,`rim slick / sec`),r(v,n,`slickRadius`,.05,6,.05,`rim slick radius`),r(v,n,`rippleRate`,0,12,.1,`swell rings / sec`),r(v,n,`tearShock`,.5,25,.1,`tear shockwave radius`),v.addColor(n,`colorSlick`).name(`wet stone`),v.addColor(n,`colorFoam`).name(`foam`),v.addColor(n,`colorDrowned`).name(`drowned sheet`),v.addColor(n,`colorShockA`).name(`shockwave ring`),v.addColor(n,`colorShockB`).name(`shockwave crest`),v.addColor(n,`colorRippleA`).name(`swell ring`),v.addColor(n,`colorRippleB`).name(`swell crest`),v.addColor(n,`colorDust`).name(`dust`);let y=t.addFolder(`Ink, spray & marine snow`);r(y,n,`inkRate`,0,900,1,`ink rate`),r(y,n,`inkSize`,.05,4,.01,`ink size`),r(y,n,`inkSpeed`,0,10,.05,`ink speed`),r(y,n,`inkLifetime`,.2,8,.05,`ink lifetime`),r(y,n,`inkOpacity`,0,1,.005,`ink opacity`),r(y,n,`inkRise`,-3,4,.01,`ink buoyancy`),r(y,n,`inkTurbulence`,0,3,.01,`ink swirl`),r(y,n,`sprayRate`,0,900,1,`spray rate`),r(y,n,`spraySize`,.005,.4,.005,`spray size`),r(y,n,`sprayFxSpeed`,0,20,.1,`spray speed`),r(y,n,`sprayLifetime`,.1,8,.05,`spray lifetime`),r(y,n,`sprayGravity`,-40,0,.1,`spray gravity`),r(y,n,`sprayOpacity`,0,1,.01,`spray opacity`),r(y,n,`sprayTurbulence`,0,3,.01,`spray swirl`),r(y,n,`moteRate`,0,600,1,`marine snow rate`),r(y,n,`moteSize`,.005,.4,.005,`mote size`),r(y,n,`moteSpeed`,0,10,.05,`initial push`),r(y,n,`moteLifetime`,.2,12,.05,`mote lifetime`),r(y,n,`moteDrift`,-2,3,.01,`mote buoyancy`),r(y,n,`moteSwirl`,-6,6,.01,`turn about the throat`),r(y,n,`moteExpand`,0,3,.01,`spiral opening`),r(y,n,`moteTurbulence`,0,3,.01,`mote swirl`),r(y,n,`moteGlow`,0,4,.01,`mote glow`),r(y,n,`moteInset`,.05,1.4,.01,`rise inset, × footprint`),r(y,n,`moteSeat`,.1,8,.05,`release height`),e.gradient(y,n,`colorInk`,`Ink colour`),e.gradient(y,n,`colorSpray`,`Spray colour`),e.gradient(y,n,`colorMote`,`Marine snow colour`);let b=t.addFolder(`Broken floor`);r(b,n,`debrisSize`,.005,.5,.005,`chip size`),r(b,n,`debrisSpeed`,0,30,.1,`chip speed`),r(b,n,`debrisLifetime`,.1,6,.05,`chip lifetime`),r(b,n,`debrisGravity`,-50,0,.1,`chip gravity`),e.gradient(b,n,`colorDebris`,`Chip colour`);let x=t.addFolder(`The tear & the standing crown`);r(x,n,`tearSpray`,0,600,1,`tear spray`),r(x,n,`tearInk`,0,400,1,`tear ink`),r(x,n,`tearDebris`,0,400,1,`tear stone`),r(x,n,`tearShake`,0,3,.01,`tear shake`),r(x,n,`shakeDuration`,.1,4,.01,`shake duration`),r(x,n,`tearFlash`,0,2,.01,`tear screen flash`),r(x,n,`holdShake`,0,.5,.005,`standing rumble`),r(x,n,`rumble`,0,.5,.005,`travel rumble`),x.addColor(n,`colorFlash`).name(`tear flash colour`);let S=t.addFolder(`Dynamic light`);r(S,n,`lightIntensity`,0,120,.5,`light intensity`),r(S,n,`lightRadius`,.5,50,.1,`light radius`),r(S,n,`lightHeight`,0,6,.05,`height above the floor`),S.addColor(n,`lightColor`).name(`light colour`),this.krakenFolder=t}_buildElectrical(){let t=this.gui.addFolder(`🔮  Electrical Sphere`),n=w.electrical,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,2,60,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`zoneRadius`,1.5,12,.1,`platform radius`),r(i,n,`speed`,5,200,1,`travel speed`),r(i,n,`snapTime`,.05,2,.01,`bloom time`),r(i,n,`lifetime`,.5,12,.1,`hold time`),r(i,n,`collapseTime`,.05,3,.05,`collapse time`),r(i,n,`fadeTime`,.05,3,.05,`fade out time`),r(i,n,`cooldown`,0,8,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`Where it leaves the hand`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`);let o=t.addFolder(`The sphere`);r(o,n,`sphereRadius`,.3,5,.05,`radius`),r(o,n,`hoverHeight`,.4,5,.05,`hover height`),r(o,n,`hoverAmplitude`,0,.3,.005,`hover amplitude`),r(o,n,`hoverSpeed`,0,4,.05,`hover speed`),r(o,n,`distortion`,0,1,.01,`reflection ripple`),r(o,n,`opacity`,0,1,.01,`body opacity`),r(o,n,`glow`,0,8,.05,`emissive gain`);let s=t.addFolder(`Reflective shell`);r(s,n,`envIntensity`,0,4,.01,`room brightness`),r(s,n,`envRoughness`,0,1,.005,`reflection blur`),r(s,n,`reflectivity`,0,1,.01,`head-on mirror`),r(s,n,`fresnelPower`,.5,8,.05,`limb falloff`),r(s,n,`specular`,0,10,.05,`key glint`),r(s,n,`specSharp`,8,600,1,`glint tightness`),r(s,n,`shellDiffuse`,0,2,.01,`skin lighting`),r(s,n,`shellRipple`,.2,12,.05,`ripple scale`),s.addColor(n,`colorShell`).name(`lit skin`),s.addColor(n,`colorDeep`).name(`unlit skin`);let c=t.addFolder(`Charge under the skin`);r(c,n,`plasmaScale`,.5,12,.05,`charge scale`),r(c,n,`plasmaSpeed`,0,4,.01,`charge speed`),r(c,n,`plasmaIntensity`,0,4,.01,`charge brightness`),r(c,n,`plasmaCore`,.2,6,.05,`core concentration`),r(c,n,`plasmaWarp`,0,2,.01,`domain warp`);let l=t.addFolder(`Hex panelling (off by default)`);r(l,n,`hexScale`,.5,20,.1,`panels / radius`),r(l,n,`hexWidth`,.02,.6,.005,`panel edge width`),r(l,n,`hexIntensity`,0,3,.01,`panel brightness`),r(l,n,`hexPulse`,0,2,.01,`pulse-on-beat lift`);let u=t.addFolder(`Surface discharge`);r(u,n,`surfaceArcScale`,.5,16,.1,`filaments / radius`),r(u,n,`surfaceArcSpeed`,0,4,.01,`net evolution`),r(u,n,`surfaceArcCrawl`,-4,4,.05,`net crawl`),r(u,n,`surfaceArcWidth`,.01,.4,.005,`filament width`),r(u,n,`surfaceArcGlowWidth`,0,.6,.005,`glow width`),r(u,n,`surfaceArcIntensity`,0,5,.01,`discharge brightness`),r(u,n,`surfaceArcFlicker`,0,1,.01,`stutter depth`),r(u,n,`surfaceArcRestrike`,.5,30,.5,`restrikes / sec`),r(u,n,`surfaceArcWarp`,0,2,.01,`fork / buckle`),r(u,n,`surfaceArcCharge`,0,1,.01,`live-patch mask`),u.addColor(n,`colorSurfaceArcCore`).name(`filament core`),u.addColor(n,`colorSurfaceArcGlow`).name(`filament glow`);let d=t.addFolder(`Fresnel light`);r(d,n,`fresnelGlow`,0,6,.01,`halo brightness`),r(d,n,`fresnelGlowPower`,.5,10,.05,`halo falloff`),r(d,n,`rimPower`,.5,8,.05,`rim sharpness`),r(d,n,`rimIntensity`,0,6,.01,`rim brightness`),r(d,n,`rimWidth`,.1,1.5,.01,`rim band width`);let f=t.addFolder(`Ground platform`);r(f,n,`platformRadius`,1.5,16,.1,`platform radius`),r(f,n,`platformRings`,0,16,1,`concentric rings`),r(f,n,`platformRingWidth`,.01,.5,.005,`ring width`),r(f,n,`platformRingGlow`,0,4,.01,`ring glow`),r(f,n,`platformInnerGlow`,0,4,.01,`inner band glow`),r(f,n,`platformInnerPad`,0,4,.05,`inner band reach`),r(f,n,`platformHexScale`,.5,16,.1,`hex grain`),r(f,n,`platformHexIntensity`,0,2,.01,`hex intensity`),r(f,n,`platformOpacity`,0,2,.01,`platform opacity`),r(f,n,`platformGlow`,0,4,.01,`platform glow`);let p=t.addFolder(`Radial corona`);r(p,n,`arcCount`,0,80,1,`strands`),r(p,n,`arcLength`,.4,8,.05,`arc length`),r(p,n,`arcVariance`,0,1,.01,`length variance`),r(p,n,`arcJitter`,0,1,.01,`lateral wander`),r(p,n,`arcEscape`,.95,1.4,.005,`surface offset`),r(p,n,`arcCurl`,0,1.5,.01,`in-flight bend`),r(p,n,`arcUpBias`,-.5,1,.01,`vertical bias`),r(p,n,`arcBranchFraction`,0,.9,.01,`short arc share`);let m=t.addFolder(`Corona: per-arc shape`);r(m,n,`arcJitterAmp`,0,1,.01,`kink amplitude`),r(m,n,`arcJitterFreq`,.2,16,.1,`kinks / metre`),r(m,n,`arcOctaves`,1,5,1,`octaves`),r(m,n,`arcJitterFalloff`,.1,.95,.01,`octave falloff`),r(m,n,`arcCrawl`,-20,20,.1,`kink crawl`),r(m,n,`arcPinch`,.01,.5,.005,`end pinch`),r(m,n,`arcBow`,0,1,.01,`mid-span bow`);let h=t.addFolder(`Corona: the ribbon`);r(h,n,`arcWidth`,.005,.6,.005,`width at the surface`),r(h,n,`arcWidthTip`,0,2,.01,`width at tip`),r(h,n,`arcCoreWidth`,.5,5,.05,`spine multiplier`),r(h,n,`arcCoreSharp`,.5,12,.05,`core sharpness`),r(h,n,`arcGlowFalloff`,.2,8,.05,`halo falloff`),r(h,n,`arcHaloWidth`,1,30,.1,`halo width`),r(h,n,`arcHaloOpacity`,0,2,.01,`halo opacity`),r(h,n,`arcOpacity`,0,2,.01,`core opacity`),r(h,n,`arcGlow`,0,6,.01,`arc glow`),r(h,n,`arcSoftFade`,.02,3,.01,`soft intersection`),r(h,n,`arcFlicker`,0,1,.01,`arc stutter`),r(h,n,`arcFlickerSpeed`,1,120,1,`stutter rate`),r(h,n,`arcStrandFlash`,0,1,.01,`strand blink`),r(h,n,`arcRate`,.5,60,.5,`cycles / sec`),r(h,n,`arcLife`,.05,1,.01,`lit fraction of cycle`);let g=t.addFolder(`The pulse`);r(g,n,`pulseFrequency`,.1,8,.05,`pulses / sec`),r(g,n,`pulseStrength`,0,1,.01,`pulse strength`),r(g,n,`pulseParticleBoost`,1,4,.05,`particle boost`);let _=t.addFolder(`Sphere colours`);_.addColor(n,`colorCore`).name(`glint tint`),_.addColor(n,`colorInner`).name(`limb lift`),_.addColor(n,`colorMid`).name(`charge under skin`),_.addColor(n,`colorOuter`).name(`Fresnel halo`),_.addColor(n,`colorEdge`).name(`Fresnel rim`),_.addColor(n,`colorHex`).name(`hex panels`),_.addColor(n,`colorPulse`).name(`pulse flash`);let v=t.addFolder(`Corona colours`);v.addColor(n,`colorArcCore`).name(`hot core`),v.addColor(n,`colorArcInner`).name(`inner`),v.addColor(n,`colorArcOuter`).name(`outer`),v.addColor(n,`colorArcHalo`).name(`halo`);let y=t.addFolder(`Platform colours`);y.addColor(n,`colorPlatformRing`).name(`rings`),y.addColor(n,`colorPlatformInner`).name(`inner band`),y.addColor(n,`colorPlatformHex`).name(`hex grain`),y.addColor(n,`colorPlatformDeep`).name(`dark fill`);let b=t.addFolder(`Ground burns`);r(b,n,`platformScorchRate`,.05,8,.05,`burns / metre`),r(b,n,`platformScorchRadius`,.05,4,.05,`burn radius`),r(b,n,`platformScorchLife`,.5,20,.1,`burn lifetime`),r(b,n,`platformScorchIntensity`,0,2,.01,`burn intensity`),b.addColor(n,`colorScorch`).name(`scorch`),b.addColor(n,`colorEmber`).name(`ember`);let x=t.addFolder(`Sparks & motes`);r(x,n,`sparkRate`,0,1500,1,`front spark rate`),r(x,n,`sparkSize`,.005,.8,.005,`spark size`),r(x,n,`sparkSpeed`,0,40,.1,`spark speed`),r(x,n,`sparkLifetime`,.05,4,.01,`spark lifetime`),r(x,n,`sparkGravity`,-50,5,.1,`spark gravity`),r(x,n,`sparkStretch`,0,3,.01,`spark stretch`),r(x,n,`sparkGlow`,0,5,.01,`spark glow`),e.gradient(x,n,`colorSpark`,`Spark colour`),r(x,n,`moteRate`,0,800,1,`front mote rate`),r(x,n,`moteSize`,.005,.4,.005,`mote size`),r(x,n,`moteSpeed`,0,12,.05,`mote speed`),r(x,n,`moteLifetime`,.1,8,.05,`mote lifetime`),r(x,n,`moteRise`,-3,8,.05,`mote rise`),r(x,n,`moteTurbulence`,0,3,.01,`mote turbulence`),e.gradient(x,n,`colorMote`,`Mote colour`),r(x,n,`emberRate`,0,600,1,`ember rate`),r(x,n,`emberSize`,.005,.4,.005,`ember size`),r(x,n,`emberSpeed`,0,12,.05,`ember speed`),r(x,n,`emberLifetime`,.1,8,.05,`ember lifetime`),r(x,n,`emberRise`,-3,8,.05,`ember rise`),r(x,n,`emberTurbulence`,0,3,.01,`ember turbulence`),r(x,n,`emberGlow`,0,5,.01,`ember glow`),r(x,n,`emberStretch`,0,3,.01,`ember stretch`),e.gradient(x,n,`colorEmber`,`Ember colour`);let S=t.addFolder(`Sphere-shed particles`);r(S,n,`fieldSparkRate`,0,1500,1,`surface spark rate`),r(S,n,`fieldSparkSpeed`,0,20,.1,`surface spark speed`),r(S,n,`fieldSparkLifetime`,.05,4,.01,`surface spark life`),r(S,n,`fieldMoteRate`,0,1e3,1,`surface mote rate`),r(S,n,`fieldMoteSpeed`,0,12,.05,`surface mote speed`),r(S,n,`fieldMoteLifetime`,.1,8,.05,`surface mote life`),r(S,n,`fieldEmberRate`,0,800,1,`surface ember rate`),r(S,n,`fieldEmberSpeed`,0,12,.05,`surface ember speed`),r(S,n,`fieldEmberLifetime`,.1,8,.05,`surface ember life`),r(S,n,`fieldSmokeRate`,0,200,1,`platform smoke rate`),r(S,n,`fieldSmokeSpeed`,0,8,.05,`smoke speed`),r(S,n,`fieldSmokeLifetime`,.2,8,.05,`smoke life`),r(S,n,`smokeSize`,.05,4,.01,`smoke size`),r(S,n,`smokeSpeed`,0,8,.05,`smoke speed (global)`),r(S,n,`smokeLifetime`,.2,8,.05,`smoke life (global)`),r(S,n,`smokeOpacity`,0,1,.005,`smoke opacity`),r(S,n,`smokeRise`,-2,4,.01,`smoke rise`),e.gradient(S,n,`colorSmoke`,`Smoke colour`);let C=t.addFolder(`Muzzle & impact`);r(C,n,`muzzleSize`,.05,6,.05,`muzzle size`),r(C,n,`muzzleIntensity`,0,5,.01,`muzzle intensity`),C.addColor(n,`colorMuzzleA`).name(`muzzle shell`),C.addColor(n,`colorMuzzleB`).name(`muzzle body`),C.addColor(n,`colorMuzzleC`).name(`muzzle arcs`),r(C,n,`castFlash`,0,2,.01,`flash on release`),C.addColor(n,`colorCastFlash`).name(`release flash colour`),r(C,n,`burstSparks`,0,600,1,`burst sparks`),r(C,n,`burstEmbers`,0,300,1,`burst embers`),r(C,n,`impactShake`,0,3,.01,`shake`),r(C,n,`impactFlash`,0,2,.01,`screen flash`),r(C,n,`shakeDuration`,.1,4,.01,`shake duration`),r(C,n,`rumble`,0,.5,.005,`travel rumble`),r(C,n,`holdShake`,0,.5,.005,`hold rumble`),r(C,n,`shockRadius`,.5,25,.1,`shockwave radius`),C.addColor(n,`colorShockA`).name(`shockwave ring`),C.addColor(n,`colorShockB`).name(`shockwave crest`),C.addColor(n,`colorFlash`).name(`screen flash colour`);let ee=t.addFolder(`Dynamic light`);r(ee,n,`lightIntensity`,0,120,.5,`light intensity`),r(ee,n,`lightRadius`,.5,50,.1,`light radius`),r(ee,n,`lightFlicker`,0,1,.01,`light gutter`),r(ee,n,`lightFlickerSpeed`,1,90,1,`gutter rate`),ee.addColor(n,`lightColor`).name(`light colour`),this.electricalFolder=t}_buildEarth(){let t=this.gui.addFolder(`⛰  Earthen Spire`),n=w.earth,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,2,60,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,120,1,`front speed`),r(i,n,`cooldown`,0,8,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`Where the wave leaves the caster`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(a,n,`castFlash`,0,2,.01,`flash on release`),a.addColor(n,`colorCastFlash`).name(`release flash colour`);let o=t.addFolder(`The travelling wave`);r(o,n,`startOffset`,0,6,.05,`start offset`),r(o,n,`crustWidth`,.4,8,.05,`crust width`),r(o,n,`crustDensity`,.2,4,.01,`plate density`),r(o,n,`paintTime`,.02,1,.005,`plate paint time`),r(o,n,`crackDelay`,0,1.5,.01,`fracture delay`),r(o,n,`crackSharpness`,.02,1,.01,`fracture snap`);let s=t.addFolder(`The plates`);r(s,n,`plateSize`,.1,2,.01,`plate radius`),r(s,n,`plateThickness`,.02,.8,.005,`plate thickness`),r(s,n,`plateTilt`,0,2.5,.01,`max tilt`),r(s,n,`plateLift`,0,2,.01,`lift on fracture`),r(s,n,`plateSpread`,0,1.5,.01,`slide apart`),r(s,n,`crackDepth`,0,2,.01,`drop into crack`);let c=t.addFolder(`Travelling boulders`);r(c,n,`rockCount`,1,60,1,`count`),r(c,n,`rockSpacing`,.4,6,.05,`spacing`),r(c,n,`rockSize`,.1,1.6,.01,`base size`),r(c,n,`rockRandomness`,0,2,.01,`randomness`),r(c,n,`riseHeight`,0,2,.01,`rise height`),r(c,n,`riseSpeed`,1,12,.05,`rise speed`),r(c,n,`tumble`,0,12,.05,`tumble rate`),r(c,n,`lifetime`,.2,8,.05,`stand time`),r(c,n,`sinkDelay`,0,2,.01,`sink delay`);let l=t.addFolder(`The tower`);r(l,n,`towerRiseTime`,.1,3,.01,`rise time`),r(l,n,`towerHold`,0,6,.05,`hold time`),r(l,n,`towerWidth`,.4,4,.05,`base half-width`),r(l,n,`towerHeight`,1,12,.05,`height`),r(l,n,`towerRockRadius`,.5,5,.05,`boulder ring radius`),r(l,n,`towerRocks`,4,60,1,`boulder ring count`),r(l,n,`groundDisplacement`,.2,3,.01,`ring rock lift`);let u=t.addFolder(`The rock`);r(u,n,`glow`,0,4,.01,`hot-seam glow`),u.addColor(n,`colorRock`).name(`rock body`),u.addColor(n,`colorRockDark`).name(`rock shadow`),u.addColor(n,`colorMoss`).name(`moss`);let d=t.addFolder(`Tower glass body`);d.addColor(n,`glassColor`).name(`tint`),r(d,n,`glassTransmission`,0,1,.01,`transmission (0 = opaque)`),r(d,n,`glassRoughness`,0,1,.005,`roughness`),r(d,n,`glassIor`,1,2.5,.005,`index of refraction`),r(d,n,`glassThickness`,0,2,.01,`refraction depth (m)`),d.addColor(n,`glassAttenuationColor`).name(`refraction tint`),r(d,n,`glassAttenuationDistance`,.05,4,.01,`refraction tint depth (m)`),r(d,n,`glassOpacity`,0,1,.01,`opacity (on top of transmission)`),d.addColor(n,`glassEmissive`).name(`emissive`),r(d,n,`glassEmissiveStrength`,0,3,.01,`emissive gain`);let f=t.addFolder(`Outline glow`);f.addColor(n,`outlineColor`).name(`rim colour`),r(f,n,`outlineThickness`,0,.4,.005,`shell offset (m)`),r(f,n,`outlineStrength`,0,5,.01,`master gain`),r(f,n,`outlinePulseSpeed`,0,10,.05,`pulse rate (Hz)`),r(f,n,`outlinePulseDepth`,0,1,.01,`pulse depth (0 = steady)`),r(f,n,`outlinePulseOnImpact`,0,6,.05,`impact spike peak`),r(f,n,`outlinePulseSettle`,0,3,.01,`standing baseline`),r(f,n,`outlinePulseRampDown`,.05,6,.05,`spike decay rate (/s)`);let p=t.addFolder(`Dust & debris`);r(p,n,`dustAmount`,0,3,.01,`dust amount`),r(p,n,`dustSize`,.2,6,.05,`dust size`),r(p,n,`dustLifetime`,.4,6,.05,`dust life`),r(p,n,`debrisSize`,.1,2,.01,`debris size`),r(p,n,`debrisVelocity`,1,16,.1,`debris speed`),r(p,n,`debrisLifetime`,.2,4,.05,`debris life`),r(p,n,`pebbleRate`,0,80,1,`pebble rate`);let m=t.addFolder(`The impact`);r(m,n,`explosionFlash`,0,1.5,.01,`screen flash`),r(m,n,`impactShake`,0,3,.01,`shake amount`),r(m,n,`shakeDuration`,.1,4,.05,`shake duration`),r(m,n,`shakeIntensity`,0,3,.01,`global shake scale`),m.addColor(n,`colorFlash`).name(`flash colour`),this.earthFolder=t}_buildPortal(){let t=this.gui.addFolder(`⛩  Verdant Gate`),n=w.portal,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,2,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`speed`,5,120,1,`seam speed`),r(i,n,`cooldown`,0,12,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`Where the seam leaves the caster`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(a,n,`castFlash`,0,2,.01,`flash on release`),a.addColor(n,`colorCastFlash`).name(`release flash colour`);let o=t.addFolder(`The opening (metres)`);r(o,n,`gateWidth`,1,10,.05,`clear span`),r(o,n,`gateHeight`,.6,8,.05,`springing line`),r(o,n,`gateDepth`,.2,3,.05,`wall thickness`);let s=t.addFolder(`The stones`);r(s,n,`stoneSize`,.15,2,.01,`block size`),r(s,n,`stoneStep`,.15,2,.01,`spacing along the arch`),r(s,n,`stoneCourses`,1,4,1,`courses`),r(s,n,`stoneCourseStep`,.1,1.5,.01,`course spacing`),r(s,n,`stoneTilt`,0,1,.01,`set-angle jitter`),r(s,n,`stoneRandomness`,0,2,.01,`randomness`);let c=t.addFolder(`The construction`);r(c,n,`buildTime`,.1,5,.05,`first stone to keystone`),r(c,n,`stoneFly`,.1,2,.01,`one stone flight`),r(c,n,`stoneStart`,.2,4,.05,`starts below floor`),r(c,n,`stoneArc`,0,3,.05,`bows out by`),r(c,n,`stoneSpin`,0,10,.05,`tumble`),r(c,n,`landShake`,0,.6,.005,`shake per stone`),r(c,n,`keystoneShake`,0,2,.01,`keystone shake`);let l=t.addFolder(`The portal`);r(l,n,`openDelay`,0,2,.01,`delay after keystone`),r(l,n,`openTime`,.1,4,.01,`aperture flood time`),r(l,n,`closeTime`,.2,5,.05,`collapse time`),r(l,n,`spin`,-3,3,.01,`wisp spin (turns/s)`),r(l,n,`twist`,0,6,.05,`shear toward the middle`),r(l,n,`focus`,0,1.5,.01,`focus height, x spring`),r(l,n,`turbulence`,0,2,.01,`wisp strength`),r(l,n,`noiseScale`,.2,8,.05,`wisp scale`),r(l,n,`flow`,0,3,.01,`boil speed`),r(l,n,`core`,0,4,.01,`glow at the focus`),r(l,n,`coreSize`,.05,1.5,.01,`its radius`),r(l,n,`column`,0,3,.01,`column up the middle`),r(l,n,`rim`,0,3,.01,`glow hugging the arch`),r(l,n,`rimWidth`,.05,3,.01,`how far it reaches (m)`),r(l,n,`rimFalloff`,.2,6,.05,`its falloff`),r(l,n,`rimHot`,0,4,.01,`white lip at the stone`),r(l,n,`updraft`,0,3,.01,`light up the jambs`),r(l,n,`clear`,0,1,.01,`see through the middle`),r(l,n,`clearSize`,.05,1.5,.01,`clearing radius`),r(l,n,`clearFalloff`,.2,5,.05,`clearing falloff`),r(l,n,`halo`,0,4,.01,`spill onto the stones`),r(l,n,`haloWidth`,.05,2,.01,`spill reach (m)`),r(l,n,`overlap`,0,1.5,.01,`tucked under the stones (m)`),r(l,n,`surfaceOpacity`,0,1,.01,`how solid it reads`);let u=t.addFolder(`Colour`);u.addColor(n,`colorCore`).name(`vortex centre`),u.addColor(n,`colorMid`).name(`the gate itself`),u.addColor(n,`colorDeep`).name(`between the bands`),u.addColor(n,`colorRim`).name(`contour & halo`),u.addColor(n,`colorRock`).name(`bark body`),u.addColor(n,`colorRockDark`).name(`bark shadow`),u.addColor(n,`colorMoss`).name(`moss`),u.addColor(n,`colorLeaf`).name(`leaf`),u.addColor(n,`colorLeafLight`).name(`leaf (sunlit)`),r(u,n,`leafSize`,.1,1.5,.01,`leaf size`);let d=t.addFolder(`Motes, mist & dust`);r(d,n,`moteRate`,0,160,1,`motes / second`),r(d,n,`moteSize`,.01,.6,.005,`mote size`),r(d,n,`moteLife`,.3,8,.05,`mote life`),r(d,n,`moteRise`,0,6,.05,`mote rise speed`),r(d,n,`mistRate`,0,80,1,`mist / second`),r(d,n,`mistSize`,.1,4,.05,`mist size`),r(d,n,`mistLife`,.3,8,.05,`mist life`),r(d,n,`dustAmount`,0,3,.01,`build dust`),r(d,n,`dustSize`,.2,4,.05,`dust size`),r(d,n,`dustLifetime`,.2,5,.05,`dust life`),r(d,n,`debrisSize`,.02,1,.01,`chip size`),r(d,n,`debrisVelocity`,.5,14,.1,`chip speed`),r(d,n,`debrisLifetime`,.2,4,.05,`chip life`);let f=t.addFolder(`Light & impact`);r(f,n,`lightIntensity`,0,40,.1,`light intensity`),r(f,n,`lightRadius`,1,40,.5,`light radius`),r(f,n,`lightHeight`,0,5,.05,`light height`),r(f,n,`lightFlicker`,0,1,.01,`flicker depth`),f.addColor(n,`lightColor`).name(`light colour`),r(f,n,`explosionFlash`,0,1.5,.01,`screen flash on open`),r(f,n,`shakeIntensity`,0,3,.01,`shake scale`),this.portalFolder=t}_buildAether(){let t=this.gui.addFolder(`◎  Tidewrought Ring`),n=w.aether,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,2,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`speed`,5,120,1,`tide speed`),r(i,n,`cooldown`,0,12,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`Where the tide leaves the caster`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(a,n,`castFlash`,0,2,.01,`flash on release`),a.addColor(n,`colorCastFlash`).name(`release flash colour`);let o=t.addFolder(`The ring (metres)`);r(o,n,`ringRadius`,.6,6,.05,`clear radius`),r(o,n,`ringDepth`,.2,3,.05,`hoop thickness`),r(o,n,`ringHover`,0,2,.01,`clears the floor by`),r(o,n,`layHeight`,0,1,.01,`lies at`),r(o,n,`lobes`,0,16,1,`lobes`),r(o,n,`lobeDepth`,0,.3,.005,`lobe depth`);let s=t.addFolder(`The segments`);r(s,n,`segmentSize`,.1,2,.01,`segment size`),r(s,n,`segmentStep`,.1,2,.01,`spacing along the ring`),r(s,n,`courses`,1,4,1,`courses`),r(s,n,`courseStep`,.1,1.5,.01,`course spacing`),r(s,n,`spurs`,0,24,1,`spurs under the foot`),r(s,n,`segmentTilt`,0,1,.01,`set-angle jitter`),r(s,n,`segmentRandomness`,0,2,.01,`randomness`);let c=t.addFolder(`The forging`);r(c,n,`assembleTime`,.1,5,.05,`first segment to crown`),r(c,n,`segmentFly`,.05,2,.01,`one segment swing`),r(c,n,`swarmRadius`,1,8,.05,`comes from, x its radius`),r(c,n,`swarmTurns`,0,2,.01,`turns on the way in`),r(c,n,`swarmDepth`,0,4,.05,`out of plane by (m)`),r(c,n,`segmentSpin`,0,12,.05,`tumble`),r(c,n,`spinTurns`,-4,4,.01,`closing turns`),r(c,n,`idleSpin`,-.5,.5,.005,`idle spin (turns/s)`),r(c,n,`lockShake`,0,.6,.005,`shake per segment`),r(c,n,`crownShake`,0,2,.01,`crown shake`);let l=t.addFolder(`Standing up`);r(l,n,`riseDelay`,0,2,.01,`delay after the crown`),r(l,n,`riseTime`,.1,4,.01,`stand up over`);let u=t.addFolder(`The rift`);r(u,n,`openDelay`,0,2,.01,`delay after standing`),r(u,n,`openTime`,.05,4,.01,`surge time`),r(u,n,`closeTime`,.2,5,.05,`break-up time`),r(u,n,`churn`,0,1,.01,`boil on the filling edge`),r(u,n,`spin`,-3,3,.01,`pool shear (turns/s)`),r(u,n,`twist`,0,6,.05,`shear toward the eye`),r(u,n,`turbulence`,0,2,.01,`water strength`),r(u,n,`noiseScale`,.2,8,.05,`water scale`),r(u,n,`flow`,0,3,.01,`boil speed`),r(u,n,`ripples`,0,12,.1,`rings across the radius`),r(u,n,`rippleSpeed`,-4,4,.05,`how fast they run in`),r(u,n,`rippleDepth`,0,1,.01,`how deep they cut`),r(u,n,`rim`,0,3,.01,`light at the segments`),r(u,n,`rimWidth`,.05,3,.01,`how far it reaches (m)`),r(u,n,`rimFalloff`,.2,6,.05,`its falloff`),r(u,n,`rimHot`,0,4,.01,`white lip at the stone`),r(u,n,`eye`,0,2,.01,`the dark at the middle`),r(u,n,`eyeSize`,.05,1.2,.01,`eye radius`),r(u,n,`eyeClear`,0,1,.01,`see through the eye`),r(u,n,`sparkle`,0,3,.01,`motes in the pool`),r(u,n,`sparkleScale`,.5,10,.1,`how many`),r(u,n,`halo`,0,4,.01,`spill onto the segments`),r(u,n,`haloWidth`,.05,2,.01,`spill reach (m)`),r(u,n,`overlap`,0,1.5,.01,`tucked under the stone (m)`),r(u,n,`surfaceOpacity`,0,1,.01,`how solid it reads`);let d=t.addFolder(`The runes`);r(d,n,`runes`,0,3,.01,`band strength`),r(d,n,`runeCount`,1,40,1,`marks per half`),r(d,n,`runeRadius`,0,1.5,.01,`band offset (m)`),r(d,n,`runeWidth`,.01,.5,.005,`band thickness (m)`),r(d,n,`runeGap`,.02,.5,.01,`mark duty`),r(d,n,`runeGlow`,0,4,.01,`burned into the stone`);let f=t.addFolder(`Coming apart`);r(f,n,`scatterOut`,0,10,.05,`flung outward (m)`),r(f,n,`scatterSpin`,0,6,.05,`and off the spindle (m)`);let p=t.addFolder(`Colour`);p.addColor(n,`colorCore`).name(`lip at the stone`),p.addColor(n,`colorMid`).name(`the water`),p.addColor(n,`colorDeep`).name(`the deep & the eye`),p.addColor(n,`colorRim`).name(`rim, halo & runes`),p.addColor(n,`colorMetal`).name(`segment body`),p.addColor(n,`colorMetalDark`).name(`segment shadow`);let m=t.addFolder(`Motes, spray & mist`);r(m,n,`moteRate`,0,160,1,`motes / second`),r(m,n,`moteSize`,.01,.6,.005,`mote size`),r(m,n,`moteLife`,.2,8,.05,`mote life`),r(m,n,`moteDraw`,0,8,.05,`drawn inward at`),r(m,n,`moteCurl`,0,2,.01,`lean into the turn`),r(m,n,`sprayRate`,0,160,1,`spray / second`),r(m,n,`spraySize`,.01,.8,.005,`spray size`),r(m,n,`sprayLife`,.2,6,.05,`spray life`),r(m,n,`sprayRise`,0,10,.05,`leaves the pool at`),r(m,n,`surgeSpeed`,1,30,.5,`surge speed`),r(m,n,`mistRate`,0,80,1,`mist / second`),r(m,n,`mistSize`,.1,4,.05,`mist size`),r(m,n,`mistLife`,.3,8,.05,`mist life`),r(m,n,`debrisSize`,.02,1,.01,`chip size`),r(m,n,`debrisVelocity`,.5,14,.1,`chip speed`),r(m,n,`debrisLifetime`,.2,4,.05,`chip life`);let h=t.addFolder(`Light & impact`);r(h,n,`lightIntensity`,0,40,.1,`light intensity`),r(h,n,`lightRadius`,1,40,.5,`light radius`),r(h,n,`lightFlicker`,0,1,.01,`swell depth`),h.addColor(n,`lightColor`).name(`light colour`),r(h,n,`explosionFlash`,0,1.5,.01,`screen flash on open`),r(h,n,`shakeIntensity`,0,3,.01,`shake scale`),this.aetherFolder=t}_buildFirePortal(){let t=this.gui.addFolder(`◌  Fire Portal`),n=w.firePortal,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,2,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`speed`,5,120,1,`cast speed`),r(i,n,`cooldown`,0,12,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The circle (metres)`);r(a,n,`ringRadius`,.6,6,.05,`clear radius`),r(a,n,`ringHover`,0,3,.01,`clears the floor by`),r(a,n,`lean`,-.6,.6,.005,`tips back by (rad)`),r(a,n,`closeTime`,.2,5,.05,`goes out over`);let o=t.addFolder(`Struck — the spark that draws it`);r(o,n,`scribeTime`,.1,3,.01,`runs round in`),r(o,n,`scribeHead`,0,8,.05,`the spark itself`),r(o,n,`scribeHeadSize`,.03,.8,.005,`how big it is (m)`),r(o,n,`scribeFeather`,.02,1.2,.01,`line comes up over (m)`),r(o,n,`scribeTrail`,.1,8,.05,`still white-hot for (m)`),r(o,n,`scribeTrailHeat`,0,5,.05,`how much hotter`),r(o,n,`scribeRate`,0,3e4,100,`shower / second`),r(o,n,`scribeTail`,.05,4,.01,`born within (m) of it`),r(o,n,`scribeSpeed`,0,40,.1,`shower speed (m/s)`),r(o,n,`scribeOut`,-1,2,.01,`thrown outward by`),r(o,n,`scribeSpread`,0,1,.01,`cone spread at the head`),r(o,n,`scribeInherit`,0,1.5,.01,`carries its travel`),r(o,n,`openTime`,.05,4,.01,`stroke settles over`),r(o,n,`apertureDelay`,0,1,.01,`hole waits for (of the draw)`),r(o,n,`apertureTime`,.05,4,.01,`hole irises over`);let s=t.addFolder(`The ring`);r(s,n,`ring`,0,4,.01,`bloom brightness`),r(s,n,`ringWidth`,.02,2,.01,`bloom outward (m)`),r(s,n,`ringInner`,.01,.6,.005,`licks back over the hole (m)`),r(s,n,`ringHot`,0,6,.01,`the white line itself`),s.addColor(n,`colorRing`).name(`bloom colour`),r(s,n,`surfaceOpacity`,0,1,.01,`how solid the hole reads`);let c=t.addFolder(`The middle`);r(c,n,`voidDark`,0,1,.01,`how black it is`),r(c,n,`voidWarm`,0,2,.01,`bounce inside the lip`),r(c,n,`voidFeather`,.02,2,.01,`feathers into the ring (m)`),c.addColor(n,`colorVoid`).name(`the middle`);let l=t.addFolder(`The sparks`);r(l,n,`sparkRate`,0,6e3,20,`sparks / second`),r(l,n,`sparkSpeed`,0,40,.1,`spark speed (m/s)`),r(l,n,`sparkDrag`,0,6,.01,`drag — what curves them`),r(l,n,`sparkLife`,.1,4,.01,`spark life`),r(l,n,`sparkSwirl`,-2,2,.05,`which way round`),r(l,n,`sparkOut`,-1,2,.01,`thrown outward by`),r(l,n,`sparkSpread`,0,1,.01,`cone spread`),r(l,n,`sparkGravity`,-20,10,.1,`gravity`),r(l,n,`sparkSize`,.005,.4,.005,`spark width`),r(l,n,`sparkStretch`,0,1,.005,`streak length`),r(l,n,`sparkEndSize`,0,2,.01,`width when it dies`),r(l,n,`sparkFadeOut`,0,1,.01,`fades over`),r(l,n,`sparkWander`,0,1.5,.01,`wobble`),r(l,n,`sparkJitter`,0,.6,.005,`birth scatter (m)`),r(l,n,`sparkSpeedVariance`,0,1,.01,`speed variance`),r(l,n,`sparkLifeVariance`,0,1,.01,`life variance`);let u=t.addFolder(`Spark colour over its life`);u.addColor(n,`colorBirth`).name(`birth — white`),u.addColor(n,`colorEarly`).name(`early — orange`),u.addColor(n,`colorLate`).name(`late — red`),u.addColor(n,`colorDeath`).name(`death`);let d=t.addFolder(`Light`);r(d,n,`lightIntensity`,0,40,.1,`light intensity`),r(d,n,`lightRadius`,1,40,.5,`light radius`),r(d,n,`lightFlicker`,0,1,.01,`gutter depth`),d.addColor(n,`lightColor`).name(`light colour`),this.firePortalFolder=t}_buildBoost(){let t=this.gui.addFolder(`⚡  Electric Boost`),n=w.boost,r=e.range,i=t.addFolder(`The buff`);r(i,n,`duration`,1,60,.1,`duration`),r(i,n,`rampIn`,.05,3,.01,`ramp in`),r(i,n,`rampOut`,.05,4,.01,`ramp out`),r(i,n,`cooldown`,0,20,.05,`cooldown`),i.add(n,`playAnimation`).name(`throw a clip`),e.castAnimation(i,n);let a=t.addFolder(`Fresnel on the character`);r(a,n,`fresnel`,0,3,.01,`rim strength`),r(a,n,`fresnelPower`,.2,8,.05,`rim tightness`),r(a,n,`fresnelBias`,0,1,.005,`body glow`),r(a,n,`fresnelGlow`,0,8,.05,`glow`),r(a,n,`fresnelPulse`,0,1,.01,`breathing`),r(a,n,`fresnelPulseSpeed`,.1,12,.05,`breathing rate`),r(a,n,`fresnelFlicker`,0,1,.01,`stutter`),r(a,n,`fresnelFlickerSpeed`,1,90,1,`stutter rate`),a.addColor(n,`colorRim`).name(`rim`),a.addColor(n,`colorCore`).name(`rim core`),a.addColor(n,`colorVein`).name(`veins`);let o=t.addFolder(`Veins & sweep`);r(o,n,`veins`,0,3,.01,`vein strength`),r(o,n,`veinScale`,.5,30,.1,`veins / metre`),r(o,n,`veinSpeed`,-6,6,.05,`vein crawl`),r(o,n,`veinSharp`,0,1,.01,`vein sharpness`),r(o,n,`scan`,0,3,.01,`sweep strength`),r(o,n,`scanSpeed`,0,4,.01,`sweeps / sec`),r(o,n,`scanWidth`,.02,1,.005,`sweep width`);let s=t.addFolder(`The arcs`);r(s,n,`arcs`,1,32,1,`arcs at once`),r(s,n,`arcRate`,.2,20,.1,`strikes / sec`),r(s,n,`arcLife`,.05,1,.01,`lit fraction`),r(s,n,`arcSpan`,.02,1,.01,`travel up the body`),r(s,n,`arcSweep`,.05,3.2,.01,`travel around it`),r(s,n,`arcEscape`,0,1,.01,`fraction leaving`),r(s,n,`arcReach`,0,4,.01,`reach off the body`),r(s,n,`arcBow`,0,1,.005,`bow off the skin`);let c=t.addFolder(`The body they are struck on`);r(c,n,`bodyRadius`,.05,1.5,.01,`radius`),r(c,n,`bodyDepth`,.1,2,.01,`front-to-back`),r(c,n,`bodyLow`,-.2,1,.01,`lowest point`),r(c,n,`bodyHigh`,0,1.6,.01,`highest point`),r(c,n,`bodyProfile`,0,1,.01,`silhouette`);let l=t.addFolder(`The shape of one arc`);r(l,n,`arcJitter`,0,1,.005,`kink amplitude`),r(l,n,`arcJitterScale`,.2,30,.1,`kinks / metre`),r(l,n,`arcOctaves`,1,5,1,`octaves`),r(l,n,`arcJitterFalloff`,.1,.95,.01,`octave falloff`),r(l,n,`arcCrawl`,-20,20,.1,`kink crawl`),r(l,n,`arcPinch`,.01,.5,.005,`end pinch`);let u=t.addFolder(`The ribbon`);r(u,n,`arcWidth`,.002,.3,.001,`width`),r(u,n,`arcTaper`,.05,3,.01,`end taper`),r(u,n,`arcCoreWidth`,1,6,.01,`spine thickness`),r(u,n,`arcCoreSharp`,.5,12,.05,`core sharpness`),r(u,n,`arcGlowWidth`,1,30,.1,`halo width`),r(u,n,`arcGlowFalloff`,.2,8,.05,`halo falloff`),r(u,n,`arcGlowOpacity`,0,2,.01,`halo opacity`),r(u,n,`arcSoftFade`,.02,3,.01,`soft intersection`),r(u,n,`arcFlicker`,0,1,.01,`brightness stutter`),r(u,n,`arcFlickerSpeed`,1,120,1,`stutter rate`),r(u,n,`arcStrandFlash`,0,1,.01,`arc blink`),r(u,n,`arcGlow`,0,8,.01,`glow`),r(u,n,`arcOpacity`,0,2,.01,`opacity`),u.addColor(n,`colorArcCore`).name(`core`),u.addColor(n,`colorArcInner`).name(`inner`),u.addColor(n,`colorArcOuter`).name(`outer`),u.addColor(n,`colorArcHalo`).name(`halo`);let d=t.addFolder(`Sparks & motes`);r(d,n,`sparkRate`,0,800,1,`spark rate`),r(d,n,`sparkSize`,.005,.8,.005,`spark size`),r(d,n,`sparkSpeed`,0,30,.1,`spark speed`),r(d,n,`sparkLifetime`,.05,4,.01,`spark lifetime`),r(d,n,`sparkGravity`,-50,5,.1,`spark gravity`),r(d,n,`sparkStretch`,0,3,.01,`spark stretch`),r(d,n,`moteRate`,0,500,1,`mote rate`),r(d,n,`moteSize`,.005,.4,.005,`mote size`),r(d,n,`moteSpeed`,0,12,.05,`mote speed`),r(d,n,`moteLifetime`,.1,8,.05,`mote lifetime`),r(d,n,`moteRise`,-3,8,.05,`mote rise`),r(d,n,`moteTurbulence`,0,3,.01,`mote turbulence`),e.gradient(d,n,`colorSpark`,`Spark colour`),e.gradient(d,n,`colorMote`,`Mote colour`);let f=t.addFolder(`The crater under the feet`);r(f,n,`fieldRadius`,.2,12,.05,`radius`),r(f,n,`fieldHeight`,0,.5,.005,`height off the floor`),r(f,n,`fieldEdge`,.02,2,.01,`lip width`),r(f,n,`fieldEdgeGlow`,0,6,.01,`lip glow`),r(f,n,`fieldTear`,0,.6,.005,`out of round`),r(f,n,`fieldDark`,0,1,.01,`darkness`),r(f,n,`fieldDarkScale`,.1,12,.05,`grain / metre`),r(f,n,`fieldDarkContrast`,.2,6,.05,`grain contrast`),r(f,n,`fieldPlateScale`,.1,8,.05,`shards / metre`),r(f,n,`fieldPlateTone`,0,1,.01,`shard variation`),r(f,n,`fieldSeamWidth`,.005,.4,.005,`seam width`),r(f,n,`fieldSeams`,0,4,.01,`seam glow`),r(f,n,`fieldVeins`,0,3,.01,`filaments`),r(f,n,`fieldVeinScale`,.1,12,.05,`filaments / metre`),r(f,n,`fieldWarp`,0,3,.01,`warp`),r(f,n,`fieldCrawl`,-4,4,.01,`crawl`),r(f,n,`fieldEmbers`,0,3,.01,`embers`),r(f,n,`fieldEmberScale`,.5,20,.1,`embers / metre`),r(f,n,`fieldFalloff`,.05,5,.05,`light falloff`),r(f,n,`fieldPulse`,0,1,.01,`breathing`),r(f,n,`fieldPulseSpeed`,.05,8,.05,`breathing rate`),r(f,n,`fieldOpacity`,0,2,.01,`opacity`),r(f,n,`fieldGlow`,0,8,.01,`glow`),f.addColor(n,`colorFieldCrust`).name(`crust`),f.addColor(n,`colorFieldPlate`).name(`shards`),f.addColor(n,`colorFieldSeam`).name(`seams`),f.addColor(n,`colorFieldEmber`).name(`embers & lip`);let p=t.addFolder(`Rings around the crater`);r(p,n,`ringCount`,0,16,1,`rings at once`),r(p,n,`ringRate`,.05,10,.05,`strikes / sec`),r(p,n,`ringLife`,.05,1,.01,`lit fraction`),r(p,n,`ringInner`,0,1.5,.01,`innermost × radius`),r(p,n,`ringOuter`,0,1.5,.01,`outermost × radius`),r(p,n,`ringLift`,0,4,.01,`stack height`),r(p,n,`ringSweep`,.05,1,.01,`turn covered`),r(p,n,`ringWobble`,0,2,.01,`radial distortion`),r(p,n,`ringWobbleScale`,.2,10,.05,`lobes around`),r(p,n,`ringRipple`,0,1,.005,`vertical ripple`),r(p,n,`ringWrithe`,-4,4,.01,`lobe crawl`),r(p,n,`ringWidth`,.002,.2,.001,`width`);let m=t.addFolder(`Uprights across the circle`);r(m,n,`spireCount`,0,32,1,`uprights at once`),r(m,n,`spireRate`,.05,20,.05,`strikes / sec`),r(m,n,`spireLife`,.05,1,.01,`lit fraction`),r(m,n,`spireHeight`,.1,8,.05,`height reached`),r(m,n,`spireCross`,0,1,.01,`fraction crossing`),r(m,n,`spireSpan`,.05,3.14,.01,`arch span`),r(m,n,`spireSpread`,0,1.5,.01,`climber drift`),r(m,n,`spireLean`,0,2,.01,`outward lean`),r(m,n,`spireWidth`,.002,.2,.001,`width`);let h=t.addFolder(`The coil ribbon`);r(h,n,`coilJitter`,0,1,.005,`kink amplitude`),r(h,n,`coilJitterScale`,.2,30,.1,`kinks / metre`),r(h,n,`coilOctaves`,1,5,1,`octaves`),r(h,n,`coilJitterFalloff`,.1,.95,.01,`octave falloff`),r(h,n,`coilCrawl`,-20,20,.1,`kink crawl`),r(h,n,`coilPinch`,.01,.5,.005,`end pinch`),r(h,n,`coilTaper`,.05,3,.01,`end taper`),r(h,n,`coilCoreWidth`,1,6,.01,`spine thickness`),r(h,n,`coilCoreSharp`,.5,12,.05,`core sharpness`),r(h,n,`coilGlowWidth`,1,30,.1,`halo width`),r(h,n,`coilGlowFalloff`,.2,8,.05,`halo falloff`),r(h,n,`coilGlowOpacity`,0,2,.01,`halo opacity`),r(h,n,`coilSoftFade`,.02,3,.01,`soft intersection`),r(h,n,`coilFlicker`,0,1,.01,`brightness stutter`),r(h,n,`coilFlickerSpeed`,1,120,1,`stutter rate`),r(h,n,`coilStrandFlash`,0,1,.01,`filament blink`),r(h,n,`coilGlow`,0,8,.01,`glow`),r(h,n,`coilOpacity`,0,2,.01,`opacity`),h.addColor(n,`colorCoilCore`).name(`core`),h.addColor(n,`colorCoilInner`).name(`inner`),h.addColor(n,`colorCoilOuter`).name(`outer`),h.addColor(n,`colorCoilHalo`).name(`halo`);let g=t.addFolder(`Burns under the feet`);r(g,n,`groundRate`,0,30,.1,`burns / sec`),r(g,n,`groundRadius`,.05,5,.05,`burn radius`),r(g,n,`groundSpread`,0,5,.05,`scatter`),r(g,n,`groundLife`,.05,5,.05,`burn lifetime`),r(g,n,`groundIntensity`,0,3,.01,`burn intensity`),r(g,n,`groundBranches`,0,3,.01,`branch detail`),g.addColor(n,`colorGround`).name(`burn`),g.addColor(n,`colorGroundEmber`).name(`ember`);let _=t.addFolder(`Dynamic light`);r(_,n,`lightIntensity`,0,60,.5,`intensity`),r(_,n,`lightRadius`,1,40,.5,`radius`),r(_,n,`lightHeight`,0,3,.01,`height`),r(_,n,`lightFlicker`,0,1,.01,`gutter`),r(_,n,`lightFlickerSpeed`,1,90,1,`gutter rate`),_.addColor(n,`lightColor`).name(`colour`);let v=t.addFolder(`Charge & release`);r(v,n,`burstSparks`,0,600,1,`sparks on charge`),r(v,n,`ringRadius`,.5,20,.1,`shockwave radius`),r(v,n,`activateFlash`,0,2,.01,`flash on charge`),r(v,n,`endFlash`,0,2,.01,`flash on release`),r(v,n,`activateShake`,0,4,.01,`shake on charge`),r(v,n,`shakeDuration`,.05,3,.01,`shake duration`),r(v,n,`rumble`,0,.4,.001,`rumble while held`),v.addColor(n,`colorFlash`).name(`flash colour`)}_buildMagic(){let t=this.gui.addFolder(`✦  Magic Boost`),n=w.magic,r=e.range,i=t.addFolder(`The buff`);r(i,n,`duration`,1,60,.1,`duration`),r(i,n,`rampIn`,.05,4,.01,`ramp in`),r(i,n,`rampOut`,.05,6,.01,`ramp out`),r(i,n,`cooldown`,0,20,.05,`cooldown`),i.add(n,`playAnimation`).name(`throw a clip`),e.castAnimation(i,n);let a=t.addFolder(`Fresnel on the character`);r(a,n,`fresnel`,0,3,.01,`rim strength`),r(a,n,`fresnelPower`,.2,8,.05,`rim tightness`),r(a,n,`fresnelBias`,0,1,.005,`body glow`),r(a,n,`fresnelGlow`,0,8,.05,`glow`),r(a,n,`fresnelPulse`,0,1,.01,`breathing`),r(a,n,`fresnelPulseSpeed`,.1,12,.05,`breathing rate`),r(a,n,`fresnelFlicker`,0,1,.01,`stutter`),r(a,n,`fresnelFlickerSpeed`,1,90,1,`stutter rate`),a.addColor(n,`colorRim`).name(`rim`),a.addColor(n,`colorCore`).name(`rim core`),a.addColor(n,`colorVein`).name(`veins`);let o=t.addFolder(`Veins & sweep`);r(o,n,`veins`,0,3,.01,`vein strength`),r(o,n,`veinScale`,.5,30,.1,`veins / metre`),r(o,n,`veinSpeed`,-6,6,.05,`vein crawl`),r(o,n,`veinSharp`,0,1,.01,`vein sharpness`),r(o,n,`scan`,0,3,.01,`sweep strength`),r(o,n,`scanSpeed`,0,4,.01,`sweeps / sec`),r(o,n,`scanWidth`,.02,1,.005,`sweep width`);let s=t.addFolder(`The ribbons`);r(s,n,`ribbons`,1,24,1,`ribbons at once`),r(s,n,`ribbonRate`,.02,4,.01,`re-rolls / sec`),r(s,n,`ribbonLife`,.05,1,.01,`visible fraction`),r(s,n,`ribbonRadius`,.1,6,.01,`vortex radius`),r(s,n,`ribbonRadiusVary`,0,1,.01,`radius variation`),r(s,n,`ribbonDepth`,.1,2,.01,`front-to-back`),r(s,n,`ribbonFlare`,0,1,.01,`barrel`),r(s,n,`ribbonLow`,-1,1,.01,`lowest point`),r(s,n,`ribbonHigh`,0,2.5,.01,`highest point`),r(s,n,`ribbonScatter`,0,3.2,.01,`bearing scatter`),r(s,n,`ribbonTurns`,.05,5,.01,`turns per ribbon`),r(s,n,`ribbonTurnVary`,0,1,.01,`turn variation`),r(s,n,`ribbonSpin`,-3,3,.01,`vortex spin`),r(s,n,`ribbonSpinVary`,0,1,.01,`spin variation`),r(s,n,`ribbonCounter`,0,1,.01,`fraction reversed`),r(s,n,`ribbonClimb`,-3,3,.01,`climb / sec`);let c=t.addFolder(`How far a ribbon wanders`);r(c,n,`ribbonWobble`,0,2,.01,`radial wander`),r(c,n,`ribbonWobbleScale`,.1,12,.05,`lobes along it`),r(c,n,`ribbonWave`,0,2,.01,`vertical wander`),r(c,n,`ribbonWaveScale`,.1,12,.05,`waves along it`),r(c,n,`ribbonCrawl`,-4,4,.01,`wander crawl`);let l=t.addFolder(`The sheet`);r(l,n,`ribbonWidth`,.01,2,.005,`width`),r(l,n,`ribbonWidthVary`,0,.95,.01,`width variation`),r(l,n,`ribbonTaper`,.05,3,.01,`end taper`),r(l,n,`ribbonBank`,0,1,.01,`bank into the helix`),r(l,n,`ribbonFill`,0,2,.01,`interior wash`),r(l,n,`ribbonFillFalloff`,.1,8,.05,`wash falloff`),r(l,n,`ribbonEdge`,0,3,.01,`lit edges`),r(l,n,`ribbonEdgeWidth`,.01,1,.01,`edge width`),r(l,n,`ribbonGlowWidth`,1,12,.05,`halo width`),r(l,n,`ribbonGlowFalloff`,.2,8,.05,`halo falloff`),r(l,n,`ribbonGlowOpacity`,0,2,.01,`halo opacity`),r(l,n,`ribbonWisp`,0,1,.01,`strands`),r(l,n,`ribbonWispScale`,.1,20,.1,`strands along it`),r(l,n,`ribbonWispCross`,0,4,.01,`strands across it`),r(l,n,`ribbonWispSpeed`,-4,4,.01,`strand scroll`),r(l,n,`ribbonWispSharp`,.1,6,.05,`strand sharpness`),r(l,n,`ribbonEndFade`,.01,.5,.005,`tip dissolve`),r(l,n,`ribbonSoftFade`,.02,3,.01,`soft intersection`),r(l,n,`ribbonFlicker`,0,1,.01,`brightness stutter`),r(l,n,`ribbonFlickerSpeed`,1,120,1,`stutter rate`),r(l,n,`ribbonStrandFade`,0,1,.01,`ribbon dimming`),r(l,n,`ribbonGlow`,0,8,.01,`glow`),r(l,n,`ribbonOpacity`,0,2,.01,`opacity`),l.addColor(n,`colorRibbonCore`).name(`lit lip`),l.addColor(n,`colorRibbonInner`).name(`inner`),l.addColor(n,`colorRibbonOuter`).name(`outer`),l.addColor(n,`colorRibbonHalo`).name(`halo`);let u=t.addFolder(`The smoke on the floor`);r(u,n,`fieldRadius`,.2,12,.05,`radius`),r(u,n,`fieldHeight`,0,.5,.005,`height off the floor`),r(u,n,`fieldFeather`,.02,1,.01,`edge fade`),r(u,n,`fieldTear`,0,.6,.005,`out of round`),r(u,n,`fieldDark`,0,1,.01,`darkness`),r(u,n,`fieldSmokeScale`,.05,6,.05,`billows / metre`),r(u,n,`fieldSmokeContrast`,.2,6,.05,`billow contrast`),r(u,n,`fieldSwirl`,-3,3,.01,`turn / sec`),r(u,n,`fieldCurl`,-3,3,.01,`shear with radius`),r(u,n,`fieldBillow`,0,3,.01,`warp`),r(u,n,`fieldCrawl`,-3,3,.01,`boil`),r(u,n,`fieldPool`,0,3,.01,`pooled light`),r(u,n,`fieldPoolFalloff`,.1,8,.05,`pool falloff`),r(u,n,`fieldRing`,0,3,.01,`ring`),r(u,n,`fieldRingWidth`,.01,1,.01,`ring width`),r(u,n,`fieldRingSeat`,0,1,.01,`ring seat`),r(u,n,`fieldGlints`,0,3,.01,`glints`),r(u,n,`fieldGlintScale`,.5,20,.1,`glints / metre`),r(u,n,`fieldPulse`,0,1,.01,`breathing`),r(u,n,`fieldPulseSpeed`,.05,8,.05,`breathing rate`),r(u,n,`fieldOpacity`,0,2,.01,`opacity`),r(u,n,`fieldGlow`,0,8,.01,`glow`),u.addColor(n,`colorFieldSmoke`).name(`deep smoke`),u.addColor(n,`colorFieldSmokeLit`).name(`lit smoke`),u.addColor(n,`colorFieldPool`).name(`pool`),u.addColor(n,`colorFieldGlint`).name(`glints`);let d=t.addFolder(`Smoke & motes`);r(d,n,`smokeRate`,0,300,1,`smoke rate`),r(d,n,`smokeSize`,.05,3,.01,`smoke size`),r(d,n,`smokeSpeed`,0,8,.05,`smoke speed`),r(d,n,`smokeLifetime`,.1,8,.05,`smoke lifetime`),r(d,n,`smokeRise`,-3,5,.05,`smoke rise`),r(d,n,`smokeSpread`,0,4,.05,`release radius`),r(d,n,`smokeSeat`,0,2,.01,`release height`),r(d,n,`smokeTurbulence`,0,3,.01,`smoke turbulence`),r(d,n,`smokeGlow`,0,3,.01,`smoke glow`),r(d,n,`moteRate`,0,500,1,`mote rate`),r(d,n,`moteSize`,.005,.4,.005,`mote size`),r(d,n,`moteSpeed`,0,12,.05,`mote speed`),r(d,n,`moteLifetime`,.1,8,.05,`mote lifetime`),r(d,n,`moteRise`,-3,8,.05,`mote rise`),r(d,n,`moteRadius`,.05,5,.05,`orbit radius`),r(d,n,`moteLow`,-.5,1.5,.01,`lowest release`),r(d,n,`moteHigh`,0,2,.01,`highest release`),r(d,n,`moteSwirl`,-6,6,.05,`orbit rate`),r(d,n,`moteExpand`,-1,3,.01,`orbit opening`),r(d,n,`moteTurbulence`,0,3,.01,`mote turbulence`),r(d,n,`moteGlow`,0,4,.01,`mote glow`),e.gradient(d,n,`colorSmoke`,`Smoke colour`),e.gradient(d,n,`colorMote`,`Mote colour`);let f=t.addFolder(`Rings under the feet`);r(f,n,`groundRate`,0,20,.1,`rings / sec`),r(f,n,`groundRadius`,.05,5,.05,`ring radius`),r(f,n,`groundSpread`,0,5,.05,`scatter`),r(f,n,`groundLife`,.05,6,.05,`ring lifetime`),r(f,n,`groundIntensity`,0,3,.01,`ring intensity`),f.addColor(n,`colorGround`).name(`ring`),f.addColor(n,`colorGroundEmber`).name(`highlight`);let p=t.addFolder(`Dynamic light`);r(p,n,`lightIntensity`,0,60,.5,`intensity`),r(p,n,`lightRadius`,1,40,.5,`radius`),r(p,n,`lightHeight`,0,3,.01,`height`),r(p,n,`lightPulse`,0,1,.01,`swell`),r(p,n,`lightPulseSpeed`,.05,6,.05,`swell rate`),p.addColor(n,`lightColor`).name(`colour`);let m=t.addFolder(`Open & close`);r(m,n,`burstMotes`,0,800,1,`motes on opening`),r(m,n,`ringRadius`,.5,20,.1,`shockwave radius`),r(m,n,`activateFlash`,0,2,.01,`flash on opening`),r(m,n,`endFlash`,0,2,.01,`flash on closing`),r(m,n,`activateShake`,0,4,.01,`shake on opening`),r(m,n,`shakeDuration`,.05,3,.01,`shake duration`),r(m,n,`rumble`,0,.4,.001,`rumble while held`),m.addColor(n,`colorFlash`).name(`flash colour`)}_buildFire(){let t=this.gui.addFolder(`♨  Fire Boost`),n=w.fire,r=e.range,i=t.addFolder(`The buff`);r(i,n,`duration`,1,60,.1,`duration`),r(i,n,`rampIn`,.05,4,.01,`ramp in`),r(i,n,`rampOut`,.05,6,.01,`burn down`),r(i,n,`cooldown`,0,20,.05,`cooldown`),i.add(n,`playAnimation`).name(`throw a clip`),e.castAnimation(i,n);let a=t.addFolder(`Fresnel mask on the character`);r(a,n,`fresnel`,0,3,.01,`rim strength`),r(a,n,`fresnelPower`,.2,8,.05,`rim tightness`),r(a,n,`fresnelBias`,0,1,.005,`body heat`),r(a,n,`fresnelGlow`,0,8,.05,`glow`),r(a,n,`fresnelPulse`,0,1,.01,`breathing`),r(a,n,`fresnelPulseSpeed`,.1,12,.05,`breathing rate`),r(a,n,`fresnelFlicker`,0,1,.01,`gutter`),r(a,n,`fresnelFlickerSpeed`,1,90,1,`gutter rate`),a.addColor(n,`colorRim`).name(`rim`),a.addColor(n,`colorCore`).name(`rim core`),a.addColor(n,`colorVein`).name(`veins`);let o=t.addFolder(`Veins & sweep`);r(o,n,`veins`,0,3,.01,`vein strength`),r(o,n,`veinScale`,.5,30,.1,`veins / metre`),r(o,n,`veinSpeed`,-6,6,.05,`vein crawl`),r(o,n,`veinSharp`,0,1,.01,`vein sharpness`),r(o,n,`scan`,0,3,.01,`sweep strength`),r(o,n,`scanSpeed`,0,4,.01,`sweeps / sec`),r(o,n,`scanWidth`,.02,1,.005,`sweep width`),r(t.addFolder(`The skeleton the fire is rooted on`),n,`boneThickness`,0,4,.01,`limb thickness`);let s=t.addFolder(`The tongues`);r(s,n,`flames`,1,96,1,`tongues at once`),r(s,n,`flameRate`,.05,6,.01,`re-rolls / sec`),r(s,n,`flameLife`,.05,1,.01,`burning fraction`),r(s,n,`flameSprout`,0,1,.01,`length when it catches`),r(s,n,`flameLength`,.05,3,.01,`length`),r(s,n,`flameLengthVary`,0,.95,.01,`length variation`),r(s,n,`flameBend`,.2,6,.05,`cling to the limb`),r(s,n,`flameLimbTaper`,0,1,.01,`size follows the limb`),r(s,n,`flameWrap`,-6,6,.05,`wind about the limb`),r(s,n,`flameLean`,0,1.5,.01,`lean off the body`),r(s,n,`flameClimb`,-2,3,.01,`climb / sec`),r(s,n,`flameOffset`,0,.4,.005,`root off the skin`),r(s,n,`flameSway`,0,1,.005,`tip wander`),r(s,n,`flameSwayPower`,.1,5,.05,`wander held to root`),r(s,n,`flameSwayScale`,.1,12,.05,`waves along it`),r(s,n,`flameSwaySpeed`,-6,6,.05,`wander travel`);let c=t.addFolder(`The sheet a tongue is drawn on`);r(c,n,`flameWidth`,.005,1,.005,`width at the root`),r(c,n,`flameWidthVary`,0,.95,.01,`width variation`),r(c,n,`flameTaper`,.05,4,.01,`tip taper`),r(c,n,`flameRootPinch`,.01,.6,.005,`root pinch`),r(c,n,`flameBank`,0,1,.01,`stand off the skin`),r(c,n,`flameSharp`,.1,6,.05,`cross falloff`),r(c,n,`flameGlowWidth`,1,12,.05,`heat width`),r(c,n,`flameGlowFalloff`,.2,8,.05,`heat falloff`),r(c,n,`flameGlowOpacity`,0,2,.01,`heat opacity`),r(c,n,`flameTear`,0,1,.01,`tearing`),r(c,n,`flameTearScale`,.1,20,.1,`licks along it`),r(c,n,`flameTearCross`,0,4,.01,`licks across it`),r(c,n,`flameTearSpeed`,-4,4,.01,`lick travel`),r(c,n,`flameTearBias`,0,1.5,.01,`where tearing starts`),r(c,n,`flameHeat`,0,4,.01,`heat`),r(c,n,`flameCoreSize`,.05,4,.01,`white core`),r(c,n,`flameSmoke`,0,2,.01,`smoke in the voids`),r(c,n,`flameFlicker`,0,1,.01,`gutter`),r(c,n,`flameFlickerSpeed`,1,120,1,`gutter rate`),r(c,n,`flameStrandFade`,0,1,.01,`tongue dimming`),r(c,n,`flameSoftFade`,.02,3,.01,`soft intersection`),r(c,n,`flameGlow`,0,8,.01,`glow`),r(c,n,`flameOpacity`,0,2,.01,`opacity`),c.addColor(n,`colorFlameCore`).name(`core`),c.addColor(n,`colorFlameBody`).name(`flame`),c.addColor(n,`colorFlameEmber`).name(`ember`),c.addColor(n,`colorFlameSmoke`).name(`voids`);let l=t.addFolder(`The orbs`);r(l,n,`orbs`,0,16,1,`orbs at once`),r(l,n,`orbCling`,0,1,.01,`ride the bones`),r(l,n,`orbCloud`,0,.6,.005,`helix off the limb`),r(l,n,`orbSpiral`,-2,2,.01,`slides along it / sec`),r(l,n,`orbWhip`,0,8,.05,`whip around it`),r(l,n,`orbRadius`,.1,5,.01,`ring radius`),r(l,n,`orbRadiusVary`,0,1,.01,`radius variation`),r(l,n,`orbSeat`,-.2,1.6,.01,`ring height`),r(l,n,`orbTilt`,0,1.6,.01,`ring lean`),r(l,n,`orbPrecess`,-1,1,.005,`precession / sec`),r(l,n,`orbRate`,-3,3,.01,`turns / sec`),r(l,n,`orbRateVary`,0,1,.01,`rate variation`),r(l,n,`orbBob`,0,1,.005,`bob`),r(l,n,`orbBobRate`,0,4,.01,`bob rate`),r(l,n,`orbSize`,.01,.8,.005,`orb radius`),r(l,n,`orbSizeVary`,0,1,.01,`size variation`),r(l,n,`orbStretch`,0,3,.01,`stretch along travel`);let u=t.addFolder(`How an orb burns`);r(u,n,`orbFalloff`,.05,4,.01,`edge falloff`),r(u,n,`orbRim`,0,3,.01,`hot rim`),r(u,n,`orbRimPower`,.2,8,.05,`rim tightness`),r(u,n,`orbCells`,0,1,.01,`convection`),r(u,n,`orbCellScale`,.2,12,.05,`cells per orb`),r(u,n,`orbCellWarp`,0,2,.01,`cell warp`),r(u,n,`orbBoil`,-4,4,.01,`boil`),r(u,n,`orbHeat`,0,4,.01,`heat`),r(u,n,`orbCoreSize`,.05,4,.01,`white core`),r(u,n,`orbCoronaSize`,1,8,.05,`corona size`),r(u,n,`orbCoronaFalloff`,.05,6,.05,`corona falloff`),r(u,n,`orbCoronaOpacity`,0,2,.01,`corona opacity`),r(u,n,`orbFlicker`,0,1,.01,`gutter`),r(u,n,`orbFlickerSpeed`,1,120,1,`gutter rate`),r(u,n,`orbGlow`,0,8,.01,`glow`),r(u,n,`orbOpacity`,0,2,.01,`opacity`),r(u,n,`orbEmberRate`,0,800,1,`embers / sec`),r(u,n,`orbEmberSpeed`,0,8,.05,`ember speed`),u.addColor(n,`colorOrbCore`).name(`core`),u.addColor(n,`colorOrbFlame`).name(`flame`),u.addColor(n,`colorOrbEmber`).name(`ember`),u.addColor(n,`colorOrbSmoke`).name(`shadow`);let d=t.addFolder(`The trails`);r(d,n,`trailSpan`,.05,4,.01,`seconds of wake`),r(d,n,`trailRise`,-2,4,.01,`lift / sec`),r(d,n,`trailWander`,0,2,.01,`fray`),r(d,n,`trailWanderScale`,.1,12,.05,`fray scale`),r(d,n,`trailWanderSpeed`,-4,4,.01,`fray travel`),r(d,n,`trailWidth`,.05,6,.01,`width at the head`),r(d,n,`trailTaper`,.05,4,.01,`tail taper`),r(d,n,`trailHeadSwell`,0,3,.01,`head swell`),r(d,n,`trailSharp`,.1,6,.05,`cross falloff`),r(d,n,`trailGlowWidth`,1,12,.05,`halo width`),r(d,n,`trailGlowFalloff`,.2,8,.05,`halo falloff`),r(d,n,`trailGlowOpacity`,0,2,.01,`halo opacity`),r(d,n,`trailTear`,0,1,.01,`tearing`),r(d,n,`trailTearScale`,.1,20,.1,`puffs along it`),r(d,n,`trailTearSpeed`,-4,4,.01,`puff travel`),r(d,n,`trailTearBias`,0,1.5,.01,`where tearing starts`),r(d,n,`trailHeat`,0,4,.01,`heat`),r(d,n,`trailCoreSize`,.05,4,.01,`white core`),r(d,n,`trailCool`,.05,6,.05,`cooling with age`),r(d,n,`trailEndFade`,.01,.9,.01,`tail dissolve`),r(d,n,`trailFlicker`,0,1,.01,`gutter`),r(d,n,`trailFlickerSpeed`,1,120,1,`gutter rate`),r(d,n,`trailSoftFade`,.02,3,.01,`soft intersection`),r(d,n,`trailGlow`,0,8,.01,`glow`),r(d,n,`trailOpacity`,0,2,.01,`opacity`),d.addColor(n,`colorTrailCore`).name(`core`),d.addColor(n,`colorTrailFlame`).name(`flame`),d.addColor(n,`colorTrailEmber`).name(`ember`),d.addColor(n,`colorTrailSmoke`).name(`voids`);let f=t.addFolder(`The burn on the floor`);r(f,n,`fieldRadius`,.2,12,.05,`radius`),r(f,n,`fieldHeight`,0,.5,.005,`height off the floor`),r(f,n,`fieldFeather`,.02,1.5,.01,`edge fade`),r(f,n,`fieldTear`,0,.6,.005,`out of round`),r(f,n,`fieldChar`,0,1,.01,`char`),r(f,n,`fieldCharScale`,.05,6,.05,`char grain`),r(f,n,`fieldCharContrast`,.2,6,.05,`char contrast`),r(f,n,`fieldCrackScale`,.1,8,.05,`splits / metre`),r(f,n,`fieldCrackWidth`,.01,.6,.005,`split width`),r(f,n,`fieldCracks`,0,4,.01,`split brightness`),r(f,n,`fieldWarp`,0,3,.01,`warp`),r(f,n,`fieldCrawl`,-3,3,.01,`crust crawl`),r(f,n,`fieldEmbers`,0,4,.01,`embers`),r(f,n,`fieldEmberScale`,.5,20,.1,`embers / metre`),r(f,n,`fieldRing`,0,4,.01,`burning lip`),r(f,n,`fieldRingWidth`,.01,1,.01,`lip width`),r(f,n,`fieldSweep`,0,1,.01,`lip sweep`),r(f,n,`fieldSweepSpeed`,-2,2,.01,`sweep / sec`),r(f,n,`fieldFalloff`,.1,8,.05,`light falloff`),r(f,n,`fieldPulse`,0,1,.01,`breathing`),r(f,n,`fieldPulseSpeed`,.05,8,.05,`breathing rate`),r(f,n,`fieldOpacity`,0,2,.01,`opacity`),r(f,n,`fieldGlow`,0,8,.01,`glow`),f.addColor(n,`colorFieldChar`).name(`char`),f.addColor(n,`colorFieldCrack`).name(`splits`),f.addColor(n,`colorFieldEmber`).name(`embers`),f.addColor(n,`colorFieldRing`).name(`lip`);let p=t.addFolder(`Embers & smoke`);r(p,n,`emberRate`,0,900,1,`ember rate`),r(p,n,`emberSize`,.005,.4,.005,`ember size`),r(p,n,`emberSpeed`,0,12,.05,`ember speed`),r(p,n,`emberLifetime`,.1,8,.05,`ember lifetime`),r(p,n,`emberRise`,-3,8,.05,`ember rise`),r(p,n,`emberTurbulence`,0,3,.01,`ember turbulence`),r(p,n,`emberGlow`,0,4,.01,`ember glow`),r(p,n,`smokeRate`,0,300,1,`smoke rate`),r(p,n,`smokeSize`,.05,3,.01,`smoke size`),r(p,n,`smokeSpeed`,0,8,.05,`smoke speed`),r(p,n,`smokeLifetime`,.1,8,.05,`smoke lifetime`),r(p,n,`smokeRise`,-3,5,.05,`smoke rise`),r(p,n,`smokeTurbulence`,0,3,.01,`smoke turbulence`),r(p,n,`smokeGlow`,0,3,.01,`smoke glow`),e.gradient(p,n,`colorEmber`,`Ember colour`),e.gradient(p,n,`colorSmoke`,`Smoke colour`);let m=t.addFolder(`Scorches under the feet`);r(m,n,`groundRate`,0,20,.1,`scorches / sec`),r(m,n,`groundRadius`,.05,5,.05,`scorch radius`),r(m,n,`groundSpread`,0,5,.05,`scatter`),r(m,n,`groundLife`,.05,8,.05,`scorch lifetime`),r(m,n,`groundIntensity`,0,3,.01,`intensity`),m.addColor(n,`colorGround`).name(`burn`),m.addColor(n,`colorGroundEmber`).name(`embers`);let h=t.addFolder(`Dynamic light`);r(h,n,`lightIntensity`,0,60,.5,`intensity`),r(h,n,`lightRadius`,1,40,.5,`radius`),r(h,n,`lightHeight`,0,3,.01,`height`),r(h,n,`lightFlicker`,0,1,.01,`gutter`),r(h,n,`lightFlickerSpeed`,.5,40,.5,`gutter rate`),h.addColor(n,`lightColor`).name(`colour`);let g=t.addFolder(`Catch & burn out`);r(g,n,`burstEmbers`,0,800,1,`embers on ignition`),r(g,n,`burstSpread`,.05,3,.01,`ember release radius`),r(g,n,`ringRadius`,.5,20,.1,`shockwave radius`),r(g,n,`activateFlash`,0,2,.01,`flash on ignition`),r(g,n,`endFlash`,0,2,.01,`flash on burn out`),r(g,n,`endSmoke`,0,400,1,`smoke on burn out`),r(g,n,`activateShake`,0,4,.01,`shake on ignition`),r(g,n,`shakeDuration`,.05,3,.01,`shake duration`),r(g,n,`rumble`,0,.4,.001,`rumble while held`),g.addColor(n,`colorFlash`).name(`flash colour`)}_buildEnvironment(){let t=this.gui.addFolder(`Environment`),n=w.environment,r=e.range;r(t,n,`sunIntensity`,0,8,.01,`key intensity`),t.addColor(n,`sunColor`).name(`key colour`),r(t,n,`sunAzimuth`,0,Math.PI*2,.01,`key azimuth`),r(t,n,`sunElevation`,.05,1.5,.01,`key elevation`),r(t,n,`ambientIntensity`,0,3,.01,`ambient`),t.addColor(n,`ambientColor`).name(`ambient colour`),r(t,n,`hemiIntensity`,0,3,.01,`hemisphere`),r(t,n,`envIntensity`,0,3,.01,`env (IBL)`),r(t,n,`shadowRadius`,0,8,.05,`shadow softness`),r(t,n,`shadowBias`,-.01,.001,1e-4,`shadow bias`),r(t,n,`contactShadow`,0,1.5,.01,`contact shadow`);let i=t.addFolder(`Rim light`);r(i,n,`rimIntensity`,0,4,.01,`rim intensity`),i.addColor(n,`rimColor`).name(`rim colour`),r(i,n,`rimAzimuth`,0,Math.PI*2,.01,`rim azimuth`),r(i,n,`rimElevation`,.05,1.5,.01,`rim elevation`),i.addColor(n,`hemiSkyColor`).name(`hemi sky`),i.addColor(n,`hemiGroundColor`).name(`hemi bounce`);let a=t.addFolder(`Backdrop, fog & dust`);a.addColor(n,`backgroundColor`).name(`backdrop`),a.add(n,`fogEnabled`).name(`fog enabled`),a.addColor(n,`fogColor`).name(`fog colour`),r(a,n,`fogNear`,1,200,1,`fog near`),r(a,n,`fogFar`,10,400,1,`fog far`),r(a,n,`dustAmount`,0,3,.01,`floating dust`);let o=t.addFolder(`Stage floor`);o.add(n,`floorTexture`).name(`stone tile`),r(o,n,`floorTextureScale`,.5,24,.1,`tile size (m)`),r(o,n,`floorNormalScale`,0,3,.01,`relief strength`),r(o,n,`floorTexTint`,0,1,.01,`tint toward floor`),o.addColor(n,`floorColor`).name(`floor colour`),o.addColor(n,`floorTint`).name(`floor tint`),r(o,n,`floorRoughness`,.05,1,.01,`roughness`),r(o,n,`floorSheen`,0,1,.01,`sheen`),r(o,n,`floorPool`,0,1,.01,`light pool`)}_buildPost(){let t=this.gui.addFolder(`Post processing`),n=w.post,r=e.range;t.add(n,`enabled`).name(`enabled`),r(t,n,`exposure`,.1,3,.01,`exposure`),r(t,n,`bloomStrength`,0,3,.01,`bloom intensity`),r(t,n,`bloomRadius`,0,1.5,.01,`bloom radius`),r(t,n,`bloomThreshold`,0,2,.01,`bloom threshold`),r(t,n,`contrast`,.5,2,.01,`contrast`),r(t,n,`saturation`,0,2.5,.01,`saturation`),r(t,n,`temperature`,-.5,.5,.01,`temperature`),r(t,n,`lift`,-.2,.2,.005,`lift`),r(t,n,`gain`,.5,2,.01,`gain`),r(t,n,`vignette`,0,1.5,.01,`vignette`),r(t,n,`chromaticAberration`,0,3,.01,`chromatic aberration`),r(t,n,`grain`,0,.2,.001,`film grain`),r(t,n,`distortion`,0,.2,.001,`screen warp`),r(t,n,`flashStrength`,0,2,.01,`impact flash`)}_buildCamera(){let t=this.gui.addFolder(`Camera`),n=w.camera,r=e.range;r(t,n,`distance`,1,40,.1,`distance`).listen(),r(t,n,`minDistance`,1,20,.1,`min distance`),r(t,n,`maxDistance`,4,40,.1,`max distance`),r(t,n,`zoomSpeed`,.1,3,.01,`zoom speed`),r(t,n,`fov`,20,90,.5,`field of view`),r(t,n,`targetHeight`,0,4,.01,`target height`),r(t,n,`minPolar`,.05,1.5,.01,`min pitch`),r(t,n,`maxPolar`,.2,1.55,.01,`max pitch`),r(t,n,`damping`,.001,.5,.001,`follow damping`),r(t,n,`autoFrame`,0,1,.01,`auto framing`),t.add({clear:()=>this.hooks.onClear?.()},`clear`).name(`Clear effects (C)`)}_buildCharacter(){let t=this.gui.addFolder(`Character`),n=w.character,r=e.range;r(t,w.global,`animationSpeed`,.1,3,.01,`playback rate`).listen();let i=t.addFolder(`Casting`);r(i,n,`castBlendIn`,.01,1,.01,`blend into cast`),r(i,n,`castBlendOut`,.01,1.5,.01,`blend back to idle`),i.add(n,`turnToAim`).name(`turn to aim`),r(i,n,`turnRate`,1e-6,.02,1e-6,`turn follow`);let a=t.addFolder(`Lunge`);r(a,n,`castLean`,0,1.2,.01,`lunge lean`),r(a,n,`castRecoil`,0,.8,.005,`lunge recoil`),r(a,n,`castSettle`,.2,8,.05,`lunge settle`)}dispose(){this.gui.destroy()}},Ti=Object.freeze({CORE:0,GLOW:1}),Ei=`
  #define PI  3.141592653589793
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uStrength;

  uniform vec3  uBase;
  uniform vec3  uRight;
  uniform vec3  uForward;
  uniform float uHeight;
  uniform float uRadius;
  uniform float uDepth;
  uniform float uLow;
  uniform float uHigh;
  uniform float uProfile;

  uniform float uRate;
  uniform float uLife;
  uniform float uSpan;
  uniform float uSweep;
  uniform float uEscape;
  uniform float uReach;
  uniform float uBow;

  uniform float uJitter;
  uniform float uJitterScale;
  uniform float uOctaves;
  uniform float uJitterFalloff;
  uniform float uCrawl;
  uniform float uPinch;

  uniform float uWidth;
  uniform float uWidthScale;
  uniform float uTaper;
  uniform float uCoreWidth;
  uniform float uStrandFlash;
  uniform float uFlickerSpeed;

  attribute float aStrand;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vLive;
  varying float vFlash;
  varying float vViewZ;

  ${O}

  /** Value noise with a *linear* ramp: piecewise-linear output, sharp corners. */
  float vnoise(float x, float seed) {
    float i = floor(x);
    float f = x - i;
    return mix(hash11(i + seed), hash11(i + 1.0 + seed), f) * 2.0 - 1.0;
  }

  /** Octaves of it, in the plane perpendicular to the arc. */
  vec2 kink(float t, float seed, float span) {
    vec2 o = vec2(0.0);
    float amp = 1.0;
    float freq = max(uJitterScale, 0.01) * span;
    float scroll = uTime * uCrawl;

    for (int i = 0; i < 5; i++) {
      float on = step(float(i), uOctaves - 1.0);
      o.x += on * amp * vnoise(t * freq + scroll, seed + 13.0 * float(i));
      o.y += on * amp * vnoise(t * freq + scroll * 1.17, seed + 71.3 + 13.0 * float(i));
      amp *= uJitterFalloff;
      freq *= 2.0;
      scroll *= 1.63;
    }
    return o;
  }

  /**
   * A point on the body.
   * @param h  0..1 up the body   @param a  radians around it
   * @param outward  metres out from the surface (0 = on it)
   */
  vec3 bodyPoint(float h, float a, float outward) {
    // Widest at the waist, narrow at the ankles and the head — enough of a
    // silhouette that arcs gather where the body is, and cheap enough to be one
    // sine. uProfile flattens it back to a cylinder.
    float shape = 0.42 + 0.72 * sin(clamp(h, 0.0, 1.0) * PI);
    float r = uRadius * mix(1.0, shape, clamp(uProfile, 0.0, 1.0)) + outward;
    return uBase
      + vec3(0.0, h * uHeight, 0.0)
      + uRight * (cos(a) * r)
      + uForward * (sin(a) * r * uDepth);
  }

  vec3 arcPoint(float t, vec3 p0, vec3 p1, vec3 bow, float seed, vec3 n1, vec3 n2, float span) {
    vec3 axis = mix(p0, p1, t) + bow * sin(t * PI);
    // Both ends are pinned: an arc has to actually touch the body it leaves.
    float pinch = max(uPinch, 1e-3);
    float ends = smoothstep(0.0, pinch, t) * smoothstep(0.0, pinch, 1.0 - t);
    vec2 offset = kink(t, seed, span) * uJitter * ends;
    return axis + n1 * offset.x + n2 * offset.y;
  }

  void main() {
    float t = position.x;
    float side = position.y;
    vT = t;
    vSide = side;

    /* ---- this arc's own clock ---- */
    float phase = hash11(aStrand * 3.71 + uSeed * 0.13);
    float cycle = uTime * max(uRate, 0.01) + phase;
    float strike = floor(cycle);
    float k = fract(cycle);
    float seed = hash11(aStrand * 7.13 + strike * 3.77 + uSeed) * 97.0;

    // Lit for the front of its cycle: on hard, off soft. Lightning arrives.
    float life = clamp(uLife, 0.02, 1.0);
    vLive = smoothstep(0.0, 0.06 * life, k) * (1.0 - smoothstep(life * 0.4, life, k));

    /* ---- where it is struck from, and to ---- */
    float h0 = mix(uLow, uHigh, hash11(seed + 1.7));
    float a0 = hash11(seed + 2.3) * TAU;
    float escape = step(hash11(seed + 3.1), clamp(uEscape, 0.0, 1.0));

    float h1 = clamp(h0 + (hash11(seed + 4.9) - 0.5) * 2.0 * uSpan + escape * 0.2, -0.05, 1.3);
    float a1 = a0 + (hash11(seed + 5.5) - 0.5) * 2.0 * uSweep;
    float out1 = escape * uReach * (0.35 + 0.65 * hash11(seed + 6.2));

    vec3 p0 = bodyPoint(h0, a0, 0.0);
    vec3 p1 = bodyPoint(h1, a1, out1);

    /* ---- the frame the kinks and the bow live in ---- */
    float hm = (h0 + h1) * 0.5;
    vec3 mid = bodyPoint(hm, (a0 + a1) * 0.5, 0.0);
    vec3 spine = uBase + vec3(0.0, hm * uHeight, 0.0);
    vec3 radial = mid - spine;
    radial = length(radial) > 1e-4 ? normalize(radial) : uRight;

    vec3 delta = p1 - p0;
    float span = max(length(delta), 0.01);
    vec3 dir = delta / span;
    vec3 n1 = radial - dir * dot(radial, dir);
    n1 = length(n1) > 1e-4 ? normalize(n1) : normalize(cross(dir, vec3(0.0, 1.0, 0.0)));
    vec3 n2 = normalize(cross(dir, n1));

    // Off the skin at mid-span, and further out for the ones that are leaving.
    vec3 bow = radial * uBow * (1.0 + escape * 1.6);

    vec3 here = arcPoint(t, p0, p1, bow, seed, n1, n2, span);

    // Tangent by finite difference, mirrored at the far end.
    float step_ = 0.03;
    float ahead = t + step_;
    float flip = 1.0;
    if (ahead > 1.0) { ahead = t - step_; flip = -1.0; }
    vec3 next = arcPoint(ahead, p0, p1, bow, seed, n1, n2, span);
    vec3 tangent = (next - here) * flip;
    tangent = length(tangent) > 1e-5 ? normalize(tangent) : dir;

    /* ---- turn the ribbon to face the camera ---- */
    vec3 toCamera = normalize(cameraPosition - here);
    vec3 binormal = cross(tangent, toCamera);
    float bl = length(binormal);
    binormal = bl > 1e-4 ? binormal / bl : n1;

    /* ---- width ---- */
    float flash = mix(1.0, hash11(floor(uTime * uFlickerSpeed) + aStrand * 3.7 + uSeed), uStrandFlash);
    vFlash = flash;
    // Per-arc thickness, and the same roll dims it in the fragment: some strikes
    // are the spine of the discharge, most are hairs off it.
    vStrand = hash11(seed + 8.4);

    // Tapered to nothing at both ends rather than cut off — an arc has no butt.
    float taper = pow(max(sin(t * PI), 0.0), max(uTaper, 0.01));
    float halfWidth = uWidth * uWidthScale * taper;
    halfWidth *= mix(uCoreWidth, 1.0, vStrand);
    halfWidth *= flash * vLive * uStrength;

    // World space throughout: the group is an identity transform.
    vec4 mv = viewMatrix * vec4(here + binormal * side * halfWidth, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Di=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uStrength;
  uniform float uCoreSharp;
  uniform float uGlowFalloff;
  uniform float uBranchDim;
  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform float uPassOpacity;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uSoftFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorInner;
  uniform vec3  uColorOuter;
  uniform vec3  uColorHalo;

  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vLive;
  varying float vFlash;
  varying float vViewZ;

  ${O}
  ${F}

  void main() {
    if (vLive <= 0.002) discard;

    float v = clamp(abs(vSide), 0.0, 1.0);

    #ifdef ARC_GLOW
      float profile = pow(1.0 - v, max(uGlowFalloff, 0.05));
      vec3 color = mix(uColorHalo, uColorOuter, profile);
    #else
      float profile = pow(1.0 - v, max(uCoreSharp, 0.05));
      vec3 color = mix(uColorOuter, uColorInner, smoothstep(0.0, 0.5, profile));
      color = mix(color, uColorCore, smoothstep(0.45, 1.0, profile));
    #endif

    float alpha = profile;
    float flicker = 1.0 - uFlicker * hash11(floor(uTime * uFlickerSpeed) + uSeed);

    alpha *= vLive * flicker * vFlash * uStrength * uPassOpacity * uOpacity;
    alpha *= mix(1.0, clamp(uBranchDim, 0.0, 1.0), vStrand);

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function Oi(e=Ti.CORE){let t=e===Ti.GLOW,n=new o({defines:t?{ARC_GLOW:``}:{},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uSeed:{value:0},uStrength:{value:0},uBase:{value:new l},uRight:{value:new l(1,0,0)},uForward:{value:new l(0,0,1)},uHeight:{value:1.8},uRadius:{value:.4},uDepth:{value:.62},uLow:{value:.04},uHigh:{value:1.02},uProfile:{value:1},uRate:{value:3},uLife:{value:.5},uSpan:{value:.3},uSweep:{value:1.6},uEscape:{value:.34},uReach:{value:.9},uBow:{value:.16},uJitter:{value:.09},uJitterScale:{value:5},uOctaves:{value:4},uJitterFalloff:{value:.55},uCrawl:{value:2.4},uPinch:{value:.18},uWidth:{value:.022},uWidthScale:{value:t?6:1},uTaper:{value:.55},uCoreWidth:{value:1.5},uCoreSharp:{value:3.4},uGlowFalloff:{value:2.4},uPassOpacity:{value:t?.4:1},uBranchDim:{value:.7},uSoftFade:{value:.35},uFlicker:{value:.32},uFlickerSpeed:{value:30},uStrandFlash:{value:.45},uOpacity:{value:1},uGlow:{value:2.2},uColorCore:{value:new c(1,1,1)},uColorInner:{value:new c(.78,.92,1)},uColorOuter:{value:new c(.22,.62,1)},uColorHalo:{value:new c(.04,.24,.78)}}),vertexShader:Ei,fragmentShader:Di});return n.userData.sync=e=>{let r=w.boost,i=w.global,a=n.uniforms;a.uBase.value.copy(e.base),a.uRight.value.copy(e.right),a.uForward.value.copy(e.forward),a.uHeight.value=e.height,a.uStrength.value=e.strength,a.uSeed.value=e.seed,a.uRadius.value=r.bodyRadius,a.uDepth.value=r.bodyDepth,a.uLow.value=r.bodyLow,a.uHigh.value=r.bodyHigh,a.uProfile.value=r.bodyProfile,a.uRate.value=r.arcRate,a.uLife.value=r.arcLife,a.uSpan.value=r.arcSpan,a.uSweep.value=r.arcSweep,a.uEscape.value=r.arcEscape,a.uReach.value=r.arcReach,a.uBow.value=r.arcBow,a.uJitter.value=r.arcJitter*i.randomness*i.noiseStrength,a.uJitterScale.value=r.arcJitterScale*i.noiseFrequency,a.uOctaves.value=Math.round(r.arcOctaves),a.uJitterFalloff.value=r.arcJitterFalloff,a.uCrawl.value=r.arcCrawl*i.noiseSpeed,a.uPinch.value=r.arcPinch,a.uWidth.value=r.arcWidth,a.uTaper.value=r.arcTaper,a.uCoreWidth.value=r.arcCoreWidth,a.uCoreSharp.value=r.arcCoreSharp,a.uGlowFalloff.value=r.arcGlowFalloff,a.uWidthScale.value=t?r.arcGlowWidth:1,a.uPassOpacity.value=t?r.arcGlowOpacity:1,a.uSoftFade.value=r.arcSoftFade,a.uFlicker.value=r.arcFlicker,a.uFlickerSpeed.value=r.arcFlickerSpeed,a.uStrandFlash.value=r.arcStrandFlash,a.uOpacity.value=r.arcOpacity*i.opacity,a.uGlow.value=r.arcGlow,a.uColorCore.value.copy(E(r.colorArcCore)),a.uColorInner.value.copy(E(r.colorArcInner)),a.uColorOuter.value.copy(E(r.colorArcOuter)),a.uColorHalo.value.copy(E(r.colorArcHalo))},n}var ki=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ai=`
  uniform float uTime;
  uniform float uQuadSize;    // metres the quad covers, edge to edge
  uniform float uRadius;      // crater radius, metres
  uniform float uEdge;        // width of the torn lip, metres
  uniform float uEdgeGlow;
  uniform float uTear;        // how far out of round the boundary is dragged

  uniform float uDark;        // opacity of the crust — the actual darkness
  uniform float uDarkScale;
  uniform float uDarkContrast;
  uniform float uPlateScale;  // shards per metre
  uniform float uPlateTone;   // how differently one shard is toned from the next
  uniform float uSeamWidth;
  uniform float uSeams;

  uniform float uVeins;       // filaments crawling over the shards
  uniform float uVeinScale;
  uniform float uWarp;
  uniform float uCrawl;
  uniform float uEmbers;
  uniform float uEmberScale;
  uniform float uFalloff;     // how the light dies toward the lip
  uniform float uPulse;
  uniform float uPulseSpeed;

  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uGlow;
  uniform vec3  uColorCrust;
  uniform vec3  uColorPlate;
  uniform vec3  uColorSeam;
  uniform vec3  uColorEmber;

  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}

  #define TAU 6.28318530718

  /**
   * Voronoi measured to the *edge* between the two nearest cells, not to the
   * nearest cell point. x is that distance (0 on a seam), y the cell id.
   *
   * The lib's voronoi2 returns F1, whose zero set is the cell *centres* — fine
   * for scattering, useless for cracks. This is the standard two-pass version:
   * find the closest point, then measure every neighbour against the plane
   * halfway between it and that one.
   */
  vec2 plates(vec2 p) {
    vec2 n = floor(p);
    vec2 f = p - n;

    vec2 best = vec2(0.0);
    vec2 bestPoint = vec2(0.0);
    float bestDist = 8.0;
    float id = 0.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < bestDist) {
          bestDist = d;
          best = g;
          bestPoint = r;
          id = hash11(dot(n + g, vec2(31.7, 57.1)));
        }
      }
    }

    float edge = 8.0;
    for (int j = -2; j <= 2; j++) {
      for (int i = -2; i <= 2; i++) {
        vec2 g = best + vec2(float(i), float(j));
        vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
        vec2 r = g + o - f;
        vec2 delta = r - bestPoint;
        float len = dot(delta, delta);
        if (len > 1e-5) {
          edge = min(edge, dot(0.5 * (bestPoint + r), normalize(delta)));
        }
      }
    }
    return vec2(edge, id);
  }

  void main() {
    /* ---- uv → metres, measured from the centre of the crater ---- */
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float d = length(p);

    /* ---- the boundary, dragged out of round ---- */
    vec2  bearing = d > 1e-4 ? p / d : vec2(1.0, 0.0);
    float torn  = 1.0 + uTear * snoise(vec3(bearing * 2.6, uSeed * 6.0));
    float rim   = max(0.05, uRadius * torn);

    float aa = fwidth(d) + 0.01;
    if (d > rim + aa * 3.0) discard;

    float inside = smoothstep(rim + aa, rim - max(uEdge, aa), d);
    if (inside < 0.004) discard;
    float radial = clamp(d / rim, 0.0, 1.0);

    /* ---- the shattered crust ---- */
    vec2  cell  = plates(p * uPlateScale + uSeed * 20.0);
    float tone  = mix(1.0 - uPlateTone, 1.0, cell.y);
    float grain = fbm4(vec3(p * uDarkScale, uSeed * 3.0)) * 0.5 + 0.5;
    float crust = pow(clamp(grain, 0.0, 1.0), max(uDarkContrast, 0.05));

    // Deepest in the middle and lifting toward the lip: a hole has a floor
    // somewhere, and shading it flat reads as a sticker.
    vec3 dark = mix(uColorCrust, uColorPlate, crust * tone);
    float crustAlpha = uDark * inside * mix(1.0, 0.72, radial);

    /* ---- the charge in the seams ---- */
    float seam = smoothstep(uSeamWidth, 0.0, cell.x) * uSeams;

    float warp = fbm3(vec3(p * 0.55, uTime * 0.12 + uSeed)) * uWarp;
    float fil  = ridged(vec3(p * uVeinScale + warp, uSeed * 11.0 - uTime * uCrawl), 4);
    float veins = smoothstep(0.66, 0.97, fil) * uVeins;

    float embers = pow(max(0.0, snoise(vec3(p * uEmberScale, uSeed * 9.0 + uTime * 1.4))), 7.0) *
                   uEmbers;

    // The lip is where the floor is still tearing, so it stays the hottest line
    // on the ground however far the light inside has died back.
    float lip = smoothstep(max(uEdge, aa), 0.0, abs(d - rim)) * uEdgeGlow;

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float weight  = pow(1.0 - radial * 0.75, max(uFalloff, 0.05));
    float light   = ((seam + veins) * weight + embers) * inside * breathe + lip * inside;

    float alpha = clamp(max(crustAlpha, light), 0.0, 1.0) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    vec3 color = dark + (uColorSeam * (seam + veins) * weight + uColorEmber * (embers + lip)) *
                        uGlow * uGlobalGlow * breathe;

    gl_FragColor = vec4(color, alpha);
  }
`;function ji(){let e=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:D({uQuadSize:{value:6},uRadius:{value:2.2},uEdge:{value:.22},uEdgeGlow:{value:1.1},uTear:{value:.16},uDark:{value:.92},uDarkScale:{value:1.6},uDarkContrast:{value:1.5},uPlateScale:{value:1.5},uPlateTone:{value:.6},uSeamWidth:{value:.06},uSeams:{value:1.2},uVeins:{value:.7},uVeinScale:{value:1.8},uWarp:{value:.5},uCrawl:{value:.5},uEmbers:{value:.8},uEmberScale:{value:5},uFalloff:{value:1.1},uPulse:{value:.18},uPulseSpeed:{value:1.6},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uGlow:{value:2.4},uColorCrust:{value:new c(.01,.02,.04)},uColorPlate:{value:new c(.05,.09,.15)},uColorSeam:{value:new c(.23,.63,1)},uColorEmber:{value:new c(.79,.93,1)}}),vertexShader:ki,fragmentShader:Ai});return e.userData.sync=t=>{let n=w.boost,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uEdge.value=n.fieldEdge,i.uEdgeGlow.value=n.fieldEdgeGlow*r.shaderIntensity,i.uTear.value=n.fieldTear*r.randomness,i.uDark.value=n.fieldDark,i.uDarkScale.value=n.fieldDarkScale*r.noiseFrequency,i.uDarkContrast.value=n.fieldDarkContrast,i.uPlateScale.value=n.fieldPlateScale*r.noiseFrequency,i.uPlateTone.value=n.fieldPlateTone,i.uSeamWidth.value=n.fieldSeamWidth,i.uSeams.value=n.fieldSeams*r.shaderIntensity,i.uVeins.value=n.fieldVeins*r.shaderIntensity,i.uVeinScale.value=n.fieldVeinScale*r.noiseFrequency,i.uWarp.value=n.fieldWarp*r.noiseStrength,i.uCrawl.value=n.fieldCrawl*r.noiseSpeed,i.uEmbers.value=n.fieldEmbers*r.shaderIntensity,i.uEmberScale.value=n.fieldEmberScale*r.noiseFrequency,i.uFalloff.value=n.fieldFalloff,i.uPulse.value=n.fieldPulse,i.uPulseSpeed.value=n.fieldPulseSpeed,i.uOpacity.value=n.fieldOpacity*r.opacity,i.uGlow.value=n.fieldGlow*r.glow,i.uColorCrust.value.copy(E(n.colorFieldCrust)),i.uColorPlate.value.copy(E(n.colorFieldPlate)),i.uColorSeam.value.copy(E(n.colorFieldSeam)),i.uColorEmber.value.copy(E(n.colorFieldEmber))},e}var Mi=Object.freeze({CORE:0,GLOW:1}),Ni=Object.freeze({RING:0,UPRIGHT:1}),Pi=`
  #define PI  3.141592653589793
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uStrength;

  uniform vec3  uBase;
  uniform float uRadius;
  uniform float uCount;

  uniform float uRate;
  uniform float uLife;

  uniform float uInner;
  uniform float uOuter;
  uniform float uLift;
  uniform float uSweep;
  uniform float uWobble;
  uniform float uWobbleScale;
  uniform float uRipple;
  uniform float uWrithe;

  uniform float uHeight;
  uniform float uCross;
  uniform float uSpan;
  uniform float uSpread;
  uniform float uLean;

  uniform float uJitter;
  uniform float uJitterScale;
  uniform float uOctaves;
  uniform float uJitterFalloff;
  uniform float uCrawl;
  uniform float uPinch;

  uniform float uWidth;
  uniform float uWidthScale;
  uniform float uTaper;
  uniform float uCoreWidth;
  uniform float uStrandFlash;
  uniform float uFlickerSpeed;

  attribute float aStrand;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vLive;
  varying float vFlash;
  varying float vViewZ;

  ${O}

  /** Value noise with a linear ramp — piecewise-linear, sharp corners. */
  float vnoise(float x, float seed) {
    float i = floor(x);
    float f = x - i;
    return mix(hash11(i + seed), hash11(i + 1.0 + seed), f) * 2.0 - 1.0;
  }

  /** Octaves of it, in the plane perpendicular to the filament. */
  vec2 kink(float t, float seed, float span) {
    vec2 o = vec2(0.0);
    float amp = 1.0;
    float freq = max(uJitterScale, 0.01) * span;
    float scroll = uTime * uCrawl;

    for (int i = 0; i < 5; i++) {
      float on = step(float(i), uOctaves - 1.0);
      o.x += on * amp * vnoise(t * freq + scroll, seed + 13.0 * float(i));
      o.y += on * amp * vnoise(t * freq + scroll * 1.17, seed + 71.3 + 13.0 * float(i));
      amp *= uJitterFalloff;
      freq *= 2.0;
      scroll *= 1.63;
    }
    return o;
  }

  /** A point on the floor of the crater, at bearing a and radius r. */
  vec3 groundPoint(float a, float r, float y) {
    return uBase + vec3(cos(a) * r, y, sin(a) * r);
  }

  #ifdef COIL_UPRIGHT
  /* ---- struck off the rim, arching over or climbing away ---- */
  vec3 axisPoint(float t, vec3 p0, vec3 p1, vec3 bow) {
    return mix(p0, p1, t) + bow * sin(t * PI);
  }
  #else
  /* ---- lying flat, running around the crater ---- */
  vec3 ringPoint(float t, float a0, float cover, float r0, float y0, float seed) {
    float a = a0 + t * TAU * cover;
    vec2 bearing = vec2(cos(a), sin(a));

    // Sampled on the bearing, so a lobe belongs to a patch of ground rather
    // than to a position along the ribbon. Two octaves: one that owns the
    // silhouette, one that roughens it.
    float drift = uTime * uWrithe + seed;
    float w = snoise(vec3(bearing * uWobbleScale, drift)) +
              0.45 * snoise(vec3(bearing * uWobbleScale * 2.3, drift * 1.31 + 11.0));
    float r = max(0.02, r0 + w * uWobble);

    float lift = uRipple * snoise(vec3(bearing * uWobbleScale * 1.7, drift * 0.83 + 31.0));
    return groundPoint(a, r, y0 + lift);
  }
  #endif

  void main() {
    float t = position.x;
    float side = position.y;
    vT = t;
    vSide = side;

    /* ---- this filament's own clock ---- */
    float phase = hash11(aStrand * 3.71 + uSeed * 0.13);
    float cycle = uTime * max(uRate, 0.01) + phase;
    float strike = floor(cycle);
    float k = fract(cycle);
    float seed = hash11(aStrand * 7.13 + strike * 3.77 + uSeed) * 97.0;

    float life = clamp(uLife, 0.02, 1.0);
    vLive = smoothstep(0.0, 0.06 * life, k) * (1.0 - smoothstep(life * 0.4, life, k));

    // Slot 0..1 across the *live* count, so thinning the coil in the editor
    // re-spaces what is left instead of leaving gaps where instances were.
    float slot = (aStrand + 0.5) / max(uCount, 1.0);

    vec3 here;
    vec3 next;
    float span;

    #ifdef COIL_UPRIGHT
      /* ---- where it is struck from, and to ---- */
      float a0 = slot * TAU + (hash11(seed + 1.3) - 0.5) * TAU / max(uCount, 1.0);
      float r0 = uRadius * mix(0.82, 1.02, hash11(seed + 2.1));
      vec3 p0 = groundPoint(a0, r0, 0.0);

      float crosses = step(hash11(seed + 3.3), clamp(uCross, 0.0, 1.0));
      // Signed, but never small: an arch that lands where it took off is a
      // hairpin, not an arch, and half of a uniform roll is close to zero.
      float turn = hash11(seed + 4.7) * 2.0 - 1.0;
      float bearing = (turn >= 0.0 ? 1.0 : -1.0) * mix(0.4, 1.0, abs(turn));
      float a1 = a0 + bearing * mix(uSpread, uSpan, crosses);
      float r1 = uRadius * mix(0.82, 1.02, hash11(seed + 5.9));
      float y1 = (1.0 - crosses) * uHeight * mix(0.45, 1.0, hash11(seed + 6.5));
      vec3 p1 = groundPoint(a1, r1, y1);

      vec3 radial = normalize(vec3(cos(a0), 0.0, sin(a0)));
      // A crosser is an arch and carries its bow up; a climber is a spike and
      // carries it outward, so the crown leans away from the body.
      vec3 bow = mix(
        radial * uLean * mix(0.4, 1.0, hash11(seed + 7.7)),
        vec3(0.0, uHeight * mix(0.7, 1.15, hash11(seed + 8.3)), 0.0),
        crosses
      );

      vec3 axis = axisPoint(t, p0, p1, bow);
      span = max(length(p1 - p0) + length(bow), 0.05);
    #else
      // Radius from the slot so the rings stay spread across the crater, height
      // from the dice so the stack is shuffled rather than a funnel.
      float r0 = uRadius * mix(uInner, uOuter, slot) * mix(0.94, 1.06, hash11(seed + 1.9));
      // Never quite on the floor: a ribbon seated at y = 0 is half-eaten by
      // the depth test the moment the camera drops toward the ground.
      float y0 = uLift * mix(0.12, 1.0, hash11(seed + 4.3));
      float a0 = hash11(seed + 2.7) * TAU;
      float cover = clamp(uSweep, 0.02, 1.0) * mix(0.75, 1.0, hash11(seed + 3.5));

      vec3 axis = ringPoint(t, a0, cover, r0, y0, seed);
      span = max(TAU * cover * r0, 0.05);
    #endif

    /* ---- the same curve a hair further along, for the tangent ---- */
    float step_ = 0.03;
    float ahead = t + step_;
    float flip = 1.0;
    if (ahead > 1.0) { ahead = t - step_; flip = -1.0; }

    #ifdef COIL_UPRIGHT
      vec3 axisNext = axisPoint(ahead, p0, p1, bow);
    #else
      vec3 axisNext = ringPoint(ahead, a0, cover, r0, y0, seed);
    #endif

    vec3 dir = axisNext - axis;
    dir = length(dir) > 1e-5 ? normalize(dir * flip) : vec3(0.0, 1.0, 0.0);

    // The frame the kinks live in: up-ish and sideways, both perpendicular to
    // the run of the filament.
    vec3 n1 = vec3(0.0, 1.0, 0.0) - dir * dot(vec3(0.0, 1.0, 0.0), dir);
    n1 = length(n1) > 1e-4 ? normalize(n1) : normalize(cross(dir, vec3(1.0, 0.0, 0.0)));
    vec3 n2 = normalize(cross(dir, n1));

    // Both ends pinned: a filament has to touch what it is struck between.
    float pinch = max(uPinch, 1e-3);
    float ends = smoothstep(0.0, pinch, t) * smoothstep(0.0, pinch, 1.0 - t);
    vec2 offset = kink(t, seed, span) * uJitter * ends;
    here = axis + n1 * offset.x + n2 * offset.y;

    vec2 offsetNext = kink(ahead, seed, span) * uJitter *
                      smoothstep(0.0, pinch, ahead) * smoothstep(0.0, pinch, 1.0 - ahead);
    next = axisNext + n1 * offsetNext.x + n2 * offsetNext.y;

    vec3 tangent = (next - here) * flip;
    tangent = length(tangent) > 1e-5 ? normalize(tangent) : dir;

    /* ---- turn the ribbon to face the camera ---- */
    vec3 toCamera = normalize(cameraPosition - here);
    vec3 binormal = cross(tangent, toCamera);
    float bl = length(binormal);
    binormal = bl > 1e-4 ? binormal / bl : n1;

    /* ---- width ---- */
    float flash = mix(1.0, hash11(floor(uTime * uFlickerSpeed) + aStrand * 3.7 + uSeed), uStrandFlash);
    vFlash = flash;
    vStrand = hash11(seed + 8.4);

    float taper = pow(max(sin(t * PI), 0.0), max(uTaper, 0.01));
    float halfWidth = uWidth * uWidthScale * taper;
    halfWidth *= mix(uCoreWidth, 1.0, vStrand);
    halfWidth *= flash * vLive * uStrength;

    vec4 mv = viewMatrix * vec4(here + binormal * side * halfWidth, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Fi=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uStrength;
  uniform float uCoreSharp;
  uniform float uGlowFalloff;
  uniform float uBranchDim;
  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform float uPassOpacity;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uSoftFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorInner;
  uniform vec3  uColorOuter;
  uniform vec3  uColorHalo;

  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vLive;
  varying float vFlash;
  varying float vViewZ;

  ${O}
  ${F}

  void main() {
    if (vLive <= 0.002) discard;

    float v = clamp(abs(vSide), 0.0, 1.0);

    #ifdef COIL_GLOW
      float profile = pow(1.0 - v, max(uGlowFalloff, 0.05));
      vec3 color = mix(uColorHalo, uColorOuter, profile);
    #else
      float profile = pow(1.0 - v, max(uCoreSharp, 0.05));
      vec3 color = mix(uColorOuter, uColorInner, smoothstep(0.0, 0.5, profile));
      color = mix(color, uColorCore, smoothstep(0.45, 1.0, profile));
    #endif

    float alpha = profile;
    float flicker = 1.0 - uFlicker * hash11(floor(uTime * uFlickerSpeed) + uSeed);

    alpha *= vLive * flicker * vFlash * uStrength * uPassOpacity * uOpacity;
    alpha *= mix(1.0, clamp(uBranchDim, 0.0, 1.0), vStrand);

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function Ii(e=Mi.CORE,t=Ni.RING){let n=e===Mi.GLOW,r=t===Ni.UPRIGHT,i={};n&&(i.COIL_GLOW=``),r&&(i.COIL_UPRIGHT=``);let a=new o({defines:i,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uSeed:{value:0},uStrength:{value:0},uBase:{value:new l},uRadius:{value:2.2},uCount:{value:6},uRate:{value:1.6},uLife:{value:.85},uInner:{value:.34},uOuter:{value:1},uLift:{value:.7},uSweep:{value:.75},uWobble:{value:.2},uWobbleScale:{value:2.2},uRipple:{value:.12},uWrithe:{value:.35},uHeight:{value:1.7},uCross:{value:.25},uSpan:{value:1.7},uSpread:{value:.3},uLean:{value:.3},uJitter:{value:.09},uJitterScale:{value:3},uOctaves:{value:4},uJitterFalloff:{value:.55},uCrawl:{value:2.4},uPinch:{value:.18},uWidth:{value:.018},uWidthScale:{value:n?6:1},uTaper:{value:.6},uCoreWidth:{value:1.5},uCoreSharp:{value:3.4},uGlowFalloff:{value:2.4},uPassOpacity:{value:n?.4:1},uBranchDim:{value:.7},uSoftFade:{value:.35},uFlicker:{value:.3},uFlickerSpeed:{value:30},uStrandFlash:{value:.4},uOpacity:{value:1},uGlow:{value:2.6},uColorCore:{value:new c(1,1,1)},uColorInner:{value:new c(.78,.92,1)},uColorOuter:{value:new c(.22,.62,1)},uColorHalo:{value:new c(.04,.24,.78)}}),vertexShader:Pi,fragmentShader:Fi});return a.userData.sync=e=>{let t=w.boost,i=w.global,o=a.uniforms;o.uBase.value.copy(e.base),o.uRadius.value=e.radius,o.uStrength.value=e.strength,o.uSeed.value=e.seed+(r?37:0),o.uCount.value=e.count,o.uRate.value=r?t.spireRate:t.ringRate,o.uLife.value=r?t.spireLife:t.ringLife,o.uInner.value=t.ringInner,o.uOuter.value=t.ringOuter,o.uLift.value=t.ringLift,o.uSweep.value=t.ringSweep,o.uWobble.value=t.ringWobble*i.noiseStrength,o.uWobbleScale.value=t.ringWobbleScale*i.noiseFrequency,o.uRipple.value=t.ringRipple*i.noiseStrength,o.uWrithe.value=t.ringWrithe*i.noiseSpeed,o.uHeight.value=t.spireHeight,o.uCross.value=t.spireCross,o.uSpan.value=t.spireSpan,o.uSpread.value=t.spireSpread,o.uLean.value=t.spireLean,o.uJitter.value=t.coilJitter*i.randomness*i.noiseStrength,o.uJitterScale.value=t.coilJitterScale*i.noiseFrequency,o.uOctaves.value=Math.round(t.coilOctaves),o.uJitterFalloff.value=t.coilJitterFalloff,o.uCrawl.value=t.coilCrawl*i.noiseSpeed,o.uPinch.value=t.coilPinch,o.uWidth.value=r?t.spireWidth:t.ringWidth,o.uWidthScale.value=n?t.coilGlowWidth:1,o.uPassOpacity.value=n?t.coilGlowOpacity:1,o.uTaper.value=t.coilTaper,o.uCoreWidth.value=t.coilCoreWidth,o.uCoreSharp.value=t.coilCoreSharp,o.uGlowFalloff.value=t.coilGlowFalloff,o.uSoftFade.value=t.coilSoftFade,o.uFlicker.value=t.coilFlicker,o.uFlickerSpeed.value=t.coilFlickerSpeed,o.uStrandFlash.value=t.coilStrandFlash,o.uOpacity.value=t.coilOpacity*i.opacity,o.uGlow.value=t.coilGlow,o.uColorCore.value.copy(E(t.colorCoilCore)),o.uColorInner.value.copy(E(t.colorCoilInner)),o.uColorOuter.value.copy(E(t.colorCoilOuter)),o.uColorHalo.value.copy(E(t.colorCoilHalo))},a}var Li=32,Ri=48,zi=16,Bi=32,Vi=160,Hi=56,Y={},Ui=new l,Wi=new l,Gi=new c,Ki=class{constructor(e){this.ctx=e,this.character=e.character,this.group=new y,this.group.name=`ElectricBoost`,this.group.layers.set(k.VFX),this.group.matrixAutoUpdate=!1,this.group.visible=!1,e.scene.add(this.group),this.active=!1,this.age=0,this.cooldown=0,this.strength=0,this._seed=0,this._arcCount=1,this._ringCount=0,this._spireCount=0,this._light=null,this._lightBoost=0,this._createArcs(),this._createGround(),this._createParticles(),this._state={base:new l,right:new l(1,0,0),forward:new l(0,0,1),height:1.8,strength:0,seed:0},this._fieldState={radius:1,quadSize:1,fade:0,seed:0},this._coilState={base:this._state.base,radius:1,strength:0,seed:0,count:1}}_createArcs(){this.geometry=Ve(Ri,Li),this.glowMaterial=Oi(Ti.GLOW),this.coreMaterial=Oi(Ti.CORE),this.arcMaterials=[this.glowMaterial,this.coreMaterial],this.meshes=[];for(let[e,t]of this.arcMaterials.entries()){let n=new r(this.geometry,t);n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.set(k.VFX),n.renderOrder=11+e*2,this.group.add(n),this.meshes.push(n)}}_createGround(){this.fieldGeometry=new v(1,1,1,1).rotateX(-Math.PI/2),this.fieldMaterial=ji(),this.field=new r(this.fieldGeometry,this.fieldMaterial),this.field.name=`ElectricBoost:crater`,this.field.layers.set(k.VFX),this.field.frustumCulled=!1,this.field.renderOrder=6,this.group.add(this.field),this.ringGeometry=Ve(Vi,zi),this.spireGeometry=Ve(Hi,Bi),this.coilMaterials=[],this.coilMeshes=[];let e=[[this.ringGeometry,Ni.RING,Mi.GLOW],[this.ringGeometry,Ni.RING,Mi.CORE],[this.spireGeometry,Ni.UPRIGHT,Mi.GLOW],[this.spireGeometry,Ni.UPRIGHT,Mi.CORE]];for(let[t,[n,i,a]]of e.entries()){let e=Ii(a,i),o=new r(n,e);o.name=`ElectricBoost:coil${t}`,o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.layers.set(k.VFX),o.renderOrder=9+ +(a===Mi.CORE),this.group.add(o),this.coilMaterials.push(e),this.coilMeshes.push(o)}this.ringMaterials=[this.coilMaterials[0],this.coilMaterials[1]],this.spireMaterials=[this.coilMaterials[2],this.coilMaterials[3]]}_createParticles(){let e=this.ctx.particles;this.sparks=e.get(`boost.sparks`,{capacity:3e3,shape:I.STREAK,additive:!0,stretch:!0,softFade:.25}),this.sparks.uniforms.uDrag.value=1.5,this.sparks.uniforms.uEndSize.value=.25,this.sparks.uniforms.uSizeIn.value=.02,this.sparks.uniforms.uFadeIn.value=.03,this.sparks.uniforms.uFadeOut.value=.45,this.motes=e.get(`boost.motes`,{capacity:2e3,shape:I.SOFT,additive:!0,curl:!0,softFade:.4}),this.motes.uniforms.uDrag.value=1.6,this.motes.uniforms.uEndSize.value=.15,this.motes.uniforms.uSizeIn.value=.06,this.motes.uniforms.uFadeIn.value=.08,this.motes.uniforms.uFadeOut.value=.4,this.sparkEmitter=new L,this.moteEmitter=new L,this.groundEmitter=new L}get instanceCount(){return this.active?this._arcCount*this.meshes.length+(this._ringCount+this._spireCount)*2:0}get remaining(){return this.active?Math.max(0,w.boost.duration-this.age):0}get isReady(){return!this.active&&this.cooldown<=0}_envelope(){let e=w.boost,t=Math.max(.1,e.duration),n=Math.max(.01,e.rampIn),r=Math.max(.01,e.rampOut),i=t-this.age,a=N.outQuad(A(this.age/n)),o=N.inQuad(A(i/r));return A(Math.min(a,o))}activate(){return this.cooldown>0?!1:(this.age=0,this.strength=0,this.active=!0,this._seed=Math.random()*100,this.sparkEmitter.reset(),this.moteEmitter.reset(),this.groundEmitter.reset(),this.group.visible=!0,this._light||=this.ctx.lights.acquire(),this._sync(0),this._activateFx(),!0)}cancel(){this.active&&(this.active=!1,this.age=0,this.strength=0,this.group.visible=!1,this.ctx.lights.release(this._light),this._light=null,this._sync(0),pe(0))}_expire(){this._expireFx(),this.active=!1,this.age=0,this.strength=0,this.group.visible=!1,this.ctx.lights.release(this._light),this._light=null,this.cooldown=Math.max(0,w.boost.cooldown),this._sync(0)}update(e){if(this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-e)),!this.active){this.strength=0,pe(0,this.character.position.y,this.character.height);return}this.age+=e,this.strength=this._envelope(),this._sync(this.strength),this._bodyFx(e),this._groundFx(e),this._updateLight(e),this.ctx.shake.rumble(w.boost.rumble*w.global.cameraShake*this.strength,e),this.age>=Math.max(.1,w.boost.duration)&&this._expire()}_sync(e){let t=w.boost,n=w.global,r=this._state,i=this.character,a=i.facing;r.base.copy(i.position),r.forward.set(Math.sin(a),0,Math.cos(a)),r.right.set(Math.cos(a),0,-Math.sin(a)),r.height=i.height,r.strength=e,r.seed=this._seed,this._arcCount=Math.max(1,Math.min(Li,Math.round(t.arcs))),this.geometry.instanceCount=this._arcCount;for(let e of this.arcMaterials)e.userData.sync(r);this._syncGround(e),pe(e,r.base.y,r.height),this.sparks.setGradient(E(t.colorSparkA),E(t.colorSparkB),E(t.colorSparkC),E(t.colorSparkD)),this.sparks.uniforms.uGravity.value.set(0,t.sparkGravity,0),this.sparks.uniforms.uSizeScale.value=t.sparkSize*n.particleSize*7,this.sparks.uniforms.uLifeScale.value=t.sparkLifetime*.5*n.particleLifetime,this.sparks.uniforms.uSpeedScale.value=n.particleSpeed,this.sparks.uniforms.uOpacity.value=n.opacity,this.sparks.uniforms.uGlow.value=t.arcGlow*.6*n.glow,this.sparks.uniforms.uStretch.value=t.sparkStretch,this.sparks.uniforms.uTurbulence.value=.3*n.turbulence,this.motes.setGradient(E(t.colorMoteA),E(t.colorMoteB),E(t.colorMoteC),E(t.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,t.moteRise,0),this.motes.uniforms.uSizeScale.value=t.moteSize*n.particleSize*7,this.motes.uniforms.uLifeScale.value=t.moteLifetime*.5*n.particleLifetime,this.motes.uniforms.uSpeedScale.value=n.particleSpeed,this.motes.uniforms.uOpacity.value=n.opacity,this.motes.uniforms.uGlow.value=.9*n.glow,this.motes.uniforms.uTurbulence.value=t.moteTurbulence*n.turbulence}_syncGround(e){let t=w.boost,n=this._state,r=Math.max(.05,t.fieldRadius),i=this._fieldState;i.radius=r,i.quadSize=(r*(1+Math.max(0,t.fieldTear))+t.fieldEdge+.3)*2,i.fade=e,i.seed=this._seed,this.fieldMaterial.userData.sync(i),this.field.visible=e>.002&&t.fieldOpacity>.001,this.field.position.set(n.base.x,n.base.y+t.fieldHeight,n.base.z),this.field.scale.set(i.quadSize,1,i.quadSize);let a=this._coilState;a.radius=r,a.strength=e,a.seed=this._seed;let o=e>.002&&t.coilOpacity>.001;this._ringCount=Math.max(0,Math.min(zi,Math.round(t.ringCount))),a.count=Math.max(1,this._ringCount),this.ringGeometry.instanceCount=this._ringCount;for(let e of this.ringMaterials)e.userData.sync(a);this._spireCount=Math.max(0,Math.min(Bi,Math.round(t.spireCount))),a.count=Math.max(1,this._spireCount),this.spireGeometry.instanceCount=this._spireCount;for(let e of this.spireMaterials)e.userData.sync(a);this.coilMeshes[0].visible=this.coilMeshes[1].visible=o&&this._ringCount>0,this.coilMeshes[2].visible=this.coilMeshes[3].visible=o&&this._spireCount>0}_bodyPoint(e,t,n,r){let i=w.boost,a=this._state,o=.42+.72*Math.sin(A(e)*Math.PI),s=i.bodyRadius*(1+(o-1)*A(i.bodyProfile))+n;return r.copy(a.base),r.y+=e*a.height,r.addScaledVector(a.right,Math.cos(t)*s),r.addScaledVector(a.forward,Math.sin(t)*s*i.bodyDepth),r}_bodyFx(e){let t=w.boost,n=w.global,r=T.uTime.value,i=this.strength,a=Math.round(this.sparkEmitter.tick(e,t.sparkRate*i)*n.particleCount);if(a>0){let e=M(t.bodyLow,t.bodyHigh),n=Math.random()*Math.PI*2;this._bodyPoint(e,n,.06,Ui),Wi.copy(Ui).sub(this._state.base).setY(0),Wi.lengthSq()<1e-6&&Wi.copy(this._state.right),Wi.normalize().multiplyScalar(.7).setY(.7).normalize(),Y.position=Ui,Y.radius=.08,Y.direction=Wi,Y.speed=t.sparkSpeed,Y.speedVariance=.8,Y.spread=.9,Y.inherit=null,Y.anchor=null,Y.size=.14,Y.sizeVariance=.7,Y.life=t.sparkLifetime,Y.lifeVariance=.55,Y.spin=0,Y.tint=null,Y.time=r,this.sparks.emit(a,Y)}let o=Math.round(this.moteEmitter.tick(e,t.moteRate*i)*n.particleCount);o>0&&(this._bodyPoint(M(t.bodyLow,t.bodyHigh),Math.random()*Math.PI*2,.12,Ui),Y.position=Ui,Y.radius=.18,Y.direction=Wi.set(0,1,0),Y.speed=t.moteSpeed,Y.speedVariance=.8,Y.spread=1,Y.size=.08,Y.sizeVariance=.6,Y.life=t.moteLifetime,Y.lifeVariance=.5,Y.spin=0,Y.time=r,this.motes.emit(o,Y))}_groundFx(e){let t=w.boost,n=this.groundEmitter.tick(e,t.groundRate*this.strength);if(!(n<=0))for(let e=0;e<n;e++){let e=Math.random()*Math.PI*2,n=Math.sqrt(Math.random())*t.groundSpread;Ui.copy(this._state.base),Ui.x+=Math.cos(e)*n,Ui.z+=Math.sin(e)*n,this.ctx.decals.spawn(R.ARC,Ui,{radius:t.groundRadius*M(.7,1.25),life:t.groundLife,width:t.groundBranches,intensity:t.groundIntensity*this.strength,colorA:E(t.colorGroundEmber),colorB:E(t.colorGround)})}}_updateLight(e){if(!this._light)return;let t=w.boost,n=Math.floor(T.uTime.value*Math.max(1,t.lightFlickerSpeed)),r=Math.abs(Math.sin(n*127.1)*43758.5453)%1,i=1-A(t.lightFlicker)*r;Ui.copy(this._state.base),Ui.y+=t.lightHeight,Gi.copy(E(t.lightColor)),this.ctx.lights.set(this._light,Ui,Gi,t.lightIntensity*this.strength*i+this._lightBoost,t.lightRadius*(1+this._lightBoost*.02),e),this._lightBoost=Math.max(0,this._lightBoost-this._lightBoost*4.5*e-.5*e)}_activateFx(){let e=w.boost,t=w.global,n=T.uTime.value,r=this._state;this.ctx.decals.spawn(R.SHOCKWAVE,r.base,{radius:e.ringRadius*t.explosionIntensity,life:.6,width:.05,intensity:1,colorA:E(e.colorGround),colorB:E(e.colorBurstC)}),this.ctx.decals.spawn(R.ARC,r.base,{radius:e.groundRadius*2.2,life:e.groundLife*1.8,width:e.groundBranches,intensity:e.groundIntensity*1.3,colorA:E(e.colorGroundEmber),colorB:E(e.colorGround)}),Ui.copy(r.base),Ui.y+=r.height*.5,Y.position=Ui,Y.radius=e.bodyRadius*1.4,Y.direction=Wi.set(0,1,0),Y.speed=e.sparkSpeed*2,Y.speedVariance=.85,Y.spread=1,Y.inherit=null,Y.anchor=null,Y.size=.2,Y.sizeVariance=.8,Y.life=e.sparkLifetime*1.4,Y.lifeVariance=.6,Y.spin=0,Y.tint=null,Y.time=n,this.sparks.emit(Math.round(e.burstSparks*t.particleCount),Y),this.ctx.flash.trigger(E(e.colorFlash),e.activateFlash*t.explosionIntensity),this.ctx.shake.add(e.activateShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),24),this._lightBoost=e.lightIntensity*.9*t.explosionIntensity}_expireFx(){let e=w.boost,t=w.global,n=this._state;Ui.copy(n.base),Ui.y+=n.height*.5,Y.position=Ui,Y.radius=e.bodyRadius*1.2,Y.direction=Wi.set(0,1,0),Y.speed=e.sparkSpeed*1.3,Y.speedVariance=.85,Y.spread=1,Y.inherit=null,Y.anchor=null,Y.size=.16,Y.sizeVariance=.8,Y.life=e.sparkLifetime,Y.lifeVariance=.6,Y.spin=0,Y.tint=null,Y.time=T.uTime.value,this.sparks.emit(Math.round(e.burstSparks*.4*t.particleCount),Y),this.ctx.flash.trigger(E(e.colorFlash),e.endFlash*t.explosionIntensity)}dispose(){this.cancel(),this.geometry.dispose(),this.fieldGeometry.dispose(),this.ringGeometry.dispose(),this.spireGeometry.dispose(),this.fieldMaterial.dispose();for(let e of this.arcMaterials)e.dispose();for(let e of this.coilMaterials)e.dispose();this.group.parent?.remove(this.group)}},qi=Object.freeze({BAND:0,GLOW:1}),Ji=`
  #define PI  3.141592653589793
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uStrength;
  uniform float uCount;

  uniform vec3  uBase;
  uniform vec3  uRight;
  uniform vec3  uForward;
  uniform float uHeight;

  uniform float uRadius;
  uniform float uRadiusVary;
  uniform float uDepth;
  uniform float uFlare;
  uniform float uLow;
  uniform float uHigh;
  uniform float uScatter;

  uniform float uTurns;
  uniform float uTurnVary;
  uniform float uSpin;
  uniform float uSpinVary;
  uniform float uCounter;
  uniform float uClimb;

  uniform float uWobble;
  uniform float uWobbleScale;
  uniform float uWave;
  uniform float uWaveScale;
  uniform float uCrawl;

  uniform float uRate;
  uniform float uLife;

  uniform float uWidth;
  uniform float uWidthScale;
  uniform float uWidthVary;
  uniform float uTaper;
  uniform float uBank;

  attribute float aStrand;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vSeed;
  varying float vLive;
  varying float vViewZ;

  ${O}

  /**
   * A point on one ribbon's helix.
   *
   * @param t      0..1 from the bottom of the ribbon to its top
   * @param a0     the bearing it starts on
   * @param radius its own radius, metres
   * @param turns  turns about the axis over its whole length
   * @param spin   radians the vortex has turned by now
   * @param lift   metres it has climbed since it was born
   */
  vec3 ribbonPoint(float t, float a0, float radius, float turns, float spin, float lift, float seed) {
    float k = clamp(t, 0.0, 1.0);
    float a = a0 + k * turns * TAU + spin;

    // Widest where the body is, closing in at the floor and above the head —
    // the barrel is what makes the set read as wrapped *around* someone rather
    // than as a tube they happen to be standing in.
    float profile = mix(1.0, 0.55 + 0.72 * sin(k * PI), clamp(uFlare, 0.0, 1.0));
    float r = radius * profile +
              uWobble * snoise(vec3(k * uWobbleScale, seed, uTime * uCrawl));

    float h = mix(uLow, uHigh, k) * uHeight + lift +
              uWave * snoise(vec3(k * uWaveScale + 11.7, seed * 1.7, uTime * uCrawl * 0.8));

    return uBase
      + vec3(0.0, h, 0.0)
      + uRight * (cos(a) * r)
      + uForward * (sin(a) * r * uDepth);
  }

  void main() {
    float t = position.x;
    float side = position.y;
    vT = t;
    vSide = side;

    /* ---- this ribbon's own clock ---- */
    float phase = hash11(aStrand * 5.17 + uSeed * 0.19);
    float cycle = uTime * max(uRate, 0.001) + phase;
    float turn = floor(cycle);
    float k = fract(cycle);
    float seed = hash11(aStrand * 9.31 + turn * 4.13 + uSeed) * 83.0;
    vSeed = seed;

    // Soft at both ends: smoke gathers and disperses. A ribbon that snapped in
    // the way lightning does would read as a glitch rather than as a strike.
    float life = clamp(uLife, 0.05, 1.0);
    vLive = smoothstep(0.0, life * 0.45, k) * (1.0 - smoothstep(life * 0.55, life, k));

    /* ---- where it hangs ---- */
    // Spread evenly around the body first, then scattered — the even fan is
    // what keeps a low count from leaving one side of the character bare.
    float a0 = (aStrand / max(uCount, 1.0)) * TAU + hash11(seed + 1.3) * uScatter;
    float radius = uRadius * (1.0 + (hash11(seed + 2.7) - 0.5) * 2.0 * uRadiusVary);
    float turns = uTurns * (1.0 + (hash11(seed + 3.9) - 0.5) * 2.0 * uTurnVary);

    // A fraction of them turn the other way, so the vortex has shear in it
    // instead of rotating as one piece.
    float dir = mix(1.0, -1.0, step(hash11(seed + 4.5), clamp(uCounter, 0.0, 1.0)));
    float rate = uSpin * (1.0 + (hash11(seed + 5.1) - 0.5) * 2.0 * uSpinVary);
    float spin = uTime * rate * TAU * dir;
    // Metres climbed since it was born, from its own phase — so it rises and
    // fades rather than snapping back to the floor.
    float lift = uClimb * (k / max(uRate, 0.001));

    vec3 here = ribbonPoint(t, a0, radius, turns, spin, lift, seed);

    /* ---- the frame the sheet is built on ---- */
    float step_ = 0.02;
    float ahead = t + step_;
    float flip = 1.0;
    if (ahead > 1.0) { ahead = t - step_; flip = -1.0; }
    vec3 next = ribbonPoint(ahead, a0, radius, turns, spin, lift, seed);
    vec3 tangent = (next - here) * flip;
    tangent = length(tangent) > 1e-5 ? normalize(tangent) : vec3(0.0, 1.0, 0.0);

    // Outward from the vortex axis at this height — the surface the helix lies
    // on, and what uBank rolls the sheet back into.
    vec3 spine = uBase + vec3(0.0, here.y - uBase.y, 0.0);
    vec3 radial = here - spine;
    radial = length(radial) > 1e-4 ? normalize(radial) : uRight;

    vec3 geo = cross(tangent, radial);
    geo = length(geo) > 1e-4 ? normalize(geo) : vec3(0.0, 1.0, 0.0);

    vec3 toCamera = normalize(cameraPosition - here);
    vec3 billboard = cross(tangent, toCamera);
    billboard = length(billboard) > 1e-4 ? normalize(billboard) : geo;

    vec3 binormal = mix(billboard, geo, clamp(uBank, 0.0, 1.0));
    binormal = length(binormal) > 1e-4 ? normalize(binormal) : billboard;

    /* ---- width ---- */
    vStrand = hash11(seed + 6.8);
    float taper = pow(max(sin(t * PI), 0.0), max(uTaper, 0.01));
    float halfWidth = uWidth * uWidthScale * taper;
    halfWidth *= mix(1.0 - clamp(uWidthVary, 0.0, 0.95), 1.0, vStrand);
    halfWidth *= vLive * uStrength;

    // World space throughout: the group is an identity transform.
    vec4 mv = viewMatrix * vec4(here + binormal * side * halfWidth, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Yi=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uStrength;

  uniform float uFill;
  uniform float uFillFalloff;
  uniform float uEdge;
  uniform float uEdgeWidth;
  uniform float uGlowFalloff;

  uniform float uWisp;
  uniform float uWispScale;
  uniform float uWispCross;
  uniform float uWispSpeed;
  uniform float uWispSharp;
  uniform float uEndFade;

  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform float uStrandFade;
  uniform float uPassOpacity;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uSoftFade;

  uniform vec3  uColorCore;
  uniform vec3  uColorInner;
  uniform vec3  uColorOuter;
  uniform vec3  uColorHalo;

  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vSeed;
  varying float vLive;
  varying float vViewZ;

  ${O}
  ${F}

  void main() {
    if (vLive <= 0.002) discard;

    float v = clamp(abs(vSide), 0.0, 1.0);

    /* ---- the strands running down the ribbon ---- */
    float field = fbm3(vec3(
      vT * uWispScale - uTime * uWispSpeed,
      vSide * uWispCross,
      vSeed * 3.1
    )) * 0.5 + 0.5;
    float wisp = mix(1.0, pow(clamp(field, 0.0, 1.0), max(uWispSharp, 0.05)) * 1.6,
                     clamp(uWisp, 0.0, 1.0));

    #ifdef RIBBON_GLOW
      float profile = pow(1.0 - v, max(uGlowFalloff, 0.05));
      vec3 color = mix(uColorHalo, uColorOuter, profile);
      float alpha = profile;
    #else
      float fill = pow(1.0 - v, max(uFillFalloff, 0.05));
      // A band at each lip rather than a hard line at v = 1: the edge has to
      // survive being a couple of pixels wide on screen.
      float edge = smoothstep(1.0 - clamp(uEdgeWidth, 0.01, 1.0), 1.0, v);

      vec3 color = mix(uColorOuter, uColorInner, fill);
      color = mix(color, uColorCore, smoothstep(0.2, 1.0, edge) * clamp(uEdge, 0.0, 1.0));
      float alpha = fill * uFill + edge * uEdge;
    #endif

    // Dissolved at both tips, so a ribbon has no visible end.
    float ends = smoothstep(0.0, max(uEndFade, 1e-3), vT) *
                 smoothstep(0.0, max(uEndFade, 1e-3), 1.0 - vT);

    float flicker = 1.0 - uFlicker * hash11(floor(uTime * uFlickerSpeed) + uSeed);

    alpha *= wisp * ends * vLive * flicker * uStrength * uPassOpacity * uOpacity;
    // Some ribbons are the body of the vortex, most are veils behind it.
    alpha *= mix(1.0, clamp(uStrandFade, 0.0, 1.0), vStrand);

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function Xi(e=qi.BAND){let t=e===qi.GLOW,n=new o({defines:t?{RIBBON_GLOW:``}:{},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uSeed:{value:0},uStrength:{value:0},uCount:{value:7},uBase:{value:new l},uRight:{value:new l(1,0,0)},uForward:{value:new l(0,0,1)},uHeight:{value:1.8},uRadius:{value:1.15},uRadiusVary:{value:.22},uDepth:{value:1},uFlare:{value:.65},uLow:{value:-.05},uHigh:{value:1.15},uScatter:{value:1.4},uTurns:{value:1.15},uTurnVary:{value:.35},uSpin:{value:.28},uSpinVary:{value:.3},uCounter:{value:.25},uClimb:{value:.35},uWobble:{value:.16},uWobbleScale:{value:2.2},uWave:{value:.18},uWaveScale:{value:1.8},uCrawl:{value:.35},uRate:{value:.32},uLife:{value:.92},uWidth:{value:.42},uWidthScale:{value:t?2.4:1},uWidthVary:{value:.4},uTaper:{value:.75},uBank:{value:.35},uFill:{value:.35},uFillFalloff:{value:1.6},uEdge:{value:.9},uEdgeWidth:{value:.34},uGlowFalloff:{value:2.2},uWisp:{value:.75},uWispScale:{value:3.4},uWispCross:{value:.9},uWispSpeed:{value:.5},uWispSharp:{value:1.4},uEndFade:{value:.22},uFlicker:{value:.12},uFlickerSpeed:{value:9},uStrandFade:{value:.55},uPassOpacity:{value:t?.35:1},uOpacity:{value:1},uGlow:{value:2.2},uSoftFade:{value:.5},uColorCore:{value:new c(1,.86,1)},uColorInner:{value:new c(.85,.35,1)},uColorOuter:{value:new c(.45,.09,.85)},uColorHalo:{value:new c(.16,.02,.36)}}),vertexShader:Ji,fragmentShader:Yi});return n.userData.sync=e=>{let r=w.magic,i=w.global,a=n.uniforms;a.uBase.value.copy(e.base),a.uRight.value.copy(e.right),a.uForward.value.copy(e.forward),a.uHeight.value=e.height,a.uStrength.value=e.strength,a.uSeed.value=e.seed,a.uCount.value=Math.max(1,e.count),a.uRadius.value=r.ribbonRadius,a.uRadiusVary.value=r.ribbonRadiusVary*i.randomness,a.uDepth.value=r.ribbonDepth,a.uFlare.value=r.ribbonFlare,a.uLow.value=r.ribbonLow,a.uHigh.value=r.ribbonHigh,a.uScatter.value=r.ribbonScatter*i.randomness,a.uTurns.value=r.ribbonTurns,a.uTurnVary.value=r.ribbonTurnVary*i.randomness,a.uSpin.value=r.ribbonSpin*i.speed,a.uSpinVary.value=r.ribbonSpinVary*i.randomness,a.uCounter.value=r.ribbonCounter,a.uClimb.value=r.ribbonClimb*i.speed,a.uWobble.value=r.ribbonWobble*i.noiseStrength,a.uWobbleScale.value=r.ribbonWobbleScale*i.noiseFrequency,a.uWave.value=r.ribbonWave*i.noiseStrength,a.uWaveScale.value=r.ribbonWaveScale*i.noiseFrequency,a.uCrawl.value=r.ribbonCrawl*i.noiseSpeed,a.uRate.value=r.ribbonRate,a.uLife.value=r.ribbonLife,a.uWidth.value=r.ribbonWidth,a.uWidthScale.value=t?r.ribbonGlowWidth:1,a.uWidthVary.value=r.ribbonWidthVary*i.randomness,a.uTaper.value=r.ribbonTaper,a.uBank.value=r.ribbonBank,a.uFill.value=r.ribbonFill,a.uFillFalloff.value=r.ribbonFillFalloff,a.uEdge.value=r.ribbonEdge,a.uEdgeWidth.value=r.ribbonEdgeWidth,a.uGlowFalloff.value=r.ribbonGlowFalloff,a.uWisp.value=r.ribbonWisp,a.uWispScale.value=r.ribbonWispScale*i.noiseFrequency,a.uWispCross.value=r.ribbonWispCross,a.uWispSpeed.value=r.ribbonWispSpeed*i.noiseSpeed,a.uWispSharp.value=r.ribbonWispSharp,a.uEndFade.value=r.ribbonEndFade,a.uFlicker.value=r.ribbonFlicker,a.uFlickerSpeed.value=r.ribbonFlickerSpeed,a.uStrandFade.value=r.ribbonStrandFade,a.uPassOpacity.value=t?r.ribbonGlowOpacity:1,a.uOpacity.value=r.ribbonOpacity*i.opacity,a.uGlow.value=r.ribbonGlow,a.uSoftFade.value=r.ribbonSoftFade,a.uColorCore.value.copy(E(r.colorRibbonCore)),a.uColorInner.value.copy(E(r.colorRibbonInner)),a.uColorOuter.value.copy(E(r.colorRibbonOuter)),a.uColorHalo.value.copy(E(r.colorRibbonHalo))},n}var Zi=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Qi=`
  uniform float uTime;
  uniform float uQuadSize;    // metres the quad covers, edge to edge
  uniform float uRadius;      // radius of the cloud, metres
  uniform float uFeather;     // fraction of the radius the edge fades over
  uniform float uTear;        // how far out of round the boundary is dragged

  uniform float uDark;        // opacity of the smoke — the actual darkness
  uniform float uSmokeScale;  // billows per metre
  uniform float uSmokeContrast;
  uniform float uSwirl;       // radians/second the whole cloud turns
  uniform float uCurl;        // extra turn per metre of radius — the shear
  uniform float uBillow;      // domain warp on the smoke
  uniform float uCrawl;       // how fast it boils

  uniform float uPool;        // the light gathered under the feet
  uniform float uPoolFalloff;
  uniform float uRing;        // a soft ring seated inside the boundary
  uniform float uRingWidth;
  uniform float uRingSeat;    // where it sits, fraction of the radius
  uniform float uGlints;      // single hot points glittering in the smoke
  uniform float uGlintScale;
  uniform float uPulse;
  uniform float uPulseSpeed;

  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uGlow;
  uniform vec3  uColorSmoke;
  uniform vec3  uColorSmokeLit;
  uniform vec3  uColorPool;
  uniform vec3  uColorGlint;

  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}

  #define TAU 6.28318530718

  void main() {
    /* ---- uv → metres, measured from the middle of the cloud ---- */
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float d = length(p);

    /* ---- the boundary, dragged out of round ---- */
    vec2  bearing = d > 1e-4 ? p / d : vec2(1.0, 0.0);
    float torn = 1.0 + uTear * snoise(vec3(bearing * 2.2, uSeed * 7.0 + uTime * 0.06));
    float rim = max(0.05, uRadius * torn);

    if (d > rim) discard;
    float radial = clamp(d / rim, 0.0, 1.0);
    // A long feather rather than a lip: smoke has no edge, it just runs out.
    float inside = 1.0 - smoothstep(1.0 - clamp(uFeather, 0.02, 1.0), 1.0, radial);
    if (inside < 0.004) discard;

    /* ---- the cloud, sheared into a spiral ---- */
    // Rotating the sample frame *by radius* is the whole trick: the outside of
    // the disc is dragged further round than the middle, so the billows wind
    // into arms instead of turning as one rigid plate.
    vec2 q = rot2(uTime * uSwirl + d * uCurl) * p;
    float warp = fbm3(vec3(q * 0.7, uTime * uCrawl * 0.7 + uSeed)) * uBillow;
    float smoke = fbm4(vec3(q * uSmokeScale + warp, uTime * uCrawl + uSeed * 5.0)) * 0.5 + 0.5;
    smoke = pow(clamp(smoke, 0.0, 1.0), max(uSmokeContrast, 0.05));

    vec3 dark = mix(uColorSmoke, uColorSmokeLit, smoke);
    // Thickest in the middle and thinning outward — a cloud has a centre.
    float smokeAlpha = uDark * inside * mix(0.55, 1.0, smoke) * mix(1.0, 0.55, radial);

    /* ---- the light under it ---- */
    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float pool = pow(1.0 - radial, max(uPoolFalloff, 0.05)) * uPool * mix(0.55, 1.0, smoke);
    float ring = smoothstep(max(uRingWidth, 1e-3), 0.0, abs(radial - clamp(uRingSeat, 0.0, 1.0))) * uRing;
    float glints = pow(max(0.0, snoise(vec3(q * uGlintScale, uSeed * 9.0 + uTime * 0.9))), 8.0) * uGlints;

    float light = (pool + ring + glints) * inside * breathe;

    float alpha = clamp(max(smokeAlpha, light), 0.0, 1.0) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    vec3 color = dark + (uColorPool * (pool + ring) + uColorGlint * glints) *
                        uGlow * uGlobalGlow * breathe;

    gl_FragColor = vec4(color, alpha);
  }
`;function $i(){let e=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:D({uQuadSize:{value:8},uRadius:{value:3},uFeather:{value:.45},uTear:{value:.12},uDark:{value:.9},uSmokeScale:{value:.55},uSmokeContrast:{value:1.5},uSwirl:{value:.25},uCurl:{value:.35},uBillow:{value:.6},uCrawl:{value:.25},uPool:{value:.9},uPoolFalloff:{value:2.6},uRing:{value:.5},uRingWidth:{value:.12},uRingSeat:{value:.72},uGlints:{value:.7},uGlintScale:{value:4.5},uPulse:{value:.16},uPulseSpeed:{value:.6},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uGlow:{value:2.4},uColorSmoke:{value:new c(.01,.005,.02)},uColorSmokeLit:{value:new c(.09,.03,.14)},uColorPool:{value:new c(.62,.16,1)},uColorGlint:{value:new c(.94,.72,1)}}),vertexShader:Zi,fragmentShader:Qi});return e.userData.sync=t=>{let n=w.magic,r=w.global,i=e.uniforms;i.uRadius.value=t.radius,i.uQuadSize.value=t.quadSize,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uFeather.value=n.fieldFeather,i.uTear.value=n.fieldTear*r.randomness,i.uDark.value=n.fieldDark,i.uSmokeScale.value=n.fieldSmokeScale*r.noiseFrequency,i.uSmokeContrast.value=n.fieldSmokeContrast,i.uSwirl.value=n.fieldSwirl*r.speed,i.uCurl.value=n.fieldCurl,i.uBillow.value=n.fieldBillow*r.noiseStrength,i.uCrawl.value=n.fieldCrawl*r.noiseSpeed,i.uPool.value=n.fieldPool,i.uPoolFalloff.value=n.fieldPoolFalloff,i.uRing.value=n.fieldRing,i.uRingWidth.value=n.fieldRingWidth,i.uRingSeat.value=n.fieldRingSeat,i.uGlints.value=n.fieldGlints,i.uGlintScale.value=n.fieldGlintScale*r.noiseFrequency,i.uPulse.value=n.fieldPulse,i.uPulseSpeed.value=n.fieldPulseSpeed,i.uOpacity.value=n.fieldOpacity*r.opacity,i.uGlow.value=n.fieldGlow*r.shaderIntensity,i.uColorSmoke.value.copy(E(n.colorFieldSmoke)),i.uColorSmokeLit.value.copy(E(n.colorFieldSmokeLit)),i.uColorPool.value.copy(E(n.colorFieldPool)),i.uColorGlint.value.copy(E(n.colorFieldGlint))},e}var ea=24,ta=112,X={},Z=new l,na=new l,ra=new l,ia=new c,aa=class{constructor(e){this.ctx=e,this.character=e.character,this.group=new y,this.group.name=`MagicBoost`,this.group.layers.set(k.VFX),this.group.matrixAutoUpdate=!1,this.group.visible=!1,e.scene.add(this.group),this.active=!1,this.age=0,this.cooldown=0,this.strength=0,this._seed=0,this._ribbonCount=1,this._light=null,this._lightBoost=0,this._createRibbons(),this._createGround(),this._createParticles(),this._state={base:new l,right:new l(1,0,0),forward:new l(0,0,1),height:1.8,strength:0,seed:0,count:1},this._fieldState={radius:1,quadSize:1,fade:0,seed:0}}_createRibbons(){this.geometry=Ve(ta,ea),this.glowMaterial=Xi(qi.GLOW),this.bandMaterial=Xi(qi.BAND),this.ribbonMaterials=[this.glowMaterial,this.bandMaterial],this.meshes=[];for(let[e,t]of this.ribbonMaterials.entries()){let n=new r(this.geometry,t);n.name=`MagicBoost:ribbon${e}`,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.set(k.VFX),n.renderOrder=11+e*2,this.group.add(n),this.meshes.push(n)}}_createGround(){this.fieldGeometry=new v(1,1,1,1).rotateX(-Math.PI/2),this.fieldMaterial=$i(),this.field=new r(this.fieldGeometry,this.fieldMaterial),this.field.name=`MagicBoost:smoke`,this.field.layers.set(k.VFX),this.field.frustumCulled=!1,this.field.renderOrder=6,this.group.add(this.field)}_createParticles(){let e=this.ctx.particles;this.smoke=e.get(`magic.smoke`,{capacity:1400,shape:I.SMOKE,additive:!1,curl:!0,softFade:.7}),this.smoke.uniforms.uDrag.value=1.1,this.smoke.uniforms.uEndSize.value=2.4,this.smoke.uniforms.uSizeIn.value=.25,this.smoke.uniforms.uFadeIn.value=.22,this.smoke.uniforms.uFadeOut.value=.3,this.smoke.uniforms.uTurbFrequency.value=.35,this.smoke.uniforms.uTurbSpeed.value=.2,this.motes=e.get(`magic.motes`,{capacity:2400,shape:I.SOFT,additive:!0,swirl:!0,curl:!0,softFade:.4}),this.motes.uniforms.uDrag.value=1.4,this.motes.uniforms.uEndSize.value=.2,this.motes.uniforms.uSizeIn.value=.08,this.motes.uniforms.uFadeIn.value=.12,this.motes.uniforms.uFadeOut.value=.45,this.smokeEmitter=new L,this.moteEmitter=new L,this.groundEmitter=new L}get instanceCount(){return this.active?this._ribbonCount*this.meshes.length:0}get remaining(){return this.active?Math.max(0,w.magic.duration-this.age):0}get isReady(){return!this.active&&this.cooldown<=0}_envelope(){let e=w.magic,t=Math.max(.1,e.duration),n=Math.max(.01,e.rampIn),r=Math.max(.01,e.rampOut),i=t-this.age,a=N.inOutCubic(A(this.age/n)),o=N.inOutCubic(A(i/r));return A(Math.min(a,o))}activate(){return this.cooldown>0?!1:(this.age=0,this.strength=0,this.active=!0,this._seed=Math.random()*100,this.smokeEmitter.reset(),this.moteEmitter.reset(),this.groundEmitter.reset(),this.group.visible=!0,this._light||=this.ctx.lights.acquire(),this._sync(0),this._activateFx(),!0)}cancel(){this.active&&(this.active=!1,this.age=0,this.strength=0,this.group.visible=!1,this.ctx.lights.release(this._light),this._light=null,this._sync(0),this._releaseAura())}_expire(){this._expireFx(),this.active=!1,this.age=0,this.strength=0,this.group.visible=!1,this.ctx.lights.release(this._light),this._light=null,this.cooldown=Math.max(0,w.magic.cooldown),this._sync(0)}_releaseAura(){pe(0,this.character.position.y,this.character.height,w.magic,`magic`)}update(e){if(this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-e)),!this.active){this.strength=0,this._releaseAura();return}this.age+=e,this.strength=this._envelope(),this._sync(this.strength),this._bodyFx(e),this._groundFx(e),this._updateLight(e),this.ctx.shake.rumble(w.magic.rumble*w.global.cameraShake*this.strength,e),this.age>=Math.max(.1,w.magic.duration)&&this._expire()}_sync(e){let t=w.magic,n=w.global,r=this._state,i=this.character,a=i.facing;r.base.copy(i.position),r.forward.set(Math.sin(a),0,Math.cos(a)),r.right.set(Math.cos(a),0,-Math.sin(a)),r.height=i.height,r.strength=e,r.seed=this._seed,this._ribbonCount=Math.max(1,Math.min(ea,Math.round(t.ribbons))),r.count=this._ribbonCount,this.geometry.instanceCount=this._ribbonCount;for(let e of this.ribbonMaterials)e.userData.sync(r);this._syncGround(e),pe(e,r.base.y,r.height,t,`magic`),this.smoke.setGradient(E(t.colorSmokeA),E(t.colorSmokeB),E(t.colorSmokeC),E(t.colorSmokeD)),this.smoke.uniforms.uGravity.value.set(0,t.smokeRise,0),this.smoke.uniforms.uSizeScale.value=t.smokeSize*n.particleSize*7,this.smoke.uniforms.uLifeScale.value=t.smokeLifetime*.5*n.particleLifetime,this.smoke.uniforms.uSpeedScale.value=n.particleSpeed,this.smoke.uniforms.uOpacity.value=n.opacity,this.smoke.uniforms.uGlow.value=t.smokeGlow,this.smoke.uniforms.uTurbulence.value=t.smokeTurbulence*n.turbulence,this.motes.setGradient(E(t.colorMoteA),E(t.colorMoteB),E(t.colorMoteC),E(t.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,t.moteRise,0),this.motes.uniforms.uSizeScale.value=t.moteSize*n.particleSize*7,this.motes.uniforms.uLifeScale.value=t.moteLifetime*.5*n.particleLifetime,this.motes.uniforms.uSpeedScale.value=n.particleSpeed,this.motes.uniforms.uOpacity.value=n.opacity,this.motes.uniforms.uGlow.value=t.moteGlow*n.glow,this.motes.uniforms.uSwirl.value=t.moteSwirl*n.speed,this.motes.uniforms.uSwirlExpand.value=t.moteExpand,this.motes.uniforms.uTurbulence.value=t.moteTurbulence*n.turbulence}_syncGround(e){let t=w.magic,n=this._state,r=Math.max(.05,t.fieldRadius),i=this._fieldState;i.radius=r,i.quadSize=(r*(1+Math.max(0,t.fieldTear))+.3)*2,i.fade=e,i.seed=this._seed,this.fieldMaterial.userData.sync(i),this.field.visible=e>.002&&t.fieldOpacity>.001,this.field.position.set(n.base.x,n.base.y+t.fieldHeight,n.base.z),this.field.scale.set(i.quadSize,1,i.quadSize)}_ringPoint(e,t,n,r){let i=this._state;return r.copy(i.base),r.y+=e*i.height,r.addScaledVector(i.right,Math.cos(t)*n),r.addScaledVector(i.forward,Math.sin(t)*n),r}_bodyFx(e){let t=w.magic,n=w.global,r=T.uTime.value,i=this.strength,a=this._state,o=Math.round(this.smokeEmitter.tick(e,t.smokeRate*i)*n.particleCount);if(o>0){let e=Math.random()*Math.PI*2;this._ringPoint(0,e,t.smokeSpread*Math.sqrt(Math.random()),Z),Z.y+=t.smokeSeat,ra.copy(Z).sub(a.base).setY(0),ra.lengthSq()<1e-6&&ra.copy(a.right),ra.normalize().multiplyScalar(.55).setY(.45).normalize(),X.position=Z,X.radius=.25,X.direction=ra,X.speed=t.smokeSpeed,X.speedVariance=.7,X.spread=.8,X.inherit=null,X.anchor=null,X.size=.42,X.sizeVariance=.5,X.life=t.smokeLifetime,X.lifeVariance=.45,X.spin=.4,X.tint=null,X.time=r,this.smoke.emit(o,X)}let s=Math.round(this.moteEmitter.tick(e,t.moteRate*i)*n.particleCount);if(s>0){let e=M(t.moteLow,t.moteHigh);this._ringPoint(e,Math.random()*Math.PI*2,t.moteRadius*M(.7,1.15),Z),na.copy(a.base),X.position=Z,X.radius=.12,X.direction=ra.set(0,1,0),X.speed=t.moteSpeed,X.speedVariance=.6,X.spread=.35,X.inherit=null,X.anchor=na,X.size=.1,X.sizeVariance=.6,X.life=t.moteLifetime,X.lifeVariance=.5,X.spin=0,X.tint=null,X.time=r,this.motes.emit(s,X)}}_groundFx(e){let t=w.magic,n=this.groundEmitter.tick(e,t.groundRate*this.strength);if(!(n<=0))for(let e=0;e<n;e++){let e=Math.random()*Math.PI*2,n=Math.sqrt(Math.random())*t.groundSpread;Z.copy(this._state.base),Z.x+=Math.cos(e)*n,Z.z+=Math.sin(e)*n,this.ctx.decals.spawn(R.DUSTRING,Z,{radius:t.groundRadius*M(.7,1.3),life:t.groundLife,intensity:t.groundIntensity*this.strength,colorA:E(t.colorGroundEmber),colorB:E(t.colorGround)})}}_updateLight(e){if(!this._light)return;let t=w.magic,n=1+A(t.lightPulse)*Math.sin(T.uTime.value*t.lightPulseSpeed*Math.PI*2);Z.copy(this._state.base),Z.y+=t.lightHeight,ia.copy(E(t.lightColor)),this.ctx.lights.set(this._light,Z,ia,t.lightIntensity*this.strength*n+this._lightBoost,t.lightRadius*(1+this._lightBoost*.02),e),this._lightBoost=Math.max(0,this._lightBoost-this._lightBoost*3*e-.4*e)}_activateFx(){let e=w.magic,t=w.global,n=T.uTime.value,r=this._state;Z.copy(r.base),Z.y+=r.height*.55,this.ctx.decals.spawn(R.SHOCKWAVE,r.base,{radius:e.ringRadius*t.explosionIntensity,life:.85,width:.07,intensity:.9,colorA:E(e.colorGround),colorB:E(e.colorBurstC)}),this.ctx.decals.spawn(R.DUSTRING,r.base,{radius:e.groundRadius*2.4,life:e.groundLife*2,intensity:e.groundIntensity*1.4,colorA:E(e.colorGroundEmber),colorB:E(e.colorGround)}),Z.copy(r.base),Z.y+=r.height*.35,na.copy(r.base),X.position=Z,X.radius=e.moteRadius*1.3,X.direction=ra.set(0,1,0),X.speed=e.moteSpeed*3,X.speedVariance=.75,X.spread=.6,X.inherit=null,X.anchor=na,X.size=.14,X.sizeVariance=.7,X.life=e.moteLifetime*1.3,X.lifeVariance=.55,X.spin=0,X.tint=null,X.time=n,this.motes.emit(Math.round(e.burstMotes*t.particleCount),X),this.ctx.flash.trigger(E(e.colorFlash),e.activateFlash*t.explosionIntensity),this.ctx.shake.add(e.activateShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),14),this._lightBoost=e.lightIntensity*.8*t.explosionIntensity}_expireFx(){let e=w.magic,t=w.global,n=this._state;Z.copy(n.base),Z.y+=n.height*.5,Z.copy(n.base),Z.y+=e.smokeSeat,X.position=Z,X.radius=e.smokeSpread*1.4,X.direction=ra.set(0,1,0),X.speed=e.smokeSpeed*1.6,X.speedVariance=.8,X.spread=1,X.inherit=null,X.anchor=null,X.size=.5,X.sizeVariance=.5,X.life=e.smokeLifetime*1.2,X.lifeVariance=.45,X.spin=.4,X.tint=null,X.time=T.uTime.value,this.smoke.emit(Math.round(60*t.particleCount),X),this.ctx.flash.trigger(E(e.colorFlash),e.endFlash*t.explosionIntensity)}dispose(){this.cancel(),this.geometry.dispose(),this.fieldGeometry.dispose(),this.fieldMaterial.dispose();for(let e of this.ribbonMaterials)e.dispose();this.group.parent?.remove(this.group)}},oa=Object.freeze({FLAME:0,GLOW:1}),sa=`
  #define PI  3.141592653589793
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uStrength;

  uniform vec3  uRight;
  uniform vec3  uForward;
  uniform vec4  uBoneA[FLAME_BONES];
  uniform vec4  uBoneB[FLAME_BONES];
  uniform float uBoneCount;
  uniform float uThickness;
  uniform float uOffset;
  uniform float uLimbRef;
  uniform float uLimbTaper;
  uniform float uBend;
  uniform float uWrap;

  uniform float uRate;
  uniform float uLife;
  uniform float uSprout;
  uniform float uLength;
  uniform float uLengthVary;
  uniform float uLean;
  uniform float uClimb;

  uniform float uSway;
  uniform float uSwayPower;
  uniform float uSwayScale;
  uniform float uSwaySpeed;

  uniform float uWidth;
  uniform float uWidthScale;
  uniform float uWidthVary;
  uniform float uTaper;
  uniform float uRootPinch;
  uniform float uBank;

  attribute float aStrand;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vSeed;
  varying float vLive;
  varying float vHeat;
  varying float vViewZ;

  ${O}

  /**
   * The limb a tongue is rooted on, resolved into everything the tongue needs
   * to stay welded to it.
   *
   * Four things come back rather than one point, because a tongue that only
   * knows *where* it starts is a tongue that leaves the body the instant it
   * grows: it also has to know which way the limb runs (so it can climb along
   * it), how thick the limb is (so a toe does not carry a bonfire) and the two
   * vectors of the ring around it (so it can wind as it climbs).
   *
   * @param slot     which segment, 0 .. uBoneCount
   * @param along    0..1 from the segment's parent joint to its own
   * @param a        radians around the limb
   * @param outward  metres out from the limb's surface (0 = on it)
   * @param away     out: the radial there, which is the way fire peels off
   * @param limbUp   out: the limb's own axis, flipped to point upward
   * @param n1       out: the ring's first axis, for the wind around the limb
   * @param n2       out: the ring's second axis
   * @param radius   out: the limb's half-width in metres, before uThickness
   */
  vec3 bonePoint(float slot, float along, float a, float outward,
                 out vec3 away, out vec3 limbUp, out vec3 n1, out vec3 n2,
                 out float radius) {
    float top = max(uBoneCount - 1.0, 0.0);
    int idx = int(clamp(floor(slot), 0.0, top));
    // Dynamically indexed, which GLSL ES only guarantees for uniform arrays in
    // a vertex stage — the one place this is allowed to be, and is.
    vec4 head = uBoneA[idx];
    vec4 tail = uBoneB[idx];

    vec3 axis = tail.xyz - head.xyz;
    float len = length(axis);
    vec3 dir = len > 1e-5 ? axis / len : vec3(0.0, 1.0, 0.0);

    // A frame across the limb. The reference is the body's own right, swapped
    // for its forward wherever the limb runs along it — an arm held out
    // sideways — so the ring around the bone never collapses to a line.
    vec3 ref = abs(dot(dir, uRight)) > 0.9 ? uForward : uRight;
    n1 = normalize(cross(dir, ref));
    n2 = cross(dir, n1);

    // The limb pointed the way fire travels along it, which is *up* it — a
    // thigh is authored hip-to-knee, so half the rig's segments run downward
    // and flame licking along them unflipped would run down the leg.
    limbUp = dir * (dot(dir, vec3(0.0, 1.0, 0.0)) >= 0.0 ? 1.0 : -1.0);
    radius = head.w;

    away = n1 * cos(a) + n2 * sin(a);
    return mix(head.xyz, tail.xyz, clamp(along, 0.0, 1.0))
         + away * (head.w * uThickness + outward);
  }

  /**
   * A point on one tongue.
   *
   * ## Why it does not simply go up
   *
   * A tongue that rises along world +Y from the moment it leaves the skin is
   * only attached to the body at one point — its root — and every millimetre
   * above that is in the air. On a 1.8 m rig with half-metre tongues that reads
   * as a character *standing in* a fire rather than as a character on fire, and
   * it is the whole of the complaint this shape is built to answer.
   *
   * So the climb is a **bend**, not a line. Near the root the tongue runs along
   * the limb's own axis — up the forearm, up the shin — and only as t
   * approaches the tip does it turn over into the vertical that fire actually
   * wants. uBend is where in that range the turn happens: at 1 it is a
   * straight ramp, higher holds the tongue on the limb for longer and snaps it
   * upward late, which is the setting that reads as *clinging*.
   *
   * uWrap then winds the tongue around the limb as it climbs, by rotating the
   * radial it peels off along. It is what stops a set of tongues on one bone
   * reading as a comb of parallel sheets.
   *
   * @param t       0..1 from the root to the tip
   * @param root    where it is rooted on the skin
   * @param away    the body's radial there — the direction it peels off along
   * @param limbUp  the limb's axis, pointing upward
   * @param n1      the ring around the limb, first axis
   * @param n2      the ring around the limb, second axis
   * @param a       the bearing the root sits at, radians
   * @param len     how long it is right now, metres
   * @param scale   this tongue's length as a fraction of the longest — the
   *                wander is scaled by it, so a toe's flame does not thrash the
   *                distance a chest's does
   * @param seed    its own seed
   */
  vec3 tonguePoint(float t, vec3 root, vec3 away, vec3 limbUp, vec3 n1, vec3 n2,
                   float a, float len, float scale, float seed) {
    float k = clamp(t, 0.0, 1.0);

    // Along the limb at the root, vertical by the tip. Both ends are unit and
    // limbUp is never antiparallel to +Y, so the mix cannot collapse.
    float bend = pow(k, max(uBend, 0.05));
    vec3 climb = normalize(mix(limbUp, vec3(0.0, 1.0, 0.0), bend));
    vec3 p = root + climb * (k * len);

    // Fire leaves the surface, and leaves it harder the further it has climbed
    // — along a radial that is itself turning about the limb, so the tongue
    // winds rather than standing in one plane.
    float wound = a + uWrap * k;
    vec3 radial = n1 * cos(wound) + n2 * sin(wound);
    p += mix(away, radial, smoothstep(0.0, 0.5, k)) * uLean * k * k;

    // Pinned at the root, loose at the tip, and never wider than the tongue is
    // long — an absolute wander is what tears a short flame off a small bone.
    float sway = uSway * pow(k, max(uSwayPower, 0.05)) * scale;
    float y = k * uSwayScale - uTime * uSwaySpeed;
    p += uRight * snoise(vec3(seed, y, 0.0)) * sway;
    p += uForward * snoise(vec3(seed + 31.7, y, 5.13)) * sway;
    return p;
  }

  void main() {
    float t = position.x;
    float side = position.y;
    vT = t;
    vSide = side;

    /* ---- this tongue's own clock ---- */
    float phase = hash11(aStrand * 3.71 + uSeed * 0.13);
    float cycle = uTime * max(uRate, 0.01) + phase;
    float born = floor(cycle);
    float k = fract(cycle);
    float seed = hash11(aStrand * 7.13 + born * 3.77 + uSeed) * 97.0;
    vSeed = seed;

    // Soft at both ends. Fire catches and gutters out; nothing here snaps.
    float life = clamp(uLife, 0.05, 1.0);
    vLive = smoothstep(0.0, life * 0.22, k) * (1.0 - smoothstep(life * 0.45, life, k));

    /* ---- where it is rooted, on the rig ---- */
    // The slot list is already weighted by repetition, so a uniform pick over it
    // is what puts more fire on a chest than on a foot.
    vec3 away, limbUp, n1, n2;
    float radius;
    float bearing = hash11(seed + 4.7) * TAU;
    vec3 root = bonePoint(
      hash11(seed + 1.7) * uBoneCount,
      hash11(seed + 2.3),
      bearing,
      uOffset,
      away, limbUp, n1, n2, radius
    );

    // It catches rather than appearing: stubby at first, full length by the
    // time it is burning properly, and drifting upward the whole while — so the
    // fire is forever rising through itself.
    float grow = mix(clamp(uSprout, 0.0, 1.0), 1.0, smoothstep(0.0, life * 0.55, k));
    // Sized to the limb it stands on. The rig's own half-widths run about 2.5:1
    // from a chest to a toe, and letting that through is what keeps the fire
    // reading as a *coat* on the body: one length for every bone puts the same
    // half-metre flame on a foot as on a ribcage, and the foot's is all air.
    float limb = mix(1.0, clamp(radius / max(uLimbRef, 1e-4), 0.35, 1.5),
                     clamp(uLimbTaper, 0.0, 1.0));
    float vary = mix(1.0 - clamp(uLengthVary, 0.0, 0.95), 1.0, hash11(seed + 3.1));
    float scale = limb * vary;
    float len = uLength * scale * grow;
    root.y += uClimb * (k / max(uRate, 0.01));

    vec3 here = tonguePoint(t, root, away, limbUp, n1, n2, bearing, len, scale, seed);

    /* ---- the frame the sheet is built on ---- */
    float step_ = 0.03;
    float ahead = t + step_;
    float flip = 1.0;
    if (ahead > 1.0) { ahead = t - step_; flip = -1.0; }
    vec3 next = tonguePoint(ahead, root, away, limbUp, n1, n2, bearing, len, scale, seed);
    vec3 tangent = (next - here) * flip;
    tangent = length(tangent) > 1e-5 ? normalize(tangent) : vec3(0.0, 1.0, 0.0);

    // Camera-facing by default, rolled back toward the body's own surface by
    // uBank — at 1 the tongues are sheets standing off the skin, which is what
    // stops the ones on the far side of the body reading as stickers.
    vec3 toCamera = normalize(cameraPosition - here);
    vec3 billboard = cross(tangent, toCamera);
    billboard = length(billboard) > 1e-4 ? normalize(billboard) : away;
    vec3 sheet = cross(tangent, away);
    sheet = length(sheet) > 1e-4 ? normalize(sheet) : billboard;
    vec3 binormal = normalize(mix(billboard, sheet, clamp(uBank, 0.0, 1.0)));

    /* ---- width ---- */
    vStrand = hash11(seed + 8.4);
    // Pinched where it meets the skin, tapering to a point at the tip. Not
    // sin(t * PI): a flame is fattest low down, not in the middle.
    float taper = pow(1.0 - t, max(uTaper, 0.05)) * smoothstep(0.0, max(uRootPinch, 1e-3), t);
    float halfWidth = uWidth * uWidthScale * taper;
    halfWidth *= mix(1.0 - clamp(uWidthVary, 0.0, 0.95), 1.0, vStrand);
    // ... and with the limb, for the same reason its length is: a tongue on a
    // toe that is a third the height and full width is a paddle, not a flame.
    halfWidth *= mix(1.0, limb, clamp(uLimbTaper, 0.0, 1.0));
    halfWidth *= vLive * uStrength;

    // Hottest at the root and cooling as it climbs; a young tongue burns hotter
    // than one that is going out.
    vHeat = (1.0 - t) * mix(0.55, 1.0, vLive);

    // World space throughout: the group is an identity transform.
    vec4 mv = viewMatrix * vec4(here + binormal * side * halfWidth, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ca=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uStrength;

  uniform float uSharp;
  uniform float uGlowFalloff;
  uniform float uTear;
  uniform float uTearScale;
  uniform float uTearCross;
  uniform float uTearSpeed;
  uniform float uTearBias;
  uniform float uHeatBias;
  uniform float uCoreSize;
  uniform float uSmoke;

  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform float uStrandFade;
  uniform float uPassOpacity;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uSoftFade;

  uniform vec3  uColorCore;
  uniform vec3  uColorFlame;
  uniform vec3  uColorEmber;
  uniform vec3  uColorSmoke;

  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vSeed;
  varying float vLive;
  varying float vHeat;
  varying float vViewZ;

  ${O}
  ${F}

  void main() {
    if (vLive <= 0.002) discard;

    float v = clamp(abs(vSide), 0.0, 1.0);

    /* ---- the one field the fragment is read off ---- */
    float field = fbm3(vec3(
      vT * uTearScale - uTime * uTearSpeed,
      vSide * uTearCross,
      vSeed * 2.7
    )) * 0.5 + 0.5;

    #ifdef FLAME_GLOW
      // The halo does not tear — it is the heat *around* the fire, and heat has
      // no edges. It only thins with height, as everything here does.
      float profile = pow(1.0 - v, max(uGlowFalloff, 0.05));
      float alpha = profile * mix(1.0, 0.35, vT);
      float heat = clamp(vHeat * uHeatBias * profile, 0.0, 1.0);
      vec3 color = mix(uColorEmber, uColorFlame, heat);
    #else
      float profile = pow(1.0 - v, max(uSharp, 0.05));

      // The cut rises with height: solid at the root, shredded at the tip.
      float cut = mix(uTearBias * 0.35, uTearBias, vT) * clamp(uTear, 0.0, 1.0);
      float burn = smoothstep(cut, cut + 0.22, field);

      float alpha = profile * burn;
      // Temperature: the field, how far up the tongue it is, and how much of
      // the ribbon's width is left under it.
      float heat = clamp(field * profile * vHeat * uHeatBias, 0.0, 1.0);
      vec3 color = gradient4(uColorSmoke, uColorEmber, uColorFlame, uColorCore,
                             pow(heat, max(uCoreSize, 0.05)));
      // What is nearly out goes to smoke rather than merely dimming — the term
      // that keeps the crests of the fire from glowing as they die.
      color = mix(color, uColorSmoke, clamp((1.0 - burn) * uSmoke, 0.0, 1.0));
    #endif

    float flicker = 1.0 - uFlicker * hash11(floor(uTime * uFlickerSpeed) + uSeed);
    flicker *= 1.0 - uFlicker * 0.5 * hash11(floor(uTime * uFlickerSpeed * 1.7) + vSeed);

    alpha *= vLive * flicker * uStrength * uPassOpacity * uOpacity;
    // Some tongues are the body of the fire, most are wisps off it.
    alpha *= mix(1.0, clamp(uStrandFade, 0.0, 1.0), vStrand);

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function la(e=oa.FLAME){let t=e===oa.GLOW,n=new o({defines:t?{FLAME_GLOW:``,FLAME_BONES:40}:{FLAME_BONES:40},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({uSeed:{value:0},uStrength:{value:0},uRight:{value:new l(1,0,0)},uForward:{value:new l(0,0,1)},uBoneA:{value:Array.from({length:40},()=>new b)},uBoneB:{value:Array.from({length:40},()=>new b)},uBoneCount:{value:0},uThickness:{value:1},uOffset:{value:.02},uLimbRef:{value:.153},uLimbTaper:{value:.85},uBend:{value:1.9},uWrap:{value:1.1},uRate:{value:1.35},uLife:{value:.95},uSprout:{value:.35},uLength:{value:.62},uLengthVary:{value:.5},uLean:{value:.16},uClimb:{value:.35},uSway:{value:.13},uSwayPower:{value:1.4},uSwayScale:{value:2.1},uSwaySpeed:{value:1.6},uWidth:{value:.11},uWidthScale:{value:t?2.6:1},uWidthVary:{value:.45},uTaper:{value:1.15},uRootPinch:{value:.12},uBank:{value:.3},uSharp:{value:1.35},uGlowFalloff:{value:2.3},uTear:{value:.85},uTearScale:{value:2.9},uTearCross:{value:.8},uTearSpeed:{value:1.1},uTearBias:{value:.62},uHeatBias:{value:1.5},uCoreSize:{value:.85},uSmoke:{value:.55},uFlicker:{value:.22},uFlickerSpeed:{value:18},uStrandFade:{value:.55},uPassOpacity:{value:t?.3:1},uOpacity:{value:1},uGlow:{value:2.4},uSoftFade:{value:.3},uColorCore:{value:new c(1,.96,.82)},uColorFlame:{value:new c(1,.6,.14)},uColorEmber:{value:new c(.85,.2,.02)},uColorSmoke:{value:new c(.09,.03,.02)}}),vertexShader:sa,fragmentShader:ca});return n.userData.sync=e=>{let r=w.fire,i=w.global,a=n.uniforms;a.uRight.value.copy(e.right),a.uForward.value.copy(e.forward),a.uStrength.value=e.strength,a.uSeed.value=e.seed,a.uBoneA.value=e.boneA,a.uBoneB.value=e.boneB,a.uBoneCount.value=e.boneCount,a.uThickness.value=r.boneThickness,a.uOffset.value=r.flameOffset,a.uLimbRef.value=.09*e.height,a.uLimbTaper.value=r.flameLimbTaper,a.uBend.value=r.flameBend,a.uWrap.value=r.flameWrap,a.uRate.value=r.flameRate*i.speed,a.uLife.value=r.flameLife,a.uSprout.value=r.flameSprout,a.uLength.value=r.flameLength,a.uLengthVary.value=r.flameLengthVary*i.randomness,a.uLean.value=r.flameLean,a.uClimb.value=r.flameClimb*i.speed,a.uSway.value=r.flameSway*i.noiseStrength,a.uSwayPower.value=r.flameSwayPower,a.uSwayScale.value=r.flameSwayScale*i.noiseFrequency,a.uSwaySpeed.value=r.flameSwaySpeed*i.noiseSpeed,a.uWidth.value=r.flameWidth,a.uWidthScale.value=t?r.flameGlowWidth:1,a.uWidthVary.value=r.flameWidthVary*i.randomness,a.uTaper.value=r.flameTaper,a.uRootPinch.value=r.flameRootPinch,a.uBank.value=r.flameBank,a.uSharp.value=r.flameSharp,a.uGlowFalloff.value=r.flameGlowFalloff,a.uTear.value=r.flameTear,a.uTearScale.value=r.flameTearScale*i.noiseFrequency,a.uTearCross.value=r.flameTearCross,a.uTearSpeed.value=r.flameTearSpeed*i.noiseSpeed,a.uTearBias.value=r.flameTearBias,a.uHeatBias.value=r.flameHeat*i.shaderIntensity,a.uCoreSize.value=r.flameCoreSize,a.uSmoke.value=r.flameSmoke,a.uFlicker.value=r.flameFlicker,a.uFlickerSpeed.value=r.flameFlickerSpeed,a.uStrandFade.value=r.flameStrandFade,a.uPassOpacity.value=t?r.flameGlowOpacity:1,a.uOpacity.value=r.flameOpacity*i.opacity,a.uGlow.value=r.flameGlow,a.uSoftFade.value=r.flameSoftFade,a.uColorCore.value.copy(E(r.colorFlameCore)),a.uColorFlame.value.copy(E(r.colorFlameBody)),a.uColorEmber.value.copy(E(r.colorFlameEmber)),a.uColorSmoke.value.copy(E(r.colorFlameSmoke))},n}var ua=Object.freeze({BODY:0,CORONA:1}),da=Object.freeze({FLAME:0,GLOW:1}),fa=2.399963229728653,pa=`
  #define TAU 6.283185307179586
  #define GOLDEN 2.399963229728653

  uniform vec3  uBase;
  uniform vec3  uRight;
  uniform vec3  uForward;
  uniform float uHeight;

  uniform float uOrbRadius;
  uniform float uOrbRadiusVary;
  uniform float uOrbSeat;
  uniform float uOrbTilt;
  uniform float uOrbPrecess;
  uniform float uOrbRate;
  uniform float uOrbRateVary;
  uniform float uOrbBob;
  uniform float uOrbBobRate;
  uniform float uOrbSize;
  uniform float uOrbSizeVary;

  uniform vec4  uOrbBoneA[ORB_BONES];
  uniform vec4  uOrbBoneB[ORB_BONES];
  uniform float uOrbBoneCount;
  uniform float uOrbThickness;
  uniform float uOrbCling;
  uniform float uOrbCloud;
  uniform float uOrbSpiral;
  uniform float uOrbWhip;

  /**
   * Which limb lane <lane> is bound to.
   *
   * Integer arithmetic on a small float, for the same reason the rest of this
   * block is hash-free: the CPU mirrors it exactly, and an orb the two sides
   * disagree about sheds its embers off a limb it is not on. The stride is
   * coprime with nothing in particular — it just has to walk the weighted
   * segment list fast enough that eight orbs do not all land on the spine.
   */
  int orbLimb(float lane) {
    float n = max(uOrbBoneCount, 1.0);
    return int(mod(floor(lane * 5.0 + 1.0), n));
  }

  /**
   * Where lane <lane> is if it is riding a *limb* rather than a ring.
   *
   * A tight helix about one bone: the orb runs the ring across the limb at
   * uOrbWhip times its own rate while sliding up and down the bone at
   * uOrbSpiral, so it corkscrews along a forearm and back. Because the radius
   * is the limb's own half-width plus uOrbCloud, it is *on* the arm at any
   * pose, and because the whole thing is read out of the same joint arrays the
   * tongues are, it swings through a cast with the arm.
   */
  vec3 limbPoint(float lane, float time) {
    int idx = orbLimb(lane);
    vec4 head = uOrbBoneA[idx];
    vec4 tail = uOrbBoneB[idx];

    vec3 axis = tail.xyz - head.xyz;
    float len = length(axis);
    vec3 dir = len > 1e-5 ? axis / len : vec3(0.0, 1.0, 0.0);

    vec3 ref = abs(dot(dir, uRight)) > 0.9 ? uForward : uRight;
    vec3 n1 = normalize(cross(dir, ref));
    vec3 n2 = cross(dir, n1);

    float rate = uOrbRate * (1.0 + uOrbRateVary * sin(lane * 3.3 + 0.7));
    float d = mod(lane, 2.0) < 1.0 ? 1.0 : -1.0;
    float a = lane * GOLDEN * 2.0 + time * rate * uOrbWhip * TAU * d;
    // Never quite reaching either joint: an orb sitting exactly on an elbow
    // stops dead for a moment at each end of its slide, and reads as stuck.
    float along = 0.5 + 0.42 * sin(time * uOrbSpiral * TAU * d + lane * 2.4);

    float radius = head.w * uOrbThickness + uOrbCloud;
    return mix(head.xyz, tail.xyz, along) + (n1 * cos(a) + n2 * sin(a)) * radius;
  }

  /** Where lane <lane> is at time <time>, in world space. */
  vec3 ringPoint(float lane, float time) {
    float radius = uOrbRadius * (1.0 + uOrbRadiusVary * sin(lane * 2.1 + 1.3));
    float rate   = uOrbRate * (1.0 + uOrbRateVary * sin(lane * 3.3 + 0.7));
    float tilt   = uOrbTilt * sin(lane * 1.7 + 0.5);
    float yaw    = lane * GOLDEN + time * uOrbPrecess * TAU;
    float dir    = mod(lane, 2.0) < 1.0 ? 1.0 : -1.0;
    float a      = lane * GOLDEN * 2.0 + time * rate * TAU * dir;

    /* 1 — on its own ring */
    vec3 p = vec3(cos(a) * radius, 0.0, sin(a) * radius);

    /* 2 — the ring, leaned over */
    float ct = cos(tilt);
    float st = sin(tilt);
    p = vec3(p.x, p.y * ct - p.z * st, p.y * st + p.z * ct);

    /* 3 — and turned about the body */
    float cy = cos(yaw);
    float sy = sin(yaw);
    p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);

    p.y += uOrbBob * sin(time * uOrbBobRate * TAU + lane * 2.4);

    return uBase
      + uRight * p.x
      + vec3(0.0, uOrbSeat * uHeight + p.y, 0.0)
      + uForward * p.z;
  }

  /**
   * The orbit the effect actually draws: the armillary ring at uOrbCling 0, the
   * helix about a bone at 1, and a lerp of the two in between — which is a
   * usable shape all the way across, because both are smooth closed forms of
   * time and the trail samples whichever one this is in the past.
   */
  vec3 orbitPoint(float lane, float time) {
    float cling = clamp(uOrbCling, 0.0, 1.0);
    if (cling >= 0.999) return limbPoint(lane, time);
    vec3 ring = ringPoint(lane, time);
    if (cling <= 0.001) return ring;
    return mix(ring, limbPoint(lane, time), cling);
  }

  /** How big lane <lane> is, metres. */
  float orbScale(float lane) {
    return uOrbSize * (1.0 + uOrbSizeVary * sin(lane * 4.7 + 2.1));
  }
`,ma=new l,ha=new l,ga=new l,_a=new l;function va(e,t,n,r){let i=xa(),a=Math.max(1,r.boneCount|0),o=Math.floor(t*5+1)%a,s=r.boneA[o],c=r.boneB[o];ma.set(c.x-s.x,c.y-s.y,c.z-s.z);let l=ma.length();l>1e-5?ma.multiplyScalar(1/l):ma.set(0,1,0);let u=Math.abs(ma.dot(r.right))>.9?r.forward:r.right;ha.crossVectors(ma,u).normalize(),ga.crossVectors(ma,ha);let d=i.rate*(1+i.rateVary*Math.sin(t*3.3+.7)),f=t%2<1?1:-1,p=t*fa*2+n*d*i.whip*Math.PI*2*f,m=.5+.42*Math.sin(n*i.spiral*Math.PI*2*f+t*2.4),h=s.w*i.thickness+i.cloud;return e.set(s.x+(c.x-s.x)*m,s.y+(c.y-s.y)*m,s.z+(c.z-s.z)*m),e.addScaledVector(ha,Math.cos(p)*h),e.addScaledVector(ga,Math.sin(p)*h),e}function ya(e,t,n,r){let i=xa(),a=Math.min(1,Math.max(0,i.cling));if(a>=.999)return va(e,t,n,r);let o=i.radius*(1+i.radiusVary*Math.sin(t*2.1+1.3)),s=i.rate*(1+i.rateVary*Math.sin(t*3.3+.7)),c=i.tilt*Math.sin(t*1.7+.5),l=t*fa+n*i.precess*Math.PI*2,u=t%2<1?1:-1,d=t*fa*2+n*s*Math.PI*2*u,f=Math.cos(d)*o,p=0,m=Math.sin(d)*o,h=Math.cos(c),g=Math.sin(c),_=p*h-m*g,v=p*g+m*h;p=_,m=v;let y=Math.cos(l),b=Math.sin(l),x=f*y+m*b,S=-f*b+m*y;return f=x,m=S,p+=i.bob*Math.sin(n*i.bobRate*Math.PI*2+t*2.4),e.copy(r.base),e.addScaledVector(r.right,f),e.y+=i.seat*r.height+p,e.addScaledVector(r.forward,m),a>.001&&e.lerp(va(_a,t,n,r),a),e}function ba(e){let t=xa();return t.size*(1+t.sizeVary*Math.sin(e*4.7+2.1))}function xa(){let e=w.fire,t=w.global;return{radius:e.orbRadius,radiusVary:e.orbRadiusVary,seat:e.orbSeat,tilt:e.orbTilt,precess:e.orbPrecess*t.speed,rate:e.orbRate*t.speed,rateVary:e.orbRateVary,bob:e.orbBob,bobRate:e.orbBobRate*t.speed,size:e.orbSize,sizeVary:e.orbSizeVary,cling:e.orbCling,thickness:e.boneThickness,cloud:e.orbCloud,spiral:e.orbSpiral*t.speed,whip:e.orbWhip}}function Sa(e,t){let n=xa();e.uBase.value.copy(t.base),e.uRight.value.copy(t.right),e.uForward.value.copy(t.forward),e.uHeight.value=t.height,e.uOrbRadius.value=n.radius,e.uOrbRadiusVary.value=n.radiusVary,e.uOrbSeat.value=n.seat,e.uOrbTilt.value=n.tilt,e.uOrbPrecess.value=n.precess,e.uOrbRate.value=n.rate,e.uOrbRateVary.value=n.rateVary,e.uOrbBob.value=n.bob,e.uOrbBobRate.value=n.bobRate,e.uOrbSize.value=n.size,e.uOrbSizeVary.value=n.sizeVary,e.uOrbBoneA.value=t.boneA,e.uOrbBoneB.value=t.boneB,e.uOrbBoneCount.value=t.boneCount,e.uOrbThickness.value=n.thickness,e.uOrbCling.value=n.cling,e.uOrbCloud.value=n.cloud,e.uOrbSpiral.value=n.spiral,e.uOrbWhip.value=n.whip}function Ca(){return{uBase:{value:new l},uRight:{value:new l(1,0,0)},uForward:{value:new l(0,0,1)},uHeight:{value:1.8},uOrbRadius:{value:1.05},uOrbRadiusVary:{value:.18},uOrbSeat:{value:.55},uOrbTilt:{value:.8},uOrbPrecess:{value:.06},uOrbRate:{value:.42},uOrbRateVary:{value:.22},uOrbBob:{value:.08},uOrbBobRate:{value:.35},uOrbSize:{value:.12},uOrbSizeVary:{value:.25},uOrbBoneA:{value:Array.from({length:40},()=>new b)},uOrbBoneB:{value:Array.from({length:40},()=>new b)},uOrbBoneCount:{value:0},uOrbThickness:{value:1},uOrbCling:{value:1},uOrbCloud:{value:.07},uOrbSpiral:{value:.22},uOrbWhip:{value:2.6}}}var wa=`
  uniform float uTime;
  uniform float uStrength;
  uniform float uSizeScale;
  uniform float uStretch;

  attribute float aOrb;

  varying vec3  vDir;
  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vLane;
  varying float vViewZ;

  ${pa}

  void main() {
    vLane = aOrb;
    vDir = normalize(position);

    vec3 here = orbitPoint(aOrb, uTime);
    vec3 ahead = orbitPoint(aOrb, uTime + 0.02);
    vec3 travel = ahead - here;
    travel = length(travel) > 1e-5 ? normalize(travel) : vec3(0.0, 1.0, 0.0);

    vec3 offset = position * orbScale(aOrb) * uSizeScale * max(uStrength, 0.0);
    offset += travel * dot(offset, travel) * uStretch;

    vec3 world = here + offset;

    // The stretch is small enough that the sphere's own normal is still the
    // right one to shade with — and a fireball is a volume, not a surface.
    vNormalW = vDir;
    vViewDir = cameraPosition - world;

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Ta=`
  uniform float uTime;
  uniform float uStrength;
  uniform float uSeed;

  uniform float uCoreFalloff;
  uniform float uRim;
  uniform float uRimPower;
  uniform float uCells;
  uniform float uCellScale;
  uniform float uCellWarp;
  uniform float uBoil;
  uniform float uHeat;
  uniform float uCoreSize;
  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform float uPassOpacity;
  uniform float uOpacity;
  uniform float uGlow;

  uniform vec3  uColorCore;
  uniform vec3  uColorFlame;
  uniform vec3  uColorEmber;
  uniform vec3  uColorSmoke;

  uniform float uGlobalGlow;

  varying vec3  vDir;
  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vLane;
  varying float vViewZ;

  ${O}
  ${F}

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    float ndv = clamp(dot(N, V), 0.0, 1.0);

    float core = pow(ndv, max(uCoreFalloff, 0.05));
    float rim = pow(1.0 - ndv, max(uRimPower, 0.05));

    #ifdef ORB_CORONA
      float alpha = core * uPassOpacity;
      float heat = clamp(core * uHeat, 0.0, 1.0);
      vec3 color = mix(uColorEmber, uColorFlame, heat);
    #else
      /* --- the convection, warped so the cells are not a lattice --- */
      vec3 seed = vec3(vLane * 7.31 + uSeed, 0.0, vLane * 3.17);
      vec3 p = vDir * uCellScale + seed;
      vec3 drift = vec3(0.0, -uTime * uBoil, uTime * uBoil * 0.31);
      vec3 warp = vec3(
        fbm3(p + drift),
        fbm3(p.yzx + drift * 1.3 + 19.7),
        fbm3(p.zxy + drift * 0.7 + 41.3)
      );
      float field = fbm3(p + warp * uCellWarp + drift) * 0.5 + 0.5;
      float cells = mix(1.0, field * 1.7, clamp(uCells, 0.0, 1.0));

      float heat = clamp(core * cells * uHeat + rim * uRim, 0.0, 1.0);
      vec3 color = gradient4(uColorSmoke, uColorEmber, uColorFlame, uColorCore,
                             pow(heat, max(uCoreSize, 0.05)));
      float alpha = clamp(core * mix(0.55, 1.0, cells) + rim * uRim * 0.7, 0.0, 1.0);
      alpha *= uPassOpacity;
    #endif

    float flicker = 1.0 - uFlicker * hash11(floor(uTime * uFlickerSpeed) + vLane * 5.3 + uSeed);

    alpha *= flicker * uOpacity * clamp(uStrength, 0.0, 1.0);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow * flicker;
    gl_FragColor = vec4(color, alpha);
  }
`;function Ea(e=ua.BODY){let t=e===ua.CORONA,n=new o({defines:t?{ORB_CORONA:``,ORB_BONES:40}:{ORB_BONES:40},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:t?2:0,toneMapped:!1,uniforms:D({...Ca(),uSeed:{value:0},uStrength:{value:0},uSizeScale:{value:t?2.6:1},uStretch:{value:.35},uCoreFalloff:{value:t?1.6:.85},uRim:{value:.55},uRimPower:{value:2.4},uCells:{value:.85},uCellScale:{value:2.6},uCellWarp:{value:.55},uBoil:{value:.9},uHeat:{value:1.35},uCoreSize:{value:.8},uFlicker:{value:.16},uFlickerSpeed:{value:16},uPassOpacity:{value:t?.32:1},uOpacity:{value:1},uGlow:{value:2.6},uColorCore:{value:new c(1,.97,.86)},uColorFlame:{value:new c(1,.62,.16)},uColorEmber:{value:new c(.9,.22,.03)},uColorSmoke:{value:new c(.1,.03,.01)}}),vertexShader:wa,fragmentShader:Ta});return n.userData.sync=e=>{let r=w.fire,i=w.global,a=n.uniforms;Sa(a,e),a.uStrength.value=e.strength,a.uSeed.value=e.seed,a.uSizeScale.value=t?r.orbCoronaSize:1,a.uStretch.value=r.orbStretch,a.uCoreFalloff.value=t?r.orbCoronaFalloff:r.orbFalloff,a.uRim.value=r.orbRim,a.uRimPower.value=r.orbRimPower,a.uCells.value=r.orbCells,a.uCellScale.value=r.orbCellScale*i.noiseFrequency,a.uCellWarp.value=r.orbCellWarp*i.noiseStrength,a.uBoil.value=r.orbBoil*i.noiseSpeed,a.uHeat.value=r.orbHeat*i.shaderIntensity,a.uCoreSize.value=r.orbCoreSize,a.uFlicker.value=r.orbFlicker,a.uFlickerSpeed.value=r.orbFlickerSpeed,a.uPassOpacity.value=t?r.orbCoronaOpacity:1,a.uOpacity.value=r.orbOpacity*i.opacity,a.uGlow.value=r.orbGlow,a.uColorCore.value.copy(E(r.colorOrbCore)),a.uColorFlame.value.copy(E(r.colorOrbFlame)),a.uColorEmber.value.copy(E(r.colorOrbEmber)),a.uColorSmoke.value.copy(E(r.colorOrbSmoke))},n}var Da=`
  #define PI 3.141592653589793

  uniform float uTime;
  uniform float uStrength;
  uniform float uSeed;

  uniform float uSpan;
  uniform float uRise;
  uniform float uWander;
  uniform float uWanderScale;
  uniform float uWanderSpeed;

  uniform float uWidth;
  uniform float uWidthScale;
  uniform float uTaper;
  uniform float uHeadSwell;

  attribute float aStrand;

  varying float vT;
  varying float vSide;
  varying float vLane;
  varying float vViewZ;

  ${O}
  ${pa}

  /** A point on one trail. @param t 0 at the orb, 1 at the far end. */
  vec3 trailPoint(float t, float lane) {
    float age = clamp(t, 0.0, 1.0) * uSpan;
    vec3 p = orbitPoint(lane, uTime - age);

    // What the gas did after the orb left it.
    p.y += uRise * age;
    float y = age * uWanderScale - uTime * uWanderSpeed;
    float grow = uWander * age;
    p += uRight * snoise(vec3(lane * 4.1 + uSeed, y, 0.0)) * grow;
    p += uForward * snoise(vec3(lane * 4.1 + uSeed + 17.3, y, 3.7)) * grow;
    return p;
  }

  void main() {
    float t = position.x;
    float side = position.y;
    vT = t;
    vSide = side;
    vLane = aStrand;

    vec3 here = trailPoint(t, aStrand);

    float step_ = 0.02;
    float ahead = t + step_;
    float flip = 1.0;
    if (ahead > 1.0) { ahead = t - step_; flip = -1.0; }
    vec3 next = trailPoint(ahead, aStrand);
    vec3 tangent = (next - here) * flip;
    tangent = length(tangent) > 1e-5 ? normalize(tangent) : vec3(0.0, 1.0, 0.0);

    vec3 toCamera = normalize(cameraPosition - here);
    vec3 binormal = cross(tangent, toCamera);
    float bl = length(binormal);
    binormal = bl > 1e-4 ? binormal / bl : vec3(1.0, 0.0, 0.0);

    /* ---- width ---- */
    // Scaled by the orb's own size, so a bigger ball drags a fatter wake without
    // a second slider to keep in step. Swollen at the head so the trail leaves
    // the ball rather than being stuck to it with a seam.
    float taper = pow(1.0 - t, max(uTaper, 0.05));
    float swell = 1.0 + uHeadSwell * (1.0 - smoothstep(0.0, 0.25, t));
    float halfWidth = uWidth * uWidthScale * orbScale(aStrand) * taper * swell;
    halfWidth *= max(uStrength, 0.0);

    vec4 mv = viewMatrix * vec4(here + binormal * side * halfWidth, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Oa=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uStrength;

  uniform float uSharp;
  uniform float uGlowFalloff;
  uniform float uTear;
  uniform float uTearScale;
  uniform float uTearSpeed;
  uniform float uTearBias;
  uniform float uHeat;
  uniform float uCoreSize;
  uniform float uCool;
  uniform float uEndFade;
  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform float uPassOpacity;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uSoftFade;

  uniform vec3  uColorCore;
  uniform vec3  uColorFlame;
  uniform vec3  uColorEmber;
  uniform vec3  uColorSmoke;

  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying float vT;
  varying float vSide;
  varying float vLane;
  varying float vViewZ;

  ${O}
  ${F}

  void main() {
    float v = clamp(abs(vSide), 0.0, 1.0);

    float field = fbm3(vec3(
      vT * uTearScale - uTime * uTearSpeed,
      v * 1.3,
      vLane * 6.7 + uSeed
    )) * 0.5 + 0.5;

    // Temperature falls with age, and the fall is sharpened by uCool so the
    // orb keeps a white-hot collar instead of fading out of one.
    float cooled = pow(1.0 - clamp(vT, 0.0, 1.0), max(uCool, 0.05));

    #ifdef TRAIL_GLOW
      float profile = pow(1.0 - v, max(uGlowFalloff, 0.05));
      float alpha = profile * cooled;
      vec3 color = mix(uColorEmber, uColorFlame, cooled);
    #else
      float profile = pow(1.0 - v, max(uSharp, 0.05));
      float cut = mix(uTearBias * 0.2, uTearBias, vT) * clamp(uTear, 0.0, 1.0);
      float burn = smoothstep(cut, cut + 0.25, field);

      float alpha = profile * burn;
      float heat = clamp(field * profile * cooled * uHeat, 0.0, 1.0);
      vec3 color = gradient4(uColorSmoke, uColorEmber, uColorFlame, uColorCore,
                             pow(heat, max(uCoreSize, 0.05)));
    #endif

    // Dissolved at the far end, so a trail has no visible cut.
    alpha *= 1.0 - smoothstep(1.0 - max(uEndFade, 1e-3), 1.0, vT);

    float flicker = 1.0 - uFlicker * hash11(floor(uTime * uFlickerSpeed) + vLane * 3.9 + uSeed);
    alpha *= flicker * uStrength * uPassOpacity * uOpacity;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function ka(e=da.FLAME){let t=e===da.GLOW,n=new o({defines:t?{TRAIL_GLOW:``,ORB_BONES:40}:{ORB_BONES:40},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:D({...Ca(),uSeed:{value:0},uStrength:{value:0},uSpan:{value:.9},uRise:{value:.35},uWander:{value:.22},uWanderScale:{value:2.4},uWanderSpeed:{value:.8},uWidth:{value:1.35},uWidthScale:{value:t?2.8:1},uTaper:{value:.85},uHeadSwell:{value:.45},uSharp:{value:1.4},uGlowFalloff:{value:2.2},uTear:{value:.8},uTearScale:{value:3.2},uTearSpeed:{value:.9},uTearBias:{value:.6},uHeat:{value:1.5},uCoreSize:{value:.75},uCool:{value:1.3},uEndFade:{value:.25},uFlicker:{value:.14},uFlickerSpeed:{value:14},uPassOpacity:{value:t?.32:1},uOpacity:{value:1},uGlow:{value:2.4},uSoftFade:{value:.35},uColorCore:{value:new c(1,.96,.84)},uColorFlame:{value:new c(1,.55,.12)},uColorEmber:{value:new c(.8,.17,.02)},uColorSmoke:{value:new c(.08,.03,.02)}}),vertexShader:Da,fragmentShader:Oa});return n.userData.sync=e=>{let r=w.fire,i=w.global,a=n.uniforms;Sa(a,e),a.uStrength.value=e.strength,a.uSeed.value=e.seed,a.uSpan.value=r.trailSpan,a.uRise.value=r.trailRise,a.uWander.value=r.trailWander*i.noiseStrength,a.uWanderScale.value=r.trailWanderScale*i.noiseFrequency,a.uWanderSpeed.value=r.trailWanderSpeed*i.noiseSpeed,a.uWidth.value=r.trailWidth,a.uWidthScale.value=t?r.trailGlowWidth:1,a.uTaper.value=r.trailTaper,a.uHeadSwell.value=r.trailHeadSwell,a.uSharp.value=r.trailSharp,a.uGlowFalloff.value=r.trailGlowFalloff,a.uTear.value=r.trailTear,a.uTearScale.value=r.trailTearScale*i.noiseFrequency,a.uTearSpeed.value=r.trailTearSpeed*i.noiseSpeed,a.uTearBias.value=r.trailTearBias,a.uHeat.value=r.trailHeat*i.shaderIntensity,a.uCoreSize.value=r.trailCoreSize,a.uCool.value=r.trailCool,a.uEndFade.value=r.trailEndFade,a.uFlicker.value=r.trailFlicker,a.uFlickerSpeed.value=r.trailFlickerSpeed,a.uPassOpacity.value=t?r.trailGlowOpacity:1,a.uOpacity.value=r.trailOpacity*i.opacity,a.uGlow.value=r.trailGlow,a.uSoftFade.value=r.trailSoftFade,a.uColorCore.value.copy(E(r.colorTrailCore)),a.uColorFlame.value.copy(E(r.colorTrailFlame)),a.uColorEmber.value.copy(E(r.colorTrailEmber)),a.uColorSmoke.value.copy(E(r.colorTrailSmoke))},n}var Aa=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ja=`
  uniform float uTime;
  uniform float uQuadSize;    // metres the quad covers, edge to edge
  uniform float uRadius;      // burn radius, metres
  uniform float uFeather;     // metres the edge fades over
  uniform float uTear;        // how far out of round the boundary is dragged

  uniform float uChar;        // opacity of the crust — the actual darkness
  uniform float uCharScale;
  uniform float uCharContrast;
  uniform float uCrackScale;
  uniform float uCrackWidth;
  uniform float uCracks;
  uniform float uWarp;
  uniform float uCrawl;
  uniform float uEmbers;
  uniform float uEmberScale;
  uniform float uRing;
  uniform float uRingWidth;
  uniform float uSweep;
  uniform float uSweepSpeed;
  uniform float uFalloff;     // how the light dies back toward the lip
  uniform float uPulse;
  uniform float uPulseSpeed;

  uniform float uFront;       // 0..1 — how far the burn has spread
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uGlow;
  uniform vec3  uColorChar;
  uniform vec3  uColorCrack;
  uniform vec3  uColorEmber;
  uniform vec3  uColorRing;

  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${O}
  ${F}

  #define TAU 6.28318530718

  void main() {
    /* ---- uv → metres, measured from the centre of the burn ---- */
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float d = length(p);

    /* ---- the boundary, dragged out of round ---- */
    // Sampled on the *bearing* — the one place angular noise is the right tool,
    // because this is a boundary and nothing else is measured off it.
    vec2 bearing = d > 1e-4 ? p / d : vec2(1.0, 0.0);
    float lobe = snoise(vec3(bearing * 2.3, uSeed)) * 0.6
               + snoise(vec3(bearing * 5.1, uSeed + 7.3)) * 0.4;
    float edge = uRadius * max(uFront, 0.0) * (1.0 + lobe * uTear);

    float inside = 1.0 - smoothstep(edge - max(uFeather, 1e-3), edge, d);
    if (inside <= 0.001) discard;

    /* ---- how far in we are, and how the light falls off with it ---- */
    float u = clamp(d / max(edge, 1e-3), 0.0, 1.0);
    float core = pow(1.0 - u, max(uFalloff, 0.05));

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU + uSeed);
    float crawl = uTime * uCrawl;

    /* ---- the char ---- */
    vec3 cp = vec3(p * uCharScale, uSeed);
    float grain = fbm3(cp) * 0.5 + 0.5;
    grain = pow(clamp(grain, 0.0, 1.0), max(uCharContrast, 0.05));
    // Blackest under the feet, only stained at the rim.
    float char_ = clamp(uChar * grain * mix(0.35, 1.0, core), 0.0, 1.0) * inside;

    /* ---- the cracks ---- */
    vec3 wp = vec3(p * uCrackScale, crawl + uSeed);
    vec3 warp = vec3(fbm3(wp * 0.5), fbm3(wp.yzx * 0.5 + 11.3), 0.0) * uWarp;
    float field = fbm3(wp + warp);
    // Distance to the zero crossing: a network of splits, not a field of blobs.
    float crack = 1.0 - smoothstep(0.0, max(uCrackWidth, 1e-3), abs(field));
    crack *= uCracks * core;

    /* ---- the embers glittering in it ---- */
    float speck = snoise01(vec3(p * uEmberScale, crawl * 0.6 + uSeed + 31.7));
    float embers = pow(clamp(speck, 0.0, 1.0), 9.0) * uEmbers * mix(0.3, 1.0, core);

    /* ---- the lip, still burning ---- */
    float lip = 1.0 - smoothstep(0.0, max(uRingWidth, 1e-3), abs(d - edge));
    lip *= uRing;

    // One bright arc turning around the burn, so the ring is never uniform.
    float sweep = 0.5 + 0.5 * sin(atan(bearing.y, bearing.x) - uTime * uSweepSpeed * TAU);
    lip *= mix(1.0, sweep, clamp(uSweep, 0.0, 1.0));

    /* ---- put it together ---- */
    vec3 light = uColorCrack * crack + uColorEmber * embers + uColorRing * lip;
    light *= breathe * uGlow * uGlobalGlow;

    float lit = clamp(crack + embers + lip, 0.0, 4.0);
    vec3 color = mix(uColorChar, light, clamp(lit, 0.0, 1.0));

    // Black where the stone is, blown out where a seam is.
    float alpha = max(char_, lit * inside) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color, alpha);
  }
`;function Ma(){let e=new o({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:D({uQuadSize:{value:4},uRadius:{value:1.4},uFeather:{value:.25},uTear:{value:.12},uChar:{value:.9},uCharScale:{value:1.6},uCharContrast:{value:1.5},uCrackScale:{value:1.9},uCrackWidth:{value:.16},uCracks:{value:1.4},uWarp:{value:.6},uCrawl:{value:.25},uEmbers:{value:1.1},uEmberScale:{value:5.5},uRing:{value:1.2},uRingWidth:{value:.16},uSweep:{value:.45},uSweepSpeed:{value:.18},uFalloff:{value:1.4},uPulse:{value:.18},uPulseSpeed:{value:.6},uFront:{value:1},uSeed:{value:0},uFade:{value:0},uOpacity:{value:1},uGlow:{value:2.4},uColorChar:{value:new c(.02,.012,.008)},uColorCrack:{value:new c(1,.35,.05)},uColorEmber:{value:new c(1,.75,.3)},uColorRing:{value:new c(1,.5,.1)}}),vertexShader:Aa,fragmentShader:ja});return e.userData.sync=t=>{let n=w.fire,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uFade.value=t.fade,i.uFront.value=t.front,i.uSeed.value=t.seed,i.uFeather.value=n.fieldFeather,i.uTear.value=n.fieldTear,i.uChar.value=n.fieldChar,i.uCharScale.value=n.fieldCharScale*r.noiseFrequency,i.uCharContrast.value=n.fieldCharContrast,i.uCrackScale.value=n.fieldCrackScale*r.noiseFrequency,i.uCrackWidth.value=n.fieldCrackWidth,i.uCracks.value=n.fieldCracks*r.shaderIntensity,i.uWarp.value=n.fieldWarp*r.noiseStrength,i.uCrawl.value=n.fieldCrawl*r.noiseSpeed,i.uEmbers.value=n.fieldEmbers*r.shaderIntensity,i.uEmberScale.value=n.fieldEmberScale*r.noiseFrequency,i.uRing.value=n.fieldRing*r.shaderIntensity,i.uRingWidth.value=n.fieldRingWidth,i.uSweep.value=n.fieldSweep,i.uSweepSpeed.value=n.fieldSweepSpeed*r.speed,i.uFalloff.value=n.fieldFalloff,i.uPulse.value=n.fieldPulse,i.uPulseSpeed.value=n.fieldPulseSpeed,i.uOpacity.value=n.fieldOpacity*r.opacity,i.uGlow.value=n.fieldGlow,i.uColorChar.value.copy(E(n.colorFieldChar)),i.uColorCrack.value.copy(E(n.colorFieldCrack)),i.uColorEmber.value.copy(E(n.colorFieldEmber)),i.uColorRing.value.copy(E(n.colorFieldRing))},e}var Na=96,Pa=44,Fa=16,Ia=2,La=96,Q={},$=new l,Ra=new l,za=new l,Ba=new c,Va=new l,Ha=new l,Ua=new l,Wa=new l,Ga=class{constructor(e){this.ctx=e,this.character=e.character,this.group=new y,this.group.name=`FireBoost`,this.group.layers.set(k.VFX),this.group.matrixAutoUpdate=!1,this.group.visible=!1,e.scene.add(this.group),this.active=!1,this.age=0,this.cooldown=0,this.strength=0,this._seed=0,this._tongueCount=1,this._orbCount=1,this._boneA=Array.from({length:40},()=>new b),this._boneB=Array.from({length:40},()=>new b),this._boneCount=0,this._light=null,this._lightBoost=0,this._createFlames(),this._createOrbs(),this._createGround(),this._createParticles(),this._state={base:new l,right:new l(1,0,0),forward:new l(0,0,1),height:1.8,strength:0,seed:0,boneA:this._boneA,boneB:this._boneB,boneCount:0},this._fieldState={radius:1,quadSize:1,fade:0,front:0,seed:0}}_createFlames(){this.flameGeometry=Ve(Pa,Na),this.glowMaterial=la(oa.GLOW),this.flameMaterial=la(oa.FLAME),this.flameMaterials=[this.glowMaterial,this.flameMaterial],this.flameMeshes=[];for(let[e,t]of this.flameMaterials.entries()){let n=new r(this.flameGeometry,t);n.name=`FireBoost:flame${e}`,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.set(k.VFX),n.renderOrder=11+e*2,this.group.add(n),this.flameMeshes.push(n)}}_createOrbs(){this.trailGeometry=Ve(La,Fa),this.orbGeometry=He(Ia,Fa),this.trailMaterials=[ka(da.GLOW),ka(da.FLAME)],this.trailMeshes=[];for(let[e,t]of this.trailMaterials.entries()){let n=new r(this.trailGeometry,t);n.name=`FireBoost:trail${e}`,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.set(k.VFX),n.renderOrder=9+e,this.group.add(n),this.trailMeshes.push(n)}this.orbMaterials=[Ea(ua.CORONA),Ea(ua.BODY)],this.orbMeshes=[];for(let[e,t]of this.orbMaterials.entries()){let n=new r(this.orbGeometry,t);n.name=`FireBoost:orb${e}`,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.set(k.VFX),n.renderOrder=15+e,this.group.add(n),this.orbMeshes.push(n)}}_createGround(){this.fieldGeometry=new v(1,1,1,1).rotateX(-Math.PI/2),this.fieldMaterial=Ma(),this.field=new r(this.fieldGeometry,this.fieldMaterial),this.field.name=`FireBoost:burn`,this.field.layers.set(k.VFX),this.field.frustumCulled=!1,this.field.renderOrder=6,this.group.add(this.field)}_createParticles(){let e=this.ctx.particles;this.embers=e.get(`fire.embers`,{capacity:3e3,shape:I.SOFT,additive:!0,curl:!0,softFade:.3}),this.embers.uniforms.uDrag.value=1.3,this.embers.uniforms.uEndSize.value=.1,this.embers.uniforms.uSizeIn.value=.04,this.embers.uniforms.uFadeIn.value=.05,this.embers.uniforms.uFadeOut.value=.5,this.smoke=e.get(`fire.smoke`,{capacity:1200,shape:I.SMOKE,additive:!1,curl:!0,softFade:.6}),this.smoke.uniforms.uDrag.value=1,this.smoke.uniforms.uEndSize.value=2.8,this.smoke.uniforms.uSizeIn.value=.2,this.smoke.uniforms.uFadeIn.value=.18,this.smoke.uniforms.uFadeOut.value=.35,this.smoke.uniforms.uTurbFrequency.value=.4,this.smoke.uniforms.uTurbSpeed.value=.25,this.emberEmitter=new L,this.orbEmitter=new L,this.smokeEmitter=new L,this.groundEmitter=new L}get instanceCount(){return this.active?this._tongueCount*this.flameMeshes.length+this._orbCount*4:0}get remaining(){return this.active?Math.max(0,w.fire.duration-this.age):0}get isReady(){return!this.active&&this.cooldown<=0}_envelope(){let e=w.fire,t=Math.max(.1,e.duration),n=Math.max(.01,e.rampIn),r=Math.max(.01,e.rampOut),i=t-this.age,a=N.outCubic(A(this.age/n)),o=N.inOutCubic(A(i/r));return A(Math.min(a,o))}activate(){return this.cooldown>0?!1:(this.age=0,this.strength=0,this.active=!0,this._seed=Math.random()*100,this.emberEmitter.reset(),this.orbEmitter.reset(),this.smokeEmitter.reset(),this.groundEmitter.reset(),this.group.visible=!0,this._light||=this.ctx.lights.acquire(),this._sync(0),this._activateFx(),!0)}cancel(){this.active&&(this.active=!1,this.age=0,this.strength=0,this.group.visible=!1,this.ctx.lights.release(this._light),this._light=null,this._sync(0),this._releaseAura())}_expire(){this._expireFx(),this.active=!1,this.age=0,this.strength=0,this.group.visible=!1,this.ctx.lights.release(this._light),this._light=null,this.cooldown=Math.max(0,w.fire.cooldown),this._sync(0)}_releaseAura(){pe(0,this.character.position.y,this.character.height,w.fire,`fire`)}update(e){if(this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-e)),!this.active){this.strength=0,this._releaseAura();return}this.age+=e,this.strength=this._envelope(),this._sync(this.strength),this._bodyFx(e),this._orbFx(e),this._groundFx(e),this._updateLight(e),this.ctx.shake.rumble(w.fire.rumble*w.global.cameraShake*this.strength,e),this.age>=Math.max(.1,w.fire.duration)&&this._expire()}_sync(e){let t=w.fire,n=w.global,r=this._state,i=this.character,a=i.facing;r.base.copy(i.position),r.forward.set(Math.sin(a),0,Math.cos(a)),r.right.set(Math.cos(a),0,-Math.sin(a)),r.height=i.height,r.strength=e,r.seed=this._seed,this._syncSkeleton(),this._tongueCount=Math.max(1,Math.min(Na,Math.round(t.flames))),this.flameGeometry.instanceCount=this._tongueCount;for(let e of this.flameMaterials)e.userData.sync(r);this._orbCount=Math.max(0,Math.min(Fa,Math.round(t.orbs))),this.orbGeometry.instanceCount=this._orbCount,this.trailGeometry.instanceCount=this._orbCount;for(let e of this.orbMaterials)e.userData.sync(r);for(let e of this.trailMaterials)e.userData.sync(r);let o=e>.002&&this._orbCount>0;for(let e of this.orbMeshes)e.visible=o&&t.orbOpacity>.001;for(let e of this.trailMeshes)e.visible=o&&t.trailOpacity>.001;this._syncGround(e),pe(e,r.base.y,r.height,t,`fire`),this.embers.setGradient(E(t.colorEmberA),E(t.colorEmberB),E(t.colorEmberC),E(t.colorEmberD)),this.embers.uniforms.uGravity.value.set(0,t.emberRise,0),this.embers.uniforms.uSizeScale.value=t.emberSize*n.particleSize*7,this.embers.uniforms.uLifeScale.value=t.emberLifetime*.5*n.particleLifetime,this.embers.uniforms.uSpeedScale.value=n.particleSpeed,this.embers.uniforms.uOpacity.value=n.opacity,this.embers.uniforms.uGlow.value=t.emberGlow*n.glow,this.embers.uniforms.uTurbulence.value=t.emberTurbulence*n.turbulence,this.smoke.setGradient(E(t.colorSmokeA),E(t.colorSmokeB),E(t.colorSmokeC),E(t.colorSmokeD)),this.smoke.uniforms.uGravity.value.set(0,t.smokeRise,0),this.smoke.uniforms.uSizeScale.value=t.smokeSize*n.particleSize*7,this.smoke.uniforms.uLifeScale.value=t.smokeLifetime*.5*n.particleLifetime,this.smoke.uniforms.uSpeedScale.value=n.particleSpeed,this.smoke.uniforms.uOpacity.value=n.opacity,this.smoke.uniforms.uGlow.value=t.smokeGlow,this.smoke.uniforms.uTurbulence.value=t.smokeTurbulence*n.turbulence}_syncGround(e){let t=w.fire,n=this._state,r=Math.max(.05,t.fieldRadius),i=this._fieldState;i.radius=r,i.quadSize=(r*(1+Math.max(0,t.fieldTear))+t.fieldFeather+.3)*2,i.fade=e*(.54+.46*A(this.age/.8)),i.front=A(e)**.45,i.seed=this._seed,this.fieldMaterial.userData.sync(i),this.field.visible=e>.002&&t.fieldOpacity>.001,this.field.position.set(n.base.x,n.base.y+t.fieldHeight,n.base.z),this.field.scale.set(i.quadSize,1,i.quadSize)}_syncSkeleton(){let e=this._state,t=this.character.writeBoneSegments(this._boneA,this._boneB);if(t===0){let n=e.height;this._boneA[0].set(e.base.x,e.base.y+n*.08,e.base.z,n*.09),this._boneB[0].set(e.base.x,e.base.y+n*.95,e.base.z,0),t=1}this._boneCount=t,e.boneCount=t}_bonePoint(e,t){let n=w.fire,r=this._state,i=Math.max(1,this._boneCount),a=Math.min(i-1,Math.floor(Math.random()*i)),o=this._boneA[a],s=this._boneB[a];Va.set(s.x-o.x,s.y-o.y,s.z-o.z);let c=Va.length();c>1e-5?Va.multiplyScalar(1/c):Va.set(0,1,0);let l=Math.abs(Va.dot(r.right))>.9?r.forward:r.right;Ha.crossVectors(Va,l).normalize(),Ua.crossVectors(Va,Ha);let u=Math.random()*Math.PI*2;Wa.copy(Ha).multiplyScalar(Math.cos(u)).addScaledVector(Ua,Math.sin(u));let d=Math.random();return t.set(o.x+(s.x-o.x)*d,o.y+(s.y-o.y)*d,o.z+(s.z-o.z)*d),t.addScaledVector(Wa,o.w*n.boneThickness+e),t}_bodyFx(e){let t=w.fire,n=w.global,r=T.uTime.value,i=this.strength,a=Math.round(this.emberEmitter.tick(e,t.emberRate*i)*n.particleCount);a>0&&(this._bonePoint(.05,$),za.copy(Wa).setY(0),za.lengthSq()<1e-6&&za.copy(this._state.right),za.normalize().multiplyScalar(.35).setY(1).normalize(),Q.position=$,Q.radius=.1,Q.direction=za,Q.speed=t.emberSpeed,Q.speedVariance=.8,Q.spread=.7,Q.inherit=null,Q.anchor=null,Q.size=.1,Q.sizeVariance=.7,Q.life=t.emberLifetime,Q.lifeVariance=.55,Q.spin=0,Q.tint=null,Q.time=r,this.embers.emit(a,Q));let o=Math.round(this.smokeEmitter.tick(e,t.smokeRate*i)*n.particleCount);o>0&&(this._bonePoint(.12,$),Q.position=$,Q.radius=.22,Q.direction=za.set(0,1,0),Q.speed=t.smokeSpeed,Q.speedVariance=.7,Q.spread=.55,Q.inherit=null,Q.anchor=null,Q.size=.34,Q.sizeVariance=.5,Q.life=t.smokeLifetime,Q.lifeVariance=.45,Q.spin=.35,Q.tint=null,Q.time=r,this.smoke.emit(o,Q))}_orbFx(e){let t=w.fire,n=w.global;if(this._orbCount<=0)return;let r=Math.round(this.orbEmitter.tick(e,t.orbEmberRate*this.strength)*n.particleCount);if(r<=0)return;let i=T.uTime.value,a=Math.floor(Math.random()*this._orbCount);ya($,a,i,this._state),ya(Ra,a,i+.01,this._state),za.copy(Ra).sub($),za.lengthSq()<1e-9&&za.set(0,1,0),za.normalize().multiplyScalar(-1).setY(.55).normalize(),Q.position=$,Q.radius=ba(a)*.9,Q.direction=za,Q.speed=t.orbEmberSpeed,Q.speedVariance=.75,Q.spread=.85,Q.inherit=null,Q.anchor=null,Q.size=.08,Q.sizeVariance=.65,Q.life=t.emberLifetime*.8,Q.lifeVariance=.5,Q.spin=0,Q.tint=null,Q.time=i,this.embers.emit(r,Q)}_groundFx(e){let t=w.fire,n=this.groundEmitter.tick(e,t.groundRate*this.strength);if(!(n<=0))for(let e=0;e<n;e++){let e=Math.random()*Math.PI*2,n=Math.sqrt(Math.random())*t.groundSpread;$.copy(this._state.base),$.x+=Math.cos(e)*n,$.z+=Math.sin(e)*n,this.ctx.decals.spawn(R.SCORCH,$,{radius:t.groundRadius*M(.7,1.3),life:t.groundLife,intensity:t.groundIntensity*this.strength,colorA:E(t.colorGround),colorB:E(t.colorGroundEmber),height:.016})}}_updateLight(e){if(!this._light)return;let t=w.fire,n=T.uTime.value,r=1-A(t.lightFlicker)*(.5+.5*Math.sin(n*t.lightFlickerSpeed))*(.6+.4*Math.sin(n*t.lightFlickerSpeed*2.7+1.3));$.copy(this._state.base),$.y+=t.lightHeight,Ba.copy(E(t.lightColor)),this.ctx.lights.set(this._light,$,Ba,t.lightIntensity*this.strength*r+this._lightBoost,t.lightRadius*(1+this._lightBoost*.02),e),this._lightBoost=Math.max(0,this._lightBoost-this._lightBoost*3.8*e-.45*e)}_activateFx(){let e=w.fire,t=w.global,n=T.uTime.value,r=this._state;this.ctx.decals.spawn(R.SHOCKWAVE,r.base,{radius:e.ringRadius*t.explosionIntensity,life:.7,width:.042,intensity:.52,colorA:E(e.colorGroundEmber),colorB:E(e.colorBurstC)}),this.ctx.decals.spawn(R.SCORCH,r.base,{radius:e.groundRadius*2.6,life:e.groundLife*2,intensity:e.groundIntensity*.86,colorA:E(e.colorGround),colorB:E(e.colorGroundEmber),height:.014}),$.copy(r.base),$.y+=r.height*.45,Q.position=$,Q.radius=e.burstSpread,Q.direction=za.set(0,1,0),Q.speed=e.emberSpeed*2.4,Q.speedVariance=.85,Q.spread=.9,Q.inherit=null,Q.anchor=null,Q.size=.14,Q.sizeVariance=.75,Q.life=e.emberLifetime*1.4,Q.lifeVariance=.6,Q.spin=0,Q.tint=null,Q.time=n,this.embers.emit(Math.round(e.burstEmbers*t.particleCount),Q),this.ctx.flash.trigger(E(e.colorFlash),e.activateFlash*.42*t.explosionIntensity),this.ctx.shake.add(e.activateShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),18),this._lightBoost=e.lightIntensity*.38*t.explosionIntensity}_expireFx(){let e=w.fire,t=w.global,n=this._state;$.copy(n.base),$.y+=n.height*.5,$.copy(n.base),$.y+=n.height*.5,Q.position=$,Q.radius=e.burstSpread*1.1,Q.direction=za.set(0,1,0),Q.speed=e.smokeSpeed*1.8,Q.speedVariance=.8,Q.spread=.9,Q.inherit=null,Q.anchor=null,Q.size=.42,Q.sizeVariance=.5,Q.life=e.smokeLifetime*1.3,Q.lifeVariance=.45,Q.spin=.35,Q.tint=null,Q.time=T.uTime.value,this.smoke.emit(Math.round(e.endSmoke*t.particleCount),Q),this.ctx.flash.trigger(E(e.colorFlash),e.endFlash*t.explosionIntensity)}dispose(){this.cancel(),this.flameGeometry.dispose(),this.trailGeometry.dispose(),this.orbGeometry.dispose(),this.fieldGeometry.dispose(),this.fieldMaterial.dispose();for(let e of this.flameMaterials)e.dispose();for(let e of this.trailMaterials)e.dispose();for(let e of this.orbMaterials)e.dispose();this.group.parent?.remove(this.group)}};async function Ka(e){let t=_e({pack:`linear-ext`,host:e,config:he,AbilityManager:ri,ParticleEngine:et,DecalSystem:it,BurstSystem:nn,AimController:gi,frame:T,sigils:bi,Editor:wi,builders:{pyre:`_buildPyre`,kraken:`_buildKraken`,electrical:`_buildElectrical`,earth:`_buildEarth`,portal:`_buildPortal`,aether:`_buildAether`,firePortal:`_buildFirePortal`},extraBuilders:[`_buildGate`,`_buildRingTemplate`,`_buildScribeTemplate`,`_buildBoost`,`_buildMagic`,`_buildFire`]}),{settings:n}=he,r=t.ctx,i={scene:r.scene,particles:r.particles,lights:r.lights,decals:r.decals,bursts:r.bursts,shake:r.shake,flash:r.flash,character:e.character},a={boost:{buff:new Ki(i),config:n.boost,label:ae?.label??`Electric Boost`},magic:{buff:new aa(i),config:n.magic,label:de?.label??`Magic Boost`},fire:{buff:new Ga(i),config:n.fire,label:fe?.label??`Fire Boost`}};t.buffs=a,t.extras=Object.entries(a).map(([e,t])=>({action:e,label:t.label})),t.action=t=>{let n=a[t];if(!n)return null;let{buff:r,config:i,label:o}=n;return r.active?(r.cancel(),`${o} released`):r.activate()?(i.playAnimation&&(e.character.playCast(i.castAnim),e.character.castLunge()),o):`Not ready`};let o=t.update;t.update=(e,t)=>{o(e,t);for(let{buff:t}of Object.values(a))t.update(e)};let s=t.clear;return t.clear=()=>{s();for(let{buff:e}of Object.values(a))e.cancel()},t.alwaysUpdate=!0,t}export{Ka as create};