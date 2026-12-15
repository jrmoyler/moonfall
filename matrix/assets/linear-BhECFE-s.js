import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{E as t,Ht as n,Kt as r,Nr as i,Tr as a,_ as o,ai as s,at as c,cn as l,ft as u,ii as d,l as f,lr as p,lt as m,mn as h,nt as g,pn as _,q as v,tn as y,u as ee,ut as te,yn as ne,z as re}from"./three.core-DmEIKn_3.js";import{t as ie}from"./lil-gui.esm-BsdZdNnU.js";import{t as ae}from"./createRuntime-CRAiC2my.js";var oe=e({CAST_ANIMATIONS:()=>se,CastShape:()=>ce,DEFAULT_SETTINGS:()=>pe,ELEMENTS:()=>le,ELEMENT_META:()=>ue,applySettings:()=>me,castShapeOf:()=>de,resetSettings:()=>he,settings:()=>b,snapshotSettings:()=>ge,zoneRadiusOf:()=>fe}),se=[`cast1`,`cast2`,`cast3`],b={global:{timeScale:1,speed:1,lifetime:1,glow:1,shaderIntensity:1,noiseStrength:1,noiseFrequency:1,noiseSpeed:1,turbulence:1,randomness:1,particleCount:1,particleLifetime:1,particleSpeed:1,particleSize:1,emissionRate:1,lightIntensity:1,lightRadius:1,distortion:1,fresnel:1,opacity:1,animationSpeed:1,cameraShake:1,explosionIntensity:1},aim:{shaftWidth:.42,headLength:2.6,headWidth:1.35,round:.12,startOffset:.9,edge:.09,edgeGlow:2.6,softness:.06,fill:.3,fillFalloff:1.1,opacity:1,stripes:.55,stripeSharp:.62,stripeDepth:.55,scrollSpeed:2.4,pulse:.28,pulseSpeed:2.2,noise:.45,noiseScale:1.6,noiseSpeed:.35,crystals:.55,crystalScale:2.4,baseRing:.62,baseRingWidth:.06,tipGlyph:.9,tipGlyphSize:1.15,tipSpin:.45,rangeArc:.55,reveal:.055,colorCore:`#ecfbff`,colorEdge:`#3fb4ff`,colorInvalid:`#ff6a5c`,height:.035},zone:{boundary:.34,boundaryGlow:1.8,boundaryBias:.35,liner:.05,softness:.05,fill:.22,fillFalloff:1.5,rings:2,ringWidth:.05,ringSpeed:.35,crawl:.75,crawlScale:1.3,crawlSpeed:.45,noise:.4,noiseScale:1.2,ticks:24,tickLength:.42,tickWidth:.2,tickSpin:.06,sweep:.55,sweepSpeed:.4,core:.85,coreSize:.4,crosshair:.5,crosshairLength:1.1,pulse:.22,pulseSpeed:2,reach:.7,reachWidth:.05,reachDashes:64,reachDashGap:.42,reachSpin:.03,reachLead:.9,reachSegments:192,opacity:1,reveal:.07,snap:1.18,height:.035,colorCore:`#eaf7ff`,colorEdge:`#7c6bff`,colorInvalid:`#ff6a5c`},character:{castBlendIn:.12,castBlendOut:.3,turnToAim:!0,turnRate:2e-4,castLean:.34,castRecoil:.16,castSettle:2.6},ice:{range:15,minRange:2.5,speed:26,lifetime:3.6,cooldown:.4,castAnim:`cast3`,widthNear:.55,width:2.5,widthCurve:.75,spikeCount:190,density:1,clumping:1.35,scatter:.55,frontBias:.85,heightNear:.5,height:3.1,heightCurve:1.7,heightJitter:.55,crown:.55,peak:1.45,peakWidth:.28,rubble:.42,rubbleScale:.3,radius:.41,radiusJitter:.93,taper:.69,facets:7,roughness:.09,bend:.66,lean:.42,leanJitter:1.5,twist:1,riseTime:.17,riseOvershoot:.26,riseStagger:.09,settle:.55,shatterDelay:.6,sinkTime:1,colorDeep:`#3e737a`,colorIce:`#8adaff`,colorRim:`#f2feff`,colorCore:`#638797`,opacity:.92,depthTint:1.15,fresnel:2.3,fresnelPower:2.4,translucency:1.5,envIntensity:.9,facetSharp:.68,fracture:.62,fractureScale:6.5,veins:.45,veinScale:3.2,glint:1.1,glintScale:34,glintSpeed:.7,frostLine:.5,glow:.85,edgeGlow:1.1,birthGlow:1.6,birthFade:.45,frostSpread:1.35,frostRate:3.6,frostLife:7,frostIntensity:.85,frostCrystals:1.5,colorFrost:`#f0f9ff`,colorFrostEdge:`#79b6dd`,shockRadius:5.5,colorShockA:`#5fd0ff`,colorShockB:`#f2feff`,mistRate:260,mistSize:1.15,mistSpeed:1.3,mistLifetime:2.8,mistOpacity:.05,mistRise:.35,colorMistA:`#f2feff`,colorMistB:`#cdefff`,colorMistC:`#a9e4ff`,colorMistD:`#09304c`,shardRate:150,shardSize:.075,shardSpeed:7,shardLifetime:1.7,shardGravity:-14,colorShardA:`#f2feff`,colorShardB:`#a9e4ff`,colorShardC:`#a9e4ff`,colorShardD:`#12496f`,sparkleRate:130,sparkleSize:.055,sparkleSpeed:3.4,sparkleLifetime:2.6,sparkleRise:1.6,sparkleTurbulence:.55,colorSparkleA:`#f2feff`,colorSparkleB:`#57c9ff`,colorSparkleC:`#a9e4ff`,colorSparkleD:`#041e32`,lightIntensity:9,lightRadius:13,lightColor:`#7fd4ff`,burstSize:3.6,burstIntensity:.75,burstShards:90,impactShake:.7,impactFlash:.12,shakeDuration:.9,rumble:.06,colorBurstA:`#a9e4ff`,colorBurstB:`#cdefff`,colorBurstC:`#f2feff`,colorFlash:`#f2feff`},thunder:{range:24,minRange:2,speed:105,lifetime:.45,fadeTime:.5,cooldown:.5,castAnim:`cast2`,handHeight:1.28,handForward:.55,handSide:.16,endHeight:.35,sag:.22,strands:9,spread:.75,spreadNear:.05,spreadCurve:1.6,twist:.45,twistSpeed:.8,branchDim:.72,jitter:.34,jitterScale:.85,octaves:4,jitterFalloff:.55,crawl:3.2,pinch:.14,converge:.8,width:.025,widthTip:.43,widthCurve:1.09,coreWidth:1.31,coreSharp:4.95,glowWidth:5.7,glowFalloff:2.4,glowOpacity:.49,softFade:.78,restrike:24,flicker:.3,flickerSpeed:34,strandFlash:.5,tipGlow:2,tipLength:.08,colorCore:`#ffffff`,colorInner:`#c9ecff`,colorOuter:`#3aa0ff`,colorHalo:`#0b3fc8`,glow:2.3,opacity:1,arcRate:.9,arcRadius:1.5,arcLife:.6,arcIntensity:1,arcBranches:.6,scorchRadius:.5,scorchLife:6.5,scorchIntensity:.45,colorArc:`#9fdcff`,colorScorch:`#080b11`,colorEmber:`#4aa8ff`,shockRadius:6.5,colorShockA:`#c9ecff`,colorShockB:`#ffffff`,sparkRate:240,sparkSize:.16,sparkSpeed:9,sparkLifetime:.5,sparkGravity:-12,sparkStretch:.18,colorSparkA:`#ffffff`,colorSparkB:`#ffffff`,colorSparkC:`#c9ecff`,colorSparkD:`#1e5b95`,moteRate:90,moteSize:.05,moteSpeed:1.5,moteLifetime:1.6,moteRise:1,moteTurbulence:.7,colorMoteA:`#ffffff`,colorMoteB:`#c9ecff`,colorMoteC:`#3aa0ff`,colorMoteD:`#02195f`,smokeRate:50,smokeSize:1,smokeSpeed:1.1,smokeLifetime:2.2,smokeOpacity:.06,smokeRise:.55,colorSmokeA:`#3d546e`,colorSmokeB:`#33475e`,colorSmokeC:`#33475e`,colorSmokeD:`#1c2938`,debrisRate:24,debrisSize:.055,debrisSpeed:5,debrisLifetime:1.3,debrisGravity:-17,colorDebrisA:`#252c36`,colorDebrisB:`#1c222a`,colorDebrisC:`#1c222a`,colorDebrisD:`#1c222a`,lightIntensity:26,lightRadius:17,lightColor:`#63b8ff`,lightFlicker:.4,lightFlickerSpeed:26,muzzleSize:.55,muzzleIntensity:1.9,castFlash:.1,colorMuzzleA:`#3aa0ff`,colorMuzzleB:`#c9ecff`,colorMuzzleC:`#ffffff`,colorCastFlash:`#c9ecff`,burstSize:3,burstIntensity:1.4,burstSparks:170,burstDebris:45,impactShake:.8,shakeDuration:.55,impactFlash:.28,rumble:.03,colorBurstA:`#3aa0ff`,colorBurstB:`#c9ecff`,colorBurstC:`#ffffff`,colorFlash:`#c9ecff`},meteor:{range:20,minRange:3,speed:21,lifetime:2.2,fadeTime:1.6,cooldown:.9,castAnim:`cast1`,handHeight:1.35,handForward:.6,handSide:.2,endHeight:.75,arc:2.6,arcCurve:.85,radius:.8,facets:3,lumpiness:.26,lumpScale:1.5,surfaceRoughness:.16,cuts:9,cutDepth:.28,craters:5,craterDepth:.18,craterSize:.5,spin:3.4,chargeCurve:1.6,crackScale:.95,crackWidth:.045,crackBranches:.5,crackGlow:2.2,crackFlow:.7,crackFlowSpeed:.9,rockScale:3.4,facetTint:.5,cavity:.25,soot:.6,rimHeat:.7,leadGlow:.9,leadSharp:2.6,glow:.75,envIntensity:1.25,colorRock:`#6e675f`,colorChar:`#17130f`,colorCrack:`#ff6a12`,colorHot:`#fff3d0`,trailSpan:7,trailWidth:.66,trailHeadSize:1.8,trailPlume:1.1,trailWakeSpread:.22,trailRise:.35,trailBulge:.18,trailBulgeScale:.34,trailVortex:0,trailRingFrequency:0,trailRingSpeed:4,trailCurl:0,trailTurbulence:2.94,trailWarp:.45,trailTongue:.94,trailStreamStretch:1.13,trailLick:3.1,trailWisps:.81,trailShred:1.57,trailOctaves:5,trailSpeed:4.62,trailBuoyancy:3.5,trailDetachment:.9,trailNoiseStrength:.78,trailNoiseFrequency:3.23,trailSoftness:.42,trailFlicker:.74,trailDensity:2.09,trailSoot:1.42,trailCoreClarity:.54,trailSteps:35,trailGlow:3.06,trailOpacity:.96,trailTailFade:.71,trailBurnout:1.2,trailTempCore:1920,trailTempEdge:1590,trailEmissionCurve:4.79,trailHeatFocus:1.54,trailHeatFalloff:2.46,trailHeatFollow:.26,trailTailHeat:.36,trailPalette:.62,trailScatter:1.99,trailScatterFalloff:4.4,colorFlameMid:`#ffb02e`,colorFlameEdge:`#ff3d10`,colorFlameSmoke:`#181616`,chunkCount:18,chunkScale:.28,chunkSpeed:7.5,chunkForward:.55,chunkLoft:1,chunkGravity:-17,chunkSpin:6,chunkCool:2.6,chunkLinger:.5,chunkSink:1,emberRate:180,emberSize:.1,emberSpeed:2.4,emberLifetime:1.5,emberRise:1.5,emberGlow:1.2,emberTurbulence:.5,colorEmberA:`#fff3d0`,colorEmberB:`#ff9a2e`,colorEmberC:`#ff3b0d`,colorEmberD:`#2b0d05`,sparkRate:110,sparkSize:.14,sparkSpeed:6.5,sparkLifetime:.8,sparkGravity:-11,sparkStretch:.16,colorSparkA:`#fffdf2`,colorSparkB:`#ffd27a`,colorSparkC:`#ff6a12`,colorSparkD:`#3d1103`,smokeRate:70,smokeSize:1.1,smokeSpeed:1.2,smokeLifetime:3,smokeOpacity:.12,smokeRise:.9,colorSmokeA:`#6b503f`,colorSmokeB:`#3b2c25`,colorSmokeC:`#241b17`,colorSmokeD:`#141010`,debrisSize:.06,debrisSpeed:6,debrisLifetime:1.5,debrisGravity:-18,colorDebrisA:`#3a322c`,colorDebrisB:`#2a231e`,colorDebrisC:`#1c1714`,colorDebrisD:`#151110`,fissureRadius:5.2,fissureLife:6.5,fissureArms:6,fissureWander:1.6,fissureBranches:.75,fissureBranchLength:.85,fissureWidth:.14,fissureHeat:1.5,fissurePulse:1,fissureGrowth:9,fissureRockSize:.3,scorchRadius:2.8,scorchLife:8,scorchIntensity:.95,shockRadius:6,colorScorch:`#0d0907`,colorShockA:`#ff9a2e`,colorShockB:`#fff3d0`,lightIntensity:16,lightRadius:14,lightColor:`#ff8a3c`,lightFlicker:.25,lightFlickerSpeed:13,muzzleSize:0,muzzleIntensity:1.6,castFlash:.08,colorCastFlash:`#ff9a2e`,burstSize:3.6,burstIntensity:1,burstTurbulence:2,burstEmbers:260,burstSparks:180,burstDebris:90,burstSmoke:70,impactShake:1,shakeDuration:1.1,impactFlash:.3,rumble:.04,colorFlash:`#ff9a2e`},beam:{range:26,minRange:3,charge:.42,speed:150,lifetime:1.15,fadeTime:.4,cooldown:1.6,castAnim:`cast1`,handHeight:1.3,handForward:.72,handSide:0,endHeight:1,radiusNear:.16,radius:.77,radiusCurve:1.27,flare:1.74,flareWidth:.09,throb:0,throbScale:4.8,throbSpeed:2.6,wander:0,wanderScale:.9,wanderSpeed:.7,coreWidth:.2,coreSharp:1.55,coreFill:.6,shellWidth:1,shellRim:1.15,shellFill:.18,shellOpacity:.95,haloWidth:2.75,haloRim:4.3,haloOpacity:.14,edgePower:2.2,ripple:.2,rippleBands:2.2,rippleScale:4.25,rippleSpeed:2,streak:1.1,streakSharp:.45,streakScale:4.2,streakBands:1.8,streakGlow:.55,flowSpeed:7,mouthGlow:1.6,mouthLength:.1,tipGlow:.6,tipLength:.09,softFade:.62,colorCore:`#ffffff`,colorInner:`#d3f4ff`,colorOuter:`#3ec6ff`,colorHalo:`#0d3ce0`,glow:.74,opacity:.29,coils:4,coilTurns:1.45,coilSpeed:-.69,coilRadius:1.88,coilFlare:.57,coilWidth:.1,coilWidthTip:1.9,coilSharp:2.2,coilPulse:.65,coilPulseFreq:3,coilPulseSpeed:1.6,coilGlow:8,coilOpacity:2,colorCoil:`#ffdc8c`,colorCoilEdge:`#ff6a12`,rings:10,ringSpeed:1.31,ringInner:2.42,ringOuter:2.73,ringSwell:.55,ringFade:.18,ringSharp:1.6,ringGlow:2.4,ringOpacity:.7,colorRing:`#9ceeff`,orbSize:.39,orbThrob:.11,orbThrobSpeed:6.9,orbTurbulence:.24,orbScale:2.2,orbFlow:.9,orbBands:5,orbRim:1.8,orbGlow:2.8,orbOpacity:1,scorchRate:1.1,scorchRadius:.7,scorchLife:7,scorchIntensity:.55,colorScorch:`#0a0d14`,colorEmber:`#4ad6ff`,dustRate:7,dustRadius:2.4,dustLife:.9,colorDustA:`#3d5c74`,colorDustB:`#9ceeff`,shockRate:3.5,shockRadius:7,colorShockA:`#3ec6ff`,colorShockB:`#ffffff`,sparkRate:300,sparkSize:.15,sparkSpeed:8,sparkLifetime:.55,sparkGravity:-9,sparkStretch:.22,sparkForward:.9,colorSparkA:`#ffffff`,colorSparkB:`#d3f4ff`,colorSparkC:`#3ec6ff`,colorSparkD:`#0b2f7a`,moteRate:120,moteSize:.06,moteSpeed:1.6,moteLifetime:1.5,moteRise:.9,moteTurbulence:.8,colorMoteA:`#ffffff`,colorMoteB:`#9ceeff`,colorMoteC:`#3ec6ff`,colorMoteD:`#06205e`,intakeRate:260,intakeRadius:2.6,intakeSpeed:7.5,smokeRate:90,smokeSize:1.1,smokeSpeed:1.4,smokeLifetime:2.4,smokeOpacity:.07,smokeRise:.7,colorSmokeA:`#41566d`,colorSmokeB:`#35485e`,colorSmokeC:`#2a3949`,colorSmokeD:`#1a2430`,debrisRate:34,debrisSize:.06,debrisSpeed:6,debrisLifetime:1.4,debrisGravity:-18,colorDebrisA:`#2b323c`,colorDebrisB:`#1f252d`,colorDebrisC:`#1a1f26`,colorDebrisD:`#1a1f26`,lightIntensity:30,lightRadius:20,lightColor:`#7fdcff`,lightPulse:.18,lightPulseSpeed:5,muzzleLightIntensity:16,muzzleLightRadius:9,chargeShake:.045,castFlash:.22,muzzleSize:1.1,muzzleIntensity:2,colorCastFlash:`#d3f4ff`,burstSize:4.2,burstIntensity:1.6,burstSparks:220,burstDebris:70,pulseRate:2.6,pulseSize:2.2,pulseIntensity:1.1,splashRate:260,impactShake:.9,shakeDuration:.7,burnShake:.09,impactFlash:.3,rumble:.05,colorBurstA:`#3ec6ff`,colorBurstB:`#d3f4ff`,colorBurstC:`#ffffff`,colorFlash:`#d3f4ff`},snare:{range:20,minRange:0,zoneRadius:4.4,speed:62,snapTime:.16,lifetime:2.6,fadeTime:.75,cooldown:1.4,castAnim:`cast2`,handHeight:1.24,handForward:.58,handSide:.18,leashStrands:3,leashSag:-.35,leashSpread:.22,leashKink:.3,leashWidth:1,leashCling:.12,strands:15,height:9.2,heightCurve:1.45,throat:.16,columnSpread:.25,columnCurve:2.88,columnFlare:.585,columnTwist:.22,columnSpin:1.26,columnKink:.27,columnWidth:1.86,columnTaper:1.09,tendrils:20,tendrilInner:0,tendrilReach:1.07,tendrilCurve:1.18,tendrilWander:1.41,tendrilArch:1.16,tendrilHug:.005,tendrilSpin:-.225,tendrilKink:.72,tendrilWidth:.75,tendrilDim:.8,rimArcs:14,rimSpan:.335,rimSpeed:-1.84,rimHeight:.98,rimJitter:.23,rimKink:.15,rimWidth:.85,rimDim:1,jitter:1,jitterScale:1.4,octaves:4,jitterFalloff:.55,crawl:2.4,pinch:.16,restrike:21,flicker:.26,flickerSpeed:30,strandFlash:.45,width:.032,coreSharp:4.4,glowWidth:6.2,glowFalloff:2.3,glowOpacity:.44,softFade:.7,colorCore:`#ffffff`,colorInner:`#dcd0ff`,colorOuter:`#8f6bff`,colorHalo:`#2a0e8c`,glow:2.2,opacity:1,fieldBoundary:.02,fieldBoundaryGlow:2.9,fieldFill:.65,fieldFalloff:3.6,fieldVeins:2.98,fieldVeinScale:2,fieldVeinSharp:.72,fieldWarp:.55,fieldCrawl:.5,fieldRings:2.4,fieldRingSpeed:.8,fieldSpokes:20,fieldSpokeLength:.5,fieldSpin:.05,fieldCore:1.3,fieldCoreSize:.22,fieldPulse:0,fieldPulseSpeed:3.95,fieldOpacity:1,fieldHeight:.03,colorField:`#8f6bff`,colorFieldEdge:`#ffffff`,arcRate:5,arcRadius:1.2,arcLife:.75,arcIntensity:.9,arcBranches:.7,trailRate:1.1,scorchRadius:1.6,scorchLife:7.5,scorchIntensity:.5,colorArc:`#c3b0ff`,colorEmber:`#8f6bff`,colorScorch:`#0b0813`,shockRadius:7,colorShockA:`#8f6bff`,colorShockB:`#ffffff`,sparkRate:320,sparkSize:.15,sparkSpeed:8.5,sparkLifetime:.55,sparkGravity:-13,sparkStretch:.2,colorSparkA:`#ffffff`,colorSparkB:`#dcd0ff`,colorSparkC:`#8f6bff`,colorSparkD:`#2a0e8c`,updraftRate:210,updraftSize:.07,updraftSpeed:6,updraftLifetime:1.4,updraftRise:5.5,updraftInset:.15,updraftTurbulence:.9,colorUpdraftA:`#8f6bff`,colorUpdraftB:`#dcd0ff`,colorUpdraftC:`#ffffff`,colorUpdraftD:`#1b0a5e`,smokeRate:70,smokeSize:1.05,smokeSpeed:1.2,smokeLifetime:2.4,smokeOpacity:.06,smokeRise:.6,colorSmokeA:`#4a4368`,colorSmokeB:`#3a3554`,colorSmokeC:`#2b2740`,colorSmokeD:`#191728`,debrisRate:30,debrisSize:.055,debrisSpeed:5.5,debrisLifetime:1.3,debrisGravity:-17,colorDebrisA:`#2a2733`,colorDebrisB:`#201e28`,colorDebrisC:`#1a1822`,colorDebrisD:`#1a1822`,lightIntensity:24,lightRadius:18,lightHeight:.38,lightColor:`#a98bff`,lightFlicker:.38,lightFlickerSpeed:24,muzzleSize:.5,muzzleIntensity:1.7,castFlash:.09,colorCastFlash:`#c3b0ff`,burstSize:2.8,burstIntensity:1.5,burstSparks:200,burstDebris:60,pulseRate:1.5,pulseSize:1.2,pulseIntensity:.5,ringRate:1.4,impactShake:.85,shakeDuration:.6,holdShake:.07,impactFlash:.26,rumble:.025,colorBurstA:`#8f6bff`,colorBurstB:`#dcd0ff`,colorBurstC:`#ffffff`,colorFlash:`#c3b0ff`},glacier:{range:18,minRange:0,zoneRadius:4.6,speed:44,snapTime:.22,lifetime:4.2,shatterDelay:.5,shatterStagger:.45,sinkTime:1.15,cooldown:1.6,castAnim:`cast3`,handHeight:1.22,handForward:.6,handSide:.18,spikeCount:220,density:1,ringShare:.6,coreShare:0,lateShare:.12,ringSeat:.94,ringScatter:.16,skirtSeat:.74,skirtBand:.42,skirtBias:.9,coreSpread:.16,ringHeight:1.4,ringWave:.61,skirtHeight:1.7,coreHeight:5.2,heightJitter:.65,ringLean:.33,skirtLean:.3,coreLean:.2,leanJitter:1.3,fan:1.16,twist:1,rubble:.53,rubbleScale:.34,radius:.375,radiusJitter:.94,taper:.36,facets:7,roughness:0,bend:0,riseTime:.2,riseOvershoot:.3,settle:.5,sweepTime:.42,skirtDelay:.1,skirtWave:.26,coreDelay:.2,stagger:.07,bloomSpread:.7,colorGlass:`#0e4a66`,colorEdge:`#ffffff`,colorPrismA:`#57f0ff`,colorPrismB:`#8f9bff`,colorCore:`#a8f4ff`,colorTip:`#ffffff`,body:1.37,edgePower:1.14,edgeGain:.81,dispersion:.73,pipe:1.09,tipBias:1.6,bands:1.4,pulseSpeed:.6,tipStart:.6,tipGlow:1.5,stria:.75,striaScale:6,envIntensity:.6,specular:2,glow:1,opacity:1,birthGlow:2.2,birthFade:.5,frontRough:.35,frontWidth:.12,frontGlow:2.4,shatterScale:7,shatterEdge:.08,shatterGlow:3,fieldBoundary:.4,fieldBoundaryGlow:2.4,fieldFill:.26,fieldFalloff:1.4,fieldPlates:1,fieldPlateScale:2.2,fieldSeam:.8,fieldFingers:.9,fieldFingerScale:1.6,fieldWarp:.5,fieldCrawl:.12,fieldRings:2.6,fieldRingSpeed:-.5,fieldSweep:.4,fieldSweepSpeed:.12,fieldCore:1,fieldCoreSize:.2,fieldPulse:.18,fieldPulseSpeed:1.6,fieldOpacity:1,fieldHeight:.03,colorField:`#a7e6ff`,colorFieldEdge:`#ffffff`,veil:.5,veilHeight:1.9,veilRadius:1.02,veilFlare:.32,veilBillow:.22,veilScale:1.4,veilStretch:.5,veilFlow:.4,veilErode:.55,veilFalloff:1.8,veilSpin:.02,veilSoftFade:.8,colorVeil:`#8cd2ff`,colorVeilCrest:`#ffffff`,trailFrostRate:2.2,trailFrostRadius:1,frostSpread:1.5,frostLife:7.5,frostIntensity:.85,frostCrystals:1.5,frostCollar:2.6,rimeRate:3,rimeRadius:1,colorFrost:`#f0f9ff`,colorFrostEdge:`#79b6dd`,shockRadius:7.5,ringRate:.9,colorShockA:`#8ee8ff`,colorShockB:`#ffffff`,mistRate:240,mistSize:1.1,mistSpeed:1.6,mistLifetime:3,mistOpacity:.055,mistRise:-.12,mistTurbulence:.4,colorMistA:`#f2feff`,colorMistB:`#cdefff`,colorMistC:`#8ec9e8`,colorMistD:`#0a2c42`,shardSize:.07,shardSpeed:6.5,shardLifetime:1.6,shardGravity:-15,breachShards:3,shatterShards:5,colorShardA:`#ffffff`,colorShardB:`#cdefff`,colorShardC:`#8ee8ff`,colorShardD:`#0a3c55`,glitterRate:150,glitterSize:.05,glitterSpeed:2.6,glitterLifetime:2.4,glitterRise:1.3,glitterTurbulence:.6,glitterGlow:1,colorGlitterA:`#ffffff`,colorGlitterB:`#6fe0ff`,colorGlitterC:`#bdeeff`,colorGlitterD:`#062434`,snowRate:110,snowSize:.045,snowSpeed:.9,snowLifetime:3.2,snowFall:-1.1,snowTurbulence:.85,snowGlow:.9,snowInset:.85,snowHeight:1.35,colorSnowA:`#ffffff`,colorSnowB:`#e4f9ff`,colorSnowC:`#a7e6ff`,colorSnowD:`#0c3348`,lightIntensity:14,lightRadius:16,lightHeight:.45,lightColor:`#8ee8ff`,muzzleSize:.55,muzzleIntensity:1.5,castFlash:.08,colorCastFlash:`#cdefff`,burstSize:4,burstIntensity:1.1,burstShards:120,burstMist:70,burstGlitter:140,vapourRate:1.6,vapourSize:1.4,vapourIntensity:.7,impactShake:.85,shakeDuration:.85,holdShake:.05,impactFlash:.2,rumble:.045,colorBurstA:`#a7e6ff`,colorBurstB:`#cdefff`,colorBurstC:`#ffffff`,colorFlash:`#cdefff`},camera:{distance:11.5,minDistance:3.5,maxDistance:30,zoomSpeed:1,zoomDamping:.002,minPolar:.35,maxPolar:1.32,fov:46,targetHeight:1.35,damping:.06,autoFrame:.35},environment:{sunIntensity:2.6,sunColor:`#e8f3ff`,sunAzimuth:2.95,sunElevation:.6,ambientIntensity:.14,ambientColor:`#8ea8d8`,hemiIntensity:.36,hemiSkyColor:`#bdd7ff`,hemiGroundColor:`#3a4552`,rimIntensity:1.1,rimColor:`#9ec2ff`,rimAzimuth:5.45,rimElevation:.35,envIntensity:.32,backgroundColor:`#121820`,fogEnabled:!0,fogColor:`#121820`,fogNear:26,fogFar:135,shadowBias:-8e-4,shadowRadius:2.2,floorColor:`#191f27`,floorTint:`#232b35`,floorRoughness:.88,floorSheen:.34,floorPool:.8,floorTexture:!1,floorTextureScale:12,floorNormalScale:.85,floorTexTint:.4,dustAmount:.85,contactShadow:.55},post:{enabled:!0,exposure:1.05,bloomStrength:.03,bloomRadius:.6,bloomThreshold:.88,vignette:.52,chromaticAberration:.4,contrast:1.12,saturation:1.08,temperature:-.03,lift:-.008,gain:1,grain:.045,distortion:.045,flashStrength:1}},ce=Object.freeze({LINE:`line`,ZONE:`zone`}),le=[`ice`,`thunder`,`meteor`,`beam`,`snare`,`glacier`],ue={ice:{label:`Frost Lance`,accent:`#5fd0ff`,key:`Q`,hint:`Frost Lance`},thunder:{label:`Storm Lance`,accent:`#7fb4ff`,key:`E`,hint:`Storm Lance`},meteor:{label:`Cinder Fall`,accent:`#ff8a3c`,key:`R`,hint:`Cinder Fall`},beam:{label:`Nova Beam`,accent:`#7ff0ff`,key:`F`,hint:`Nova Beam`},snare:{label:`Voltaic Snare`,accent:`#a98bff`,key:`V`,hint:`Voltaic Snare`,cast:ce.ZONE},glacier:{label:`Glacial Crown`,accent:`#8ee8ff`,key:`X`,hint:`Glacial Crown`,cast:ce.ZONE}};function de(e){return ue[e]?.cast??ce.LINE}function fe(e){return de(e)===ce.ZONE?b[e]?.zoneRadius??0:0}var pe=structuredClone(b);function me(e,t=b){for(let n of Object.keys(e)){let r=e[n];r&&typeof r==`object`&&!Array.isArray(r)?t[n]&&typeof t[n]==`object`&&me(r,t[n]):n in t&&(t[n]=r)}return t}function he(){me(structuredClone(pe))}function ge(){return structuredClone(b)}var _e=(e,t,n)=>e<t?t:e>n?n:e,x=e=>_e(e,0,1),S=(e,t,n)=>e+(t-e)*n,ve=(e,t,n)=>{let r=x((n-e)/(t-e||1e-6));return r*r*(3-2*r)},C=(e,t)=>e+Math.random()*(t-e);function w(e){let t=Math.sin(e*127.1)*43758.5453123;return t-Math.floor(t)}var T={linear:e=>e,inQuad:e=>e*e,outQuad:e=>e*(2-e),inOutQuad:e=>e<.5?2*e*e:-1+(4-2*e)*e,inCubic:e=>e*e*e,outCubic:e=>1-(1-e)**3,inOutCubic:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,outQuint:e=>1-(1-e)**5,outExpo:e=>e>=1?1:1-2**(-10*e),outBack:e=>1+2.70158*(e-1)**3+1.70158*(e-1)**2,outElastic:e=>{if(e===0||e===1)return e;let t=2*Math.PI/3;return 2**(-10*e)*Math.sin((e*10-.75)*t)+1},pop:e=>Math.sin(Math.min(1,e)*Math.PI)**.6},ye=new Map;function E(e){let t=ye.get(e);return t||(t=new o(e),ye.set(e,t)),t}var D=Object.freeze({WORLD:0,VFX:1,DISTORTION:2,CONTACT:3}),O=Object.freeze({IDLE:`idle`,TRAVEL:`travel`,IMPACT:`impact`,FADE:`fade`,DONE:`done`}),be=new s(0,1,0),xe=class{constructor(e,t){this.element=e,this.ctx=t,this.group=new g,this.group.name=`Ability:${e}`,this.group.layers.set(D.VFX),this.group.matrixAutoUpdate=!1,this.phase=O.IDLE,this.origin=new s,this.direction=new s(0,0,1),this.side=new s(1,0,0),this.length=1,this.front=0,this.u=0,this.position=new s,this.age=0,this.impactTime=0,this.fadeTime=0,this.light=null,this.lightColor=new o,this.lightBoost=0,this.createShaders(),this.createParticles()}get config(){return b[this.element]}get isActive(){return this.phase!==O.IDLE&&this.phase!==O.DONE}get isFinished(){return this.phase===O.DONE}get instanceCount(){return 0}createShaders(){}createParticles(){}onSpawn(){}onTravel(e){}onImpact(){}onFade(e,t){}onDestroy(){}get impactDuration(){return 1.1}get fadeDuration(){return 1.2}lightShimmer(){return .9+.1*Math.sin(this.age*9.3)*Math.sin(this.age*3.7)}spawn(e,t,n){this.origin.set(e.x,0,e.z),this.direction.copy(t).setY(0).normalize(),this.side.crossVectors(this.direction,be).normalize(),this.length=Math.max(.1,n),this.front=0,this.u=0,this.age=0,this.impactTime=0,this.fadeTime=0,this.lightBoost=0,this.phase=O.TRAVEL,this.position.copy(this.origin),this.light=this.ctx.lights.acquire(),this.group.visible=!0,this.onSpawn()}pointAt(e,t){return t.copy(this.origin).addScaledVector(this.direction,e*this.length)}advance(e){let t=this.config.speed*b.global.speed,n=T.outQuad(x(this.age/.08));this.front+=t*n*e;let r=this.u;return this.u=x(this.front/this.length),this.pointAt(this.u,this.position),this.u>=1&&r<1}update(e){if(this.isActive)switch(this.age+=e,this.phase){case O.TRAVEL:{let t=this.advance(e);this.onTravel(e),this._updateLight(e,1),t&&(this.phase=O.IMPACT,this.impactTime=0,this.onImpact());break}case O.IMPACT:{this.impactTime+=e;let t=x(this.impactTime/this.impactDuration);this.onFade(e,t),this._updateLight(e,1-T.inQuad(t)*.45),t>=1&&(this.phase=O.FADE,this.fadeTime=0);break}case O.FADE:{this.fadeTime+=e;let t=x(this.fadeTime/this.fadeDuration);this.onFade(e,1+t),this._updateLight(e,(1-t)*.35),t>=1&&(this.phase=O.DONE);break}default:break}}_updateLight(e,t){if(!this.light)return;let n=this.config;this.lightColor.copy(E(n.lightColor));let r=this.lightShimmer();this.ctx.lights.set(this.light,this.position,this.lightColor,n.lightIntensity*t*r+this.lightBoost,n.lightRadius*(1+this.lightBoost*.02),e),this.lightBoost=Math.max(0,this.lightBoost-this.lightBoost*4.5*e-.5*e)}destroy(){this.onDestroy(),this.ctx.lights.release(this.light),this.light=null,this.group.visible=!1,this.phase=O.IDLE}dispose(){this.group.parent?.remove(this.group)}},k=`
#ifndef NOISE_LIB_INCLUDED
#define NOISE_LIB_INCLUDED

vec3 mod289v3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289v4(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute289(vec4 x) { return mod289v4(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt4(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

vec2 hash21(float p) {
  vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

vec3 hash31(float p) {
  vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yzz) * p3.zyx);
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}

/* ---- Ashima / Stefan Gustavson simplex noise ---- */
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289v3(i);
  vec4 p = permute289(permute289(permute289(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt4(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

/** snoise remapped to 0..1 */
float snoise01(vec3 p) { return snoise(p) * 0.5 + 0.5; }

float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * snoise(p);
    p *= 2.02;
    a *= 0.5;
  }
  return v;
}

float fbm4(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * snoise(p);
    p = p * 2.03 + vec3(17.3, 5.1, 9.7);
    a *= 0.5;
  }
  return v;
}

/** Ridged multifractal — sharp filaments, ideal for flames and cracks. */
float ridged(vec3 p, int unusedOctaves) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * (1.0 - abs(snoise(p)));
    p *= 2.06;
    a *= 0.5;
  }
  return v;
}

/** Divergence-free curl noise — used to swirl particles and flames. */
vec3 curlNoise(vec3 p) {
  const float e = 0.12;
  vec3 dx = vec3(e, 0.0, 0.0);
  vec3 dy = vec3(0.0, e, 0.0);
  vec3 dz = vec3(0.0, 0.0, e);

  float x0 = snoise(p - dx), x1 = snoise(p + dx);
  float y0 = snoise(p - dy), y1 = snoise(p + dy);
  float z0 = snoise(p - dz), z1 = snoise(p + dz);

  vec3 pb = p + vec3(31.416, 47.853, 12.793);
  float bx0 = snoise(pb - dx), bx1 = snoise(pb + dx);
  float by0 = snoise(pb - dy), by1 = snoise(pb + dy);
  float bz0 = snoise(pb - dz), bz1 = snoise(pb + dz);

  float inv = 1.0 / (2.0 * e);
  vec3 grad1 = vec3(x1 - x0, y1 - y0, z1 - z0) * inv;
  vec3 grad2 = vec3(bx1 - bx0, by1 - by0, bz1 - bz0) * inv;
  return normalize(cross(grad1, grad2) + 1e-5);
}

/** Cheap 2D voronoi. Returns x = distance to closest cell, y = cell id hash. */
vec2 voronoi2(vec2 p) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  float minDist = 8.0;
  float id = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < minDist) { minDist = d; id = hash11(dot(n + g, vec2(31.7, 57.1))); }
    }
  }
  return vec2(sqrt(minDist), id);
}

mat2 rot2(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

#endif
`,A={uTime:{value:0},uDelta:{value:0},uResolution:{value:new d(1,1)},uSceneDepth:{value:null},uCameraNear:{value:.1},uCameraFar:{value:400},uEnvMap:{value:null},uLightDir:{value:new s(.45,.78,.44).normalize()},uShaderIntensity:{value:1},uGlobalGlow:{value:1}};function j(e={}){return{uTime:A.uTime,uResolution:A.uResolution,uSceneDepth:A.uSceneDepth,uCameraNear:A.uCameraNear,uCameraFar:A.uCameraFar,uLightDir:A.uLightDir,uShaderIntensity:A.uShaderIntensity,uGlobalGlow:A.uGlobalGlow,...e}}function Se(e){let t=new y({color:16777215,roughness:.16,metalness:0,flatShading:!0,transparent:!0,side:2,depthWrite:!0}),n={uTime:A.uTime,uColorDeep:{value:new o},uColorIce:{value:new o},uColorRim:{value:new o},uColorCore:{value:new o},uDensity:{value:1.15},uFresnel:{value:2.3},uFresnelPower:{value:2.4},uTranslucency:{value:1.5},uFacetSharp:{value:.68},uFracture:{value:.62},uFractureScale:{value:6.5},uVeins:{value:.45},uVeinScale:{value:3.2},uSparkle:{value:1.6},uSparkleScale:{value:34},uSparkleSpeed:{value:.7},uFrostLine:{value:.5},uGlow:{value:1.35},uEdgeGlow:{value:2},uBirthGlow:{value:3.2}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
         attribute float aSeed;
         attribute float aBirth;
         varying vec3  vIceLocal;
         varying vec3  vIceWorld;
         varying float vIceSeed;
         varying float vIceBirth;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         vIceLocal = transformed;
         vIceSeed = aSeed;
         vIceBirth = aBirth;
         #ifdef USE_INSTANCING
           vIceWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
         #else
           vIceWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
         #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         uniform float uTime;
         uniform vec3  uColorDeep;
         uniform vec3  uColorIce;
         uniform vec3  uColorRim;
         uniform vec3  uColorCore;
         uniform float uDensity;
         uniform float uFresnel;
         uniform float uFresnelPower;
         uniform float uTranslucency;
         uniform float uFacetSharp;
         uniform float uFracture;
         uniform float uFractureScale;
         uniform float uVeins;
         uniform float uVeinScale;
         uniform float uSparkle;
         uniform float uSparkleScale;
         uniform float uSparkleSpeed;
         uniform float uFrostLine;
         uniform float uGlow;
         uniform float uEdgeGlow;
         uniform float uBirthGlow;
         varying vec3  vIceLocal;
         varying vec3  vIceWorld;
         varying float vIceSeed;
         varying float vIceBirth;
         ${k}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           vec3  N   = normalize(normal);
           float ndv = clamp(dot(N, normalize(vViewPosition)), 0.0, 1.0);

           // Facing a facet you look down the long axis of the crystal; at a
           // grazing angle you are only clipping its edge.
           float thickness = clamp(ndv * uDensity, 0.0, 1.0);
           float fres = pow(1.0 - ndv, uFresnelPower) * uFresnel;

           // World space: crack planes keep a fixed physical scale, so a small
           // shard and a tall spike look cut from the same glacier.
           vec3  fp     = vIceWorld * uFractureScale + vIceSeed * 37.0;
           float cracks = smoothstep(0.55, 0.98, ridged(fp, 4));

           // Local space: veining follows each crystal's own axis.
           float veins = fbm3(vIceLocal * uVeinScale * 4.0 + vIceSeed * 11.0) * 0.5 + 0.5;
           veins = smoothstep(0.45, 0.92, veins);

           vec3 body = mix(uColorIce, uColorDeep, thickness);
           body = mix(body, uColorRim, veins * uVeins * 0.55);
           body = mix(body, uColorRim, cracks * uFracture * 0.4);

           // Rime gathers where the crystal left the floor.
           float rime = smoothstep(0.55, 0.0, vIceLocal.y) *
                        (0.5 + 0.5 * fbm3(vIceLocal * 9.0 + vIceSeed * 5.0));
           body = mix(body, uColorRim, clamp(rime, 0.0, 1.0) * uFrostLine);

           // Lift the facets that point at the camera so the silhouette reads as
           // a bundle of planes rather than one smooth mass.
           body *= mix(1.0, 0.55 + 0.9 * ndv, uFacetSharp);

           // Pinpoint glints, biased to the grazing angles where ice catches.
           float sp = snoise(vIceWorld * uSparkleScale +
                             vec3(0.0, uTime * uSparkleSpeed, 0.0) + vIceSeed * 23.0);
           sp = pow(clamp(sp, 0.0, 1.0), 14.0) * smoothstep(0.0, 0.7, fres + 0.3);

           diffuseColor.rgb *= body;

           // The rim *glow* rides a normalised 0..1 fresnel, not fres. fres
           // carries uFresnel (2.3 by default) because it also drives opacity,
           // and folding that gain into the emissive too was multiplying the
           // silhouette up past 4x white before any of the other terms landed.
           float rimAmount = pow(1.0 - ndv, uFresnelPower);

           vec3 glow = uColorRim * rimAmount * uEdgeGlow;
           glow += uColorCore * (cracks * uFracture * 0.8 + veins * uVeins * 0.35) * uTranslucency;
           glow += uColorRim * sp * uSparkle * 1.5;
           glow += uColorCore * vIceBirth * uBirthGlow;
           glow *= uGlow;

           // Soft ceiling. The terms above are independent and all peak at a
           // grazing angle, so they stack: without this a facet on the silhouette
           // sums to well over 10 and the crystal reads as a white blob with the
           // bloom pass smeared across it. A Reinhard rolloff leaves everything
           // under ~1 essentially untouched and asymptotes at 1/0.22 ≈ 4.5, so
           // the sliders still bite at the top of their range without blowing out.
           glow /= 1.0 + max(glow.r,max(glow.g,glow.b)) * 0.32;
           glow *= .7 + .3 * clamp(cracks + rimAmount,0.,1.);

           totalEmissiveRadiance += glow;

           // Thin at the edges, denser through the body and along the cracks.
           diffuseColor.a = clamp(diffuseColor.a * (0.62 + 0.5 * fres) + cracks * 0.12, 0.0, 1.0);
         }`)}),t.userData.uniforms=n,t.userData.sync=()=>{let e=b.ice,r=b.global;n.uColorDeep.value.copy(E(e.colorDeep)),n.uColorIce.value.copy(E(e.colorIce)),n.uColorRim.value.copy(E(e.colorRim)),n.uColorCore.value.copy(E(e.colorCore)),n.uDensity.value=e.depthTint,n.uFresnel.value=e.fresnel*r.fresnel,n.uFresnelPower.value=e.fresnelPower,n.uTranslucency.value=e.translucency,n.uFacetSharp.value=e.facetSharp,n.uFracture.value=e.fracture*r.shaderIntensity,n.uFractureScale.value=e.fractureScale*r.noiseFrequency,n.uVeins.value=e.veins*r.shaderIntensity,n.uVeinScale.value=e.veinScale*r.noiseFrequency,n.uSparkle.value=e.glint*r.shaderIntensity,n.uSparkleScale.value=e.glintScale,n.uSparkleSpeed.value=e.glintSpeed*r.noiseSpeed,n.uFrostLine.value=e.frostLine,n.uGlow.value=e.glow*r.glow,n.uEdgeGlow.value=e.edgeGlow,n.uBirthGlow.value=e.birthGlow,t.opacity=e.opacity*r.opacity,t.envMapIntensity=e.envIntensity},t.userData.sync(),t}var Ce=Math.PI*2,we=[0,.22,.5,.75,.92];function Te(e,t){return t+(1-t)*(1-e)**1.15}function Ee({seed:e=1,sides:t=6,taper:n=.13,roughness:r=.28,bend:i=.22}={}){let a=Math.max(3,Math.round(t)),o=Math.min(.9,Math.max(.01,n)),s=w(e*1.77)*Ce,c=Math.cos(s),l=Math.sin(s),u=e=>i*.5*e**1.6,d=[];for(let t=0;t<a;t++){let n=(w(e*3.13+t*7.7)-.5)*(Ce/a)*.55*r*3;d.push(t/a*Ce+n)}let f=we.map((t,n)=>{let i=Te(t,o)*.5,a=u(t),s=t+(w(e*5.9+n*2.3)-.5)*.06*r*(t>0);return d.map((o,u)=>{let d=1+(w(e*11.1+n*13.7+u*3.9)-.5)*r*1.3*(.35+.65*t),f=Math.max(.002,i*d);return[Math.cos(o)*f+c*a,s,Math.sin(o)*f+l*a]})}),p=u(1),m=[c*p+(w(e*17.3)-.5)*.09*r,1,l*p+(w(e*19.7)-.5)*.09*r],h=[0,0,0],g=[],_=e=>g.push(e[0],e[1],e[2]);for(let e=0;e<f.length-1;e++){let t=f[e],n=f[e+1];for(let e=0;e<a;e++){let r=(e+1)%a;_(t[e]),_(t[r]),_(n[e]),_(t[r]),_(n[r]),_(n[e])}}let y=f[f.length-1],te=f[0];for(let e=0;e<a;e++){let t=(e+1)%a;_(y[e]),_(y[t]),_(m),_(h),_(te[t]),_(te[e])}let ne=new ee;return ne.setAttribute(`position`,new v(g,3)),ne.computeVertexNormals(),ne}function De(e,t,n,r){return w(e*127.1+t*311.7+n*74.7+r*19.19)}function Oe(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=e-i,c=t-a,l=n-o,u=s*s*(3-2*s),d=c*c*(3-2*c),f=l*l*(3-2*l),p=De(i,a,o,r),m=De(i+1,a,o,r),h=De(i,a+1,o,r),g=De(i+1,a+1,o,r),_=De(i,a,o+1,r),v=De(i+1,a,o+1,r),y=De(i,a+1,o+1,r),ee=De(i+1,a+1,o+1,r),te=p+(m-p)*u,ne=h+(g-h)*u,re=_+(v-_)*u,ie=y+(ee-y)*u,ae=te+(ne-te)*d;return ae+(re+(ie-re)*d-ae)*f}function ke(e,t,n,r,i){let a=0,o=.5,s=1;for(let c=0;c<i;c++)a+=o*(Oe(e*s,t*s,n*s,r+c*7.7)*2-1),s*=2.03,o*=.5;return a}function Ae({seed:e=1,detail:t=3,lumpiness:n=.26,noiseScale:r=1.5,roughness:i=.16,cuts:a=7,cutDepth:o=.2,craters:s=5,craterDepth:l=.18,craterSize:u=.5}={}){let d=new c(1,_e(Math.round(t),0,3)).toNonIndexed(),f=d.attributes.position.array,p=(e,t)=>{let n=Math.acos(2*w(e)-1),r=w(t)*Ce,i=Math.sin(n);return{x:i*Math.cos(r),y:Math.cos(n),z:i*Math.sin(r)}},m=[];for(let t=0;t<Math.max(0,Math.round(a));t++){let n=p(e*2.3+t*9.1,e*5.7+t*4.3);n.offset=1-o*(.35+.9*w(e*13.1+t*6.7)),m.push(n)}let h=[];for(let t=0;t<Math.max(0,Math.round(s));t++){let n=p(e*3.1+t*12.9,e*7.7+t*5.3);n.radius=Math.max(.08,u*(.45+.8*w(e*11.3+t*3.7))),n.depth=l*(.5+w(e*17.9+t*2.1)),h.push(n)}for(let t=0;t<f.length;t+=3){let a=f[t],o=f[t+1],s=f[t+2],c=1;c+=ke(a*r,o*r,s*r,e,3)*n,c+=ke(a*r*4.3,o*r*4.3,s*r*4.3,e+31.7,2)*i*.5;for(let e of h){let t=Math.acos(_e(a*e.x+o*e.y+s*e.z,-1,1))/e.radius;t>=1.4||(c-=e.depth*Math.max(0,1-t*t),c+=e.depth*.5*ve(.72,1,t)*(1-ve(1,1.4,t)))}c=Math.max(.35,c);let l=a*c,u=o*c,d=s*c;for(let e of m){let t=l*e.x+u*e.y+d*e.z-e.offset;t<=0||(l-=e.x*t,u-=e.y*t,d-=e.z*t)}f[t]=l,f[t+1]=u,f[t+2]=d}return d.attributes.position.needsUpdate=!0,d.computeVertexNormals(),d.computeBoundingSphere(),d}function je(e=72,t=24){let n=Math.max(2,Math.round(e)),r=Math.max(1,Math.round(t)),a=new Float32Array(n*2*3);for(let e=0;e<n;e++){let t=e/(n-1),r=e*6;a[r+0]=t,a[r+1]=-1,a[r+3]=t,a[r+4]=1}let o=new Uint16Array((n-1)*6);for(let e=0;e<n-1;e++){let t=e*2,n=e*6;o[n+0]=t,o[n+1]=t+1,o[n+2]=t+2,o[n+3]=t+1,o[n+4]=t+3,o[n+5]=t+2}let c=new Float32Array(r);for(let e=0;e<r;e++)c[e]=e;let l=new te;return l.setAttribute(`position`,new f(a,3)),l.setAttribute(`aStrand`,new m(c,1)),l.setIndex(new f(o,1)),l.instanceCount=r,l.boundingSphere=new i(new s,1e4),l}function Me(e=96,t=26){let n=Math.max(2,Math.round(e)),r=Math.max(3,Math.round(t)),a=r+1,o=new Float32Array(n*a*3),c=0;for(let e=0;e<n;e++){let t=e/(n-1);for(let e=0;e<a;e++)o[c++]=t,o[c++]=e/r,o[c++]=0}let l=new Uint16Array((n-1)*r*6),u=0;for(let e=0;e<n-1;e++)for(let t=0;t<r;t++){let n=e*a+t,r=n+a;l[u++]=n,l[u++]=r,l[u++]=n+1,l[u++]=r,l[u++]=r+1,l[u++]=n+1}let d=new ee;return d.setAttribute(`position`,new f(o,3)),d.setIndex(new f(l,1)),d.boundingSphere=new i(new s,1e4),d}function Ne(e=10,t=44){let n=Math.max(1,Math.round(e)),r=Math.max(6,Math.round(t)),a=r+1,o=new Float32Array(2*a*3),c=0;for(let e=0;e<2;e++)for(let t=0;t<a;t++)o[c++]=e,o[c++]=t/r,o[c++]=0;let l=new Uint16Array(r*6),u=0;for(let e=0;e<r;e++){let t=e,n=a+e;l[u++]=t,l[u++]=n,l[u++]=t+1,l[u++]=n,l[u++]=n+1,l[u++]=t+1}let d=new Float32Array(n);for(let e=0;e<n;e++)d[e]=e;let p=new te;return p.setAttribute(`position`,new f(o,3)),p.setAttribute(`aRing`,new m(d,1)),p.setIndex(new f(l,1)),p.instanceCount=n,p.boundingSphere=new i(new s,1e4),p}var Pe=`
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
`,M=Object.freeze({SOFT:0,SMOKE:1,STREAK:2,LEAF:3,CHIP:4,RING:5}),Fe={start:3,origin:3,velocity:3,color:3,spawn:1,life:1,size:1,seed:1,spin:1};new o;var Ie=new s,Le=class{constructor({name:e,capacity:t=2e3,shape:n=M.SOFT,additive:c=!0,curl:l=!1,stretch:u=!1,swirl:d=!1,lit:p=!1,softFade:h=.6}){this.name=e,this.capacity=t,this.cursor=0;let g=new te;g.setAttribute(`position`,new f(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),g.setAttribute(`uv`,new f(new Float32Array([0,0,1,0,1,1,0,1]),2)),g.setIndex(new f(new Uint16Array([0,1,2,0,2,3]),1)),this.data={},this.attributes={};for(let[e,n]of Object.entries(Fe)){let r=new Float32Array(t*n),i=new m(r,n).setUsage(re);this.data[e]=r,this.attributes[e]=i,g.setAttribute(`a${e[0].toUpperCase()}${e.slice(1)}`,i)}this.data.life.fill(0),g.instanceCount=t,g.boundingSphere=new i(new s,1e4),this.geometry=g;let _={SHAPE:n};l&&(_.USE_CURL=``),u&&(_.USE_STRETCH=``),d&&(_.USE_SWIRL=``),p&&(_.USE_LIT=``),this.material=new a({defines:_,transparent:!0,depthWrite:!1,depthTest:!0,blending:c?2:1,side:2,toneMapped:!1,uniforms:j({uGravity:{value:new s(0,-4.5,0)},uDrag:{value:.9},uTurbulence:{value:.6},uTurbFrequency:{value:.45},uTurbSpeed:{value:.35},uSwirl:{value:0},uSwirlExpand:{value:.4},uSpeedScale:{value:1},uSizeScale:{value:1},uLifeScale:{value:1},uEndSize:{value:.4},uSizeIn:{value:.08},uFadeIn:{value:.08},uFadeOut:{value:.55},uOpacity:{value:1},uGlow:{value:1},uStretch:{value:.15},uSoftFade:{value:h},uColor0:{value:new o(1,1,1)},uColor1:{value:new o(1,.7,.3)},uColor2:{value:new o(.6,.15,.05)},uColor3:{value:new o(.08,.06,.06)},uLightDir:{value:new s(.4,.8,.35).normalize()},uSoftness:{value:1}}),vertexShader:Re,fragmentShader:ze}),this.mesh=new r(g,this.material),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.layers.set(D.VFX),this.mesh.renderOrder=c?12:10,this.mesh.name=`Particles:${e}`,this._ranges=[],this._dirty=!1}get object3D(){return this.mesh}get uniforms(){return this.material.uniforms}emit(e,t){if(e<=0)return;e=Math.min(e,this.capacity);let{position:n,radius:r=0,direction:i=null,speed:a=1,speedVariance:o=.35,spread:s=.5,inherit:c=null,anchor:l=null,size:u=.2,sizeVariance:d=.4,life:f=1,lifeVariance:p=.3,spin:m=0,tint:h=null,time:g=0}=t,_=this.data;for(let t=0;t<e;t++){let e=this.cursor;this.cursor=(this.cursor+1)%this.capacity,this._markDirty(e);let t=e*3,v=0,y=0,ee=0;if(r>0){let e=r*Math.cbrt(Math.random()),t=Math.random()*Math.PI*2,n=Math.acos(2*Math.random()-1),i=Math.sin(n);v=e*i*Math.cos(t),y=e*Math.cos(n),ee=e*i*Math.sin(t)}_.start[t+0]=n.x+v,_.start[t+1]=n.y+y,_.start[t+2]=n.z+ee;let te=l??n;_.origin[t+0]=te.x,_.origin[t+1]=te.y,_.origin[t+2]=te.z,i?Ie.copy(i):Ie.set(0,1,0),s>0&&(Ie.x+=(Math.random()-.5)*2*s,Ie.y+=(Math.random()-.5)*2*s,Ie.z+=(Math.random()-.5)*2*s),Ie.normalize().multiplyScalar(a*(1+(Math.random()-.5)*2*o)),c&&Ie.add(c),_.velocity[t+0]=Ie.x,_.velocity[t+1]=Ie.y,_.velocity[t+2]=Ie.z,_.spawn[e]=g,_.life[e]=Math.max(.05,f*(1+(Math.random()-.5)*2*p)),_.size[e]=Math.max(.001,u*(1+(Math.random()-.5)*2*d)),_.seed[e]=Math.random(),_.spin[e]=(Math.random()-.5)*2*m,h?(_.color[t+0]=h.r,_.color[t+1]=h.g,_.color[t+2]=h.b):(_.color[t+0]=1,_.color[t+1]=1,_.color[t+2]=1)}}countLive(e){let{spawn:t,life:n}=this.data,r=this.uniforms.uLifeScale.value,i=0;for(let a=0;a<this.capacity;a++){let o=e-t[a];o>=0&&o<=n[a]*r&&i++}return i}_markDirty(e){this._dirty=!0;let t=this._ranges,n=t[t.length-1];n&&e===n[0]+n[1]?n[1]++:t.push([e,1])}flush(){if(this._dirty){for(let[e,t]of Object.entries(Fe)){let n=this.attributes[e];n.needsUpdate=!0,n.clearUpdateRanges?.();for(let[e,r]of this._ranges)n.addUpdateRange?.(e*t,r*t)}this._ranges.length=0,this._dirty=!1}}setGradient(e,t,n,r){let i=this.uniforms;i.uColor0.value.copy(e),i.uColor1.value.copy(t),i.uColor2.value.copy(n),i.uColor3.value.copy(r??n)}reset(){this.data.life.fill(0),this.data.spawn.fill(-1e4);for(let e of Object.keys(Fe))this.attributes[e].needsUpdate=!0;this._ranges.length=0,this._dirty=!1,this.cursor=0}dispose(){this.geometry.dispose(),this.material.dispose()}},Re=`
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

  ${k}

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
`,ze=`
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

  ${k}
  ${Pe}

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
`,Be=class{constructor(e){this.scene=e,this.systems=new Map}get(e,t){let n=this.systems.get(e);return n||(n=new Le({name:e,...t}),this.systems.set(e,n),this.scene.add(n.object3D)),n}flush(){for(let e of this.systems.values())e.flush()}countLive(e){let t=0;for(let n of this.systems.values())t+=n.countLive(e);return t}reset(){for(let e of this.systems.values())e.reset()}dispose(){for(let e of this.systems.values())this.scene.remove(e.object3D),e.dispose();this.systems.clear()}},N=class{constructor(e=30){this.rate=e,this._accumulator=0}tick(e,t=this.rate){this._accumulator+=t*b.global.emissionRate*e;let n=Math.floor(this._accumulator);return this._accumulator-=n,Math.min(n,240)}reset(){this._accumulator=0}},Ve=class{constructor(e,t=null,n=0){this.factory=e,this.reset=t,this.free=[],this.activeCount=0;for(let t=0;t<n;t++)this.free.push(e())}acquire(){let e=this.free.pop()??this.factory();return this.activeCount++,e}release(e){e&&(this.reset?.(e),this.free.push(e),this.activeCount=Math.max(0,this.activeCount-1))}dispose(e){e&&this.free.forEach(e),this.free.length=0,this.activeCount=0}},P=Object.freeze({SCORCH:0,RIPPLE:1,CRACK:2,SHOCKWAVE:3,DUSTRING:4,FOAM:5,FROST:6,ARC:7}),He=`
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
`,Ue=`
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

  ${k}
  ${Pe}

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
`,We=class{constructor(e){this.group=new g,this.group.name=`GroundDecals`,e.add(this.group),this.geometry=new h(1,1).rotateX(-Math.PI/2),this.active=[],this.pools=new Map}_poolFor(e){let t=this.pools.get(e);return t||(t=new Ve(()=>this._createDecal(e),e=>{e.mesh.visible=!1,this.group.remove(e.mesh)}),this.pools.set(e,t)),t}_createDecal(e){let t=e===P.RIPPLE||e===P.SHOCKWAVE||e===P.ARC,n=new a({defines:{DECAL:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:t?2:1,toneMapped:!1,uniforms:j({uAge:{value:0},uSeed:{value:Math.random()},uIntensity:{value:1},uWidth:{value:.12},uRadius:{value:1},uColorA:{value:new o(.1,.06,.05)},uColorB:{value:new o(1,.5,.15)}}),vertexShader:He,fragmentShader:Ue}),i=new r(this.geometry,n);return i.layers.set(D.VFX),i.renderOrder=t?8:6,i.frustumCulled=!1,{mesh:i,material:n,type:e,age:0,life:1,radius:1,growth:0}}prewarm(){let e=Object.values(P).map(e=>{let t=this._poolFor(e).acquire();return t.mesh.visible=!0,this.group.add(t.mesh),t});return()=>{for(let t of e)this._poolFor(t.type).release(t)}}spawn(e,t,n={}){let{radius:r=2,life:i=2,colorA:a=null,colorB:o=null,intensity:s=1,width:c=.12,growth:l=0,height:u=.02}=n,d=this._poolFor(e).acquire(),f=d.material.uniforms;return d.age=0,d.life=Math.max(.05,i),d.radius=r,d.growth=l,f.uAge.value=0,f.uSeed.value=Math.random(),f.uIntensity.value=s,f.uWidth.value=c,f.uRadius.value=r,a&&f.uColorA.value.copy(a),o&&f.uColorB.value.copy(o),d.mesh.position.set(t.x,u,t.z),d.mesh.rotation.y=Math.random()*Math.PI*2,d.mesh.scale.setScalar(r*2),d.mesh.visible=!0,this.group.add(d.mesh),this.active.push(d),d}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.age+=e;let r=n.age/n.life;n.material.uniforms.uAge.value=r,n.growth!==0&&n.mesh.scale.setScalar(n.radius*2*(1+n.growth*r)),r>=1&&(this.active.splice(t,1),this._poolFor(n.type).release(n))}}clear(){for(let e of this.active)this._poolFor(e.type).release(e);this.active.length=0}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.material.dispose());this.pools.clear(),this.geometry.dispose(),this.group.parent?.remove(this.group)}},F=Object.freeze({FIRE:0,WATER:1,AIR:2,EARTH:3,FROST:4,STORM:5}),Ge=`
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

  ${k}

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
`,Ke=`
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

  ${k}
  ${Pe}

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
`,qe=class{constructor(e){this.group=new g,this.group.name=`Bursts`,e.add(this.group),this.geometry=new c(1,4),this.pools=new Map,this.active=[]}_poolFor(e){let t=this.pools.get(e);return t||(t=new Ve(()=>this._create(e),e=>{e.mesh.visible=!1,this.group.remove(e.mesh)}),this.pools.set(e,t)),t}_create(e){let t=new a({defines:{BURST_MODE:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uAge:{value:0},uSeed:{value:Math.random()},uDisplace:{value:.45},uTurbulence:{value:1},uIntensity:{value:1},uFresnel:{value:1},uOpacity:{value:1},uColorA:{value:new o(1,.9,.6)},uColorB:{value:new o(1,.45,.1)},uColorC:{value:new o(.4,.08,.03)}}),vertexShader:Ge,fragmentShader:Ke}),n=new r(this.geometry,t);return n.layers.set(D.VFX),n.renderOrder=14,n.frustumCulled=!1,{mesh:n,material:t,mode:e,age:0,life:1,radius:1,endRadius:2}}prewarm(){let e=Object.values(F).map(e=>{let t=this._poolFor(e).acquire();return t.mesh.visible=!0,this.group.add(t.mesh),t});return()=>{for(let t of e)this._poolFor(t.mode).release(t)}}spawn(e,t,n={}){let{radius:r=.4,endRadius:i=3,life:a=.9,intensity:o=1,opacity:s=1,fresnel:c=1,displace:l=.45,turbulence:u=1,colorA:d=null,colorB:f=null,colorC:p=null,squash:m=1}=n,h=this._poolFor(e).acquire(),g=h.material.uniforms;return h.age=0,h.life=Math.max(.05,a),h.radius=r,h.endRadius=i,h.squash=m,g.uAge.value=0,g.uSeed.value=Math.random()*10,g.uIntensity.value=o,g.uOpacity.value=s,g.uFresnel.value=c,g.uDisplace.value=l,g.uTurbulence.value=u,d&&g.uColorA.value.copy(d),f&&g.uColorB.value.copy(f),p&&g.uColorC.value.copy(p),h.mesh.position.copy(t),h.mesh.scale.setScalar(r),h.mesh.visible=!0,this.group.add(h.mesh),this.active.push(h),h}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.age+=e;let r=Math.min(1,n.age/n.life);n.material.uniforms.uAge.value=r;let i=n.radius+(n.endRadius-n.radius)*T.outQuint(r);n.mesh.scale.set(i,i*n.squash,i),r>=1&&(this.active.splice(t,1),this._poolFor(n.mode).release(n))}}clear(){for(let e of this.active)this._poolFor(e.mode).release(e);this.active.length=0}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.material.dispose());this.pools.clear(),this.geometry.dispose(),this.group.parent?.remove(this.group)}},Je=288,Ye=3,Xe=Math.ceil(Je/Ye),Ze=Math.PI*2,I={},L=new s,Qe=new s,$e=new s,et=new s,tt=new s(0,1,0),R=new l,nt=new ne,rt=new ne,it=class extends xe{constructor(e){super(`ice`,e)}createShaders(){let e=this.ctx.environment;this.material=Se(e),this._shapeKey=``,this.meshes=[],this.seedAttributes=[],this.birthAttributes=[];for(let e=0;e<Ye;e++){let t=this._buildGeometry(e),n=new m(new Float32Array(Xe),1),r=new m(new Float32Array(Xe),1);for(let e=0;e<Xe;e++)n.array[e]=Math.random()*10;t.setAttribute(`aSeed`,n),t.setAttribute(`aBirth`,r);let i=new u(t,this.material,Xe);i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,i.layers.set(D.WORLD),i.renderOrder=2,this.group.add(i),this.meshes.push(i),this.seedAttributes.push(n),this.birthAttributes.push(r)}this.records=[];for(let e=0;e<Je;e++)this.records.push({along:0,lateral:0,scatter:0,angle:0,radial:0,impact:!1,rubble:!1,heightJitter:0,radiusJitter:0,leanJitter:0,pitchJitter:0,yaw:0,stagger:0,eruptTime:-1,shattered:!1});this._activeCount=0,this._impactStart=Je}_buildGeometry(e){let t=b.ice;return Ee({seed:7.3+e*21.7,sides:t.facets,taper:t.taper,roughness:t.roughness,bend:t.bend})}_syncGeometry(){let e=b.ice,t=`${Math.round(e.facets)}|${e.taper.toFixed(3)}|${e.roughness.toFixed(3)}|${e.bend.toFixed(3)}`;if(t!==this._shapeKey){this._shapeKey=t;for(let e=0;e<Ye;e++){let t=this.meshes[e],n=t.geometry,r=this._buildGeometry(e);r.setAttribute(`aSeed`,this.seedAttributes[e]),r.setAttribute(`aBirth`,this.birthAttributes[e]),t.geometry=r,n.dispose()}}}createParticles(){let e=this.ctx.particles;this.mist=e.get(`ice.mist`,{capacity:3200,shape:M.SMOKE,additive:!1,curl:!0,softFade:1.2}),this.mist.uniforms.uDrag.value=1.9,this.mist.uniforms.uEndSize.value=3.4,this.mist.uniforms.uSizeIn.value=.1,this.mist.uniforms.uFadeIn.value=.14,this.mist.uniforms.uFadeOut.value=.3,this.shards=e.get(`ice.shards`,{capacity:2400,shape:M.CHIP,additive:!1,lit:!0,softFade:.25}),this.shards.uniforms.uDrag.value=.22,this.shards.uniforms.uEndSize.value=.85,this.shards.uniforms.uFadeOut.value=.72,this.glitter=e.get(`ice.glitter`,{capacity:2800,shape:M.SOFT,additive:!0,curl:!0,softFade:.4}),this.glitter.uniforms.uDrag.value=1.1,this.glitter.uniforms.uEndSize.value=.18,this.glitter.uniforms.uSizeIn.value=.05,this.glitter.uniforms.uFadeIn.value=.06,this.glitter.uniforms.uFadeOut.value=.35,this.mistEmitter=new N,this.glitterEmitter=new N,this.frostEmitter=new N}get instanceCount(){return this._activeCount}get impactDuration(){return Math.max(.2,b.ice.lifetime*b.global.lifetime)}get fadeDuration(){let e=b.ice;return Math.max(.2,e.shatterDelay+e.sinkTime)}onSpawn(){let e=b.ice;this.mistEmitter.reset(),this.glitterEmitter.reset(),this.frostEmitter.reset(),this._frostDistance=0;let t=Math.min(Je,Math.max(1,Math.round(e.spikeCount*e.density))),n=Math.round(t*.22);this._activeCount=t,this._impactStart=t-n;for(let n=0;n<t;n++){let t=this.records[n],r=n>=this._impactStart;t.impact=r,t.eruptTime=-1,t.shattered=!1,t.yaw=Math.random()*Ze,t.stagger=Math.random(),t.heightJitter=C(-1,1),t.radiusJitter=C(-1,1),t.leanJitter=C(-1,1),t.pitchJitter=C(-1,1),t.scatter=C(-1,1),t.rubble=Math.random()<e.rubble,r?(t.angle=Math.random()*Ze,t.radial=Math.sqrt(Math.random()),t.along=1):(t.along=((n+Math.random())/Math.max(1,this._impactStart))**+e.frontBias,t.lateral=C(-1,1))}for(let e=t;e<Je;e++)this.records[e].eruptTime=-1;for(let e=0;e<Ye;e++)this.meshes[e].count=0}_halfWidth(e,t){return S(t.widthNear,t.width,x(e)**+t.widthCurve)}_lateralNorm(e,t){let n=e.lateral;return Math.sign(n)*Math.abs(n)**+t.clumping+e.scatter*t.scatter}_spikePosition(e,t,n){if(e.impact){let r=this._halfWidth(1,t)*1.25*e.radial;return this.pointAt(1,n),n.x+=Math.cos(e.angle)*r,n.z+=Math.sin(e.angle)*r,n}return this.pointAt(e.along,n),n.addScaledVector(this.side,this._lateralNorm(e,t)*this._halfWidth(e.along,t))}_spikeHeight(e,t,n){let r=S(t.heightNear,t.height,x(e.along)**+t.heightCurve);r*=1+(t.peak-1)*ve(1-t.peakWidth,1,e.along);let i=e.impact?e.radial:x(Math.abs(this._lateralNorm(e,t)));return r*=S(1,1-x(t.crown),i**1.4),r*=1+e.heightJitter*t.heightJitter*n.randomness,e.rubble&&(r*=t.rubbleScale),Math.max(.02,r)}_spikeRadius(e,t,n){let r=S(.72,1.15,x(e.along)**.6),i=1+e.radiusJitter*t.radiusJitter*n.randomness;return Math.max(.01,t.radius*r*i*(e.rubble?1.25:1))}_triggerUpTo(e,t){let n=b.ice;for(let r=0;r<this._activeCount;r++){let i=this.records[r];i.eruptTime>=0||i.impact&&!t||!i.impact&&i.along>e||(i.eruptTime=this.age+i.stagger*n.riseStagger)}}_emergence(e,t){if(e.eruptTime<0)return-1;let n=this.age-e.eruptTime;if(n<0)return-1;let r=Math.max(.02,t.riseTime),i=T.outQuint(x(n/r));if(n<=r)return i;let a=n-r,o=Math.sin(a*14)*Math.exp(-a/Math.max(.05,t.settle));return 1+t.riseOvershoot*o}_updateSpikes(e,t){let n=b.ice,r=b.global,i=Math.max(.02,n.birthFade),a=[0,0,0];for(let e=0;e<this._activeCount;e++){let o=this.records[e],s=e%Ye,c=e/Ye|0,l=this._emergence(o,n);if(l<0){R.position.set(0,-999,0),R.quaternion.identity(),R.scale.setScalar(1e-4),R.updateMatrix(),this.meshes[s].setMatrixAt(c,R.matrix),this.birthAttributes[s].array[c]=0,a[s]=Math.max(a[s],c+1);continue}let u=this._spikeHeight(o,n,r),d=this._spikeRadius(o,n,r);!o.shattered&&l>.25&&(o.shattered=!0,this._breachFx(o,n,r,d));let f=o.impact?Math.sign(Math.cos(o.angle))*o.radial:this._lateralNorm(o,n);$e.copy(this.direction).multiplyScalar(.75).addScaledVector(this.side,f*.85),$e.lengthSq()<1e-6&&$e.copy(this.direction),$e.normalize();let p=n.lean*(.35+.65*o.along)*(1+o.leanJitter*n.leanJitter*r.randomness);et.crossVectors(tt,$e).normalize(),rt.setFromAxisAngle(et,p),nt.setFromAxisAngle(tt,o.yaw*n.twist),rt.multiply(nt);let m=Math.min(1,l);if(this._spikePosition(o,n,R.position),R.position.y=(l-1)*u*.85,t>0){let e=T.inCubic(t);R.position.y-=e*(u+d+.4)}R.quaternion.copy(rt),R.scale.set(d,u,d).multiplyScalar(S(.86,1,m)),R.updateMatrix(),this.meshes[s].setMatrixAt(c,R.matrix),this.birthAttributes[s].array[c]=x(1-(this.age-o.eruptTime)/i),a[s]=Math.max(a[s],c+1)}for(let e=0;e<Ye;e++)this.meshes[e].count=a[e],this.meshes[e].instanceMatrix.needsUpdate=!0,this.birthAttributes[e].needsUpdate=!0}_syncUniforms(){let e=b.ice,t=b.global;this._syncGeometry(),this.material.userData.sync(),this.mist.setGradient(E(e.colorMistA),E(e.colorMistB),E(e.colorMistC),E(e.colorMistD)),this.mist.uniforms.uGravity.value.set(0,e.mistRise,0),this.mist.uniforms.uSizeScale.value=e.mistSize*t.particleSize,this.mist.uniforms.uLifeScale.value=e.mistLifetime*.5*t.particleLifetime,this.mist.uniforms.uSpeedScale.value=e.mistSpeed*t.particleSpeed,this.mist.uniforms.uOpacity.value=e.mistOpacity*t.opacity,this.mist.uniforms.uTurbulence.value=.4*t.turbulence,this.shards.setGradient(E(e.colorShardA),E(e.colorShardB),E(e.colorShardC),E(e.colorShardD)),this.shards.uniforms.uGravity.value.set(0,e.shardGravity,0),this.shards.uniforms.uSizeScale.value=e.shardSize*t.particleSize*7,this.shards.uniforms.uLifeScale.value=t.particleLifetime,this.shards.uniforms.uSpeedScale.value=t.particleSpeed,this.shards.uniforms.uOpacity.value=t.opacity,this.glitter.setGradient(E(e.colorSparkleA),E(e.colorSparkleB),E(e.colorSparkleC),E(e.colorSparkleD)),this.glitter.uniforms.uGravity.value.set(0,e.sparkleRise,0),this.glitter.uniforms.uSizeScale.value=e.sparkleSize*t.particleSize*7,this.glitter.uniforms.uLifeScale.value=e.sparkleLifetime*.5*t.particleLifetime,this.glitter.uniforms.uSpeedScale.value=t.particleSpeed,this.glitter.uniforms.uOpacity.value=t.opacity,this.glitter.uniforms.uGlow.value=.9*t.glow,this.glitter.uniforms.uTurbulence.value=e.sparkleTurbulence*t.turbulence}_breachFx(e,t,n,r){let i=A.uTime.value;this._spikePosition(e,t,L).setY(.08),I.position=L,I.radius=r*.8,I.direction=Qe.copy(this.direction).multiplyScalar(.35).setY(1).normalize(),I.speed=t.shardSpeed,I.speedVariance=.7,I.spread=.75,I.inherit=null,I.anchor=null,I.size=.1,I.sizeVariance=.7,I.life=t.shardLifetime,I.lifeVariance=.45,I.spin=7,I.tint=null,I.time=i,this.shards.emit(Math.round(3*n.particleCount),I),Math.random()<.4&&(I.speed=.7,I.spread=1,I.size=.6,I.sizeVariance=.5,I.life=t.mistLifetime*.7,I.spin=.5,this.mist.emit(Math.round(2*n.particleCount),I))}_frontFx(e){let t=b.ice,n=b.global,r=A.uTime.value,i=this._halfWidth(this.u,t),a=Math.round(this.mistEmitter.tick(e,t.mistRate)*n.particleCount);a>0&&(I.position=L.copy(this.position).setY(.18),I.radius=i*.9,I.direction=Qe.set(0,1,0),I.speed=t.mistSpeed,I.speedVariance=.7,I.spread=1,I.inherit=null,I.anchor=null,I.size=.9,I.sizeVariance=.5,I.life=t.mistLifetime,I.lifeVariance=.4,I.spin=.5,I.tint=null,I.time=r,this.mist.emit(a,I));let o=Math.round(this.glitterEmitter.tick(e,t.sparkleRate)*n.particleCount);o>0&&(I.position=L.copy(this.position).setY(.5),I.radius=i,I.direction=Qe.set(0,1,0),I.speed=t.sparkleSpeed,I.speedVariance=.8,I.spread=.85,I.size=.09,I.sizeVariance=.6,I.life=t.sparkleLifetime,I.lifeVariance=.5,I.spin=0,I.time=r,this.glitter.emit(o,I));let s=1/Math.max(.1,t.frostRate);for(;this.front-this._frostDistance>=s;){this._frostDistance+=s;let e=x(this._frostDistance/this.length),n=this._halfWidth(e,t);this.pointAt(e,L),L.x+=this.side.x*C(-.7,.7)*n,L.z+=this.side.z*C(-.7,.7)*n,this.ctx.decals.spawn(P.FROST,L,{radius:n*t.frostSpread*C(.6,1.15),life:t.frostLife,width:t.frostCrystals,intensity:t.frostIntensity,colorA:E(t.colorFrost),colorB:E(t.colorFrostEdge)})}}onTravel(e){this._syncUniforms(),this._triggerUpTo(this.u,!1),this._updateSpikes(e,0),this._frontFx(e),this.ctx.shake.rumble(b.ice.rumble*b.global.cameraShake,e)}onImpact(){let e=b.ice,t=b.global,n=A.uTime.value;this._triggerUpTo(1,!0),this.pointAt(1,L).setY(.6),this.ctx.bursts.spawn(F.FROST,L,{radius:e.burstSize*.3,endRadius:e.burstSize*t.explosionIntensity,life:.95,intensity:e.burstIntensity,opacity:.85,fresnel:1.3,displace:.55,squash:.72,colorA:E(e.colorBurstA),colorB:E(e.colorBurstB),colorC:E(e.colorBurstC)}),this.ctx.decals.spawn(P.SHOCKWAVE,L,{radius:e.shockRadius*t.explosionIntensity,life:.75,width:.06,intensity:.9,colorA:E(e.colorShockA),colorB:E(e.colorShockB)}),this.ctx.decals.spawn(P.FROST,L,{radius:this._halfWidth(1,e)*e.frostSpread*2.2,life:e.frostLife*1.3,width:e.frostCrystals,intensity:e.frostIntensity,colorA:E(e.colorFrost),colorB:E(e.colorFrostEdge)}),I.position=L.setY(.4),I.radius=this._halfWidth(1,e)*.8,I.direction=Qe.set(0,1,0),I.speed=e.shardSpeed*1.8,I.speedVariance=.75,I.spread=.9,I.inherit=null,I.anchor=null,I.size=.16,I.sizeVariance=.8,I.life=e.shardLifetime*1.4,I.lifeVariance=.5,I.spin=9,I.tint=null,I.time=n,this.shards.emit(Math.round(e.burstShards*t.particleCount),I),I.speed=e.mistSpeed*2.4,I.spread=1,I.size=1.6,I.life=e.mistLifetime*1.5,I.spin=.6,this.mist.emit(Math.round(90*t.particleCount),I),I.speed=e.sparkleSpeed*1.6,I.spread=.8,I.size=.1,I.life=e.sparkleLifetime*1.3,I.spin=0,this.glitter.emit(Math.round(150*t.particleCount),I),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),19),this.ctx.flash.trigger(E(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.6*t.explosionIntensity}onFade(e){let t=b.ice;this._syncUniforms();let n=0;if(this.phase===O.FADE&&(n=x((this.fadeTime-t.shatterDelay)/Math.max(.05,t.sinkTime))),this._updateSpikes(e,n),n<.6){let n=b.global,r=A.uTime.value,i=Math.round(this.glitterEmitter.tick(e,t.sparkleRate*.35)*n.particleCount);i>0&&(this.pointAt(C(.25,1),L).setY(.35),I.position=L,I.radius=this._halfWidth(1,t),I.direction=Qe.set(0,1,0),I.speed=t.sparkleSpeed*.7,I.speedVariance=.8,I.spread=.9,I.inherit=null,I.anchor=null,I.size=.08,I.sizeVariance=.6,I.life=t.sparkleLifetime,I.lifeVariance=.5,I.spin=0,I.tint=null,I.time=r,this.glitter.emit(i,I))}}onDestroy(){this._activeCount=0;for(let e=0;e<Ye;e++)this.meshes[e].count=0}dispose(){for(let e of this.meshes)e.geometry.dispose(),e.dispose();this.material.dispose(),super.dispose()}},at=Object.freeze({CORE:0,GLOW:1}),ot=`
  #define PI  3.141592653589793
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform vec3  uOrigin;
  uniform vec3  uTarget;
  uniform vec3  uSide;
  uniform float uSag;
  uniform float uSeed;
  uniform float uRestrike;

  uniform float uStrands;
  uniform float uSpread;
  uniform float uSpreadNear;
  uniform float uSpreadCurve;
  uniform float uTwist;
  uniform float uTwistSpeed;

  uniform float uJitter;
  uniform float uJitterScale;
  uniform float uOctaves;
  uniform float uJitterFalloff;
  uniform float uCrawl;
  uniform float uPinch;
  uniform float uConverge;

  uniform float uWidth;
  uniform float uWidthTip;
  uniform float uWidthCurve;
  uniform float uCoreWidth;
  uniform float uWidthScale;
  uniform float uStrandFlash;
  uniform float uFlickerSpeed;
  uniform float uFade;

  attribute float aStrand;

  varying float vT;
  varying float vSide;
  varying float vStrand;
  varying float vFlash;
  varying float vViewZ;

  ${k}

  /** Value noise with a *linear* ramp — piecewise-linear output, sharp corners. */
  float vnoise(float x, float seed) {
    float i = floor(x);
    float f = x - i;
    return mix(hash11(i + seed), hash11(i + 1.0 + seed), f) * 2.0 - 1.0;
  }

  /**
   * Offset of one filament from the axis, in the perpendicular plane.
   * span is the length of the cast, so uJitterScale stays kinks per *metre*
   * however far the bolt reaches.
   */
  vec2 kink(float t, float seed, float span) {
    vec2 o = vec2(0.0);
    float amp = 1.0;
    float freq = max(uJitterScale, 0.01) * span;
    float scroll = uTime * uCrawl;

    // Fixed trip count with a per-octave gate: a dynamic bound is not portable,
    // and five multiply-adds are cheaper than the branch would be anyway.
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

  vec3 boltPoint(float t, float seed, float radial, vec3 n1, vec3 n2, float span) {
    vec3 axis = mix(uOrigin, uTarget, t);
    axis.y += uSag * sin(t * PI);

    // Pinned at the hand always, and at the target as hard as uConverge asks —
    // a bolt that lands somewhere other than where it was aimed reads as a bug.
    float pinch = max(uPinch, 1e-3);
    float ends = smoothstep(0.0, pinch, t) *
                 mix(1.0, smoothstep(0.0, pinch, 1.0 - t), clamp(uConverge, 0.0, 1.0));

    vec2 offset = kink(t, seed, span) * uJitter * ends;

    float angle = seed * TAU + (t * uTwist + uTime * uTwistSpeed) * TAU;
    float reach = mix(uSpreadNear, uSpread, pow(clamp(t, 0.0, 1.0), max(uSpreadCurve, 0.01)));
    offset += vec2(cos(angle), sin(angle)) * reach * radial;

    return axis + n1 * offset.x + n2 * offset.y;
  }

  void main() {
    float t = position.x;
    float side = position.y;
    vT = t;
    vSide = side;

    /* ---- the frame the offsets live in ---- */
    vec3 delta = uTarget - uOrigin;
    float span = max(length(delta), 0.01);
    vec3 dir = delta / span;
    // Gram-Schmidt rather than the raw lateral: the axis tilts downward from the
    // hand, so uSide is only approximately perpendicular to it.
    vec3 n1 = uSide - dir * dot(uSide, dir);
    n1 = length(n1) > 1e-4 ? normalize(n1) : normalize(cross(dir, vec3(0.0, 1.0, 0.0)));
    vec3 n2 = normalize(cross(dir, n1));

    /* ---- which filament is this, and what shape is it wearing ---- */
    // The strike index snaps every filament onto a new shape uRestrike times a
    // second; the crawl inside kink() slides it continuously in between. Both
    // together are what stops a held bolt looking like a static ribbon.
    float strike = floor(uTime * max(uRestrike, 0.01));
    float seed = hash11(aStrand * 7.13 + uSeed + strike * 3.77) * 97.0;
    float radial = uStrands <= 1.0 ? 0.0 : aStrand / (uStrands - 1.0);
    vStrand = radial;

    vec3 here = boltPoint(t, seed, radial, n1, n2, span);

    // Tangent by finite difference, mirrored at the far end so the last node
    // still has a neighbour to look at.
    float step_ = 0.02;
    float ahead = t + step_;
    float flip = 1.0;
    if (ahead > 1.0) { ahead = t - step_; flip = -1.0; }
    vec3 next = boltPoint(ahead, seed, radial, n1, n2, span);
    vec3 tangent = (next - here) * flip;
    tangent = length(tangent) > 1e-5 ? normalize(tangent) : dir;

    /* ---- turn the ribbon to face the camera ---- */
    vec3 toCamera = normalize(cameraPosition - here);
    vec3 binormal = cross(tangent, toCamera);
    float bl = length(binormal);
    binormal = bl > 1e-4 ? binormal / bl : n1;

    /* ---- width ---- */
    // A stuttering per-filament blink, quantised to uFlickerSpeed so the whole
    // bundle strobes on the same clock instead of shimmering independently.
    float flash = mix(1.0, hash11(floor(uTime * uFlickerSpeed) + aStrand * 3.7 + uSeed), uStrandFlash);
    vFlash = flash;

    float halfWidth = uWidth * uWidthScale;
    halfWidth *= mix(1.0, uWidthTip, pow(clamp(t, 0.0, 1.0), max(uWidthCurve, 0.01)));
    halfWidth *= mix(uCoreWidth, 1.0, radial);
    halfWidth *= flash * uFade;

    // World space throughout: the ability's group is an identity transform, and
    // going through modelMatrix would only invite it to drift.
    vec4 mv = viewMatrix * vec4(here + binormal * side * halfWidth, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,st=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uProgress;
  uniform float uTipGlow;
  uniform float uTipLength;
  uniform float uCoreSharp;
  uniform float uGlowFalloff;
  uniform float uBranchDim;
  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform float uPassOpacity;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uFade;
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
  varying float vFlash;
  varying float vViewZ;

  ${k}
  ${Pe}

  void main() {
    // Ahead of the strike front there is no bolt yet. The ribbon is drawn whole
    // and clipped here rather than scaled, so the *shape* never changes as the
    // front travels — only how much of it exists.
    float tip = max(uTipLength, 1e-3);
    float drawn = smoothstep(uProgress, uProgress - tip, vT);
    if (drawn <= 0.002) discard;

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

    // The leading edge is where the air is actually breaking down.
    color += uColorCore * smoothstep(uProgress - tip * 2.0, uProgress, vT) * uTipGlow;

    // Quantised, not sinusoidal: real lightning stutters between brightnesses,
    // it does not breathe.
    float flicker = 1.0 - uFlicker * hash11(floor(uTime * uFlickerSpeed) + uSeed);

    alpha *= drawn * flicker * vFlash * uFade * uPassOpacity * uOpacity;
    alpha *= mix(1.0, clamp(uBranchDim, 0.0, 1.0), vStrand);

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function ct(e=at.CORE){let t=e===at.GLOW,n=new a({defines:t?{BOLT_GLOW:``}:{},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uOrigin:{value:new s},uTarget:{value:new s(0,0,1)},uSide:{value:new s(1,0,0)},uSag:{value:.2},uSeed:{value:0},uRestrike:{value:24},uProgress:{value:0},uFade:{value:1},uStrands:{value:9},uSpread:{value:.75},uSpreadNear:{value:.05},uSpreadCurve:{value:1.6},uTwist:{value:.45},uTwistSpeed:{value:.8},uBranchDim:{value:.72},uJitter:{value:.34},uJitterScale:{value:.85},uOctaves:{value:4},uJitterFalloff:{value:.55},uCrawl:{value:3.2},uPinch:{value:.14},uConverge:{value:.8},uWidth:{value:.085},uWidthTip:{value:.5},uWidthCurve:{value:1},uCoreWidth:{value:2.1},uCoreSharp:{value:3.4},uGlowFalloff:{value:2.4},uWidthScale:{value:t?8:1},uPassOpacity:{value:t?.32:1},uSoftFade:{value:.5},uFlicker:{value:.3},uFlickerSpeed:{value:34},uStrandFlash:{value:.5},uTipGlow:{value:2},uTipLength:{value:.08},uOpacity:{value:1},uGlow:{value:2.3},uColorCore:{value:new o(1,1,1)},uColorInner:{value:new o(.78,.92,1)},uColorOuter:{value:new o(.22,.62,1)},uColorHalo:{value:new o(.04,.24,.78)}}),vertexShader:ot,fragmentShader:st});return n.userData.sync=e=>{let r=b.thunder,i=b.global,a=n.uniforms;a.uOrigin.value.copy(e.origin),a.uTarget.value.copy(e.target),a.uSide.value.copy(e.side),a.uSeed.value=e.seed,a.uProgress.value=e.progress,a.uFade.value=e.fade,a.uStrands.value=e.strands,a.uSag.value=r.sag,a.uRestrike.value=r.restrike,a.uSpread.value=r.spread,a.uSpreadNear.value=r.spreadNear,a.uSpreadCurve.value=r.spreadCurve,a.uTwist.value=r.twist,a.uTwistSpeed.value=r.twistSpeed,a.uBranchDim.value=r.branchDim,a.uJitter.value=r.jitter*i.randomness*i.noiseStrength,a.uJitterScale.value=r.jitterScale*i.noiseFrequency,a.uOctaves.value=Math.round(r.octaves),a.uJitterFalloff.value=r.jitterFalloff,a.uCrawl.value=r.crawl*i.noiseSpeed,a.uPinch.value=r.pinch,a.uConverge.value=r.converge,a.uWidth.value=r.width,a.uWidthTip.value=r.widthTip,a.uWidthCurve.value=r.widthCurve,a.uCoreWidth.value=r.coreWidth,a.uCoreSharp.value=r.coreSharp,a.uGlowFalloff.value=r.glowFalloff,a.uWidthScale.value=t?r.glowWidth:1,a.uPassOpacity.value=t?r.glowOpacity:1,a.uSoftFade.value=r.softFade,a.uFlicker.value=r.flicker,a.uFlickerSpeed.value=r.flickerSpeed,a.uStrandFlash.value=r.strandFlash,a.uTipGlow.value=r.tipGlow,a.uTipLength.value=r.tipLength,a.uOpacity.value=r.opacity*i.opacity,a.uGlow.value=r.glow,a.uColorCore.value.copy(E(r.colorCore)),a.uColorInner.value.copy(E(r.colorInner)),a.uColorOuter.value.copy(E(r.colorOuter)),a.uColorHalo.value.copy(E(r.colorHalo))},n}var lt=24,ut=72,dt=6,z={},B=new s,ft=new s;new s;var pt=new s,mt=class extends xe{constructor(e){super(`thunder`,e)}createShaders(){this.geometry=je(ut,lt),this.glowMaterial=ct(at.GLOW),this.coreMaterial=ct(at.CORE),this.boltMaterials=[this.glowMaterial,this.coreMaterial],this.meshes=[];for(let[e,t]of this.boltMaterials.entries()){let n=new r(this.geometry,t);n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.set(D.VFX),n.renderOrder=11+e*2,this.group.add(n),this.meshes.push(n)}this._seed=0,this._strandCount=1,this._burnDistance=0,this._state={origin:new s,target:new s,side:new s,progress:0,fade:1,seed:0,strands:1}}createParticles(){let e=this.ctx.particles;this.sparks=e.get(`thunder.sparks`,{capacity:4e3,shape:M.STREAK,additive:!0,stretch:!0,softFade:.25}),this.sparks.uniforms.uDrag.value=1.4,this.sparks.uniforms.uEndSize.value=.25,this.sparks.uniforms.uSizeIn.value=.02,this.sparks.uniforms.uFadeIn.value=.03,this.sparks.uniforms.uFadeOut.value=.45,this.motes=e.get(`thunder.motes`,{capacity:2400,shape:M.SOFT,additive:!0,curl:!0,softFade:.4}),this.motes.uniforms.uDrag.value=1.6,this.motes.uniforms.uEndSize.value=.15,this.motes.uniforms.uSizeIn.value=.06,this.motes.uniforms.uFadeIn.value=.08,this.motes.uniforms.uFadeOut.value=.4,this.smoke=e.get(`thunder.smoke`,{capacity:2e3,shape:M.SMOKE,additive:!1,curl:!0,softFade:1.1}),this.smoke.uniforms.uDrag.value=1.8,this.smoke.uniforms.uEndSize.value=3,this.smoke.uniforms.uSizeIn.value=.12,this.smoke.uniforms.uFadeIn.value=.16,this.smoke.uniforms.uFadeOut.value=.3,this.debris=e.get(`thunder.debris`,{capacity:1600,shape:M.CHIP,additive:!1,lit:!0,softFade:.25}),this.debris.uniforms.uDrag.value=.25,this.debris.uniforms.uEndSize.value=.8,this.debris.uniforms.uFadeOut.value=.7,this.sparkEmitter=new N,this.moteEmitter=new N,this.smokeEmitter=new N,this.debrisEmitter=new N}get instanceCount(){return this._strandCount*this.meshes.length}get impactDuration(){return Math.max(.05,b.thunder.lifetime*b.global.lifetime)}get fadeDuration(){return Math.max(.05,b.thunder.fadeTime)}lightShimmer(){let e=b.thunder,t=Math.floor(this.age*Math.max(1,e.lightFlickerSpeed)),n=Math.abs(Math.sin(t*127.1)*43758.5453)%1;return 1-x(e.lightFlicker)*n}_handPoint(e){let t=b.thunder;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_impactPoint(e){return this.pointAt(1,e),e.y=b.thunder.endHeight,e}_axisPoint(e,t){let n=b.thunder,r=x(e);return t.copy(this.origin).addScaledVector(this.direction,S(n.handForward,this.length,r)).addScaledVector(this.side,n.handSide*(1-r)),t.y=S(n.handHeight,n.endHeight,r)+n.sag*Math.sin(r*Math.PI),t}_bundleRadius(e){let t=b.thunder;return S(t.spreadNear,t.spread,x(e)**+Math.max(.01,t.spreadCurve))}onSpawn(){this.sparkEmitter.reset(),this.moteEmitter.reset(),this.smokeEmitter.reset(),this.debrisEmitter.reset(),this._burnDistance=0,this._seed=Math.random()*100,this._syncUniforms(1),this._muzzleFx()}_syncUniforms(e){let t=b.thunder,n=b.global,r=this._state;this._handPoint(r.origin),this._impactPoint(r.target),r.side.copy(this.side),r.progress=this.phase===O.TRAVEL?this.u:1,r.fade=e,r.seed=this._seed,this._strandCount=Math.max(1,Math.min(lt,Math.round(t.strands))),r.strands=this._strandCount,this.geometry.instanceCount=this._strandCount;for(let e of this.boltMaterials)e.userData.sync(r);this.sparks.setGradient(E(t.colorSparkA),E(t.colorSparkB),E(t.colorSparkC),E(t.colorSparkD)),this.sparks.uniforms.uGravity.value.set(0,t.sparkGravity,0),this.sparks.uniforms.uSizeScale.value=t.sparkSize*n.particleSize*7,this.sparks.uniforms.uLifeScale.value=t.sparkLifetime*.5*n.particleLifetime,this.sparks.uniforms.uSpeedScale.value=n.particleSpeed,this.sparks.uniforms.uOpacity.value=n.opacity,this.sparks.uniforms.uGlow.value=t.glow*.6*n.glow,this.sparks.uniforms.uStretch.value=t.sparkStretch,this.sparks.uniforms.uTurbulence.value=.25*n.turbulence,this.motes.setGradient(E(t.colorMoteA),E(t.colorMoteB),E(t.colorMoteC),E(t.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,t.moteRise,0),this.motes.uniforms.uSizeScale.value=t.moteSize*n.particleSize*7,this.motes.uniforms.uLifeScale.value=t.moteLifetime*.5*n.particleLifetime,this.motes.uniforms.uSpeedScale.value=n.particleSpeed,this.motes.uniforms.uOpacity.value=n.opacity,this.motes.uniforms.uGlow.value=.9*n.glow,this.motes.uniforms.uTurbulence.value=t.moteTurbulence*n.turbulence,this.smoke.setGradient(E(t.colorSmokeA),E(t.colorSmokeB),E(t.colorSmokeC),E(t.colorSmokeD)),this.smoke.uniforms.uGravity.value.set(0,t.smokeRise,0),this.smoke.uniforms.uSizeScale.value=t.smokeSize*n.particleSize,this.smoke.uniforms.uLifeScale.value=t.smokeLifetime*.5*n.particleLifetime,this.smoke.uniforms.uSpeedScale.value=t.smokeSpeed*n.particleSpeed,this.smoke.uniforms.uOpacity.value=t.smokeOpacity*n.opacity,this.smoke.uniforms.uTurbulence.value=.35*n.turbulence,this.debris.setGradient(E(t.colorDebrisA),E(t.colorDebrisB),E(t.colorDebrisC),E(t.colorDebrisD)),this.debris.uniforms.uGravity.value.set(0,t.debrisGravity,0),this.debris.uniforms.uSizeScale.value=t.debrisSize*n.particleSize*7,this.debris.uniforms.uLifeScale.value=n.particleLifetime,this.debris.uniforms.uSpeedScale.value=n.particleSpeed,this.debris.uniforms.uOpacity.value=n.opacity}_muzzleFx(){let e=b.thunder,t=b.global;this._handPoint(B),this.ctx.bursts.spawn(F.STORM,B,{radius:e.muzzleSize*.2,endRadius:e.muzzleSize*t.explosionIntensity,life:.3,intensity:e.muzzleIntensity,opacity:.9,fresnel:1.5,displace:.5,colorA:E(e.colorMuzzleA),colorB:E(e.colorMuzzleB),colorC:E(e.colorMuzzleC)}),z.position=B,z.radius=.18,z.direction=ft.copy(this.direction),z.speed=e.sparkSpeed*1.5,z.speedVariance=.8,z.spread=.85,z.inherit=null,z.anchor=null,z.size=.2,z.sizeVariance=.7,z.life=e.sparkLifetime,z.lifeVariance=.5,z.spin=0,z.tint=null,z.time=A.uTime.value,this.sparks.emit(Math.round(40*t.particleCount),z),this.ctx.flash.trigger(E(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.8*t.explosionIntensity}_boltFx(e,t){let n=b.thunder,r=b.global,i=A.uTime.value,a=this.phase===O.TRAVEL?Math.max(.02,this.u):1,o=Math.round(this.sparkEmitter.tick(e,n.sparkRate*t)*r.particleCount);if(o>0){z.direction=ft.copy(this.direction).multiplyScalar(.45).setY(.55).normalize(),z.speed=n.sparkSpeed,z.speedVariance=.85,z.spread=1,z.inherit=null,z.anchor=null,z.size=.16,z.sizeVariance=.7,z.life=n.sparkLifetime,z.lifeVariance=.55,z.spin=0,z.tint=null,z.time=i;let e=Math.ceil(o/Math.min(o,dt));for(;o>0;){let t=C(.05,1)*a;this._axisPoint(t,B),z.position=B,z.radius=this._bundleRadius(t)*1.1+.05,this.sparks.emit(Math.min(e,o),z),o-=e}}let s=Math.round(this.moteEmitter.tick(e,n.moteRate*t)*r.particleCount);if(s>0){let e=Math.random()*a;this._axisPoint(e,B),z.position=B,z.radius=this._bundleRadius(e)*1.6+.2,z.direction=ft.set(0,1,0),z.speed=n.moteSpeed,z.speedVariance=.8,z.spread=1,z.size=.08,z.sizeVariance=.6,z.life=n.moteLifetime,z.lifeVariance=.5,z.spin=0,z.time=i,this.motes.emit(s,z)}let c=Math.round(this.smokeEmitter.tick(e,n.smokeRate*t)*r.particleCount);c>0&&(this.pointAt(Math.random()*a,B).setY(.15),z.position=B,z.radius=n.scorchRadius*2.5,z.direction=ft.set(0,1,0),z.speed=n.smokeSpeed,z.speedVariance=.7,z.spread=.9,z.size=.8,z.sizeVariance=.5,z.life=n.smokeLifetime,z.lifeVariance=.4,z.spin=.4,z.time=i,this.smoke.emit(c,z));let l=Math.round(this.debrisEmitter.tick(e,n.debrisRate*t)*r.particleCount);l>0&&(this.pointAt(Math.random()*a,B).setY(.06),z.position=B,z.radius=n.scorchRadius*1.8,z.direction=ft.copy(this.direction).multiplyScalar(.3).setY(1).normalize(),z.speed=n.debrisSpeed,z.speedVariance=.75,z.spread=.8,z.size=.1,z.sizeVariance=.7,z.life=n.debrisLifetime,z.lifeVariance=.5,z.spin=8,z.time=i,this.debris.emit(l,z))}_groundFx(){let e=b.thunder,t=1/Math.max(.05,e.arcRate);for(;this.front-this._burnDistance>=t;){this._burnDistance+=t;let n=x(this._burnDistance/this.length);this.pointAt(n,B);let r=this._bundleRadius(n)*.8;B.x+=this.side.x*C(-r,r),B.z+=this.side.z*C(-r,r),this.ctx.decals.spawn(P.ARC,B,{radius:e.arcRadius*C(.7,1.2),life:e.arcLife,width:e.arcBranches,intensity:e.arcIntensity,colorA:E(e.colorEmber),colorB:E(e.colorArc)}),this.ctx.decals.spawn(P.SCORCH,B,{radius:e.scorchRadius*C(.7,1.3),life:e.scorchLife,intensity:e.scorchIntensity,colorA:E(e.colorScorch),colorB:E(e.colorEmber),height:.015})}}onTravel(e){this._syncUniforms(1),this._axisPoint(this.u,this.position),this._boltFx(e,1),this._groundFx(),this.ctx.shake.rumble(b.thunder.rumble*b.global.cameraShake,e)}onImpact(){let e=b.thunder,t=b.global,n=A.uTime.value;this._impactPoint(B),this.ctx.bursts.spawn(F.STORM,B,{radius:e.burstSize*.2,endRadius:e.burstSize*t.explosionIntensity,life:.7,intensity:e.burstIntensity,opacity:.9,fresnel:1.6,displace:.6,squash:.8,colorA:E(e.colorBurstA),colorB:E(e.colorBurstB),colorC:E(e.colorBurstC)}),this.pointAt(1,pt),this.ctx.decals.spawn(P.SHOCKWAVE,pt,{radius:e.shockRadius*t.explosionIntensity,life:.6,width:.034,intensity:.55,colorA:E(e.colorShockA),colorB:E(e.colorShockB)}),this.ctx.decals.spawn(P.ARC,pt,{radius:e.arcRadius*2.4,life:e.arcLife*1.15,width:e.arcBranches,intensity:e.arcIntensity,colorA:E(e.colorEmber),colorB:E(e.colorArc)}),this.ctx.decals.spawn(P.SCORCH,pt,{radius:e.scorchRadius*2.6,life:e.scorchLife*1.4,intensity:e.scorchIntensity*1.3,colorA:E(e.colorScorch),colorB:E(e.colorEmber),height:.015}),z.position=B,z.radius=.3,z.direction=ft.copy(this.direction).multiplyScalar(.5).setY(.7).normalize(),z.speed=e.sparkSpeed*2.2,z.speedVariance=.85,z.spread=1,z.inherit=null,z.anchor=null,z.size=.22,z.sizeVariance=.8,z.life=e.sparkLifetime*1.5,z.lifeVariance=.6,z.spin=0,z.tint=null,z.time=n,this.sparks.emit(Math.round(e.burstSparks*t.particleCount),z),z.position=pt,z.radius=e.scorchRadius*2,z.direction=ft.set(0,1,0),z.speed=e.debrisSpeed*1.8,z.spread=.85,z.size=.14,z.life=e.debrisLifetime*1.3,z.spin=10,this.debris.emit(Math.round(e.burstDebris*t.particleCount),z),z.speed=e.smokeSpeed*2.2,z.spread=1,z.size=1.5,z.life=e.smokeLifetime*1.3,z.spin=.5,this.smoke.emit(Math.round(45*t.particleCount),z),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),26),this.ctx.flash.trigger(E(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.5*t.explosionIntensity}onFade(e,t){let n=t<=1?1:1-T.inCubic(x(t-1));this._syncUniforms(n),this._axisPoint(1,this.position),this._boltFx(e,n*(t<=1?.6:.35))}onDestroy(){this._strandCount=1,this.geometry.instanceCount=1;for(let e of this.boltMaterials)e.uniforms.uFade.value=0}dispose(){this.geometry.dispose();for(let e of this.boltMaterials)e.dispose();super.dispose()}};function ht(e){let t=new y({color:16777215,roughness:.94,metalness:0,flatShading:!0}),n={uTime:A.uTime,uColorRock:{value:new o},uColorChar:{value:new o},uColorCrack:{value:new o},uColorHot:{value:new o},uCrackScale:{value:2.4},uCrackWidth:{value:.1},uCrackBranches:{value:.65},uCrackGlow:{value:3.2},uFlow:{value:.7},uFlowSpeed:{value:.9},uRockScale:{value:3.4},uFacetTint:{value:.35},uCavity:{value:.45},uSoot:{value:.8},uRimHeat:{value:1.1},uLead:{value:1.6},uLeadSharp:{value:2.6},uHeading:{value:new s(0,0,1)},uCharge:{value:0},uGlow:{value:1}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
         attribute float aSeed;
         attribute float aHeat;
         varying vec3  vRockLocal;
         varying vec3  vRockNormalW;
         varying float vRockSeed;
         varying float vRockHeat;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         vRockLocal = transformed;
         vRockSeed = aSeed;
         vRockHeat = aHeat;
         #ifdef USE_INSTANCING
           vRockNormalW = normalize(mat3(modelMatrix) * (instanceMatrix * vec4(objectNormal, 0.0)).xyz);
         #else
           vRockNormalW = normalize(mat3(modelMatrix) * objectNormal);
         #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         uniform float uTime;
         uniform vec3  uColorRock;
         uniform vec3  uColorChar;
         uniform vec3  uColorCrack;
         uniform vec3  uColorHot;
         uniform float uCrackScale;
         uniform float uCrackWidth;
         uniform float uCrackBranches;
         uniform float uCrackGlow;
         uniform float uFlow;
         uniform float uFlowSpeed;
         uniform float uRockScale;
         uniform float uFacetTint;
         uniform float uCavity;
         uniform float uSoot;
         uniform float uRimHeat;
         uniform float uLead;
         uniform float uLeadSharp;
         uniform vec3  uHeading;
         uniform float uCharge;
         uniform float uGlow;
         varying vec3  vRockLocal;
         varying vec3  vRockNormalW;
         varying float vRockSeed;
         varying float vRockHeat;
         ${k}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           vec3  N   = normalize(normal);
           float ndv = clamp(dot(N, normalize(vViewPosition)), 0.0, 1.0);
           float rim = pow(1.0 - ndv, 2.2);

           /*
            * The seam, as a cross-section rather than as a line.
            *
            * "distance" is how far this fragment is from the nearest zero
            * crossing of the crack field, and the three bands cut out of it are
            * what make the crack read as a *split in stone* instead of a bright
            * worm painted over it:
            *
            *   fissure — the open gap. There is no rock here, so the albedo is
            *             killed and only the magma below shows.
            *   lip     — a much wider charred band either side of it. A crack is
            *             a shadow first and a light second; without this the
            *             glow just sits on top of the surface.
            *   core    — the middle of the gap, the only part hot enough to run
            *             white.
            *
            * Local space throughout, so the whole network is welded to the rock
            * and tumbles with it.
            */
           vec3  p  = vRockLocal * uCrackScale + vRockSeed * 19.0;
           float f1 = fbm3(p);
           float f2 = fbm3(p * 2.7 + 11.3);

           // The charge prises the seams open as the meteor heats up.
           float width = max(0.004, uCrackWidth * (1.0 + uCharge * 0.8));
           float distance = min(abs(f1), abs(f2) / max(uCrackBranches, 0.05));

           float fissure = 1.0 - smoothstep(width * 0.35, width, distance);
           float lip     = 1.0 - smoothstep(width, width * 2.0, distance);
           float core    = 1.0 - smoothstep(0.0, width * 0.45, distance);

           // Magma is not static: brightness crawls along the inside of a seam.
           float pulse = snoise(vRockLocal * 4.0 + vec3(0.0, uTime * uFlowSpeed, 0.0) + vRockSeed * 7.0);
           float flow  = mix(1.0, 0.45 + 0.75 * (pulse * 0.5 + 0.5), uFlow);

           /* --- the rock itself --- */
           float mottle = fbm3(vRockLocal * uRockScale + vRockSeed * 31.0) * 0.5 + 0.5;
           vec3  rock   = mix(uColorRock, uColorChar, smoothstep(0.3, 0.85, mottle));

           // Per-facet value break-up. The geometric normal in *object* space is
           // constant across a triangle, so hashing it gives every flat face its
           // own shade — the thing that separates cut stone from a noise-painted
           // ball, and it costs two derivatives.
           vec3  faceN = normalize(cross(dFdx(vRockLocal), dFdy(vRockLocal)));
           float facet = hash13(faceN * 37.0 + vRockSeed + 0.5);
           rock *= 1.0 + (facet - 0.5) * uFacetTint;

           // Cheap curvature occlusion: craters and cut faces sit closer to the
           // centre than the lumps do, so radius doubles as a cavity term.
           float cavity = smoothstep(0.55, 1.0, length(vRockLocal));
           rock *= mix(1.0 - uCavity, 1.0, cavity);

           // Charred around every seam, and gone entirely inside one.
           rock = mix(rock, uColorChar, lip * uSoot);
           rock *= 1.0 - fissure * 0.92;

           // Hard lighting contrast across the facets, so the silhouette reads
           // as a bundle of planes rather than one smooth mass.
           rock *= mix(0.55, 1.15, ndv);
           diffuseColor.rgb *= rock;

           /* --- what is burning --- */
           // The gap is the only thing that emits, and only its middle runs
           // white. Everything else is rock.
           float heat = fissure * flow * vRockHeat;
           vec3  glow = mix(uColorCrack, uColorHot, core * core) * heat * uCrackGlow;

           // A sheath of heat around the silhouette, and the compression heat on
           // the leading facets. Both are squared against the charge: at launch
           // this is a cold rock with lit cracks, and it is only on the way down
           // that the whole thing starts to burn.
           float charge2 = uCharge * uCharge;
           glow += uColorCrack * rim * uRimHeat * vRockHeat * charge2;

           float lead = pow(clamp(dot(normalize(vRockNormalW), uHeading), 0.0, 1.0), uLeadSharp);
           glow += uColorHot * lead * uLead * vRockHeat * charge2;

           glow *= uGlow;

           // The same soft ceiling the ice uses: these terms are independent and
           // stack, and without it a seam crossing the rim sums past 10 and the
           // bloom pass smears the whole rock into a white blob.
           glow /= 1.0 + glow * 0.22;

           totalEmissiveRadiance += glow;
         }`)}),t.userData.uniforms=n,t.userData.sync=(e=0,r=null)=>{let i=b.meteor,a=b.global;n.uColorRock.value.copy(E(i.colorRock)),n.uColorChar.value.copy(E(i.colorChar)),n.uColorCrack.value.copy(E(i.colorCrack)),n.uColorHot.value.copy(E(i.colorHot)),n.uCrackScale.value=i.crackScale*a.noiseFrequency,n.uCrackWidth.value=i.crackWidth,n.uCrackBranches.value=i.crackBranches,n.uCrackGlow.value=i.crackGlow*a.shaderIntensity,n.uFlow.value=i.crackFlow,n.uFlowSpeed.value=i.crackFlowSpeed*a.noiseSpeed,n.uRockScale.value=i.rockScale*a.noiseFrequency,n.uFacetTint.value=i.facetTint*a.randomness,n.uCavity.value=i.cavity,n.uSoot.value=i.soot,n.uRimHeat.value=i.rimHeat*a.fresnel,n.uLead.value=i.leadGlow,n.uLeadSharp.value=i.leadSharp,n.uCharge.value=e,n.uGlow.value=i.glow*a.glow,r&&n.uHeading.value.copy(r),t.envMapIntensity=i.envIntensity},t.userData.sync(),t}var gt=1.55;function _t(){return gt*(1+b.meteor.trailBulge)*1.3}var vt=`
  uniform float uWakeSpread;
  float flameProfile(float u) {
    return (0.34 + 0.66 * pow(u, 0.55)) * (1.0 + uWakeSpread * pow(1.0 - u, 1.8));
  }
`,yt=class extends a{constructor(){super({transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,side:2,toneMapped:!1,uniforms:j({uRadius:{value:.95},uHeadSize:{value:2.1},uPlume:{value:1.8},uWakeSpread:{value:1.1},uStreamLength:{value:6},uArcLength:{value:7},uTailPad:{value:.3},uDetachment:{value:.5},uSoftness:{value:.45},uShred:{value:1.35},uBulge:{value:.28},uBulgeScale:{value:.5},uFlow:{value:2.4},uBuoyancy:{value:2.6},uSwirl:{value:.45},uSwirlSpeed:{value:.9},uVortex:{value:1.15},uRingFreq:{value:.55},uRingSpeed:{value:1.6},uNoiseFrequency:{value:3.2},uNoiseStrength:{value:.9},uWarp:{value:.2},uTongue:{value:.5},uStreamStretch:{value:.3},uWisp:{value:0},uFlicker:{value:.45},uLick:{value:3.2},uOctaves:{value:5},uTempCore:{value:3500},uTempEdge:{value:1550},uEmissionCurve:{value:2.6},uHeatFocus:{value:1},uHeatFalloff:{value:1.15},uHeatFollow:{value:.2},uTailHeat:{value:.5},uPalette:{value:0},uScatter:{value:.9},uScatterFalloff:{value:2.2},uDensity:{value:1.35},uSoot:{value:1.5},uCoreClarity:{value:.62},uEmission:{value:6.5},uOpacity:{value:1},uSteps:{value:44},uSeed:{value:Math.random()*20},uHeadFade:{value:0},uTailFade:{value:.1},uColorCore:{value:new o(1,.96,.82)},uColorMid:{value:new o(1,.69,.18)},uColorEdge:{value:new o(1,.24,.06)},uColorSmoke:{value:new o(.14,.1,.09)}}),vertexShader:`
        uniform float uArcLength;
        uniform float uTailPad;
        uniform float uStreamLength;
        uniform float uRadius;
        uniform float uHeadSize;

        attribute float aDist;
        attribute float aRandom;
        attribute vec3  aCenter;
        attribute vec3  aTangent;

        varying vec3  vCenter;
        varying vec3  vTangent;
        varying float vS;
        varying float vRadius;
        varying vec3  vWorld;
        varying float vRandom;

        ${vt}

        void main() {
          vCenter = aCenter;
          vTangent = normalize(aTangent);
          // Metres from the tail of the *stream* (the hull is padded at both
          // ends so its end caps are covered).
          vS = aDist * uArcLength - uTailPad;
          vRandom = aRandom;

          // Local tube radius, so the fragment can size its march window to the
          // flame in front of it instead of to the fattest part of the stream —
          // the thin tail gets fine steps rather than mostly empty ones.
          float u = clamp(vS / max(uStreamLength, 0.01), 0.0, 1.0);
          vRadius = uRadius * flameProfile(u)
                  * (1.0 + (uHeadSize - 1.0) * smoothstep(0.62, 1.0, u));

          vec4 world = modelMatrix * vec4(position, 1.0);
          vWorld = world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uRadius;
        uniform float uHeadSize;
        uniform float uPlume;
        uniform float uStreamLength;
        uniform float uDetachment;
        uniform float uSoftness;
        uniform float uShred;
        uniform float uBulge;
        uniform float uBulgeScale;
        uniform float uFlow;
        uniform float uBuoyancy;
        uniform float uSwirl;
        uniform float uSwirlSpeed;
        uniform float uVortex;
        uniform float uRingFreq;
        uniform float uRingSpeed;
        uniform float uNoiseFrequency;
        uniform float uNoiseStrength;
        uniform float uWarp;
        uniform float uTongue;
        uniform float uStreamStretch;
        uniform float uWisp;
        uniform float uFlicker;
        uniform float uLick;
        uniform float uOctaves;
        uniform float uTempCore;
        uniform float uTempEdge;
        uniform float uEmissionCurve;
        uniform float uHeatFocus;
        uniform float uHeatFalloff;
        uniform float uHeatFollow;
        uniform float uTailHeat;
        uniform float uPalette;
        uniform float uScatter;
        uniform float uScatterFalloff;
        uniform float uDensity;
        uniform float uSoot;
        uniform float uCoreClarity;
        uniform float uEmission;
        uniform float uOpacity;
        uniform float uSteps;
        uniform float uSeed;
        uniform float uHeadFade;
        uniform float uTailFade;
        uniform vec3  uColorCore;
        uniform vec3  uColorMid;
        uniform vec3  uColorEdge;
        uniform vec3  uColorSmoke;
        uniform float uShaderIntensity;
        uniform float uGlobalGlow;
        uniform vec2  uResolution;
        uniform sampler2D uSceneDepth;
        uniform float uCameraNear;
        uniform float uCameraFar;

        varying vec3  vCenter;
        varying vec3  vTangent;
        varying float vS;
        varying float vRadius;
        varying vec3  vWorld;
        varying float vRandom;

        ${k}
        ${Pe}
        ${vt}

        /* Where the fringe shred starts and stops. REACH_HI bounds how far
           outside the nominal tube the noise can push density, and therefore how
           wide the proxy hull has to be — it is mirrored by FIRE_SHRED_REACH on
           the JS side. */
        const float REACH_LO = 1.15;
        const float REACH_HI = 1.55;

        /* A volume march needs a *cheap* field: this is trilinear value noise on
           a hashed lattice, roughly a third of the cost of the simplex noise the
           surface shaders use, and indistinguishable once five octaves of it are
           being advected, warped and rolled. */
        float vnoise(vec3 p) {
          vec3 i = floor(p);
          vec3 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);

          float a = hash13(i);
          float b = hash13(i + vec3(1.0, 0.0, 0.0));
          float c = hash13(i + vec3(0.0, 1.0, 0.0));
          float d = hash13(i + vec3(1.0, 1.0, 0.0));
          float e = hash13(i + vec3(0.0, 0.0, 1.0));
          float g = hash13(i + vec3(1.0, 0.0, 1.0));
          float h = hash13(i + vec3(0.0, 1.0, 1.0));
          float k = hash13(i + vec3(1.0, 1.0, 1.0));

          return mix(
            mix(mix(a, b, f.x), mix(c, d, f.x), f.y),
            mix(mix(e, g, f.x), mix(h, k, f.x), f.y),
            f.z
          );
        }

        /* Unit-determinant rotation applied between octaves. Value noise is
           built on an axis-aligned lattice, so stacking octaves along the same
           axes lines their features up into a visible grid; rotating the domain
           between them scatters that structure. */
        const mat3 OCTAVE_ROT = mat3(
           0.00,  0.80,  0.60,
          -0.80,  0.36, -0.48,
          -0.60, -0.48,  0.64
        );

        /**
         * Turbulent flame field, normalised to 0..1.
         *
         * Three things separate this from a plain fbm, and two of them are free —
         * they reuse octave values that have already been paid for:
         *
         *  - *progressive domain warping*: each octave is displaced by the one
         *    before it, which folds the field over itself. Straight fbm gives
         *    round, cloud-like blobs; warped fbm gives the curling, billowing
         *    sheets fire actually makes.
         *  - *buoyant shear*: every octave also drifts upward faster than the
         *    last, so fine detail outruns the coarse shapes it sits on and the
         *    structures tear into upward-licking tongues.
         *  - *inter-octave rotation*: see OCTAVE_ROT.
         *
         * @param ridge out — sharp ridged filaments from the two finest octaves,
         *              0..1, used to shred the fringe into strands.
         * @param coarse out — the field truncated to its two largest scales,
         *              0..1. Temperature is read off *this* rather than off the
         *              full field; see the note where it is used.
         */
        float flameFbm(vec3 p, float rise, out float ridge, out float coarse) {
          float v = 0.0;
          float a = 0.5;
          float norm = 0.0;
          float scale = 1.0;
          ridge = 0.0;
          coarse = 0.5;

          for (int i = 0; i < 5; i++) {
            if (float(i) >= uOctaves) break;

            float n = vnoise(p);
            v += a * n;
            norm += a;
            if (i == 1) coarse = v / norm;
            // Ridges come from the finest octaves alone. Averaging the coarse
            // octaves in as well produces broad, smooth ridges that trace the
            // iso-lines of the field, and those read as contour lines drawn on
            // the flame rather than as strands in it.
            if (i >= 3) ridge = max(ridge, 1.0 - abs(n * 2.0 - 1.0));

            p = OCTAVE_ROT * p * 2.17 + (n - 0.5) * uWarp * vec3(1.7, 0.9, 1.3);
            scale *= 2.17;
            p.y -= rise * scale * (1.0 + 0.6 * float(i));
            a *= 0.55;
          }

          return v / max(norm, 1e-4);
        }

        /**
         * Planckian radiator, converted to the linear working space.
         *
         * Fire is not a palette, it is a temperature. The reason a real flame
         * runs deep red at its fringe, orange through its body and white in its
         * core is that those are the colours a grey body emits between roughly
         * 1200 K and 3300 K — and the reason the core blows out while the fringe
         * stays dim is that the power emitted scales as T^4. Both fall out of the
         * physics here instead of having to be dialled in by hand, which is why
         * the result holds together at any exposure.
         *
         * Fit: Tanner Helland's piecewise approximation, valid 1000-40000 K.
         */
        vec3 blackbody(float kelvin) {
          float t = clamp(kelvin, 1000.0, 12000.0) * 0.01;
          vec3 c;
          if (t <= 66.0) {
            c.r = 1.0;
            c.g = 0.3900816 * log(t) - 0.6318414;
            c.b = t <= 19.0 ? 0.0 : 0.5432068 * log(t - 10.0) - 1.1962540;
          } else {
            c.r = 1.2929362 * pow(t - 60.0, -0.1332047);
            c.g = 1.1298909 * pow(t - 60.0, -0.0755148);
            c.b = 1.0;
          }
          c = clamp(c, 0.0, 1.0);
          return c * c * (0.6 + 0.4 * c); // cheap, accurate-enough sRGB -> linear
        }

        /**
         * Density of the flame at a world point.
         *
         * @param heat out — normalised temperature, 0 at the perturbed surface,
         *             1 in the burning core.
         * @param bath out — how strongly this point is lit by the flame around
         *             it, for the single-scatter term.
         */
        float flameSample(vec3 p, out float heat, out float bath) {
          heat = 0.0;
          bath = 0.0;

          vec3 rel = p - vCenter;
          float ax = dot(rel, vTangent);
          vec3 perp = rel - vTangent * ax;

          float s = vS + ax;                                  // metres from the tail
          float u = clamp(s / max(uStreamLength, 0.01), 0.0, 1.0);
          float age = 1.0 - u;

          // Billowing wake behind a fireball at the nose.
          float radius = uRadius * flameProfile(u)
                       * (1.0 + (uHeadSize - 1.0) * smoothstep(0.62, 1.0, u));

          // A local frame whose "up" is world up (projected off the tangent), so
          // buoyancy, the teardrop stretch and the vertical elongation of the
          // noise all pull in the direction gravity actually cares about.
          vec3 upAxis = vec3(0.0, 1.0, 0.0) - vTangent * vTangent.y;
          float upLen = length(upAxis);
          upAxis = upLen > 1e-3 ? upAxis / upLen : vec3(1.0, 0.0, 0.0);
          vec3 sideAxis = cross(vTangent, upAxis);

          float py = dot(perp, upAxis);
          float px = dot(perp, sideAxis);

          // Buoyant stretch: mostly upward, so the cross-section is a teardrop
          // rather than a symmetric tube. The underside gets a quarter of it —
          // enough that the flame drapes instead of ending on a flat horizontal
          // cut, which is what an unstretched underside reads as.
          float plume = max(uPlume, 0.05);
          float shapedY = py > 0.0 ? py / plume : py / (1.0 + (plume - 1.0) * 0.25);
          float rad = length(vec2(px, shapedY));

          // Fold the axial overshoot past either end into the radius: a capsule,
          // so the stream ends in round caps instead of being sliced flat.
          float over = s - clamp(s, 0.0, uStreamLength);
          rad = sqrt(rad * rad + over * over);

          // Conservative reject *before* paying for any noise: even with the
          // bulge pushed fully outward the field cannot reach past this. Most
          // samples along most rays land here, so this test is what pays for the
          // headroom the hull needs.
          float qNominal = rad / max(radius, 1e-3);
          if (qNominal > REACH_HI * (1.0 + uBulge)) return 0.0;

          float sFlow = s - uTime * uFlow;                    // streams backwards

          // ---- 1. silhouette: metre-scale lobes -------------------------
          // One octave, wavelength of order the flame's own width. A fireball's
          // outline is dominated by lobes this size; turbulence at flame-detail
          // frequency can only nibble the edge of a capsule and the result still
          // reads as a shaded tube.
          float lobe = vnoise(vec3(px, py * 0.8, sFlow * 0.7) * uBulgeScale
                              + vec3(uSeed, uTime * 0.25, 0.0)) * 2.0 - 1.0;
          radius *= 1.0 + uBulge * lobe;

          float q = rad / max(radius, 1e-3);
          float edge = 1.0 - q;
          if (edge < -1.2) return 0.0;

          // ---- 2. vortex roll-up ----------------------------------------
          // Noise domain attached to the stream (a local frame around the axis)
          // so the fire is carried along instead of swimming through the world.
          vec2 rp = rot2(s * uSwirl * 0.3 + uTime * uSwirlSpeed + uSeed) * vec2(px, py);

          // Hot gas sheds ring vortices that travel back down the wake and grow
          // as they age. Rotating the domain in the (streamwise, vertical) plane
          // by that travelling wave folds the field over on itself — this is what
          // produces curling, mushrooming billows. Plain fbm, at any octave
          // count, makes clouds; it never makes curls. The rotation is strongest
          // on the axis and dies off outside the tube, so the fringe is sheared
          // past the core rather than rotating rigidly with it.
          float phase = s * uRingFreq - uTime * uRingSpeed + uSeed;
          float roll = uVortex * sin(phase * 6.2831853)
                     * smoothstep(0.0, 0.32, age) * exp(-q * q * 0.7);
          vec2 rolled = rot2(roll) * vec2(sFlow * uStreamStretch, rp.y * uTongue);

          // ---- 3. turbulence --------------------------------------------
          // Anisotropic on purpose: a lower frequency vertically and along the
          // flow draws every structure out into a tall, streamwise tongue.
          vec3 np = vec3(rp.x, rolled.y, rolled.x) * uNoiseFrequency;
          np.y -= uTime * uBuoyancy;                          // hot gas climbs

          // Radial shear. Gas at the fringe is unconfined and has been climbing
          // and falling behind for longer than gas on the axis, so the domain is
          // dragged upward and backward in proportion to how far out it sits.
          // This is what turns rounded blobs into the tongues that lick up off a
          // flame's edge: without a shear the structures are the same shape
          // everywhere and only their size changes.
          np.y -= uLick * q * q;
          np.z += uLick * 0.45 * q * q;

          float ridge, coarse;
          float n = flameFbm(np, uTime * uBuoyancy * 0.06, ridge, coarse) * 2.0 - 1.0;
          coarse = coarse * 2.0 - 1.0;

          // Filaments belong to the fringe. In the body they only mottle a core
          // that should read as one continuous sheet of burning gas.
          //
          // Note the sign: the ridge peaks *on* an iso-line of the noise, so
          // adding it thickens the iso-lines and the flame ends up drawn in
          // bright closed loops, like a contour map. Subtracting it instead
          // deepens the gaps between lobes, which is what actually separates the
          // fringe into strands.
          float fringe = smoothstep(0.3, 1.05, q);
          float turbulent = n * 0.75 + (0.5 - ridge) * uWisp * fringe;

          // ---- 4. shred --------------------------------------------------
          // The heart of the flame is barely touched by the noise while the
          // fringe is torn apart by it. That contrast — solid burning core, an
          // edge dissolving into wisps — is most of what reads as "fire".
          //
          // The falloff past REACH_LO is not cosmetic: it is what bounds how far
          // outside the nominal tube the noise can push density. Without it the
          // volume reaches well past the proxy hull and the flame is sliced off
          // along a visibly straight edge.
          // The coherent burning core belongs to the head. By the far end of the
          // wake the gas has been churning for the whole flight and there is no
          // quiet axis left, so the erosion floor climbs with age.
          float shred = mix(mix(0.26, 1.0, age), 1.8 * uShred, smoothstep(0.06, 1.05, q))
                      * (1.0 - smoothstep(REACH_LO, REACH_HI, q));
          // Turbulence is *fully developed* in the wake and still growing at the
          // head: the gas at the far end has had the whole flight to break up.
          // Without this the tail is the smoothest part of the volume, and a
          // smooth field marched with a hard density threshold renders its own
          // iso-surfaces as concentric shells — the flame ends up wearing
          // contour rings exactly where it should look most chaotic.
          float erosion = uNoiseStrength * shred * (1.0 + 1.3 * age);
          float field = edge + turbulent * erosion;
          field -= uDetachment * age * 0.55;                  // the tail tears into puffs

          // Temperature gets its own, deliberately blunter field, and the reason
          // is the single least obvious thing in this shader.
          //
          // Radiated power goes as a high power of temperature, so whatever
          // drives the temperature gets its contrast multiplied several-fold on
          // screen. Drive it from the full density field and that amplification
          // lands on the level sets of turbulent noise — which are nested closed
          // loops — and the flame comes out looking like polished agate: dense
          // parallel contour lines wrapping every blob. It is unmistakable once
          // seen and impossible to tune away from the colour end.
          //
          // So the contrast is carried by the capsule falloff, i.e. geometry: hot on the
          // axis, cooling outward, no level sets of its own. The noise only
          // *displaces* that profile — enough that a tongue stays hot along its
          // spine, not enough to draw itself. And it is the two coarsest octaves
          // that do the displacing, since a reaction zone is thick compared with
          // the smallest turbulent scales.
          // Deliberately not the age-amplified erosion the density uses: letting
          // the wake's extra churn into the temperature brings the agate straight
          // back, and only in the tail, which is the last place it is wanted.
          float heatField = edge + coarse * uHeatFollow * uNoiseStrength * shred
                          - uDetachment * age * 0.55;

          float d = smoothstep(0.0, clamp(uSoftness, 0.05, 1.0), field);
          if (d <= 0.0) return 0.0;

          d *= smoothstep(0.0, max(uTailFade, 0.01), u);
          d *= 1.0 - smoothstep(1.0 - uHeadFade, 1.0, u) * step(0.001, uHeadFade);

          // ---- temperature ------------------------------------------------
          // Follows the *perturbed* shape rather than the distance to the axis, so
          // a tongue the large eddies pushed outward stays hot along its own spine
          // and cools toward its own tip — the difference between filaments that
          // are burning and filaments that have been painted orange onto a
          // cylinder. Reading it off the density instead would clamp to 1 across
          // the whole core and flatten the flame into a single white blob.
          float interior = clamp(heatField * uHeatFocus, 0.0, 1.0);
          // Spent gas has mixed. It no longer has a hot axis and a cool skin —
          // it is all roughly one temperature, simply dimming. Flattening the
          // radial profile with age is also what keeps the thin tail from
          // rendering as a stack of nested rings: that is where the radial
          // gradient is steepest, so that is where equal steps of temperature
          // are packed closest together and the high radiance exponent turns
          // them into visible bands.
          interior = mix(interior, 0.55, age * age * 0.65);
          // ...and behind the head it has also had time to radiate away.
          float cool = mix(uTailHeat, 1.0, pow(u, 0.55));
          heat = clamp(pow(interior, max(uHeatFalloff, 0.05)) * cool, 0.0, 1.0);

          // Cool gas close to the burning core is bathed in its light.
          bath = exp(-max(q - 0.5, 0.0) * uScatterFalloff) * (1.0 - heat);

          return d * uDensity;
        }

        void main() {
          vec3 ro = cameraPosition;
          vec3 rd = normalize(vWorld - ro);

          // The hull is a camera-facing strip through the axis, so every pixel
          // gets exactly one fragment and that fragment has to march the whole
          // volume along its ray. Bounding it with a sphere is what the obvious
          // implementation does, and it is ruinous here: the flame is stretched
          // two-and-a-half times taller than it is wide, so a sphere big enough
          // to hold it is two-and-a-half times too long in the direction almost
          // every ray actually travels — the fixed step budget gets spread over
          // a slab that is mostly empty and the volume samples at a fraction of
          // the resolution it should.
          //
          // Bounding with the *ellipsoid* the volume actually occupies instead
          // costs one extra dot product and buys back that factor directly as
          // step density. Solve it as a unit sphere in the squashed frame.
          float reach = REACH_HI * (1.0 + uBulge);
          vec3 up = vec3(0.0, 1.0, 0.0) - vTangent * vTangent.y;
          float upLen = length(up);
          up = upLen > 1e-3 ? up / upLen : vec3(1.0, 0.0, 0.0);
          vec3 side = cross(vTangent, up);

          float rPerp = max(vRadius * reach, uRadius * 0.2);
          float rUp   = rPerp * max(uPlume, 1.0);
          float rDown = rPerp * (1.0 + (max(uPlume, 1.0) - 1.0) * 0.25);
          // The plume only stretches upward, so the bound is an ellipsoid lifted
          // off the axis rather than centred on it.
          float rVert = (rUp + rDown) * 0.5;
          vec3 origin = vCenter + up * (rUp - rDown) * 0.5;
          // Looking down the barrel of the stream, a ray stays inside the volume
          // for its whole length; broadside, it is through in one diameter.
          float axial = abs(dot(rd, vTangent));
          float rLong = mix(rPerp, max(uStreamLength * 0.6, rPerp), axial * axial);

          vec3 o = ro - origin;
          vec3 eo = vec3(dot(o, side) / rPerp, dot(o, up) / rVert, dot(o, vTangent) / rLong);
          vec3 ed = vec3(dot(rd, side) / rPerp, dot(rd, up) / rVert, dot(rd, vTangent) / rLong);
          float ea = dot(ed, ed);
          float eb = dot(eo, ed);
          float ec = dot(eo, eo) - 1.0;
          float disc = eb * eb - ea * ec;
          if (disc <= 0.0) discard;
          float esq = sqrt(disc);
          float maxRadius = rPerp;
          float t0 = max((-eb - esq) / ea, 0.02);
          float t1 = (-eb + esq) / ea;

          // Clip the march on the opaque scene: correct occlusion by the ground
          // and the character, for free.
          float dzdt = (viewMatrix * vec4(rd, 0.0)).z;
          float packed = unpackRGBAToDepth(texture2D(uSceneDepth, gl_FragCoord.xy / uResolution));
          float sceneViewZ = perspectiveDepthToViewZ(packed, uCameraNear, uCameraFar);
          float tScene = dzdt < -1e-5 ? sceneViewZ / dzdt : 1e6;
          t1 = min(t1, tScene);
          if (t1 <= t0) discard;

          float steps = clamp(uSteps, 6.0, 72.0);
          float baseStep = (t1 - t0) / steps;
          // Dither the entry point: a fixed start turns the slices into visible
          // onion rings, a per-pixel offset turns them into grain the bloom eats.
          float t = t0 + baseStep * hash13(vec3(gl_FragCoord.xy, fract(uTime) * 64.0));

          // One flicker value for the whole ray — the flame brightens and dims
          // as a body, not per sample. Two rates: a slow roll from the bulk of
          // the gas, a fast tremor from the burn itself.
          // Amplitude deliberately modest and clamped. This multiplies the whole
          // ray, so a swing wide enough to look dramatic on paper reads on screen
          // as the fireball guttering out for a frame at a time.
          float flickN = vnoise(vec3(uTime * 5.3, uSeed, 0.0)) * 0.7
                       + vnoise(vec3(uTime * 13.1, uSeed * 2.0, 5.0)) * 0.3;
          float flick = clamp(1.0 + uFlicker * 0.6 * (flickN * 2.0 - 1.0), 0.4, 1.7);

          vec3 acc = vec3(0.0);
          float transmittance = 1.0;
          // The hull has to be wide enough for the noise to push the volume out
          // to its full reach, which leaves most rays crossing a lot of empty
          // space. Coasting through it at a coarser stride — and dropping back
          // to the fine one the moment anything is hit — buys back the cost of
          // that headroom without thinning the samples where they matter.
          float stride = 1.0;

          for (int i = 0; i < 72; i++) {
            if (t >= t1 || transmittance < 0.012) break;

            float heat, bath;
            float d = flameSample(ro + rd * t, heat, bath);
            float stepSize = baseStep * stride;

            if (d > 0.002) {
              stride = 1.0;
              stepSize = baseStep;
              // Soften the contact with whatever the march ran into.
              d *= clamp((tScene - t) / max(maxRadius * 0.6, 1e-3), 0.0, 1.0);

              float kelvin = mix(uTempEdge, uTempCore, heat);
              // The palette blend keeps the editor's four colour stops meaningful
              // without letting them fight the physics: at 0 the flame is a pure
              // radiator, at 1 it is the hand-authored ramp.
              vec3 artistic = gradient4(uColorCore, uColorMid, uColorEdge, uColorSmoke,
                                        pow(1.0 - heat, 0.85));
              vec3 tint = mix(blackbody(kelvin), artistic, clamp(uPalette, 0.0, 1.0));

              // Stefan-Boltzmann. This single exponent is what gives the volume
              // its enormous internal dynamic range: a white-hot core forty times
              // brighter than the red gas two centimetres outside it.
              float power = pow(kelvin / max(uTempCore, 1.0), uEmissionCurve);
              vec3 emission = tint * power;

              // Single scatter: the sooty gas wrapped around the burn does not
              // radiate on its own, it reflects. Without this term the fringe
              // and the smoky underside collapse to flat black and the flame
              // loses the halo that sits between it and the smoke.
              emission += mix(uColorEdge, uColorMid, bath) * uScatter * bath * bath * 0.06;

              acc += emission * uEmission * flick * d * transmittance * stepSize;

              // Soot extinction: the cool fringe blocks the background hard, and
              // even the hot gas keeps enough of it to occlude its own far side,
              // which is what leaves visible structure in the fireball instead
              // of one integrated white disc.
              // Squared, so only the genuinely white-hot gas turns clear. Fading
              // the soot away linearly with temperature thins the merely warm
              // gas on the near face too, and that gas is exactly what draws the
              // dark filaments across a real fireball's bright interior.
              transmittance *= exp(-d * uSoot * mix(1.0, uCoreClarity, heat * heat) * stepSize);
            } else {
              stride = min(stride * 1.6, 2.2);
            }

            t += stepSize;
          }

          float alpha = clamp((1.0 - transmittance) * uOpacity, 0.0, 1.0);
          vec3 color = acc * uOpacity * uGlobalGlow * mix(0.65, 1.0, uShaderIntensity);
          if (alpha < 0.002 && max(color.r, max(color.g, color.b)) < 0.002) discard;

          gl_FragColor = vec4(color, alpha);
        }
      `})}sync(){let e=b.meteor,t=b.global,n=this.uniforms;n.uRadius.value=e.trailWidth,n.uHeadSize.value=e.trailHeadSize,n.uPlume.value=e.trailPlume,n.uWakeSpread.value=e.trailWakeSpread,n.uDetachment.value=e.trailDetachment,n.uSoftness.value=e.trailSoftness,n.uShred.value=e.trailShred,n.uBulge.value=e.trailBulge,n.uBulgeScale.value=e.trailBulgeScale,n.uFlow.value=e.trailSpeed*t.noiseSpeed,n.uBuoyancy.value=e.trailBuoyancy*t.noiseSpeed,n.uSwirl.value=e.trailCurl*t.turbulence,n.uSwirlSpeed.value=e.trailSpeed*.35*t.noiseSpeed,n.uVortex.value=e.trailVortex*t.turbulence,n.uRingFreq.value=e.trailRingFrequency,n.uRingSpeed.value=e.trailRingSpeed*t.noiseSpeed,n.uNoiseFrequency.value=e.trailNoiseFrequency*t.noiseFrequency,n.uNoiseStrength.value=.28*e.trailTurbulence*e.trailNoiseStrength*t.turbulence*t.noiseStrength,n.uWarp.value=e.trailWarp*t.turbulence,n.uTongue.value=e.trailTongue,n.uStreamStretch.value=e.trailStreamStretch,n.uWisp.value=e.trailWisps,n.uFlicker.value=e.trailFlicker,n.uLick.value=e.trailLick,n.uOctaves.value=e.trailOctaves,n.uTempCore.value=e.trailTempCore,n.uTempEdge.value=e.trailTempEdge,n.uEmissionCurve.value=e.trailEmissionCurve,n.uHeatFocus.value=e.trailHeatFocus,n.uHeatFalloff.value=e.trailHeatFalloff,n.uHeatFollow.value=e.trailHeatFollow,n.uTailHeat.value=e.trailTailHeat,n.uPalette.value=e.trailPalette,n.uScatter.value=e.trailScatter,n.uScatterFalloff.value=e.trailScatterFalloff,n.uDensity.value=e.trailDensity,n.uSoot.value=e.trailSoot,n.uCoreClarity.value=e.trailCoreClarity,n.uEmission.value=e.trailGlow*2.4,n.uOpacity.value=e.trailOpacity*t.opacity,n.uSteps.value=e.trailSteps,n.uTailFade.value=e.trailTailFade,n.uColorCore.value.copy(E(e.colorHot)),n.uColorMid.value.copy(E(e.colorFlameMid)),n.uColorEdge.value.copy(E(e.colorFlameEdge)),n.uColorSmoke.value.copy(E(e.colorFlameSmoke))}},V=new s,bt=new s,xt=new s,St=new s(0,1,0),Ct=new s,wt=new s,Tt=Object.freeze({FLAT:`flat`,BILLBOARD:`billboard`,ORIENTED:`oriented`,UPRIGHT:`upright`}),Et=class{constructor(e=128,{frame:t=!1}={}){this.maxSegments=e,this.hasFrame=t;let n=(e+1)*2;this.geometry=new ee,this.positions=new Float32Array(n*3),this.normals=new Float32Array(n*3),this.uvs=new Float32Array(n*2),this.dists=new Float32Array(n),this.sides=new Float32Array(n),this.randoms=new Float32Array(n),this.centers=t?new Float32Array(n*3):null,this.tangents=t?new Float32Array(n*3):null;for(let e=0;e<n;e++)this.sides[e]=e%2==0?-1:1,this.randoms[e]=Math.random();let r=new Uint16Array(e*6);for(let t=0;t<e;t++){let e=t*2;r.set([e,e+1,e+2,e+2,e+1,e+3],t*6)}this.geometry.setAttribute(`position`,new f(this.positions,3).setUsage(re)),this.geometry.setAttribute(`aNormal`,new f(this.normals,3).setUsage(re)),this.geometry.setAttribute(`uv`,new f(this.uvs,2).setUsage(re)),this.geometry.setAttribute(`aDist`,new f(this.dists,1).setUsage(re)),this.geometry.setAttribute(`aSide`,new f(this.sides,1)),this.geometry.setAttribute(`aRandom`,new f(this.randoms,1)),t&&(this.geometry.setAttribute(`aCenter`,new f(this.centers,3).setUsage(re)),this.geometry.setAttribute(`aTangent`,new f(this.tangents,3).setUsage(re))),this.geometry.setIndex(new f(r,1)),this.geometry.setDrawRange(0,0),this.geometry.boundingSphere=new i(new s,1e3),this.segmentCount=0}build(e,t){let n=Math.min(t.count??e.length,this.maxSegments+1);if(n<2)return this.segmentCount=0,this.geometry.setDrawRange(0,0),this;let{width:r=.5,mode:i=Tt.BILLBOARD,cameraPosition:a=null,normal:o=null,widthProfile:s=null,twist:c=0,twistPhase:l=0}=t,u=0;for(let t=1;t<n;t++)u+=e[t].distanceTo(e[t-1]);let d=u>1e-5?1/u:0,f=0;for(let t=0;t<n;t++){let u=e[t];t>0&&(f+=u.distanceTo(e[t-1]));let p=f*d;t===0?V.copy(e[1]).sub(e[0]):t===n-1?V.copy(e[n-1]).sub(e[n-2]):V.copy(e[t+1]).sub(e[t-1]),V.lengthSq()<1e-10&&V.set(0,0,1),V.normalize();let m=i===Tt.UPRIGHT;m?bt.copy(St):i===Tt.FLAT?bt.crossVectors(V,St):i===Tt.ORIENTED&&o?bt.crossVectors(V,o):(xt.copy(a??St).sub(u),bt.crossVectors(V,xt)),bt.lengthSq()<1e-10&&bt.set(1,0,0),bt.normalize(),c!==0&&bt.applyAxisAngle(V,c*p+l),wt.crossVectors(V,bt).normalize();let h=r*(s?s(p,t):1),g=m?0:-h*.5,_=m?h:h*.5,v=t*2;Ct.copy(u).addScaledVector(bt,g),this.positions[v*3+0]=Ct.x,this.positions[v*3+1]=Ct.y,this.positions[v*3+2]=Ct.z,Ct.copy(u).addScaledVector(bt,_),this.positions[(v+1)*3+0]=Ct.x,this.positions[(v+1)*3+1]=Ct.y,this.positions[(v+1)*3+2]=Ct.z;for(let e=0;e<2;e++)this.normals[(v+e)*3+0]=wt.x,this.normals[(v+e)*3+1]=wt.y,this.normals[(v+e)*3+2]=wt.z;if(this.hasFrame)for(let e=0;e<2;e++){let t=(v+e)*3;this.centers[t+0]=u.x,this.centers[t+1]=u.y,this.centers[t+2]=u.z,this.tangents[t+0]=V.x,this.tangents[t+1]=V.y,this.tangents[t+2]=V.z}this.uvs[v*2+0]=p,this.uvs[v*2+1]=0,this.uvs[(v+1)*2+0]=p,this.uvs[(v+1)*2+1]=1,this.dists[v]=p,this.dists[v+1]=p}this.segmentCount=n-1;let p=n*2,{position:m,uv:h,aDist:g,aNormal:_,aCenter:v,aTangent:y}=this.geometry.attributes,ee=[[m,3],[_,3],[h,2],[g,1]];this.hasFrame&&ee.push([v,3],[y,3]);for(let[e,t]of ee)e.needsUpdate=!0,e.clearUpdateRanges?.(),e.addUpdateRange?.(0,p*t);return this.geometry.setDrawRange(0,this.segmentCount*6),this}clear(){this.segmentCount=0,this.geometry.setDrawRange(0,0)}dispose(){this.geometry.dispose()}},Dt=28,Ot=29,kt=3,At=48,jt=Math.PI*2;function Mt(e,t,n){return(.34+.66*e**.55)*(1+n*(1-e)**1.8)*(1+(t-1)*ve(.62,1,e))}var H={},U=new s,Nt=new s,Pt=new s,Ft=new s,W=new s,It=new s,Lt=new s,Rt=new s,G=new l,zt=new ne,Bt=class extends xe{constructor(e){super(`meteor`,e)}createShaders(){this.material=ht(this.ctx.environment),this._shapeKey=``,this.geometry=this._buildGeometry(),this.seeds=new m(new Float32Array(Ot),1),this.heats=new m(new Float32Array(Ot),1);for(let e=0;e<Ot;e++)this.seeds.array[e]=Math.random()*10;this.geometry.setAttribute(`aSeed`,this.seeds),this.geometry.setAttribute(`aHeat`,this.heats),this.rock=new u(this.geometry,this.material,Ot),this.rock.castShadow=!0,this.rock.receiveShadow=!0,this.rock.frustumCulled=!1,this.rock.count=0,this.rock.layers.set(D.WORLD),this.rock.renderOrder=2,this.group.add(this.rock),this.ribbon=new Et(50,{frame:!0}),this.trailPoints=[];for(let e=0;e<=At;e++)this.trailPoints.push(new s);this.hullPoints=[];for(let e=0;e<=50;e++)this.hullPoints.push(new s);this.trailCount=0,this.trailMaterial=new yt,this.trailMesh=new r(this.ribbon.geometry,this.trailMaterial),this.trailMesh.frustumCulled=!1,this.trailMesh.matrixAutoUpdate=!1,this.trailMesh.layers.set(D.VFX),this.trailMesh.renderOrder=11,this.group.add(this.trailMesh),this.chunks=[];for(let e=0;e<Dt;e++)this.chunks.push({angle:0,elevation:0,speed:0,size:0,spin:0,spinAxis:new s(0,1,0)});this._chunkCount=0,this._used=0,this._seed=0,this._tumbleAxis=new s(0,1,0),this._lastU=0}_buildGeometry(){let e=b.meteor;return Ae({seed:11.7,detail:e.facets,lumpiness:e.lumpiness,noiseScale:e.lumpScale,roughness:e.surfaceRoughness,cuts:e.cuts,cutDepth:e.cutDepth,craters:e.craters,craterDepth:e.craterDepth,craterSize:e.craterSize})}_syncGeometry(){let e=b.meteor,t=[Math.round(e.facets),e.lumpiness.toFixed(3),e.lumpScale.toFixed(3),e.surfaceRoughness.toFixed(3),Math.round(e.cuts),e.cutDepth.toFixed(3),Math.round(e.craters),e.craterDepth.toFixed(3),e.craterSize.toFixed(3)].join(`|`);if(t===this._shapeKey)return;this._shapeKey=t;let n=this.geometry;this.geometry=this._buildGeometry(),this.geometry.setAttribute(`aSeed`,this.seeds),this.geometry.setAttribute(`aHeat`,this.heats),this.rock.geometry=this.geometry,n.dispose()}createParticles(){let e=this.ctx.particles;this.embers=e.get(`meteor.embers`,{capacity:4e3,shape:M.SOFT,additive:!0,curl:!0,softFade:.4}),this.embers.uniforms.uDrag.value=1.2,this.embers.uniforms.uEndSize.value=.06,this.embers.uniforms.uSizeIn.value=.05,this.embers.uniforms.uFadeIn.value=.05,this.embers.uniforms.uFadeOut.value=.3,this.sparks=e.get(`meteor.sparks`,{capacity:3e3,shape:M.STREAK,additive:!0,stretch:!0,softFade:.25}),this.sparks.uniforms.uDrag.value=.7,this.sparks.uniforms.uEndSize.value=.25,this.sparks.uniforms.uSizeIn.value=.02,this.sparks.uniforms.uFadeOut.value=.5,this.smoke=e.get(`meteor.smoke`,{capacity:2600,shape:M.SMOKE,additive:!1,curl:!0,softFade:1.2}),this.smoke.uniforms.uDrag.value=1.7,this.smoke.uniforms.uEndSize.value=3.6,this.smoke.uniforms.uSizeIn.value=.12,this.smoke.uniforms.uFadeIn.value=.18,this.smoke.uniforms.uFadeOut.value=.32,this.debris=e.get(`meteor.debris`,{capacity:1800,shape:M.CHIP,additive:!1,lit:!0,softFade:.25}),this.debris.uniforms.uDrag.value=.25,this.debris.uniforms.uEndSize.value=.85,this.debris.uniforms.uFadeOut.value=.72,this.emberEmitter=new N,this.sparkEmitter=new N,this.smokeEmitter=new N}get instanceCount(){return this._used}get impactDuration(){return Math.max(.2,b.meteor.lifetime*b.global.lifetime)}get fadeDuration(){return Math.max(.2,b.meteor.fadeTime)}lightShimmer(){let e=b.meteor,t=Math.max(.1,e.lightFlickerSpeed),n=Math.sin(this.age*t)*Math.sin(this.age*t*.37+1.7);return 1-x(e.lightFlicker)*(.5+.5*n)}_launchPoint(e){let t=b.meteor;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_arcPoint(e,t){let n=b.meteor,r=x(e);return t.copy(this.origin).addScaledVector(this.direction,S(n.handForward,this.length,r)).addScaledVector(this.side,n.handSide*(1-r)),t.y=S(n.handHeight,n.endHeight,r)+n.arc*Math.sin(r*Math.PI)**+Math.max(.05,n.arcCurve),t}_headingAt(e,t){let n=.01;return this._arcPoint(e+n,It),this._arcPoint(e-n,Lt),t.subVectors(It,Lt),t.lengthSq()<1e-8?t.copy(this.direction):t.normalize()}_radius(){return Math.max(.02,b.meteor.radius)}_charge(){let e=b.meteor;return this.phase===O.TRAVEL?x(this.u)**+Math.max(.05,e.chargeCurve):1}_chunkRadius(e,t){return Math.max(.01,this._radius()*t.chunkScale*S(.45,1.15,e.size))}_chunkDirection(e,t,n){let r=S(.12,1.4,e.elevation)*Math.max(0,t.chunkLoft),i=Math.cos(r);return n.set(0,Math.sin(r),0),n.addScaledVector(this.side,Math.cos(e.angle)*i),n.addScaledVector(this.direction,Math.sin(e.angle)*i+t.chunkForward),n.lengthSq()<1e-8&&n.set(0,1,0),n.normalize()}_chunkFlight(e,t,n,r){let i=t.chunkSpeed*S(.45,1.35,e.speed)*b.global.particleSpeed,a=Math.min(-.01,t.chunkGravity),o=this._chunkRadius(e,t)*.8;this._chunkDirection(e,t,Nt),this._arcPoint(1,W);let s=Nt.y*i,c=W.y,l=Math.max(0,s*s-2*a*(c-o)),u=(s+Math.sqrt(l))/-a,d=Math.min(n,u);return r.copy(W).addScaledVector(Nt,i*d),r.y=Math.max(o,c+s*d+.5*a*d*d),d}get _sinceImpact(){return this.phase===O.FADE?this.impactDuration+this.fadeTime:this.phase===O.IMPACT?this.impactTime:0}onSpawn(){this.emberEmitter.reset(),this.sparkEmitter.reset(),this.smokeEmitter.reset(),this._lastU=0,this._chunkCount=0,this._used=1,this._seed=Math.random()*100,this.trailMaterial.uniforms.uSeed.value=this._seed*.2,this.trailMaterial.uniforms.uHeadFade.value=0;let e=Math.acos(C(-1,1)),t=Math.random()*jt,n=Math.sin(e);this._tumbleAxis.set(n*Math.cos(t),Math.cos(e),n*Math.sin(t));for(let e of this.chunks){e.angle=Math.random()*jt,e.elevation=Math.random(),e.speed=Math.random(),e.size=Math.random(),e.spin=C(-1,1);let t=Math.acos(C(-1,1)),n=Math.random()*jt,r=Math.sin(t);e.spinAxis.set(r*Math.cos(n),Math.cos(t),r*Math.sin(n))}this.rock.count=1,this._syncUniforms(0),this._updateRock(0),this._updateTrail(0),this._launchFx()}_syncUniforms(e){let t=b.meteor,n=b.global;this._syncGeometry();let r=this.phase===O.TRAVEL?this.u:1;this._headingAt(r,Ft),this.material.userData.sync(this._charge(),Ft),this.trailMaterial.sync();let i=this.trailMaterial.uniforms;i.uOpacity.value=S(t.trailOpacity*n.opacity,0,e),i.uHeadFade.value=e*.35,i.uDetachment.value=S(t.trailDetachment,1.1,e),this.embers.setGradient(E(t.colorEmberA),E(t.colorEmberB),E(t.colorEmberC),E(t.colorEmberD)),this.embers.uniforms.uGravity.value.set(0,t.emberRise,0),this.embers.uniforms.uSizeScale.value=t.emberSize*n.particleSize*7,this.embers.uniforms.uLifeScale.value=t.emberLifetime*.5*n.particleLifetime,this.embers.uniforms.uSpeedScale.value=n.particleSpeed,this.embers.uniforms.uOpacity.value=n.opacity,this.embers.uniforms.uGlow.value=t.emberGlow*n.glow,this.embers.uniforms.uTurbulence.value=t.emberTurbulence*n.turbulence,this.sparks.setGradient(E(t.colorSparkA),E(t.colorSparkB),E(t.colorSparkC),E(t.colorSparkD)),this.sparks.uniforms.uGravity.value.set(0,t.sparkGravity,0),this.sparks.uniforms.uSizeScale.value=t.sparkSize*n.particleSize*7,this.sparks.uniforms.uLifeScale.value=t.sparkLifetime*.5*n.particleLifetime,this.sparks.uniforms.uSpeedScale.value=n.particleSpeed,this.sparks.uniforms.uOpacity.value=n.opacity,this.sparks.uniforms.uGlow.value=t.emberGlow*.8*n.glow,this.sparks.uniforms.uStretch.value=t.sparkStretch,this.smoke.setGradient(E(t.colorSmokeA),E(t.colorSmokeB),E(t.colorSmokeC),E(t.colorSmokeD)),this.smoke.uniforms.uGravity.value.set(0,t.smokeRise,0),this.smoke.uniforms.uSizeScale.value=t.smokeSize*n.particleSize,this.smoke.uniforms.uLifeScale.value=t.smokeLifetime*.5*n.particleLifetime,this.smoke.uniforms.uSpeedScale.value=t.smokeSpeed*n.particleSpeed,this.smoke.uniforms.uOpacity.value=t.smokeOpacity*n.opacity,this.smoke.uniforms.uTurbulence.value=.45*n.turbulence,this.debris.setGradient(E(t.colorDebrisA),E(t.colorDebrisB),E(t.colorDebrisC),E(t.colorDebrisD)),this.debris.uniforms.uGravity.value.set(0,t.debrisGravity,0),this.debris.uniforms.uSizeScale.value=t.debrisSize*n.particleSize*7,this.debris.uniforms.uLifeScale.value=n.particleLifetime,this.debris.uniforms.uSpeedScale.value=n.particleSpeed,this.debris.uniforms.uOpacity.value=n.opacity}_updateRock(e){let t=b.meteor,n=this.phase===O.TRAVEL;n?(this._arcPoint(this.u,G.position),Rt.copy(this._tumbleAxis),zt.setFromAxisAngle(Rt,this.age*t.spin),G.quaternion.copy(zt),G.scale.setScalar(this._radius()),this.heats.array[0]=1):(G.position.set(0,-999,0),G.quaternion.identity(),G.scale.setScalar(1e-4),this.heats.array[0]=0),G.updateMatrix(),this.rock.setMatrixAt(0,G.matrix);let r=this._sinceImpact,i=Math.max(.05,t.chunkCool);for(let n=0;n<this._chunkCount;n++){let a=this.chunks[n],o=this._chunkRadius(a,t),s=this._chunkFlight(a,t,r,U);e>0&&(U.y-=T.inCubic(e)*(o*2+.5)),G.position.copy(U),Rt.copy(a.spinAxis),zt.setFromAxisAngle(Rt,a.spin*t.chunkSpin*s),G.quaternion.copy(zt),G.scale.setScalar(o),G.updateMatrix(),this.rock.setMatrixAt(1+n,G.matrix),this.heats.array[1+n]=x(1-r/i)}this._used=n?1:1+this._chunkCount,this.rock.count=this._used,this.rock.instanceMatrix.needsUpdate=!0,this.heats.needsUpdate=!0}_updateTrail(e){let t=b.meteor,n=this.phase===O.TRAVEL?this.u:1,r=x(n-Math.max(.05,t.trailSpan)/Math.max(.1,this.length)*(1-e)),i=(n-r)*this.length>.06;if(this.trailMesh.visible=i,!i){this.ribbon.clear(),this.trailCount=0;return}for(let e=0;e<49;e++)this._arcPoint(S(r,n,e/48),this.trailPoints[e]);this.trailCount=49;let a=0;for(let e=1;e<49;e++)a+=this.trailPoints[e].distanceTo(this.trailPoints[e-1]);if(a<.001){this.trailMesh.visible=!1,this.ribbon.clear(),this.trailCount=0;return}let o=Math.max(.01,t.trailWidth)*(1-e*.65),s=t.trailHeadSize,c=t.trailWakeSpread,l=o*s,u=_t(),d=o*Mt(0,1,c)*u,f=l*u,p=this.hullPoints;this._headingAt(r,Ft),p[0].copy(this.trailPoints[0]).addScaledVector(Ft,-d);for(let e=0;e<49;e++){let n=1-e/48;p[e+1].copy(this.trailPoints[e]),p[e+1].y+=t.trailRise*n**1.5}p[0].y+=t.trailRise,this._headingAt(n,Ft),p[50].copy(this.trailPoints[48]).addScaledVector(Ft,f);let m=d+a+f,h=this.trailMaterial.uniforms;h.uRadius.value=o,h.uStreamLength.value=a,h.uArcLength.value=m,h.uTailPad.value=d;let g=1.08*u*Math.max(1,t.trailPlume);this.ribbon.build(p,{count:51,width:2*l*g,mode:Tt.BILLBOARD,cameraPosition:this.ctx.camera.position,widthProfile:e=>Mt(x((e*m-d)/a),s,c)/s})}_launchFx(){let e=b.meteor,t=b.global;this._launchPoint(U),e.muzzleSize>0&&this.ctx.bursts.spawn(F.FIRE,U,{radius:e.muzzleSize*.25,endRadius:e.muzzleSize*t.explosionIntensity,life:.4,intensity:e.muzzleIntensity,opacity:.85,fresnel:1.2,displace:.45,colorA:E(e.colorHot),colorB:E(e.colorFlameMid),colorC:E(e.colorFlameEdge)}),H.position=U,H.radius=.22,H.direction=Nt.copy(this.direction).multiplyScalar(.5).setY(.7).normalize(),H.speed=e.sparkSpeed*.9,H.speedVariance=.8,H.spread=.9,H.inherit=null,H.anchor=null,H.size=.16,H.sizeVariance=.7,H.life=e.sparkLifetime*.8,H.lifeVariance=.5,H.spin=0,H.tint=null,H.time=A.uTime.value,this.sparks.emit(Math.round(30*t.particleCount),H),this.ctx.flash.trigger(E(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.6*t.explosionIntensity}_trailFx(e){let t=b.meteor,n=b.global,r=A.uTime.value,i=this._radius();this._headingAt(this.u,Ft),Pt.copy(Ft).multiplyScalar(-1);let a=Math.round(this.emberEmitter.tick(e,t.emberRate)*n.particleCount);if(a>0){H.direction=Nt.copy(Pt).setY(Pt.y+.35).normalize(),H.speed=t.emberSpeed,H.speedVariance=.7,H.spread=.85,H.inherit=null,H.anchor=null,H.size=.13,H.sizeVariance=.6,H.life=t.emberLifetime,H.lifeVariance=.45,H.spin=0,H.tint=null,H.time=r;let e=Math.ceil(a/Math.min(a,kt));for(;a>0;)this._arcPoint(S(this._lastU,this.u,Math.random()),U),H.position=U,H.radius=i*.9,this.embers.emit(Math.min(e,a),H),a-=e}let o=Math.round(this.sparkEmitter.tick(e,t.sparkRate)*n.particleCount);o>0&&(this._arcPoint(S(this._lastU,this.u,Math.random()),U),H.position=U,H.radius=i*.7,H.direction=Nt.copy(Pt).setY(Pt.y+.2).normalize(),H.speed=t.sparkSpeed,H.speedVariance=.85,H.spread=.95,H.size=.15,H.sizeVariance=.7,H.life=t.sparkLifetime,H.lifeVariance=.55,H.spin=0,H.time=r,this.sparks.emit(o,H));let s=Math.round(this.smokeEmitter.tick(e,t.smokeRate)*n.particleCount);s>0&&(this._arcPoint(S(this._lastU,this.u,Math.random()),U),H.position=U,H.radius=i*1.1,H.direction=Nt.copy(Pt),H.speed=t.smokeSpeed,H.speedVariance=.6,H.spread=.75,H.size=.85,H.sizeVariance=.5,H.life=t.smokeLifetime,H.lifeVariance=.4,H.spin=.5,H.time=r,this.smoke.emit(s,H))}_craterFx(e,t){let n=b.meteor,r=b.global,i=A.uTime.value;this._arcPoint(1,W);let a=Math.round(this.emberEmitter.tick(e,n.emberRate*.5*t)*r.particleCount);a>0&&(H.position=U.copy(W).setY(.25),H.radius=n.scorchRadius*.9,H.direction=Nt.set(0,1,0),H.speed=n.emberSpeed*.8,H.speedVariance=.75,H.spread=.9,H.inherit=null,H.anchor=null,H.size=.14,H.sizeVariance=.6,H.life=n.emberLifetime*1.2,H.lifeVariance=.5,H.spin=0,H.tint=null,H.time=i,this.embers.emit(a,H));let o=Math.round(this.smokeEmitter.tick(e,n.smokeRate*.8*t)*r.particleCount);o>0&&(H.position=U.copy(W).setY(.2),H.radius=n.scorchRadius*1.1,H.direction=Nt.set(0,1,0),H.speed=n.smokeSpeed*1.2,H.speedVariance=.6,H.spread=.85,H.size=1.3,H.sizeVariance=.5,H.life=n.smokeLifetime*1.4,H.lifeVariance=.4,H.spin=.6,H.time=i,this.smoke.emit(o,H))}onTravel(e){this._syncUniforms(0),this._arcPoint(this.u,this.position),this._updateRock(0),this._updateTrail(0),this._trailFx(e),this._lastU=this.u,this.ctx.shake.rumble(b.meteor.rumble*b.global.cameraShake,e)}onImpact(){let e=b.meteor,t=b.global,n=A.uTime.value,r=e.burstSize*t.explosionIntensity;this._chunkCount=Math.min(Dt,Math.max(0,Math.round(e.chunkCount)));let i=E(e.colorHot),a=E(e.colorFlameMid),o=E(e.colorFlameEdge);this._arcPoint(1,W),U.copy(W).setY(W.y+r*.28),this.ctx.bursts.spawn(F.FIRE,U,{radius:r*.22,endRadius:r,life:.9,intensity:e.burstIntensity,opacity:.95,fresnel:1.1,displace:.55,turbulence:e.burstTurbulence*.6,colorA:i,colorB:a,colorC:o}),this.ctx.bursts.spawn(F.FIRE,U,{radius:r*.1,endRadius:r*.55,life:.35,intensity:e.burstIntensity*2.2,opacity:1,displace:.2,colorA:i,colorB:i,colorC:a}),this.ctx.decals.spawn(P.SHOCKWAVE,W,{radius:e.shockRadius*t.explosionIntensity,life:.65,width:.07,intensity:1.2,colorA:E(e.colorShockA),colorB:E(e.colorShockB)}),this.ctx.fissures.spawn(W,{radius:e.fissureRadius*t.explosionIntensity,life:e.fissureLife}),this.ctx.decals.spawn(P.SCORCH,W,{radius:e.scorchRadius*t.explosionIntensity,life:e.scorchLife,intensity:e.scorchIntensity,colorA:E(e.colorScorch),colorB:E(e.colorCrack),height:.015}),H.position=U,H.radius=r*.22,H.direction=Nt.set(0,.6,0),H.speed=e.emberSpeed*2.6,H.speedVariance=.8,H.spread=1,H.inherit=null,H.anchor=null,H.size=.2,H.sizeVariance=.7,H.life=e.emberLifetime*1.5,H.lifeVariance=.55,H.spin=0,H.tint=null,H.time=n,this.embers.emit(Math.round(e.burstEmbers*t.particleCount),H),H.speed=e.sparkSpeed*2.4,H.size=.22,H.life=e.sparkLifetime*1.6,this.sparks.emit(Math.round(e.burstSparks*t.particleCount),H),H.position=U.copy(W).setY(.25),H.radius=e.scorchRadius*.7,H.direction=Nt.set(0,1,0),H.speed=e.debrisSpeed,H.speedVariance=.75,H.spread=.85,H.size=.15,H.life=e.debrisLifetime,H.spin=9,this.debris.emit(Math.round(e.burstDebris*t.particleCount),H),H.speed=e.smokeSpeed*2.6,H.spread=1,H.size=1.7,H.sizeVariance=.5,H.life=e.smokeLifetime*1.6,H.spin=.6,this.smoke.emit(Math.round(e.burstSmoke*t.particleCount),H),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),22),this.ctx.flash.trigger(E(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*2.4*t.explosionIntensity,this._updateRock(0),this._updateTrail(0)}onFade(e,t){let n=b.meteor,r=x(this._sinceImpact/Math.max(.05,n.trailBurnout));this._syncUniforms(r),this._arcPoint(1,this.position);let i=0;this.phase===O.FADE&&(i=x((this.fadeTime-n.chunkLinger)/Math.max(.05,n.chunkSink))),this._updateRock(i),this._updateTrail(r),i<.6&&this._craterFx(e,t<=1?1-t*.5:.25)}onDestroy(){this._chunkCount=0,this._used=0,this.trailCount=0,this.rock.count=0,this.ribbon.clear(),this.trailMesh.visible=!1}dispose(){this.geometry.dispose(),this.ribbon.dispose(),this.rock.dispose(),this.material.dispose(),this.trailMaterial.dispose(),super.dispose()}},K=Object.freeze({CORE:0,SHELL:1,HALO:2,COIL:3,RING:4,ORB:5}),Vt=`
  #define PI  3.141592653589793
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform vec3  uOrigin;
  uniform vec3  uTarget;
  uniform vec3  uSide;
  uniform float uSeed;
  uniform float uProgress;
  uniform float uFade;
  uniform float uWidthFade;
  uniform float uCharge;

  uniform float uRadius;
  uniform float uRadiusNear;
  uniform float uRadiusCurve;
  uniform float uRadiusScale;
  uniform float uFlare;
  uniform float uFlareWidth;
  uniform float uThrob;
  uniform float uThrobScale;
  uniform float uThrobSpeed;
  uniform float uWander;
  uniform float uWanderScale;
  uniform float uWanderSpeed;

  uniform float uRipple;
  uniform float uRippleBands;
  uniform float uRippleScale;
  uniform float uRippleSpeed;

  uniform float uStreak;
  uniform float uStreakSharp;
  uniform float uStreakScale;
  uniform float uStreakBands;
  uniform float uStreakGlow;
  uniform float uFlowSpeed;

  uniform float uCoreSharp;
  uniform float uCoreFill;
  uniform float uEdgePower;
  uniform float uShellRim;
  uniform float uShellFill;
  uniform float uHaloRim;
  uniform float uPassOpacity;

  uniform float uMouthGlow;
  uniform float uMouthLength;
  uniform float uTipGlow;
  uniform float uTipLength;

  uniform float uCoils;
  uniform float uCoilTurns;
  uniform float uCoilSpeed;
  uniform float uCoilRadius;
  uniform float uCoilFlare;
  uniform float uCoilWidth;
  uniform float uCoilWidthTip;
  uniform float uCoilSharp;
  uniform float uCoilPulse;
  uniform float uCoilPulseFreq;
  uniform float uCoilPulseSpeed;

  uniform float uRingCount;
  uniform float uRingSpeed;
  uniform float uRingInner;
  uniform float uRingOuter;
  uniform float uRingSwell;
  uniform float uRingFade;
  uniform float uRingSharp;

  uniform float uOrbTurbulence;
  uniform float uOrbScale;
  uniform float uOrbFlow;
  uniform float uOrbBands;
  uniform float uOrbRim;

  uniform float uOpacity;
  uniform float uGlow;
  uniform float uSoftFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorInner;
  uniform vec3  uColorOuter;
  uniform vec3  uColorHalo;
  uniform vec3  uColorCoil;
  uniform vec3  uColorCoilEdge;
  uniform vec3  uColorRing;
`,Ht=`
  varying float vT;
  varying float vViewZ;

  #if BEAM_PASS <= 2
    varying float vA;
    varying float vFacing;
  #elif BEAM_PASS == 3
    varying float vSide;
  #elif BEAM_PASS == 4
    varying float vBand;
    varying float vPhase;
  #else
    varying vec3  vNormalW;
    varying vec3  vViewDir;
    varying float vDisp;
  #endif
`,Ut=`
  ${Vt}
  ${Ht}

  #if BEAM_PASS == 3
    attribute float aStrand;
  #endif
  #if BEAM_PASS == 4
    attribute float aRing;
  #endif

  ${k}
  
  /** Half-width of the column at t, metres. */
  float beamRadius(float t) {
    float u = clamp(t, 0.0, 1.0);
    float r = mix(uRadiusNear, uRadius, pow(u, max(uRadiusCurve, 0.01)));
    // Pressure waves travelling out along it. Small — this is the beam
    // breathing, not a sausage.
    r *= 1.0 + uThrob * sin((u * uThrobScale - uTime * uThrobSpeed) * TAU);
    // ... and the cone opening out where it lands.
    r *= 1.0 + uFlare * smoothstep(1.0 - max(uFlareWidth, 1e-3), 1.0, u);
    return max(r * uRadiusScale * uWidthFade, 1e-4);
  }

  /** The column's local frame. n1/n2 span the plane across it. */
  void beamFrame(out vec3 dir, out vec3 n1, out vec3 n2) {
    vec3 delta = uTarget - uOrigin;
    float span = max(length(delta), 0.01);
    dir = delta / span;
    // Gram-Schmidt: the axis tilts down from the hands, so uSide is only
    // approximately perpendicular to it.
    vec3 lateral = uSide - dir * dot(uSide, dir);
    n1 = length(lateral) > 1e-4 ? normalize(lateral) : normalize(cross(dir, vec3(0.0, 1.0, 0.0)));
    n2 = normalize(cross(dir, n1));
  }

  /**
   * A point on the column's axis at t.
   *
   * Smooth low-frequency drift, pinned at both ends. Deliberately *smooth*: the
   * bolt's charm is that its noise is piecewise-linear and keeps its corners,
   * and this is the opposite effect — a beam that kinks is a bolt.
   */
  vec3 beamAxis(float t, vec3 n1, vec3 n2) {
    vec3 p = mix(uOrigin, uTarget, t);
    float ends = sin(clamp(t, 0.0, 1.0) * PI);
    float dx = snoise(vec3(t * uWanderScale, uTime * uWanderSpeed, uSeed));
    float dy = snoise(vec3(t * uWanderScale + 31.7, uTime * uWanderSpeed, uSeed + 7.3));
    return p + (n1 * dx + n2 * dy) * uWander * ends;
  }


  #if BEAM_PASS == 3
    /** A point on one spiralling ribbon. */
    vec3 coilPoint(float t, float phase, vec3 n1, vec3 n2) {
      float angle = (t * uCoilTurns + uTime * uCoilSpeed + phase) * TAU;
      float r = beamRadius(t) * uCoilRadius * (1.0 + uCoilFlare * pow(clamp(t, 0.0, 1.0), 3.0));
      return beamAxis(t, n1, n2) + (n1 * cos(angle) + n2 * sin(angle)) * r;
    }
  #endif

  void main() {
    vec3 dir, n1, n2;

    #if BEAM_PASS != 5
      beamFrame(dir, n1, n2);
    #endif

    #if BEAM_PASS <= 2                                    /* the column */
      float t = position.x;
      float a = position.y;
      float angle = a * TAU;
      vec3 nrm = n1 * cos(angle) + n2 * sin(angle);

      // Break the barrel up so it is a gas column and not a machined pipe. The
      // noise crawls downrange with the flow rather than sitting still on it.
      float rip = snoise(vec3(
        cos(angle) * uRippleBands,
        sin(angle) * uRippleBands,
        t * uRippleScale - uTime * uRippleSpeed + uSeed
      ));
      float r = beamRadius(t) * (1.0 + uRipple * rip);

      vec3 here = beamAxis(t, n1, n2) + nrm * r;
      vT = t;
      vA = a;
      // 1 looking down the barrel, 0 at the silhouette. Both tube weightings
      // are built out of this one number.
      vFacing = abs(dot(normalize(cameraPosition - here), nrm));

    #elif BEAM_PASS == 3                                  /* the coils */
      float t = position.x;
      vSide = position.y;
      vT = t;

      float phase = uCoils <= 1.0 ? 0.0 : aStrand / uCoils;
      phase += hash11(aStrand * 5.31 + uSeed) * 0.12;

      vec3 here = coilPoint(t, phase, n1, n2);

      // Tangent by finite difference, mirrored at the far end so the last node
      // still has a neighbour to look at.
      float step_ = 0.015;
      float ahead = t + step_;
      float flip = 1.0;
      if (ahead > 1.0) { ahead = t - step_; flip = -1.0; }
      vec3 tangent = (coilPoint(ahead, phase, n1, n2) - here) * flip;
      tangent = length(tangent) > 1e-5 ? normalize(tangent) : dir;

      vec3 binormal = cross(tangent, normalize(cameraPosition - here));
      float bl = length(binormal);
      binormal = bl > 1e-4 ? binormal / bl : n1;

      float halfWidth = uCoilWidth * mix(1.0, uCoilWidthTip, clamp(t, 0.0, 1.0));
      // Drawn to a point at the muzzle so the ribbons grow out of the orb.
      halfWidth *= smoothstep(0.0, 0.05, t) * uWidthFade * uFade;
      here += binormal * position.y * halfWidth;

    #elif BEAM_PASS == 4                                  /* the shock discs */
      // Evenly spaced along the column and slid downrange by the clock, so the
      // train is a pure function of time — there is no queue on the CPU.
      float phase = fract(aRing / max(uRingCount, 1.0) + uTime * uRingSpeed + uSeed * 0.37);
      float t = phase;
      float angle = position.y * TAU;
      float r = beamRadius(t) * mix(uRingInner, uRingOuter, position.x) * (1.0 + uRingSwell * phase);

      vec3 here = beamAxis(t, n1, n2) + (n1 * cos(angle) + n2 * sin(angle)) * r;
      vT = t;
      vBand = position.x;
      vPhase = phase;

    #else                                                 /* the charge orb */
      // The one pass that goes through the model matrix: the ability places and
      // scales the orb, so it needs no world-space plumbing of its own.
      vec3 np = normal * uOrbScale + vec3(uSeed * 3.1) - vec3(0.0, uTime * uOrbFlow, 0.0);
      float n = fbm4(np) * 0.6 + ridged(np * 1.4, 4) * 0.4;
      vDisp = n;

      vec4 world = modelMatrix * vec4(position + normal * n * uOrbTurbulence, 1.0);
      vec3 here = world.xyz;
      vNormalW = normalize(mat3(modelMatrix) * normal);
      vViewDir = cameraPosition - here;
      vT = 0.0;
    #endif

    vec4 mv = viewMatrix * vec4(here, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Wt=`
  ${Vt}
  ${Ht}

  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  ${k}
  ${Pe}

  void main() {
    vec3 color = vec3(0.0);
    float alpha = 0.0;

    #if BEAM_PASS == 5                                    /* the charge orb */
      float facing = abs(dot(normalize(vViewDir), normalize(vNormalW)));
      float rim = pow(1.0 - facing, max(uOrbRim, 0.05));
      float heat = clamp(vDisp * 0.5 + 0.5, 0.0, 1.0);
      // Filaments crawling over the surface, thresholded hard: a wide band here
      // fills the orb in and it stops reading as contained energy.
      float fil = smoothstep(0.74, 0.98,
        ridged(vNormalW * uOrbBands + vec3(0.0, uTime * uOrbFlow * 2.0, 0.0) + uSeed, 4));

      color = mix(uColorOuter, uColorInner, heat);
      color = mix(color, uColorCore, clamp(fil + rim * 0.35, 0.0, 1.0));
      color += uColorCore * fil * 1.6;
      alpha = (0.2 + rim * 0.9 + fil * 0.75) * uCharge;

    #else
      // Ahead of the leading edge there is no beam yet. The column is built
      // whole and clipped here rather than scaled, so its *shape* never changes
      // as the front travels — only how much of it exists.
      float tip = max(uTipLength, 1e-3);
      float drawn = smoothstep(uProgress, uProgress - tip, vT);
      if (drawn <= 0.002) discard;

      #if BEAM_PASS <= 2                                  /* the column */
        float angle = vA * TAU;
        // Filaments streaming downrange, stretched hard along the axis: this is
        // gas being pushed through a barrel, not a bolt looking for ground.
        float flow = ridged(vec3(
          vT * uStreakScale - uTime * uFlowSpeed,
          cos(angle) * uStreakBands,
          sin(angle) * uStreakBands + uSeed
        ), 4);
        float streak = smoothstep(mix(0.42, 0.86, clamp(uStreakSharp, 0.0, 1.0)), 0.99, flow) * uStreak;

        float facing = clamp(vFacing, 0.0, 1.0);
        float axisward = pow(facing, max(uCoreSharp, 0.05));
        float rim = pow(1.0 - facing, max(uEdgePower, 0.05));

        #if BEAM_PASS == 0                                /* CORE */
          color = mix(uColorInner, uColorCore, clamp(0.35 + streak, 0.0, 1.0));
          alpha = uCoreFill * mix(0.28, 1.0, axisward) + streak * 0.35;

        #elif BEAM_PASS == 1                              /* SHELL */
          color = mix(uColorOuter, uColorInner, clamp(rim * 0.55 + streak, 0.0, 1.0));
          color += uColorCore * streak * uStreakGlow;
          alpha = rim * uShellRim + uShellFill * mix(0.12, 1.0, axisward) + streak * 0.4;

        #else                                             /* HALO */
          float wide = pow(1.0 - facing, max(uHaloRim, 0.05));
          color = mix(uColorHalo, uColorOuter, wide);
          alpha = wide;
        #endif

        // The mouth, where the column is still being fed out of the orb.
        float mouth = smoothstep(uMouthLength, 0.0, vT);
        color += uColorCore * mouth * uMouthGlow;
        alpha += mouth * uMouthGlow * 0.2;

        // The leading edge while it travels — and, once it has landed, the
        // white-hot end where it is still burning into the floor.
        float lead = smoothstep(uProgress - tip * 2.0, uProgress, vT);
        color += uColorCore * lead * uTipGlow;
        alpha += lead * uTipGlow * 0.18;

      #elif BEAM_PASS == 3                                /* the coils */
        float v = clamp(abs(vSide), 0.0, 1.0);
        float profile = pow(1.0 - v, max(uCoilSharp, 0.05));
        // A charge running out along the ribbon, which is what stops the coils
        // reading as static piping wrapped around the beam.
        float pulse = 0.5 + 0.5 * sin((vT * uCoilPulseFreq - uTime * uCoilPulseSpeed) * TAU);
        color = mix(uColorCoilEdge, uColorCoil, profile);
        color += uColorCore * pulse * profile * uCoilPulse;
        alpha = profile * (.42 + .58 * smoothstep(.02, .5, vT)) * mix(1.0 - clamp(uCoilPulse, 0.0, 0.9) * 0.5, 1.0, pulse);

      #else                                               /* the shock discs */
        float band = 1.0 - abs(vBand * 2.0 - 1.0);
        float profile = pow(clamp(band, 0.0, 1.0), max(uRingSharp, 0.05));
        // Discs thin out as they run downrange and the pressure behind them
        // drops off.
        color = mix(uColorRing, uColorCore, profile);
        alpha = profile * mix(1.0, uRingFade, vPhase);
      #endif

      alpha *= drawn;
    #endif

    alpha *= uFade * uOpacity * uPassOpacity;
    if (alpha < 0.003) discard;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function Gt(e=K.CORE){let t=new a({defines:{BEAM_PASS:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uOrigin:{value:new s},uTarget:{value:new s(0,0,1)},uSide:{value:new s(1,0,0)},uSeed:{value:0},uProgress:{value:0},uFade:{value:1},uWidthFade:{value:1},uCharge:{value:0},uRadius:{value:.62},uRadiusNear:{value:.22},uRadiusCurve:{value:.7},uRadiusScale:{value:1},uFlare:{value:.9},uFlareWidth:{value:.22},uThrob:{value:.06},uThrobScale:{value:2.4},uThrobSpeed:{value:1.6},uWander:{value:.06},uWanderScale:{value:.9},uWanderSpeed:{value:.7},uRipple:{value:.12},uRippleBands:{value:1.6},uRippleScale:{value:3.2},uRippleSpeed:{value:2.4},uStreak:{value:.9},uStreakSharp:{value:.45},uStreakScale:{value:5.5},uStreakBands:{value:2.6},uStreakGlow:{value:1.1},uFlowSpeed:{value:7},uCoreSharp:{value:1.4},uCoreFill:{value:.85},uEdgePower:{value:2.2},uShellRim:{value:.9},uShellFill:{value:.18},uHaloRim:{value:3.4},uPassOpacity:{value:1},uMouthGlow:{value:1.5},uMouthLength:{value:.1},uTipGlow:{value:1.6},uTipLength:{value:.06},uCoils:{value:4},uCoilTurns:{value:2.2},uCoilSpeed:{value:.9},uCoilRadius:{value:1.35},uCoilFlare:{value:.8},uCoilWidth:{value:.1},uCoilWidthTip:{value:1.8},uCoilSharp:{value:2.2},uCoilPulse:{value:.6},uCoilPulseFreq:{value:3},uCoilPulseSpeed:{value:1.6},uRingCount:{value:6},uRingSpeed:{value:1.3},uRingInner:{value:1.15},uRingOuter:{value:2.1},uRingSwell:{value:.5},uRingFade:{value:.15},uRingSharp:{value:1.6},uOrbTurbulence:{value:.22},uOrbScale:{value:2.2},uOrbFlow:{value:.8},uOrbBands:{value:5},uOrbRim:{value:1.8},uOpacity:{value:1},uGlow:{value:2.2},uSoftFade:{value:.6},uColorCore:{value:new o(1,1,1)},uColorInner:{value:new o(.82,.96,1)},uColorOuter:{value:new o(.29,.78,1)},uColorHalo:{value:new o(.05,.2,.85)},uColorCoil:{value:new o(1,.86,.5)},uColorCoilEdge:{value:new o(1,.45,.12)},uColorRing:{value:new o(.6,.94,1)}}),vertexShader:Ut,fragmentShader:Wt});return t.userData.sync=n=>{let r=b.beam,i=b.global,a=t.uniforms;switch(a.uOrigin.value.copy(n.origin),a.uTarget.value.copy(n.target),a.uSide.value.copy(n.side),a.uSeed.value=n.seed,a.uProgress.value=n.progress,a.uFade.value=n.fade,a.uWidthFade.value=n.widthFade,a.uCharge.value=n.charge,a.uRadius.value=r.radius,a.uRadiusNear.value=r.radiusNear,a.uRadiusCurve.value=r.radiusCurve,a.uFlare.value=r.flare,a.uFlareWidth.value=r.flareWidth,a.uThrob.value=r.throb,a.uThrobScale.value=r.throbScale,a.uThrobSpeed.value=r.throbSpeed*i.animationSpeed,a.uWander.value=r.wander*i.randomness*i.noiseStrength,a.uWanderScale.value=r.wanderScale*i.noiseFrequency,a.uWanderSpeed.value=r.wanderSpeed*i.noiseSpeed,a.uRipple.value=r.ripple*i.noiseStrength,a.uRippleBands.value=r.rippleBands,a.uRippleScale.value=r.rippleScale*i.noiseFrequency,a.uRippleSpeed.value=r.rippleSpeed*i.noiseSpeed,a.uStreak.value=r.streak,a.uStreakSharp.value=r.streakSharp,a.uStreakScale.value=r.streakScale*i.noiseFrequency,a.uStreakBands.value=r.streakBands,a.uStreakGlow.value=r.streakGlow,a.uFlowSpeed.value=r.flowSpeed*i.noiseSpeed,a.uCoreSharp.value=r.coreSharp,a.uCoreFill.value=r.coreFill,a.uEdgePower.value=r.edgePower,a.uShellRim.value=r.shellRim,a.uShellFill.value=r.shellFill,a.uHaloRim.value=r.haloRim,a.uMouthGlow.value=r.mouthGlow*.65,a.uMouthLength.value=r.mouthLength,a.uTipGlow.value=r.tipGlow,a.uTipLength.value=r.tipLength,a.uCoils.value=n.coils,a.uCoilTurns.value=r.coilTurns,a.uCoilSpeed.value=r.coilSpeed,a.uCoilRadius.value=r.coilRadius,a.uCoilFlare.value=r.coilFlare,a.uCoilWidth.value=r.coilWidth,a.uCoilWidthTip.value=r.coilWidthTip,a.uCoilSharp.value=r.coilSharp,a.uCoilPulse.value=r.coilPulse,a.uCoilPulseFreq.value=r.coilPulseFreq,a.uCoilPulseSpeed.value=r.coilPulseSpeed,a.uRingCount.value=n.rings,a.uRingSpeed.value=r.ringSpeed,a.uRingInner.value=r.ringInner,a.uRingOuter.value=r.ringOuter,a.uRingSwell.value=r.ringSwell,a.uRingFade.value=r.ringFade,a.uRingSharp.value=r.ringSharp,a.uOrbTurbulence.value=r.orbTurbulence*i.turbulence,a.uOrbScale.value=r.orbScale,a.uOrbFlow.value=r.orbFlow*i.noiseSpeed,a.uOrbBands.value=r.orbBands,a.uOrbRim.value=r.orbRim,e){case K.CORE:a.uRadiusScale.value=r.coreWidth,a.uPassOpacity.value=1,a.uGlow.value=r.glow;break;case K.SHELL:a.uRadiusScale.value=r.shellWidth,a.uPassOpacity.value=r.shellOpacity,a.uGlow.value=r.glow;break;case K.HALO:a.uRadiusScale.value=r.haloWidth,a.uPassOpacity.value=r.haloOpacity,a.uGlow.value=r.glow*.8;break;case K.COIL:a.uRadiusScale.value=1,a.uPassOpacity.value=r.coilOpacity,a.uGlow.value=r.coilGlow;break;case K.RING:a.uRadiusScale.value=1,a.uPassOpacity.value=r.ringOpacity,a.uGlow.value=r.ringGlow;break;default:a.uRadiusScale.value=1,a.uPassOpacity.value=r.orbOpacity,a.uGlow.value=r.orbGlow*.69;break}a.uOpacity.value=r.opacity*i.opacity,a.uSoftFade.value=r.softFade,a.uColorCore.value.copy(E(r.colorCore)),a.uColorInner.value.copy(E(r.colorInner)),a.uColorOuter.value.copy(E(r.colorOuter)),a.uColorHalo.value.copy(E(r.colorHalo)),a.uColorCoil.value.copy(E(r.colorCoil)),a.uColorCoilEdge.value.copy(E(r.colorCoilEdge)),a.uColorRing.value.copy(E(r.colorRing))},t}var Kt=8,qt=12,Jt=96,Yt=26,Xt=128,Zt=44,Qt=5,$t=Math.PI*2,q={},J=new s,en=new s,tn=new s,nn=new s,rn=new s(0,1,0),an=class extends xe{constructor(e){super(`beam`,e)}createShaders(){this.tubeGeometry=Me(Jt,Yt),this.coilGeometry=je(Xt,Kt),this.ringGeometry=Ne(qt,Zt),this.orbGeometry=new c(1,4);let e=[[K.HALO,this.tubeGeometry,11],[K.SHELL,this.tubeGeometry,12],[K.CORE,this.tubeGeometry,13],[K.COIL,this.coilGeometry,13],[K.RING,this.ringGeometry,13],[K.ORB,this.orbGeometry,14]];this.materials=[],this.meshes=[];for(let[t,n,i]of e){let e=Gt(t),a=new r(n,e);a.frustumCulled=!1,a.layers.set(D.VFX),a.renderOrder=i,t===K.ORB?this.orbMesh=a:a.matrixAutoUpdate=!1,this.group.add(a),this.materials.push(e),this.meshes.push(a)}this._seed=0,this._coilCount=1,this._ringCount=1,this._fired=!1,this._burnDistance=0,this.muzzleLight=null,this._state={origin:new s,target:new s,side:new s,progress:0,fade:1,widthFade:1,charge:0,seed:0,coils:1,rings:1}}createParticles(){let e=this.ctx.particles;this.sparks=e.get(`beam.sparks`,{capacity:5e3,shape:M.STREAK,additive:!0,stretch:!0,softFade:.25}),this.sparks.uniforms.uDrag.value=1.5,this.sparks.uniforms.uEndSize.value=.2,this.sparks.uniforms.uSizeIn.value=.02,this.sparks.uniforms.uFadeIn.value=.03,this.sparks.uniforms.uFadeOut.value=.4,this.motes=e.get(`beam.motes`,{capacity:3600,shape:M.SOFT,additive:!0,curl:!0,softFade:.4}),this.motes.uniforms.uDrag.value=1.1,this.motes.uniforms.uEndSize.value=.12,this.motes.uniforms.uSizeIn.value=.05,this.motes.uniforms.uFadeIn.value=.07,this.motes.uniforms.uFadeOut.value=.35,this.smoke=e.get(`beam.smoke`,{capacity:2200,shape:M.SMOKE,additive:!1,curl:!0,softFade:1.1}),this.smoke.uniforms.uDrag.value=1.7,this.smoke.uniforms.uEndSize.value=3.2,this.smoke.uniforms.uSizeIn.value=.12,this.smoke.uniforms.uFadeIn.value=.18,this.smoke.uniforms.uFadeOut.value=.3,this.debris=e.get(`beam.debris`,{capacity:1800,shape:M.CHIP,additive:!1,lit:!0,softFade:.25}),this.debris.uniforms.uDrag.value=.25,this.debris.uniforms.uEndSize.value=.8,this.debris.uniforms.uFadeOut.value=.7,this.sparkEmitter=new N,this.moteEmitter=new N,this.intakeEmitter=new N,this.smokeEmitter=new N,this.debrisEmitter=new N,this.splashEmitter=new N,this.pulseEmitter=new N,this.dustEmitter=new N,this.shockEmitter=new N}get instanceCount(){return 4+this._coilCount+this._ringCount}get impactDuration(){return Math.max(.05,b.beam.lifetime*b.global.lifetime)}get fadeDuration(){return Math.max(.05,b.beam.fadeTime)}get charge(){return x(this.age/Math.max(.01,b.beam.charge))}lightShimmer(){let e=b.beam;return 1-e.lightPulse*(.5-.5*Math.cos(this.age*e.lightPulseSpeed*$t))}advance(e){let t=this.config,n=Math.max(0,t.charge);if(this.age<n)return!1;let r=t.speed*b.global.speed,i=this.age-n;this.front+=r*T.outQuad(x(i/.05))*e;let a=this.u;return this.u=x(this.front/this.length),this.pointAt(this.u,this.position),this.u>=1&&a<1}_handPoint(e){let t=b.beam;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_impactPoint(e){return this.pointAt(1,e),e.y=b.beam.endHeight,e}_axisPoint(e,t){let n=b.beam,r=x(e);return t.copy(this.origin).addScaledVector(this.direction,S(n.handForward,this.length,r)).addScaledVector(this.side,n.handSide*(1-r)),t.y=S(n.handHeight,n.endHeight,r),t}_beamRadius(e){let t=b.beam,n=x(e);return S(t.radiusNear,t.radius,n**+Math.max(.01,t.radiusCurve))*(1+t.flare*ve(1-Math.max(.001,t.flareWidth),1,n))}_radialAt(e,t){return t.copy(this.side).multiplyScalar(Math.cos(e)).addScaledVector(rn,Math.sin(e)).normalize()}onSpawn(){for(let e of[this.sparkEmitter,this.moteEmitter,this.intakeEmitter,this.smokeEmitter,this.debrisEmitter,this.splashEmitter,this.pulseEmitter,this.dustEmitter,this.shockEmitter])e.reset();this._burnDistance=0,this._fired=!1,this._seed=Math.random()*100,this.muzzleLight=this.ctx.lights.acquire(),this._syncUniforms(0,1,1)}_syncUniforms(e,t,n){let r=b.beam,i=b.global,a=this._state;this._handPoint(a.origin),this._impactPoint(a.target),a.side.copy(this.side),a.progress=this.phase===O.TRAVEL?this.u:1,a.fade=t,a.widthFade=n,a.charge=this.charge,a.seed=this._seed,this._coilCount=Math.max(1,Math.min(Kt,Math.round(r.coils))),this._ringCount=Math.max(1,Math.min(qt,Math.round(r.rings))),a.coils=this._coilCount,a.rings=this._ringCount,this.coilGeometry.instanceCount=this._coilCount,this.ringGeometry.instanceCount=this._ringCount;for(let e of this.materials)e.userData.sync(a);let o=1+r.orbThrob*Math.sin(this.age*r.orbThrobSpeed*$t),s=r.orbSize*(.28+.72*T.outCubic(a.charge))*o*n;this.orbMesh.position.copy(a.origin),this.orbMesh.scale.setScalar(Math.max(.01,s)),this.muzzleLight&&this.ctx.lights.set(this.muzzleLight,a.origin,E(r.lightColor),r.muzzleLightIntensity*a.charge*t,r.muzzleLightRadius,e),this.sparks.setGradient(E(r.colorSparkA),E(r.colorSparkB),E(r.colorSparkC),E(r.colorSparkD)),this.sparks.uniforms.uGravity.value.set(0,r.sparkGravity,0),this.sparks.uniforms.uSizeScale.value=r.sparkSize*i.particleSize*7,this.sparks.uniforms.uLifeScale.value=r.sparkLifetime*.5*i.particleLifetime,this.sparks.uniforms.uSpeedScale.value=i.particleSpeed,this.sparks.uniforms.uOpacity.value=i.opacity,this.sparks.uniforms.uGlow.value=r.glow*.6*i.glow,this.sparks.uniforms.uStretch.value=r.sparkStretch,this.sparks.uniforms.uTurbulence.value=.25*i.turbulence,this.motes.setGradient(E(r.colorMoteA),E(r.colorMoteB),E(r.colorMoteC),E(r.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,r.moteRise,0),this.motes.uniforms.uSizeScale.value=r.moteSize*i.particleSize*7,this.motes.uniforms.uLifeScale.value=r.moteLifetime*.5*i.particleLifetime,this.motes.uniforms.uSpeedScale.value=i.particleSpeed,this.motes.uniforms.uOpacity.value=i.opacity,this.motes.uniforms.uGlow.value=1.1*i.glow,this.motes.uniforms.uTurbulence.value=r.moteTurbulence*i.turbulence,this.smoke.setGradient(E(r.colorSmokeA),E(r.colorSmokeB),E(r.colorSmokeC),E(r.colorSmokeD)),this.smoke.uniforms.uGravity.value.set(0,r.smokeRise,0),this.smoke.uniforms.uSizeScale.value=r.smokeSize*i.particleSize,this.smoke.uniforms.uLifeScale.value=r.smokeLifetime*.5*i.particleLifetime,this.smoke.uniforms.uSpeedScale.value=r.smokeSpeed*i.particleSpeed,this.smoke.uniforms.uOpacity.value=r.smokeOpacity*i.opacity,this.smoke.uniforms.uTurbulence.value=.4*i.turbulence,this.debris.setGradient(E(r.colorDebrisA),E(r.colorDebrisB),E(r.colorDebrisC),E(r.colorDebrisD)),this.debris.uniforms.uGravity.value.set(0,r.debrisGravity,0),this.debris.uniforms.uSizeScale.value=r.debrisSize*i.particleSize*7,this.debris.uniforms.uLifeScale.value=i.particleLifetime,this.debris.uniforms.uSpeedScale.value=i.particleSpeed,this.debris.uniforms.uOpacity.value=i.opacity}_intakeFx(e){let t=b.beam,n=b.global,r=this.charge,i=A.uTime.value,a=Math.round(this.intakeEmitter.tick(e,t.intakeRate*(.35+r))*n.particleCount);if(a<=0)return;this._handPoint(nn),q.radius=.12,q.speedVariance=.35,q.spread=.12,q.inherit=null,q.anchor=null,q.size=.09,q.sizeVariance=.6,q.lifeVariance=.3,q.spin=0,q.tint=null,q.time=i;let o=t.intakeRadius*S(1,.45,r),s=Math.max(1,Math.round(a/6));for(;a>0;){let e=Math.random()*$t,n=Math.acos(C(-1,1)),r=Math.sin(n);en.set(r*Math.cos(e),Math.cos(n)*.7,r*Math.sin(e)).normalize(),J.copy(nn).addScaledVector(en,o*C(.7,1.15)),q.position=J,q.direction=en.multiplyScalar(-1),q.speed=t.intakeSpeed,q.life=o/Math.max(.5,t.intakeSpeed)*1.5,this.motes.emit(Math.min(s,a),q),a-=s}}_releaseFx(){let e=b.beam,t=b.global;this._handPoint(J),this.ctx.bursts.spawn(F.AIR,J,{radius:e.muzzleSize*.2,endRadius:e.muzzleSize*t.explosionIntensity,life:.4,intensity:e.muzzleIntensity,opacity:.9,fresnel:2,displace:.35,colorA:E(e.colorBurstA),colorB:E(e.colorBurstC)}),this.ctx.decals.spawn(P.SHOCKWAVE,this.origin,{radius:e.muzzleSize*2.2*t.explosionIntensity,life:.5,width:.06,intensity:.9,colorA:E(e.colorShockA),colorB:E(e.colorShockB)}),q.position=J,q.radius=.22,q.direction=en.copy(this.direction),q.speed=e.sparkSpeed*1.8,q.speedVariance=.8,q.spread=.7,q.inherit=null,q.anchor=null,q.size=.2,q.sizeVariance=.7,q.life=e.sparkLifetime,q.lifeVariance=.5,q.spin=0,q.tint=null,q.time=A.uTime.value,this.sparks.emit(Math.round(70*t.particleCount),q),this.ctx.flash.trigger(E(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.ctx.shake.add(e.impactShake*.45*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),30),this.lightBoost=e.lightIntensity*.7*t.explosionIntensity}_columnFx(e,t){let n=b.beam,r=b.global,i=A.uTime.value,a=this.phase===O.TRAVEL?Math.max(.02,this.u):1,o=Math.round(this.sparkEmitter.tick(e,n.sparkRate*t)*r.particleCount);if(o>0){q.speed=n.sparkSpeed,q.speedVariance=.8,q.spread=.35,q.inherit=null,q.anchor=null,q.size=.15,q.sizeVariance=.7,q.life=n.sparkLifetime,q.lifeVariance=.55,q.spin=0,q.tint=null,q.time=i;let e=Math.ceil(o/Math.min(o,Qt));for(;o>0;){let t=C(.04,1)*a,r=this._beamRadius(t);this._radialAt(Math.random()*$t,tn),this._axisPoint(t,J).addScaledVector(tn,r*C(.8,1.25)),q.position=J,q.radius=r*.3,q.direction=en.copy(tn).addScaledVector(this.direction,n.sparkForward).normalize(),this.sparks.emit(Math.min(e,o),q),o-=e}}let s=Math.round(this.moteEmitter.tick(e,n.moteRate*t)*r.particleCount);if(s>0){let e=Math.random()*a;this._axisPoint(e,J),q.position=J,q.radius=this._beamRadius(e)*2.2,q.direction=en.copy(this.direction).multiplyScalar(.5).setY(.7).normalize(),q.speed=n.moteSpeed,q.speedVariance=.8,q.spread=.9,q.size=.09,q.sizeVariance=.6,q.life=n.moteLifetime,q.lifeVariance=.5,q.spin=0,q.time=i,this.motes.emit(s,q)}let c=Math.round(this.smokeEmitter.tick(e,n.smokeRate*t)*r.particleCount);if(c>0){let e=Math.random()*a;this.pointAt(e,J).setY(.12),this._radialAt(C(0,$t),tn).setY(Math.abs(tn.y)*.35),q.position=J,q.radius=n.scorchRadius*1.6,q.direction=en.copy(tn).normalize(),q.speed=n.smokeSpeed,q.speedVariance=.7,q.spread=.55,q.size=.9,q.sizeVariance=.5,q.life=n.smokeLifetime,q.lifeVariance=.4,q.spin=.4,q.time=i,this.smoke.emit(c,q)}let l=Math.round(this.debrisEmitter.tick(e,n.debrisRate*t)*r.particleCount);l>0&&(this.pointAt(Math.random()*a,J).setY(.06),q.position=J,q.radius=n.scorchRadius*1.4,q.direction=en.copy(this.direction).multiplyScalar(.35).setY(1).normalize(),q.speed=n.debrisSpeed,q.speedVariance=.75,q.spread=.8,q.size=.1,q.sizeVariance=.7,q.life=n.debrisLifetime,q.lifeVariance=.5,q.spin=9,q.time=i,this.debris.emit(l,q))}_groundFx(){let e=b.beam,t=1/Math.max(.05,e.scorchRate);for(;this.front-this._burnDistance>=t;){this._burnDistance+=t;let n=x(this._burnDistance/this.length);this.pointAt(n,J);let r=this._beamRadius(n)*.5;J.x+=this.side.x*C(-r,r),J.z+=this.side.z*C(-r,r),this.ctx.decals.spawn(P.SCORCH,J,{radius:e.scorchRadius*C(.8,1.3),life:e.scorchLife,intensity:e.scorchIntensity,colorA:E(e.colorScorch),colorB:E(e.colorEmber),height:.015})}}_burnFx(e,t){let n=b.beam,r=b.global,i=A.uTime.value;this._impactPoint(J),this.pointAt(1,nn);let a=Math.round(this.splashEmitter.tick(e,n.splashRate*t)*r.particleCount);a>0&&(q.position=J,q.radius=this._beamRadius(1)*.7,q.direction=en.copy(this.direction).multiplyScalar(-.65).setY(.75).normalize(),q.speed=n.sparkSpeed*1.4,q.speedVariance=.9,q.spread=.95,q.inherit=null,q.anchor=null,q.size=.18,q.sizeVariance=.8,q.life=n.sparkLifetime*1.2,q.lifeVariance=.6,q.spin=0,q.tint=null,q.time=i,this.sparks.emit(a,q)),this.pulseEmitter.tick(e,n.pulseRate*t)>0&&(this.ctx.bursts.spawn(F.AIR,J,{radius:n.pulseSize*.25,endRadius:n.pulseSize*r.explosionIntensity,life:.45,intensity:n.pulseIntensity,opacity:.8,fresnel:2.2,displace:.3,squash:.85,colorA:E(n.colorBurstA),colorB:E(n.colorBurstC)}),this.lightBoost=Math.max(this.lightBoost,n.lightIntensity*.2*r.explosionIntensity)),this.dustEmitter.tick(e,n.dustRate*t)>0&&this.ctx.decals.spawn(P.DUSTRING,nn,{radius:n.dustRadius*C(.75,1.15),life:n.dustLife,intensity:.7,colorA:E(n.colorDustA),colorB:E(n.colorDustB),height:.02}),this.shockEmitter.tick(e,n.shockRate*t)>0&&this.ctx.decals.spawn(P.SHOCKWAVE,nn,{radius:n.shockRadius*.55*r.explosionIntensity,life:.45,width:.04,intensity:.8,colorA:E(n.colorShockA),colorB:E(n.colorShockB)})}onTravel(e){let t=b.beam,n=b.global;if(this._syncUniforms(e,1,1),this.age<t.charge){this._handPoint(this.position),this._intakeFx(e),this.ctx.shake.rumble(t.chargeShake*this.charge*n.cameraShake,e);return}this._fired||(this._fired=!0,this._releaseFx()),this._axisPoint(this.u,this.position),this._columnFx(e,1),this._groundFx(),this.ctx.shake.rumble(t.rumble*n.cameraShake,e)}onImpact(){let e=b.beam,t=b.global,n=A.uTime.value;this._impactPoint(J),this.pointAt(1,nn),this.ctx.bursts.spawn(F.STORM,J,{radius:e.burstSize*.18,endRadius:e.burstSize*t.explosionIntensity,life:.75,intensity:e.burstIntensity,opacity:.9,fresnel:1.8,displace:.5,squash:.85,colorA:E(e.colorBurstA),colorB:E(e.colorBurstB),colorC:E(e.colorBurstC)}),this.ctx.decals.spawn(P.SHOCKWAVE,nn,{radius:e.shockRadius*t.explosionIntensity,life:.65,width:.05,intensity:.5,colorA:E(e.colorShockA),colorB:E(e.colorShockB)}),this.ctx.decals.spawn(P.SCORCH,nn,{radius:e.scorchRadius*3.2,life:e.scorchLife*1.4,intensity:e.scorchIntensity*1.4,colorA:E(e.colorScorch),colorB:E(e.colorEmber),height:.015}),this.ctx.decals.spawn(P.DUSTRING,nn,{radius:e.dustRadius*1.8,life:e.dustLife*1.6,intensity:.85,colorA:E(e.colorDustA),colorB:E(e.colorDustB),height:.02}),q.position=J,q.radius=.35,q.direction=en.copy(this.direction).multiplyScalar(-.35).setY(.85).normalize(),q.speed=e.sparkSpeed*2.4,q.speedVariance=.85,q.spread=1,q.inherit=null,q.anchor=null,q.size=.24,q.sizeVariance=.8,q.life=e.sparkLifetime*1.6,q.lifeVariance=.6,q.spin=0,q.tint=null,q.time=n,this.sparks.emit(Math.round(e.burstSparks*t.particleCount),q),q.position=nn,q.radius=e.scorchRadius*2.2,q.direction=en.set(0,1,0),q.speed=e.debrisSpeed*1.9,q.spread=.85,q.size=.14,q.life=e.debrisLifetime*1.3,q.spin=11,this.debris.emit(Math.round(e.burstDebris*t.particleCount),q),q.speed=e.smokeSpeed*2.4,q.spread=1,q.size=1.4,q.life=e.smokeLifetime*1.2,q.spin=.5,this.smoke.emit(Math.round(55*t.particleCount),q),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),24),this.ctx.flash.trigger(E(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.2*t.explosionIntensity}onFade(e,t){let n=b.beam,r=b.global,i=1,a=1;if(t>1){let e=x(t-1);i=1-T.inCubic(e),a=Math.max(.04,1-T.outCubic(e)*.94)}this._syncUniforms(e,i,a),this._axisPoint(1,this.position);let o=t<=1?1:i*.5;this._columnFx(e,o*.85),this._burnFx(e,o),t<=1&&this.ctx.shake.rumble(n.burnShake*r.cameraShake,e)}onDestroy(){this.ctx.lights.release(this.muzzleLight),this.muzzleLight=null,this._coilCount=1,this._ringCount=1,this.coilGeometry.instanceCount=1,this.ringGeometry.instanceCount=1;for(let e of this.materials)e.uniforms.uFade.value=0,e.uniforms.uCharge.value=0}dispose(){this.tubeGeometry.dispose(),this.coilGeometry.dispose(),this.ringGeometry.dispose(),this.orbGeometry.dispose();for(let e of this.materials)e.dispose();super.dispose()}},on=Object.freeze({CORE:0,GLOW:1});Object.freeze({LEASH:0,COLUMN:1,TENDRIL:2,RIM:3});var sn=`
  #define PI  3.141592653589793
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform vec3  uCentre;      // the trap's point on the floor
  uniform vec3  uHand;        // where the leash leaves the caster
  uniform vec3  uFront;       // the leash's travelling tip
  uniform float uRadius;      // footprint, metres — already eased by the snap
  uniform float uHeight;      // column height, metres
  uniform float uSeed;
  uniform float uRestrike;
  uniform float uFade;

  uniform float uCountLeash;
  uniform float uCountColumn;
  uniform float uCountTendril;
  uniform float uCountRim;

  uniform float uLeashSag;
  uniform float uLeashSpread;
  uniform float uLeashCling;
  uniform float uLeashKink;
  uniform float uLeashWidth;

  uniform float uHeightCurve;
  uniform float uThroat;
  uniform float uColumnSpread;
  uniform float uColumnCurve;
  uniform float uColumnFlare;
  uniform float uColumnTwist;
  uniform float uColumnSpin;
  uniform float uColumnKink;
  uniform float uColumnWidth;
  uniform float uColumnTaper;

  uniform float uTendrilInner;
  uniform float uTendrilReach;
  uniform float uTendrilCurve;
  uniform float uTendrilWander;
  uniform float uTendrilArch;
  uniform float uTendrilHug;
  uniform float uTendrilSpin;
  uniform float uTendrilKink;
  uniform float uTendrilWidth;
  uniform float uTendrilDim;

  uniform float uRimSpan;
  uniform float uRimSpeed;
  uniform float uRimHeight;
  uniform float uRimJitter;
  uniform float uRimKink;
  uniform float uRimWidth;
  uniform float uRimDim;

  uniform float uJitter;
  uniform float uJitterScale;
  uniform float uOctaves;
  uniform float uJitterFalloff;
  uniform float uCrawl;
  uniform float uPinch;

  uniform float uWidth;
  uniform float uWidthScale;
  uniform float uStrandFlash;
  uniform float uFlickerSpeed;

  attribute float aStrand;

  varying float vT;
  varying float vSide;
  varying float vDim;
  varying float vFlash;
  varying float vViewZ;

  ${k}

  /** Value noise with a *linear* ramp — piecewise-linear output, sharp corners. */
  float vnoise(float x, float seed) {
    float i = floor(x);
    float f = x - i;
    return mix(hash11(i + seed), hash11(i + 1.0 + seed), f) * 2.0 - 1.0;
  }

  /**
   * Offset of one filament from its path, in the perpendicular plane.
   * span is the length of that path, so uJitterScale stays kinks per *metre*
   * whether the filament is a 20 m whip or a 1 m hop around the rim.
   */
  vec2 kink(float t, float seed, float span) {
    vec2 o = vec2(0.0);
    float amp = 1.0;
    float freq = max(uJitterScale, 0.01) * span;
    float scroll = uTime * uCrawl;

    // Fixed trip count with a per-octave gate: a dynamic bound is not portable,
    // and five multiply-adds are cheaper than the branch would be anyway.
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

  /** The role's centreline at t, before any kink is added. */
  vec3 pathAt(float role, float f, float seed, float t) {
    if (role < 0.5) {
      /* ---- the leash: a line from the hand to the travelling tip ---- */
      vec3 p = mix(uHand, uFront, t);
      p.y += uLeashSag * sin(t * PI);
      // Negative sag drops the whip onto the floor, which is where a whip
      // thrown at the ground belongs — but not through it.
      p.y = max(p.y, uLeashCling);
      return p;
    }

    if (role < 1.5) {
      /* ---- the column: a twisting climb out of the middle ---- */
      float a = f * TAU + (t * uColumnTwist + uTime * uColumnSpin) * TAU;
      float r = uRadius * (mix(uThroat, uColumnSpread, pow(t, max(uColumnCurve, 0.01)))
                           + uColumnFlare * smoothstep(0.72, 1.0, t));
      vec3 p = uCentre + vec3(cos(a), 0.0, sin(a)) * r;
      p.y = pow(t, max(uHeightCurve, 0.01)) * uHeight;
      return p;
    }

    if (role < 2.5) {
      /* ---- a tendril: a meander running out to the boundary ---- */
      // The veer is a per-filament constant rather than noise so the tendril
      // curves *consistently*, the way a discharge that has committed to a
      // direction does; the kinks on top of it supply the rest.
      float veer = (hash11(seed + 5.0) - 0.5) * 2.0 * uTendrilWander;
      float a = f * TAU + uTime * uTendrilSpin * TAU + hash11(seed) * 0.4 + veer * pow(t, 1.4);
      float r = uRadius * mix(uTendrilInner, uTendrilReach, pow(t, max(uTendrilCurve, 0.01)));
      vec3 p = uCentre + vec3(cos(a), 0.0, sin(a)) * r;
      p.y = uTendrilHug + uTendrilArch * sin(t * PI);
      return p;
    }

    /* ---- a rim arc: current hopping around the boundary ---- */
    float a = (f + uTime * uRimSpeed) * TAU + hash11(seed) * 0.3 + t * uRimSpan * TAU;
    float r = uRadius * (1.0 + uRimJitter * 0.25 * sin(t * 6.0 + seed));
    vec3 p = uCentre + vec3(cos(a), 0.0, sin(a)) * r;
    p.y = uTendrilHug + uRimHeight * sin(t * PI);
    return p;
  }

  void main() {
    float t = position.x;
    float side = position.y;
    vT = t;
    vSide = side;

    /* ---- which role is this filament wearing ---- */
    float b1 = uCountLeash;
    float b2 = b1 + uCountColumn;
    float b3 = b2 + uCountTendril;

    float role = 0.0;
    float local = aStrand;
    float count = max(uCountLeash, 1.0);
    if (aStrand >= b3) {
      role = 3.0; local = aStrand - b3; count = max(uCountRim, 1.0);
    } else if (aStrand >= b2) {
      role = 2.0; local = aStrand - b2; count = max(uCountTendril, 1.0);
    } else if (aStrand >= b1) {
      role = 1.0; local = aStrand - b1; count = max(uCountColumn, 1.0);
    }
    // Open interval on purpose: 0 and 1 would put two filaments on the same
    // bearing for the roles that fan around a circle.
    float f = local / count;

    // The strike index snaps every filament onto a new shape uRestrike times a
    // second; the crawl inside kink() slides it continuously in between.
    float strike = floor(uTime * max(uRestrike, 0.01));
    float seed = hash11(aStrand * 7.13 + uSeed + strike * 3.77) * 97.0;

    /* ---- per-role constants ---- */
    float amp = uLeashKink;
    float widthMul = uLeashWidth;
    float span = max(length(uFront - uHand), 0.01);
    float dim = 1.0;
    if (role > 2.5) {
      amp = uRimKink; widthMul = uRimWidth; dim = uRimDim;
      span = max(uRadius * uRimSpan * TAU, 0.01);
    } else if (role > 1.5) {
      amp = uTendrilKink; widthMul = uTendrilWidth; dim = uTendrilDim;
      span = max(uRadius * max(uTendrilReach - uTendrilInner, 0.05), 0.01);
    } else if (role > 0.5) {
      amp = uColumnKink; widthMul = uColumnWidth;
      span = max(uHeight, 0.01);
    }
    vDim = dim;

    /* ---- the frame the offsets live in ---- */
    float step_ = 0.02;
    vec3 here = pathAt(role, f, seed, t);
    vec3 behind = pathAt(role, f, seed, max(t - step_, 0.0));
    vec3 ahead = pathAt(role, f, seed, min(t + step_, 1.0));

    vec3 tangent = ahead - behind;
    tangent = length(tangent) > 1e-5 ? normalize(tangent) : vec3(0.0, 1.0, 0.0);
    // The column runs vertically, so the usual world-up reference degenerates
    // on exactly the role that needs the frame most.
    vec3 upRef = abs(tangent.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 n1 = normalize(cross(tangent, upRef));
    vec3 n2 = normalize(cross(tangent, n1));

    /* ---- the kinks, and the fan that separates the whip's filaments ---- */
    float pinch = max(uPinch, 1e-3);
    float ends = smoothstep(0.0, pinch, t) * smoothstep(0.0, pinch, 1.0 - t);

    vec2 k = kink(t, seed, span) * amp * uJitter * ends;
    if (role < 0.5) {
      float fan = (f - 0.5) * 2.0 * uLeashSpread;
      k += vec2(cos(seed), sin(seed)) * fan * ends;
    }

    vec3 offset = n1 * k.x + n2 * k.y;
    // Ground roles keep their kinks in the floor plane. A free y here buries
    // half of every tendril and the effect reads as a broken dotted line.
    if (role > 1.5) offset.y *= 0.3;

    vec3 world = here + offset;
    vec3 nextWorld = ahead + offset;
    if (role > 1.5) {
      world.y = max(world.y, uTendrilHug * 0.4);
      nextWorld.y = max(nextWorld.y, uTendrilHug * 0.4);
    }

    /* ---- turn the ribbon to face the camera ---- */
    vec3 tan2 = nextWorld - world;
    tan2 = length(tan2) > 1e-5 ? normalize(tan2) : tangent;
    vec3 toCamera = normalize(cameraPosition - world);
    vec3 binormal = cross(tan2, toCamera);
    float bl = length(binormal);
    binormal = bl > 1e-4 ? binormal / bl : n1;

    /* ---- width ---- */
    // A stuttering per-filament blink, quantised to uFlickerSpeed so the whole
    // cage strobes on one clock instead of shimmering independently.
    float flash = mix(1.0, hash11(floor(uTime * uFlickerSpeed) + aStrand * 3.7 + uSeed), uStrandFlash);
    vFlash = flash;

    float halfWidth = uWidth * uWidthScale * widthMul;
    // Every filament is an arc with two loose ends, so it tapers at both.
    halfWidth *= mix(1.0, pow(sin(clamp(t, 0.0, 1.0) * PI), 0.35), 0.85);
    if (role > 0.5 && role < 1.5) halfWidth *= mix(1.0, uColumnTaper, t);
    halfWidth *= flash * uFade;

    // World space throughout: the ability's group is an identity transform, and
    // going through modelMatrix would only invite it to drift.
    vec4 mv = viewMatrix * vec4(world + binormal * side * halfWidth, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,cn=`
  #define PI 3.141592653589793

  uniform float uTime;
  uniform float uSeed;
  uniform float uCoreSharp;
  uniform float uGlowFalloff;
  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform float uPassOpacity;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uFade;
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
  varying float vDim;
  varying float vFlash;
  varying float vViewZ;

  ${k}
  ${Pe}

  void main() {
    float v = clamp(abs(vSide), 0.0, 1.0);

    #ifdef CAGE_GLOW
      float profile = pow(1.0 - v, max(uGlowFalloff, 0.05));
      vec3 color = mix(uColorHalo, uColorOuter, profile);
      float alpha = profile;
    #else
      float profile = pow(1.0 - v, max(uCoreSharp, 0.05));
      vec3 color = mix(uColorOuter, uColorInner, smoothstep(0.0, 0.5, profile));
      color = mix(color, uColorCore, smoothstep(0.45, 1.0, profile));
      float alpha = profile;
    #endif

    // Quantised, not sinusoidal: real lightning stutters between brightnesses,
    // it does not breathe.
    float flicker = 1.0 - uFlicker * hash11(floor(uTime * uFlickerSpeed) + uSeed);

    // The loose ends fade as well as thin. A ribbon that only narrows leaves a
    // hard dot at each tip, and every filament here has two of them.
    alpha *= pow(sin(clamp(vT, 0.0, 1.0) * PI), 0.35);
    alpha *= flicker * vFlash * vDim * uFade * uPassOpacity * uOpacity;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function ln(e=on.CORE){let t=e===on.GLOW,n=new a({defines:t?{CAGE_GLOW:``}:{},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uCentre:{value:new s},uHand:{value:new s},uFront:{value:new s(0,0,1)},uRadius:{value:4.4},uHeight:{value:6.2},uSeed:{value:0},uRestrike:{value:21},uFade:{value:1},uCountLeash:{value:3},uCountColumn:{value:8},uCountTendril:{value:12},uCountRim:{value:7},uLeashSag:{value:-.35},uLeashSpread:{value:.22},uLeashCling:{value:.12},uLeashKink:{value:.3},uLeashWidth:{value:1},uHeightCurve:{value:.85},uThroat:{value:.07},uColumnSpread:{value:.17},uColumnCurve:{value:1.35},uColumnFlare:{value:.12},uColumnTwist:{value:.55},uColumnSpin:{value:.4},uColumnKink:{value:.24},uColumnWidth:{value:1.6},uColumnTaper:{value:.55},uTendrilInner:{value:.06},uTendrilReach:{value:1},uTendrilCurve:{value:.8},uTendrilWander:{value:.9},uTendrilArch:{value:.22},uTendrilHug:{value:.05},uTendrilSpin:{value:.05},uTendrilKink:{value:.18},uTendrilWidth:{value:.75},uTendrilDim:{value:.8},uRimSpan:{value:.19},uRimSpeed:{value:.28},uRimHeight:{value:.35},uRimJitter:{value:.16},uRimKink:{value:.12},uRimWidth:{value:.7},uRimDim:{value:.9},uJitter:{value:1},uJitterScale:{value:1.4},uOctaves:{value:4},uJitterFalloff:{value:.55},uCrawl:{value:2.4},uPinch:{value:.16},uWidth:{value:.032},uWidthScale:{value:t?6.2:1},uPassOpacity:{value:t?.44:1},uStrandFlash:{value:.45},uFlickerSpeed:{value:30},uFlicker:{value:.26},uCoreSharp:{value:4.4},uGlowFalloff:{value:2.3},uSoftFade:{value:.7},uOpacity:{value:1},uGlow:{value:2.2},uColorCore:{value:new o(1,1,1)},uColorInner:{value:new o(.86,.82,1)},uColorOuter:{value:new o(.56,.42,1)},uColorHalo:{value:new o(.16,.05,.55)}}),vertexShader:sn,fragmentShader:cn});return n.userData.sync=e=>{let r=b.snare,i=b.global,a=n.uniforms;a.uCentre.value.copy(e.centre),a.uHand.value.copy(e.hand),a.uFront.value.copy(e.front),a.uRadius.value=e.radius,a.uHeight.value=e.height,a.uSeed.value=e.seed,a.uFade.value=e.fade,a.uCountLeash.value=e.counts.leash,a.uCountColumn.value=e.counts.column,a.uCountTendril.value=e.counts.tendril,a.uCountRim.value=e.counts.rim,a.uRestrike.value=r.restrike,a.uLeashSag.value=r.leashSag,a.uLeashSpread.value=r.leashSpread,a.uLeashCling.value=r.leashCling,a.uLeashKink.value=r.leashKink,a.uLeashWidth.value=r.leashWidth,a.uHeightCurve.value=r.heightCurve,a.uThroat.value=r.throat,a.uColumnSpread.value=r.columnSpread,a.uColumnCurve.value=r.columnCurve,a.uColumnFlare.value=r.columnFlare,a.uColumnTwist.value=r.columnTwist,a.uColumnSpin.value=r.columnSpin,a.uColumnKink.value=r.columnKink,a.uColumnWidth.value=r.columnWidth,a.uColumnTaper.value=r.columnTaper,a.uTendrilInner.value=r.tendrilInner,a.uTendrilReach.value=r.tendrilReach,a.uTendrilCurve.value=r.tendrilCurve,a.uTendrilWander.value=r.tendrilWander,a.uTendrilArch.value=r.tendrilArch,a.uTendrilHug.value=r.tendrilHug,a.uTendrilSpin.value=r.tendrilSpin,a.uTendrilKink.value=r.tendrilKink,a.uTendrilWidth.value=r.tendrilWidth,a.uTendrilDim.value=r.tendrilDim,a.uRimSpan.value=r.rimSpan,a.uRimSpeed.value=r.rimSpeed,a.uRimHeight.value=r.rimHeight,a.uRimJitter.value=r.rimJitter,a.uRimKink.value=r.rimKink,a.uRimWidth.value=r.rimWidth,a.uRimDim.value=r.rimDim,a.uJitter.value=r.jitter*i.randomness*i.noiseStrength,a.uJitterScale.value=r.jitterScale*i.noiseFrequency,a.uOctaves.value=Math.round(r.octaves),a.uJitterFalloff.value=r.jitterFalloff,a.uCrawl.value=r.crawl*i.noiseSpeed,a.uPinch.value=r.pinch,a.uWidth.value=r.width,a.uWidthScale.value=t?r.glowWidth:1,a.uPassOpacity.value=t?r.glowOpacity:1,a.uStrandFlash.value=r.strandFlash,a.uFlickerSpeed.value=r.flickerSpeed,a.uFlicker.value=r.flicker,a.uCoreSharp.value=r.coreSharp,a.uGlowFalloff.value=r.glowFalloff,a.uSoftFade.value=r.softFade,a.uOpacity.value=r.opacity*i.opacity,a.uGlow.value=r.glow,a.uColorCore.value.copy(E(r.colorCore)),a.uColorInner.value.copy(E(r.colorInner)),a.uColorOuter.value.copy(E(r.colorOuter)),a.uColorHalo.value.copy(E(r.colorHalo))},n}var un=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,dn=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uBoundary;
  uniform float uBoundaryGlow;
  uniform float uFill;
  uniform float uFalloff;
  uniform float uVeins;
  uniform float uVeinScale;
  uniform float uVeinSharp;
  uniform float uWarp;
  uniform float uCrawl;
  uniform float uRings;
  uniform float uRingSpeed;
  uniform float uSpokes;
  uniform float uSpokeLength;
  uniform float uSpin;
  uniform float uCore;
  uniform float uCoreSize;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorField;
  uniform vec3  uColorEdge;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${k}
  ${Pe}

  #define TAU 6.28318530718

  void main() {
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float d = length(p);

    float outer = uRadius + uBoundary * 0.4;
    float inner = max(0.01, uRadius - uBoundary * 0.6);

    float aa = fwidth(d) + 0.02;
    if (d > outer + aa * 4.0) discard;

    float band = smoothstep(outer + aa, outer - aa, d) * smoothstep(inner - aa, inner + aa, d);
    float interior = smoothstep(inner + aa, inner - aa, d);
    float radial = clamp(d / inner, 0.0, 1.0);

    /* ---- the veins burnt across the disc ---- */
    // Sampled in the *plane* and domain warped, never on atan(): an angular
    // lookup hands every radius along a bearing the same value and draws
    // dead-straight spokes out of the centre — a firework, not a burn.
    float warp = fbm3(vec3(p * 0.5, uTime * 0.2 + uSeed)) * uWarp;
    float fil = ridged(vec3(p * uVeinScale + warp, uSeed * 11.0 + uTime * uCrawl), 4);
    float veins = smoothstep(mix(0.55, 0.86, uVeinSharp), 0.98, fil) * interior * uVeins;

    /* ---- pressure rings running out of the middle ---- */
    float ring = 0.5 + 0.5 * cos((radial * uRings - uTime * uRingSpeed) * TAU);
    ring = pow(ring, 8.0) * interior;

    /* ---- ticks stepping around the boundary ---- */
    float ang = atan(p.y, p.x) / TAU + 0.5;
    float spokePhase = fract(ang * uSpokes + uTime * uSpin * uSpokes);
    float spoke = 1.0 - smoothstep(0.22, 0.3, spokePhase);
    spoke *= smoothstep(inner - uSpokeLength, inner, d) * smoothstep(outer, inner, d);

    /* ---- the pool the column stands in ---- */
    float core = smoothstep(uCoreSize * uRadius, 0.0, d) * uCore;

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float wash = interior * pow(radial, uFalloff) * uFill;
    float lines = (band * uBoundaryGlow + spoke + core + ring * 0.35) * breathe;
    float body = (wash + veins * 0.9) * breathe;

    float alpha = clamp(body + lines, 0.0, 1.0) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    vec3 color = uColorField * body + uColorEdge * lines;
    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`;function fn(){let e=new a({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uQuadSize:{value:12},uRadius:{value:4.4},uBoundary:{value:.4},uBoundaryGlow:{value:2.6},uFill:{value:.3},uFalloff:{value:1.7},uVeins:{value:1},uVeinScale:{value:1.5},uVeinSharp:{value:.72},uWarp:{value:.55},uCrawl:{value:.5},uRings:{value:2.4},uRingSpeed:{value:.8},uSpokes:{value:20},uSpokeLength:{value:.5},uSpin:{value:.05},uCore:{value:1.3},uCoreSize:{value:.22},uPulse:{value:.3},uPulseSpeed:{value:3.4},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uColorField:{value:new o(.56,.42,1)},uColorEdge:{value:new o(1,1,1)}}),vertexShader:un,fragmentShader:dn});return e.userData.sync=t=>{let n=b.snare,r=b.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uBoundary.value=n.fieldBoundary,i.uBoundaryGlow.value=n.fieldBoundaryGlow,i.uFill.value=n.fieldFill,i.uFalloff.value=n.fieldFalloff,i.uVeins.value=n.fieldVeins*r.shaderIntensity,i.uVeinScale.value=n.fieldVeinScale*r.noiseFrequency,i.uVeinSharp.value=n.fieldVeinSharp,i.uWarp.value=n.fieldWarp*r.noiseStrength,i.uCrawl.value=n.fieldCrawl*r.noiseSpeed,i.uRings.value=n.fieldRings,i.uRingSpeed.value=n.fieldRingSpeed,i.uSpokes.value=Math.max(0,Math.round(n.fieldSpokes)),i.uSpokeLength.value=n.fieldSpokeLength,i.uSpin.value=n.fieldSpin,i.uCore.value=n.fieldCore,i.uCoreSize.value=n.fieldCoreSize,i.uPulse.value=n.fieldPulse,i.uPulseSpeed.value=n.fieldPulseSpeed,i.uOpacity.value=n.fieldOpacity*r.opacity,i.uColorField.value.copy(E(n.colorField)),i.uColorEdge.value.copy(E(n.colorFieldEdge))},e}var pn=6,mn=16,hn=20,gn=14,_n=56,vn=64,yn=5,bn=4,xn=Math.PI*2,Y={},X=new s,Sn=new s,Cn=class extends xe{constructor(e){super(`snare`,e)}createShaders(){this.geometry=je(vn,_n),this.glowMaterial=ln(on.GLOW),this.coreMaterial=ln(on.CORE),this.cageMaterials=[this.glowMaterial,this.coreMaterial],this.meshes=[];for(let[e,t]of this.cageMaterials.entries()){let n=new r(this.geometry,t);n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.set(D.VFX),n.renderOrder=11+e*2,this.group.add(n),this.meshes.push(n)}this.fieldGeometry=new h(1,1,1,1).rotateX(-Math.PI/2),this.fieldMaterial=fn(),this.field=new r(this.fieldGeometry,this.fieldMaterial),this.field.name=`SnareField`,this.field.layers.set(D.VFX),this.field.renderOrder=7,this.field.frustumCulled=!1,this.group.add(this.field),this._seed=0,this._openTime=0,this._burnDistance=0,this._filamentCount=1,this._state={centre:new s,hand:new s,front:new s,radius:1,height:1,fade:1,seed:0,counts:{leash:0,column:0,tendril:0,rim:0}},this._fieldState={radius:1,quadSize:1,fade:1,seed:0}}createParticles(){let e=this.ctx.particles;this.sparks=e.get(`snare.sparks`,{capacity:4e3,shape:M.STREAK,additive:!0,stretch:!0,softFade:.25}),this.sparks.uniforms.uDrag.value=1.4,this.sparks.uniforms.uEndSize.value=.25,this.sparks.uniforms.uSizeIn.value=.02,this.sparks.uniforms.uFadeIn.value=.03,this.sparks.uniforms.uFadeOut.value=.45,this.updraft=e.get(`snare.updraft`,{capacity:3e3,shape:M.SOFT,additive:!0,curl:!0,softFade:.4}),this.updraft.uniforms.uDrag.value=.9,this.updraft.uniforms.uEndSize.value=.2,this.updraft.uniforms.uSizeIn.value=.05,this.updraft.uniforms.uFadeIn.value=.1,this.updraft.uniforms.uFadeOut.value=.45,this.smoke=e.get(`snare.smoke`,{capacity:2e3,shape:M.SMOKE,additive:!1,curl:!0,softFade:1.1}),this.smoke.uniforms.uDrag.value=1.8,this.smoke.uniforms.uEndSize.value=3,this.smoke.uniforms.uSizeIn.value=.12,this.smoke.uniforms.uFadeIn.value=.16,this.smoke.uniforms.uFadeOut.value=.3,this.debris=e.get(`snare.debris`,{capacity:1600,shape:M.CHIP,additive:!1,lit:!0,softFade:.25}),this.debris.uniforms.uDrag.value=.25,this.debris.uniforms.uEndSize.value=.8,this.debris.uniforms.uFadeOut.value=.7,this.sparkEmitter=new N,this.updraftEmitter=new N,this.smokeEmitter=new N,this.debrisEmitter=new N,this.arcEmitter=new N,this.pulseEmitter=new N,this.ringEmitter=new N}get instanceCount(){return this._filamentCount*this.meshes.length}get impactDuration(){return Math.max(.05,b.snare.lifetime*b.global.lifetime)}get fadeDuration(){return Math.max(.05,b.snare.fadeTime)}lightShimmer(){let e=b.snare,t=Math.floor(this.age*Math.max(1,e.lightFlickerSpeed)),n=Math.abs(Math.sin(t*127.1)*43758.5453)%1;return 1-x(e.lightFlicker)*n}_handPoint(e){let t=b.snare;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_centrePoint(e){return this.pointAt(1,e).setY(0)}_frontPoint(e){let t=b.snare,n=this.phase===O.TRAVEL?this.u:1;return this.pointAt(n,e).setY(t.leashCling)}_openAmount(){let e=Math.max(.01,b.snare.snapTime),t=x(this._openTime/e),n=Math.sin(Math.PI*t**1.7);return T.outCubic(t)*(1+.16*n)}_climbAmount(){let e=Math.max(.01,b.snare.snapTime)*1.7;return T.outCubic(x(this._openTime/e))}get radius(){return Math.max(.05,b.snare.zoneRadius)}onSpawn(){this.sparkEmitter.reset(),this.updraftEmitter.reset(),this.smokeEmitter.reset(),this.debrisEmitter.reset(),this.arcEmitter.reset(),this.pulseEmitter.reset(),this.ringEmitter.reset(),this._burnDistance=0,this._openTime=0,this._seed=Math.random()*100,this.field.rotation.y=Math.random()*xn,this._sync(1),this._muzzleFx()}_sync(e){let t=b.snare,n=b.global,r=this._state,i=this.phase===O.TRAVEL;this._centrePoint(r.centre),this._handPoint(r.hand),this._frontPoint(r.front);let a=i?0:this._openAmount();r.radius=Math.max(.05,this.radius*a),r.height=Math.max(.05,t.height*(i?0:this._climbAmount())),r.fade=e,r.seed=this._seed;let o=r.counts;o.leash=i?wn(t.leashStrands,pn):0,o.column=i?0:wn(t.strands,mn),o.tendril=i?0:wn(t.tendrils,hn),o.rim=i?0:wn(t.rimArcs,gn),this._filamentCount=o.leash+o.column+o.tendril+o.rim,this.geometry.instanceCount=Math.max(1,this._filamentCount);for(let e of this.cageMaterials)e.userData.sync(r);let s=this._fieldState;s.radius=r.radius,s.quadSize=(this.radius+t.fieldBoundary+.6)*2,s.fade=i?0:e,s.seed=this._seed,this.fieldMaterial.userData.sync(s),this.field.visible=!i,this.field.position.set(r.centre.x,t.fieldHeight,r.centre.z),this.field.scale.set(s.quadSize,1,s.quadSize),this.sparks.setGradient(E(t.colorSparkA),E(t.colorSparkB),E(t.colorSparkC),E(t.colorSparkD)),this.sparks.uniforms.uGravity.value.set(0,t.sparkGravity,0),this.sparks.uniforms.uSizeScale.value=t.sparkSize*n.particleSize*7,this.sparks.uniforms.uLifeScale.value=t.sparkLifetime*.5*n.particleLifetime,this.sparks.uniforms.uSpeedScale.value=n.particleSpeed,this.sparks.uniforms.uOpacity.value=n.opacity,this.sparks.uniforms.uGlow.value=t.glow*.6*n.glow,this.sparks.uniforms.uStretch.value=t.sparkStretch,this.sparks.uniforms.uTurbulence.value=.25*n.turbulence,this.updraft.setGradient(E(t.colorUpdraftA),E(t.colorUpdraftB),E(t.colorUpdraftC),E(t.colorUpdraftD)),this.updraft.uniforms.uGravity.value.set(0,t.updraftRise,0),this.updraft.uniforms.uSizeScale.value=t.updraftSize*n.particleSize*7,this.updraft.uniforms.uLifeScale.value=t.updraftLifetime*.5*n.particleLifetime,this.updraft.uniforms.uSpeedScale.value=n.particleSpeed,this.updraft.uniforms.uOpacity.value=n.opacity,this.updraft.uniforms.uGlow.value=1.1*n.glow,this.updraft.uniforms.uTurbulence.value=t.updraftTurbulence*n.turbulence,this.smoke.setGradient(E(t.colorSmokeA),E(t.colorSmokeB),E(t.colorSmokeC),E(t.colorSmokeD)),this.smoke.uniforms.uGravity.value.set(0,t.smokeRise,0),this.smoke.uniforms.uSizeScale.value=t.smokeSize*n.particleSize,this.smoke.uniforms.uLifeScale.value=t.smokeLifetime*.5*n.particleLifetime,this.smoke.uniforms.uSpeedScale.value=t.smokeSpeed*n.particleSpeed,this.smoke.uniforms.uOpacity.value=t.smokeOpacity*n.opacity,this.smoke.uniforms.uTurbulence.value=.35*n.turbulence,this.debris.setGradient(E(t.colorDebrisA),E(t.colorDebrisB),E(t.colorDebrisC),E(t.colorDebrisD)),this.debris.uniforms.uGravity.value.set(0,t.debrisGravity,0),this.debris.uniforms.uSizeScale.value=t.debrisSize*n.particleSize*7,this.debris.uniforms.uLifeScale.value=n.particleLifetime,this.debris.uniforms.uSpeedScale.value=n.particleSpeed,this.debris.uniforms.uOpacity.value=n.opacity}_muzzleFx(){let e=b.snare,t=b.global;this._handPoint(X),this.ctx.bursts.spawn(F.STORM,X,{radius:e.muzzleSize*.2,endRadius:e.muzzleSize*t.explosionIntensity,life:.3,intensity:e.muzzleIntensity,opacity:.9,fresnel:1.5,displace:.5,colorA:E(e.colorBurstA),colorB:E(e.colorBurstB),colorC:E(e.colorBurstC)}),Y.position=X,Y.radius=.16,Y.direction=Sn.copy(this.direction),Y.speed=e.sparkSpeed*1.4,Y.speedVariance=.8,Y.spread=.8,Y.inherit=null,Y.anchor=null,Y.size=.18,Y.sizeVariance=.7,Y.life=e.sparkLifetime,Y.lifeVariance=.5,Y.spin=0,Y.tint=null,Y.time=A.uTime.value,this.sparks.emit(Math.round(34*t.particleCount),Y),this.ctx.flash.trigger(E(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.7*t.explosionIntensity}_leashFx(e){let t=b.snare,n=b.global,r=A.uTime.value,i=Math.round(this.sparkEmitter.tick(e,t.sparkRate*.5)*n.particleCount);if(i>0){Y.direction=Sn.copy(this.direction).multiplyScalar(.4).setY(.6).normalize(),Y.speed=t.sparkSpeed*.8,Y.speedVariance=.85,Y.spread=1,Y.inherit=null,Y.anchor=null,Y.size=.14,Y.sizeVariance=.7,Y.life=t.sparkLifetime*.8,Y.lifeVariance=.55,Y.spin=0,Y.tint=null,Y.time=r;let e=i,n=Math.ceil(i/Math.min(i,yn));for(;e>0;)this.pointAt(C(.1,1)*this.u,X).setY(t.leashCling+.05),Y.position=X,Y.radius=.22,this.sparks.emit(Math.min(n,e),Y),e-=n}let a=1/Math.max(.05,t.trailRate);for(;this.front-this._burnDistance>=a;){this._burnDistance+=a;let e=x(this._burnDistance/this.length);this.pointAt(e,X),X.x+=this.side.x*C(-.4,.4),X.z+=this.side.z*C(-.4,.4),this.ctx.decals.spawn(P.ARC,X,{radius:t.arcRadius*C(.5,.85),life:t.arcLife*.7,width:t.arcBranches,intensity:t.arcIntensity*.8,colorA:E(t.colorEmber),colorB:E(t.colorArc)})}}_fieldFx(e,t){let n=b.snare,r=b.global,i=A.uTime.value,a=this._state.centre,o=this._state.radius,s=this._state.height,c=Math.round(this.sparkEmitter.tick(e,n.sparkRate*t)*r.particleCount);if(c>0){Y.speed=n.sparkSpeed,Y.speedVariance=.85,Y.spread=1,Y.inherit=null,Y.anchor=null,Y.size=.16,Y.sizeVariance=.7,Y.life=n.sparkLifetime,Y.lifeVariance=.55,Y.spin=0,Y.tint=null,Y.time=i;let e=Math.ceil(c/Math.min(c,yn));for(;c>0;){if(Math.random()<.66)X.copy(a).setY(C(.1,1)*s),Y.radius=o*n.columnSpread*1.4+.1,Y.direction=Sn.set(0,1,0);else{let e=Math.random()*xn;X.set(a.x+Math.cos(e)*o,.08,a.z+Math.sin(e)*o),Y.radius=.25,Y.direction=Sn.set(Math.cos(e)*.4,1,Math.sin(e)*.4).normalize()}Y.position=X,this.sparks.emit(Math.min(e,c),Y),c-=e}}let l=Math.round(this.updraftEmitter.tick(e,n.updraftRate*t)*r.particleCount);if(l>0){Y.speed=n.updraftSpeed,Y.speedVariance=.5,Y.spread=.25,Y.inherit=null,Y.anchor=null,Y.size=.09,Y.sizeVariance=.6,Y.life=n.updraftLifetime,Y.lifeVariance=.45,Y.spin=0,Y.tint=null,Y.time=i;let e=Math.ceil(l/Math.min(l,bn));for(;l>0;){let t=Math.random()*xn,r=o*(1-n.updraftInset)*Math.sqrt(Math.random());X.set(a.x+Math.cos(t)*r,C(.05,.5),a.z+Math.sin(t)*r),Y.position=X,Y.radius=.2,Y.direction=Sn.set(a.x-X.x,0,a.z-X.z).normalize().multiplyScalar(.8).setY(1).normalize(),this.updraft.emit(Math.min(e,l),Y),l-=e}}let u=Math.round(this.smokeEmitter.tick(e,n.smokeRate*t)*r.particleCount);if(u>0){let e=Math.random()*xn,t=o*Math.sqrt(Math.random());X.set(a.x+Math.cos(e)*t,.15,a.z+Math.sin(e)*t),Y.position=X,Y.radius=o*.25,Y.direction=Sn.set(0,1,0),Y.speed=n.smokeSpeed,Y.speedVariance=.7,Y.spread=.9,Y.size=.8,Y.sizeVariance=.5,Y.life=n.smokeLifetime,Y.lifeVariance=.4,Y.spin=.4,Y.time=i,this.smoke.emit(u,Y)}let d=Math.round(this.debrisEmitter.tick(e,n.debrisRate*t)*r.particleCount);if(d>0){let e=Math.random()*xn,t=o*Math.sqrt(Math.random());X.set(a.x+Math.cos(e)*t,.06,a.z+Math.sin(e)*t),Y.position=X,Y.radius=.3,Y.direction=Sn.set(0,1,0),Y.speed=n.debrisSpeed,Y.speedVariance=.75,Y.spread=.7,Y.size=.1,Y.sizeVariance=.7,Y.life=n.debrisLifetime,Y.lifeVariance=.5,Y.spin=8,Y.time=i,this.debris.emit(d,Y)}let f=this.arcEmitter.tick(e,n.arcRate*t);for(let e=0;e<f;e++){let e=Math.random()*xn,t=o*C(.72,1.02);X.set(a.x+Math.cos(e)*t,0,a.z+Math.sin(e)*t),this.ctx.decals.spawn(P.ARC,X,{radius:n.arcRadius*C(.7,1.25),life:n.arcLife,width:n.arcBranches,intensity:n.arcIntensity,colorA:E(n.colorEmber),colorB:E(n.colorArc)})}let p=this.pulseEmitter.tick(e,n.pulseRate*t);for(let e=0;e<p;e++)X.copy(a).setY(s*C(.02,.14)),this.ctx.bursts.spawn(F.STORM,X,{radius:n.pulseSize*.25,endRadius:n.pulseSize*r.explosionIntensity,life:.42,intensity:n.pulseIntensity,opacity:.3,fresnel:2.2,displace:.5,squash:.45,colorA:E(n.colorBurstA),colorB:E(n.colorBurstB),colorC:E(n.colorBurstC)});let m=this.ringEmitter.tick(e,n.ringRate*t);for(let e=0;e<m;e++)this.ctx.decals.spawn(P.SHOCKWAVE,a,{radius:o*1.05,life:.7,width:.06,intensity:.6,colorA:E(n.colorShockA),colorB:E(n.colorShockB)})}onTravel(e){this._sync(1),this._frontPoint(this.position),this.position.y+=.3,this._leashFx(e),this.ctx.shake.rumble(b.snare.rumble*b.global.cameraShake,e)}onImpact(){let e=b.snare,t=b.global,n=A.uTime.value;this._openTime=0,this._centrePoint(X),this.ctx.bursts.spawn(F.STORM,X,{radius:e.burstSize*.2,endRadius:e.burstSize*t.explosionIntensity,life:.45,intensity:e.burstIntensity,opacity:.6,fresnel:1.6,displace:.6,squash:.55,colorA:E(e.colorBurstA),colorB:E(e.colorBurstB),colorC:E(e.colorBurstC)}),this.ctx.decals.spawn(P.SHOCKWAVE,X,{radius:e.shockRadius*t.explosionIntensity,life:.65,width:.05,intensity:1,colorA:E(e.colorShockA),colorB:E(e.colorShockB)}),this.ctx.decals.spawn(P.SCORCH,X,{radius:e.scorchRadius,life:e.scorchLife,intensity:e.scorchIntensity,colorA:E(e.colorScorch),colorB:E(e.colorEmber),height:.012});for(let t=0;t<6;t++){let n=(t/6+Math.random()*.1)*xn,r=this.radius*C(.85,1);this._centrePoint(X),X.x+=Math.cos(n)*r,X.z+=Math.sin(n)*r,this.ctx.decals.spawn(P.ARC,X,{radius:e.arcRadius*C(1.1,1.7),life:e.arcLife*1.5,width:e.arcBranches,intensity:e.arcIntensity,colorA:E(e.colorEmber),colorB:E(e.colorArc)})}this._centrePoint(X),Y.position=X,Y.radius=this.radius*.35,Y.direction=Sn.set(0,1,0),Y.speed=e.sparkSpeed*1.9,Y.speedVariance=.85,Y.spread=1,Y.inherit=null,Y.anchor=null,Y.size=.2,Y.sizeVariance=.8,Y.life=e.sparkLifetime*1.4,Y.lifeVariance=.6,Y.spin=0,Y.tint=null,Y.time=n,this.sparks.emit(Math.round(e.burstSparks*t.particleCount),Y),Y.radius=this.radius*.6,Y.speed=e.debrisSpeed*1.7,Y.spread=.8,Y.size=.13,Y.life=e.debrisLifetime*1.3,Y.spin=10,this.debris.emit(Math.round(e.burstDebris*t.particleCount),Y),Y.speed=e.smokeSpeed*2,Y.spread=1,Y.size=1.4,Y.life=e.smokeLifetime*1.2,Y.spin=.5,this.smoke.emit(Math.round(40*t.particleCount),Y),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),24),this.ctx.flash.trigger(E(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.4*t.explosionIntensity}onFade(e,t){let n=b.snare;this._openTime+=e;let r=t<=1?1:1-T.inCubic(x(t-1));this._sync(r),this._centrePoint(this.position),this.position.y=this._state.height*x(n.lightHeight),this._fieldFx(e,r*(t<=1?1:.4)),this.ctx.shake.rumble(n.holdShake*r*b.global.cameraShake,e)}onDestroy(){this._filamentCount=1,this.geometry.instanceCount=1,this.field.visible=!1;for(let e of this.cageMaterials)e.uniforms.uFade.value=0;this.fieldMaterial.uniforms.uFade.value=0}dispose(){this.geometry.dispose(),this.fieldGeometry.dispose();for(let e of this.cageMaterials)e.dispose();this.fieldMaterial.dispose(),super.dispose()}};function wn(e,t){return Math.max(0,Math.min(t,Math.round(e)))}var Tn=`
  attribute float aSeed;
  attribute float aBirth;
  attribute float aGrow;
  attribute float aShatter;

  varying vec3  vLocal;
  varying vec3  vWorld;
  varying vec3  vNormalW;
  varying vec3  vView;
  varying vec3  vAxis;
  varying float vSeed;
  varying float vBirth;
  varying float vGrow;
  varying float vShatter;

  void main() {
    vLocal = position;
    vSeed = aSeed;
    vBirth = aBirth;
    vGrow = aGrow;
    vShatter = aShatter;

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
`,En=`
  uniform float uTime;
  uniform sampler2D uEnvMap;
  uniform vec3  uSunDir;

  uniform vec3  uColorGlass;
  uniform vec3  uColorEdge;
  uniform vec3  uColorPrismA;
  uniform vec3  uColorPrismB;
  uniform vec3  uColorCore;
  uniform vec3  uColorTip;

  uniform float uBody;
  uniform float uEdgePower;
  uniform float uEdgeGain;
  uniform float uDispersion;
  uniform float uPipe;
  uniform float uTipBias;
  uniform float uBands;
  uniform float uPulseSpeed;
  uniform float uTipStart;
  uniform float uTipGlow;
  uniform float uStria;
  uniform float uStriaScale;
  uniform float uEnvIntensity;
  uniform float uSpecular;
  uniform float uBirthGlow;

  uniform float uFrontRough;
  uniform float uFrontWidth;
  uniform float uFrontGlow;
  uniform float uShatterScale;
  uniform float uShatterEdge;
  uniform float uShatterGlow;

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
  varying float vShatter;

  ${k}

  #define TAU 6.28318530718

  vec2 equirectUv(vec3 dir) {
    return vec2(atan(dir.z, dir.x) * 0.15915494 + 0.5,
                asin(clamp(dir.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vView);
    // Double-sided: the far wall of a blade is half of what you see through the
    // near one, and its normal has to be flipped or it shades inside out.
    if (dot(N, V) < 0.0) N = -N;

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float h = clamp(vLocal.y, 0.0, 1.0);

    /* ---- the freeze front: everything above it does not exist yet ---- */
    // The roughness is added back on before the noise is taken off again, so a
    // fully grown blade (aGrow = 1) can never cut into itself.
    float ragged = snoise01(vLocal * 5.0 + vSeed * 7.0) * uFrontRough;
    float front  = vGrow * (1.0 + uFrontRough) - ragged;
    if (h > front) discard;
    float freezing = smoothstep(front - uFrontWidth, front, h) *
                     (1.0 - smoothstep(0.985, 1.0, vGrow));

    /* ---- the shatter: plates and wedges leaving one at a time ---- */
    // Two structures averaged. The voronoi half breaks the body into chunks that
    // ignore the geometry; the facet half takes whole flat faces away, which is
    // what actually happens to a crystal.
    float breaking = 0.0;
    if (vShatter > 0.001) {
      vec2 cell = voronoi2(vLocal.xz * uShatterScale + vLocal.y * 4.0 + vSeed * 13.0);
      float facet = hash13(floor(N * 6.0) + vSeed * 3.0);
      float chunk = 0.55 * cell.y + 0.45 * facet;
      if (chunk < vShatter) discard;
      breaking = smoothstep(vShatter + uShatterEdge, vShatter, chunk);
    }

    /* ---- the dispersive edge ---- */
    vec3 fres = pow(
      vec3(1.0 - ndv),
      vec3(uEdgePower * (1.0 - uDispersion * 0.4), uEdgePower, uEdgePower * (1.0 + uDispersion * 0.55))
    );
    // Each facet takes its own place in the split, so neighbouring faces on one
    // blade do not all fringe the same colour.
    vec3 prism = mix(uColorPrismA, uColorPrismB, hash13(floor(N * 7.0) + vSeed * 5.0));

    /* ---- light piped up the blade to the point ---- */
    float along = 1.0 - abs(dot(N, vAxis)); // the long faces, not the caps
    float pipe = along * pow(h, uTipBias);
    float band = 0.5 + 0.5 * sin((h * uBands - uTime * uPulseSpeed) * TAU + vSeed * 5.0);
    pipe *= mix(0.6, 1.0, band * band);
    float tip = smoothstep(uTipStart, 1.0, h);

    /* ---- flow lines running its length ---- */
    float stria = ridged(vec3(vLocal.xz * uStriaScale, vLocal.y * uStriaScale * 0.3 + vSeed * 9.0), 4);
    stria = smoothstep(0.7, 0.97, stria) * along;

    /* ---- the room it is standing in ---- */
    vec3 refl = reflect(-V, N);
    vec3 env = texture2D(uEnvMap, equirectUv(refl)).rgb * uEnvIntensity;
    float sun = pow(max(dot(refl, -uSunDir), 0.0), 90.0) * uSpecular;

    vec3 color = uColorGlass * uBody * (0.25 + 0.75 * ndv);
    color += prism * fres * uEdgeGain;
    color += uColorEdge * fres.g * fres.g * uEdgeGain * 0.5;
    color += uColorCore * pipe * uPipe;
    color += uColorEdge * stria * uStria;
    color += uColorTip * tip * uTipGlow;
    color += env * (0.35 + 0.65 * fres.g) + uColorEdge * sun;
    color += uColorEdge * freezing * uFrontGlow;
    color += uColorCore * breaking * uShatterGlow;
    color += uColorCore * vBirth * uBirthGlow;
    color *= uGlow;

    // Compress the stacked glints together to preserve the ice tint.
    color /= 1.0 + 0.32 * max(color.r, max(color.g, color.b));
    color *= 0.49 + 0.43 * clamp(fres.g + stria + tip, 0.0, 1.0);

    // Glass: thin and clear through the body, solid at the silhouette, the tip
    // and any edge that is currently freezing or breaking.
    float alpha = uBody * 0.4 + fres.g * 1.25 + pipe * 0.45 + stria * 0.3 +
                  tip * 0.55 + freezing + breaking;
    alpha = clamp(alpha, 0.0, 1.0) * uOpacity;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`;function Dn(){let e=new a({transparent:!0,depthWrite:!0,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:{uTime:A.uTime,uEnvMap:A.uEnvMap,uGlobalGlow:A.uGlobalGlow,uSunDir:{value:new s(0,-1,0)},uColorGlass:{value:new o},uColorEdge:{value:new o},uColorPrismA:{value:new o},uColorPrismB:{value:new o},uColorCore:{value:new o},uColorTip:{value:new o},uBody:{value:.55},uEdgePower:{value:2.2},uEdgeGain:{value:1.6},uDispersion:{value:.6},uPipe:{value:1.5},uTipBias:{value:1.6},uBands:{value:1.4},uPulseSpeed:{value:.6},uTipStart:{value:.62},uTipGlow:{value:1.4},uStria:{value:.7},uStriaScale:{value:6},uEnvIntensity:{value:.6},uSpecular:{value:2},uBirthGlow:{value:2.2},uFrontRough:{value:.35},uFrontWidth:{value:.12},uFrontGlow:{value:2.6},uShatterScale:{value:7},uShatterEdge:{value:.08},uShatterGlow:{value:3},uGlow:{value:1},uOpacity:{value:1}},vertexShader:Tn,fragmentShader:En}),t=e.uniforms;return e.userData.sync=()=>{let e=b.glacier,n=b.global,r=b.environment;t.uColorGlass.value.copy(E(e.colorGlass)),t.uColorEdge.value.copy(E(e.colorEdge)),t.uColorPrismA.value.copy(E(e.colorPrismA)),t.uColorPrismB.value.copy(E(e.colorPrismB)),t.uColorCore.value.copy(E(e.colorCore)),t.uColorTip.value.copy(E(e.colorTip)),t.uBody.value=e.body,t.uEdgePower.value=e.edgePower,t.uEdgeGain.value=e.edgeGain*n.fresnel,t.uDispersion.value=e.dispersion,t.uPipe.value=e.pipe*n.shaderIntensity,t.uTipBias.value=e.tipBias,t.uBands.value=e.bands,t.uPulseSpeed.value=e.pulseSpeed*n.noiseSpeed,t.uTipStart.value=e.tipStart,t.uTipGlow.value=e.tipGlow,t.uStria.value=e.stria*n.shaderIntensity,t.uStriaScale.value=e.striaScale*n.noiseFrequency,t.uEnvIntensity.value=e.envIntensity,t.uSpecular.value=e.specular,t.uBirthGlow.value=e.birthGlow,t.uFrontRough.value=e.frontRough*n.noiseStrength,t.uFrontWidth.value=e.frontWidth,t.uFrontGlow.value=e.frontGlow,t.uShatterScale.value=e.shatterScale*n.noiseFrequency,t.uShatterEdge.value=e.shatterEdge,t.uShatterGlow.value=e.shatterGlow,t.uGlow.value=e.glow*n.glow,t.uOpacity.value=e.opacity*n.opacity;let i=Math.cos(r.sunElevation);t.uSunDir.value.set(-Math.cos(r.sunAzimuth)*i,-Math.sin(r.sunElevation),-Math.sin(r.sunAzimuth)*i).normalize()},e.userData.sync(),e}var On=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,kn=`
  uniform float uTime;
  uniform float uQuadSize;    // metres the quad covers, edge to edge
  uniform float uRadius;      // footprint radius, metres
  uniform float uBoundary;    // thickness of the band that is the edge
  uniform float uBoundaryGlow;
  uniform float uFill;
  uniform float uFalloff;
  uniform float uPlates;
  uniform float uPlateScale;
  uniform float uSeam;
  uniform float uFingers;
  uniform float uFingerScale;
  uniform float uWarp;
  uniform float uCrawl;
  uniform float uRings;
  uniform float uRingSpeed;
  uniform float uSweep;
  uniform float uSweepSpeed;
  uniform float uCore;
  uniform float uCoreSize;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uFreeze;      // 0..1 — how far the sheet has spread
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorField;
  uniform vec3  uColorEdge;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${k}
  ${Pe}

  #define TAU 6.28318530718

  void main() {
    /* ---- uv → metres, measured from the centre of the footprint ---- */
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float d = length(p);

    float outer = uRadius + uBoundary * 0.4;
    float inner = max(0.01, uRadius - uBoundary * 0.6);

    float aa = fwidth(d) + 0.02;
    if (d > outer + aa * 4.0) discard;

    /* ---- how far the ice has actually got ---- */
    // The front is dragged out of round by an angular lookup — the one place an
    // angular function is the right tool, because this *is* a boundary.
    vec2  bearing = d > 1e-4 ? p / d : vec2(1.0, 0.0);
    float fingers = 0.78 + 0.3 * snoise(vec3(bearing * 3.1, uSeed * 6.0));
    float reach   = uFreeze * outer * fingers;
    float frozen  = smoothstep(reach, reach - uBoundary * 1.6, d);
    if (frozen < 0.004) discard;

    float band = smoothstep(outer + aa, outer - aa, d) * smoothstep(inner - aa, inner + aa, d);
    float interior = smoothstep(inner + aa, inner - aa, d);
    float radial = clamp(d / inner, 0.0, 1.0);

    /* ---- the sheet: plates, and the rime piled in their seams ---- */
    vec2  cell  = voronoi2(p * uPlateScale + uSeed * 20.0);
    float seams = smoothstep(0.28, 0.02, cell.x) * uSeam;
    float plate = mix(0.55, 1.0, cell.y) * uPlates;

    /* ---- frost fingers crawling over it ---- */
    float warp = fbm3(vec3(p * 0.5, uTime * 0.12 + uSeed)) * uWarp;
    float fil  = ridged(vec3(p * uFingerScale + warp, uSeed * 11.0 + uTime * uCrawl), 4);
    float frost = smoothstep(0.66, 0.95, fil) * uFingers * (0.35 + 0.65 * radial);

    /* ---- pressure rings, travelling inward toward the spire ---- */
    float ring = 0.5 + 0.5 * cos((radial * uRings + uTime * uRingSpeed) * TAU);
    ring = pow(ring, 8.0) * interior;

    /* ---- a slow cold sweep, so a standing field is never quite still ---- */
    float ang = atan(p.y, p.x) / TAU + 0.5;
    float sweepPhase = fract(ang - uTime * uSweepSpeed);
    float sweep = pow(1.0 - sweepPhase, 6.0) * smoothstep(0.0, 0.05, sweepPhase) * uSweep * interior;

    /* ---- the pool the spire stands in ---- */
    float core = smoothstep(uCoreSize * uRadius, 0.0, d) * uCore;

    float breathe = 1.0 + uPulse * sin(uTime * uPulseSpeed * TAU);
    float wash  = interior * pow(radial, uFalloff) * uFill * plate;
    float body  = (wash + frost * 0.8) * breathe;
    float lines = (band * uBoundaryGlow + seams * interior * 0.9 + ring * 0.4 + sweep + core) * breathe;

    float alpha = clamp(body + lines, 0.0, 1.0) * frozen * uFade * uOpacity;
    if (alpha < 0.004) discard;

    vec3 color = uColorField * body + uColorEdge * lines;
    // The advancing lip is still freezing, so it stays lit while it travels.
    color += uColorEdge * smoothstep(uBoundary * 1.2, 0.0, abs(d - reach)) * 0.9 *
             step(0.02, uFreeze) * step(uFreeze, 0.985);

    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`;function An(){let e=new a({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uQuadSize:{value:12},uRadius:{value:4.6},uBoundary:{value:.4},uBoundaryGlow:{value:2.4},uFill:{value:.26},uFalloff:{value:1.4},uPlates:{value:1},uPlateScale:{value:2.2},uSeam:{value:.8},uFingers:{value:.9},uFingerScale:{value:1.6},uWarp:{value:.5},uCrawl:{value:.12},uRings:{value:2.6},uRingSpeed:{value:-.5},uSweep:{value:.4},uSweepSpeed:{value:.12},uCore:{value:1},uCoreSize:{value:.2},uPulse:{value:.18},uPulseSpeed:{value:1.6},uFreeze:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uColorField:{value:new o(.66,.9,1)},uColorEdge:{value:new o(1,1,1)}}),vertexShader:On,fragmentShader:kn});return e.userData.sync=t=>{let n=b.glacier,r=b.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uFreeze.value=t.freeze,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uBoundary.value=n.fieldBoundary,i.uBoundaryGlow.value=n.fieldBoundaryGlow,i.uFill.value=n.fieldFill,i.uFalloff.value=n.fieldFalloff,i.uPlates.value=n.fieldPlates,i.uPlateScale.value=n.fieldPlateScale*r.noiseFrequency,i.uSeam.value=n.fieldSeam*r.shaderIntensity,i.uFingers.value=n.fieldFingers*r.shaderIntensity,i.uFingerScale.value=n.fieldFingerScale*r.noiseFrequency,i.uWarp.value=n.fieldWarp*r.noiseStrength,i.uCrawl.value=n.fieldCrawl*r.noiseSpeed,i.uRings.value=n.fieldRings,i.uRingSpeed.value=n.fieldRingSpeed,i.uSweep.value=n.fieldSweep,i.uSweepSpeed.value=n.fieldSweepSpeed,i.uCore.value=n.fieldCore,i.uCoreSize.value=n.fieldCoreSize,i.uPulse.value=n.fieldPulse,i.uPulseSpeed.value=n.fieldPulseSpeed,i.uOpacity.value=n.fieldOpacity*r.opacity,i.uColorField.value.copy(E(n.colorField)),i.uColorEdge.value.copy(E(n.colorFieldEdge))},e}var jn=`
  uniform float uTime;
  uniform float uFlare;
  uniform float uBillow;
  uniform float uScale;
  uniform float uFlow;
  uniform float uSeed;

  varying vec2  vUv;
  varying vec3  vWorld;
  varying float vViewZ;

  ${k}

  void main() {
    vUv = uv;

    vec3 pos = position;
    vec2 outward = normalize(pos.xz + vec2(1e-5));

    // Cold air spills *outward* as it falls off the rim, so the curtain leans
    // out with height rather than standing straight up.
    pos.xz *= 1.0 + uFlare * pow(clamp(uv.y, 0.0, 1.0), 1.6);

    // Metre-scale lobes, so the silhouette bulges and pinches around the ring.
    float lobe = snoise(vec3(outward * uScale * 1.4, uTime * uFlow * 0.35 + uSeed));
    pos.xz += outward * lobe * uBillow * (0.25 + 0.75 * uv.y);

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorld = world.xyz;

    vec4 mv = viewMatrix * world;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Mn=`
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
  uniform float uGlobalGlow;

  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec2  vUv;
  varying vec3  vWorld;
  varying float vViewZ;

  ${k}
  ${Pe}

  void main() {
    float up = clamp(vUv.y, 0.0, 1.0);

    // Sampled in world space so the curtain does not swim when the ring is
    // re-scaled, and squashed on Y so the structures are falls rather than
    // clouds.
    vec3 sp = vec3(vWorld.xz * uScale, vWorld.y * uScale * uStretch + uTime * uFlow + uSeed * 7.0);
    float fil = ridged(sp, 4);

    // Erode harder with height: the top of the curtain is mostly gaps.
    float threshold = mix(0.52, 0.95, up * uErode);
    float veil = smoothstep(threshold, threshold + 0.22, fil);

    // Weighted to the floor, and pinched off right at it so the curtain does not
    // end in a hard line where it meets the ground.
    float profile = pow(1.0 - up, uFalloff) * smoothstep(0.0, 0.08, up);

    float alpha = veil * profile * uFade * uOpacity;
    if (alpha < 0.004) discard;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    vec3 color = mix(uColorVeil, uColorCrest, clamp(veil * 1.3 * (1.0 - up), 0.0, 1.0));
    gl_FragColor = vec4(color * uGlobalGlow, clamp(alpha, 0.0, 1.0));
  }
`;function Nn(){let e=new a({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uFlare:{value:.35},uBillow:{value:.22},uScale:{value:1.4},uStretch:{value:.55},uFlow:{value:.35},uErode:{value:.55},uFalloff:{value:1.8},uSoftFade:{value:.8},uSeed:{value:0},uFade:{value:1},uOpacity:{value:.55},uColorVeil:{value:new o(.55,.82,1)},uColorCrest:{value:new o(1,1,1)}}),vertexShader:jn,fragmentShader:Mn});return e.userData.sync=t=>{let n=b.glacier,r=b.global,i=e.uniforms;i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uFlare.value=n.veilFlare,i.uBillow.value=n.veilBillow*r.noiseStrength,i.uScale.value=n.veilScale*r.noiseFrequency,i.uStretch.value=n.veilStretch,i.uFlow.value=n.veilFlow*r.noiseSpeed,i.uErode.value=n.veilErode,i.uFalloff.value=n.veilFalloff,i.uSoftFade.value=n.veilSoftFade,i.uOpacity.value=n.veil*r.opacity,i.uColorVeil.value.copy(E(n.colorVeil)),i.uColorCrest.value.copy(E(n.colorVeilCrest))},e}var Pn=320,Fn=3,In=Math.ceil(Pn/Fn),Ln=Math.PI*2,Z=Object.freeze({RING:0,SKIRT:1,CORE:2}),Q={},$=new s,Rn=new s,zn=new s,Bn=new s,Vn=new s(0,1,0),Hn=new l,Un=new ne,Wn=new ne;function Gn(e,t){let n=e-t;return Math.atan2(Math.sin(n),Math.cos(n))}var Kn={ice:it,thunder:mt,meteor:Bt,beam:an,snare:Cn,glacier:class extends xe{constructor(e){super(`glacier`,e)}createShaders(){let e=this.ctx.environment;this.material=Dn(e),this._shapeKey=``,this.meshes=[],this.seedAttributes=[],this.birthAttributes=[],this.growAttributes=[],this.shatterAttributes=[];for(let e=0;e<Fn;e++){let t=this._buildGeometry(e),n=new m(new Float32Array(In),1),r=new m(new Float32Array(In),1),i=new m(new Float32Array(In),1),a=new m(new Float32Array(In),1);for(let e=0;e<In;e++)n.array[e]=Math.random()*10;t.setAttribute(`aSeed`,n),t.setAttribute(`aBirth`,r),t.setAttribute(`aGrow`,i),t.setAttribute(`aShatter`,a);let o=new u(t,this.material,In);o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1,o.count=0,o.layers.set(D.WORLD),o.renderOrder=2,this.group.add(o),this.meshes.push(o),this.seedAttributes.push(n),this.birthAttributes.push(r),this.growAttributes.push(i),this.shatterAttributes.push(a)}this.fieldGeometry=new h(1,1,1,1).rotateX(-Math.PI/2),this.fieldMaterial=An(),this.field=new r(this.fieldGeometry,this.fieldMaterial),this.field.name=`FrostField`,this.field.layers.set(D.VFX),this.field.renderOrder=7,this.field.frustumCulled=!1,this.field.visible=!1,this.group.add(this.field),this.veilGeometry=new t(1,1,1,72,12,!0),this.veilMaterial=Nn(),this.veil=new r(this.veilGeometry,this.veilMaterial),this.veil.name=`FrostVeil`,this.veil.layers.set(D.VFX),this.veil.renderOrder=9,this.veil.frustumCulled=!1,this.veil.visible=!1,this.group.add(this.veil),this.records=[];for(let e=0;e<Pn;e++)this.records.push({role:Z.SKIRT,angle:0,radial:0,late:!1,rubble:!1,heightJitter:0,radiusJitter:0,leanJitter:0,fanJitter:0,yaw:0,stagger:0,eruptTime:-1,breached:!1,crumbled:!1});this._activeCount=0,this._drawn=0,this._seed=0,this._openTime=0,this._entryAngle=0,this._frostDistance=0,this._state={centre:new s},this._fieldState={radius:1,quadSize:1,freeze:0,fade:1,seed:0},this._veilState={fade:1,seed:0}}_buildGeometry(e){let t=b.glacier;return Ee({seed:3.9+e*17.3,sides:t.facets,taper:t.taper,roughness:t.roughness,bend:t.bend})}_syncGeometry(){let e=b.glacier,t=`${Math.round(e.facets)}|${e.taper.toFixed(3)}|${e.roughness.toFixed(3)}|${e.bend.toFixed(3)}`;if(t!==this._shapeKey){this._shapeKey=t;for(let e=0;e<Fn;e++){let t=this.meshes[e],n=t.geometry,r=this._buildGeometry(e);r.setAttribute(`aSeed`,this.seedAttributes[e]),r.setAttribute(`aBirth`,this.birthAttributes[e]),r.setAttribute(`aGrow`,this.growAttributes[e]),r.setAttribute(`aShatter`,this.shatterAttributes[e]),t.geometry=r,n.dispose()}}}createParticles(){let e=this.ctx.particles;this.mist=e.get(`glacier.mist`,{capacity:3600,shape:M.SMOKE,additive:!1,curl:!0,softFade:1.2}),this.mist.uniforms.uDrag.value=2.1,this.mist.uniforms.uEndSize.value=3.6,this.mist.uniforms.uSizeIn.value=.1,this.mist.uniforms.uFadeIn.value=.14,this.mist.uniforms.uFadeOut.value=.28,this.shards=e.get(`glacier.shards`,{capacity:3e3,shape:M.CHIP,additive:!1,lit:!0,softFade:.25}),this.shards.uniforms.uDrag.value=.2,this.shards.uniforms.uEndSize.value=.8,this.shards.uniforms.uFadeOut.value=.74,this.glitter=e.get(`glacier.glitter`,{capacity:3e3,shape:M.SOFT,additive:!0,curl:!0,softFade:.4}),this.glitter.uniforms.uDrag.value=1.1,this.glitter.uniforms.uEndSize.value=.18,this.glitter.uniforms.uSizeIn.value=.05,this.glitter.uniforms.uFadeIn.value=.06,this.glitter.uniforms.uFadeOut.value=.35,this.snow=e.get(`glacier.snow`,{capacity:2600,shape:M.SOFT,additive:!0,curl:!0,softFade:.5}),this.snow.uniforms.uDrag.value=1.6,this.snow.uniforms.uEndSize.value=.5,this.snow.uniforms.uSizeIn.value=.08,this.snow.uniforms.uFadeIn.value=.12,this.snow.uniforms.uFadeOut.value=.5,this.mistEmitter=new N,this.glitterEmitter=new N,this.snowEmitter=new N,this.rimeEmitter=new N,this.vapourEmitter=new N,this.ringEmitter=new N}get instanceCount(){return this._drawn}get impactDuration(){return Math.max(.2,b.glacier.lifetime*b.global.lifetime)}get fadeDuration(){let e=b.glacier;return Math.max(.2,e.shatterDelay+e.shatterStagger+e.sinkTime)}get radius(){return Math.max(.05,b.glacier.zoneRadius)}_centrePoint(e){return this.pointAt(1,e).setY(0)}_handPoint(e){let t=b.glacier;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_openAmount(){let e=Math.max(.02,b.glacier.snapTime);return T.outCubic(x(this._openTime/e))}_thawAmount(){if(this.phase!==O.FADE)return 0;let e=b.glacier.shatterDelay*.35;return x((this.fadeTime-e)/Math.max(.05,this.fadeDuration-e))}_spikePosition(e,t,n){let r=this._state.centre,i=this.radius,a;return a=e.role===Z.RING?i*(t.ringSeat+e.radial*t.ringScatter):e.role===Z.CORE?i*t.coreSpread*e.radial:i*(t.skirtSeat+e.radial**+t.skirtBias*t.skirtBand),n.set(r.x+Math.cos(e.angle)*a,0,r.z+Math.sin(e.angle)*a)}_spikeHeight(e,t,n){let r;if(e.role===Z.RING){let n=Math.sin(e.angle*3+this._seed)*.62+Math.sin(e.angle*5-this._seed*2.1)*.38;r=t.ringHeight*(1+t.ringWave*n)}else r=e.role===Z.CORE?t.coreHeight*S(1,.55,e.radial):t.skirtHeight*S(.55,1.2,1-Math.abs(e.radial-.5)*2);return r*=1+e.heightJitter*t.heightJitter*n.randomness,e.rubble&&(r*=t.rubbleScale),Math.max(.02,r)}_spikeRadius(e,t,n){let r=e.role===Z.RING?1:e.role===Z.CORE?1.35:.85,i=1+e.radiusJitter*t.radiusJitter*n.randomness;return Math.max(.01,t.radius*r*i*(e.rubble?1.3:1))}_spikeLean(e,t,n){return(e.role===Z.RING?t.ringLean:e.role===Z.CORE?t.coreLean:t.skirtLean)*(1+e.leanJitter*t.leanJitter*n.randomness)}onSpawn(){let e=b.glacier;this.mistEmitter.reset(),this.glitterEmitter.reset(),this.snowEmitter.reset(),this.rimeEmitter.reset(),this.vapourEmitter.reset(),this.ringEmitter.reset(),this._frostDistance=0,this._openTime=0,this._seed=Math.random()*100,this._entryAngle=Math.atan2(-this.direction.z,-this.direction.x);let t=Math.min(Pn,Math.max(1,Math.round(e.spikeCount*e.density))),n=Math.round(t*x(e.ringShare)),r=Math.round(t*x(e.coreShare)),i=Math.round(t*x(e.lateShare));this._activeCount=t;for(let a=0;a<t;a++){let o=this.records[a];o.eruptTime=-1,o.breached=!1,o.crumbled=!1,o.yaw=Math.random()*Ln,o.stagger=Math.random(),o.heightJitter=C(-1,1),o.radiusJitter=C(-1,1),o.leanJitter=C(-1,1),o.fanJitter=C(-1,1),a<n?(o.role=Z.RING,o.angle=(a+C(-.4,.4))/Math.max(1,n)*Ln,o.radial=C(-1,1),o.rubble=Math.random()<e.rubble*.35):a<n+r?(o.role=Z.CORE,o.angle=Math.random()*Ln,o.radial=Math.sqrt(Math.random()),o.rubble=!1):(o.role=Z.SKIRT,o.angle=Math.random()*Ln,o.radial=Math.random(),o.rubble=Math.random()<e.rubble),o.late=o.role===Z.SKIRT&&a>=t-i}for(let e=t;e<Pn;e++)this.records[e].eruptTime=-1;for(let e=0;e<Fn;e++)this.meshes[e].count=0;this._drawn=0,this.field.visible=!1,this.veil.visible=!1,this._sync(1),this._muzzleFx()}_scheduleEruption(){let e=b.glacier,t=Math.max(.2,e.lifetime*b.global.lifetime);for(let n=0;n<this._activeCount;n++){let r=this.records[n],i;i=r.late?t*(.12+r.stagger*x(e.bloomSpread)):r.role===Z.RING?Math.abs(Gn(r.angle,this._entryAngle))/Math.PI*e.sweepTime+r.stagger*e.stagger:r.role===Z.CORE?e.coreDelay+r.stagger*e.stagger:e.skirtDelay+r.radial*e.skirtWave+r.stagger*e.stagger,r.eruptTime=this.age+i}}_emergence(e,t){if(e.eruptTime<0)return-1;let n=this.age-e.eruptTime;if(n<0)return-1;let r=Math.max(.02,t.riseTime),i=T.outQuint(x(n/r));if(n<=r)return i;let a=n-r,o=Math.sin(a*14)*Math.exp(-a/Math.max(.05,t.settle));return 1+t.riseOvershoot*o}_growth(e,t){return e.eruptTime<0?0:x((this.age-e.eruptTime)/Math.max(.02,t.riseTime*.85))}_shatterAmount(e,t){if(this.phase!==O.FADE)return 0;let n=t.shatterDelay+e.stagger*t.shatterStagger;return x((this.fadeTime-n)/Math.max(.05,t.sinkTime))}_updateSpikes(){let e=b.glacier,t=b.global,n=Math.max(.02,e.birthFade),r=[0,0,0];for(let i=0;i<this._activeCount;i++){let a=this.records[i],o=i%Fn,s=i/Fn|0,c=this._emergence(a,e);if(c<0){Hn.position.set(0,-999,0),Hn.quaternion.identity(),Hn.scale.setScalar(1e-4),Hn.updateMatrix(),this.meshes[o].setMatrixAt(s,Hn.matrix),this.birthAttributes[o].array[s]=0,this.growAttributes[o].array[s]=0,this.shatterAttributes[o].array[s]=0,r[o]=Math.max(r[o],s+1);continue}let l=this._spikeHeight(a,e,t),u=this._spikeRadius(a,e,t),d=this._shatterAmount(a,e);!a.breached&&c>.22&&(a.breached=!0,this._breachFx(a,e,t,u)),!a.crumbled&&d>.12&&(a.crumbled=!0,this._crumbleFx(a,e,t,u,l));let f=a.angle+a.fanJitter*e.fan;zn.set(Math.cos(f),0,Math.sin(f)),zn.lengthSq()<1e-6&&zn.copy(this.direction),zn.normalize(),Bn.crossVectors(Vn,zn).normalize(),Wn.setFromAxisAngle(Bn,this._spikeLean(a,e,t)),Un.setFromAxisAngle(Vn,a.yaw*e.twist),Wn.multiply(Un);let p=Math.min(1,c);this._spikePosition(a,e,Hn.position),Hn.position.y=(c-1)*l*.9,d>0&&(Hn.position.y-=T.inCubic(d)*(l*.45+u+.3)),Hn.quaternion.copy(Wn),Hn.scale.set(u,l,u).multiplyScalar(S(.86,1,p)),Hn.updateMatrix(),this.meshes[o].setMatrixAt(s,Hn.matrix),this.birthAttributes[o].array[s]=x(1-(this.age-a.eruptTime)/n),this.growAttributes[o].array[s]=this._growth(a,e),this.shatterAttributes[o].array[s]=d,r[o]=Math.max(r[o],s+1)}this._drawn=0;for(let e=0;e<Fn;e++)this.meshes[e].count=r[e],this.meshes[e].instanceMatrix.needsUpdate=!0,this.birthAttributes[e].needsUpdate=!0,this.growAttributes[e].needsUpdate=!0,this.shatterAttributes[e].needsUpdate=!0,this._drawn+=r[e]}_sync(e){let t=b.glacier,n=b.global,r=this.phase===O.TRAVEL;this._centrePoint(this._state.centre),this._syncGeometry(),this.material.userData.sync();let i=this._state.centre,a=this.radius,o=r?0:this._openAmount(),s=this._thawAmount(),c=o*(1-s),l=this._fieldState;l.radius=a,l.quadSize=(a+t.fieldBoundary+.8)*2,l.freeze=c,l.fade=e,l.seed=this._seed,this.fieldMaterial.userData.sync(l),this.field.visible=!r&&c>.002&&e>.002,this.field.position.set(i.x,t.fieldHeight,i.z),this.field.scale.set(l.quadSize,1,l.quadSize);let u=Math.max(.05,t.veilHeight*T.outCubic(o)),d=this._veilState;d.fade=e*(1-s),d.seed=this._seed,this.veilMaterial.userData.sync(d),this.veil.visible=!r&&t.veil>.001&&o>.02&&d.fade>.004,this.veil.position.set(i.x,u*.5,i.z),this.veil.scale.set(a*t.veilRadius,u,a*t.veilRadius),this.veil.rotation.y=this._seed+this.age*t.veilSpin*Ln,this.mist.setGradient(E(t.colorMistA),E(t.colorMistB),E(t.colorMistC),E(t.colorMistD)),this.mist.uniforms.uGravity.value.set(0,t.mistRise,0),this.mist.uniforms.uSizeScale.value=t.mistSize*n.particleSize,this.mist.uniforms.uLifeScale.value=t.mistLifetime*.5*n.particleLifetime,this.mist.uniforms.uSpeedScale.value=t.mistSpeed*n.particleSpeed,this.mist.uniforms.uOpacity.value=t.mistOpacity*n.opacity,this.mist.uniforms.uTurbulence.value=t.mistTurbulence*n.turbulence,this.shards.setGradient(E(t.colorShardA),E(t.colorShardB),E(t.colorShardC),E(t.colorShardD)),this.shards.uniforms.uGravity.value.set(0,t.shardGravity,0),this.shards.uniforms.uSizeScale.value=t.shardSize*n.particleSize*7,this.shards.uniforms.uLifeScale.value=n.particleLifetime,this.shards.uniforms.uSpeedScale.value=n.particleSpeed,this.shards.uniforms.uOpacity.value=n.opacity,this.glitter.setGradient(E(t.colorGlitterA),E(t.colorGlitterB),E(t.colorGlitterC),E(t.colorGlitterD)),this.glitter.uniforms.uGravity.value.set(0,t.glitterRise,0),this.glitter.uniforms.uSizeScale.value=t.glitterSize*n.particleSize*7,this.glitter.uniforms.uLifeScale.value=t.glitterLifetime*.5*n.particleLifetime,this.glitter.uniforms.uSpeedScale.value=n.particleSpeed,this.glitter.uniforms.uOpacity.value=n.opacity,this.glitter.uniforms.uGlow.value=t.glitterGlow*n.glow,this.glitter.uniforms.uTurbulence.value=t.glitterTurbulence*n.turbulence,this.snow.setGradient(E(t.colorSnowA),E(t.colorSnowB),E(t.colorSnowC),E(t.colorSnowD)),this.snow.uniforms.uGravity.value.set(0,t.snowFall,0),this.snow.uniforms.uSizeScale.value=t.snowSize*n.particleSize*7,this.snow.uniforms.uLifeScale.value=t.snowLifetime*.5*n.particleLifetime,this.snow.uniforms.uSpeedScale.value=n.particleSpeed,this.snow.uniforms.uOpacity.value=n.opacity,this.snow.uniforms.uGlow.value=t.snowGlow*n.glow,this.snow.uniforms.uTurbulence.value=t.snowTurbulence*n.turbulence}_muzzleFx(){let e=b.glacier,t=b.global;this._handPoint($),this.ctx.bursts.spawn(F.FROST,$,{radius:e.muzzleSize*.25,endRadius:e.muzzleSize*t.explosionIntensity,life:.45,intensity:e.muzzleIntensity,opacity:.75,fresnel:1.4,displace:.5,colorA:E(e.colorBurstA),colorB:E(e.colorBurstB),colorC:E(e.colorBurstC)}),Q.position=$,Q.radius=.18,Q.direction=Rn.copy(this.direction).multiplyScalar(.6).setY(.4).normalize(),Q.speed=e.shardSpeed*.9,Q.speedVariance=.8,Q.spread=.85,Q.inherit=null,Q.anchor=null,Q.size=.12,Q.sizeVariance=.7,Q.life=e.shardLifetime*.8,Q.lifeVariance=.5,Q.spin=7,Q.tint=null,Q.time=A.uTime.value,this.shards.emit(Math.round(20*t.particleCount),Q),Q.speed=e.glitterSpeed*.8,Q.spread=.9,Q.size=.09,Q.life=e.glitterLifetime*.7,Q.spin=0,this.glitter.emit(Math.round(30*t.particleCount),Q),this.ctx.flash.trigger(E(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.5*t.explosionIntensity}_frontFx(e){let t=b.glacier,n=b.global,r=A.uTime.value,i=Math.round(this.mistEmitter.tick(e,t.mistRate*.5)*n.particleCount);i>0&&(Q.position=$.copy(this.position).setY(.12),Q.radius=.5,Q.direction=Rn.set(0,1,0),Q.speed=t.mistSpeed,Q.speedVariance=.7,Q.spread=1,Q.inherit=null,Q.anchor=null,Q.size=.7,Q.sizeVariance=.5,Q.life=t.mistLifetime*.8,Q.lifeVariance=.4,Q.spin=.5,Q.tint=null,Q.time=r,this.mist.emit(i,Q));let a=Math.round(this.glitterEmitter.tick(e,t.glitterRate*.4)*n.particleCount);a>0&&(Q.position=$.copy(this.position).setY(.3),Q.radius=.4,Q.direction=Rn.set(0,1,0),Q.speed=t.glitterSpeed,Q.speedVariance=.8,Q.spread=.85,Q.size=.08,Q.sizeVariance=.6,Q.life=t.glitterLifetime*.8,Q.lifeVariance=.5,Q.spin=0,Q.time=r,this.glitter.emit(a,Q));let o=1/Math.max(.05,t.trailFrostRate);for(;this.front-this._frostDistance>=o;){this._frostDistance+=o;let e=x(this._frostDistance/this.length);this.pointAt(e,$),$.x+=this.side.x*C(-.9,.9),$.z+=this.side.z*C(-.9,.9),this.ctx.decals.spawn(P.FROST,$,{radius:t.trailFrostRadius*C(.55,1.1),life:t.frostLife*.8,width:t.frostCrystals,intensity:t.frostIntensity,colorA:E(t.colorFrost),colorB:E(t.colorFrostEdge)})}}_breachFx(e,t,n,r){let i=A.uTime.value;this._spikePosition(e,t,$).setY(.08),Q.position=$,Q.radius=r*.9,Q.direction=Rn.set(Math.cos(e.angle)*.55,1,Math.sin(e.angle)*.55).normalize(),Q.speed=t.shardSpeed,Q.speedVariance=.7,Q.spread=.7,Q.inherit=null,Q.anchor=null,Q.size=.1,Q.sizeVariance=.7,Q.life=t.shardLifetime,Q.lifeVariance=.45,Q.spin=7,Q.tint=null,Q.time=i,this.shards.emit(Math.round(t.breachShards*n.particleCount),Q),Math.random()<.35&&(Q.speed=t.mistSpeed*.8,Q.spread=1,Q.size=.55,Q.sizeVariance=.5,Q.life=t.mistLifetime*.7,Q.spin=.5,this.mist.emit(Math.round(2*n.particleCount),Q)),e.role===Z.RING&&Math.random()<.5&&(this._spikePosition(e,t,$),this.ctx.decals.spawn(P.FROST,$,{radius:r*t.frostCollar*C(.7,1.3),life:t.frostLife,width:t.frostCrystals,intensity:t.frostIntensity*.9,colorA:E(t.colorFrost),colorB:E(t.colorFrostEdge)}))}_crumbleFx(e,t,n,r,i){let a=A.uTime.value;this._spikePosition(e,t,$).setY(i*.45),Q.position=$,Q.radius=r*1.1,Q.direction=Rn.set(Math.cos(e.angle)*.7,.7,Math.sin(e.angle)*.7).normalize(),Q.speed=t.shardSpeed*.75,Q.speedVariance=.85,Q.spread=.9,Q.inherit=null,Q.anchor=null,Q.size=.13,Q.sizeVariance=.8,Q.life=t.shardLifetime*1.2,Q.lifeVariance=.5,Q.spin=9,Q.tint=null,Q.time=a,this.shards.emit(Math.round(t.shatterShards*n.particleCount),Q),Math.random()<.5&&(Q.speed=t.glitterSpeed*.6,Q.spread=1,Q.size=.07,Q.life=t.glitterLifetime,Q.spin=0,this.glitter.emit(Math.round(6*n.particleCount),Q))}_fieldFx(e,t){let n=b.glacier,r=b.global,i=A.uTime.value,a=this._state.centre,o=this.radius,s=this._openAmount(),c=Math.round(this.mistEmitter.tick(e,n.mistRate*t)*r.particleCount);if(c>0){let e=Math.random()*Ln,t=o*C(.75,1.05);$.set(a.x+Math.cos(e)*t,C(.05,.5),a.z+Math.sin(e)*t),Q.position=$,Q.radius=o*.18,Q.direction=Rn.set(Math.cos(e),.18,Math.sin(e)).normalize(),Q.speed=n.mistSpeed,Q.speedVariance=.7,Q.spread=.6,Q.inherit=null,Q.anchor=null,Q.size=.85,Q.sizeVariance=.5,Q.life=n.mistLifetime,Q.lifeVariance=.4,Q.spin=.4,Q.tint=null,Q.time=i,this.mist.emit(c,Q)}let l=Math.round(this.glitterEmitter.tick(e,n.glitterRate*t)*r.particleCount);if(l>0){let e=Math.random()*Ln,t=o*Math.sqrt(Math.random());$.set(a.x+Math.cos(e)*t,C(.05,.6),a.z+Math.sin(e)*t),Q.position=$,Q.radius=o*.15,Q.direction=Rn.set(0,1,0),Q.speed=n.glitterSpeed,Q.speedVariance=.8,Q.spread=.8,Q.inherit=null,Q.anchor=null,Q.size=.08,Q.sizeVariance=.6,Q.life=n.glitterLifetime,Q.lifeVariance=.5,Q.spin=0,Q.tint=null,Q.time=i,this.glitter.emit(l,Q)}let u=Math.round(this.snowEmitter.tick(e,n.snowRate*t)*r.particleCount);if(u>0){let e=Math.random()*Ln,t=o*n.snowInset*Math.sqrt(Math.random());$.set(a.x+Math.cos(e)*t,n.ringHeight*n.snowHeight*s,a.z+Math.sin(e)*t),Q.position=$,Q.radius=o*.25,Q.direction=Rn.set(0,-1,0),Q.speed=n.snowSpeed,Q.speedVariance=.6,Q.spread=.5,Q.inherit=null,Q.anchor=null,Q.size=.07,Q.sizeVariance=.7,Q.life=n.snowLifetime,Q.lifeVariance=.45,Q.spin=0,Q.tint=null,Q.time=i,this.snow.emit(u,Q)}let d=this.rimeEmitter.tick(e,n.rimeRate*t);for(let e=0;e<d;e++){let e=Math.random()*Ln,t=o*C(.7,1.05);$.set(a.x+Math.cos(e)*t,0,a.z+Math.sin(e)*t),this.ctx.decals.spawn(P.FROST,$,{radius:n.rimeRadius*C(.7,1.3),life:n.frostLife,width:n.frostCrystals,intensity:n.frostIntensity,colorA:E(n.colorFrost),colorB:E(n.colorFrostEdge)})}let f=this.vapourEmitter.tick(e,n.vapourRate*t);for(let e=0;e<f;e++){let e=Math.random()*Ln;$.set(a.x+Math.cos(e)*o*C(.5,.95),n.ringHeight*C(.05,.3)*s,a.z+Math.sin(e)*o*C(.5,.95)),this.ctx.bursts.spawn(F.FROST,$,{radius:n.vapourSize*.3,endRadius:n.vapourSize*r.explosionIntensity,life:.75,intensity:n.vapourIntensity,opacity:.28,fresnel:1.8,displace:.55,squash:.5,colorA:E(n.colorBurstA),colorB:E(n.colorBurstB),colorC:E(n.colorBurstC)})}let p=this.ringEmitter.tick(e,n.ringRate*t);for(let e=0;e<p;e++)this.ctx.decals.spawn(P.SHOCKWAVE,a,{radius:o*1.08,life:.8,width:.05,intensity:.55,colorA:E(n.colorShockA),colorB:E(n.colorShockB)})}onTravel(e){this._sync(1),this._updateSpikes(),this.position.y=.35,this._frontFx(e),this.ctx.shake.rumble(b.glacier.rumble*b.global.cameraShake,e)}onImpact(){let e=b.glacier,t=b.global,n=A.uTime.value;this._openTime=0,this._scheduleEruption(),this._centrePoint($),$.y=.5,this.ctx.bursts.spawn(F.FROST,$,{radius:e.burstSize*.25,endRadius:e.burstSize*t.explosionIntensity,life:.9,intensity:e.burstIntensity,opacity:.8,fresnel:1.4,displace:.6,squash:.6,colorA:E(e.colorBurstA),colorB:E(e.colorBurstB),colorC:E(e.colorBurstC)}),this._centrePoint($),this.ctx.decals.spawn(P.SHOCKWAVE,$,{radius:e.shockRadius*t.explosionIntensity,life:.8,width:.05,intensity:1,colorA:E(e.colorShockA),colorB:E(e.colorShockB)}),this.ctx.decals.spawn(P.FROST,$,{radius:this.radius*e.frostSpread,life:e.frostLife*1.4,width:e.frostCrystals,intensity:e.frostIntensity,colorA:E(e.colorFrost),colorB:E(e.colorFrostEdge)}),this._centrePoint($).setY(.4),Q.position=$,Q.radius=this.radius*.5,Q.direction=Rn.set(0,1,0),Q.speed=e.shardSpeed*1.7,Q.speedVariance=.8,Q.spread=1,Q.inherit=null,Q.anchor=null,Q.size=.15,Q.sizeVariance=.8,Q.life=e.shardLifetime*1.3,Q.lifeVariance=.5,Q.spin=9,Q.tint=null,Q.time=n,this.shards.emit(Math.round(e.burstShards*t.particleCount),Q),Q.radius=this.radius*.8,Q.speed=e.mistSpeed*2.2,Q.spread=1,Q.size=1.3,Q.life=e.mistLifetime*1.3,Q.spin=.6,this.mist.emit(Math.round(e.burstMist*t.particleCount),Q),Q.radius=this.radius*.6,Q.speed=e.glitterSpeed*1.5,Q.spread=.9,Q.size=.1,Q.life=e.glitterLifetime*1.2,Q.spin=0,this.glitter.emit(Math.round(e.burstGlitter*t.particleCount),Q),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),21),this.ctx.flash.trigger(E(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.5*t.explosionIntensity}onFade(e,t){let n=b.glacier;this._openTime+=e;let r=t<=1?1:1-T.inQuad(x(t-1));this._sync(r),this._updateSpikes(),this._centrePoint(this.position),this.position.y=n.ringHeight*x(n.lightHeight)*this._openAmount(),this._fieldFx(e,r*(t<=1?1:.35)),this.ctx.shake.rumble(n.holdShake*r*b.global.cameraShake,e)}onDestroy(){this._activeCount=0,this._drawn=0;for(let e=0;e<Fn;e++)this.meshes[e].count=0;this.field.visible=!1,this.veil.visible=!1}dispose(){for(let e of this.meshes)e.geometry.dispose(),e.dispose();this.material.dispose(),this.fieldGeometry.dispose(),this.fieldMaterial.dispose(),this.veilGeometry.dispose(),this.veilMaterial.dispose(),super.dispose()}}},qn=4,Jn=class{constructor(e){this.ctx=e,this.active=[],this.selected=le[0],this.pools=new Map;for(let[e,t]of Object.entries(Kn))this.pools.set(e,new Ve(()=>{let e=new t(this.ctx);return this.ctx.scene.add(e.group),e.group.visible=!1,e}))}select(e){Kn[e]&&(this.selected=e)}get elements(){return le.filter(e=>Kn[e])}prewarm(e){let t=this.pools.get(e);if(!t)return[];let n=[];for(let e=0;e<qn;e++)n.push(t.acquire());for(let e of n)t.release(e);return n}cast(e,t,n,r=this.selected){if(!Kn[r])return null;if(this.active.length>=qn){let e=this.active.shift();e.destroy(),this.pools.get(e.element).release(e)}let i=this.pools.get(r).acquire();return i.spawn(e,t,n),this.active.push(i),i}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.update(e),n.isFinished&&(this.active.splice(t,1),n.destroy(),this.pools.get(n.element).release(n))}}clear(){for(let e of this.active)e.destroy(),this.pools.get(e.element).release(e);this.active.length=0}get focus(){for(let e=this.active.length-1;e>=0;e--)if(this.active[e].isActive)return this.active[e];return null}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.dispose());this.pools.clear()}},Yn=900,Xn=44,Zn=8,Qn=Math.PI*2,$n=.045,er=new l,tr=`
  uniform float uRadius;
  uniform float uWidth;
  uniform float uBranchFrac;
  uniform float uLenFrac;

  attribute vec3  aSide;
  attribute float aAcross;
  attribute float aDist;
  attribute float aJit;
  attribute float aWalk;
  attribute float aMaxWalk;
  attribute float aRank;

  varying float vAcross;
  varying float vDist;
  varying float vTaper;
  varying float vSel;

  void main() {
    // A branch survives while its rank sits under the density fraction; the main
    // arms are rank 0, so they can never be culled.
    float sel = step(aRank, uBranchFrac);
    // ... and is pinched to a point wherever the length slider currently ends.
    float taper = pow(clamp(1.0 - aWalk / (aMaxWalk * uLenFrac + 1e-4), 0.0, 1.0), 0.7);

    vAcross = aAcross;
    vDist = aDist;
    vTaper = taper;
    vSel = sel;

    // The network is baked in a unit disc; the reach is a live slider.
    vec3 centre = vec3(position.x * uRadius, position.y, position.z * uRadius);
    vec3 pos = centre + aSide * (uWidth * 0.5 * aAcross * aJit * taper * sel);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,nr=`
  uniform float uTime;
  uniform float uGrown;
  uniform float uHeat;
  uniform float uPulse;
  uniform float uFade;
  uniform float uGlobalGlow;
  uniform vec3  uColorSeam;
  uniform vec3  uColorRed;
  uniform vec3  uColorOrange;
  uniform vec3  uColorWhite;

  varying float vAcross;
  varying float vDist;
  varying float vTaper;
  varying float vSel;

  void main() {
    // The crack is only open behind the racing front.
    float openness = smoothstep(0.0, 0.08, uGrown - vDist);
    if (openness <= 0.001 || vSel < 0.5) discard;

    #if FISSURE_PASS == 0                       /* CORE */
      float centre = 1.0 - smoothstep(0.12, 1.0, abs(vAcross));
      float pulse = sin(vDist * 22.0 - uTime * uPulse * 2.6) * 0.28 + 0.72;
      float flicker = sin(uTime * 9.0 + vDist * 120.0) * 0.08 + 0.94;
      // A white flash rides the propagating crack front.
      float flash = (1.0 - smoothstep(0.0, 0.14, abs(uGrown - vDist))) * 1.6;

      float heat = centre * pulse * flicker * uHeat * (vTaper * 0.35 + 0.65) + flash;

      vec3 color = mix(uColorSeam, uColorRed, smoothstep(0.0, 0.55, heat));
      color = mix(color, uColorOrange, smoothstep(0.55, 1.15, heat));
      color = mix(color, uColorWhite, smoothstep(1.15, 2.1, heat));

      float edge = 1.0 - smoothstep(0.82, 1.0, abs(vAcross));
      float alpha = openness * edge * uFade;

    #else                                       /* UNDERGLOW */
      float falloff = pow(max(1.0 - abs(vAcross), 0.0), 1.6);
      float pulse = sin(vDist * 22.0 - uTime * uPulse * 2.6) * 0.22 + 0.78;
      float strength = falloff * pulse * uHeat * (vTaper * 0.5 + 0.5) * 0.34;
      vec3 color = uColorOrange * strength;
      float alpha = openness * uFade * clamp(strength * 2.2, 0.0, 1.0);
    #endif

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`,rr=Object.freeze({CORE:0,GLOW:1}),ir=class{constructor(){this.group=new g,this.group.name=`Fissure`;let e=Yn*2;this.positions=new Float32Array(e*3),this.sides=new Float32Array(e*3),this.across=new Float32Array(e),this.dists=new Float32Array(e),this.jitters=new Float32Array(e),this.walks=new Float32Array(e),this.maxWalks=new Float32Array(e),this.ranks=new Float32Array(e),this.indices=new Uint16Array(Yn*6);for(let t=0;t<e;t++)this.across[t]=t%2==0?-1:1;this.geometry=new ee;let t=(e,t)=>new f(e,t).setUsage(re);this.geometry.setAttribute(`position`,t(this.positions,3)),this.geometry.setAttribute(`aSide`,t(this.sides,3)),this.geometry.setAttribute(`aAcross`,t(this.across,1)),this.geometry.setAttribute(`aDist`,t(this.dists,1)),this.geometry.setAttribute(`aJit`,t(this.jitters,1)),this.geometry.setAttribute(`aWalk`,t(this.walks,1)),this.geometry.setAttribute(`aMaxWalk`,t(this.maxWalks,1)),this.geometry.setAttribute(`aRank`,t(this.ranks,1)),this.geometry.setIndex(new f(this.indices,1)),this.geometry.setDrawRange(0,0),this.geometry.boundingSphere=new i(new s,1e4),this.materials=[],this.meshes=[];for(let e of[rr.GLOW,rr.CORE]){let t=new a({defines:{FISSURE_PASS:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uRadius:{value:3},uWidth:{value:.12},uBranchFrac:{value:.7},uLenFrac:{value:.8},uGrown:{value:0},uHeat:{value:1.4},uPulse:{value:1},uFade:{value:1},uColorSeam:{value:new o(.02,.004,.002)},uColorRed:{value:new o(1.1,.1,.01)},uColorOrange:{value:new o(2.6,.85,.1)},uColorWhite:{value:new o(4.6,3.6,2.4)}}),vertexShader:tr,fragmentShader:nr}),n=new r(this.geometry,t);n.frustumCulled=!1,n.layers.set(D.VFX),n.renderOrder=e===rr.GLOW?7:9,this.group.add(n),this.materials.push(t),this.meshes.push(n)}this.lipGeometry=Ae({seed:4.2,detail:1,lumpiness:.34,cuts:3,cutDepth:.16,craters:2}),this.lipMaterial=new y({color:5656662,roughness:.95,metalness:.02,flatShading:!0}),this.lips=new u(this.lipGeometry,this.lipMaterial,Xn),this.lips.castShadow=!0,this.lips.receiveShadow=!0,this.lips.frustumCulled=!1,this.lips.count=0,this.lips.layers.set(D.WORLD),this.group.add(this.lips),this.lipRecords=[];for(let e=0;e<Xn;e++)this.lipRecords.push({x:0,z:0,sideX:0,sideZ:0,yaw:0,dist:0,size:0,flat:0,offset:0,rank:0});this.age=0,this.life=1,this.radius=3,this.nodeCount=0,this.lipCount=0}_generate(e,t){let n=0,r=0,i=(e,t,r,i,a,o,s,c,l)=>{if(n>=Yn)return!1;let u=n*2;for(let n=0;n<2;n++){let d=u+n;this.positions[d*3+0]=e,this.positions[d*3+1]=0,this.positions[d*3+2]=t,this.sides[d*3+0]=r,this.sides[d*3+1]=0,this.sides[d*3+2]=i,this.dists[d]=a,this.jitters[d]=o,this.walks[d]=s,this.maxWalks[d]=c,this.ranks[d]=l}return n++,!0},a=(e,a,o,s,c,l,u)=>{let d=[],f=e,p=a,m=o,h=1,g=C(-t,t),_=n;for(let e=0;e<=s;e+=$n){h=_e(h+C(-.18,.18),.6,1.45);let t=x(l+e),n=x((s-e)/.22)**.65,r=h*u*(c>0?.62:n);if(!i(f,p,Math.cos(m+Math.PI/2),Math.sin(m+Math.PI/2),t,r,c>0?e:0,c>0?s:1,c))break;d.push({x:f,z:p,angle:m,dist:t}),f+=Math.cos(m)*$n,p+=Math.sin(m)*$n,m+=g*$n+C(-.35,.35)*$n,m=S(m,o,.06)}for(let e=_;e<n-1;e++){let t=e*2;this.indices[r*6+0]=t,this.indices[r*6+1]=t+1,this.indices[r*6+2]=t+2,this.indices[r*6+3]=t+1,this.indices[r*6+4]=t+3,this.indices[r*6+5]=t+2,r++}return d},o=Math.random()*Qn,s=[];for(let t=0;t<e;t++){let n=o+t/e*Qn+C(-.45,.45),r=C(.6,1),i=C(.04,.12);s.push(a(Math.cos(n)*i,Math.sin(n)*i,n,r,0,i,1))}for(let e=0;e<Zn;e++){let t=s[Math.floor(Math.random()*s.length)];if(!t||t.length<4)continue;let n=t[Math.floor(C(1,t.length-1))],r=Math.random()<.5?1:-1,i=n.angle+r*C(.55,1.25);a(n.x,n.z,i,C(.18,.42),(e+1)/Zn,n.dist,.8)}this.nodeCount=n,this.geometry.setDrawRange(0,r*6);for(let e of[`position`,`aSide`,`aAcross`,`aDist`,`aJit`,`aWalk`,`aMaxWalk`,`aRank`])this.geometry.attributes[e].needsUpdate=!0;this.geometry.index.needsUpdate=!0;let c=0;for(let e of s)for(let t=2;t<e.length&&c<Xn;t+=3){let n=e[t],r=this.lipRecords[c++];r.x=n.x,r.z=n.z,r.sideX=Math.cos(n.angle+Math.PI/2)*(t%6==2?1:-1),r.sideZ=Math.sin(n.angle+Math.PI/2)*(t%6==2?1:-1),r.yaw=n.angle+C(-.5,.5),r.dist=n.dist,r.size=Math.random(),r.flat=Math.random(),r.offset=Math.random(),r.rank=0}this.lipCount=c}_poseLips(e,t){let n=b.meteor,r=0;for(let i=0;i<this.lipCount;i++){let a=this.lipRecords[i],o=x((e-a.dist)/.18),s=n.fissureRockSize*S(.55,1.35,a.size);if(o<=0)er.position.set(0,-999,0),er.scale.setScalar(1e-4),er.quaternion.identity();else{let e=n.fissureWidth*.55+a.offset*n.fissureWidth*.6+s*.15;er.position.set(a.x*this.radius+a.sideX*e,-s*S(.3,.6,a.flat)-t*(s*2+.4),a.z*this.radius+a.sideZ*e),er.rotation.set(0,a.yaw,0);let r=T.outBack(o);er.scale.set(s*r,s*S(.45,.85,a.flat)*r,s*.8*r)}er.updateMatrix(),this.lips.setMatrixAt(i,er.matrix),r=i+1}this.lips.count=r,this.lips.instanceMatrix.needsUpdate=!0}spawn(e,t){let n=b.meteor;this.age=0,this.life=Math.max(.2,t.life??n.fissureLife),this.radius=t.radius??n.fissureRadius,this.group.position.set(e.x,t.height??.02,e.z),this.group.rotation.y=Math.random()*Qn,this._generate(Math.max(2,Math.round(n.fissureArms)),n.fissureWander),this._poseLips(0,0),this.sync(0)}sync(e){let t=b.meteor,n=b.global,r=x(this.age/this.life),i=t.fissureHeat*(1-T.inQuad(x((r-.25)/.75)))*n.shaderIntensity,a=1-T.inQuad(x((r-.7)/.3));for(let n of this.materials){let r=n.uniforms;r.uRadius.value=this.radius,r.uWidth.value=n.defines.FISSURE_PASS===rr.CORE?t.fissureWidth:t.fissureWidth*3.4+.16,r.uBranchFrac.value=x(t.fissureBranches),r.uLenFrac.value=x(t.fissureBranchLength),r.uGrown.value=e,r.uHeat.value=i,r.uPulse.value=t.fissurePulse,r.uFade.value=a,r.uColorSeam.value.copy(E(t.colorScorch)),r.uColorRed.value.copy(E(t.colorFlameEdge)),r.uColorOrange.value.copy(E(t.colorCrack)),r.uColorWhite.value.copy(E(t.colorHot))}this.lipMaterial.color.copy(E(t.colorChar))}update(e){let t=b.meteor;this.age+=e;let n=x(this.age/this.life),r=x(this.age*t.fissureGrowth/Math.max(.05,this.radius)),i=T.inCubic(x((n-.82)/.18));return this.sync(r),this._poseLips(r,i),n<1}dispose(){this.geometry.dispose(),this.lipGeometry.dispose(),this.lipMaterial.dispose(),this.lips.dispose();for(let e of this.materials)e.dispose()}},ar=class{constructor(e){this.group=new g,this.group.name=`Fissures`,e.add(this.group),this.active=[],this.pool=new Ve(()=>new ir,e=>{e.group.visible=!1,this.group.remove(e.group)})}prewarm(e=1){let t=[];for(let n=0;n<e;n++){let e=this.pool.acquire();e.group.visible=!0,this.group.add(e.group),t.push(e)}return()=>{for(let e of t)this.pool.release(e)}}spawn(e,t={}){let n=this.pool.acquire();return n.spawn(e,t),n.group.visible=!0,this.group.add(n.group),this.active.push(n),n}update(e){for(let t=this.active.length-1;t>=0;t--)this.active[t].update(e)||this.pool.release(this.active.splice(t,1)[0])}clear(){for(let e of this.active)this.pool.release(e);this.active.length=0}dispose(){this.clear(),this.pool.dispose(e=>e.dispose()),this.group.parent?.remove(this.group)}},or=class{constructor(){this._listeners=new Map}on(e,t){return this._listeners.has(e)||this._listeners.set(e,new Set),this._listeners.get(e).add(t),()=>this.off(e,t)}off(e,t){this._listeners.get(e)?.delete(t)}emit(e,...t){let n=this._listeners.get(e);if(n)for(let e of n)e(...t)}clear(){this._listeners.clear()}},sr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,cr=`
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

  ${k}
  ${Pe}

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
`,lr=class{constructor(){this.geometry=new h(1,1,1,1).rotateX(-Math.PI/2).translate(0,0,.5),this.material=new a({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uQuadLength:{value:10},uQuadWidth:{value:6},uQuadBack:{value:1},uLength:{value:8},uStart:{value:.9},uShaftWidth:{value:.42},uHeadLength:{value:2.6},uHeadWidth:{value:1.35},uRound:{value:.12},uEdge:{value:.09},uEdgeGlow:{value:2.6},uSoftness:{value:.06},uFill:{value:.3},uFillFalloff:{value:1.1},uStripes:{value:.55},uStripeSharp:{value:.62},uStripeDepth:{value:.55},uScrollSpeed:{value:2.4},uPulse:{value:.28},uPulseSpeed:{value:2.2},uNoise:{value:.45},uNoiseScale:{value:1.6},uNoiseSpeed:{value:.35},uCrystals:{value:.55},uCrystalScale:{value:2.4},uBaseRing:{value:.62},uBaseRingWidth:{value:.06},uTipGlyph:{value:.9},uTipGlyphSize:{value:1.15},uTipSpin:{value:.45},uRangeArc:{value:.55},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new o(.92,.98,1)},uColorEdge:{value:new o(.24,.7,1)},uColorInvalid:{value:new o(1,.41,.36)}}),vertexShader:sr,fragmentShader:cr}),this.mesh=new r(this.geometry,this.material),this.mesh.name=`AimIndicator`,this.mesh.layers.set(D.VFX),this.mesh.renderOrder=5,this.mesh.frustumCulled=!1,this.mesh.visible=!1}get object3D(){return this.mesh}update(e,t,n,r,i){let a=b.aim,o=this.material.uniforms,s=Math.max(a.baseRing,.2)+.4,c=n+Math.max(a.tipGlyphSize,.3)+.5,l=Math.max(a.headWidth,a.shaftWidth,a.baseRing,a.tipGlyphSize)+a.edge+a.round+.5,u=s+c,d=l*2;o.uQuadLength.value=u,o.uQuadWidth.value=d,o.uQuadBack.value=s,o.uLength.value=n,o.uStart.value=a.startOffset,o.uShaftWidth.value=a.shaftWidth,o.uHeadLength.value=a.headLength,o.uHeadWidth.value=a.headWidth,o.uRound.value=a.round,o.uEdge.value=a.edge,o.uEdgeGlow.value=a.edgeGlow,o.uSoftness.value=a.softness,o.uFill.value=a.fill,o.uFillFalloff.value=a.fillFalloff,o.uStripes.value=a.stripes,o.uStripeSharp.value=a.stripeSharp,o.uStripeDepth.value=a.stripeDepth,o.uScrollSpeed.value=a.scrollSpeed,o.uPulse.value=a.pulse,o.uPulseSpeed.value=a.pulseSpeed,o.uNoise.value=a.noise,o.uNoiseScale.value=a.noiseScale,o.uNoiseSpeed.value=a.noiseSpeed,o.uCrystals.value=a.crystals,o.uCrystalScale.value=a.crystalScale,o.uBaseRing.value=a.baseRing,o.uBaseRingWidth.value=a.baseRingWidth,o.uTipGlyph.value=a.tipGlyph,o.uTipGlyphSize.value=a.tipGlyphSize,o.uTipSpin.value=a.tipSpin,o.uRangeArc.value=a.rangeArc,o.uReveal.value=r,o.uInvalid.value=+!i,o.uOpacity.value=a.opacity*b.global.opacity,o.uColorCore.value.copy(E(a.colorCore)),o.uColorEdge.value.copy(E(a.colorEdge)),o.uColorInvalid.value.copy(E(a.colorInvalid)),this.mesh.position.set(e.x-Math.sin(t)*s,a.height,e.z-Math.cos(t)*s),this.mesh.rotation.set(0,t,0),this.mesh.scale.set(d,1,u)}setVisible(e){this.mesh.visible=e}dispose(){this.geometry.dispose(),this.material.dispose()}},ur=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,dr=`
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

  ${k}
  ${Pe}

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
`,fr=`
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
`,pr=`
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
`,mr=class{constructor(){this.group=new g,this.group.name=`ZoneIndicator`,this.group.matrixAutoUpdate=!1,this.discGeometry=new h(1,1,1,1).rotateX(-Math.PI/2),this.discMaterial=new a({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uQuadSize:{value:12},uRadius:{value:4.4},uBoundary:{value:.34},uBias:{value:.35},uBoundaryGlow:{value:2.4},uLiner:{value:.05},uSoftness:{value:.05},uFill:{value:.18},uFillFalloff:{value:1.5},uRings:{value:2},uRingWidth:{value:.05},uRingSpeed:{value:.35},uCrawl:{value:.6},uCrawlScale:{value:1.3},uCrawlSpeed:{value:.45},uNoise:{value:.4},uNoiseScale:{value:1.2},uTicks:{value:24},uTickLength:{value:.42},uTickWidth:{value:.2},uTickSpin:{value:.06},uSweep:{value:.55},uSweepSpeed:{value:.4},uCore:{value:.85},uCoreSize:{value:.4},uCrosshair:{value:.5},uCrosshairLength:{value:1.1},uPulse:{value:.22},uPulseSpeed:{value:2},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new o(.92,.97,1)},uColorEdge:{value:new o(.49,.42,1)},uColorInvalid:{value:new o(1,.41,.36)}}),vertexShader:ur,fragmentShader:dr}),this.disc=new r(this.discGeometry,this.discMaterial),this.disc.name=`ZoneFootprint`,this.disc.layers.set(D.VFX),this.disc.renderOrder=5,this.disc.frustumCulled=!1,this.reachGeometry=je(b.zone.reachSegments+1,1),this.reachMaterial=new a({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:j({uCentre:{value:new s},uRadius:{value:20},uWidth:{value:.05},uSpin:{value:.03},uDashes:{value:64},uDashGap:{value:.42},uLead:{value:0},uLeadStrength:{value:.9},uIntensity:{value:.7},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new o(.92,.97,1)},uColorEdge:{value:new o(.49,.42,1)},uColorInvalid:{value:new o(1,.41,.36)}}),vertexShader:fr,fragmentShader:pr}),this.reach=new r(this.reachGeometry,this.reachMaterial),this.reach.name=`ZoneReachRing`,this.reach.layers.set(D.VFX),this.reach.renderOrder=5,this.reach.frustumCulled=!1,this.group.add(this.disc,this.reach),this.group.visible=!1}get object3D(){return this.group}update(e,t,n,r,i,a,o){let s=b.zone,c=s.opacity*b.global.opacity,l=+!o,u=x(a),d=Math.sin(Math.PI*u**1.7),f=r*T.outCubic(u)*(1+(s.snap-1)*d),p=(r*Math.max(1,s.snap)+s.boundary+.6)*2,m=this.discMaterial.uniforms;m.uQuadSize.value=p,m.uRadius.value=Math.max(.05,f),m.uBoundary.value=s.boundary,m.uBias.value=s.boundaryBias,m.uBoundaryGlow.value=s.boundaryGlow,m.uLiner.value=s.liner,m.uSoftness.value=s.softness,m.uFill.value=s.fill,m.uFillFalloff.value=s.fillFalloff,m.uRings.value=s.rings,m.uRingWidth.value=s.ringWidth,m.uRingSpeed.value=s.ringSpeed,m.uCrawl.value=s.crawl,m.uCrawlScale.value=s.crawlScale,m.uCrawlSpeed.value=s.crawlSpeed,m.uNoise.value=s.noise,m.uNoiseScale.value=s.noiseScale,m.uTicks.value=Math.max(0,Math.round(s.ticks)),m.uTickLength.value=s.tickLength,m.uTickWidth.value=s.tickWidth,m.uTickSpin.value=s.tickSpin,m.uSweep.value=s.sweep,m.uSweepSpeed.value=s.sweepSpeed,m.uCore.value=s.core,m.uCoreSize.value=s.coreSize,m.uCrosshair.value=s.crosshair,m.uCrosshairLength.value=s.crosshairLength,m.uPulse.value=s.pulse,m.uPulseSpeed.value=s.pulseSpeed,m.uReveal.value=u,m.uInvalid.value=l,m.uOpacity.value=c,m.uColorCore.value.copy(E(s.colorCore)),m.uColorEdge.value.copy(E(s.colorEdge)),m.uColorInvalid.value.copy(E(s.colorInvalid)),this.disc.position.set(e.x+Math.sin(t)*n,s.height,e.z+Math.cos(t)*n),this.disc.rotation.set(0,t,0),this.disc.scale.set(p,1,p);let h=this.reachMaterial.uniforms;h.uCentre.value.set(e.x,s.height,e.z),h.uRadius.value=Math.max(.2,i),h.uWidth.value=s.reachWidth,h.uSpin.value=s.reachSpin,h.uDashes.value=Math.max(0,Math.round(s.reachDashes)),h.uDashGap.value=s.reachDashGap,h.uLead.value=(t/(Math.PI*2)%1+1)%1,h.uLeadStrength.value=s.reachLead,h.uIntensity.value=s.reach,h.uReveal.value=u,h.uInvalid.value=l,h.uOpacity.value=c,h.uColorCore.value.copy(E(s.colorCore)),h.uColorEdge.value.copy(E(s.colorEdge)),h.uColorInvalid.value.copy(E(s.colorInvalid)),this.reach.visible=s.reach>.001}setVisible(e){this.group.visible=e}dispose(){this.discGeometry.dispose(),this.discMaterial.dispose(),this.reachGeometry.dispose(),this.reachMaterial.dispose()}},hr=new _(new s(0,1,0),0),gr=class extends or{constructor(e){super(),this.camera=e,this.raycaster=new p,this.raycaster.far=500,this.indicator=new lr,this.zone=new mr,this.group=new g,this.group.name=`AimIndicators`,this.group.add(this.indicator.object3D,this.zone.object3D),this.element=le[0],this.armed=!1,this.reveal=0,this.origin=new s,this.direction=new s(0,0,1),this.distance=0,this.yaw=0,this.valid=!0,this._pointer=new d,this._hasPointer=!1,this._hit=new s,this._flat=new s}get object3D(){return this.group}get config(){return b[this.element]??b[le[0]]}get shape(){return de(this.element)}get zoneRadius(){return Math.max(.05,this.config.zoneRadius??1)}setElement(e){b[e]&&(this.element=e)}get isArmed(){return this.armed}get facing(){return this.yaw}setOrigin(e){this.origin.set(e.x,0,e.z)}arm(){this.armed||(this.armed=!0,this.emit(`arm`))}cancel(){this.armed&&(this.armed=!1,this.emit(`cancel`))}toggle(){this.armed?this.cancel():this.arm()}point(e){this._pointer.copy(e),this._hasPointer=!0}confirm(){return this.armed?this.valid?(this.armed=!1,this.emit(`cast`,this.origin,this.direction,this.distance),!0):(this.emit(`reject`),!1):!1}_resolve(){let e=this.config;if(this._hasPointer&&(this.raycaster.setFromCamera(this._pointer,this.camera),this.raycaster.ray.intersectPlane(hr,this._hit)&&(this._flat.copy(this._hit).sub(this.origin),this._flat.y=0,this._flat.lengthSq()>1e-6))){let t=this._flat.length();this.direction.copy(this._flat).multiplyScalar(1/t),this.yaw=Math.atan2(this.direction.x,this.direction.z),this.valid=t>=e.minRange,this.distance=n.clamp(t,Math.max(.2,e.minRange),Math.max(.4,e.range));return}this.valid=!1,this.distance=n.clamp(this.distance,Math.max(.2,e.minRange),Math.max(.4,e.range))}update(e){this._resolve();let t=this.shape===ce.ZONE,r=Math.max(.01,t?b.zone.reveal:b.aim.reveal),i=+!!this.armed,a=e/r;this.reveal=n.clamp(this.reveal+n.clamp(i-this.reveal,-a,a),0,1);let o=this.reveal>.001;this.indicator.setVisible(o&&!t),this.zone.setVisible(o&&t),o&&(t?this.zone.update(this.origin,this.yaw,this.distance,this.zoneRadius,this.config.range,this.reveal,this.valid):this.indicator.update(this.origin,this.yaw,this.distance,this.reveal,this.valid))}dispose(){this.indicator.dispose(),this.zone.dispose(),this.clear()}},_r=e=>`<svg class="glyph-svg" viewBox="0 0 100 100" aria-hidden="true" fill="none"
     stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,vr={ice:_r(`
  <path d="M50 12V88"/>
  <path d="M17.5 30.5L82.5 69.5"/>
  <path d="M82.5 30.5L17.5 69.5"/>
  <path d="M50 24L41 33M50 24L59 33"/>
  <path d="M50 76L41 67M50 76L59 67"/>
  <path d="M27.5 36.5L27.7 49.2M27.5 36.5L38.5 30.4"/>
  <path d="M72.5 63.5L72.3 50.8M72.5 63.5L61.5 69.6"/>
  <path d="M72.5 36.5L72.3 49.2M72.5 36.5L61.5 30.4"/>
  <path d="M27.5 63.5L27.7 50.8M27.5 63.5L38.5 69.6"/>
`),thunder:_r(`
  <path d="M60 10L30 52H49L40 90L72 45H52L60 10Z"/>
  <path d="M23 26C13 36 11 52 17 65"/>
  <path d="M84 34C90 47 88 63 78 73"/>
`),meteor:_r(`
  <circle cx="62" cy="62" r="24"/>
  <path d="M46 45L58 58L52 72M74 46L66 60L79 72M58 84L64 70"/>
  <path d="M30 70L10 90M40 34L18 22M22 48L4 44"/>
`),beam:_r(`
  <circle cx="27" cy="66" r="11"/>
  <path d="M13 55C7 62 7 74 13 81"/>
  <path d="M40 79C47 73 47 61 40 55"/>
  <path d="M41 57L92 20M42 66L94 50M43 75L92 80"/>
  <path d="M46 63C56 49 64 71 74 57C82 46 88 52 93 46"/>
`),snare:_r(`
  <ellipse cx="50" cy="70" rx="38" ry="15"/>
  <path d="M12 70L4 70M88 70L96 70M31 82L27 89M69 82L73 89"/>
  <path d="M56 18L38 46H50L44 68"/>
  <path d="M50 55L62 40H52L58 26"/>
`),glacier:_r(`
  <ellipse cx="50" cy="74" rx="38" ry="13"/>
  <path d="M9 70L13 41L21 66"/>
  <path d="M24 65L30 31L37 60"/>
  <path d="M42 61L50 15L58 61"/>
  <path d="M63 60L70 31L76 65"/>
  <path d="M79 66L87 41L91 70"/>
`)},yr=`frost-sandbox.presets.v1`,br=`frost-sandbox.lastPreset`,xr=class{constructor(){this.presets=this._read()}_read(){try{let e=localStorage.getItem(yr);return e?JSON.parse(e):{}}catch(e){return console.warn(`[PresetManager] could not read presets`,e),{}}}_write(){try{localStorage.setItem(yr,JSON.stringify(this.presets))}catch(e){console.warn(`[PresetManager] could not persist presets`,e)}}get names(){return Object.keys(this.presets).sort()}has(e){return Object.prototype.hasOwnProperty.call(this.presets,e)}save(e){return e?(this.presets[e]=ge(),this._write(),localStorage.setItem(br,e),!0):!1}load(e){let t=this.presets[e];return t?(me(t),localStorage.setItem(br,e),!0):!1}duplicate(e){if(!this.has(e))return null;let t=`${e} copy`,n=2;for(;this.has(t);)t=`${e} copy ${n++}`;return this.presets[t]=structuredClone(this.presets[e]),this._write(),t}remove(e){return this.has(e)?(delete this.presets[e],this._write(),!0):!1}reset(){me(structuredClone(pe))}exportJSON(e=null){let t=e&&this.has(e)?this.presets[e]:ge(),n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${(e??`frost-settings`).replace(/\s+/g,`-`).toLowerCase()}.json`,i.click(),URL.revokeObjectURL(r)}exportAll(){let e=new Blob([JSON.stringify(this.presets,null,2)],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`frost-presets.json`,n.click(),URL.revokeObjectURL(t)}importFromFile(){return new Promise(e=>{let t=document.createElement(`input`);t.type=`file`,t.accept=`application/json,.json`,t.onchange=async()=>{let n=t.files?.[0];if(!n)return e({imported:[],applied:!1});try{let t=JSON.parse(await n.text());if(t&&t.global&&t.ice)me(t),e({imported:[],applied:!0});else{let n=[];for(let[e,r]of Object.entries(t))r&&typeof r==`object`&&(this.presets[e]=r,n.push(e));this._write(),e({imported:n,applied:!1})}}catch(t){console.error(`[PresetManager] import failed`,t),e({imported:[],applied:!1})}},t.click()})}get current(){return b}},Sr=class e{constructor(e={}){this.hooks=e,this.presets=new xr,this.gui=new ie({title:`VFX Editor`,width:330}),this.gui.domElement.style.setProperty(`--title-height`,`30px`),this._presetState={name:`My preset`,selected:this.presets.names[0]??``},this._buildPresets(),this._buildGlobal(),this._buildAim(),this._buildZone(),this._buildIce(),this._buildThunder(),this._buildMeteor(),this._buildBeam(),this._buildSnare(),this._buildGlacier(),this._buildEnvironment(),this._buildPost(),this._buildCamera(),this._buildCharacter(),this.gui.foldersRecursive().forEach(e=>e.close())}static range(e,t,n,r,i,a,o){return e.add(t,n,r,i,a).name(o??n)}static castAnimation(e,t){return e.add(t,`castAnim`,se).name(`cast animation`)}static gradient(e,t,n,r){let i=e.addFolder(r);return i.addColor(t,`${n}A`).name(`birth`),i.addColor(t,`${n}B`).name(`early`),i.addColor(t,`${n}C`).name(`late`),i.addColor(t,`${n}D`).name(`death`),i}refresh(){this.gui.controllersRecursive().forEach(e=>e.updateDisplay())}toggle(){this._hidden=!this._hidden,this.gui.show(!this._hidden)}_buildPresets(){let e=this.gui.addFolder(`Presets`),t=this._presetState,n=e.add(t,`selected`,this.presets.names.length?this.presets.names:[``]).name(`preset`),r=()=>{let e=this.presets.names;n=n.options(e.length?e:[``]).name(`preset`),n.setValue(e.includes(t.selected)?t.selected:e[0]??``)};e.add(t,`name`).name(`name`),e.add({save:()=>{this.presets.save(t.name),t.selected=t.name,r(),this.hooks.onToast?.(`Saved preset "${t.name}"`)}},`save`).name(`Save preset`),e.add({load:()=>{this.presets.load(t.selected)&&(this.refresh(),this.hooks.onToast?.(`Loaded "${t.selected}"`))}},`load`).name(`Load preset`),e.add({duplicate:()=>{let e=this.presets.duplicate(t.selected);e&&(t.selected=e,r(),this.hooks.onToast?.(`Duplicated to "${e}"`))}},`duplicate`).name(`Duplicate`),e.add({remove:()=>{this.presets.remove(t.selected)&&(r(),this.hooks.onToast?.(`Preset deleted`))}},`remove`).name(`Delete`),e.add({exportOne:()=>this.presets.exportJSON()},`exportOne`).name(`Export current (JSON)`),e.add({exportAll:()=>this.presets.exportAll()},`exportAll`).name(`Export all presets`),e.add({import:async()=>{let e=await this.presets.importFromFile();r(),this.refresh(),this.hooks.onToast?.(e.applied?`Settings imported`:e.imported.length?`Imported ${e.imported.length} preset(s)`:`Nothing imported`)}},`import`).name(`Import JSON…`),e.add({reset:()=>{this.presets.reset(),this.refresh(),this.hooks.onToast?.(`Reset to defaults`)}},`reset`).name(`Reset to defaults`),this.presetFolder=e}_buildGlobal(){let t=this.gui.addFolder(`Global`),n=b.global,r=e.range;r(t,n,`timeScale`,.02,2,.01,`time scale`),r(t,n,`speed`,.1,4,.01,`cast speed`),r(t,n,`lifetime`,.1,4,.01,`lifetime`),r(t,n,`glow`,0,5,.01,`glow intensity`),r(t,n,`shaderIntensity`,0,2,.01,`shader intensity`),r(t,n,`opacity`,0,2,.01,`opacity`),r(t,n,`noiseFrequency`,.1,4,.01,`noise frequency`),r(t,n,`noiseSpeed`,0,4,.01,`noise speed`),r(t,n,`turbulence`,0,4,.01,`turbulence`),r(t,n,`randomness`,0,2,.01,`randomness`),r(t,n,`fresnel`,0,3,.01,`fresnel strength`),r(t,n,`distortion`,0,3,.01,`heat distortion`);let i=t.addFolder(`Particles`);r(i,n,`particleCount`,0,3,.01,`count`),r(i,n,`particleLifetime`,.1,3,.01,`lifetime`),r(i,n,`particleSpeed`,.1,3,.01,`speed`),r(i,n,`particleSize`,.1,3,.01,`size`),r(i,n,`emissionRate`,0,3,.01,`emission rate`);let a=t.addFolder(`Lighting & impact`);r(a,n,`lightIntensity`,0,4,.01,`light intensity`),r(a,n,`lightRadius`,.1,4,.01,`light radius`),r(a,n,`explosionIntensity`,0,3,.01,`impact intensity`),r(a,n,`cameraShake`,0,3,.01,`camera shake`),r(a,n,`animationSpeed`,0,3,.01,`animation speed`),this.globalFolder=t}_buildAim(){let t=this.gui.addFolder(`➤  Aim indicator`),n=b.aim,r=e.range,i=t.addFolder(`Silhouette (metres)`);r(i,n,`shaftWidth`,.05,2,.01,`shaft half-width`),r(i,n,`headLength`,.2,8,.05,`head length`),r(i,n,`headWidth`,.1,5,.01,`head half-width`),r(i,n,`round`,0,.6,.01,`corner rounding`),r(i,n,`startOffset`,0,5,.05,`gap at the caster`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`Rendering`);r(a,n,`edge`,.01,.5,.005,`outline thickness`),r(a,n,`edgeGlow`,0,8,.05,`outline glow`),r(a,n,`softness`,.005,.5,.005,`edge softness`),r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,4,.05,`fill falloff`),r(a,n,`opacity`,0,2,.01,`opacity`),a.addColor(n,`colorCore`).name(`core colour`),a.addColor(n,`colorEdge`).name(`edge colour`),a.addColor(n,`colorInvalid`).name(`too-close colour`);let o=t.addFolder(`Energy & frost`);r(o,n,`stripes`,0,4,.01,`chevrons / metre`),r(o,n,`stripeSharp`,0,1,.01,`chevron sharpness`),r(o,n,`stripeDepth`,0,1,.01,`chevron depth`),r(o,n,`scrollSpeed`,-10,10,.05,`scroll speed`),r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`),r(o,n,`noise`,0,1.5,.01,`frost noise`),r(o,n,`noiseScale`,.1,8,.05,`noise scale`),r(o,n,`noiseSpeed`,0,3,.01,`noise speed`),r(o,n,`crystals`,0,2,.01,`frost plates`),r(o,n,`crystalScale`,.2,10,.05,`plate scale`);let s=t.addFolder(`Rings & rosette`);r(s,n,`baseRing`,0,3,.01,`base ring radius`),r(s,n,`baseRingWidth`,.005,.4,.005,`base ring width`),r(s,n,`tipGlyph`,0,2,.01,`tip rosette`),r(s,n,`tipGlyphSize`,.1,4,.05,`rosette radius`),r(s,n,`tipSpin`,-3,3,.01,`rosette spin`),r(s,n,`rangeArc`,0,2,.01,`range arc`),r(s,n,`reveal`,.01,1,.005,`sweep-out time`)}_buildZone(){let t=this.gui.addFolder(`◎  Far-cast circle`),n=b.zone,r=e.range,i=t.addFolder(`The boundary (metres)`);r(i,n,`boundary`,.02,2,.01,`band thickness`),r(i,n,`boundaryBias`,0,1,.01,`band bias out/in`),r(i,n,`boundaryGlow`,0,8,.05,`band glow`),r(i,n,`liner`,.005,.4,.005,`inner liner`),r(i,n,`softness`,.005,.4,.005,`edge softness`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`The interior`);r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,5,.05,`fill falloff`),r(a,n,`rings`,0,12,.1,`contour rings`),r(a,n,`ringWidth`,.005,.5,.005,`ring width`),r(a,n,`ringSpeed`,-4,4,.01,`ring speed`),r(a,n,`crawl`,0,3,.01,`filaments`),r(a,n,`crawlScale`,.1,8,.05,`filaments / metre`),r(a,n,`crawlSpeed`,-4,4,.01,`filament crawl`),r(a,n,`noise`,0,1.5,.01,`break-up`),r(a,n,`noiseScale`,.1,8,.05,`break-up scale`);let o=t.addFolder(`Ticks, sweep & reticle`);r(o,n,`ticks`,0,96,1,`boundary ticks`),r(o,n,`tickLength`,.05,3,.01,`tick length`),r(o,n,`tickWidth`,.02,.9,.01,`tick duty`),r(o,n,`tickSpin`,-2,2,.005,`tick spin`),r(o,n,`sweep`,0,3,.01,`radar sweep`),r(o,n,`sweepSpeed`,-3,3,.01,`sweep speed`),r(o,n,`core`,0,3,.01,`centre mark`),r(o,n,`coreSize`,.05,3,.01,`centre size`),r(o,n,`crosshair`,0,3,.01,`reticle arms`),r(o,n,`crosshairLength`,.1,6,.05,`arm length`),r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`);let s=t.addFolder(`The reach ring`);r(s,n,`reach`,0,3,.01,`reach brightness`),r(s,n,`reachWidth`,.005,.5,.005,`reach width`),r(s,n,`reachDashes`,0,200,1,`dashes`),r(s,n,`reachDashGap`,0,.95,.01,`dash gap`),r(s,n,`reachSpin`,-1,1,.005,`dash creep`),r(s,n,`reachLead`,0,3,.01,`lead marker`);let c=t.addFolder(`Rendering`);r(c,n,`opacity`,0,2,.01,`opacity`),r(c,n,`reveal`,.01,1,.005,`snap-out time`),r(c,n,`snap`,1,2,.01,`snap overshoot`),c.addColor(n,`colorCore`).name(`core colour`),c.addColor(n,`colorEdge`).name(`fill colour`),c.addColor(n,`colorInvalid`).name(`too-close colour`)}_buildIce(){let t=this.gui.addFolder(`❄  Frost Lance`),n=b.ice,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,2,40,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,2,80,.5,`front speed`),r(i,n,`lifetime`,.2,12,.1,`field lifetime`),r(i,n,`cooldown`,0,6,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`Footprint`);r(a,n,`widthNear`,.05,6,.01,`width at caster`),r(a,n,`width`,.1,10,.05,`width at target`),r(a,n,`widthCurve`,.2,4,.01,`width curve`),r(a,n,`spikeCount`,4,288,1,`crystal count`),r(a,n,`density`,.05,1,.01,`density`),r(a,n,`clumping`,.3,4,.01,`pull to centre`),r(a,n,`scatter`,0,2,.01,`lateral scatter`),r(a,n,`frontBias`,.3,3,.01,`crowd toward target`);let o=t.addFolder(`Silhouette`);r(o,n,`heightNear`,.05,6,.01,`height at caster`),r(o,n,`height`,.1,12,.05,`height at target`),r(o,n,`heightCurve`,.2,5,.01,`height curve`),r(o,n,`heightJitter`,0,1.5,.01,`height jitter`),r(o,n,`crown`,0,.95,.01,`flank falloff`),r(o,n,`peak`,1,4,.01,`swell at target`),r(o,n,`peakWidth`,.02,1,.01,`swell width`),r(o,n,`rubble`,0,1,.01,`rubble fraction`),r(o,n,`rubbleScale`,.05,1,.01,`rubble height`);let s=t.addFolder(`The crystal`);r(s,n,`radius`,.02,1.5,.01,`base radius`),r(s,n,`radiusJitter`,0,1.5,.01,`radius jitter`),r(s,n,`taper`,.01,.8,.01,`tip taper`),r(s,n,`facets`,3,10,1,`facets`),r(s,n,`roughness`,0,1,.01,`surface roughness`),r(s,n,`bend`,0,1.5,.01,`bend`),r(s,n,`lean`,0,1.4,.01,`lean from caster`),r(s,n,`leanJitter`,0,1.5,.01,`lean jitter`),r(s,n,`twist`,0,1,.01,`random yaw`);let c=t.addFolder(`The eruption`);r(c,n,`riseTime`,.02,1.5,.01,`rise time`),r(c,n,`riseOvershoot`,0,1,.01,`punch overshoot`),r(c,n,`riseStagger`,0,1,.005,`stagger`),r(c,n,`settle`,.05,2,.01,`settle time`),r(c,n,`shatterDelay`,0,4,.05,`hold before sinking`),r(c,n,`sinkTime`,.1,4,.05,`sink time`);let l=t.addFolder(`Ice material`);l.addColor(n,`colorDeep`).name(`deep`),l.addColor(n,`colorIce`).name(`body`),l.addColor(n,`colorRim`).name(`rim`),l.addColor(n,`colorCore`).name(`inner light`),r(l,n,`opacity`,0,1,.01,`opacity`),r(l,n,`depthTint`,0,3,.01,`thickness tint`),r(l,n,`fresnel`,0,6,.01,`fresnel`),r(l,n,`fresnelPower`,.5,6,.05,`fresnel power`),r(l,n,`translucency`,0,4,.01,`translucency`),r(l,n,`envIntensity`,0,3,.01,`reflection`),r(l,n,`facetSharp`,0,1.5,.01,`facet contrast`),r(l,n,`fracture`,0,2,.01,`internal cracks`),r(l,n,`fractureScale`,.5,20,.1,`crack scale`),r(l,n,`veins`,0,2,.01,`feather frost`),r(l,n,`veinScale`,.2,10,.05,`frost scale`),r(l,n,`glint`,0,5,.01,`surface glint`),r(l,n,`glintScale`,4,90,.5,`glint scale`),r(l,n,`glintSpeed`,0,4,.01,`glint speed`),r(l,n,`frostLine`,0,1.5,.01,`rime at the base`),r(l,n,`glow`,0,5,.01,`glow`),r(l,n,`edgeGlow`,0,6,.01,`edge glow`),r(l,n,`birthGlow`,0,10,.05,`birth flash`),r(l,n,`birthFade`,.02,2,.01,`birth flash time`);let u=t.addFolder(`Frost on the ground`);r(u,n,`frostSpread`,.1,5,.01,`patch radius`),r(u,n,`frostRate`,.2,12,.1,`patches / metre`),r(u,n,`frostLife`,.5,20,.1,`patch lifetime`),r(u,n,`frostIntensity`,0,2,.01,`intensity`),r(u,n,`frostCrystals`,0,4,.01,`snow grain`),r(u,n,`shockRadius`,.5,20,.1,`shockwave radius`),u.addColor(n,`colorFrost`).name(`snow`),u.addColor(n,`colorFrostEdge`).name(`snow shadow`),u.addColor(n,`colorShockA`).name(`shockwave ring`),u.addColor(n,`colorShockB`).name(`shockwave crest`);let d=t.addFolder(`Mist, chips & glitter`);r(d,n,`mistRate`,0,900,1,`mist rate`),r(d,n,`mistSize`,.05,4,.01,`mist size`),r(d,n,`mistSpeed`,0,8,.05,`mist speed`),r(d,n,`mistLifetime`,.2,8,.05,`mist lifetime`),r(d,n,`mistOpacity`,0,2,.01,`mist opacity`),r(d,n,`mistRise`,-2,4,.01,`mist rise`),r(d,n,`shardRate`,0,500,1,`chip rate`),r(d,n,`shardSize`,.005,.5,.005,`chip size`),r(d,n,`shardSpeed`,0,25,.1,`chip speed`),r(d,n,`shardLifetime`,.1,5,.05,`chip lifetime`),r(d,n,`shardGravity`,-40,0,.1,`chip gravity`),r(d,n,`sparkleRate`,0,600,1,`glitter rate`),r(d,n,`sparkleSize`,.005,.4,.005,`glitter size`),r(d,n,`sparkleSpeed`,0,12,.05,`glitter speed`),r(d,n,`sparkleLifetime`,.2,8,.05,`glitter lifetime`),r(d,n,`sparkleRise`,-2,8,.05,`glitter rise`),r(d,n,`sparkleTurbulence`,0,3,.01,`glitter turbulence`),e.gradient(d,n,`colorMist`,`Mist colour`),e.gradient(d,n,`colorShard`,`Chip colour`),e.gradient(d,n,`colorSparkle`,`Glitter colour`);let f=t.addFolder(`Impact`);r(f,n,`burstSize`,.2,14,.05,`burst size`),r(f,n,`burstIntensity`,0,4,.01,`burst intensity`),r(f,n,`burstShards`,0,400,1,`burst chips`),r(f,n,`impactShake`,0,3,.01,`shake`),r(f,n,`shakeDuration`,.1,4,.01,`shake duration`),r(f,n,`impactFlash`,0,2,.01,`screen flash`),r(f,n,`rumble`,0,.5,.005,`travel rumble`),f.addColor(n,`colorBurstA`).name(`vapour shell`),f.addColor(n,`colorBurstB`).name(`shell body`),f.addColor(n,`colorBurstC`).name(`plates & rim`),f.addColor(n,`colorFlash`).name(`screen flash colour`);let p=t.addFolder(`Dynamic light`);r(p,n,`lightIntensity`,0,80,.1,`light intensity`),r(p,n,`lightRadius`,.5,40,.1,`light radius`),p.addColor(n,`lightColor`).name(`light colour`),this.iceFolder=t}_buildThunder(){let t=this.gui.addFolder(`⚡  Storm Lance`),n=b.thunder,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,2,60,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,400,1,`strike speed`),r(i,n,`lifetime`,.05,6,.01,`bolt lifetime`),r(i,n,`fadeTime`,.05,4,.01,`blow-out time`),r(i,n,`cooldown`,0,6,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`Where it leaves the hand`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(a,n,`endHeight`,0,4,.01,`height at target`),r(a,n,`sag`,-3,3,.01,`mid-span bow`);let o=t.addFolder(`The bundle`);r(o,n,`strands`,1,24,1,`filaments`),r(o,n,`spread`,0,5,.01,`fan at target`),r(o,n,`spreadNear`,0,2,.01,`fan at hand`),r(o,n,`spreadCurve`,.2,5,.01,`fan curve`),r(o,n,`twist`,-4,4,.01,`twist over length`),r(o,n,`twistSpeed`,-6,6,.01,`twist speed`),r(o,n,`branchDim`,0,1,.01,`outer filament dim`);let s=t.addFolder(`The filament`);r(s,n,`jitter`,0,3,.01,`kink amplitude`),r(s,n,`jitterScale`,.05,6,.01,`kinks / metre`),r(s,n,`octaves`,1,5,1,`octaves`),r(s,n,`jitterFalloff`,.1,.95,.01,`octave falloff`),r(s,n,`crawl`,-20,20,.1,`kink crawl`),r(s,n,`pinch`,.01,.5,.005,`end pinch`),r(s,n,`converge`,0,1,.01,`lock onto target`);let c=t.addFolder(`The ribbon`);r(c,n,`width`,.005,.6,.005,`width at hand`),r(c,n,`widthTip`,.02,3,.01,`width at target`),r(c,n,`widthCurve`,.1,4,.01,`taper curve`),r(c,n,`coreWidth`,1,6,.01,`spine thickness`),r(c,n,`coreSharp`,.5,12,.05,`core sharpness`),r(c,n,`glowWidth`,1,30,.1,`halo width`),r(c,n,`glowFalloff`,.2,8,.05,`halo falloff`),r(c,n,`glowOpacity`,0,2,.01,`halo opacity`),r(c,n,`softFade`,.02,3,.01,`soft intersection`);let l=t.addFolder(`Flicker & restrike`);r(l,n,`restrike`,.5,90,.5,`restrikes / sec`),r(l,n,`flicker`,0,1,.01,`brightness stutter`),r(l,n,`flickerSpeed`,1,120,1,`stutter rate`),r(l,n,`strandFlash`,0,1,.01,`filament blink`),r(l,n,`tipGlow`,0,8,.05,`leading-edge glow`),r(l,n,`tipLength`,.005,.5,.005,`leading-edge length`);let u=t.addFolder(`Bolt colour`);u.addColor(n,`colorCore`).name(`core`),u.addColor(n,`colorInner`).name(`inner`),u.addColor(n,`colorOuter`).name(`outer`),u.addColor(n,`colorHalo`).name(`halo`),r(u,n,`glow`,0,8,.01,`glow`),r(u,n,`opacity`,0,2,.01,`opacity`);let d=t.addFolder(`Burns on the ground`);r(d,n,`arcRate`,.05,8,.05,`burns / metre`),r(d,n,`arcRadius`,.1,8,.05,`burn radius`),r(d,n,`arcLife`,.05,5,.05,`burn lifetime`),r(d,n,`arcIntensity`,0,3,.01,`burn intensity`),r(d,n,`arcBranches`,0,3,.01,`branch detail`),r(d,n,`scorchRadius`,.05,4,.05,`scorch radius`),r(d,n,`scorchLife`,.5,20,.1,`scorch lifetime`),r(d,n,`scorchIntensity`,0,2,.01,`scorch intensity`),r(d,n,`shockRadius`,.5,25,.1,`shockwave radius`),d.addColor(n,`colorArc`).name(`burn`),d.addColor(n,`colorEmber`).name(`ember`),d.addColor(n,`colorScorch`).name(`scorch`),d.addColor(n,`colorShockA`).name(`shockwave ring`),d.addColor(n,`colorShockB`).name(`shockwave crest`);let f=t.addFolder(`Sparks & motes`);r(f,n,`sparkRate`,0,1200,1,`spark rate`),r(f,n,`sparkSize`,.005,.8,.005,`spark size`),r(f,n,`sparkSpeed`,0,40,.1,`spark speed`),r(f,n,`sparkLifetime`,.05,4,.01,`spark lifetime`),r(f,n,`sparkGravity`,-50,5,.1,`spark gravity`),r(f,n,`sparkStretch`,0,3,.01,`spark stretch`),r(f,n,`moteRate`,0,600,1,`mote rate`),r(f,n,`moteSize`,.005,.4,.005,`mote size`),r(f,n,`moteSpeed`,0,12,.05,`mote speed`),r(f,n,`moteLifetime`,.1,8,.05,`mote lifetime`),r(f,n,`moteRise`,-3,8,.05,`mote rise`),r(f,n,`moteTurbulence`,0,3,.01,`mote turbulence`),e.gradient(f,n,`colorSpark`,`Spark colour`),e.gradient(f,n,`colorMote`,`Mote colour`);let p=t.addFolder(`Smoke & debris`);r(p,n,`smokeRate`,0,500,1,`smoke rate`),r(p,n,`smokeSize`,.05,4,.01,`smoke size`),r(p,n,`smokeSpeed`,0,8,.05,`smoke speed`),r(p,n,`smokeLifetime`,.2,8,.05,`smoke lifetime`),r(p,n,`smokeOpacity`,0,1,.005,`smoke opacity`),r(p,n,`smokeRise`,-2,4,.01,`smoke rise`),r(p,n,`debrisRate`,0,300,1,`debris rate`),r(p,n,`debrisSize`,.005,.4,.005,`debris size`),r(p,n,`debrisSpeed`,0,25,.1,`debris speed`),r(p,n,`debrisLifetime`,.1,5,.05,`debris lifetime`),r(p,n,`debrisGravity`,-50,0,.1,`debris gravity`),e.gradient(p,n,`colorSmoke`,`Smoke colour`),e.gradient(p,n,`colorDebris`,`Debris colour`);let m=t.addFolder(`Muzzle & impact`);r(m,n,`muzzleSize`,.05,6,.05,`muzzle size`),r(m,n,`muzzleIntensity`,0,5,.01,`muzzle intensity`),r(m,n,`castFlash`,0,2,.01,`flash on release`),m.addColor(n,`colorMuzzleA`).name(`muzzle shell`),m.addColor(n,`colorMuzzleB`).name(`muzzle body`),m.addColor(n,`colorMuzzleC`).name(`muzzle arcs`),m.addColor(n,`colorCastFlash`).name(`release flash colour`),r(m,n,`burstSize`,.2,14,.05,`burst size`),r(m,n,`burstIntensity`,0,5,.01,`burst intensity`),r(m,n,`burstSparks`,0,600,1,`burst sparks`),r(m,n,`burstDebris`,0,300,1,`burst debris`),r(m,n,`impactShake`,0,3,.01,`shake`),r(m,n,`shakeDuration`,.1,4,.01,`shake duration`),r(m,n,`impactFlash`,0,2,.01,`screen flash`),r(m,n,`rumble`,0,.5,.005,`travel rumble`),m.addColor(n,`colorBurstA`).name(`burst shell`),m.addColor(n,`colorBurstB`).name(`burst body`),m.addColor(n,`colorBurstC`).name(`burst arcs`),m.addColor(n,`colorFlash`).name(`impact flash colour`);let h=t.addFolder(`Dynamic light`);r(h,n,`lightIntensity`,0,120,.5,`light intensity`),r(h,n,`lightRadius`,.5,50,.1,`light radius`),r(h,n,`lightFlicker`,0,1,.01,`light gutter`),r(h,n,`lightFlickerSpeed`,1,90,1,`gutter rate`),h.addColor(n,`lightColor`).name(`light colour`),this.thunderFolder=t}_buildMeteor(){let t=this.gui.addFolder(`☄  Cinder Fall`),n=b.meteor,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,2,60,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,3,90,.5,`travel speed`),r(i,n,`lifetime`,.2,10,.1,`crater lifetime`),r(i,n,`fadeTime`,.1,6,.05,`clear-out time`),r(i,n,`cooldown`,0,6,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The flight path`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(a,n,`endHeight`,0,4,.01,`height at target`),r(a,n,`arc`,-4,12,.05,`lob height`),r(a,n,`arcCurve`,.1,4,.01,`lob curve`);let o=t.addFolder(`The rock`);r(o,n,`radius`,.05,3,.01,`radius`),r(o,n,`facets`,0,3,1,`subdivisions`),r(o,n,`lumpiness`,0,.8,.01,`lumpiness`),r(o,n,`lumpScale`,.2,6,.05,`lumps / radius`),r(o,n,`surfaceRoughness`,0,1,.01,`surface roughness`),r(o,n,`cuts`,0,16,1,`fracture faces`),r(o,n,`cutDepth`,0,.5,.01,`fracture depth`),r(o,n,`craters`,0,14,1,`craters`),r(o,n,`craterDepth`,0,.6,.01,`crater depth`),r(o,n,`craterSize`,.05,1.4,.01,`crater size`),r(o,n,`spin`,-20,20,.1,`tumble rate`);let s=t.addFolder(`Lava seams`);r(s,n,`chargeCurve`,.1,5,.01,`heat-up curve`),r(s,n,`crackScale`,.3,10,.05,`seams / radius`),r(s,n,`crackWidth`,.005,.5,.005,`seam width`),r(s,n,`crackBranches`,0,1.5,.01,`branch seams`),r(s,n,`crackGlow`,0,10,.05,`seam glow`),r(s,n,`crackFlow`,0,1,.01,`magma crawl`),r(s,n,`crackFlowSpeed`,0,5,.01,`crawl speed`),r(s,n,`rockScale`,.2,10,.05,`rock mottling`),r(s,n,`facetTint`,0,1.2,.01,`per-facet tint`),r(s,n,`cavity`,0,1,.01,`cavity shading`),r(s,n,`soot`,0,1.5,.01,`soot around seams`),r(s,n,`rimHeat`,0,4,.01,`heat sheath`),r(s,n,`leadGlow`,0,6,.01,`leading-face heat`),r(s,n,`leadSharp`,.5,8,.05,`leading-face falloff`),r(s,n,`glow`,0,4,.01,`glow`),r(s,n,`envIntensity`,0,3,.01,`reflection`),s.addColor(n,`colorRock`).name(`rock`),s.addColor(n,`colorChar`).name(`char`),s.addColor(n,`colorCrack`).name(`seam`),s.addColor(n,`colorHot`).name(`white hot`);let c=t.addFolder(`The fire trail`);r(c,n,`trailSpan`,.5,30,.1,`trail length`),r(c,n,`trailWidth`,.02,2,.01,`tube radius`),r(c,n,`trailHeadSize`,.5,5,.01,`head size`),r(c,n,`trailPlume`,.3,4,.01,`upward stretch`),r(c,n,`trailWakeSpread`,0,3,.01,`wake spread`),r(c,n,`trailRise`,0,3,.01,`wake rise`),r(c,n,`trailDetachment`,0,1.5,.01,`tail break-up`),r(c,n,`trailSoftness`,.05,1,.01,`surface softness`),r(c,n,`trailBurnout`,.05,4,.05,`burn-out time`),r(c,n,`trailTailFade`,.01,.8,.01,`tail burn-out`);let l=c.addFolder(`Silhouette`);r(l,n,`trailBulge`,0,1,.01,`lobe depth`),r(l,n,`trailBulgeScale`,.05,2,.01,`lobes / metre`),r(l,n,`trailShred`,0,4,.01,`fringe shred`),r(l,n,`trailWisps`,0,2,.01,`wisps`),r(l,n,`trailLick`,0,8,.05,`radial shear`);let u=c.addFolder(`Motion & turbulence`);r(u,n,`trailSpeed`,0,12,.01,`flow speed`),r(u,n,`trailBuoyancy`,0,10,.01,`buoyancy`),r(u,n,`trailTurbulence`,0,8,.01,`turbulence`),r(u,n,`trailNoiseStrength`,0,4,.01,`noise strength`),r(u,n,`trailNoiseFrequency`,.1,10,.01,`noise frequency`),r(u,n,`trailWarp`,0,1.5,.01,`domain warp`),r(u,n,`trailCurl`,0,3,.01,`axial swirl`),r(u,n,`trailVortex`,0,2,.01,`vortex roll-up`),r(u,n,`trailRingFrequency`,0,3,.01,`rings / metre`),r(u,n,`trailRingSpeed`,0,10,.05,`ring speed`),r(u,n,`trailTongue`,.2,3,.01,`tongue stretch`),r(u,n,`trailStreamStretch`,.2,3,.01,`streamwise stretch`),r(u,n,`trailFlicker`,0,2,.01,`flicker`),r(u,n,`trailOctaves`,1,5,1,`detail octaves`);let d=c.addFolder(`Temperature & radiance`);r(d,n,`trailTempCore`,1e3,5e3,10,`core temperature (K)`),r(d,n,`trailTempEdge`,1e3,4e3,10,`edge temperature (K)`),r(d,n,`trailEmissionCurve`,1,6,.01,`radiance exponent`),r(d,n,`trailHeatFocus`,.05,3,.01,`heat focus`),r(d,n,`trailHeatFalloff`,.05,4,.01,`heat falloff`),r(d,n,`trailHeatFollow`,0,1,.01,`heat follows noise`),r(d,n,`trailTailHeat`,0,1,.01,`spent-gas heat`),r(d,n,`trailScatter`,0,4,.01,`scatter`),r(d,n,`trailScatterFalloff`,.2,8,.05,`scatter falloff`),r(d,n,`trailPalette`,0,1,.01,`palette vs physics`),d.addColor(n,`colorFlameMid`).name(`flame mid`),d.addColor(n,`colorFlameEdge`).name(`flame edge`),d.addColor(n,`colorFlameSmoke`).name(`flame smoke`);let f=c.addFolder(`Volume rendering`);r(f,n,`trailDensity`,0,6,.01,`density`),r(f,n,`trailSoot`,0,5,.01,`soot absorption`),r(f,n,`trailCoreClarity`,0,1,.01,`core clarity`),r(f,n,`trailGlow`,0,8,.01,`glow`),r(f,n,`trailOpacity`,0,2,.01,`opacity`),r(f,n,`trailSteps`,6,72,1,`raymarch steps`);let p=t.addFolder(`The wreckage`);r(p,n,`chunkCount`,0,28,1,`chunks`),r(p,n,`chunkScale`,.05,.8,.01,`chunk size`),r(p,n,`chunkSpeed`,0,30,.1,`throw speed`),r(p,n,`chunkForward`,0,2,.01,`downrange bias`),r(p,n,`chunkLoft`,0,1.5,.01,`loft`),r(p,n,`chunkGravity`,-50,-1,.1,`gravity`),r(p,n,`chunkSpin`,0,20,.1,`tumble rate`),r(p,n,`chunkCool`,.1,8,.05,`cool-down time`),r(p,n,`chunkLinger`,0,4,.05,`hold before sinking`),r(p,n,`chunkSink`,.1,4,.05,`sink time`);let m=t.addFolder(`Embers & sparks`);r(m,n,`emberRate`,0,900,1,`ember rate`),r(m,n,`emberSize`,.005,.5,.005,`ember size`),r(m,n,`emberSpeed`,0,15,.05,`ember speed`),r(m,n,`emberLifetime`,.1,8,.05,`ember lifetime`),r(m,n,`emberRise`,-3,8,.05,`ember rise`),r(m,n,`emberGlow`,0,4,.01,`ember glow`),r(m,n,`emberTurbulence`,0,3,.01,`ember turbulence`),r(m,n,`sparkRate`,0,900,1,`spark rate`),r(m,n,`sparkSize`,.005,.8,.005,`spark size`),r(m,n,`sparkSpeed`,0,40,.1,`spark speed`),r(m,n,`sparkLifetime`,.05,4,.01,`spark lifetime`),r(m,n,`sparkGravity`,-50,5,.1,`spark gravity`),r(m,n,`sparkStretch`,0,3,.01,`spark stretch`),e.gradient(m,n,`colorEmber`,`Ember colour`),e.gradient(m,n,`colorSpark`,`Spark colour`);let h=t.addFolder(`Smoke & grit`);r(h,n,`smokeRate`,0,500,1,`smoke rate`),r(h,n,`smokeSize`,.05,4,.01,`smoke size`),r(h,n,`smokeSpeed`,0,8,.05,`smoke speed`),r(h,n,`smokeLifetime`,.2,10,.05,`smoke lifetime`),r(h,n,`smokeOpacity`,0,1,.005,`smoke opacity`),r(h,n,`smokeRise`,-2,5,.01,`smoke rise`),r(h,n,`debrisSize`,.005,.4,.005,`grit size`),r(h,n,`debrisSpeed`,0,25,.1,`grit speed`),r(h,n,`debrisLifetime`,.1,5,.05,`grit lifetime`),r(h,n,`debrisGravity`,-50,0,.1,`grit gravity`),e.gradient(h,n,`colorSmoke`,`Smoke colour`),e.gradient(h,n,`colorDebris`,`Grit colour`);let g=t.addFolder(`Molten cracks`);r(g,n,`fissureRadius`,.5,16,.05,`reach`),r(g,n,`fissureLife`,.5,25,.1,`lifetime`),r(g,n,`fissureArms`,2,12,1,`main cracks`),r(g,n,`fissureWander`,0,6,.05,`meander`),r(g,n,`fissureBranches`,0,1,.01,`branch density`),r(g,n,`fissureBranchLength`,0,1,.01,`branch length`),r(g,n,`fissureWidth`,.01,1,.005,`seam width`),r(g,n,`fissureHeat`,0,4,.01,`core heat`),r(g,n,`fissurePulse`,0,5,.01,`heat-wave speed`),r(g,n,`fissureGrowth`,.5,40,.1,`spread speed`),r(g,n,`fissureRockSize`,0,1.2,.01,`lip rubble size`);let _=t.addFolder(`The crater`);r(_,n,`scorchRadius`,.2,12,.05,`scorch radius`),r(_,n,`scorchLife`,.5,20,.1,`scorch lifetime`),r(_,n,`scorchIntensity`,0,2,.01,`scorch intensity`),r(_,n,`shockRadius`,.5,25,.1,`shockwave radius`),_.addColor(n,`colorScorch`).name(`scorch`),_.addColor(n,`colorShockA`).name(`shockwave ring`),_.addColor(n,`colorShockB`).name(`shockwave crest`);let v=t.addFolder(`Launch & detonation`);r(v,n,`muzzleSize`,0,6,.05,`launch flare`),r(v,n,`muzzleIntensity`,0,5,.01,`launch intensity`),r(v,n,`castFlash`,0,2,.01,`flash on release`),v.addColor(n,`colorCastFlash`).name(`release flash colour`),r(v,n,`burstSize`,.2,18,.05,`fireball size`),r(v,n,`burstIntensity`,0,5,.01,`fireball intensity`),r(v,n,`burstTurbulence`,0,4,.01,`fireball turbulence`),r(v,n,`burstEmbers`,0,800,1,`burst embers`),r(v,n,`burstSparks`,0,600,1,`burst sparks`),r(v,n,`burstDebris`,0,400,1,`burst grit`),r(v,n,`burstSmoke`,0,300,1,`burst smoke`),r(v,n,`impactShake`,0,3,.01,`shake`),r(v,n,`shakeDuration`,.1,4,.01,`shake duration`),r(v,n,`impactFlash`,0,2,.01,`screen flash`),r(v,n,`rumble`,0,.5,.005,`travel rumble`),v.addColor(n,`colorFlash`).name(`impact flash colour`);let y=t.addFolder(`Dynamic light`);r(y,n,`lightIntensity`,0,120,.5,`light intensity`),r(y,n,`lightRadius`,.5,50,.1,`light radius`),r(y,n,`lightFlicker`,0,1,.01,`light gutter`),r(y,n,`lightFlickerSpeed`,1,60,.5,`gutter rate`),y.addColor(n,`lightColor`).name(`light colour`),this.meteorFolder=t}_buildBeam(){let t=this.gui.addFolder(`✦  Nova Beam`),n=b.beam,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,2,60,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`charge`,0,3,.01,`wind-up time`),r(i,n,`speed`,5,400,1,`travel speed`),r(i,n,`lifetime`,.05,8,.01,`burn time`),r(i,n,`fadeTime`,.05,4,.01,`collapse time`),r(i,n,`cooldown`,0,6,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`Where it leaves the hands`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(a,n,`endHeight`,0,4,.01,`height at target`);let o=t.addFolder(`The column`);r(o,n,`radiusNear`,.01,3,.01,`radius at hands`),r(o,n,`radius`,.02,5,.01,`radius at target`),r(o,n,`radiusCurve`,.1,4,.01,`radius curve`),r(o,n,`flare`,0,4,.01,`flare at target`),r(o,n,`flareWidth`,.02,1,.01,`flare width`),r(o,n,`throb`,0,.6,.005,`pressure waves`),r(o,n,`throbScale`,0,12,.1,`waves / length`),r(o,n,`throbSpeed`,0,10,.05,`wave speed`),r(o,n,`wander`,0,1,.005,`axis drift`),r(o,n,`wanderScale`,.1,6,.05,`drift scale`),r(o,n,`wanderSpeed`,0,5,.01,`drift speed`);let s=t.addFolder(`Core, sheath & halo`);r(s,n,`coreWidth`,.05,1.5,.01,`core width`),r(s,n,`coreSharp`,.1,8,.05,`core focus`),r(s,n,`coreFill`,0,3,.01,`core fill`),r(s,n,`shellWidth`,.2,3,.01,`sheath width`),r(s,n,`shellRim`,0,3,.01,`sheath rim`),r(s,n,`shellFill`,0,1.5,.01,`sheath fill`),r(s,n,`shellOpacity`,0,2,.01,`sheath opacity`),r(s,n,`edgePower`,.2,8,.05,`rim falloff`),r(s,n,`haloWidth`,.5,8,.05,`halo width`),r(s,n,`haloRim`,.5,10,.05,`halo falloff`),r(s,n,`haloOpacity`,0,2,.01,`halo opacity`);let c=t.addFolder(`Surface & flow`);r(c,n,`ripple`,0,1,.005,`surface ripple`),r(c,n,`rippleBands`,.1,8,.05,`ripples around`),r(c,n,`rippleScale`,.1,12,.05,`ripples along`),r(c,n,`rippleSpeed`,0,12,.05,`ripple crawl`),r(c,n,`streak`,0,3,.01,`filaments`),r(c,n,`streakSharp`,0,1,.01,`filament sharpness`),r(c,n,`streakScale`,.2,20,.1,`filaments / length`),r(c,n,`streakBands`,.2,10,.05,`filaments around`),r(c,n,`streakGlow`,0,4,.01,`filament heat`),r(c,n,`flowSpeed`,0,30,.1,`flow speed`),r(c,n,`mouthGlow`,0,6,.05,`muzzle heat`),r(c,n,`mouthLength`,.005,.5,.005,`muzzle length`),r(c,n,`tipGlow`,0,6,.05,`burning-end heat`),r(c,n,`tipLength`,.005,.5,.005,`burning-end length`),r(c,n,`softFade`,.02,3,.01,`soft intersection`);let l=t.addFolder(`Beam colour`);l.addColor(n,`colorCore`).name(`axis`),l.addColor(n,`colorInner`).name(`inner`),l.addColor(n,`colorOuter`).name(`sheath`),l.addColor(n,`colorHalo`).name(`halo`),r(l,n,`glow`,0,8,.01,`glow`),r(l,n,`opacity`,0,2,.01,`opacity`);let u=t.addFolder(`The coils`);r(u,n,`coils`,0,8,1,`ribbons`),r(u,n,`coilTurns`,-8,8,.05,`turns over length`),r(u,n,`coilSpeed`,-6,6,.01,`roll speed`),r(u,n,`coilRadius`,.2,4,.01,`ride radius`),r(u,n,`coilFlare`,0,4,.01,`flare at target`),r(u,n,`coilWidth`,.005,.6,.005,`width at hands`),r(u,n,`coilWidthTip`,.05,6,.01,`width at target`),r(u,n,`coilSharp`,.2,8,.05,`edge falloff`),r(u,n,`coilPulse`,0,1,.01,`charge pulse`),r(u,n,`coilPulseFreq`,0,12,.05,`pulses / length`),r(u,n,`coilPulseSpeed`,-8,8,.05,`pulse speed`),r(u,n,`coilGlow`,0,14,.01,`glow`),r(u,n,`coilOpacity`,0,3,.01,`opacity`),u.addColor(n,`colorCoil`).name(`ribbon core`),u.addColor(n,`colorCoilEdge`).name(`ribbon edge`);let d=t.addFolder(`Shock discs`);r(d,n,`rings`,0,12,1,`discs`),r(d,n,`ringSpeed`,0,6,.01,`trips / second`),r(d,n,`ringInner`,.2,4,.01,`inner lip`),r(d,n,`ringOuter`,.3,6,.01,`outer lip`),r(d,n,`ringSwell`,0,3,.01,`swell downrange`),r(d,n,`ringFade`,0,1,.01,`fade downrange`),r(d,n,`ringSharp`,.2,8,.05,`band sharpness`),r(d,n,`ringGlow`,0,8,.01,`glow`),r(d,n,`ringOpacity`,0,2,.01,`opacity`),d.addColor(n,`colorRing`).name(`disc colour`);let f=t.addFolder(`The charge`);r(f,n,`orbSize`,.02,2,.01,`orb radius`),r(f,n,`orbThrob`,0,.6,.005,`orb pulse`),r(f,n,`orbThrobSpeed`,0,20,.1,`pulse rate`),r(f,n,`orbTurbulence`,0,1,.01,`surface turbulence`),r(f,n,`orbScale`,.2,8,.05,`surface scale`),r(f,n,`orbFlow`,0,5,.01,`surface crawl`),r(f,n,`orbBands`,.5,15,.1,`filament scale`),r(f,n,`orbRim`,.2,6,.05,`rim falloff`),r(f,n,`orbGlow`,0,8,.01,`glow`),r(f,n,`orbOpacity`,0,2,.01,`opacity`),r(f,n,`intakeRate`,0,900,1,`intake rate`),r(f,n,`intakeRadius`,.2,8,.05,`intake radius`),r(f,n,`intakeSpeed`,.5,25,.1,`intake speed`),r(f,n,`chargeShake`,0,.5,.005,`wind-up rumble`);let p=t.addFolder(`What the floor does`);r(p,n,`scorchRate`,.05,8,.05,`burns / metre`),r(p,n,`scorchRadius`,.05,4,.05,`burn radius`),r(p,n,`scorchLife`,.5,20,.1,`burn lifetime`),r(p,n,`scorchIntensity`,0,2,.01,`burn intensity`),r(p,n,`dustRate`,0,20,.1,`dust rings / sec`),r(p,n,`dustRadius`,.2,10,.05,`dust ring radius`),r(p,n,`dustLife`,.1,5,.05,`dust ring lifetime`),r(p,n,`shockRate`,0,20,.1,`shock rings / sec`),r(p,n,`shockRadius`,.5,25,.1,`shockwave radius`),p.addColor(n,`colorScorch`).name(`scorch`),p.addColor(n,`colorEmber`).name(`ember`),p.addColor(n,`colorDustA`).name(`dust`),p.addColor(n,`colorDustB`).name(`dust crest`),p.addColor(n,`colorShockA`).name(`shockwave ring`),p.addColor(n,`colorShockB`).name(`shockwave crest`);let m=t.addFolder(`Sparks & motes`);r(m,n,`sparkRate`,0,1200,1,`spark rate`),r(m,n,`sparkSize`,.005,.8,.005,`spark size`),r(m,n,`sparkSpeed`,0,40,.1,`spark speed`),r(m,n,`sparkLifetime`,.05,4,.01,`spark lifetime`),r(m,n,`sparkGravity`,-50,5,.1,`spark gravity`),r(m,n,`sparkStretch`,0,3,.01,`spark stretch`),r(m,n,`sparkForward`,0,4,.01,`downrange drag`),r(m,n,`moteRate`,0,600,1,`mote rate`),r(m,n,`moteSize`,.005,.4,.005,`mote size`),r(m,n,`moteSpeed`,0,12,.05,`mote speed`),r(m,n,`moteLifetime`,.1,8,.05,`mote lifetime`),r(m,n,`moteRise`,-3,8,.05,`mote rise`),r(m,n,`moteTurbulence`,0,3,.01,`mote turbulence`),e.gradient(m,n,`colorSpark`,`Spark colour`),e.gradient(m,n,`colorMote`,`Mote colour`);let h=t.addFolder(`Steam & debris`);r(h,n,`smokeRate`,0,500,1,`steam rate`),r(h,n,`smokeSize`,.05,4,.01,`steam size`),r(h,n,`smokeSpeed`,0,8,.05,`steam speed`),r(h,n,`smokeLifetime`,.2,8,.05,`steam lifetime`),r(h,n,`smokeOpacity`,0,1,.005,`steam opacity`),r(h,n,`smokeRise`,-2,4,.01,`steam rise`),r(h,n,`debrisRate`,0,300,1,`debris rate`),r(h,n,`debrisSize`,.005,.4,.005,`debris size`),r(h,n,`debrisSpeed`,0,25,.1,`debris speed`),r(h,n,`debrisLifetime`,.1,5,.05,`debris lifetime`),r(h,n,`debrisGravity`,-50,0,.1,`debris gravity`),e.gradient(h,n,`colorSmoke`,`Steam colour`),e.gradient(h,n,`colorDebris`,`Debris colour`);let g=t.addFolder(`Release, impact & burn`);r(g,n,`muzzleSize`,.05,8,.05,`release shell`),r(g,n,`muzzleIntensity`,0,5,.01,`release intensity`),r(g,n,`castFlash`,0,2,.01,`flash on release`),g.addColor(n,`colorCastFlash`).name(`release flash colour`),r(g,n,`burstSize`,.2,18,.05,`impact shell`),r(g,n,`burstIntensity`,0,5,.01,`impact intensity`),r(g,n,`burstSparks`,0,800,1,`impact sparks`),r(g,n,`burstDebris`,0,400,1,`impact debris`),r(g,n,`pulseRate`,0,12,.1,`burn shells / sec`),r(g,n,`pulseSize`,.1,10,.05,`burn shell size`),r(g,n,`pulseIntensity`,0,5,.01,`burn shell intensity`),r(g,n,`splashRate`,0,900,1,`back-splash rate`),r(g,n,`impactShake`,0,3,.01,`shake`),r(g,n,`shakeDuration`,.1,4,.01,`shake duration`),r(g,n,`impactFlash`,0,2,.01,`screen flash`),r(g,n,`rumble`,0,.5,.005,`travel rumble`),r(g,n,`burnShake`,0,.5,.005,`burn rumble`),g.addColor(n,`colorBurstA`).name(`impact shell`),g.addColor(n,`colorBurstB`).name(`impact body`),g.addColor(n,`colorBurstC`).name(`impact arcs`),g.addColor(n,`colorFlash`).name(`impact flash colour`);let _=t.addFolder(`Dynamic light`);r(_,n,`lightIntensity`,0,120,.5,`beam intensity`),r(_,n,`lightRadius`,.5,60,.1,`beam radius`),r(_,n,`lightPulse`,0,1,.01,`hum depth`),r(_,n,`lightPulseSpeed`,0,30,.1,`hum rate`),r(_,n,`muzzleLightIntensity`,0,120,.5,`hand intensity`),r(_,n,`muzzleLightRadius`,.5,40,.1,`hand radius`),_.addColor(n,`lightColor`).name(`light colour`),this.beamFolder=t}_buildSnare(){let t=this.gui.addFolder(`◈  Voltaic Snare`),n=b.snare,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,.5,14,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,300,1,`leash speed`),r(i,n,`snapTime`,.02,1.5,.01,`snap-open time`),r(i,n,`lifetime`,.1,12,.05,`hold time`),r(i,n,`fadeTime`,.05,4,.01,`collapse time`),r(i,n,`cooldown`,0,8,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The leash`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(a,n,`leashStrands`,0,6,1,`filaments`),r(a,n,`leashSag`,-3,3,.01,`mid-span bow`),r(a,n,`leashSpread`,0,2,.01,`fan`),r(a,n,`leashCling`,0,1.5,.01,`height at the tip`),r(a,n,`leashKink`,0,2,.01,`kink amplitude`),r(a,n,`leashWidth`,.1,4,.01,`ribbon width`);let o=t.addFolder(`The column`);r(o,n,`strands`,0,16,1,`filaments`),r(o,n,`height`,.5,24,.1,`height`),r(o,n,`heightCurve`,.1,4,.01,`climb curve`),r(o,n,`throat`,.005,1,.005,`throat, × footprint`),r(o,n,`columnSpread`,.01,1,.005,`top, × footprint`),r(o,n,`columnCurve`,.1,5,.01,`opening curve`),r(o,n,`columnFlare`,0,1,.005,`top flare`),r(o,n,`columnTwist`,-4,4,.01,`twist over height`),r(o,n,`columnSpin`,-4,4,.01,`spin`),r(o,n,`columnKink`,0,2,.01,`kink amplitude`),r(o,n,`columnWidth`,.1,6,.01,`ribbon width`),r(o,n,`columnTaper`,.05,2,.01,`taper to the top`);let s=t.addFolder(`The tendrils`);r(s,n,`tendrils`,0,20,1,`tendrils`),r(s,n,`tendrilInner`,0,1,.005,`start, × footprint`),r(s,n,`tendrilReach`,.05,1.6,.01,`end, × footprint`),r(s,n,`tendrilCurve`,.1,4,.01,`reach curve`),r(s,n,`tendrilWander`,0,4,.01,`veer`),r(s,n,`tendrilArch`,0,3,.01,`hop off the floor`),r(s,n,`tendrilHug`,.005,1,.005,`floor clearance`),r(s,n,`tendrilSpin`,-2,2,.005,`fan rotation`),r(s,n,`tendrilKink`,0,2,.01,`kink amplitude`),r(s,n,`tendrilWidth`,.05,4,.01,`ribbon width`),r(s,n,`tendrilDim`,0,1,.01,`dim vs the column`);let c=t.addFolder(`The rim arcs`);r(c,n,`rimArcs`,0,14,1,`arcs`),r(c,n,`rimSpan`,.01,1,.005,`arc span, × the circle`),r(c,n,`rimSpeed`,-3,3,.01,`travel speed`),r(c,n,`rimHeight`,0,3,.01,`hop height`),r(c,n,`rimJitter`,0,1,.01,`radial wobble`),r(c,n,`rimKink`,0,2,.01,`kink amplitude`),r(c,n,`rimWidth`,.05,4,.01,`ribbon width`),r(c,n,`rimDim`,0,1,.01,`dim vs the column`);let l=t.addFolder(`Filaments & flicker`);r(l,n,`jitter`,0,4,.01,`kink master`),r(l,n,`jitterScale`,.05,8,.01,`kinks / metre`),r(l,n,`octaves`,1,5,1,`octaves`),r(l,n,`jitterFalloff`,.1,.95,.01,`octave falloff`),r(l,n,`crawl`,-20,20,.1,`kink crawl`),r(l,n,`pinch`,.01,.5,.005,`end pinch`),r(l,n,`restrike`,.5,90,.5,`restrikes / sec`),r(l,n,`flicker`,0,1,.01,`brightness stutter`),r(l,n,`flickerSpeed`,1,120,1,`stutter rate`),r(l,n,`strandFlash`,0,1,.01,`filament blink`);let u=t.addFolder(`The ribbon & colour`);r(u,n,`width`,.005,.4,.001,`filament width`),r(u,n,`coreSharp`,.5,12,.05,`core sharpness`),r(u,n,`glowWidth`,1,30,.1,`halo width`),r(u,n,`glowFalloff`,.2,8,.05,`halo falloff`),r(u,n,`glowOpacity`,0,2,.01,`halo opacity`),r(u,n,`softFade`,.02,3,.01,`soft intersection`),r(u,n,`glow`,0,8,.01,`glow`),r(u,n,`opacity`,0,2,.01,`opacity`),u.addColor(n,`colorCore`).name(`core`),u.addColor(n,`colorInner`).name(`inner`),u.addColor(n,`colorOuter`).name(`outer`),u.addColor(n,`colorHalo`).name(`halo`);let d=t.addFolder(`The field on the floor`);r(d,n,`fieldBoundary`,.02,2,.01,`band thickness`),r(d,n,`fieldBoundaryGlow`,0,8,.05,`band glow`),r(d,n,`fieldFill`,0,2,.01,`interior fill`),r(d,n,`fieldFalloff`,.1,5,.05,`fill falloff`),r(d,n,`fieldVeins`,0,3,.01,`burnt veins`),r(d,n,`fieldVeinScale`,.1,8,.05,`veins / metre`),r(d,n,`fieldVeinSharp`,0,1,.01,`vein sharpness`),r(d,n,`fieldWarp`,0,2,.01,`domain warp`),r(d,n,`fieldCrawl`,-4,4,.01,`vein crawl`),r(d,n,`fieldRings`,0,12,.1,`pressure rings`),r(d,n,`fieldRingSpeed`,-6,6,.01,`ring speed`),r(d,n,`fieldSpokes`,0,96,1,`boundary ticks`),r(d,n,`fieldSpokeLength`,.05,3,.01,`tick length`),r(d,n,`fieldSpin`,-2,2,.005,`tick spin`),r(d,n,`fieldCore`,0,4,.01,`centre pool`),r(d,n,`fieldCoreSize`,.02,1,.005,`pool size, × footprint`),r(d,n,`fieldPulse`,0,1,.01,`pulse`),r(d,n,`fieldPulseSpeed`,0,10,.05,`pulse speed`),r(d,n,`fieldOpacity`,0,2,.01,`opacity`),r(d,n,`fieldHeight`,.005,.4,.005,`hover height`),d.addColor(n,`colorField`).name(`field`),d.addColor(n,`colorFieldEdge`).name(`band & pool`);let f=t.addFolder(`Burns on the ground`);r(f,n,`arcRate`,0,30,.1,`rim burns / sec`),r(f,n,`arcRadius`,.1,8,.05,`burn radius`),r(f,n,`arcLife`,.05,5,.05,`burn lifetime`),r(f,n,`arcIntensity`,0,3,.01,`burn intensity`),r(f,n,`arcBranches`,0,3,.01,`branch detail`),r(f,n,`trailRate`,.05,8,.05,`leash burns / metre`),r(f,n,`scorchRadius`,.05,8,.05,`scorch radius`),r(f,n,`scorchLife`,.5,20,.1,`scorch lifetime`),r(f,n,`scorchIntensity`,0,2,.01,`scorch intensity`),r(f,n,`shockRadius`,.5,25,.1,`shockwave radius`),r(f,n,`ringRate`,0,12,.1,`dust rings / sec`),f.addColor(n,`colorArc`).name(`burn`),f.addColor(n,`colorEmber`).name(`ember`),f.addColor(n,`colorScorch`).name(`scorch`),f.addColor(n,`colorShockA`).name(`shockwave ring`),f.addColor(n,`colorShockB`).name(`shockwave crest`);let p=t.addFolder(`Sparks & updraft`);r(p,n,`sparkRate`,0,1200,1,`spark rate`),r(p,n,`sparkSize`,.005,.8,.005,`spark size`),r(p,n,`sparkSpeed`,0,40,.1,`spark speed`),r(p,n,`sparkLifetime`,.05,4,.01,`spark lifetime`),r(p,n,`sparkGravity`,-50,5,.1,`spark gravity`),r(p,n,`sparkStretch`,0,3,.01,`spark stretch`),r(p,n,`updraftRate`,0,900,1,`updraft rate`),r(p,n,`updraftSize`,.005,.4,.005,`updraft size`),r(p,n,`updraftSpeed`,0,25,.1,`pull-in speed`),r(p,n,`updraftLifetime`,.1,8,.05,`updraft lifetime`),r(p,n,`updraftRise`,-5,25,.1,`lift`),r(p,n,`updraftInset`,0,.95,.01,`pick-up inset`),r(p,n,`updraftTurbulence`,0,3,.01,`updraft swirl`),e.gradient(p,n,`colorSpark`,`Spark colour`),e.gradient(p,n,`colorUpdraft`,`Updraft colour`);let m=t.addFolder(`Smoke & debris`);r(m,n,`smokeRate`,0,500,1,`smoke rate`),r(m,n,`smokeSize`,.05,4,.01,`smoke size`),r(m,n,`smokeSpeed`,0,8,.05,`smoke speed`),r(m,n,`smokeLifetime`,.2,8,.05,`smoke lifetime`),r(m,n,`smokeOpacity`,0,1,.005,`smoke opacity`),r(m,n,`smokeRise`,-2,4,.01,`smoke rise`),r(m,n,`debrisRate`,0,300,1,`debris rate`),r(m,n,`debrisSize`,.005,.4,.005,`debris size`),r(m,n,`debrisSpeed`,0,25,.1,`debris speed`),r(m,n,`debrisLifetime`,.1,5,.05,`debris lifetime`),r(m,n,`debrisGravity`,-50,0,.1,`debris gravity`),e.gradient(m,n,`colorSmoke`,`Smoke colour`),e.gradient(m,n,`colorDebris`,`Debris colour`);let h=t.addFolder(`Throw, snap & hold`);r(h,n,`muzzleSize`,.05,6,.05,`muzzle size`),r(h,n,`muzzleIntensity`,0,5,.01,`muzzle intensity`),r(h,n,`castFlash`,0,2,.01,`flash on release`),r(h,n,`burstSize`,.2,14,.05,`snap shell size`),r(h,n,`burstIntensity`,0,5,.01,`snap shell intensity`),r(h,n,`burstSparks`,0,600,1,`snap sparks`),r(h,n,`burstDebris`,0,300,1,`snap debris`),r(h,n,`pulseRate`,0,12,.1,`hold shells / sec`),r(h,n,`pulseSize`,.1,10,.05,`hold shell size`),r(h,n,`pulseIntensity`,0,5,.01,`hold shell intensity`),r(h,n,`impactShake`,0,3,.01,`shake`),r(h,n,`shakeDuration`,.1,4,.01,`shake duration`),r(h,n,`holdShake`,0,.5,.005,`hold rumble`),r(h,n,`impactFlash`,0,2,.01,`screen flash`),r(h,n,`rumble`,0,.5,.005,`travel rumble`),h.addColor(n,`colorCastFlash`).name(`release flash colour`),h.addColor(n,`colorBurstA`).name(`shell`),h.addColor(n,`colorBurstB`).name(`shell body`),h.addColor(n,`colorBurstC`).name(`shell arcs`),h.addColor(n,`colorFlash`).name(`snap flash colour`);let g=t.addFolder(`Dynamic light`);r(g,n,`lightIntensity`,0,120,.5,`light intensity`),r(g,n,`lightRadius`,.5,50,.1,`light radius`),r(g,n,`lightHeight`,0,1,.01,`height up the column`),r(g,n,`lightFlicker`,0,1,.01,`light gutter`),r(g,n,`lightFlickerSpeed`,1,90,1,`gutter rate`),g.addColor(n,`lightColor`).name(`light colour`),this.snareFolder=t}_buildGlacier(){let t=this.gui.addFolder(`❆  Glacial Crown`),n=b.glacier,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,.5,14,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,200,1,`front speed`),r(i,n,`snapTime`,.02,1.5,.01,`freeze-out time`),r(i,n,`lifetime`,.2,14,.05,`hold time`),r(i,n,`shatterDelay`,0,4,.01,`delay before it breaks`),r(i,n,`shatterStagger`,0,3,.01,`break stagger`),r(i,n,`sinkTime`,.05,5,.01,`crumble time`),r(i,n,`cooldown`,0,8,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`Where the front leaves the hand`);r(a,n,`handHeight`,0,3,.01,`hand height`),r(a,n,`handForward`,-1,3,.01,`hand forward`),r(a,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(a,n,`muzzleSize`,.05,6,.05,`muzzle size`),r(a,n,`muzzleIntensity`,0,5,.01,`muzzle intensity`),r(a,n,`castFlash`,0,2,.01,`flash on release`),a.addColor(n,`colorCastFlash`).name(`release flash colour`);let o=t.addFolder(`Filling the footprint`);r(o,n,`spikeCount`,1,320,1,`shards`),r(o,n,`density`,.1,2,.01,`density`),r(o,n,`ringShare`,0,1,.01,`share on the wall`),r(o,n,`coreShare`,0,.5,.01,`share on the spire`),r(o,n,`lateShare`,0,.5,.01,`share held back`),r(o,n,`ringSeat`,.2,1.4,.01,`wall seat, × footprint`),r(o,n,`ringScatter`,0,.6,.005,`wall jitter, × footprint`),r(o,n,`skirtSeat`,0,1.4,.01,`skirt inner lip, × footprint`),r(o,n,`skirtBand`,.02,1.4,.01,`skirt width, × footprint`),r(o,n,`skirtBias`,.2,3,.01,`skirt crowding`),r(o,n,`coreSpread`,.01,.6,.005,`spire cluster, × footprint`);let s=t.addFolder(`Silhouette`);r(s,n,`ringHeight`,.2,12,.05,`wall height`),r(s,n,`ringWave`,0,1,.01,`crest unevenness`),r(s,n,`skirtHeight`,.05,6,.05,`skirt height`),r(s,n,`coreHeight`,.2,12,.05,`spire height`),r(s,n,`heightJitter`,0,1.5,.01,`height jitter`),r(s,n,`ringLean`,-1.5,1.5,.01,`wall lean (0 = a fence)`),r(s,n,`skirtLean`,-1.5,1.5,.01,`skirt lean`),r(s,n,`coreLean`,-1.5,1.5,.01,`spire lean`),r(s,n,`leanJitter`,0,3,.01,`lean jitter`),r(s,n,`fan`,0,1.6,.01,`splay off the radius`),r(s,n,`twist`,0,1,.01,`random yaw`),r(s,n,`rubble`,0,1,.01,`rubble fraction`),r(s,n,`rubbleScale`,.05,1,.01,`rubble height`);let c=t.addFolder(`The crystal`);r(c,n,`radius`,.05,1.2,.005,`base radius`),r(c,n,`radiusJitter`,0,1.5,.01,`radius jitter`),r(c,n,`taper`,.01,.9,.01,`tip taper`),r(c,n,`facets`,3,12,1,`facets`),r(c,n,`roughness`,0,1,.01,`facet roughness`),r(c,n,`bend`,0,1.5,.01,`bend`);let l=t.addFolder(`The bloom`);r(l,n,`sweepTime`,0,3,.01,`sweep around the ring`),r(l,n,`skirtDelay`,0,2,.01,`skirt delay`),r(l,n,`skirtWave`,0,2,.01,`skirt wave`),r(l,n,`coreDelay`,0,2,.01,`spire delay`),r(l,n,`stagger`,0,1,.005,`random stagger`),r(l,n,`bloomSpread`,0,1,.01,`late shards spread`),r(l,n,`riseTime`,.02,1.5,.01,`rise time`),r(l,n,`riseOvershoot`,0,1.5,.01,`punch overshoot`),r(l,n,`settle`,.05,2,.01,`settle`);let u=t.addFolder(`Prismatic glass`);r(u,n,`opacity`,0,1,.01,`opacity`),r(u,n,`body`,0,2,.01,`body (0 = pure edges)`),r(u,n,`edgePower`,.5,8,.01,`edge tightness`),r(u,n,`edgeGain`,0,6,.01,`edge gain`),r(u,n,`dispersion`,0,1,.01,`chromatic split`),r(u,n,`pipe`,0,5,.01,`piped light`),r(u,n,`tipBias`,.2,6,.01,`crowding to the point`),r(u,n,`bands`,0,8,.05,`travelling bands`),r(u,n,`pulseSpeed`,-4,4,.01,`band speed`),r(u,n,`tipStart`,0,1,.01,`tip start`),r(u,n,`tipGlow`,0,6,.01,`tip glow`),r(u,n,`stria`,0,3,.01,`flow lines`),r(u,n,`striaScale`,.5,24,.1,`flow line scale`),r(u,n,`envIntensity`,0,3,.01,`env reflection`),r(u,n,`specular`,0,8,.05,`sun glint`),r(u,n,`glow`,0,4,.01,`glow`),r(u,n,`birthGlow`,0,6,.01,`birth flash`),r(u,n,`birthFade`,.02,3,.01,`birth fade`),u.addColor(n,`colorGlass`).name(`body`),u.addColor(n,`colorEdge`).name(`edge & glint`),u.addColor(n,`colorPrismA`).name(`dispersion A`),u.addColor(n,`colorPrismB`).name(`dispersion B`),u.addColor(n,`colorCore`).name(`piped light`),u.addColor(n,`colorTip`).name(`tip`);let d=t.addFolder(`Freeze front & shatter`);r(d,n,`frontRough`,0,1.5,.01,`front raggedness`),r(d,n,`frontWidth`,.01,.8,.01,`front width`),r(d,n,`frontGlow`,0,8,.05,`front glow`),r(d,n,`shatterScale`,1,24,.1,`break-up cells`),r(d,n,`shatterEdge`,.005,.4,.005,`break edge width`),r(d,n,`shatterGlow`,0,8,.05,`break glow`);let f=t.addFolder(`The sheet on the floor`);r(f,n,`fieldBoundary`,.02,2,.01,`band thickness`),r(f,n,`fieldBoundaryGlow`,0,8,.05,`band glow`),r(f,n,`fieldFill`,0,2,.01,`interior fill`),r(f,n,`fieldFalloff`,.1,5,.05,`fill falloff`),r(f,n,`fieldPlates`,0,3,.01,`plate break-up`),r(f,n,`fieldPlateScale`,.2,10,.05,`plates / metre`),r(f,n,`fieldSeam`,0,3,.01,`seam rime`),r(f,n,`fieldFingers`,0,3,.01,`frost fingers`),r(f,n,`fieldFingerScale`,.1,8,.05,`fingers / metre`),r(f,n,`fieldWarp`,0,2,.01,`domain warp`),r(f,n,`fieldCrawl`,-4,4,.01,`finger crawl`),r(f,n,`fieldRings`,0,12,.1,`pressure rings`),r(f,n,`fieldRingSpeed`,-6,6,.01,`ring speed`),r(f,n,`fieldSweep`,0,3,.01,`cold sweep`),r(f,n,`fieldSweepSpeed`,-2,2,.01,`sweep speed`),r(f,n,`fieldCore`,0,4,.01,`centre pool`),r(f,n,`fieldCoreSize`,.02,1,.005,`pool size, × footprint`),r(f,n,`fieldPulse`,0,1,.01,`pulse`),r(f,n,`fieldPulseSpeed`,0,10,.05,`pulse speed`),r(f,n,`fieldOpacity`,0,2,.01,`opacity`),r(f,n,`fieldHeight`,.005,.4,.005,`hover height`),f.addColor(n,`colorField`).name(`sheet`),f.addColor(n,`colorFieldEdge`).name(`band & seams`);let p=t.addFolder(`The curtain of cold`);r(p,n,`veil`,0,2,.01,`opacity (0 hides it)`),r(p,n,`veilHeight`,.1,8,.05,`height`),r(p,n,`veilRadius`,.5,1.6,.005,`seat, × footprint`),r(p,n,`veilFlare`,-.5,1.5,.01,`outward lean`),r(p,n,`veilBillow`,0,1.5,.01,`silhouette lobes`),r(p,n,`veilScale`,.1,6,.05,`noise / metre`),r(p,n,`veilStretch`,.05,3,.01,`vertical stretch`),r(p,n,`veilFlow`,-4,4,.01,`fall speed`),r(p,n,`veilErode`,0,1,.01,`erosion with height`),r(p,n,`veilFalloff`,.2,6,.05,`thinning with height`),r(p,n,`veilSpin`,-1,1,.005,`rotation`),r(p,n,`veilSoftFade`,.02,3,.01,`soft intersection`),p.addColor(n,`colorVeil`).name(`curtain`),p.addColor(n,`colorVeilCrest`).name(`crest`);let m=t.addFolder(`Rime`);r(m,n,`trailFrostRate`,.05,10,.05,`trail rime / metre`),r(m,n,`trailFrostRadius`,.05,6,.05,`trail rime radius`),r(m,n,`frostSpread`,.2,4,.05,`impact rime, × footprint`),r(m,n,`frostLife`,.5,20,.1,`rime lifetime`),r(m,n,`frostIntensity`,0,2,.01,`rime intensity`),r(m,n,`frostCrystals`,0,4,.01,`snow grain`),r(m,n,`frostCollar`,0,8,.05,`collar, × shard radius`),r(m,n,`rimeRate`,0,20,.1,`rim rime / sec`),r(m,n,`rimeRadius`,.05,6,.05,`rim rime radius`),r(m,n,`shockRadius`,.5,25,.1,`shockwave radius`),r(m,n,`ringRate`,0,12,.1,`pressure rings / sec`),m.addColor(n,`colorFrost`).name(`snow`),m.addColor(n,`colorFrostEdge`).name(`snow shadow`),m.addColor(n,`colorShockA`).name(`shockwave ring`),m.addColor(n,`colorShockB`).name(`shockwave crest`);let h=t.addFolder(`Mist, glitter & snow`);r(h,n,`mistRate`,0,900,1,`mist rate`),r(h,n,`mistSize`,.05,4,.01,`mist size`),r(h,n,`mistSpeed`,0,8,.05,`mist speed`),r(h,n,`mistLifetime`,.2,8,.05,`mist lifetime`),r(h,n,`mistOpacity`,0,1,.005,`mist opacity`),r(h,n,`mistRise`,-3,3,.01,`mist rise (− falls)`),r(h,n,`mistTurbulence`,0,3,.01,`mist swirl`),r(h,n,`glitterRate`,0,900,1,`glitter rate`),r(h,n,`glitterSize`,.005,.4,.005,`glitter size`),r(h,n,`glitterSpeed`,0,20,.1,`glitter speed`),r(h,n,`glitterLifetime`,.1,8,.05,`glitter lifetime`),r(h,n,`glitterRise`,-3,8,.01,`glitter lift`),r(h,n,`glitterTurbulence`,0,3,.01,`glitter swirl`),r(h,n,`glitterGlow`,0,4,.01,`glitter glow`),r(h,n,`snowRate`,0,600,1,`snow rate`),r(h,n,`snowSize`,.005,.4,.005,`snow size`),r(h,n,`snowSpeed`,0,10,.05,`initial push`),r(h,n,`snowLifetime`,.2,10,.05,`snow lifetime`),r(h,n,`snowFall`,-12,2,.05,`snow gravity`),r(h,n,`snowTurbulence`,0,3,.01,`snow drift`),r(h,n,`snowGlow`,0,4,.01,`snow glow`),r(h,n,`snowInset`,.05,1.4,.01,`fall inset, × footprint`),r(h,n,`snowHeight`,.2,4,.05,`fall height, × wall`),e.gradient(h,n,`colorMist`,`Mist colour`),e.gradient(h,n,`colorGlitter`,`Glitter colour`),e.gradient(h,n,`colorSnow`,`Snow colour`);let g=t.addFolder(`Ice chips`);r(g,n,`shardSize`,.005,.5,.005,`chip size`),r(g,n,`shardSpeed`,0,30,.1,`chip speed`),r(g,n,`shardLifetime`,.1,6,.05,`chip lifetime`),r(g,n,`shardGravity`,-50,0,.1,`chip gravity`),r(g,n,`breachShards`,0,30,1,`chips on breach`),r(g,n,`shatterShards`,0,30,1,`chips on break-up`),e.gradient(g,n,`colorShard`,`Chip colour`);let _=t.addFolder(`Bloom & hold`);r(_,n,`burstSize`,.2,14,.05,`vapour shell size`),r(_,n,`burstIntensity`,0,5,.01,`vapour shell intensity`),r(_,n,`burstShards`,0,600,1,`bloom chips`),r(_,n,`burstMist`,0,400,1,`bloom mist`),r(_,n,`burstGlitter`,0,600,1,`bloom glitter`),r(_,n,`vapourRate`,0,12,.05,`hold shells / sec`),r(_,n,`vapourSize`,.1,10,.05,`hold shell size`),r(_,n,`vapourIntensity`,0,5,.01,`hold shell intensity`),r(_,n,`impactShake`,0,3,.01,`shake`),r(_,n,`shakeDuration`,.1,4,.01,`shake duration`),r(_,n,`holdShake`,0,.5,.005,`hold rumble`),r(_,n,`impactFlash`,0,2,.01,`screen flash`),r(_,n,`rumble`,0,.5,.005,`travel rumble`),_.addColor(n,`colorBurstA`).name(`shell`),_.addColor(n,`colorBurstB`).name(`shell body`),_.addColor(n,`colorBurstC`).name(`shell plates`),_.addColor(n,`colorFlash`).name(`bloom flash colour`);let v=t.addFolder(`Dynamic light`);r(v,n,`lightIntensity`,0,120,.5,`light intensity`),r(v,n,`lightRadius`,.5,50,.1,`light radius`),r(v,n,`lightHeight`,0,1,.01,`height up the crown`),v.addColor(n,`lightColor`).name(`light colour`),this.glacierFolder=t}_buildEnvironment(){let t=this.gui.addFolder(`Environment`),n=b.environment,r=e.range;r(t,n,`sunIntensity`,0,8,.01,`key intensity`),t.addColor(n,`sunColor`).name(`key colour`),r(t,n,`sunAzimuth`,0,Math.PI*2,.01,`key azimuth`),r(t,n,`sunElevation`,.05,1.5,.01,`key elevation`),r(t,n,`ambientIntensity`,0,3,.01,`ambient`),t.addColor(n,`ambientColor`).name(`ambient colour`),r(t,n,`hemiIntensity`,0,3,.01,`hemisphere`),r(t,n,`envIntensity`,0,3,.01,`env (IBL)`),r(t,n,`shadowRadius`,0,8,.05,`shadow softness`),r(t,n,`shadowBias`,-.01,.001,1e-4,`shadow bias`),r(t,n,`contactShadow`,0,1.5,.01,`contact shadow`);let i=t.addFolder(`Rim light`);r(i,n,`rimIntensity`,0,4,.01,`rim intensity`),i.addColor(n,`rimColor`).name(`rim colour`),r(i,n,`rimAzimuth`,0,Math.PI*2,.01,`rim azimuth`),r(i,n,`rimElevation`,.05,1.5,.01,`rim elevation`),i.addColor(n,`hemiSkyColor`).name(`hemi sky`),i.addColor(n,`hemiGroundColor`).name(`hemi bounce`);let a=t.addFolder(`Backdrop, fog & dust`);a.addColor(n,`backgroundColor`).name(`backdrop`),a.add(n,`fogEnabled`).name(`fog enabled`),a.addColor(n,`fogColor`).name(`fog colour`),r(a,n,`fogNear`,1,200,1,`fog near`),r(a,n,`fogFar`,10,400,1,`fog far`),r(a,n,`dustAmount`,0,3,.01,`floating dust`);let o=t.addFolder(`Stage floor`);o.add(n,`floorTexture`).name(`stone tile`),r(o,n,`floorTextureScale`,.5,24,.1,`tile size (m)`),r(o,n,`floorNormalScale`,0,3,.01,`relief strength`),r(o,n,`floorTexTint`,0,1,.01,`tint toward floor`),o.addColor(n,`floorColor`).name(`floor colour`),o.addColor(n,`floorTint`).name(`floor tint`),r(o,n,`floorRoughness`,.05,1,.01,`roughness`),r(o,n,`floorSheen`,0,1,.01,`sheen`),r(o,n,`floorPool`,0,1,.01,`light pool`)}_buildPost(){let t=this.gui.addFolder(`Post processing`),n=b.post,r=e.range;t.add(n,`enabled`).name(`enabled`),r(t,n,`exposure`,.1,3,.01,`exposure`),r(t,n,`bloomStrength`,0,3,.01,`bloom intensity`),r(t,n,`bloomRadius`,0,1.5,.01,`bloom radius`),r(t,n,`bloomThreshold`,0,2,.01,`bloom threshold`),r(t,n,`contrast`,.5,2,.01,`contrast`),r(t,n,`saturation`,0,2.5,.01,`saturation`),r(t,n,`temperature`,-.5,.5,.01,`temperature`),r(t,n,`lift`,-.2,.2,.005,`lift`),r(t,n,`gain`,.5,2,.01,`gain`),r(t,n,`vignette`,0,1.5,.01,`vignette`),r(t,n,`chromaticAberration`,0,3,.01,`chromatic aberration`),r(t,n,`grain`,0,.2,.001,`film grain`),r(t,n,`distortion`,0,.2,.001,`screen warp`),r(t,n,`flashStrength`,0,2,.01,`impact flash`)}_buildCamera(){let t=this.gui.addFolder(`Camera`),n=b.camera,r=e.range;r(t,n,`distance`,1,40,.1,`distance`).listen(),r(t,n,`minDistance`,1,20,.1,`min distance`),r(t,n,`maxDistance`,4,40,.1,`max distance`),r(t,n,`zoomSpeed`,.1,3,.01,`zoom speed`),r(t,n,`fov`,20,90,.5,`field of view`),r(t,n,`targetHeight`,0,4,.01,`target height`),r(t,n,`minPolar`,.05,1.5,.01,`min pitch`),r(t,n,`maxPolar`,.2,1.55,.01,`max pitch`),r(t,n,`damping`,.001,.5,.001,`follow damping`),r(t,n,`autoFrame`,0,1,.01,`auto framing`),t.add({clear:()=>this.hooks.onClear?.()},`clear`).name(`Clear effects (C)`)}_buildCharacter(){let t=this.gui.addFolder(`Character`),n=b.character,r=e.range;r(t,b.global,`animationSpeed`,.1,3,.01,`playback rate`).listen();let i=t.addFolder(`Casting`);r(i,n,`castBlendIn`,.01,1,.01,`blend into cast`),r(i,n,`castBlendOut`,.01,1.5,.01,`blend back to idle`),i.add(n,`turnToAim`).name(`turn to aim`),r(i,n,`turnRate`,1e-6,.02,1e-6,`turn follow`);let a=t.addFolder(`Lunge`);r(a,n,`castLean`,0,1.2,.01,`lunge lean`),r(a,n,`castRecoil`,0,.8,.005,`lunge recoil`),r(a,n,`castSettle`,.2,8,.05,`lunge settle`)}dispose(){this.gui.destroy()}};async function Cr(e){return ae({pack:`linear`,host:e,config:oe,AbilityManager:Jn,ParticleEngine:Be,DecalSystem:We,BurstSystem:qe,AimController:gr,frame:A,sigils:vr,Editor:Sr,systems:{fissures:ar},builders:{ice:`_buildIce`,thunder:`_buildThunder`,meteor:`_buildMeteor`,beam:`_buildBeam`,snare:`_buildSnare`,glacier:`_buildGlacier`}})}export{Cr as create};