import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{Dn as t,E as n,En as r,Gt as i,Hr as a,Ht as o,J as s,Jt as c,Kt as l,Lt as u,Mr as d,Nr as f,Pr as p,Sr as m,Tr as h,Wt as g,_,ai as v,at as y,cn as b,en as x,ft as S,gn as ee,h as te,i as ne,ii as re,in as ie,k as ae,l as C,lr as oe,lt as se,mn as ce,mr as le,nt as w,oi as ue,pn as de,q as fe,s as pe,tn as me,u as he,ut as ge,yn as _e,z as ve,zt as ye}from"./three.core-DmEIKn_3.js";import{t as be}from"./SkeletonUtils-CHxfGqZJ.js";import{t as xe}from"./lil-gui.esm-BsdZdNnU.js";import{n as Se,t as Ce}from"./HDRLoader-DyfA5Iyk.js";import{t as we}from"./GLTFLoader-Do_NaIGn.js";import{t as Te}from"./createRuntime-CRAiC2my.js";var Ee=e({CAST_ANIMATIONS:()=>De,CastShape:()=>Oe,DEFAULT_SETTINGS:()=>Pe,ELEMENTS:()=>ke,ELEMENT_META:()=>Ae,applySettings:()=>Fe,castShapeOf:()=>je,isSummon:()=>Me,resetSettings:()=>Ie,settings:()=>T,snapshotSettings:()=>Le,zoneRadiusOf:()=>Ne}),De=[`cast1`,`cast2`,`cast3`],T={global:{timeScale:1,speed:1,lifetime:1,glow:1,shaderIntensity:1,noiseStrength:1,noiseFrequency:1,noiseSpeed:1,turbulence:1,randomness:1,particleCount:1,particleLifetime:1,particleSpeed:1,particleSize:1,emissionRate:1,lightIntensity:1,lightRadius:1,distortion:1,fresnel:1,opacity:1,animationSpeed:1,cameraShake:1,explosionIntensity:1},aim:{shaftWidth:.42,headLength:2.6,headWidth:1.35,round:.12,startOffset:.9,edge:.09,edgeGlow:2.6,softness:.06,fill:.3,fillFalloff:1.1,opacity:1,stripes:.55,stripeSharp:.62,stripeDepth:.55,scrollSpeed:2.4,pulse:.28,pulseSpeed:2.2,noise:.45,noiseScale:1.6,noiseSpeed:.35,crystals:.55,crystalScale:2.4,baseRing:.62,baseRingWidth:.06,tipGlyph:.9,tipGlyphSize:1.15,tipSpin:.45,rangeArc:.55,reveal:.055,colorCore:`#ecfbff`,colorEdge:`#3fb4ff`,colorInvalid:`#ff6a5c`,height:.035},zone:{boundary:.34,boundaryGlow:1.8,boundaryBias:.35,liner:.05,softness:.05,fill:.22,fillFalloff:1.5,rings:2,ringWidth:.05,ringSpeed:.35,crawl:.75,crawlScale:1.3,crawlSpeed:.45,noise:.4,noiseScale:1.2,ticks:24,tickLength:.42,tickWidth:.2,tickSpin:.06,sweep:.55,sweepSpeed:.4,core:.85,coreSize:.4,crosshair:.5,crosshairLength:1.1,pulse:.22,pulseSpeed:2,reach:.7,reachWidth:.05,reachDashes:64,reachDashGap:.42,reachSpin:.03,reachLead:.9,reachSegments:192,opacity:1,reveal:.07,snap:1.18,height:.035,colorCore:`#eaf7ff`,colorEdge:`#7c6bff`,colorInvalid:`#ff6a5c`},character:{castBlendIn:.12,castBlendOut:.3,turnToAim:!0,turnRate:2e-4,castLean:.34,castRecoil:.16,castSettle:2.6},dummies:{enabled:!0,count:6,radius:13,minRadius:5,separation:2.4,height:1.78,bodyRadius:.42,watch:!0,turnRate:.02,corpseTime:4.5,dissolveTime:1.3,respawnDelay:2,hit:{enabled:!0,radius:1.5,zoneScale:1,impulse:6,lift:3.4,spin:1.4},look:{color:`#1b2029`,roughness:.78,metalness:.15,rimColor:`#6fd2ff`,rimPower:2.6,rimEmissive:1.5,edgeColor:`#8fe6ff`,edgeEmissive:6,edgeWidth:.12,dissolveDetail:9},ragdoll:{gravity:-19,damping:.06,iterations:7,brace:.45,radius:.075,friction:.75,bounce:.06,sleep:.03}},slice:{enabled:!0,height:.6,tilt:16,separation:.09,split:1.8,upper:{impulse:.78,lift:.72,spin:.55},lower:{impulse:.22,lift:.1,spin:.2},collide:{enabled:!0,radius:.09,bounce:.2,friction:.45,maxPush:.05},interiorColor:`#2a1a14`,interiorEmissive:.35,edgeColor:`#b9ff72`,edgeEmissive:4,edgeWidth:.014},flux:{range:28,minRange:3.5,speed:24,burstTime:.8,fadeTime:1.1,cooldown:1.4,castAnim:`cast3`,weave:.7,weaveWaves:.5,weaveWaves2:1.15,weaveRise:.7,launchHeight:1.35,flightHeight:1.9,riseDistance:4.5,trailSpan:11,coneLength:5.6,coneRadius:1.7,coneTip:.12,coneFlare:.7,coneRings:13,coneRibs:15,coneSpiralArms:2,coneSpiralTurns:1.4,coneSpiralSpin:.45,coneFlow:1.4,coneWire:1,coneSpiralWire:1.3,coneMesh:.5,coneSpiral:.62,coneFill:.4,coneFresnel:.85,coneFresnelPower:2.6,coneErode:.35,coneErodeScale:1.7,coneErodeSpeed:1.1,coneWobble:.15,coneWobbleScale:1.6,coneWobbleSpeed:1,coneHead:.03,coneNoseFade:.12,coneTailFade:.96,conePulse:1,conePulseFreq:2,conePulseSpeed:1.2,coneBurstFlare:.9,coneIntensity:1.5,coneOpacity:.85,coneSoftFade:.4,colorConeCore:`#ffbccd`,colorCone:`#ff2d55`,colorConeTail:`#4a0c22`,ligaments:14,bloodRate:3.2,bloodLife:.7,bloodThrow:3.6,bloodBack:1.15,bloodForward:.9,bloodBurstThrow:1.6,bloodSpread:1,bloodCarry:.32,bloodRootSpread:5,bloodGravity:7.5,bloodNeck:.72,bloodCurl:1.9,bloodWidth:.2,bloodTaper:1.5,bloodBeads:.7,bloodBeadFreq:2.2,bloodNeckDepth:.65,bloodGloss:28,bloodSheen:.9,bloodRim:.55,bloodOpacity:1,bloodSoftFade:.25,colorBloodDeep:`#26010a`,colorBlood:`#6e0512`,colorBloodSheen:`#ffb9bf`,colorBloodRim:`#c01526`,dropRate:90,dropRadius:.14,dropSize:.12,dropLifetime:1.1,dropGravity:9.5,dropStretch:.5,dropOpacity:1,dropGlow:1,burstDrops:160,colorDropA:`#d8455a`,colorDropB:`#8e0a19`,colorDropC:`#5e0611`,colorDropD:`#1e0206`,ribbons:9,ribbonSpan:13,ribbonLead:0,ribbonRadius:.95,ribbonCoil:.7,ribbonSpin:.3,ribbonSwell:.55,ribbonChaos:1.7,ribbonChaosScale:1.05,ribbonChaosSpeed:.45,ribbonStraight:.16,ribbonStraightRadius:.22,ribbonStraightChaos:.12,ribbonStraightWidth:.6,ribbonWidth:.3,ribbonWidthTip:.16,ribbonTwist:.9,ribbonTwistTurns:2,ribbonTwistSpeed:.35,ribbonTwistFace:.15,ribbonSharp:2,ribbonCore:40,ribbonPulse:1.1,ribbonPulseFreq:2,ribbonPulseSpeed:1.2,ribbonFlicker:.35,ribbonFlickerScale:6,ribbonFlickerSpeed:2.4,ribbonTailFade:.82,ribbonIntensity:1.05,ribbonOpacity:.72,ribbonSoftFade:.35,colorRibbonCore:`#ffa9c0`,colorRibbon:`#ff2447`,colorRibbonAlt:`#ff3d6e`,colorRibbonTail:`#54061e`,glintRate:300,glintRadius:2.2,glintSize:.17,glintLifetime:1.5,glintSpeed:1.2,glintRise:.15,glintDrift:.5,glintSpin:1.2,glintTurbulence:.35,glintGlow:2.6,castGlints:40,burstGlints:220,colorGlintA:`#ffffff`,colorGlintB:`#ffd0d8`,colorGlintC:`#ff3a5c`,colorGlintD:`#5e0c22`,warpSize:3.6,warpLens:.75,warpLensPower:1.7,warpChurn:.5,warpScale:1.6,warpSpeed:1.3,warpWave:.65,warpWaveRate:1.5,warpWaveWidth:.15,warpRipples:9,warpBurst:1.5,warpBurstLife:.7,warpBurstSpeed:16,warpBurstSize:1.6,warpBurstWidth:.2,warpStrength:1,moteRate:260,moteRadius:1.6,moteSize:.16,moteLifetime:3,moteSpeed:.8,moteRise:.22,moteDrift:.7,moteTurbulence:.75,moteOpacity:.1,moteGlow:1,castMotes:25,burstMotes:140,colorMoteA:`#ff7f92`,colorMoteB:`#e01e3c`,colorMoteC:`#6d0c1f`,colorMoteD:`#2a0510`,impactShake:.3,shakeDuration:.45,rumble:.028,burnShake:.045,lightColor:`#ff3a54`,lightIntensity:36,lightRadius:11,lightFlicker:.4,lightFlickerSpeed:7},voidslash:{range:30,minRange:4,speed:30,burstTime:.55,fadeTime:2.4,cooldown:1.2,castAnim:`cast1`,drift:.2,driftWaves:.18,driftRise:.4,launchHeight:1.3,flightHeight:1.7,riseDistance:5,lanceRows:14,lanceAround:8,lanceLength:4.5,lanceLead:0,lanceRadius:.5,lanceFlare:1.35,lanceScale:.17,lanceTipScale:.35,lanceLong:2.4,lanceTilt:.12,lanceJitter:.35,lanceFrayStart:.55,lanceLift:.55,lanceFraySpread:.35,lanceFlutter:.12,lanceFlutterSpeed:3,lanceVein:1.2,lanceVeinWidth:.16,lanceVeinFlow:3,lanceVeinSpeed:2.2,lanceTipGlow:1.4,lanceTipPow:3.5,lanceBurstSpeed:9,lanceBurstSpin:2.5,lanceBurstDrag:2.2,lanceBurstHeat:1,lanceIntensity:1.1,lanceRolloff:.5,lanceOpacity:1,lanceSoftFade:.2,colorLanceGlow:`#8a46ff`,colorLanceHot:`#efe4ff`,obsidianBands:3,obsidianPosterize:.85,obsidianScreenKey:.85,obsidianAmbient:.15,obsidianRim:.9,obsidianRimPower:2.6,obsidianEdge:.7,obsidianEdgeWidth:1.2,obsidianSpecular:.5,obsidianGloss:40,colorObsidianDeep:`#07040f`,colorObsidian:`#180d2e`,colorObsidianLit:`#3b2566`,colorObsidianEdge:`#a16bff`,beamStrands:4,beamSpan:12,beamLead:0,beamRadius:.16,beamCoil:3.5,beamSpin:1.2,beamWidth:.26,beamSatellite:.35,beamBow:.5,beamTailThin:.35,beamWander:.05,beamWanderScale:3,beamWanderSpeed:1.5,beamSoft:1.6,beamCore:14,beamCoreWeight:.8,beamFiber:.45,beamFiberScale:6,beamFiberSpeed:2.5,beamPulse:1,beamPulseFreq:2.2,beamPulseSpeed:2,beamHeadGlow:1.2,beamFlare:2,beamIntensity:2.4,beamOpacity:.9,beamSoftFade:.3,colorBeamCore:`#f4ecff`,colorBeam:`#9b5cff`,colorBeamTail:`#3a1680`,debrisCount:70,debrisSlivers:.5,debrisLife:1.5,debrisLead:-3,debrisRadius:.5,debrisThrow:2.6,debrisForward:.25,debrisSpread:.9,debrisCarry:.7,debrisDrag:1.2,debrisGravity:1,debrisSize:.12,debrisSizeVariance:.6,debrisLong:1.6,debrisSpin:.7,debrisGrowIn:.08,debrisShrinkOut:.6,debrisHot:.3,debrisHotGlow:1.2,debrisHotPulse:2.5,debrisFlash:.9,debrisFlashLife:.14,debrisIntensity:1.1,debrisRolloff:.5,debrisSoftFade:.2,colorDebrisGlow:`#8f4dff`,colorDebrisFlash:`#ece0ff`,ribbons:4,ribbonSpan:14,ribbonLead:-1.5,ribbonRadius:1.4,ribbonHeadRadius:.2,ribbonFlatten:.8,ribbonCoil:1.3,ribbonSpin:.2,ribbonBow:.45,ribbonWander:.25,ribbonWanderScale:1.8,ribbonWanderSpeed:.6,ribbonWidth:.36,ribbonWidthBow:.5,ribbonTwist:.85,ribbonTwistTurns:1.2,ribbonTwistSpeed:.2,ribbonTwistFace:.15,ribbonSoft:1.2,ribbonFiber:.7,ribbonFiberScale:4,ribbonFiberSpeed:1.2,ribbonHem:.12,ribbonHemGlow:1.6,ribbonHeadGlow:.8,ribbonPulse:.5,ribbonPulseFreq:1.4,ribbonPulseSpeed:1.2,ribbonInner:.8,ribbonOpacity:.75,ribbonSoftFade:.4,colorRibbonShadow:`#12071f`,colorRibbon:`#3b1a7a`,colorRibbonHem:`#a56dff`,sparkCount:90,sparkLife:.7,sparkLead:-.6,sparkRadius:.5,sparkThrow:2.8,sparkCarry:.8,sparkDrag:1.5,sparkGravity:.6,sparkSize:.09,sparkSizeVariance:.6,sparkRayLength:.7,sparkLongRays:.25,sparkCoreTight:9,sparkRays:.9,sparkRaySharp:14,sparkTwinkle:.7,sparkTwinkleSpeed:6,sparkIntensity:2.2,sparkSoftFade:.15,glareSize:.9,glareRays:1.4,glareIntensity:2.6,glareFlare:2.5,sparkBurst:70,sparkBurstLife:.8,sparkBurstThrow:12,sparkBurstDrag:2.5,sparkBurstSize:.12,colorSparkCore:`#ffffff`,colorSpark:`#c9a6ff`,moteCount:90,moteBright:.3,moteLife:2.6,moteLead:-4.5,moteRadius:1.2,moteCarry:.06,moteRise:.35,moteDrift:.6,moteDrag:1.5,moteSize:.55,moteGrow:1.2,moteSizeVariance:.5,moteSpin:.08,moteErode:.5,moteNoiseScale:1.8,moteNoiseSpeed:.35,moteInnerGlow:.8,moteOpacity:.6,moteBrightSize:.07,moteBrightIntensity:2,moteTwinkleSpeed:3,moteSoftFade:.6,colorMoteShadow:`#0d0618`,colorMote:`#33176a`,colorMoteGlow:`#7d45e6`,colorMoteBright:`#d9c4ff`,impactShake:.3,shakeDuration:.4,rumble:.02,burnShake:.03,lightColor:`#8f52ff`,lightIntensity:30,lightRadius:10,lightFlicker:.3,lightFlickerSpeed:10,wakeLightColor:`#5a2ccc`,wakeLightIntensity:18,wakeLightRadius:12,wakeLightBack:5,wakeBreath:.3,wakeBreathSpeed:2.5},glacial:{range:30,minRange:4,speed:26,growTime:.18,burstTime:.6,fadeTime:2.6,cooldown:1.2,castAnim:`cast3`,drift:.15,driftWaves:.16,driftRise:.35,launchHeight:1.3,flightHeight:1.6,riseDistance:5,coreLength:2.6,coreRadius:.55,coreLead:.4,coreRoll:.12,coreWobble:.04,coreWobbleSpeed:2.2,coreOpacity:.55,coreInnerLevel:.8,coreInnerEdge:.35,coreGlow:.5,coreNoseGlow:1.6,coreNosePow:4,coreScatter:.7,coreScatterPower:3,coreScatterDistort:.4,coreFractures:.5,coreFractureScale:3,coreFractureDepth:.25,coreFractureWidth:.06,coreHaze:.35,coreHazeScale:2.5,coreFrostEtch:.7,coreFrostStart:.45,coreFrostScale:2.5,corePulse:.15,corePulseSpeed:2.5,coreBurstSpeed:8,coreBurstSpin:2,coreBurstDrag:2,coreBurstGravity:6,coreBurstHeat:1,coreIntensity:1,coreRolloff:.5,coreSoftFade:.25,colorDeep:`#0f3d6e`,colorIce:`#5fb0e8`,colorFrost:`#eef8ff`,colorGlow:`#a8ecff`,iceEnv:1,iceSunSpec:1.2,iceGloss:90,iceScreenKey:.75,iceRim:.6,iceRimPower:3,iceDispersion:.6,iceEdge:.6,iceEdgeWidth:1.1,vaporCount:309,vaporBurst:90,vaporLife:2.38,vaporLead:-1.6,vaporRadius:.38,vaporCarry:.1,vaporSheath:.39,vaporSheathCarry:.44,vaporSheathBack:1.6,vaporSheathRadius:.71,vaporRise:0,vaporSpread:1.11,vaporDrag:1.25,vaporCurl:0,vaporCurlScale:1.19,vaporCurlSpeed:.3,vaporSize:.32,vaporGrow:2.2,vaporSizeVariance:.2,vaporStretch:.12,vaporStretchMax:3.5,vaporSpin:.1,vaporErode:.53,vaporErodeOut:.35,vaporNoiseScale:1.6,vaporNoiseSpeed:.4,vaporFlow:.6,vaporLit:2.05,vaporInnerGlow:.5,vaporSheathGlow:.83,vaporOpacity:.29,vaporSoftFade:.6,vaporBurstLife:1.6,vaporBurstThrow:7,vaporBurstDrag:2.2,vaporBurstSize:.5,colorVaporShade:`#5c8cc7`,colorVaporLit:`#e6f4ff`,colorVaporGlow:`#9ae6ff`,silks:8,silkSpan:16.5,silkLead:-1.2,silkRadius:1.3,silkHeadRadius:.3,silkFlatten:.8,silkCoil:.7,silkSpin:.1,silkBow:.5,silkWander:.3,silkWanderScale:4.3,silkWanderSpeed:.4,silkWidth:.385,silkWidthBow:.4,silkSoft:1.7,silkErode:.45,silkTailErode:.35,silkFiberScale:5,silkFlow:.5,silkLit:2,silkHeadGlow:.6,silkOpacity:.55,silkSoftFade:1.34,latticeCount:90,latticeBurst:50,latticeLife:2.4,latticeLead:-1.5,latticeRadius:.8,latticeCarry:.08,latticeFall:.2,latticeSpread:.5,latticeDrag:1.2,latticeSize:.16,latticeSizeVariance:.4,latticeBig:.18,latticeBigScale:3,latticeSpin:.15,latticeTumble:.2,latticeFill:.35,latticeEdgeGlow:1.2,latticeSoft:.03,latticeTwinkle:.5,latticeTwinkleSpeed:3,latticeSoftFade:.3,latticeBurstLife:1.6,latticeBurstThrow:6,latticeBurstDrag:2,colorLattice:`#b3dbff`,colorLatticeEdge:`#dcf4ff`,shardCount:110,shardSplinters:.6,shardBurst:120,shardLife:1.8,shardLead:-1.4,shardRadius:.5,shardThrow:2,shardForward:.2,shardSpread:.9,shardCarry:.35,shardDrag:1,shardGravity:1.5,shardSize:.11,shardSizeVariance:.6,shardLong:2.2,shardSpin:.8,shardGrowIn:.06,shardShrinkOut:.65,shardBands:3,shardPosterize:.7,shardTip:.6,shardTipStart:.5,shardBack:.5,shardBackPower:2,shardTwinkle:.7,shardTwinkleSpeed:1.5,shardFlash:.8,shardFlashLife:.12,shardIntensity:1,shardRolloff:.5,shardSoftFade:.2,shardBurstLife:1.4,shardBurstThrow:11,shardBurstDrag:2,shardBurstSize:.14,glintSize:4,glintChance:.3,glintSpeed:2,glintCoreTight:12,glintRays:1,glintRaySharp:16,glintIntensity:2.2,glintSoftFade:.15,colorGlintCore:`#ffffff`,colorGlint:`#bfeaff`,warpSize:4.5,warpLens:.7,warpLensSize:.45,warpLensPower:1.4,warpBow:.5,warpBowRadius:.55,warpBowWidth:.08,warpRing:.35,warpRingRate:1.4,warpRingWidth:.1,warpBurst:1,warpBurstLife:.5,warpBurstSpeed:14,warpBurstSize:1.2,warpBurstWidth:.2,warpStrength:1,impactShake:.28,shakeDuration:.4,rumble:.015,burnShake:.025,lightColor:`#9fdcff`,lightIntensity:26,lightRadius:11,lightShimmer:.2,lightShimmerSpeed:6,wakeLightColor:`#5aa8e6`,wakeLightIntensity:14,wakeLightRadius:12,wakeLightBack:5,wakeBreath:.25,wakeBreathSpeed:2},drone:{range:7,minRange:0,speed:1,cooldown:2.5,castAnim:`cast2`,size:2.1,altitude:3.6,bladeSpeed:18,bladeSpinUp:1.2,bladeBlur:.75,counterRotate:!0,hoverAmplitude:.11,hoverFrequency:.55,sway:.03,swaySpeed:.8,bank:.3,bankRate:.03,aimPitch:.35,maxSpeed:7,acceleration:.04,leash:12,turnRate:.03,stickDeadZone:.08,stickExpo:1.5,handDeadZone:.22,handFullRange:.75,watch:!0,deployTime:1.5,recallTime:1,launchHeight:1.9,downwash:26,downwashSize:.8,deployShake:.12,revealColor:`#7fe0ff`,revealWidth:.1,revealGlow:7,rimColor:`#6fd2ff`,rimStrength:.5,rimPower:2.8,navLights:1.2,navSize:.11,strobeRate:1.4,navColorFront:`#ff3b2f`,navColorBack:`#3bff7a`,ringWidth:.22,ringGlow:1.6,ringSoftness:.06,ringFill:.1,ringTicks:36,ringTickLength:.35,ringTickWidth:.22,ringTickSpin:.04,ringSweep:.55,ringSweepSpeed:.3,ringPulse:.9,ringOpacity:1,colorRing:`#5fd0ff`,colorRingHot:`#ff3b2f`,beamAngle:9,beamIntensity:.32,beamEdge:1.6,beamFalloff:.55,beamNoise:.35,beamNoiseScale:2,beamSwing:.002,spotIntensity:.55,colorBeam:`#bfe9ff`,colorBeamHot:`#ff5a3c`,aimTurnRate:.0015,lockTime:.4,lockCone:.18,aimHeight:.62,retarget:.3,reticleSize:1.4,reticleGlow:1.6,colorReticle:`#ffc46a`,colorLocked:`#ff3b2f`,rounds:6,burstTime:.32,tracerSpeed:60,tracerSize:.09,tracerLength:1.4,spread:.035,casings:!0,fireShake:.1,fireFlash:.05,muzzleSize:.55,colorTracer:`#fff1c4`,colorTracerTail:`#ff8a3c`,colorFlash:`#ffd9a8`,impactSparks:22,colorSpark:`#ffd27a`,scorch:!0,hit:{impulse:7.5,lift:3.2,spin:1.3},lightIntensity:9,lightRadius:7,lightColor:`#9fdcff`,muzzleLight:40,spotLight:6,spotLightRadius:6},monowheel:{range:7,minRange:0,speed:1,cooldown:2.5,castAnim:`cast2`,size:1.7,deployDistance:2.4,lean:.2,leanRate:.03,bankIntoTurns:.16,recoil:.05,wobble:.012,wobbleSpeed:1.8,maxSpeed:6.5,acceleration:.03,leash:12,turnRate:.004,stickDeadZone:.08,stickExpo:1.5,handDeadZone:.22,handFullRange:.75,watch:!0,treadDust:44,treadDustSize:.55,deployTime:1.4,recallTime:.9,deployShake:.1,revealColor:`#ffc46a`,revealWidth:.1,revealGlow:7,rimColor:`#d9c08a`,rimStrength:.45,rimPower:2.8,ringWidth:.22,ringGlow:1.6,ringSoftness:.06,ringFill:.1,ringTicks:36,ringTickLength:.35,ringTickWidth:.22,ringTickSpin:.04,ringSweep:.55,ringSweepSpeed:.3,ringPulse:.9,ringOpacity:1,colorRing:`#e0c46a`,colorRingHot:`#ff3b2f`,beamAngle:7,beamIntensity:.26,beamEdge:1.6,beamFalloff:.55,beamNoise:.35,beamNoiseScale:2,beamSwing:.002,headlightReach:5,spotIntensity:.5,colorBeam:`#ffe9bf`,colorBeamHot:`#ff5a3c`,aimTurnRate:.0015,lockTime:.4,lockCone:.18,aimHeight:.62,retarget:.3,reticleSize:1.4,reticleGlow:1.6,colorReticle:`#ffc46a`,colorLocked:`#ff3b2f`,rounds:8,burstTime:.4,tracerSpeed:60,tracerSize:.09,tracerLength:1.4,spread:.03,casings:!0,fireShake:.1,fireFlash:.05,muzzleSize:.6,muzzleLength:.9,muzzleStreaks:6,colorTracer:`#fff1c4`,colorTracerTail:`#ff8a3c`,colorFlash:`#ffd9a8`,impactSparks:22,colorSpark:`#ffd27a`,scorch:!0,hit:{impulse:7.5,lift:3.2,spin:1.3},lightIntensity:7,lightRadius:6,lightColor:`#ffd9a8`,muzzleLight:40,spotLight:5,spotLightRadius:5},phoenix:{range:22,minRange:0,speed:30,cooldown:5,castAnim:`cast3`,zoneRadius:5,lifetime:11,fadeTime:1.7,seedHeight:1.4,seedArc:2.2,seedTrail:140,seedSize:.4,eruptionEmbers:160,eruptionLight:90,eruptionShake:.45,eruptionFlash:.14,spreadTime:.55,wingspan:4.6,altitude:2.7,riseTime:1.3,riseFrom:-.7,hoverAmplitude:.16,hoverFrequency:.45,sway:.035,swaySpeed:.9,flapSpeed:1,turnRate:.004,bank:.35,bankRate:.03,aimPitch:.3,divePitch:.75,burnClimb:1.4,flareStrength:.7,tempCore:3600,tempEdge:1450,emissionCurve:2.4,palette:.3,colorCore:`#fff3d0`,colorMid:`#ff9a22`,colorEdge:`#ff3a08`,colorEmber:`#3a0a02`,bodyHeat:.55,rimPower:2.2,rimStrength:1.5,flameScale:1.5,flameRise:1.9,flameStrength:.6,lick:1.4,paintShow:.3,emission:2.4,featherBurn:.35,auraSize:.05,auraStrength:1.3,auraThreshold:.48,revealWidth:.2,revealGlow:7,fireRange:9,retarget:.35,aimTime:.28,lockCone:.2,aimHeight:.62,spread:.03,volleyRounds:3,volleyInterval:.15,fireballSpeed:19,fireballSize:.36,fireballTail:3,fireballArc:.35,fireballHoming:.02,fireballIntensity:3.5,fireballWakeWidth:.5,fireballWakeSpread:.6,fireballPlume:1.5,fireballBulge:.28,fireballShred:1.3,fireballNoiseScale:3,fireballFlow:1,fireballBuoyancy:2.2,fireballVortex:.8,fireballDetach:.8,fireballSoftness:.6,fireballTailHeat:.45,fireballDensity:1.1,fireballSoot:1.3,fireballSteps:26,fireballHalo:.8,trailRate:40,spitFlash:.7,spitLight:30,spitShake:.05,impactRadius:1,impactSparks:26,impactScorch:!0,hitShake:.14,hitFlash:.04,fireballLight:38,hit:{impulse:9.5,lift:4.2,spin:1.6},kickRange:3.4,kickTime:.95,kickHeight:.15,kickBurst:1.6,kickShake:.3,kickHit:{impulse:13,lift:6.5,spin:2.6},serpents:3,serpentGrowTime:1.4,serpentRadius:.72,serpentWeave:.32,serpentWaves:3,serpentHeight:.45,serpentLift:.3,serpentLength:.42,serpentSpeed:.26,serpentWidth:.5,serpentFloorWidth:1.3,serpentNoiseScale:1.3,serpentFlow:1.2,serpentRise:.9,serpentShred:1.3,serpentHeadGlow:1.4,serpentIntensity:1.5,serpentFloorGlow:.5,serpentEmbers:18,skirtRadius:.52,skirtHeight:1.9,skirtRiseTime:.7,skirtFlare:.3,skirtBreathe:.07,skirtNoiseScale:1.8,skirtRise:1.5,skirtShred:1.4,skirtWisp:.7,skirtWaveSpeed:.8,skirtWaveDepth:.45,skirtHeat:1,skirtIntensity:1.3,skirtOpacity:.7,smokeRate:10,smokeOpacity:.3,scorchRadius:1,scorchDark:.92,colorScorch:`#0a0503`,crackScale:1.3,crackWidth:.05,crackGlow:2,crackReach:.8,groundEmbers:.9,emberRate:110,bodyEmbers:45,emberSize:.075,emberLife:2.8,emberRise:1.4,emberGlow:2.6,glowRadius:.85,glowIntensity:.5,glowPulse:.4,glowPulseSpeed:1.5,colorGlow:`#ff5a10`,lightIntensity:28,lightRadius:14,lightColor:`#ff8a2a`,lightGutter:.25,lightGutterSpeed:11,fieldLight:22,fieldLightRadius:12},shard:{range:22,minRange:0,zoneRadius:3.6,speed:64,cooldown:3,castAnim:`cast1`,lifetime:7,fadeTime:1.7,runeTime:.4,splashRise:.2,splashHold:.08,splashFall:.6,crystalDelay:.08,crystalTime:.5,crystalStagger:.55,crystalOvershoot:.12,crystalSettle:.28,flareDelay:.42,flareTime:.3,mistDelay:.15,fireDelay:.35,handHeight:1.25,handForward:.62,handSide:-.14,pulseRate:1.7,pulseDepth:.45,runeRailWidth:.03,runeRailOuter:1,runeRailTwin:.955,runeRailInner:.84,runeRailMid:.6,runeRailHub:.15,runeRailGlow:1.8,runeSpin:.018,runeGlyphs:42,runeGlyphBand:.27,runeGlyphSeat:.905,runeGlyphWeight:.055,runeGlyphStrokes:.55,runeGlyphSweep:1.6,runeGlyphSweepSpeed:.17,runeGlyphSweepWidth:.1,runeGlyphFlicker:.28,runeGlyphGlow:2.4,runeStar:1.1,runeStarWidth:.028,runeStarSpin:-.011,runeHex:.7,runeOrbits:.9,runeOrbitRadius:.1,runeSpokes:6,runeSpokeWidth:.018,runeSpokeGlow:.65,runeTicks:.8,runeTickCount:60,runeTickWidth:.3,runeTickLength:.05,runeWash:.34,runeWashFalloff:2,runeGrain:.5,runeGrainScale:2.4,runeOpacity:1,runeGlow:1.2,runeHeight:.03,crystals:12,spireHeight:3.7,bladeHeight:2.3,shardHeight:1,crystalHeightJitter:.35,crystalRadius:.36,crystalRadiusJitter:.3,bladeSeat:.36,shardSeat:.62,crystalSeatJitter:.25,bladeLean:.42,shardLean:.6,crystalLeanJitter:.35,crystalTwist:1,crystalFacets:6,crystalTaper:.11,crystalRough:.32,crystalBend:.16,crystalSinkTime:.9,shatterChips:90,gemDepthTint:1.3,gemFresnel:2,gemFresnelPower:2.6,gemDispersion:.6,gemFacetSharp:.75,gemScreenKey:.7,gemCleave:.7,gemCleaveScale:7,gemVein:1.1,gemVeinScale:3.2,gemVeinFlow:.4,gemVeinBase:.3,gemVeinSharp:5,gemBaseDark:.28,gemTipFrost:.55,gemTipStart:.62,gemGlint:.7,gemGlintScale:28,gemGlintSpeed:.6,gemGlow:.75,gemEdgeGlow:.6,gemBodyGlow:.45,gemBirthGlow:.6,gemBirthFade:.45,gemChargeGlow:2,gemCoreBleed:.55,gemCoreBleedRadius:3.6,gemOpacity:.96,gemRoughness:.14,gemEnv:1,splashRadius:.5,splashHeight:2.1,splashFingers:24,splashFingerDepth:.9,splashFlare:.3,splashLean:1.1,splashCurl:.18,splashWobble:.08,splashWobbleScale:2.2,splashTear:.55,splashFresnel:1.3,splashOpacity:1,splashGlow:1,splashRipple:1.25,splashDrops:160,splashDropSpeed:6,splashDropSize:.14,splashDropLife:1.3,mistRate:40,mistSize:.9,mistLifetime:2.8,mistSpeed:.8,mistRise:.6,mistSwirl:1.6,mistSwirlExpand:.5,mistOpacity:.75,mistTurbulence:.85,mistBurst:60,flareHeight:1.45,flareSize:1.45,flareCore:1,flareCoreSize:.13,flareRays:1,flareRayLength:1,flareRaySharp:3.2,flareDiagonals:.42,flareStreak:.75,flareStreakLength:1,flareHalo:.55,flareHaloFalloff:2.4,flareRing:.12,flareRingRadius:.5,flareSpin:.03,flareFlicker:.14,flareChargeGain:1.6,flareIgnite:2.6,flareIntensity:2.2,flareOpacity:1,beadRate:24,beadSize:.1,beadLifetime:2.6,beadSpeed:.7,beadRise:.12,beadSwirl:.8,beadBurst:80,glintRate:14,glintSize:.07,glintLifetime:1.4,laserEnabled:!0,laserRange:12,laserInterval:.55,laserWarmup:.3,laserVolley:1,laserLife:.4,laserWidth:1,laserAim:.58,laserShake:.16,laserFlash:.16,laserHit:{impulse:5.5,lift:3.4,spin:2},burn:{enabled:!0,stain:2.6,onset:.3,rate:1.1,look:{color:`#170a2a`,rimColor:`#e070ff`,rimEmissive:2.2,edgeColor:`#fff2ff`,edgeEmissive:4.4,edgeWidth:.05}},impactBeads:46,impactGlints:28,impactScorch:.7,beamRadius:.06,beamMuzzleRadius:.13,beamRadiusCurve:.7,beamFlare:.6,beamFlareWidth:.12,beamRipple:.08,beamRippleBands:7,beamRippleSpeed:6,beamStrike:.1,beamHold:.5,beamCoreFill:2.2,beamEdgePower:2.4,beamSheath:.8,beamPulse:1.2,beamPulseBands:6,beamPulseSpeed:9,beamPulseSharp:7,beamHeadGlow:2.6,beamHeadWidth:.07,beamMuzzleGlow:1.7,beamMuzzleWidth:.08,beamIntensity:2.6,beamOpacity:1,beamSoftFade:.3,muzzleSize:.5,muzzleIntensity:1.3,castFlash:.1,seedBeads:22,creepRate:30,igniteFlash:.3,igniteShake:.34,shakeDuration:.5,holdShake:.03,rumble:.03,stainLife:6,stainIntensity:.55,lightIntensity:16,lightRadius:13,lightHeight:.85,lightPulse:.4,colorRune:`#c65cff`,colorRuneCore:`#f4dcff`,colorGlyph:`#e28cff`,colorRuneWash:`#4d1a80`,colorRuneFront:`#ffd8ff`,colorGem:`#8347e6`,colorGemDeep:`#341466`,colorGemRim:`#c48cff`,colorVein:`#ff2e8e`,colorGemTip:`#f4e6ff`,colorGemBase:`#110a1c`,colorWater:`#1b1745`,colorWaterDeep:`#09071f`,colorWaterRim:`#a89cff`,colorWaterCrest:`#ece8ff`,colorDropA:`#c9c2ff`,colorDropB:`#5b4fd6`,colorDropC:`#221a5e`,colorDropD:`#0b0826`,colorMistA:`#4a2470`,colorMistB:`#2a1146`,colorMistC:`#150826`,colorMistD:`#06020e`,colorFlareCore:`#ffffff`,colorFlareGlow:`#f1cbff`,colorFlareHalo:`#a35cff`,colorFlareStreak:`#dba8ff`,colorBeadA:`#d05cf0`,colorBeadB:`#7a2ad0`,colorBeadC:`#2a0f55`,colorBeadD:`#0e0420`,colorGlintA:`#ffffff`,colorGlintB:`#ff9cf0`,colorGlintC:`#c050ff`,colorGlintD:`#2a0a4a`,colorBeamCore:`#ffffff`,colorBeamInner:`#f2b0ff`,colorBeamOuter:`#8a2ee6`,colorBeamPulse:`#ff5ad8`,colorBurstA:`#f2e0ff`,colorBurstB:`#a45cff`,colorBurstC:`#2c0f5c`,colorScorch:`#1a0f2a`,colorScorchEdge:`#8a3cd8`,colorCastFlash:`#d8b0ff`,colorFlash:`#f0d8ff`,lightColor:`#b46cff`},camera:{distance:30,minDistance:3.5,maxDistance:30,zoomSpeed:1,zoomDamping:.002,minPolar:.35,maxPolar:1.32,fov:46,targetHeight:1.35,damping:.06,autoFrame:.35,panDeadZone:.7,panSpeed:5,panRange:10,panRecenter:.35},environment:{sunIntensity:2.6,sunColor:`#e8f3ff`,sunAzimuth:2.95,sunElevation:.6,ambientIntensity:.14,ambientColor:`#8ea8d8`,hemiIntensity:.36,hemiSkyColor:`#bdd7ff`,hemiGroundColor:`#3a4552`,rimIntensity:1.1,rimColor:`#9ec2ff`,rimAzimuth:5.45,rimElevation:.35,envIntensity:.32,backgroundColor:`#121820`,fogEnabled:!0,fogColor:`#121820`,fogNear:26,fogFar:135,shadowBias:-8e-4,shadowRadius:2.2,floorColor:`#191f27`,floorTint:`#232b35`,floorRoughness:.88,floorSheen:.34,floorPool:.8,floorTexture:!1,floorTextureScale:12,floorNormalScale:.85,floorTexTint:.4,dustAmount:.85,contactShadow:.55},post:{enabled:!0,exposure:1.05,bloomStrength:.03,bloomRadius:.6,bloomThreshold:.88,vignette:.52,chromaticAberration:.4,contrast:1.12,saturation:1.08,temperature:-.03,lift:-.008,gain:1,grain:.045,distortion:.045,flashStrength:1},frost:{range:20,minRange:3,cooldown:7,castAnim:`cast2`,zoneRadius:3.2,lifetime:4.8,fadeTime:1.7,landShake:.28,landLight:60,landGlints:220,landMotes:160,wallDelay:.12,wallRiseTime:.97,wallHeight:6.9,wallOpacity:.71,wallBody:.33,wallTopFade:.1,wallRimPower:3.2,wallRimGlow:.61,wallFrostScale:1.93,wallFrost:.9,wallStriaScale:1.7,wallFlow:.33,wallCaustic:.8,wallFootGlow:1.3,wallCracks:.74,wallRefraction:0,glintRate:70,glintSize:.09,glintLife:2.6,glintRise:.35,glintGlow:2,moteRate:45,moteSize:.06,moteLife:3.2,moteFall:-.35,floorReach:1.35,floorFreezeTime:.4,floorOpacity:.86,floorFrost:.75,floorFrostScale:1.6,crackScale:1.1,crackWidth:.035,crackGlow:1.6,crackDepth:.12,spokes:9,footGlow:1.2,floorSparkle:1,floorPulse:.25,mistRate:44,mistDelay:.05,mistSize:1.9,mistLifetime:3.2,mistSpeed:.65,mistRise:-.35,mistSwirl:-1.4,mistSwirlExpand:0,mistOpacity:.17,mistTurbulence:0,mistBurst:87,shardCount:48,shardDelay:.3,shardSize:.16,shardRise:.5,shardLife:3.4,shardSpin:.9,crownCount:30,crownDelay:.1,crownGrowTime:.5,crownHeight:.85,crownBase:.17,crownRadius:.97,crownLean:.3,crystalOpacity:.92,crystalScreenKey:.55,crystalInclusions:5,crystalRim:.8,glowRadius:1.3,glowHeight:.9,glowIntensity:.4,glowPulse:.2,glowPulseSpeed:1.8,freezeReach:1,freezeDelay:.1,freezeStagger:.2,freezeTime:.55,holdTime:1.1,crackTime:.45,bodyCrackWidth:.02,crackGlowBody:3,shatterChunks:30,shatterGap:.012,shatterSpeed:3,shatterLift:3.2,shatterOut:1.2,shatterSpin:8,shatterGravity:-14,shatterBounce:.25,shatterFriction:.55,shatterChips:160,chipSize:.07,shatterLight:50,shatterShake:.16,meltDelay:1.5,meltTime:1.3,meltVapour:12,bodyFrostScale:9,iceRough:.08,frostRough:.55,iceGlow:.5,iceRim:1,iceClearcoat:.7,iceEnv:1.3,colorDeep:`#0d3b5e`,colorIce:`#7cc6ee`,colorFrost:`#eaf7ff`,colorGlow:`#8fe3ff`,colorMistA:`#f4faff`,colorMistB:`#c9dff2`,colorMistC:`#8fb6d9`,colorMistD:`#3d6690`,envStrength:1,sunSpec:1.2,lightColor:`#8fdcff`,lightIntensity:40,lightRadius:16},toxic:{range:20,minRange:3,cooldown:8,castAnim:`cast3`,zoneRadius:3.4,lifetime:5.5,fadeTime:1.6,landShake:.32,landLight:70,landSpores:180,domeDelay:.05,domeRiseTime:.6,domeSink:.45,domeSpin:.05,domeOpacity:.9,domeBody:.1,domeRimPower:2.6,domeRimGlow:.55,sparCount:24,sparWidth:.011,sparSpeed:2.5,sparGlow:1.7,sparMinArc:.5,sparMaxArc:3.1,cellScale:3.2,cellWidth:.03,cellGlow:.2,domeSwirl:.28,domeSwirlScale:2.2,domeSwirlSpeed:.12,domeFootGlow:.5,domeRefraction:0,gasRate:44,gasDelay:.05,gasRadius:.9,gasSize:1.9,gasLifetime:3.2,gasSpeed:.65,gasRise:-.35,gasSwirl:-1.4,gasSwirlExpand:0,gasOpacity:.17,gasTurbulence:0,gasBurst:87,sporeRate:45,sporeSize:.07,sporeLife:2.8,sporeRise:.3,sporeGlow:2.2,plateReach:1,plateCells:48,plateDepth:.12,plateRagged:.24,plateBias:.5,plateBreakTime:.32,plateGap:.06,plateHeave:.075,plateTilt:.24,plateRumble:.01,plateWallDark:.6,colorStain:`#0a1a0e`,colorEmber:`#ff7a1a`,seamGlow:3.2,crustCrackScale:2.2,crustCrackWidth:.05,crustCrackGlow:2.2,crustCrackReach:.9,crustStain:.65,crustEmber:1,crustEmberScale:9,crustPulse:.3,crustPulseSpeed:2,emberRate:26,emberSize:.06,emberLife:1.6,emberRise:1.4,texScale:2.6,texAmount:1,normalScale:1.3,stoneRough:1,stoneRoughFloor:.34,stoneAO:1,dustCoatSharp:1.5,dustCoatScale:1.2,stoneDesat:.3,stoneGrade:.7,colorStoneGrade:`#4f5350`,colorStone:`#565a55`,colorStoneDeep:`#1e211f`,colorDustCoat:`#cfc6b3`,ringReach:1.9,ringTime:.9,ringWidth:.028,ringSpikes:28,ringSpikeReach:12,ringIntensity:1.4,pulsePeriod:1.4,pulseReach:1.5,pulseIntensity:.55,convertReach:.85,convertDelay:.15,convertStagger:.25,convertTime:.75,convertCellWise:.65,convertLead:.35,holdTime:1.2,crackTime:.45,bodyCrackWidth:.02,crackGlowBody:3,bodySeamWidth:.012,bodySeamGlow:2.6,bodySeamSet:.3,bodySwirl:.35,bodySwirlScale:4,glassGlow:.55,glassRim:1,glassClearcoat:.85,glassRough:.08,glassEnv:1.4,shatterChunks:32,shatterGap:.012,shatterSpeed:3.2,shatterLift:3.4,shatterOut:1.1,shatterSpin:8,shatterGravity:-14,shatterBounce:.28,shatterFriction:.55,shatterChips:170,chipSize:.07,shatterLight:55,shatterShake:.18,dissolveDelay:1.4,dissolveTime:1.2,dissolveVapour:12,breakChips:90,colorDeep:`#05281a`,colorGlass:`#2ebf73`,colorGlow:`#73ffb8`,colorLattice:`#c7ffea`,colorVenom:`#7a3db3`,colorGasA:`#a8e89a`,colorGasB:`#4fa85e`,colorGasC:`#5a3a8e`,colorGasD:`#1a0e30`,envStrength:1,sunSpec:1.2,lightColor:`#5cff9e`,lightIntensity:45,lightRadius:17}},Oe=Object.freeze({LINE:`line`,ZONE:`zone`,SUMMON:`summon`}),ke=[`flux`,`voidslash`,`glacial`,`shard`,`frost`,`toxic`,`phoenix`,`monowheel`,`drone`],Ae={flux:{label:`Shimmering Flux`,accent:`#ff2b4e`,key:`Q`,hint:`Shimmering Flux of Chaos`},voidslash:{label:`Void Slash`,accent:`#a45cff`,key:`E`,hint:`Linear Void Slash — an obsidian lance with a wake of shadow`},glacial:{label:`Glacial Shard Storm`,accent:`#9fdcff`,key:`R`,hint:`Glacial Shard Storm — a crystal of ice with a wake of frost`},shard:{label:`Corrupted Shard`,accent:`#c65cff`,key:`X`,hint:`Corrupted Shard Spawn — a light that fires back`,cast:Oe.ZONE},frost:{label:`Glacial Prison`,accent:`#8fdcff`,key:`B`,hint:`Glacial Prison — freezes what stands in it, then shatters it`,cast:Oe.ZONE},toxic:{label:`Toxic Shield`,accent:`#73ffb8`,key:`Z`,hint:`Toxic Shield of Conquest — turns what stands in it to glass, then shatters it`,cast:Oe.ZONE},phoenix:{label:`Serpent Tide Field`,accent:`#ff8a22`,key:`F`,hint:`Serpent Tide Field — a phoenix that hunts`,cast:Oe.ZONE},monowheel:{label:`Monowheel Bot`,accent:`#e0c46a`,key:`V`,hint:`Monowheel Army Bot — toggle to deploy`,cast:Oe.SUMMON,deck:`BOT`},drone:{label:`Sentinel Drone`,accent:`#ff5a3c`,key:`Y`,hint:`Sentinel Drone — toggle to deploy`,cast:Oe.SUMMON,deck:`DRONE`}};function je(e){return Ae[e]?.cast??Oe.LINE}function Me(e){return je(e)===Oe.SUMMON}function Ne(e){return je(e)===Oe.ZONE?T[e]?.zoneRadius??0:0}var Pe=structuredClone(T);function Fe(e,t=T){for(let n of Object.keys(e)){let r=e[n];r&&typeof r==`object`&&!Array.isArray(r)?t[n]&&typeof t[n]==`object`&&Fe(r,t[n]):n in t&&(t[n]=r)}return t}function Ie(){Fe(structuredClone(Pe))}function Le(){return structuredClone(T)}var Re=(e,t,n)=>e<t?t:e>n?n:e,E=e=>Re(e,0,1),ze=(e,t,n)=>e+(t-e)*n,D=(e,t,n,r)=>ze(t,e,n**+r),O=(e,t)=>e+Math.random()*(t-e);function k(e){let t=Math.sin(e*127.1)*43758.5453123;return t-Math.floor(t)}var A={linear:e=>e,inQuad:e=>e*e,outQuad:e=>e*(2-e),inOutQuad:e=>e<.5?2*e*e:-1+(4-2*e)*e,inCubic:e=>e*e*e,outCubic:e=>1-(1-e)**3,inOutCubic:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,outQuint:e=>1-(1-e)**5,outExpo:e=>e>=1?1:1-2**(-10*e),outBack:e=>1+2.70158*(e-1)**3+1.70158*(e-1)**2,outElastic:e=>{if(e===0||e===1)return e;let t=2*Math.PI/3;return 2**(-10*e)*Math.sin((e*10-.75)*t)+1},pop:e=>Math.sin(Math.min(1,e)*Math.PI)**.6},Be=new Map;function j(e){let t=Be.get(e);return t||(t=new _(e),Be.set(e,t)),t}var M=Object.freeze({WORLD:0,VFX:1,DISTORTION:2,CONTACT:3,SHAPED:4}),N=Object.freeze({IDLE:`idle`,TRAVEL:`travel`,IMPACT:`impact`,FADE:`fade`,DONE:`done`}),Ve=new v(0,1,0),He=class{constructor(e,t){this.element=e,this.ctx=t,this.group=new w,this.group.name=`Ability:${e}`,this.group.layers.set(M.VFX),this.group.matrixAutoUpdate=!1,this.phase=N.IDLE,this.origin=new v,this.direction=new v(0,0,1),this.side=new v(1,0,0),this.length=1,this.front=0,this.u=0,this.position=new v,this.age=0,this.impactTime=0,this.fadeTime=0,this.light=null,this.lightColor=new _,this.lightBoost=0,this.createShaders(),this.createParticles()}get config(){return T[this.element]}get isActive(){return this.phase!==N.IDLE&&this.phase!==N.DONE}get isFinished(){return this.phase===N.DONE}get instanceCount(){return 0}get cameraWeight(){return E(1-this.u*.4)}get handlesOwnHits(){return!1}createShaders(){}createParticles(){}onSpawn(){}onTravel(e){}onImpact(){}onFade(e,t){}onDestroy(){}get impactDuration(){return 1.1}get fadeDuration(){return 1.2}lightShimmer(){return .9+.1*Math.sin(this.age*9.3)*Math.sin(this.age*3.7)}spawn(e,t,n){this.origin.set(e.x,0,e.z),this.direction.copy(t).setY(0).normalize(),this.side.crossVectors(this.direction,Ve).normalize(),this.length=Math.max(.1,n),this.front=0,this.u=0,this.age=0,this.impactTime=0,this.fadeTime=0,this.lightBoost=0,this.phase=N.TRAVEL,this.position.copy(this.origin),this.light=this.ctx.lights.acquire(),this.group.visible=!0,this.onSpawn()}pointAt(e,t){return t.copy(this.origin).addScaledVector(this.direction,e*this.length)}advance(e){let t=this.config.speed*T.global.speed,n=A.outQuad(E(this.age/.08));this.front+=t*n*e;let r=this.u;return this.u=E(this.front/this.length),this.pointAt(this.u,this.position),this.u>=1&&r<1}update(e){if(this.isActive)switch(this.age+=e,this.phase){case N.TRAVEL:{let t=this.advance(e);this.onTravel(e),this._updateLight(e,1),t&&(this.phase=N.IMPACT,this.impactTime=0,this.onImpact());break}case N.IMPACT:{this.impactTime+=e;let t=E(this.impactTime/this.impactDuration);this.onFade(e,t),this._updateLight(e,1-A.inQuad(t)*.45),t>=1&&(this.phase=N.FADE,this.fadeTime=0);break}case N.FADE:{this.fadeTime+=e;let t=E(this.fadeTime/this.fadeDuration);this.onFade(e,1+t),this._updateLight(e,(1-t)*.35),t>=1&&(this.phase=N.DONE);break}default:break}}_updateLight(e,t){if(!this.light)return;let n=this.config;this.lightColor.copy(j(n.lightColor));let r=this.lightShimmer();this.ctx.lights.set(this.light,this.position,this.lightColor,n.lightIntensity*t*r+this.lightBoost,n.lightRadius*(1+this.lightBoost*.02),e),this.lightBoost=Math.max(0,this.lightBoost-this.lightBoost*4.5*e-.5*e)}destroy(){this.onDestroy(),this.ctx.lights.release(this.light),this.light=null,this.group.visible=!1,this.phase=N.IDLE}dispose(){this.group.parent?.remove(this.group)}},Ue=new f(new v,1e4);function We(e=72,t=36){let n=Math.max(2,Math.round(e)),r=Math.max(3,Math.round(t))+1,i=new Float32Array(n*r*3),a=0;for(let e=0;e<n;e++){let t=e/(n-1);for(let e=0;e<r;e++)i[a++]=t,i[a++]=e/(r-1),i[a++]=0}let o=(n-1)*(r-1),s=new Uint32Array(o*6),c=0;for(let e=0;e<n-1;e++)for(let t=0;t<r-1;t++){let n=e*r+t,i=n+r;s[c++]=n,s[c++]=i,s[c++]=n+1,s[c++]=i,s[c++]=i+1,s[c++]=n+1}let l=new he;return l.setAttribute(`position`,new C(i,3)),l.setIndex(new C(s,1)),l.boundingSphere=Ue,l}var Ge=Math.PI*2,Ke=[0,.22,.5,.75,.92];function qe(e,t){return t+(1-t)*(1-e)**1.15}function Je({seed:e=1,sides:t=6,taper:n=.13,roughness:r=.28,bend:i=.22}={}){let a=Math.max(3,Math.round(t)),o=Math.min(.9,Math.max(.01,n)),s=k(e*1.77)*Ge,c=Math.cos(s),l=Math.sin(s),u=e=>i*.5*e**1.6,d=[];for(let t=0;t<a;t++){let n=(k(e*3.13+t*7.7)-.5)*(Ge/a)*.55*r*3;d.push(t/a*Ge+n)}let f=Ke.map((t,n)=>{let i=qe(t,o)*.5,a=u(t),s=t+(k(e*5.9+n*2.3)-.5)*.06*r*(t>0);return d.map((o,u)=>{let d=1+(k(e*11.1+n*13.7+u*3.9)-.5)*r*1.3*(.35+.65*t),f=Math.max(.002,i*d);return[Math.cos(o)*f+c*a,s,Math.sin(o)*f+l*a]})}),p=u(1),m=[c*p+(k(e*17.3)-.5)*.09*r,1,l*p+(k(e*19.7)-.5)*.09*r],h=[0,0,0],g=[],_=e=>g.push(e[0],e[1],e[2]);for(let e=0;e<f.length-1;e++){let t=f[e],n=f[e+1];for(let e=0;e<a;e++){let r=(e+1)%a;_(t[e]),_(t[r]),_(n[e]),_(t[r]),_(n[r]),_(n[e])}}let v=f[f.length-1],y=f[0];for(let e=0;e<a;e++){let t=(e+1)%a;_(v[e]),_(v[t]),_(m),_(h),_(y[t]),_(y[e])}let b=new he;return b.setAttribute(`position`,new fe(g,3)),b.computeVertexNormals(),b}function Ye(e=72,t=24){let n=Math.max(2,Math.round(e)),r=Math.max(1,Math.round(t)),i=new Float32Array(n*2*3);for(let e=0;e<n;e++){let t=e/(n-1),r=e*6;i[r+0]=t,i[r+1]=-1,i[r+3]=t,i[r+4]=1}let a=new Uint16Array((n-1)*6);for(let e=0;e<n-1;e++){let t=e*2,n=e*6;a[n+0]=t,a[n+1]=t+1,a[n+2]=t+2,a[n+3]=t+1,a[n+4]=t+3,a[n+5]=t+2}let o=new Float32Array(r);for(let e=0;e<r;e++)o[e]=e;let s=new ge;return s.setAttribute(`position`,new C(i,3)),s.setAttribute(`aStrand`,new se(o,1)),s.setIndex(new C(a,1)),s.instanceCount=r,s.boundingSphere=new f(new v,1e4),s}var Xe=new v,Ze=new v,Qe=new v(0,1,0),$e=.05,et=`
#ifndef FLUX_SPINE_INCLUDED
#define FLUX_SPINE_INCLUDED

uniform vec3  uOrigin;        // the caster's feet
uniform vec3  uDir;           // unit heading, flat
uniform vec3  uSide;          // up × dir — the lateral the weave swings along
uniform float uFront;         // metres the head has travelled
uniform float uSeed;
uniform float uWeave;         // amplitude of the wander, metres
uniform float uWeaveWaves;    // radians per metre, long wave
uniform float uWeaveWaves2;   // ... and the short one riding on it
uniform float uWeaveRise;     // the vertical wander, as a fraction of the lateral
uniform float uLaunchHeight;
uniform float uFlightHeight;
uniform float uRiseDistance;

/** How far onto its cruise height the projectile is, s metres out. */
float fluxRise(float s) {
  float t = clamp(s / max(uRiseDistance, 0.01), 0.0, 1.0);
  return 1.0 - pow(1.0 - t, 3.0);          // outCubic — mirrors utils/math.js
}

/** A point on the flight path, s metres from the caster. */
vec3 fluxSpine(float s) {
  float k = max(s, 0.0);                   // nothing lives behind the caster
  float lateral = uWeave * (sin(k * uWeaveWaves + uSeed) * 0.62 +
                            sin(k * uWeaveWaves2 + uSeed * 2.7) * 0.38);
  float vertical = uWeave * uWeaveRise *
                   (sin(k * uWeaveWaves2 * 0.83 + uSeed * 1.9 + 1.7) * 0.70 +
                    sin(k * uWeaveWaves * 1.31 + uSeed * 3.3) * 0.30);
  float height = mix(uLaunchHeight, uFlightHeight, fluxRise(k));
  return uOrigin + uDir * k + uSide * lateral + vec3(0.0, height + vertical, 0.0);
}

/**
 * The local frame at s: where the path is going, and the two directions across
 * it that everything wrapped around the spine is placed in.
 */
void fluxFrame(float s, out vec3 tangent, out vec3 side, out vec3 up) {
  tangent = normalize(fluxSpine(s + ${$e.toFixed(2)}) - fluxSpine(s - ${$e.toFixed(2)}) + 1e-6);
  side = normalize(cross(vec3(0.0, 1.0, 0.0), tangent) + 1e-6);
  up = normalize(cross(tangent, side));
}
#endif
`;function tt(){return{uOrigin:{value:new v},uDir:{value:new v(0,0,1)},uSide:{value:new v(1,0,0)},uFront:{value:0},uSeed:{value:0},uWeave:{value:.5},uWeaveWaves:{value:.55},uWeaveWaves2:{value:1.25},uWeaveRise:{value:.55},uLaunchHeight:{value:1.3},uFlightHeight:{value:1.8},uRiseDistance:{value:4}}}function nt(e,t,n){let r=T.flux,i=T.global;e.uOrigin.value.copy(t.origin),e.uDir.value.copy(t.dir),e.uSide.value.copy(t.side),e.uFront.value=n,e.uSeed.value=t.seed,e.uWeave.value=r.weave*i.noiseStrength,e.uWeaveWaves.value=r.weaveWaves*i.noiseFrequency,e.uWeaveWaves2.value=r.weaveWaves2*i.noiseFrequency,e.uWeaveRise.value=r.weaveRise,e.uLaunchHeight.value=r.launchHeight,e.uFlightHeight.value=r.flightHeight,e.uRiseDistance.value=r.riseDistance}function rt(e,t,n){let r=T.flux,i=T.global,a=Math.max(t,0),o=r.weave*i.noiseStrength,s=r.weaveWaves*i.noiseFrequency,c=r.weaveWaves2*i.noiseFrequency,l=o*(Math.sin(a*s+e.seed)*.62+Math.sin(a*c+e.seed*2.7)*.38),u=o*r.weaveRise*(Math.sin(a*c*.83+e.seed*1.9+1.7)*.7+Math.sin(a*s*1.31+e.seed*3.3)*.3),d=ze(r.launchHeight,r.flightHeight,A.outCubic(E(a/Math.max(.01,r.riseDistance))));return n.copy(e.origin).addScaledVector(e.dir,a).addScaledVector(e.side,l),n.y+=d+u,n}function it(e,t,n,r,i){return rt(e,t+$e,Xe),rt(e,t-$e,Ze),n.subVectors(Xe,Ze).normalize(),r.crossVectors(Qe,n).normalize(),i.crossVectors(n,r).normalize(),n}var P=`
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
`,F=`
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
`,I={uTime:{value:0},uDelta:{value:0},uResolution:{value:new re(1,1)},uSceneDepth:{value:null},uCameraNear:{value:.1},uCameraFar:{value:400},uEnvMap:{value:null},uLightDir:{value:new v(.45,.78,.44).normalize()},uShaderIntensity:{value:1},uGlobalGlow:{value:1}};function L(e={}){return{uTime:I.uTime,uResolution:I.uResolution,uSceneDepth:I.uSceneDepth,uCameraNear:I.uCameraNear,uCameraFar:I.uCameraFar,uLightDir:I.uLightDir,uShaderIntensity:I.uShaderIntensity,uGlobalGlow:I.uGlobalGlow,...e}}var at=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uSpan;         // metres of path the funnel reaches back over
  uniform float uRadius;       // radius at the trailing mouth, metres
  uniform float uTip;          // radius at the leading nose, × the mouth's
  uniform float uFlare;        // <1 trumpet, 1 straight cone, >1 horn
  uniform float uWobble;       // how far the surface is pushed off a clean cone
  uniform float uWobbleScale;
  uniform float uWobbleSpeed;
  uniform float uBurst;        // 0..1 — the funnel blowing open on impact
  uniform float uBurstFlare;

  varying float vU;
  varying float vV;
  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vViewZ;

  ${P}
  ${et}

  /**
   * Radius profile, as a fraction of uRadius.
   *
   * u = 0 is the **leading nose** and u = 1 the trailing mouth, so the funnel
   * ploughs point-first and flares open behind it — which is the way round
   * assets/FluxGeometry.js has always described this parameter, and the way
   * round the sheet has it. A cone whose wide end goes first is an arrowhead
   * with a net on it; a cone that opens behind is a wake, and the trails leave
   * through the mouth rather than out of a spike.
   */
  float coneProfile(float u) {
    return mix(uTip, 1.0, pow(clamp(u, 0.0, 1.0), max(uFlare, 0.05)));
  }

  void main() {
    float u = position.x;
    float v = position.y;
    vU = u;
    vV = v;

    float s = uFront - u * uSpan;

    vec3 tangent, side, up;
    fluxFrame(s, tangent, side, up);
    vec3 axis = fluxSpine(s);

    float angle = v * TAU;
    vec3 radial = side * cos(angle) + up * sin(angle);

    // The chaos in the surface. Sampled through cos/sin of the angle so the
    // field is genuinely cyclic and there is no seam where v wraps.
    float wob = 1.0 + uWobble * snoise(vec3(
      cos(angle) * uWobbleScale,
      sin(angle) * uWobbleScale,
      u * uWobbleScale * 1.5 - uTime * uWobbleSpeed + uSeed
    ));

    float profile = coneProfile(u);
    // The mouth is what blows open on the strike; the nose barely moves.
    float flare = 1.0 + uBurst * uBurstFlare * (0.35 + 0.65 * u);
    float r = uRadius * profile * wob * flare;

    // Analytic normal. The surface is axis(s) + radial·r(u), so its two
    // tangents cross to span·radial + (dr/du)·tangent — no second and third
    // evaluation of the path needed. dr/du is taken off the profile alone: the
    // wobble moves the surface far less than it would move a difference.
    const float H = 0.01;
    float drdu = uRadius * (coneProfile(u + H) - coneProfile(u - H)) / (2.0 * H);
    // Named nrm, not normal: three declares a normal attribute in every vertex
    // prefix, and shadowing it here would work but read as a mistake.
    vec3 nrm = normalize(max(uSpan, 0.05) * radial + drdu * tangent);

    vec3 world = axis + radial * r;
    vNormalW = nrm;
    vViewDir = cameraPosition - world;

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ot=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uRings;        // rings across the funnel
  uniform float uRibs;         // ribs around it
  uniform float uSpiralArms;   // helices wound down it
  uniform float uSpiralTurns;  // turns each makes over the length
  uniform float uSpiralSpin;   // turns/second they roll
  uniform float uFlow;         // rings/second travelling toward the head
  uniform float uWire;         // line width, pixels
  uniform float uSpiralWire;
  uniform float uMesh;         // strength of the rings and ribs
  uniform float uSpiral;       // strength of the helices
  uniform float uFill;         // the wash between the lines
  uniform float uFresnel;
  uniform float uFresnelPower;
  uniform float uErode;
  uniform float uErodeScale;
  uniform float uErodeSpeed;
  uniform float uHead;         // how far back the white leading rim reaches
  uniform float uNoseFade;     // how much of the leading point is capped off
  uniform float uTailFade;     // where along u the funnel starts dying
  uniform float uPulse;
  uniform float uPulseFreq;
  uniform float uPulseSpeed;
  uniform float uBurst;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorBody;
  uniform vec3  uColorTail;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying float vU;
  varying float vV;
  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vViewZ;

  ${P}
  ${F}

  /**
   * One line of a repeating family, px pixels wide.
   *
   * The width is taken from the derivative of the *coordinate* rather than of
   * the folded triangle wave: fwidth() across the fold of a fract() reads as a
   * whole period and would draw a bright band there every time.
   */
  float wireLine(float q, float px) {
    float x = abs(fract(q + 0.5) - 0.5) * 2.0;
    float w = max(fwidth(q) * 2.0 * max(px, 0.05), 1e-4);
    return 1.0 - smoothstep(0.0, w, x);
  }

  void main() {
    float angle = vV * TAU;

    /* ---- the mesh ---- */
    float rings = wireLine(vU * uRings - uTime * uFlow, uWire);
    float ribs = wireLine(vV * uRibs, uWire);
    float spiral = wireLine(vV * uSpiralArms + vU * uSpiralTurns - uTime * uSpiralSpin, uSpiralWire);
    float mesh = clamp((rings + ribs) * uMesh + spiral * uSpiral, 0.0, 3.0);

    /* ---- the surface it is drawn on, eaten into ---- */
    // Cyclic in v for the same reason the vertex stage is: a seam here would
    // run the whole length of the funnel.
    float ero = fbm3(vec3(
      cos(angle) * uErodeScale,
      sin(angle) * uErodeScale,
      vU * uErodeScale * 1.6 - uTime * uErodeSpeed + uSeed
    )) * 0.5 + 0.5;
    // Bites harder toward the mouth, so the wide end comes apart where it hands
    // over to the trails rather than ending on a shape.
    float bite = mix(0.5, 1.0, vU) * uErode;
    float surface = clamp(1.0 - bite * (1.0 - ero) * 2.0, 0.0, 1.0);

    /* ---- the volume ---- */
    float fres = fresnelTerm(vViewDir, vNormalW, uFresnelPower, 1.0);

    /* ---- charge running up the funnel toward the head ---- */
    float phase = fract(vU * uPulseFreq + uTime * uPulseSpeed + vV * 0.21);
    float pulse = pow(1.0 - abs(phase * 2.0 - 1.0), 5.0) * uPulse;

    float energy = (mesh * (1.0 + pulse) + uFill * (0.35 + 0.65 * ero) + fres * uFresnel) * surface;
    // Dead at BOTH ends. At the nose because every ring, rib and helix
    // converges on u = 0, and additive lines meeting at a point make a star
    // there the size of the mouth; capping it leaves a soft leading tip.
    energy *= smoothstep(0.0, max(uNoseFade, 1e-3), vU);
    // At the mouth because a lattice that runs right to u = 1 closes on a crisp
    // ellipse, and a crisp ellipse across the back of the body reads as a hoop
    // the ability is towing. Dissolving it lets the ribbons leave through the
    // mouth instead of past a rim.
    energy *= 1.0 - smoothstep(uTailFade, 1.0, vU);
    // ... and it tears itself apart on the strike.
    energy *= 1.0 - smoothstep(0.0, 1.0, uBurst) * smoothstep(0.15, 0.9, vU * (0.4 + ero));

    if (energy < 0.002) discard;

    vec3 color = mix(uColorBody, uColorTail, smoothstep(0.2, 0.9, vU));
    // White at the leading rim, where the thing is actually going through air.
    // Only the leading rim and the charge go white. Letting the mesh term push
    // the colour was the difference between a crimson funnel and a fishing net:
    // every line it drew went to the core colour at once.
    float hot = (1.0 - smoothstep(0.0, max(uHead, 0.01), vU)) + pulse * 0.8 + mesh * 0.06;
    color = mix(color, uColorCore, clamp(hot, 0.0, 1.0));
    color *= energy * uIntensity * uShaderIntensity;

    float alpha = clamp(energy, 0.0, 1.0) * uOpacity * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    // Rolled off, or the crossings where three families of line meet clip to
    // white and the mesh stops being legible exactly where it is densest.
    color /= 1.0 + color * 0.16;
    gl_FragColor = vec4(color, alpha);
  }
`;function st(e){let t=new h({name:`FluxCone`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({...e,uSpan:{value:6},uRadius:{value:1.1},uTip:{value:.12},uFlare:{value:1.15},uWobble:{value:.16},uWobbleScale:{value:1.6},uWobbleSpeed:{value:1.1},uBurst:{value:0},uBurstFlare:{value:.8},uRings:{value:22},uRibs:{value:16},uSpiralArms:{value:3},uSpiralTurns:{value:5},uSpiralSpin:{value:.5},uFlow:{value:1.6},uWire:{value:1.1},uSpiralWire:{value:1.8},uMesh:{value:.55},uSpiral:{value:1.1},uFill:{value:.06},uFresnel:{value:.5},uFresnelPower:{value:2.6},uErode:{value:.55},uErodeScale:{value:1.7},uErodeSpeed:{value:1.2},uHead:{value:.12},uNoseFade:{value:.06},uTailFade:{value:.6},uPulse:{value:1.1},uPulseFreq:{value:2.2},uPulseSpeed:{value:1.3},uIntensity:{value:1.5},uOpacity:{value:.85},uSoftFade:{value:.4},uFade:{value:1},uColorCore:{value:new _(1,1,1)},uColorBody:{value:new _(1,.16,.3)},uColorTail:{value:new _(.36,.06,.17)}}),vertexShader:at,fragmentShader:ot});return t.userData.sync=e=>{let n=T.flux,r=T.global,i=t.uniforms;i.uSpan.value=e.span,i.uBurst.value=e.burst,i.uFade.value=e.fade,i.uRadius.value=n.coneRadius,i.uTip.value=n.coneTip,i.uFlare.value=n.coneFlare,i.uWobble.value=n.coneWobble*r.noiseStrength,i.uWobbleScale.value=n.coneWobbleScale*r.noiseFrequency,i.uWobbleSpeed.value=n.coneWobbleSpeed*r.noiseSpeed,i.uBurstFlare.value=n.coneBurstFlare*r.explosionIntensity,i.uRings.value=Math.round(n.coneRings),i.uRibs.value=Math.round(n.coneRibs),i.uSpiralArms.value=Math.round(n.coneSpiralArms),i.uSpiralTurns.value=n.coneSpiralTurns,i.uSpiralSpin.value=n.coneSpiralSpin*r.animationSpeed,i.uFlow.value=n.coneFlow*r.noiseSpeed,i.uWire.value=n.coneWire,i.uSpiralWire.value=n.coneSpiralWire,i.uMesh.value=n.coneMesh,i.uSpiral.value=n.coneSpiral,i.uFill.value=n.coneFill,i.uFresnel.value=n.coneFresnel*r.fresnel,i.uFresnelPower.value=n.coneFresnelPower,i.uErode.value=n.coneErode*r.noiseStrength,i.uErodeScale.value=n.coneErodeScale*r.noiseFrequency,i.uErodeSpeed.value=n.coneErodeSpeed*r.noiseSpeed,i.uHead.value=n.coneHead,i.uNoseFade.value=n.coneNoseFade,i.uTailFade.value=n.coneTailFade,i.uPulse.value=n.conePulse,i.uPulseFreq.value=n.conePulseFreq,i.uPulseSpeed.value=n.conePulseSpeed*r.noiseSpeed,i.uIntensity.value=n.coneIntensity,i.uOpacity.value=n.coneOpacity*r.opacity,i.uSoftFade.value=n.coneSoftFade,i.uColorCore.value.copy(j(n.colorConeCore)),i.uColorBody.value.copy(j(n.colorCone)),i.uColorTail.value.copy(j(n.colorConeTail))},t}var ct=`
  #define TAU 6.283185307179586

  attribute float aStrand;

  uniform float uTime;
  uniform float uSpeed;        // how fast the head is travelling, m/s
  uniform float uRate;         // throws per second, per strand
  uniform float uLife;         // seconds one ligament lasts
  uniform float uThrow;        // how hard the fluid is thrown, m/s
  uniform float uAxial;        // along the path: negative throws it backwards
  uniform float uSpread;       // how far off the axis
  uniform float uCarry;        // fraction of the head's own speed it keeps
  uniform float uRootSpread;   // metres back along the trail a strand may tear from
  uniform float uGravity;
  uniform float uNeck;         // how much slower the trailing end is — the stretch
  uniform float uCurl;         // how far the strand bows as it flies
  uniform float uWidth;
  uniform float uTaper;
  uniform float uBeads;
  uniform float uBeadFreq;
  uniform float uNeckDepth;    // how far it thins before it breaks
  uniform float uFade;

  varying float vT;
  varying float vV;
  varying float vThin;         // 0 where the strand has pinched, 1 where it is full
  varying vec3  vSideView;
  varying float vViewZ;
  varying float vSeed;

  ${P}
  ${et}

  /* --- what this strand rolled, and when --- */
  float gPhase, gFlight, gV0, gDead;
  vec3 gRoot, gTangent, gOut, gBow;

  void rollStrand() {
    float roll = hash11(aStrand * 7.13 + uSeed);
    float roll2 = hash11(aStrand * 3.71 + uSeed + 11.3);

    float cycle = uTime * max(uRate, 0.01) * (0.65 + 0.7 * roll) + roll2;
    gPhase = fract(cycle);
    float shot = floor(cycle);

    // Re-rolled per throw, so a strand does not fly the same way twice.
    float d1 = hash11(shot * 13.7 + aStrand * 3.1 + uSeed);
    float d2 = hash11(shot * 7.31 + aStrand * 9.7 + uSeed + 5.0);
    float d3 = hash11(shot * 4.93 + aStrand * 17.3 + uSeed + 19.0);
    float d4 = hash11(shot * 9.17 + aStrand * 23.1 + uSeed + 37.0);

    gFlight = gPhase * max(uLife, 0.02);
    // Where the head was when this fluid tore off it — and how far back down the
    // trail it tore from. Without that second term every strand roots at the
    // same point and the splatter opens into a sea anemone: ten equal spikes
    // radiating off one centre, which is the one silhouette blood never makes.
    float s0 = uFront - uSpeed * gFlight - d4 * uRootSpread;
    gDead = s0 < 0.0 ? 1.0 : 0.0;
    s0 = max(s0, 0.0);

    vec3 side, up;
    fluxFrame(s0, gTangent, side, up);
    gRoot = fluxSpine(s0);

    float a = d1 * TAU;
    vec3 radial = side * cos(a) + up * sin(a);
    gOut = normalize(radial * uSpread * (0.4 + 0.9 * d2) + gTangent * uAxial + 1e-5);
    // The plane it bows in — perpendicular-ish to the throw, so the strand
    // curves rather than flying as a needle.
    gBow = normalize(cross(gOut, side + up * 0.5) + 1e-5) * (0.5 + d3);
    gV0 = uThrow * (0.5 + 1.0 * d3);
    vSeed = d1;
  }

  /** A point along the strand. t = 0 is the free end, t = 1 the trailing tip. */
  vec3 strandAt(float t) {
    // The trailing end is thrown slower than the leading one, which is the
    // whole reason a ligament stretches instead of translating.
    float speed = gV0 * (1.0 - uNeck * t);
    vec3 p = gRoot + gOut * (speed * gFlight) + gTangent * (uCarry * uSpeed * gFlight);
    p += gBow * uCurl * t * t * gFlight;
    p.y -= 0.5 * uGravity * gFlight * gFlight;
    return p;
  }

  void main() {
    rollStrand();

    float t = clamp(position.x, 0.0, 1.0);
    const float H = 0.02;
    vec3 p0 = strandAt(t);
    vec3 p1 = strandAt(min(t + H, 1.0));
    vec3 tangent = normalize(p1 - p0 + 1e-6);

    vec3 toEye = normalize(cameraPosition - p0);
    vec3 side = cross(tangent, toEye);
    if (dot(side, side) < 1e-8) side = gTangent;
    side = normalize(side);

    /* --- how thick the fluid is here --- */
    float grow = smoothstep(0.0, 0.10, gPhase);                 // it forms
    float die = 1.0 - smoothstep(0.62, 1.0, gPhase);            // and it breaks
    float necking = 1.0 - uNeckDepth * smoothstep(0.10, 1.0, gPhase);
    float beads = 1.0 + uBeads * sin(t * uBeadFreq * TAU + vSeed * 11.0)
                        * smoothstep(0.20, 0.85, gPhase);
    float body = pow(1.0 - t, max(uTaper, 0.05));
    float cap = sqrt(smoothstep(0.0, 0.09, t));                 // round the free end
    float thin = body * cap * beads * necking;

    float halfWidth = uWidth * thin * grow * die * uFade * (1.0 - gDead);

    vec3 world = p0 + side * (position.y * halfWidth);

    vT = t;
    vV = position.y;
    vThin = clamp(thin, 0.0, 1.4);
    vSideView = normalize((viewMatrix * vec4(side, 0.0)).xyz);

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,lt=`
  uniform float uGloss;
  uniform float uSheen;
  uniform float uRim;
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorDeep;
  uniform vec3  uColorBlood;
  uniform vec3  uColorSheen;
  uniform vec3  uColorRim;
  uniform vec3  uLightDir;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;

  varying float vT;
  varying float vV;
  varying float vThin;
  varying vec3  vSideView;
  varying float vViewZ;
  varying float vSeed;

  ${F}

  void main() {
    float across = clamp(1.0 - abs(vV), 0.0, 1.0);
    if (across <= 0.001) discard;

    // The strand is shaded as a *cylinder*, not as a flat strip: the fake
    // normal sweeps from one silhouette edge, through the eye, to the other.
    // That is what puts a highlight down the middle of it and darkness at both
    // edges, which is the entire difference between a wet rope and a red line.
    float z = sqrt(across);
    vec3 n = normalize(vSideView * vV + vec3(0.0, 0.0, 1.0) * z);
    vec3 L = normalize((viewMatrix * vec4(uLightDir, 0.0)).xyz);
    vec3 eye = vec3(0.0, 0.0, 1.0);

    float wrap = clamp(dot(n, L) * 0.5 + 0.5, 0.0, 1.0);
    vec3 halfway = normalize(L + eye);
    float spec = pow(clamp(dot(n, halfway), 0.0, 1.0), max(uGloss, 1.0));
    // The limb, where the surface turns away — a hard edge is what makes it
    // read as liquid rather than as smoke.
    float limb = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);

    vec3 color = mix(uColorDeep, uColorBlood, wrap * wrap);
    // Blood is thin where it has necked, and thin blood is lit *through*.
    color += uColorRim * limb * uRim * (1.0 + (1.0 - clamp(vThin, 0.0, 1.0)) * 1.6);
    color += uColorSheen * spec * uSheen;
    color *= uShaderIntensity;

    // Crisp silhouette. Surface tension does not do soft edges.
    float alpha = smoothstep(0.0, 0.11, across) * uOpacity * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color, alpha);
  }
`;function ut(e){let t=new h({name:`BloodLigament`,transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:L({...e,uSpeed:{value:20},uRate:{value:2.6},uLife:{value:.5},uThrow:{value:3.4},uAxial:{value:-.45},uSpread:{value:1},uCarry:{value:.35},uRootSpread:{value:2.2},uGravity:{value:7},uNeck:{value:.55},uCurl:{value:1.1},uWidth:{value:.075},uTaper:{value:1.5},uBeads:{value:.55},uBeadFreq:{value:3},uNeckDepth:{value:.7},uFade:{value:1},uGloss:{value:26},uSheen:{value:.9},uRim:{value:.55},uOpacity:{value:1},uSoftFade:{value:.25},uColorDeep:{value:new _(.09,.005,.02)},uColorBlood:{value:new _(.55,.02,.06)},uColorSheen:{value:new _(1,.72,.75)},uColorRim:{value:new _(1,.13,.2)}}),vertexShader:ct,fragmentShader:lt});return t.userData.sync=e=>{let n=T.flux,r=T.global,i=t.uniforms;i.uSpeed.value=e.speed,i.uFade.value=e.fade,i.uAxial.value=-n.bloodBack+(n.bloodBack+n.bloodForward)*e.burst,i.uThrow.value=n.bloodThrow*(1+e.burst*n.bloodBurstThrow)*r.particleSpeed,i.uRate.value=n.bloodRate*r.emissionRate,i.uLife.value=n.bloodLife*r.particleLifetime,i.uSpread.value=n.bloodSpread,i.uCarry.value=n.bloodCarry,i.uRootSpread.value=n.bloodRootSpread,i.uGravity.value=n.bloodGravity,i.uNeck.value=n.bloodNeck,i.uCurl.value=n.bloodCurl*r.randomness,i.uWidth.value=n.bloodWidth*r.particleSize,i.uTaper.value=n.bloodTaper,i.uBeads.value=n.bloodBeads,i.uBeadFreq.value=n.bloodBeadFreq,i.uNeckDepth.value=n.bloodNeckDepth,i.uGloss.value=n.bloodGloss,i.uSheen.value=n.bloodSheen,i.uRim.value=n.bloodRim,i.uOpacity.value=n.bloodOpacity*r.opacity,i.uSoftFade.value=n.bloodSoftFade,i.uColorDeep.value.copy(j(n.colorBloodDeep)),i.uColorBlood.value.copy(j(n.colorBlood)),i.uColorSheen.value.copy(j(n.colorBloodSheen)),i.uColorRim.value.copy(j(n.colorBloodRim))},t}var dt=`
  #define TAU 6.283185307179586
  #define PI  3.141592653589793

  attribute float aStrand;

  uniform float uTime;
  uniform float uStrands;
  uniform float uSpan;         // metres of path the tangle reaches back over
  uniform float uLead;         // ... and how far past the head it runs
  uniform float uRadius;       // the coil under the chaos, metres
  uniform float uCoil;         // turns it makes over the span
  uniform float uSpin;         // turns/second the whole tangle rolls
  uniform float uSwell;        // where along the span it is fattest
  uniform float uChaos;        // how far the noise throws it off, metres
  uniform float uChaosScale;
  uniform float uChaosSpeed;
  uniform float uStraight;       // fraction of strands that run straight
  uniform float uStraightRadius; // their orbit radius, × the tangle's
  uniform float uStraightChaos;  // their wander, × the tangle's
  uniform float uStraightWidth;  // their width, × the tangle's
  uniform float uWidth;
  uniform float uWidthTip;
  uniform float uTwist;
  uniform float uTwistTurns;
  uniform float uTwistSpeed;
  uniform float uTwistFace;    // the floor under the width when it is edge-on
  uniform float uFade;

  varying float vT;
  varying float vV;
  varying float vHue;          // 0 crimson, 1 rose — rolled per strand
  varying float vStraight;     // 1 on the strands that hold the line
  varying float vFacing;       // how broadside the strip is to the camera
  varying float vStrand;
  varying float vViewZ;

  ${P}
  ${et}

  /** Where this strand is at t. 0 is the leading end, 1 the far tail. */
  vec3 ribbonAt(float t, float phase, float radius, float coil, float chaos, float wander) {
    float s = max(uFront + uLead - t * uSpan, 0.0);

    vec3 tangent, side, up;
    fluxFrame(s, tangent, side, up);
    vec3 axis = fluxSpine(s);

    // Opens behind the head and *stays* open: a strand splays wider the further
    // back it runs, and it is ended by the width taper rather than by being
    // pinched back onto the axis. Closing both ends made a spindle, and a
    // spindle seen side-on is a squid — twelve tentacles radiating out of one
    // point at the caster's end, which is the silhouette the composite least
    // resembles. There the strands are still apart where they dissolve.
    float profile = pow(clamp(t, 0.0, 1.0), max(uSwell, 0.05));

    float a = phase + t * coil * TAU - uTime * uSpin * TAU;
    vec3 offset = (side * cos(a) + up * sin(a)) * radius * profile;

    float n1 = snoise(vec3(t * uChaosScale, uTime * uChaosSpeed, chaos));
    float n2 = snoise(vec3(t * uChaosScale + 31.7, uTime * uChaosSpeed, chaos + 11.3));
    float n3 = snoise(vec3(t * uChaosScale * 2.3 + 7.1, uTime * uChaosSpeed * 1.6, chaos + 4.7));
    offset += (side * n1 + up * n2 + tangent * n3 * 0.45) * wander * profile;

    return axis + offset;
  }

  void main() {
    float strand = aStrand;
    float roll = hash11(strand * 7.13 + uSeed);
    float roll2 = hash11(strand * 3.71 + uSeed + 11.3);
    float roll3 = hash11(strand * 5.17 + uSeed + 23.7);

    // Which strands hold the line. A hard step rather than a blend: a ribbon
    // that is *slightly* straight is just a lazy curve, and the composite reads
    // off the contrast between the two kinds.
    float roll4 = hash11(strand * 11.7 + uSeed + 41.3);
    float straight = step(1.0 - uStraight, roll4);

    // Evenly spaced around the axis, then jittered — evenly spaced alone reads
    // as one rotating cage.
    float phase = (strand / max(uStrands, 1.0)) * TAU + roll * 1.9 + uSeed;
    float radius = uRadius * (0.55 + roll * 0.85) * mix(1.0, uStraightRadius, straight);
    float coil = uCoil * (0.6 + roll2 * 0.9) * (roll2 > 0.5 ? 1.0 : -1.0) * mix(1.0, 0.15, straight);
    float wander = uChaos * mix(1.0, uStraightChaos, straight);
    float chaos = uSeed * 3.1 + strand * 17.9;

    float t = clamp(position.x, 0.0, 1.0);
    const float H = 0.01;
    vec3 p0 = ribbonAt(t, phase, radius, coil, chaos, wander);
    vec3 p1 = ribbonAt(min(t + H, 1.0), phase, radius, coil, chaos, wander);
    vec3 tangent = normalize(p1 - p0 + 1e-6);

    /* --- the strip's own frame, twisting about that tangent --- */
    vec3 toEye = normalize(cameraPosition - p0);
    vec3 broad = cross(tangent, toEye);
    if (dot(broad, broad) < 1e-8) broad = vec3(0.0, 1.0, 0.0);
    broad = normalize(broad);
    vec3 edge = normalize(cross(tangent, broad));

    float tw = t * uTwistTurns * TAU + roll3 * 20.0 + uTime * uTwistSpeed * TAU;
    float c = cos(tw) * uTwist + (1.0 - uTwist);
    vec3 strip = broad * c + edge * (sin(tw) * uTwist);
    // Blended back toward broadside, so a strand thins to a bright line when it
    // turns edge-on instead of vanishing for a frame.
    strip = mix(strip, broad, uTwistFace);

    // Held broad most of the way and released late. Cutting the width at 0.68
    // lopped the strands off while they were still fat, which is what made the
    // tangle read as a bundle of noodles with ends; the reference has every
    // ribbon thinning to a hair over the last third and dissolving rather than
    // stopping, so the taper starts where uWidthTip has already narrowed it.
    float taper = smoothstep(0.0, 0.05, t) * (1.0 - smoothstep(0.82, 1.0, t));
    float halfWidth = uWidth * mix(1.0, uWidthTip, t) * taper * uFade * (0.6 + roll * 0.8)
                    * mix(1.0, uStraightWidth, straight);

    vec3 world = p0 + strip * (position.y * halfWidth);

    vT = t;
    vV = position.y;
    // The straight ones are the crimson core of the shot, never the rose.
    vHue = roll2 * (1.0 - straight);
    vStraight = straight;
    vFacing = clamp(abs(dot(strip, broad)), 0.0, 1.0);
    vStrand = strand;

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ft=`
  uniform float uTime;
  uniform float uSharp;
  uniform float uCore;
  uniform float uPulse;
  uniform float uPulseFreq;
  uniform float uPulseSpeed;
  uniform float uFlicker;
  uniform float uFlickerScale;
  uniform float uFlickerSpeed;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform float uTailFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorBody;
  uniform vec3  uColorAlt;
  uniform vec3  uColorTail;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying float vT;
  varying float vV;
  varying float vHue;
  varying float vStraight;
  varying float vFacing;
  varying float vStrand;
  varying float vViewZ;

  ${P}
  ${F}

  void main() {
    /* across the ribbon: a soft body with a hard thread down the middle */
    float across = clamp(1.0 - abs(vV), 0.0, 1.0);
    float body = pow(across, max(uSharp, 0.05));
    float core = pow(across, max(uCore, 1.0));

    /* charge running up the ribbon toward the head */
    float phase = fract(vT * uPulseFreq + uTime * uPulseSpeed + vStrand * 0.41);
    float pulse = pow(1.0 - abs(phase * 2.0 - 1.0), 6.0) * uPulse;

    /* chaos is not steady — let it stutter */
    float flicker = snoise01(vec3(vT * uFlickerScale, uTime * uFlickerSpeed, vStrand * 5.1 + 3.0));
    flicker = mix(1.0, flicker, uFlicker);

    // The straight strands carry a harder thread: they are the streak, and a
    // streak is read off its core rather than off its body.
    // The core is weighted low on purpose. Twelve additive strips crossing each
    // other will stack to white on their own; a fat white thread down every one
    // of them on top of that turned the whole tangle into pale pink floss. The
    // crimson has to be the loudest thing in the layer, so the thread is only
    // ever a highlight on it.
    float energy = (body * (1.0 + pulse) + core * (0.9 + vStraight * 0.7)) * flicker;
    // Edge-on the same energy crosses fewer pixels, so the strand reads as a
    // bright filament at exactly the moment it is narrowest.
    energy *= mix(1.45, 1.0, vFacing);
    energy *= 1.0 - smoothstep(uTailFade, 1.0, vT);

    if (energy < 0.002) discard;

    vec3 hue = mix(uColorBody, uColorAlt, smoothstep(0.22, 0.6, vHue));
    vec3 color = mix(hue, uColorTail, smoothstep(0.3, 0.95, vT));
    // A third of the way to the core colour and no further. Taking it all the
    // way put a white thread down the middle of every strand at once, and a
    // tangle of white threads is a ponytail — the crimson has to survive the
    // core.
    color = mix(color, uColorCore, clamp(core + pulse * 0.65, 0.0, 1.0) * 0.32);
    color *= energy * uIntensity * uShaderIntensity;

    float alpha = clamp(energy, 0.0, 1.0) * uOpacity * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    // Rolled off hard: where six strands cross, an unclamped additive stack
    // goes white, and white is the one colour this ability must never be.
    color /= 1.0 + color * 0.2;
    gl_FragColor = vec4(color, alpha);
  }
`;function pt(e){let t=new h({name:`ChaosRibbon`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({...e,uStrands:{value:6},uSpan:{value:9},uLead:{value:1.2},uRadius:{value:.55},uCoil:{value:1.1},uSpin:{value:.35},uSwell:{value:.55},uChaos:{value:.7},uChaosScale:{value:2.1},uChaosSpeed:{value:.8},uStraight:{value:.35},uStraightRadius:{value:.22},uStraightChaos:{value:.12},uStraightWidth:{value:.55},uWidth:{value:.16},uWidthTip:{value:.4},uTwist:{value:.85},uTwistTurns:{value:2.2},uTwistSpeed:{value:.4},uTwistFace:{value:.12},uFade:{value:1},uSharp:{value:1.6},uCore:{value:12},uPulse:{value:1.1},uPulseFreq:{value:2},uPulseSpeed:{value:1.2},uFlicker:{value:.35},uFlickerScale:{value:6},uFlickerSpeed:{value:2.4},uIntensity:{value:1.6},uOpacity:{value:.8},uSoftFade:{value:.35},uTailFade:{value:.55},uColorCore:{value:new _(1,1,1)},uColorBody:{value:new _(1,.14,.28)},uColorAlt:{value:new _(.63,.17,1)},uColorTail:{value:new _(.23,.04,.32)}}),vertexShader:dt,fragmentShader:ft});return t.userData.sync=e=>{let n=T.flux,r=T.global,i=t.uniforms;i.uStrands.value=e.strands,i.uSpan.value=e.span,i.uFade.value=e.fade,i.uLead.value=n.ribbonLead,i.uRadius.value=n.ribbonRadius,i.uCoil.value=n.ribbonCoil,i.uSpin.value=n.ribbonSpin*r.animationSpeed,i.uSwell.value=n.ribbonSwell,i.uChaos.value=n.ribbonChaos*r.noiseStrength,i.uChaosScale.value=n.ribbonChaosScale*r.noiseFrequency,i.uChaosSpeed.value=n.ribbonChaosSpeed*r.noiseSpeed,i.uStraight.value=n.ribbonStraight,i.uStraightRadius.value=n.ribbonStraightRadius,i.uStraightChaos.value=n.ribbonStraightChaos,i.uStraightWidth.value=n.ribbonStraightWidth,i.uWidth.value=n.ribbonWidth,i.uWidthTip.value=n.ribbonWidthTip,i.uTwist.value=n.ribbonTwist,i.uTwistTurns.value=n.ribbonTwistTurns,i.uTwistSpeed.value=n.ribbonTwistSpeed*r.animationSpeed,i.uTwistFace.value=n.ribbonTwistFace,i.uSharp.value=n.ribbonSharp,i.uCore.value=n.ribbonCore,i.uPulse.value=n.ribbonPulse,i.uPulseFreq.value=n.ribbonPulseFreq,i.uPulseSpeed.value=n.ribbonPulseSpeed*r.noiseSpeed,i.uFlicker.value=n.ribbonFlicker*r.randomness,i.uFlickerScale.value=n.ribbonFlickerScale*r.noiseFrequency,i.uFlickerSpeed.value=n.ribbonFlickerSpeed*r.noiseSpeed,i.uIntensity.value=n.ribbonIntensity,i.uOpacity.value=n.ribbonOpacity*r.opacity,i.uSoftFade.value=n.ribbonSoftFade,i.uTailFade.value=n.ribbonTailFade,i.uColorCore.value.copy(j(n.colorRibbonCore)),i.uColorBody.value.copy(j(n.colorRibbon)),i.uColorAlt.value.copy(j(n.colorRibbonAlt)),i.uColorTail.value.copy(j(n.colorRibbonTail))},t}var mt=`
  uniform float uWidth;
  uniform float uHeight;
  uniform vec3  uDir;

  varying vec2 vUv;
  varying vec2 vDirView;

  void main() {
    vUv = uv;

    // Which way "forward" is on screen. Flat across the quad, which is right —
    // the whole proxy is displacing one way.
    vec2 dv = (viewMatrix * vec4(uDir, 0.0)).xy;
    vDirView = length(dv) > 1e-4 ? normalize(dv) : vec2(0.0, 1.0);

    // The quad's own basis is discarded; its corners are laid out in view space
    // around the object's origin.
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * vec2(uWidth, uHeight);
    gl_Position = projectionMatrix * mv;
  }
`,ht=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uLens;
  uniform float uLensPower;
  uniform float uChurn;
  uniform float uScale;
  uniform float uSpeed;
  uniform float uWave;
  uniform float uWaveRate;
  uniform float uWaveWidth;
  uniform float uRipples;
  uniform float uBurst;        // 0..1 — how much of the strike's wave is left
  uniform float uBurstFront;   // 0..1 — where that wave has got to
  uniform float uBurstWidth;
  uniform float uStrength;
  uniform float uFade;
  uniform float uShaderIntensity;

  varying vec2 vUv;
  varying vec2 vDirView;

  ${P}

  void main() {
    vec2 c = (vUv - 0.5) * 2.0;
    float d = length(c);
    if (d > 1.0) discard;
    // Feathered, or the proxy's own border shows up in the frame as a seam.
    float edge = 1.0 - smoothstep(0.72, 1.0, d);

    /* --- the lens the head drags with it --- */
    float lens = pow(1.0 - smoothstep(0.0, 0.78, d), max(uLensPower, 0.2)) * uLens;

    /* --- boiling inside it --- */
    float n1 = snoise(vec3(c * uScale, uTime * uSpeed + uSeed));
    float n2 = snoise(vec3(c * uScale + 19.3, uTime * uSpeed + uSeed + 7.7));

    /* --- the wave packets it sheds --- */
    float front = fract(uTime * uWaveRate + uSeed);
    float dd = d - front;
    float ring = exp(-(dd * dd) / max(1e-4, uWaveWidth * uWaveWidth));
    // Energy over a growing circumference: a wave loses its punch as it spreads.
    float waveAmp = uWave * ring * (1.0 - front);

    /* --- and the one the strike fires --- */
    float bd = d - uBurstFront;
    float burstAmp = uBurst * exp(-(bd * bd) / max(1e-4, uBurstWidth * uBurstWidth));

    float bands = sin(dd * uRipples);
    float burstBands = sin(bd * uRipples * 0.7);
    vec2 radial = d > 1e-4 ? c / d : vec2(0.0, 1.0);

    vec2 offset = vDirView * lens
                + vec2(n1, n2) * uChurn * lens
                + radial * (bands * waveAmp + burstBands * burstAmp);
    offset = clamp(offset, vec2(-1.0), vec2(1.0));

    float mask = clamp(lens + waveAmp + burstAmp, 0.0, 1.0) * edge * uFade;
    if (mask < 0.003) discard;

    gl_FragColor = vec4(offset * 0.5 + 0.5, uStrength * uShaderIntensity, mask);
  }
`;function gt(){let e=new h({name:`FluxWarp`,transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:L({uWidth:{value:4},uHeight:{value:4},uDir:{value:new v(0,0,1)},uSeed:{value:0},uLens:{value:.8},uLensPower:{value:1.6},uChurn:{value:.55},uScale:{value:1.7},uSpeed:{value:1.4},uWave:{value:.7},uWaveRate:{value:1.6},uWaveWidth:{value:.16},uRipples:{value:9},uBurst:{value:0},uBurstFront:{value:0},uBurstWidth:{value:.22},uStrength:{value:1},uFade:{value:1}}),vertexShader:mt,fragmentShader:ht});return e.userData.sync=t=>{let n=T.flux,r=T.global,i=e.uniforms;i.uDir.value.copy(t.dir),i.uWidth.value=t.size,i.uHeight.value=t.size,i.uSeed.value=t.seed,i.uBurst.value=t.burst,i.uBurstFront.value=t.burstFront,i.uFade.value=t.fade,i.uLens.value=n.warpLens,i.uLensPower.value=n.warpLensPower,i.uChurn.value=n.warpChurn*r.noiseStrength,i.uScale.value=n.warpScale*r.noiseFrequency,i.uSpeed.value=n.warpSpeed*r.noiseSpeed,i.uWave.value=n.warpWave,i.uWaveRate.value=n.warpWaveRate*r.animationSpeed,i.uWaveWidth.value=n.warpWaveWidth,i.uRipples.value=n.warpRipples,i.uBurstWidth.value=n.warpBurstWidth,i.uStrength.value=n.warpStrength*r.distortion},e}var R=Object.freeze({SOFT:0,SMOKE:1,STREAK:2,LEAF:3,CHIP:4,RING:5,BUBBLE:6,DROPLET:7,GLINT:8}),_t={start:3,origin:3,velocity:3,color:3,spawn:1,life:1,size:1,seed:1,spin:1};new _;var vt=new v,yt=class{constructor({name:e,capacity:t=2e3,shape:n=R.SOFT,additive:r=!0,curl:i=!1,stretch:a=!1,swirl:o=!1,lit:s=!1,softFade:c=.6}){this.name=e,this.capacity=t,this.cursor=0;let u=new ge;u.setAttribute(`position`,new C(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),u.setAttribute(`uv`,new C(new Float32Array([0,0,1,0,1,1,0,1]),2)),u.setIndex(new C(new Uint16Array([0,1,2,0,2,3]),1)),this.data={},this.attributes={};for(let[e,n]of Object.entries(_t)){let r=new Float32Array(t*n),i=new se(r,n).setUsage(ve);this.data[e]=r,this.attributes[e]=i,u.setAttribute(`a${e[0].toUpperCase()}${e.slice(1)}`,i)}this.data.life.fill(0),u.instanceCount=t,u.boundingSphere=new f(new v,1e4),this.geometry=u;let d={SHAPE:n};i&&(d.USE_CURL=``),a&&(d.USE_STRETCH=``),o&&(d.USE_SWIRL=``),s&&(d.USE_LIT=``),this.material=new h({defines:d,transparent:!0,depthWrite:!1,depthTest:!0,blending:r?2:1,side:2,toneMapped:!1,uniforms:L({uGravity:{value:new v(0,-4.5,0)},uDrag:{value:.9},uTurbulence:{value:.6},uTurbFrequency:{value:.45},uTurbSpeed:{value:.35},uSwirl:{value:0},uSwirlExpand:{value:.4},uSpeedScale:{value:1},uSizeScale:{value:1},uLifeScale:{value:1},uEndSize:{value:.4},uSizeIn:{value:.08},uFadeIn:{value:.08},uFadeOut:{value:.55},uOpacity:{value:1},uGlow:{value:1},uStretch:{value:.15},uSoftFade:{value:c},uColor0:{value:new _(1,1,1)},uColor1:{value:new _(1,.7,.3)},uColor2:{value:new _(.6,.15,.05)},uColor3:{value:new _(.08,.06,.06)},uLightDir:{value:new v(.4,.8,.35).normalize()},uSoftness:{value:1}}),vertexShader:bt,fragmentShader:xt}),this.mesh=new l(u,this.material),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.layers.set(M.VFX),this.mesh.renderOrder=r?12:10,this.mesh.name=`Particles:${e}`,this._ranges=[],this._dirty=!1,this._lastSpawn=-1/0,this._maxLife=0}get object3D(){return this.mesh}get uniforms(){return this.material.uniforms}emit(e,t){if(e<=0)return;e=Math.min(e,this.capacity);let{position:n,radius:r=0,direction:i=null,speed:a=1,speedVariance:o=.35,spread:s=.5,inherit:c=null,anchor:l=null,size:u=.2,sizeVariance:d=.4,life:f=1,lifeVariance:p=.3,spin:m=0,tint:h=null,time:g=0}=t,_=this.data;this._lastSpawn=Math.max(this._lastSpawn,g);for(let t=0;t<e;t++){let e=this.cursor;this.cursor=(this.cursor+1)%this.capacity,this._markDirty(e);let t=e*3,v=0,y=0,b=0;if(r>0){let e=r*Math.cbrt(Math.random()),t=Math.random()*Math.PI*2,n=Math.acos(2*Math.random()-1),i=Math.sin(n);v=e*i*Math.cos(t),y=e*Math.cos(n),b=e*i*Math.sin(t)}_.start[t+0]=n.x+v,_.start[t+1]=n.y+y,_.start[t+2]=n.z+b;let x=l??n;_.origin[t+0]=x.x,_.origin[t+1]=x.y,_.origin[t+2]=x.z,i?vt.copy(i):vt.set(0,1,0),s>0&&(vt.x+=(Math.random()-.5)*2*s,vt.y+=(Math.random()-.5)*2*s,vt.z+=(Math.random()-.5)*2*s),vt.normalize().multiplyScalar(a*(1+(Math.random()-.5)*2*o)),c&&vt.add(c),_.velocity[t+0]=vt.x,_.velocity[t+1]=vt.y,_.velocity[t+2]=vt.z,_.spawn[e]=g,_.life[e]=Math.max(.05,f*(1+(Math.random()-.5)*2*p)),this._maxLife=Math.max(this._maxLife,_.life[e]),_.size[e]=Math.max(.001,u*(1+(Math.random()-.5)*2*d)),_.seed[e]=Math.random(),_.spin[e]=(Math.random()-.5)*2*m,h?(_.color[t+0]=h.r,_.color[t+1]=h.g,_.color[t+2]=h.b):(_.color[t+0]=1,_.color[t+1]=1,_.color[t+2]=1)}}hasLive(e){return e<=this._lastSpawn+this._maxLife*this.uniforms.uLifeScale.value}sync(e,t){t&&(this._lastSpawn=Math.max(this._lastSpawn,e));let n=this.hasLive(e);return this.mesh.visible=n,n}countLive(e){let{spawn:t,life:n}=this.data,r=this.uniforms.uLifeScale.value,i=0;for(let a=0;a<this.capacity;a++){let o=e-t[a];o>=0&&o<=n[a]*r&&i++}return i}_markDirty(e){this._dirty=!0;let t=this._ranges,n=t[t.length-1];n&&e===n[0]+n[1]?n[1]++:t.push([e,1])}flush(){if(!this._dirty)return!1;for(let[e,t]of Object.entries(_t)){let n=this.attributes[e];n.needsUpdate=!0,n.clearUpdateRanges?.();for(let[e,r]of this._ranges)n.addUpdateRange?.(e*t,r*t)}return this._ranges.length=0,this._dirty=!1,!0}setGradient(e,t,n,r){let i=this.uniforms;i.uColor0.value.copy(e),i.uColor1.value.copy(t),i.uColor2.value.copy(n),i.uColor3.value.copy(r??n)}reset(){this.data.life.fill(0),this.data.spawn.fill(-1e4);for(let e of Object.keys(_t))this.attributes[e].needsUpdate=!0;this._ranges.length=0,this._dirty=!1,this.cursor=0,this._lastSpawn=-1/0,this._maxLife=0,this.mesh.visible=!1}dispose(){this.geometry.dispose(),this.material.dispose()}},bt=`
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

  ${P}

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
`,xt=`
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

  ${P}
  ${F}

  /**
   * The silhouette, and — for shapes that have one — a white highlight to lay
   * over the lifetime gradient. Everything but the bubble leaves hilite at 0.
   */
  float shapeMask(vec2 uv, out float hilite) {
    vec2 c = (uv - 0.5) * 2.0;
    float d = length(c);
    hilite = 0.0;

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

    #elif SHAPE == 5                     // RING
      return smoothstep(0.14, 0.0, abs(d - 0.82));

    #elif SHAPE == 6                     // BUBBLE
      // A gas bubble, not a dot of light. Four things make it one: the film is
      // only visible where you look *through* it edge-on, so the silhouette is a
      // thin ring rather than a disc; a little of it still crosses the middle,
      // because you always see a bubble's far wall through its near one; it
      // carries a hard catchlight from the key and a soft one bounced off
      // whatever it is floating over; and it does not fade out — the film
      // springs outward, thins and tears, which is the only ending a bubble has.
      float pop = smoothstep(0.88, 1.0, vT);
      float r = mix(0.92, 1.30, pop);

      float outer = smoothstep(r, r - mix(0.07, 0.03, pop), d);
      float inner = smoothstep(r - mix(0.10, 0.05, pop), r - mix(0.21, 0.13, pop), d);
      float rim = clamp(outer - inner, 0.0, 1.0);
      float belly = inner * mix(0.12, 0.0, pop);

      // Offset per particle, or a cluster reads as one decal stamped twice.
      vec2 lp = vec2(-0.34, 0.36) + (hash21(vSeed * 91.0) - 0.5) * 0.2;
      float bounce = smoothstep(0.52, 0.12, length(c - vec2(0.22, -0.40))) * 0.26 * outer;
      // Only the key is white — the bounce carries the colour of what it came off.
      hilite = smoothstep(0.17, 0.02, length(c - lp)) * (1.0 - pop) * 0.9 * outer;

      return clamp(rim + belly + bounce + hilite, 0.0, 1.0);

    #elif SHAPE == 7                     // DROPLET
      // A bead of liquid, which is the opposite of the bubble above: full
      // through the middle, not hollow. Surface tension means it has no soft
      // edge at all, so everything that reads as *wet* lives on that hard edge:
      //
      //  - a small, tight catchlight from the key, offset off centre;
      //  - a dark limb where the surface curves away from the camera, which is
      //    the only thing that makes a flat quad read as a sphere;
      //  - a bright band on the *far* side, where light entering the back of
      //    the bead is refracted around and comes back out at you. That band is
      //    the whole trick — it is why a droplet looks full of liquid and a
      //    shaded circle looks like a ball bearing.
      float body = smoothstep(1.0, 0.9, d);

      // Offset per particle, or a handful of beads read as one stamp repeated.
      vec2 lp = vec2(-0.34, 0.36) + (hash21(vSeed * 71.0) - 0.5) * 0.16;
      hilite = smoothstep(0.26, 0.03, length(c - lp)) * body;

      float limb = smoothstep(0.45, 0.95, d) * 0.5;
      // Antipodal to the key: the far side of the bead, lit through it.
      float back = smoothstep(0.62, 1.0, d) *
                   smoothstep(-0.2, 0.9, dot(normalize(c + 1e-5), normalize(-lp)));

      return clamp(body * (1.0 - limb) + hilite * 0.9 + back * body * 0.55, 0.0, 1.0);

    #else                                // GLINT
      // A star of light rather than a dot. Three things separate it from SOFT,
      // and all three are what the word *glinting* is asking for: a core tight
      // enough to read as a point source, two crossed needles that give it the
      // spike a bright highlight always has, a fainter pair on the diagonals so
      // it is a star and not a plus sign — and a twinkle on its own clock,
      // because a sparkle that holds still for its whole life is a bead.
      float core = pow(1.0 - smoothstep(0.0, 0.34, d), 3.0);

      vec2 a = abs(c);
      float spike = (1.0 - smoothstep(0.0, 0.055, a.y)) * (1.0 - smoothstep(0.12, 1.0, a.x))
                  + (1.0 - smoothstep(0.0, 0.055, a.x)) * (1.0 - smoothstep(0.12, 1.0, a.y));

      vec2 dg = abs(rot2(0.78539816) * c);
      float diag = (1.0 - smoothstep(0.0, 0.05, dg.y)) * (1.0 - smoothstep(0.10, 0.70, dg.x))
                 + (1.0 - smoothstep(0.0, 0.05, dg.x)) * (1.0 - smoothstep(0.10, 0.70, dg.y));

      float rate = 6.0 + hash11(vSeed * 13.0) * 14.0;
      float twinkle = 0.42 + 0.58 * pow(abs(sin(uTime * rate + vSeed * 41.0)), 2.0);

      // The core of a specular glint is the colour of the light, not of the
      // thing throwing it — which is exactly what hilite is for.
      hilite = core * 0.85;
      return clamp((core + spike * 0.85 + diag * 0.32) * twinkle, 0.0, 1.0);
    #endif
  }

  void main() {
    if (vT < 0.0 || vT > 1.0) discard;

    float hilite = 0.0;
    float mask = shapeMask(vUv, hilite);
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

    // The catchlight is white, not a brighter stop on the gradient — a specular
    // reflection carries the colour of the light, not of the thing reflecting it.
    color = mix(color, vec3(1.0), clamp(hilite, 0.0, 1.0));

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
`,St=class{constructor(e){this.scene=e,this.systems=new Map,this.live=!1}get(e,t){let n=this.systems.get(e);return n||(n=new yt({name:e,...t}),this.systems.set(e,n),this.scene.add(n.object3D)),n}flush(e){let t=!1;for(let n of this.systems.values()){let r=n.flush();n.sync(e,r)&&(t=!0)}this.live=t}countLive(e){let t=0;for(let n of this.systems.values())t+=n.countLive(e);return t}reset(){for(let e of this.systems.values())e.reset();this.live=!1}dispose(){for(let e of this.systems.values())this.scene.remove(e.object3D),e.dispose();this.systems.clear()}},z=class{constructor(e=30){this.rate=e,this._accumulator=0}tick(e,t=this.rate){this._accumulator+=t*T.global.emissionRate*e;let n=Math.floor(this._accumulator);return this._accumulator-=n,Math.min(n,240)}reset(){this._accumulator=0}},Ct=12,wt=16,Tt=80,Et=36,Dt=128,Ot=40,kt=3,B={},At=new v,jt=new v,Mt=new v,Nt=new v,Pt=new v,Ft=new v,It=new v,Lt=new v(0,1,0),Rt=class extends He{constructor(e){super(`flux`,e)}createShaders(){this.spine=tt(),this._path={origin:new v,dir:new v(0,0,1),side:new v(1,0,0),seed:0},this.coneGeometry=We(Tt,Et),this.coneMaterial=st(this.spine),this.coneMesh=new l(this.coneGeometry,this.coneMaterial),this.coneMesh.frustumCulled=!1,this.coneMesh.matrixAutoUpdate=!1,this.coneMesh.layers.set(M.VFX),this.coneMesh.renderOrder=12,this.group.add(this.coneMesh),this.ribbonGeometry=Ye(Dt,Ct),this.ribbonMaterial=pt(this.spine),this.ribbonMesh=new l(this.ribbonGeometry,this.ribbonMaterial),this.ribbonMesh.frustumCulled=!1,this.ribbonMesh.matrixAutoUpdate=!1,this.ribbonMesh.layers.set(M.VFX),this.ribbonMesh.renderOrder=14,this.group.add(this.ribbonMesh),this.ligamentGeometry=Ye(Ot,wt),this.ligamentMaterial=ut(this.spine),this.ligamentMesh=new l(this.ligamentGeometry,this.ligamentMaterial),this.ligamentMesh.frustumCulled=!1,this.ligamentMesh.matrixAutoUpdate=!1,this.ligamentMesh.layers.set(M.VFX),this.ligamentMesh.renderOrder=16,this.group.add(this.ligamentMesh),this.warpGeometry=new ce(1,1),this.warpMaterial=gt(),this.warpMesh=new l(this.warpGeometry,this.warpMaterial),this.warpMesh.frustumCulled=!1,this.warpMesh.layers.set(M.DISTORTION),this.group.add(this.warpMesh),this._seed=0,this._burstTime=-1,this._ribbonCount=1,this._ligamentCount=1,this._coneState={span:1,burst:0,fade:1},this._ribbonState={span:1,strands:1,fade:1},this._bloodState={speed:0,burst:0,fade:1},this._warpState={dir:new v(0,0,1),size:4,seed:0,burst:0,burstFront:0,fade:1}}createParticles(){let e=this.ctx.particles;this.drops=e.get(`flux.blood`,{capacity:3e3,shape:R.DROPLET,additive:!1,stretch:!0,softFade:.2}),this.drops.uniforms.uDrag.value=.35,this.drops.uniforms.uEndSize.value=.75,this.drops.uniforms.uSizeIn.value=.02,this.drops.uniforms.uFadeIn.value=.02,this.drops.uniforms.uFadeOut.value=.78,this.drops.object3D.renderOrder=15,this.glints=e.get(`flux.glints`,{capacity:4e3,shape:R.GLINT,additive:!0,softFade:.25}),this.glints.uniforms.uDrag.value=2.2,this.glints.uniforms.uEndSize.value=.25,this.glints.uniforms.uSizeIn.value=.05,this.glints.uniforms.uFadeIn.value=.06,this.glints.uniforms.uFadeOut.value=.42,this.motes=e.get(`flux.motes`,{capacity:4e3,shape:R.SOFT,additive:!0,curl:!0,softFade:.4}),this.motes.uniforms.uDrag.value=1.7,this.motes.uniforms.uEndSize.value=.35,this.motes.uniforms.uSizeIn.value=.12,this.motes.uniforms.uFadeIn.value=.12,this.motes.uniforms.uFadeOut.value=.3,this.dropEmitter=new z,this.glintEmitter=new z,this.moteEmitter=new z}get instanceCount(){return 2+this._ribbonCount+this._ligamentCount}get impactDuration(){return Math.max(.05,T.flux.burstTime*T.global.lifetime)}get fadeDuration(){return Math.max(.05,T.flux.fadeTime*T.global.lifetime)}lightShimmer(){let e=T.flux,t=this.age*e.lightFlickerSpeed,n=Math.sin(t*1.7)*Math.sin(t*3.1+1.3)*Math.sin(t*.7+2.9);return 1-e.lightFlicker*.5*(1-n)}get travelSpeed(){return T.flux.speed*T.global.speed}_headPoint(e){return rt(this._path,this.front,e)}onSpawn(){for(let e of[this.dropEmitter,this.glintEmitter,this.moteEmitter])e.reset();this._seed=Math.random()*100,this._burstTime=-1,this._path.origin.copy(this.origin),this._path.dir.copy(this.direction),this._path.side.crossVectors(Lt,this.direction).normalize(),this._path.seed=this._seed,this._syncUniforms(0,1),this._castFx()}_castFx(){let e=T.flux,t=T.global,n=I.uTime.value;this._headPoint(At),it(this._path,0,Nt,Pt,Ft),B.position=At,B.radius=.25,B.direction=jt.copy(Nt).multiplyScalar(-.3).setY(.6).normalize(),B.speed=e.glintSpeed*1.6,B.speedVariance=.85,B.spread=1,B.inherit=null,B.anchor=null,B.size=e.glintSize,B.sizeVariance=.7,B.life=e.glintLifetime,B.lifeVariance=.6,B.spin=e.glintSpin,B.tint=null,B.time=n,this.glints.emit(Math.round(e.castGlints*t.particleCount),B),B.speed=e.moteSpeed*1.4,B.size=e.moteSize,B.life=e.moteLifetime,B.spin=0,this.motes.emit(Math.round(e.castMotes*t.particleCount),B),this.lightBoost=e.lightIntensity*.4*t.explosionIntensity}_syncUniforms(e,t){let n=T.flux,r=T.global;nt(this.spine,this._path,this.front),this._headPoint(It);let i=this._coneState;i.span=Math.max(.25,Math.min(n.coneLength,this.front)),i.burst=e,i.fade=t,this.coneMaterial.userData.sync(i),this._ribbonCount=Math.max(1,Math.min(Ct,Math.round(n.ribbons))),this.ribbonGeometry.instanceCount=this._ribbonCount;let a=this._ribbonState;a.span=Math.max(.5,Math.min(n.ribbonSpan,this.front+n.ribbonLead)),a.strands=this._ribbonCount,a.fade=t*(1-e*.85),this.ribbonMaterial.userData.sync(a),this._ligamentCount=Math.max(1,Math.min(wt,Math.round(n.ligaments))),this.ligamentGeometry.instanceCount=this._ligamentCount;let o=this._bloodState;o.speed=this.u<1?this.travelSpeed:0,o.burst=e,o.fade=t,this.ligamentMaterial.userData.sync(o);let s=this._warpState;if(s.dir.copy(this.direction),s.size=n.warpSize*(1+e*n.warpBurstSize*r.explosionIntensity),s.seed=this._seed,this._burstTime>=0){let e=Math.max(.05,n.warpBurstLife);s.burst=n.warpBurst*Math.max(0,1-this._burstTime/e),s.burstFront=E(this._burstTime*n.warpBurstSpeed/Math.max(.01,s.size))}else s.burst=0,s.burstFront=0;s.fade=t,this.warpMaterial.userData.sync(s),this.warpMesh.position.copy(It),this.drops.setGradient(j(n.colorDropA),j(n.colorDropB),j(n.colorDropC),j(n.colorDropD)),this.drops.uniforms.uGravity.value.set(0,-n.dropGravity,0),this.drops.uniforms.uSizeScale.value=r.particleSize,this.drops.uniforms.uLifeScale.value=n.dropLifetime*.5*r.particleLifetime,this.drops.uniforms.uSpeedScale.value=r.particleSpeed,this.drops.uniforms.uOpacity.value=n.dropOpacity*r.opacity,this.drops.uniforms.uGlow.value=n.dropGlow,this.drops.uniforms.uStretch.value=n.dropStretch,this.drops.uniforms.uTurbulence.value=.1*r.turbulence,this.glints.setGradient(j(n.colorGlintA),j(n.colorGlintB),j(n.colorGlintC),j(n.colorGlintD)),this.glints.uniforms.uGravity.value.set(0,n.glintRise,0),this.glints.uniforms.uSizeScale.value=r.particleSize,this.glints.uniforms.uLifeScale.value=n.glintLifetime*.5*r.particleLifetime,this.glints.uniforms.uSpeedScale.value=r.particleSpeed,this.glints.uniforms.uOpacity.value=r.opacity,this.glints.uniforms.uGlow.value=n.glintGlow*r.glow,this.glints.uniforms.uTurbulence.value=n.glintTurbulence*r.turbulence,this.motes.setGradient(j(n.colorMoteA),j(n.colorMoteB),j(n.colorMoteC),j(n.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,n.moteRise,0),this.motes.uniforms.uSizeScale.value=r.particleSize,this.motes.uniforms.uLifeScale.value=n.moteLifetime*.5*r.particleLifetime,this.motes.uniforms.uSpeedScale.value=r.particleSpeed,this.motes.uniforms.uOpacity.value=n.moteOpacity*r.opacity,this.motes.uniforms.uGlow.value=n.moteGlow*r.glow,this.motes.uniforms.uTurbulence.value=n.moteTurbulence*r.turbulence}_trailPoint(e,t){let n=Math.max(0,this.front-e);return rt(this._path,n,t),it(this._path,n,Nt,Pt,Ft),t}_trailFx(e,t){let n=T.flux,r=T.global,i=I.uTime.value,a=Math.min(n.trailSpan,this.front),o=Math.round(this.moteEmitter.tick(e,n.moteRate*t)*r.particleCount);if(o>0){B.speed=n.moteSpeed,B.speedVariance=.8,B.spread=.9,B.inherit=null,B.anchor=null,B.size=n.moteSize,B.sizeVariance=.75,B.life=n.moteLifetime,B.lifeVariance=.55,B.spin=0,B.tint=null,B.time=i;let e=Math.ceil(o/kt);for(;o>0;)this._trailPoint(Math.random()*a,At),B.position=At,B.radius=n.moteRadius,B.direction=jt.copy(Nt).multiplyScalar(-n.moteDrift).addScaledVector(Ft,.3).normalize(),this.motes.emit(Math.min(e,o),B),o-=e}let s=Math.round(this.glintEmitter.tick(e,n.glintRate*t)*r.particleCount);if(s>0){let e=Math.sqrt(Math.random()),t=e*a;this._trailPoint(t,At),B.position=At,B.radius=n.glintRadius*(.35+e),B.direction=jt.copy(Pt).multiplyScalar(O(-1,1)).addScaledVector(Ft,O(-.4,1)).addScaledVector(Nt,-n.glintDrift).normalize(),B.speed=n.glintSpeed,B.speedVariance=.9,B.spread=.6,B.inherit=null,B.anchor=null,B.size=n.glintSize,B.sizeVariance=.8,B.life=n.glintLifetime,B.lifeVariance=.6,B.spin=n.glintSpin,B.tint=null,B.time=i,this.glints.emit(s,B)}let c=Math.round(this.dropEmitter.tick(e,n.dropRate*t)*r.particleCount);if(c>0){this._trailPoint(O(0,n.bloodThrow*n.bloodLife*.5),At);let e=Math.random()*Math.PI*2;B.position=At,B.radius=n.dropRadius,B.direction=jt.copy(Pt).multiplyScalar(Math.cos(e)*n.bloodSpread).addScaledVector(Ft,Math.sin(e)*n.bloodSpread).addScaledVector(Nt,-n.bloodBack).normalize(),B.speed=n.bloodThrow,B.speedVariance=.7,B.spread=.35,B.inherit=Mt.copy(Nt).multiplyScalar(n.bloodCarry*this.travelSpeed),B.anchor=null,B.size=n.dropSize,B.sizeVariance=.85,B.life=n.dropLifetime,B.lifeVariance=.5,B.spin=0,B.tint=null,B.time=i,this.drops.emit(c,B)}}onTravel(e){let t=T.flux,n=T.global;this._syncUniforms(0,1),this._headPoint(this.position),this._trailFx(e,1),this.ctx.shake.rumble(t.rumble*n.cameraShake,e)}onImpact(){let e=T.flux,t=T.global,n=I.uTime.value;this._burstTime=0,this._headPoint(It),it(this._path,this.front,Nt,Pt,Ft),B.position=It,B.radius=.3,B.direction=jt.copy(Nt).multiplyScalar(e.bloodForward).setY(.35).normalize(),B.speed=e.bloodThrow*(1+e.bloodBurstThrow),B.speedVariance=.85,B.spread=.9,B.inherit=null,B.anchor=null,B.size=e.dropSize*1.35,B.sizeVariance=.9,B.life=e.dropLifetime*1.4,B.lifeVariance=.55,B.spin=0,B.tint=null,B.time=n,this.drops.emit(Math.round(e.burstDrops*t.particleCount*t.explosionIntensity),B),B.radius=.4,B.direction=jt.copy(Nt).multiplyScalar(.3).setY(.4).normalize(),B.speed=e.glintSpeed*2.6,B.spread=1,B.size=e.glintSize*1.25,B.life=e.glintLifetime*1.5,B.spin=e.glintSpin,this.glints.emit(Math.round(e.burstGlints*t.particleCount*t.explosionIntensity),B),B.radius=.6,B.speed=e.moteSpeed*2.2,B.spread=1,B.size=e.moteSize*1.3,B.life=e.moteLifetime*1.5,B.spin=0,this.motes.emit(Math.round(e.burstMotes*t.particleCount*t.explosionIntensity),B),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),24),this.lightBoost=e.lightIntensity*1.1*t.explosionIntensity}onFade(e,t){let n=T.flux;this._burstTime>=0&&(this._burstTime+=e);let r=E(t),i=t>1?1-A.inQuad(E(t-1)):1;this._syncUniforms(r,i),this._headPoint(this.position),this._trailFx(e,Math.max(0,1-r*1.7)*i),t<=1&&this.ctx.shake.rumble(n.burnShake*T.global.cameraShake,e)}onDestroy(){this._burstTime=-1,this._ribbonCount=1,this._ligamentCount=1,this.ribbonGeometry.instanceCount=1,this.ligamentGeometry.instanceCount=1,this.coneMaterial.uniforms.uFade.value=0,this.coneMaterial.uniforms.uBurst.value=0,this.ribbonMaterial.uniforms.uFade.value=0,this.ligamentMaterial.uniforms.uFade.value=0,this.warpMaterial.uniforms.uFade.value=0,this.warpMaterial.uniforms.uBurst.value=0}dispose(){this.coneGeometry.dispose(),this.coneMaterial.dispose(),this.ribbonGeometry.dispose(),this.ribbonMaterial.dispose(),this.ligamentGeometry.dispose(),this.ligamentMaterial.dispose(),this.warpGeometry.dispose(),this.warpMaterial.dispose(),super.dispose()}},zt=new f(new v,1e4),Bt=new v,Vt=new v,Ht=new v,Ut=[[1,0,0],[0,1,0],[0,0,1]];function Wt({sides:e=6,nose:t=1.3,thick:n=.14,jitter:r=.35,seed:i=5,capacity:a=256,indexOffset:o=0}={}){let s=Math.max(3,Math.round(e)),c=Math.max(1,Math.round(a)),l=[];for(let e=0;e<s;e++){let n=e/s*Math.PI*2,a=1+(k(i*13.7+e*2.3)-.5)*2*r,o=e===0?t:1;l.push(new v(Math.cos(n)*a*o,0,Math.sin(n)*a))}let u=(k(i*3.1+.7)-.5)*.7,d=(k(i*5.3+1.9)-.5)*.5,f=new v(u,n,d),p=new v(-u*.6,-n*.7,-d*.6),m=s*2,h=new Float32Array(m*3*3),g=new Float32Array(m*3*3),_=new Float32Array(m*3*3),y=0,b=(e,t,n)=>{Bt.subVectors(t,e),Vt.subVectors(n,e),Ht.crossVectors(Bt,Vt).normalize();let r=[e,t,n];for(let e=0;e<3;e++)h[y+0]=r[e].x,h[y+1]=r[e].y,h[y+2]=r[e].z,g[y+0]=Ht.x,g[y+1]=Ht.y,g[y+2]=Ht.z,_[y+0]=Ut[e][0],_[y+1]=Ut[e][1],_[y+2]=Ut[e][2],y+=3};for(let e=0;e<s;e++){let t=l[e],n=l[(e+1)%s];b(t,f,n),b(n,p,t)}let x=new Float32Array(c);for(let e=0;e<c;e++)x[e]=e+o;let S=new ge;return S.setAttribute(`position`,new C(h,3)),S.setAttribute(`normal`,new C(g,3)),S.setAttribute(`aBary`,new C(_,3)),S.setAttribute(`aFlake`,new se(x,1)),S.instanceCount=c,S.boundingSphere=zt,S}function Gt(e=256,t=0){let n=Math.max(1,Math.round(e)),r=new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),i=new Uint16Array([0,1,2,0,2,3]),a=new Float32Array(n);for(let e=0;e<n;e++)a[e]=e+t;let o=new ge;return o.setAttribute(`position`,new C(r,3)),o.setAttribute(`aSprite`,new se(a,1)),o.setIndex(new C(i,1)),o.instanceCount=n,o.boundingSphere=zt,o}var Kt=.05,qt=`
#ifndef VOID_SPINE_INCLUDED
#define VOID_SPINE_INCLUDED

uniform vec3  uOrigin;        // the caster's feet
uniform vec3  uDir;           // unit heading, flat
uniform vec3  uSide;          // up x dir - the lateral the drift swings along
uniform float uFront;         // metres the head has travelled
uniform float uSeed;
uniform float uDrift;         // amplitude of the lazy wander, metres
uniform float uDriftWaves;    // radians per metre
uniform float uDriftRise;     // the vertical wander, as a fraction of the lateral
uniform float uLaunchHeight;
uniform float uFlightHeight;
uniform float uRiseDistance;

/** How far onto its cruise height the slash is, s metres out. */
float voidRise(float s) {
  float t = clamp(s / max(uRiseDistance, 0.01), 0.0, 1.0);
  return 1.0 - pow(1.0 - t, 3.0);          // outCubic - mirrors utils/math.js
}

/** A point on the flight path, s metres from the caster. */
vec3 voidSpine(float s) {
  float k = max(s, 0.0);                   // nothing lives behind the caster
  float lateral  = uDrift * sin(k * uDriftWaves + uSeed);
  float vertical = uDrift * uDriftRise * sin(k * uDriftWaves * 0.71 + uSeed * 2.3 + 1.1);
  float height   = mix(uLaunchHeight, uFlightHeight, voidRise(k));
  return uOrigin + uDir * k + uSide * lateral + vec3(0.0, height + vertical, 0.0);
}

/**
 * The local frame at s: where the path is going, and the two directions across
 * it that everything wrapped around the spine is placed in.
 */
void voidFrame(float s, out vec3 tangent, out vec3 side, out vec3 up) {
  tangent = normalize(voidSpine(s + ${Kt.toFixed(2)}) - voidSpine(s - ${Kt.toFixed(2)}) + 1e-6);
  side = normalize(cross(vec3(0.0, 1.0, 0.0), tangent) + 1e-6);
  up = normalize(cross(tangent, side));
}
#endif
`;function Jt(){return{uOrigin:{value:new v},uDir:{value:new v(0,0,1)},uSide:{value:new v(1,0,0)},uFront:{value:0},uSeed:{value:0},uDrift:{value:.2},uDriftWaves:{value:.18},uDriftRise:{value:.4},uLaunchHeight:{value:1.3},uFlightHeight:{value:1.7},uRiseDistance:{value:5}}}function Yt(e,t,n){let r=T.voidslash,i=T.global;e.uOrigin.value.copy(t.origin),e.uDir.value.copy(t.dir),e.uSide.value.copy(t.side),e.uFront.value=n,e.uSeed.value=t.seed,e.uDrift.value=r.drift*i.noiseStrength,e.uDriftWaves.value=r.driftWaves*i.noiseFrequency,e.uDriftRise.value=r.driftRise,e.uLaunchHeight.value=r.launchHeight,e.uFlightHeight.value=r.flightHeight,e.uRiseDistance.value=r.riseDistance}function Xt(e,t,n){let r=T.voidslash,i=T.global,a=Math.max(t,0),o=r.drift*i.noiseStrength,s=r.driftWaves*i.noiseFrequency,c=o*Math.sin(a*s+e.seed),l=o*r.driftRise*Math.sin(a*s*.71+e.seed*2.3+1.1),u=ze(r.launchHeight,r.flightHeight,A.outCubic(E(a/Math.max(.01,r.riseDistance))));return n.copy(e.origin).addScaledVector(e.dir,a).addScaledVector(e.side,c),n.y+=u+l,n}var Zt=`
#ifndef VOID_ROTATION_INCLUDED
#define VOID_ROTATION_INCLUDED
mat3 rotationAbout(vec3 axis, float angle) {
  float s = sin(angle);
  float c = cos(angle);
  float t = 1.0 - c;
  return mat3(
    t * axis.x * axis.x + c,          t * axis.x * axis.y + s * axis.z, t * axis.x * axis.z - s * axis.y,
    t * axis.x * axis.y - s * axis.z, t * axis.y * axis.y + c,          t * axis.y * axis.z + s * axis.x,
    t * axis.x * axis.z + s * axis.y, t * axis.y * axis.z - s * axis.x, t * axis.z * axis.z + c
  );
}
#endif
`,Qt=`
#ifndef VOID_OBSIDIAN_INCLUDED
#define VOID_OBSIDIAN_INCLUDED
uniform float uBands;        // steps the diffuse term is quantised into
uniform float uPosterize;    // how far toward those steps it is pushed
uniform float uScreenKey;    // how far the key swings from the sun to the camera
uniform float uAmbient;
uniform float uRim;          // the violet on the silhouette
uniform float uRimPower;
uniform float uEdge;         // the hairline along every facet boundary
uniform float uEdgeWidth;    // ... in pixels
uniform float uSpecular;     // obsidian is glass: one tight highlight
uniform float uGloss;
uniform vec3  uColorDeep;    // the facet turned away from the key
uniform vec3  uColorBody;
uniform vec3  uColorLit;     // ... and the one facing it
uniform vec3  uColorEdge;    // the rim and the hairline
uniform vec3  uLightDir;     // shared: toward the sun

/**
 * The body of a flake, before any emissive term. Writes the hairline weight
 * into edge so the caller can add it after its own roll-off.
 */
vec3 obsidianBody(vec3 N, vec3 V, vec3 bary, out float edge) {
  vec3 L = normalize(uLightDir);
  // Keyed from the upper left in screen space, like the ice: a flake is thin
  // and its two faces sit nearly parallel, so under the scene's sun alone both
  // land on one posterised band and the chip draws as a flat paper cut-out.
  vec3 camRight = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]));
  vec3 camUp = normalize(vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]));
  vec3 screenKey = normalize(-camRight * 0.55 + camUp * 0.72 + V * 0.4);
  vec3 K = normalize(mix(L, screenKey, clamp(uScreenKey, 0.0, 1.0)));

  float lambert = dot(N, K) * 0.5 + 0.5;
  float steps = max(uBands, 1.0);
  float banded = floor(lambert * steps + 0.5) / steps;
  float lit = mix(lambert, banded, uPosterize);

  // Stops placed between the quantised levels, not across them.
  vec3 color = mix(uColorDeep, uColorBody, smoothstep(0.34, 0.66, lit));
  color = mix(color, uColorLit, smoothstep(0.68, 0.99, lit));
  color += uColorDeep * uAmbient;

  float facing = clamp(dot(N, V), 0.0, 1.0);
  color += uColorEdge * pow(1.0 - facing, max(uRimPower, 0.05)) * uRim;

  vec3 H = normalize(K + V);
  color += vec3(0.85, 0.75, 1.0) * pow(clamp(dot(N, H), 0.0, 1.0), max(uGloss, 1.0)) * uSpecular;

  // Constant width in pixels, whatever the distance. This is why it cannot be
  // a texture.
  float e = min(min(bary.x, bary.y), bary.z);
  float w = fwidth(e) * max(uEdgeWidth, 0.1);
  edge = 1.0 - smoothstep(0.0, w, e);
  return color;
}
#endif
`;function $t(){return{uBands:{value:3},uPosterize:{value:.85},uScreenKey:{value:.85},uAmbient:{value:.15},uRim:{value:.9},uRimPower:{value:2.6},uEdge:{value:.7},uEdgeWidth:{value:1.2},uSpecular:{value:.5},uGloss:{value:40},uColorDeep:{value:new _(.03,.015,.06)},uColorBody:{value:new _(.09,.05,.18)},uColorLit:{value:new _(.23,.15,.4)},uColorEdge:{value:new _(.63,.42,1)}}}function en(e){let t=T.voidslash,n=T.global;e.uBands.value=t.obsidianBands,e.uPosterize.value=t.obsidianPosterize,e.uScreenKey.value=t.obsidianScreenKey,e.uAmbient.value=t.obsidianAmbient,e.uRim.value=t.obsidianRim*n.fresnel,e.uRimPower.value=t.obsidianRimPower,e.uEdge.value=t.obsidianEdge,e.uEdgeWidth.value=t.obsidianEdgeWidth,e.uSpecular.value=t.obsidianSpecular,e.uGloss.value=t.obsidianGloss,e.uColorDeep.value.copy(j(t.colorObsidianDeep)),e.uColorBody.value.copy(j(t.colorObsidian)),e.uColorLit.value.copy(j(t.colorObsidianLit)),e.uColorEdge.value.copy(j(t.colorObsidianEdge))}var tn={blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205},nn=`
  #define TAU 6.283185307179586
  #define PI  3.141592653589793

  attribute float aFlake;
  attribute vec3  aBary;

  uniform float uTime;
  uniform float uRows;         // rows of scales from the point to the rear
  uniform float uAround;       // scales around each row
  uniform float uLength;       // metres, point to rear
  uniform float uLead;         // metres the point runs ahead of the front
  uniform float uRadius;       // envelope radius at the rear, metres
  uniform float uFlare;        // >1 concave and needle-like, 1 straight
  uniform float uScale;        // half-width of a rear scale, metres
  uniform float uTipScale;     // ... and how much smaller the point's are
  uniform float uLong;         // long axis, x the width
  uniform float uTilt;         // radians a scale leans off the tangent
  uniform float uJitter;       // placement jitter, 0..1
  uniform float uFrayStart;    // u where the scales start lifting off
  uniform float uLift;         // radians the rear scales lift
  uniform float uFraySpread;   // metres the rear scales stand off the envelope
  uniform float uFlutter;      // the lifted scales shiver
  uniform float uFlutterSpeed;
  uniform float uBurst;        // 0..1 through the strike
  uniform float uBurstTime;    // seconds since it
  uniform float uBurstSpeed;   // metres/second the scales are blown off at
  uniform float uBurstSpin;    // turns/second they tumble
  uniform float uBurstDrag;
  uniform float uFade;

  varying vec3  vBary;
  varying vec3  vNormal;
  varying vec3  vWorld;
  varying vec2  vLocal;        // the vertex on the flake: x along, y across
  varying float vU;            // 0 at the point, 1 at the rear
  varying float vRoll;
  varying float vViewZ;

  ${P}
  ${qt}
  ${Zt}

  void main() {
    float around = max(uAround, 1.0);
    float rows = max(uRows, 1.0);
    float row = floor(aFlake / around);
    float col = aFlake - row * around;

    float base = aFlake * 3.71 + uSeed;
    float r1 = hash11(base + 1.7);
    float r2 = hash11(base + 5.3);
    float r3 = hash11(base + 9.1);
    vec3  r4 = hash31(base + 13.9);

    /* ---- where on the envelope: rows back from the point, staggered ---- */
    float u = clamp((row + 0.5 + (r1 - 0.5) * uJitter) / rows, 0.0, 1.0);
    float stagger = mod(row, 2.0) * 0.5;
    float ang = (col + stagger + (r2 - 0.5) * uJitter * 0.6) / around * TAU;

    float s = uFront + uLead - u * uLength;
    vec3 tangent, side, up;
    voidFrame(s, tangent, side, up);
    vec3 axis = voidSpine(s);
    vec3 radial = side * cos(ang) + up * sin(ang);
    vec3 across = cross(tangent, radial);

    // Concave out of the point: this exponent is a needle against a party hat.
    float profile = pow(u, max(uFlare, 0.05));
    float fray = smoothstep(uFrayStart, 1.0, u);

    /* ---- size: small at the point, full toward the rear ---- */
    float sz = uScale * mix(uTipScale, 1.0, smoothstep(0.0, 0.7, u)) * (0.8 + r2 * 0.4);
    float halfLength = sz * uLong;

    /* ---- the scale's own frame ---- */
    // Nose down against the body, rear lifting off it: a scale leans off the
    // tangent by its own tilt plus a lift that grows toward the rear and
    // shivers there. That lift is what frays the lance into flakes.
    float flutter = snoise(vec3(aFlake * 0.37, uTime * uFlutterSpeed, uSeed)) * uFlutter * fray;
    float tilt = uTilt + (uLift * (0.5 + r3) + flutter) * fray;
    vec3 along = normalize(tangent * cos(tilt) - radial * sin(tilt));
    vec3 outward = normalize(radial * cos(tilt) + tangent * sin(tilt));

    // Pivoted about the nose rather than the middle, so lifting the rear moves
    // the scale's centre out and back with it.
    vec3 center = axis + radial * (uRadius * profile + uFraySpread * fray * r3)
                + (radial * sin(tilt) - tangent * (1.0 - cos(tilt))) * halfLength * 0.5;

    mat3 frame = mat3(along, outward, across);
    // A little roll about its own long axis, so the shingles are not milled.
    frame = rotationAbout(along, (r4.x - 0.5) * uJitter * 1.2 * (0.3 + fray)) * frame;

    /* ---- the strike: blown off the lance ---- */
    float drag = max(uBurstDrag, 0.01);
    float fly = uBurstSpeed * (0.4 + r3) * (1.0 - exp(-drag * uBurstTime)) / drag;
    vec3 blow = outward + tangent * (r4.y - 0.3) * 0.6 + across * (r4.z - 0.5) * 0.5;
    center += blow * fly;
    frame = rotationAbout(normalize(r4 * 2.0 - 1.0 + vec3(1e-4)),
                          uBurstSpin * uBurstTime * TAU * (0.3 + r1)) * frame;
    // ...and gone. The fade is carried by scale, never by alpha, so the depth
    // buffer can be trusted while the pieces cross each other.
    // Open gaps as the glass separates. The intact blade retains its silhouette.
    sz *= (1.0 - 0.46 * smoothstep(0.0, 0.12, uBurstTime)) * (1.0 - smoothstep(0.35, 1.0, uBurst));

    // Behind the caster is before the cast: the lance draws itself out of the
    // hand as the head flies forward.
    sz *= step(0.0, s) * uFade;

    vec3 scale = vec3(sz * uLong, sz, sz);
    vec3 world = center + frame * (position * scale);
    vec3 worldNormal = normalize(frame * (normal / max(scale, vec3(1e-5))));

    vBary = aBary;
    vNormal = worldNormal;
    vWorld = world;
    vLocal = vec2(position.x, position.z);
    vU = u;
    vRoll = r1;

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,rn=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uVein;         // the lit crack down each scale
  uniform float uVeinWidth;
  uniform float uVeinFlow;     // pulses per lance length
  uniform float uVeinSpeed;    // ... running to the point, per second
  uniform float uTipGlow;      // the point is lit from inside
  uniform float uTipPow;
  uniform float uBurstHeat;    // the scales flash as they are blown off
  uniform float uBurst;
  uniform float uIntensity;
  uniform float uRolloff;
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorGlow;    // the violet the light leaks as
  uniform vec3  uColorHot;     // the white-violet at the point

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec3  vBary;
  varying vec3  vNormal;
  varying vec3  vWorld;
  varying vec2  vLocal;
  varying float vU;
  varying float vRoll;
  varying float vViewZ;

  ${P}
  ${F}
  ${Qt}

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorld);

    /* ---- the body: matter, held under the bloom threshold ---- */
    float edge;
    vec3 color = obsidianBody(N, V, vBary, edge);
    color *= uIntensity * uShaderIntensity;
    color /= 1.0 + color * uRolloff;

    /* ---- and the light in it, which is allowed to bloom ---- */
    // Strongest at the point: the whole lance is lit from its tip.
    float tip = pow(1.0 - vU, max(uTipPow, 0.05));
    vec3 glow = mix(uColorGlow, uColorHot, tip * 0.7);
    color += glow * uTipGlow * tip;

    // A vein of void light down each scale, with pulses running to the point.
    float vein = 1.0 - smoothstep(0.0, max(uVeinWidth, 0.01), abs(vLocal.y));
    float flow = 0.5 + 0.5 * sin(vLocal.x * 2.2 + vU * uVeinFlow * TAU - uTime * uVeinSpeed * TAU + vRoll * TAU);
    color += glow * vein * uVein * (0.3 + 0.7 * flow) * (0.25 + 0.75 * tip);

    // The hairline along every facet edge, crisp on top of the matte body.
    color += uColorEdge * edge * uEdge;

    // Blown off white-hot, briefly.
    float flash = smoothstep(0.0, 0.12, uBurst) * (1.0 - smoothstep(0.12, 0.7, uBurst));
    color = mix(color, uColorHot, clamp(flash * uBurstHeat, 0.0, 0.62));

    float alpha = uOpacity * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.02) discard;

    color *= uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function an(e){let t=new h({name:`VoidLance`,transparent:!0,depthWrite:!0,depthTest:!0,blending:1,side:0,toneMapped:!1,uniforms:L({...e,...$t(),uRows:{value:14},uAround:{value:8},uLength:{value:4.2},uLead:{value:0},uRadius:{value:.62},uFlare:{value:1.35},uScale:{value:.17},uTipScale:{value:.35},uLong:{value:2.4},uTilt:{value:.12},uJitter:{value:.35},uFrayStart:{value:.55},uLift:{value:.55},uFraySpread:{value:.35},uFlutter:{value:.12},uFlutterSpeed:{value:3},uBurst:{value:0},uBurstTime:{value:0},uBurstSpeed:{value:9},uBurstSpin:{value:2.5},uBurstDrag:{value:2.2},uFade:{value:1},uVein:{value:1.2},uVeinWidth:{value:.16},uVeinFlow:{value:3},uVeinSpeed:{value:2.2},uTipGlow:{value:1.4},uTipPow:{value:3.5},uBurstHeat:{value:1},uIntensity:{value:1.1},uRolloff:{value:.5},uOpacity:{value:1},uSoftFade:{value:.2},uColorGlow:{value:new _(.54,.27,1)},uColorHot:{value:new _(.94,.89,1)}}),vertexShader:nn,fragmentShader:rn});return t.userData.sync=e=>{let n=T.voidslash,r=T.global,i=t.uniforms;i.uBurst.value=e.burst,i.uBurstTime.value=e.burstTime,i.uFade.value=e.fade,i.uRows.value=Math.max(1,Math.round(n.lanceRows)),i.uAround.value=Math.max(1,Math.round(n.lanceAround)),i.uLength.value=n.lanceLength,i.uLead.value=n.lanceLead,i.uRadius.value=n.lanceRadius,i.uFlare.value=n.lanceFlare,i.uScale.value=n.lanceScale,i.uTipScale.value=n.lanceTipScale,i.uLong.value=n.lanceLong,i.uTilt.value=n.lanceTilt,i.uJitter.value=n.lanceJitter*r.randomness,i.uFrayStart.value=n.lanceFrayStart,i.uLift.value=n.lanceLift,i.uFraySpread.value=n.lanceFraySpread,i.uFlutter.value=n.lanceFlutter*r.noiseStrength,i.uFlutterSpeed.value=n.lanceFlutterSpeed*r.noiseSpeed,i.uBurstSpeed.value=n.lanceBurstSpeed*r.explosionIntensity,i.uBurstSpin.value=n.lanceBurstSpin,i.uBurstDrag.value=n.lanceBurstDrag,i.uVein.value=n.lanceVein,i.uVeinWidth.value=n.lanceVeinWidth,i.uVeinFlow.value=n.lanceVeinFlow,i.uVeinSpeed.value=n.lanceVeinSpeed*r.animationSpeed,i.uTipGlow.value=n.lanceTipGlow,i.uTipPow.value=n.lanceTipPow,i.uBurstHeat.value=n.lanceBurstHeat,i.uIntensity.value=n.lanceIntensity*.76,i.uRolloff.value=n.lanceRolloff,i.uOpacity.value=n.lanceOpacity*r.opacity,i.uSoftFade.value=n.lanceSoftFade,i.uColorGlow.value.copy(j(n.colorLanceGlow)),i.uColorHot.value.copy(j(n.colorLanceHot)),en(i)},t}var on=`
  #define TAU 6.283185307179586
  #define PI  3.141592653589793

  attribute float aStrand;

  uniform float uTime;
  uniform float uStrands;
  uniform float uSpan;         // metres of path the beam reaches back over
  uniform float uLead;         // ... and how far past the front its point sits
  uniform float uRadius;       // how far off the axis a satellite winds, metres
  uniform float uCoil;         // turns a satellite makes over the span
  uniform float uSpin;         // turns/second they roll
  uniform float uWidth;        // half-width of the filament at its fattest
  uniform float uSatellite;    // ... and a satellite's, x that
  uniform float uBow;          // how sharply it is pinched at the point
  uniform float uTailThin;     // how thin it is at the tail, x the head
  uniform float uWander;
  uniform float uWanderScale;
  uniform float uWanderSpeed;
  uniform float uFlare;        // the strike blowing the point open
  uniform float uFade;

  varying float vT;
  varying float vV;
  varying float vStrand;
  varying float vViewZ;

  ${P}
  ${qt}

  /** Where this strand is at t. 0 is the point, 1 the tail. */
  vec3 beamAt(float t, float strand, float phase, float radius, float coil) {
    float s = uFront + uLead - t * uSpan;
    vec3 tangent, side, up;
    voidFrame(s, tangent, side, up);
    vec3 axis = voidSpine(s);
    // Strand zero is the axis itself.
    if (strand < 0.5) return axis;

    float profile = pow(sin(clamp(t, 0.0, 1.0) * PI), max(uBow, 0.05));
    float a = phase + t * coil * TAU - uTime * uSpin * TAU;
    vec3 offset = (side * cos(a) + up * sin(a)) * radius * profile;

    float n1 = snoise(vec3(t * uWanderScale, uTime * uWanderSpeed, phase * 3.1));
    float n2 = snoise(vec3(t * uWanderScale + 19.3, uTime * uWanderSpeed, phase * 3.1 + 7.7));
    offset += (side * n1 + up * n2) * uWander * profile;
    return axis + offset;
  }

  void main() {
    float strand = aStrand;
    float roll = hash11(strand * 4.11 + uSeed);
    float roll2 = hash11(strand * 8.37 + uSeed + 13.1);

    float phase = (strand / max(uStrands, 1.0)) * TAU + roll * 1.1 + uSeed;
    float handed = mod(strand, 2.0) < 1.0 ? 1.0 : -1.0;
    float radius = uRadius * (0.7 + roll * 0.6);
    float coil = uCoil * (0.7 + roll2 * 0.6) * handed;

    float t = clamp(position.x, 0.0, 1.0);
    const float H = 0.01;
    vec3 p0 = beamAt(t, strand, phase, radius, coil);
    vec3 p1 = beamAt(min(t + H, 1.0), strand, phase, radius, coil);
    vec3 tangent = normalize(p1 - p0 + 1e-6);

    vec3 toEye = normalize(cameraPosition - p0);
    vec3 broad = cross(tangent, toEye);
    if (dot(broad, broad) < 1e-8) broad = vec3(0.0, 1.0, 0.0);
    broad = normalize(broad);

    // Pinched to nothing at the point, widest just behind it, thinning away
    // toward the tail.
    float taper = pow(sin(t * PI), max(uBow, 0.05)) * mix(1.0, uTailThin, t);
    float halfWidth = uWidth * taper * uFade;
    halfWidth *= strand < 0.5 ? 1.0 : uSatellite * (0.7 + roll * 0.6);
    // The strike: the point blows open.
    halfWidth *= 1.0 + uFlare * pow(1.0 - t, 3.0);
    // Nothing behind the caster.
    halfWidth *= step(0.0, uFront + uLead - t * uSpan);

    vec3 world = p0 + broad * (position.y * halfWidth);

    vT = t;
    vV = position.y;
    vStrand = strand;

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,sn=`
  uniform float uTime;
  uniform float uSoft;
  uniform float uCore;
  uniform float uCoreWeight;
  uniform float uFiber;
  uniform float uFiberScale;
  uniform float uFiberSpeed;
  uniform float uPulse;
  uniform float uPulseFreq;
  uniform float uPulseSpeed;
  uniform float uHeadGlow;
  uniform float uFlare;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorBody;
  uniform vec3  uColorTail;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying float vT;
  varying float vV;
  varying float vStrand;
  varying float vViewZ;

  ${P}
  ${F}

  void main() {
    float across = clamp(1.0 - abs(vV), 0.0, 1.0);
    float body = pow(across, max(uSoft, 0.05));
    float core = pow(across, max(uCore, 1.0));

    float fiber = snoise01(vec3(vT * uFiberScale, vV * 1.7, uTime * uFiberSpeed + vStrand * 9.1));
    body *= mix(1.0, fiber * 1.35, uFiber);

    // Charge running up it to the point.
    float phase = fract(vT * uPulseFreq + uTime * uPulseSpeed + vStrand * 0.37);
    float pulse = pow(1.0 - abs(phase * 2.0 - 1.0), 5.0) * uPulse;

    float energy = body * (1.0 + pulse) + core * uCoreWeight;
    energy *= 1.0 + uHeadGlow * pow(1.0 - vT, 3.0) * (1.0 + uFlare);
    if (energy < 0.002) discard;

    vec3 color = mix(uColorBody, uColorTail, smoothstep(0.35, 1.0, vT));
    float white = clamp(core * uCoreWeight + pulse * 0.6 + pow(1.0 - vT, 4.0) * 0.8, 0.0, 1.0);
    color = mix(color, uColorCore, white * 0.6);
    color *= energy * uIntensity * uShaderIntensity;

    float alpha = clamp(energy, 0.0, 1.0) * uOpacity * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    // Rolled off so the axis stays violet through its own satellites.
    color /= 1.0 + color * 0.3;
    gl_FragColor = vec4(color, alpha);
  }
`;function cn(e){let t=new h({name:`VoidBeam`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({...e,uStrands:{value:4},uSpan:{value:12},uLead:{value:0},uRadius:{value:.16},uCoil:{value:3.5},uSpin:{value:1.2},uWidth:{value:.26},uSatellite:{value:.35},uBow:{value:.5},uTailThin:{value:.35},uWander:{value:.05},uWanderScale:{value:3},uWanderSpeed:{value:1.5},uFlare:{value:0},uFade:{value:1},uSoft:{value:1.6},uCore:{value:14},uCoreWeight:{value:.8},uFiber:{value:.45},uFiberScale:{value:6},uFiberSpeed:{value:2.5},uPulse:{value:1},uPulseFreq:{value:2.2},uPulseSpeed:{value:2},uHeadGlow:{value:1.2},uIntensity:{value:2.4},uOpacity:{value:.9},uSoftFade:{value:.3},uColorCore:{value:new _(.96,.93,1)},uColorBody:{value:new _(.61,.36,1)},uColorTail:{value:new _(.23,.09,.5)}}),vertexShader:on,fragmentShader:sn});return t.userData.sync=e=>{let n=T.voidslash,r=T.global,i=t.uniforms;i.uStrands.value=e.strands,i.uSpan.value=e.span,i.uFlare.value=e.flare,i.uFade.value=e.fade,i.uLead.value=n.beamLead,i.uRadius.value=n.beamRadius,i.uCoil.value=n.beamCoil,i.uSpin.value=n.beamSpin*r.animationSpeed,i.uWidth.value=n.beamWidth,i.uSatellite.value=n.beamSatellite,i.uBow.value=n.beamBow,i.uTailThin.value=n.beamTailThin,i.uWander.value=n.beamWander*r.noiseStrength,i.uWanderScale.value=n.beamWanderScale*r.noiseFrequency,i.uWanderSpeed.value=n.beamWanderSpeed*r.noiseSpeed,i.uSoft.value=n.beamSoft,i.uCore.value=n.beamCore,i.uCoreWeight.value=n.beamCoreWeight,i.uFiber.value=n.beamFiber*r.randomness,i.uFiberScale.value=n.beamFiberScale*r.noiseFrequency,i.uFiberSpeed.value=n.beamFiberSpeed*r.noiseSpeed,i.uPulse.value=n.beamPulse,i.uPulseFreq.value=n.beamPulseFreq,i.uPulseSpeed.value=n.beamPulseSpeed*r.noiseSpeed,i.uHeadGlow.value=n.beamHeadGlow*.72,i.uIntensity.value=n.beamIntensity*.6,i.uOpacity.value=n.beamOpacity*r.opacity,i.uSoftFade.value=n.beamSoftFade,i.uColorCore.value.copy(j(n.colorBeamCore)),i.uColorBody.value.copy(j(n.colorBeam)),i.uColorTail.value.copy(j(n.colorBeamTail))},t}var ln=`
  #define TAU 6.283185307179586

  attribute float aFlake;
  attribute vec3  aBary;

  uniform float uTime;
  uniform float uLife;         // seconds one flake lasts, and its spawn period
  uniform float uHeadSpeed;    // metres/second the head is making - unwinds history
  uniform float uLead;         // metres ahead of the front they are struck off (negative: the lance rear)
  uniform float uRadius;       // how far off the axis they are born, metres
  uniform float uThrow;        // launch speed, metres/second
  uniform float uForward;      // how much of that is along the heading ...
  uniform float uSpread;       // ... and how much is radial
  uniform float uCarry;        // fraction of the head's own speed they keep
  uniform float uDrag;
  uniform float uGravity;
  uniform float uSize;         // metres across, before the per-flake roll
  uniform float uSizeVariance;
  uniform float uLong;         // how long the longest sliver is
  uniform float uSpin;         // tumble, turns/second
  uniform float uGrowIn;
  uniform float uShrinkOut;
  uniform float uHot;          // fraction still carrying the void's light
  uniform float uStopped;      // seconds since the head came to rest, 0 in flight
  uniform float uFade;

  varying vec3  vBary;
  varying vec3  vNormal;
  varying vec3  vWorld;
  varying vec2  vLocal;
  varying float vLife;
  varying float vRoll;
  varying float vHot;
  varying float vViewZ;

  ${P}
  ${qt}
  ${Zt}

  void main() {
    float period = max(uLife, 0.05);
    float phase = hash11(aFlake * 1.37 + uSeed * 0.31);
    float loop = uTime / period + phase;
    float generation = floor(loop);
    float life = fract(loop);
    float age = life * period;

    // Re-rolled every time the slot recycles.
    float base = aFlake * 3.71 + generation * 17.13 + uSeed;
    float r1 = hash11(base + 1.7);
    float r2 = hash11(base + 5.3);
    float r3 = hash11(base + 9.1);
    float r4 = hash11(base + 13.9);
    vec3  r5 = hash31(base + 21.7);
    float r6 = hash11(base + 29.3);

    /* ---- where the lance was when this flake came off it ---- */
    // Only the time the head spent moving laid any trail down; once it has
    // stopped this freezes, and a slot that recycles after the strike is not
    // reborn at the impact point. It is a trail, and a trail does not detonate.
    float flightAge = max(age - uStopped, 0.0);
    float sBirth = uFront + uLead - flightAge * uHeadSpeed;
    float born = step(0.0, sBirth) * step(uStopped, age);

    // Momentum kept along the path: a flake keeping uCarry of the head's speed
    // is slipping back down the spine at the remaining fraction.
    float slip = (1.0 - uCarry) * uHeadSpeed * flightAge;
    float sNow = uFront + uLead - slip;

    vec3 tangent, side, up;
    voidFrame(sNow, tangent, side, up);
    vec3 root = voidSpine(sNow);

    /* ---- its own flight since ---- */
    float a = r1 * TAU;
    vec3 radial = side * cos(a) + up * sin(a);
    vec3 launch = normalize(tangent * uForward + radial * uSpread + 1e-5);

    float speed = uThrow * (0.35 + r2 * 1.3);
    float drag = max(uDrag, 0.001);
    float travel = speed * (1.0 - exp(-drag * age)) / drag;

    vec3 center = root
                + radial * uRadius * (0.15 + r3)
                + launch * travel
                - vec3(0.0, 0.5 * uGravity * age * age, 0.0);

    /* ---- size: born small, snaps out, shrinks away ---- */
    float grow = smoothstep(0.0, max(uGrowIn, 0.01), life);
    float die = 1.0 - smoothstep(uShrinkOut, 1.0, life);
    float roll = mix(1.0 - uSizeVariance, 1.0 + uSizeVariance, r4 * r4);
    float size = uSize * roll * grow * die * uFade * born;

    float slender = r3;
    vec3 scale = vec3(size * mix(1.2, uLong, slender), size, size * mix(1.0, 0.7, slender));

    /* ---- tumble ---- */
    vec3 axis = normalize(r5 * 2.0 - 1.0 + vec3(1e-4));
    mat3 rot = rotationAbout(axis, (0.4 + r2 * 1.4) * uSpin * TAU * age + r1 * TAU);

    vec3 world = center + rot * (position * scale);
    vec3 worldNormal = normalize(rot * (normal / max(scale, vec3(1e-5))));

    vBary = aBary;
    vNormal = worldNormal;
    vWorld = world;
    vLocal = vec2(position.x, position.z);
    vLife = life;
    vRoll = r2;
    vHot = step(r6, uHot);

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,un=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uHotGlow;      // the light still in the hot ones
  uniform float uHotPulse;     // ... breathing, per second
  uniform float uFlash;        // white-violet the instant it comes away
  uniform float uFlashLife;
  uniform float uIntensity;
  uniform float uRolloff;
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorGlow;
  uniform vec3  uColorFlash;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec3  vBary;
  varying vec3  vNormal;
  varying vec3  vWorld;
  varying vec2  vLocal;
  varying float vLife;
  varying float vRoll;
  varying float vHot;
  varying float vViewZ;

  ${P}
  ${F}
  ${Qt}

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorld);

    float edge;
    vec3 color = obsidianBody(N, V, vBary, edge);
    color *= uIntensity * uShaderIntensity;
    color /= 1.0 + color * uRolloff;

    // The hot ones: void light still in the glass, pooled along a vein and
    // draining as the flake ages.
    float pulse = 0.6 + 0.4 * sin(uTime * uHotPulse * TAU + vRoll * TAU);
    float vein = 1.0 - smoothstep(0.0, 0.22, abs(vLocal.y));
    color += uColorGlow * vHot * uHotGlow * (0.35 + 0.65 * vein) * pulse * (1.0 - vLife * 0.6);

    color += uColorEdge * edge * uEdge;

    float flash = pow(1.0 - clamp(vLife / max(uFlashLife, 0.01), 0.0, 1.0), 3.0);
    color = mix(color, uColorFlash, clamp(flash * uFlash, 0.0, 1.0));

    // Never fades - it shrinks - so alpha is flat and the depth buffer sorts
    // the field against itself.
    float alpha = uOpacity * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.02) discard;

    color *= uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function dn(e){let t=new h({name:`VoidDebris`,transparent:!0,depthWrite:!0,depthTest:!0,blending:1,side:0,toneMapped:!1,uniforms:L({...e,...$t(),uLife:{value:1.5},uHeadSpeed:{value:30},uLead:{value:-3.5},uRadius:{value:.5},uThrow:{value:2.6},uForward:{value:.25},uSpread:{value:.9},uCarry:{value:.7},uDrag:{value:1.2},uGravity:{value:1},uSize:{value:.17},uSizeVariance:{value:.6},uLong:{value:1.6},uSpin:{value:.7},uGrowIn:{value:.08},uShrinkOut:{value:.6},uHot:{value:.3},uStopped:{value:0},uFade:{value:1},uHotGlow:{value:1.2},uHotPulse:{value:2.5},uFlash:{value:.9},uFlashLife:{value:.14},uIntensity:{value:1.1},uRolloff:{value:.5},uOpacity:{value:1},uSoftFade:{value:.2},uColorGlow:{value:new _(.56,.3,1)},uColorFlash:{value:new _(.93,.88,1)}}),vertexShader:ln,fragmentShader:un});return t.userData.sync=e=>{let n=T.voidslash,r=T.global,i=t.uniforms;i.uHeadSpeed.value=e.headSpeed,i.uStopped.value=e.stopped,i.uFade.value=e.fade,i.uLife.value=n.debrisLife*r.particleLifetime,i.uLead.value=n.debrisLead,i.uRadius.value=n.debrisRadius,i.uThrow.value=n.debrisThrow*r.particleSpeed,i.uForward.value=n.debrisForward,i.uSpread.value=n.debrisSpread,i.uCarry.value=n.debrisCarry,i.uDrag.value=n.debrisDrag,i.uGravity.value=n.debrisGravity,i.uSize.value=n.debrisSize*r.particleSize,i.uSizeVariance.value=n.debrisSizeVariance*r.randomness,i.uLong.value=n.debrisLong,i.uSpin.value=n.debrisSpin*r.animationSpeed,i.uGrowIn.value=n.debrisGrowIn,i.uShrinkOut.value=n.debrisShrinkOut,i.uHot.value=n.debrisHot,i.uHotGlow.value=n.debrisHotGlow*.58,i.uHotPulse.value=n.debrisHotPulse*r.noiseSpeed,i.uFlash.value=n.debrisFlash,i.uFlashLife.value=n.debrisFlashLife,i.uIntensity.value=n.debrisIntensity,i.uRolloff.value=n.debrisRolloff,i.uOpacity.value=1,i.uSoftFade.value=n.debrisSoftFade,i.uColorGlow.value.copy(j(n.colorDebrisGlow)),i.uColorFlash.value.copy(j(n.colorDebrisFlash)),en(i)},t}var fn=`
  #define TAU 6.283185307179586
  #define PI  3.141592653589793

  attribute float aStrand;

  uniform float uTime;
  uniform float uStrands;
  uniform float uSpan;         // metres of path the ribbons reach back over
  uniform float uLead;         // where they start, metres ahead of the front (negative: inside the lance)
  uniform float uRadius;       // how far off the axis a ribbon bows at the tail, metres
  uniform float uHeadRadius;   // ... x that, at the head - the wake opens
  uniform float uFlatten;      // vertical component of the bow, x the lateral
  uniform float uCoil;         // turns one ribbon makes over the span
  uniform float uSpin;         // turns/second the weave rolls
  uniform float uBow;          // how sharply the ribbons converge at the ends
  uniform float uWander;
  uniform float uWanderScale;
  uniform float uWanderSpeed;
  uniform float uWidth;        // half-width at its broadest, metres
  uniform float uWidthBow;
  uniform float uTwist;
  uniform float uTwistTurns;
  uniform float uTwistSpeed;
  uniform float uTwistFace;
  uniform float uFade;

  varying float vT;
  varying float vV;
  varying float vStrand;
  varying float vFacing;
  varying float vViewZ;

  ${P}
  ${qt}

  vec3 ribbonAt(float t, float phase, float radius, float coil) {
    float s = max(uFront + uLead - t * uSpan, 0.0);

    vec3 tangent, side, up;
    voidFrame(s, tangent, side, up);
    vec3 axis = voidSpine(s);

    // Pinched at both ends, and opening toward the tail: the wake is narrow
    // where it leaves the lance and wide where it has had time to spread.
    float profile = pow(sin(clamp(t, 0.0, 1.0) * PI), max(uBow, 0.05));
    float open = mix(uHeadRadius, 1.0, t);

    float a = phase + t * coil * TAU - uTime * uSpin * TAU;
    vec3 offset = (side * cos(a) + up * sin(a) * uFlatten) * radius * open * profile;

    float n1 = snoise(vec3(t * uWanderScale, uTime * uWanderSpeed, phase * 3.1));
    float n2 = snoise(vec3(t * uWanderScale + 19.3, uTime * uWanderSpeed, phase * 3.1 + 7.7));
    offset += (side * n1 + up * n2) * uWander * profile;

    return axis + offset;
  }

  void main() {
    float strand = aStrand;
    float roll = hash11(strand * 4.11 + uSeed);
    float roll2 = hash11(strand * 8.37 + uSeed + 13.1);

    float phase = (strand / max(uStrands, 1.0)) * TAU + roll * 1.1 + uSeed;
    float handed = mod(strand, 2.0) < 1.0 ? 1.0 : -1.0;
    float radius = uRadius * (0.7 + roll * 0.7);
    float coil = uCoil * (0.6 + roll2 * 1.0) * handed;

    float t = clamp(position.x, 0.0, 1.0);
    const float H = 0.01;
    vec3 p0 = ribbonAt(t, phase, radius, coil);
    vec3 p1 = ribbonAt(min(t + H, 1.0), phase, radius, coil);
    vec3 tangent = normalize(p1 - p0 + 1e-6);

    /* --- the strip's own frame, twisting about that tangent --- */
    vec3 toEye = normalize(cameraPosition - p0);
    vec3 broad = cross(tangent, toEye);
    if (dot(broad, broad) < 1e-8) broad = vec3(0.0, 1.0, 0.0);
    broad = normalize(broad);
    vec3 edge = normalize(cross(tangent, broad));

    float tw = t * uTwistTurns * TAU + roll2 * 20.0 + uTime * uTwistSpeed * TAU;
    float c = cos(tw) * uTwist + (1.0 - uTwist);
    vec3 strip = broad * c + edge * (sin(tw) * uTwist);
    strip = mix(strip, broad, uTwistFace);

    float taper = pow(sin(clamp(t, 0.0, 1.0) * PI), max(uWidthBow, 0.05));
    float halfWidth = uWidth * taper * uFade * (0.7 + roll * 0.6);

    vec3 world = p0 + strip * (position.y * halfWidth);

    vT = t;
    vV = position.y;
    vStrand = strand;
    vFacing = clamp(abs(dot(strip, broad)), 0.0, 1.0);

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,pn=`
  #define PI 3.141592653589793

  uniform float uTime;
  uniform float uSoft;         // falloff across the strip
  uniform float uFiber;        // how hard the body breaks into fibres
  uniform float uFiberScale;
  uniform float uFiberSpeed;
  uniform float uHem;          // width of the lit line inside each border
  uniform float uHemGlow;
  uniform float uHeadGlow;
  uniform float uPulse;
  uniform float uPulseFreq;
  uniform float uPulseSpeed;
  uniform float uInner;        // how much of the body colour shows through the shadow
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorShadow;  // the dark of the silk
  uniform vec3  uColorBody;    // ... and its violet
  uniform vec3  uColorHem;     // the light along its edge

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying float vT;
  varying float vV;
  varying float vStrand;
  varying float vFacing;
  varying float vViewZ;

  ${P}
  ${F}

  void main() {
    float across = clamp(1.0 - abs(vV), 0.0, 1.0);
    float body = pow(across, max(uSoft, 0.05));

    /* fibres travelling back down the silk */
    float fiber = snoise01(vec3(vT * uFiberScale, vV * 2.3, uTime * uFiberSpeed + vStrand * 7.0));
    float density = body * mix(1.0, fiber * 1.4, uFiber);
    // Edge-on the same silk is thicker.
    density *= mix(1.25, 1.0, vFacing);

    /* the lit hem: a thin line just inside each border */
    float hemW = max(uHem, 0.01);
    float av = abs(vV);
    float hem = smoothstep(1.0 - hemW, 1.0 - hemW * 0.35, av) * (1.0 - smoothstep(1.0 - hemW * 0.35, 1.0, av));
    hem *= sin(clamp(vT, 0.0, 1.0) * PI);

    /* charge running up it to the head */
    float phase = fract(vT * uPulseFreq + uTime * uPulseSpeed + vStrand * 0.37);
    float pulse = pow(1.0 - abs(phase * 2.0 - 1.0), 4.0) * uPulse;
    float head = pow(1.0 - vT, 4.0) * uHeadGlow;

    float cover = clamp(density, 0.0, 1.0);
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    float depthFade = softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    float alpha = cover * uOpacity * uFade * depthFade;

    // The shadow: covers what is behind it, premultiplied.
    vec3 col = mix(uColorShadow, uColorBody, clamp(fiber * uInner + pulse, 0.0, 1.0)) * alpha;
    // The light: hem, head and pulses, added with no coverage of their own.
    vec3 glow = uColorHem * (hem * uHemGlow * (0.5 + 0.5 * fiber) + head * cover + pulse * cover * 0.5);
    glow *= uShaderIntensity * uFade * depthFade;

    if (alpha < 0.003 && max(glow.r, max(glow.g, glow.b)) < 0.003) discard;

    gl_FragColor = vec4((col + glow) * uGlobalGlow, alpha);
  }
`;function mn(e){let t=new h({name:`VoidRibbon`,transparent:!0,depthWrite:!1,depthTest:!0,...tn,side:2,toneMapped:!1,uniforms:L({...e,uStrands:{value:4},uSpan:{value:14},uLead:{value:-1.5},uRadius:{value:1.1},uHeadRadius:{value:.25},uFlatten:{value:.8},uCoil:{value:1.3},uSpin:{value:.2},uBow:{value:.45},uWander:{value:.25},uWanderScale:{value:1.8},uWanderSpeed:{value:.6},uWidth:{value:.5},uWidthBow:{value:.5},uTwist:{value:.85},uTwistTurns:{value:1.2},uTwistSpeed:{value:.2},uTwistFace:{value:.15},uFade:{value:1},uSoft:{value:1.2},uFiber:{value:.7},uFiberScale:{value:4},uFiberSpeed:{value:1.2},uHem:{value:.12},uHemGlow:{value:1.6},uHeadGlow:{value:.8},uPulse:{value:.5},uPulseFreq:{value:1.4},uPulseSpeed:{value:1.2},uInner:{value:.8},uOpacity:{value:.75},uSoftFade:{value:.4},uColorShadow:{value:new _(.07,.03,.12)},uColorBody:{value:new _(.23,.1,.48)},uColorHem:{value:new _(.65,.43,1)}}),vertexShader:fn,fragmentShader:pn});return t.userData.sync=e=>{let n=T.voidslash,r=T.global,i=t.uniforms;i.uStrands.value=e.strands,i.uSpan.value=e.span,i.uFade.value=e.fade,i.uLead.value=n.ribbonLead,i.uRadius.value=n.ribbonRadius,i.uHeadRadius.value=n.ribbonHeadRadius,i.uFlatten.value=n.ribbonFlatten,i.uCoil.value=n.ribbonCoil,i.uSpin.value=n.ribbonSpin*r.animationSpeed,i.uBow.value=n.ribbonBow,i.uWander.value=n.ribbonWander*r.noiseStrength,i.uWanderScale.value=n.ribbonWanderScale*r.noiseFrequency,i.uWanderSpeed.value=n.ribbonWanderSpeed*r.noiseSpeed,i.uWidth.value=n.ribbonWidth,i.uWidthBow.value=n.ribbonWidthBow,i.uTwist.value=n.ribbonTwist,i.uTwistTurns.value=n.ribbonTwistTurns,i.uTwistSpeed.value=n.ribbonTwistSpeed*r.animationSpeed,i.uTwistFace.value=n.ribbonTwistFace,i.uSoft.value=n.ribbonSoft,i.uFiber.value=n.ribbonFiber*r.randomness,i.uFiberScale.value=n.ribbonFiberScale*r.noiseFrequency,i.uFiberSpeed.value=n.ribbonFiberSpeed*r.noiseSpeed,i.uHem.value=n.ribbonHem,i.uHemGlow.value=n.ribbonHemGlow,i.uHeadGlow.value=n.ribbonHeadGlow*.75,i.uPulse.value=n.ribbonPulse,i.uPulseFreq.value=n.ribbonPulseFreq,i.uPulseSpeed.value=n.ribbonPulseSpeed*r.noiseSpeed,i.uInner.value=n.ribbonInner,i.uOpacity.value=n.ribbonOpacity*r.opacity,i.uSoftFade.value=n.ribbonSoftFade,i.uColorShadow.value.copy(j(n.colorRibbonShadow)),i.uColorBody.value.copy(j(n.colorRibbon)),i.uColorHem.value.copy(j(n.colorRibbonHem))},t}var hn=`
  #define TAU 6.283185307179586

  attribute float aSprite;

  uniform float uTime;
  uniform float uTrail;        // how many slots are the trail; the rest are the burst
  uniform float uLife;
  uniform float uHeadSpeed;
  uniform float uLead;
  uniform float uRadius;
  uniform float uThrow;
  uniform float uCarry;
  uniform float uDrag;
  uniform float uGravity;
  uniform float uSize;         // half-size of a spark's quad, metres
  uniform float uSizeVariance;
  uniform float uRayLength;    // reach of the rays, x the quad
  uniform float uLongRays;     // fraction of sparks with rays three times as long
  uniform float uGlareSize;    // the point of light at the tip
  uniform float uGlareRays;
  uniform float uFlare;        // the strike, on the glare
  uniform float uBurstLife;
  uniform float uBurstThrow;
  uniform float uBurstDrag;
  uniform float uBurstSize;
  uniform vec3  uImpact;
  uniform float uStopped;
  uniform float uFade;

  varying vec2  vUv;
  varying float vSeed;
  varying float vLife;
  varying float vKind;         // 0 the glare, 1 the trail, 2 the burst
  varying float vRays;         // reach of the rays in quad units, <= 1
  varying float vScale;        // how far the quad was grown to hold them
  varying float vViewZ;

  ${P}
  ${qt}

  void main() {
    vec3 center = vec3(0.0);
    float size = 0.0;
    float life = 0.0;
    float kind = 0.0;
    float rays = 1.0;
    float seed = 0.0;
    float spin = 0.0;

    if (aSprite < 0.5) {
      /* ---- the point of light at the tip ---- */
      center = voidSpine(uFront + uLead);
      // Keep the cross visible inside the debris fan at peak impact.
      size = uGlareSize * (1.0 + 0.4 * uFlare) * uFade;
      kind = 0.0;
      rays = uGlareRays;
      seed = uSeed;
      spin = uTime * 0.15 * TAU;
    } else if (aSprite < uTrail + 0.5) {
      /* ---- the trail, shed off the lance ---- */
      float period = max(uLife, 0.05);
      float phase = hash11(aSprite * 1.37 + uSeed * 0.31);
      float loop = uTime / period + phase;
      float generation = floor(loop);
      life = fract(loop);
      float age = life * period;

      float base = aSprite * 3.71 + generation * 17.13 + uSeed;
      float r1 = hash11(base + 1.7);
      float r2 = hash11(base + 5.3);
      float r3 = hash11(base + 9.1);
      float r4 = hash11(base + 13.9);
      vec3  r5 = hash31(base + 21.7);

      float flightAge = max(age - uStopped, 0.0);
      float sBirth = uFront + uLead - flightAge * uHeadSpeed;
      float born = step(0.0, sBirth) * step(uStopped, age);
      float slip = (1.0 - uCarry) * uHeadSpeed * flightAge;
      float sNow = uFront + uLead - slip;

      vec3 tangent, side, up;
      voidFrame(sNow, tangent, side, up);
      vec3 root = voidSpine(sNow);

      float a = r1 * TAU;
      vec3 radial = side * cos(a) + up * sin(a);
      vec3 launch = normalize(radial + tangent * (r4 - 0.5) * 0.6);
      float speed = uThrow * (0.3 + r2 * 1.4);
      float drag = max(uDrag, 0.001);
      float travel = speed * (1.0 - exp(-drag * age)) / drag;

      center = root + radial * uRadius * (0.1 + r3) + launch * travel
             - vec3(0.0, 0.5 * uGravity * age * age, 0.0);

      float grow = smoothstep(0.0, 0.08, life);
      float die = 1.0 - smoothstep(0.5, 1.0, life);
      size = uSize * mix(1.0 - uSizeVariance, 1.0 + uSizeVariance, r4 * r4) * grow * die * born * uFade;
      kind = 1.0;
      rays = uRayLength * (0.6 + r5.y * 0.6 + step(r5.x, uLongRays) * 2.2);
      seed = base;
      spin = r5.z * TAU + age * (r2 - 0.5) * 2.0;
    } else {
      /* ---- the shell thrown on the strike ---- */
      float i = aSprite - uTrail - 1.0;
      float base = i * 5.13 + uSeed + 77.0;
      float r1 = hash11(base + 1.7);
      float r2 = hash11(base + 5.3);
      float r3 = hash11(base + 9.1);
      float r4 = hash11(base + 13.9);
      vec3  r5 = hash31(base + 21.7);

      // Staggered a little, so the shell is not one perfect sphere.
      float age = max(uStopped - r1 * 0.06, 0.0);
      float period = max(uBurstLife, 0.05);
      life = age / period;
      float born = step(0.0001, uStopped) * step(life, 1.0);

      vec3 dir = normalize(r5 * 2.0 - 1.0 + uDir * 0.35 + vec3(1e-4));
      float speed = uBurstThrow * (0.3 + r2 * 1.2);
      float drag = max(uBurstDrag, 0.001);
      float travel = speed * (1.0 - exp(-drag * age)) / drag;

      center = uImpact + dir * travel - vec3(0.0, 0.5 * uGravity * age * age, 0.0);

      float env = smoothstep(0.0, 0.05, life) * (1.0 - smoothstep(0.45, 1.0, life));
      size = uBurstSize * mix(1.0 - uSizeVariance, 1.0 + uSizeVariance, r4 * r4) * env * born * uFade;
      kind = 2.0;
      rays = uRayLength * (0.8 + r3 * 1.4);
      seed = base;
      spin = r4 * TAU;
    }

    // Rays longer than the quad grow the quad; the fragment stage scales the
    // core and the ray thickness back down so only the reach changes.
    float grown = max(rays, 1.0);
    size *= grown;

    float cs = cos(spin);
    float sn = sin(spin);
    vec2 q = vec2(position.x * cs - position.y * sn, position.x * sn + position.y * cs);

    vec4 mv = viewMatrix * vec4(center, 1.0);
    mv.xy += q * size;

    vUv = position.xy;
    vSeed = seed;
    vLife = life;
    vKind = kind;
    vRays = rays / grown;
    vScale = grown;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,gn=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uCoreTight;    // how tight the hot centre is
  uniform float uRays;         // brightness of the four rays
  uniform float uRaySharp;     // how thin they are
  uniform float uTwinkle;
  uniform float uTwinkleSpeed;
  uniform float uGlareIntensity;
  uniform float uFlare;
  uniform float uIntensity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorBody;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vSeed;
  varying float vLife;
  varying float vKind;
  varying float vRays;
  varying float vScale;
  varying float vViewZ;

  ${F}

  void main() {
    vec2 p = vUv;
    // Back in the spark's own units, whatever the quad was grown to.
    vec2 ps = p * vScale;
    float d = length(ps);

    float core = exp(-d * d * uCoreTight);

    float reach = clamp(vRays, 0.05, 1.0);
    float rx = pow(max(1.0 - abs(p.x) / reach, 0.0), 2.0) * exp(-abs(ps.y) * uRaySharp);
    float ry = pow(max(1.0 - abs(p.y) / reach, 0.0), 2.0) * exp(-abs(ps.x) * uRaySharp);
    float rays = (rx + ry) * uRays;

    float tw = 0.5 + 0.5 * sin(uTime * uTwinkleSpeed * TAU + vSeed * TAU);
    float twinkle = mix(1.0, tw, uTwinkle * (vKind < 0.5 ? 0.35 : 1.0));

    float energy = (core + rays) * twinkle;
    if (vKind < 0.5) energy *= uGlareIntensity * (1.0 + 0.32 * uFlare);
    if (energy < 0.003) discard;

    vec3 color = mix(uColorBody, uColorCore, clamp(core * 1.5, 0.0, 1.0));
    color *= energy * uIntensity * uShaderIntensity;

    float alpha = clamp(energy, 0.0, 1.0) * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    color /= 1.0 + color * 0.15;
    gl_FragColor = vec4(color, alpha);
  }
`;function _n(e){let t=new h({name:`VoidSpark`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({...e,uTrail:{value:90},uLife:{value:.7},uHeadSpeed:{value:30},uLead:{value:-.6},uRadius:{value:.5},uThrow:{value:2.8},uCarry:{value:.8},uDrag:{value:1.5},uGravity:{value:.6},uSize:{value:.09},uSizeVariance:{value:.6},uRayLength:{value:.7},uLongRays:{value:.25},uGlareSize:{value:.9},uGlareRays:{value:1.4},uFlare:{value:0},uBurstLife:{value:.8},uBurstThrow:{value:12},uBurstDrag:{value:2.5},uBurstSize:{value:.12},uImpact:{value:new v},uStopped:{value:0},uFade:{value:1},uCoreTight:{value:9},uRays:{value:.9},uRaySharp:{value:14},uTwinkle:{value:.7},uTwinkleSpeed:{value:6},uGlareIntensity:{value:2.6},uIntensity:{value:2.2},uSoftFade:{value:.15},uColorCore:{value:new _(1,1,1)},uColorBody:{value:new _(.79,.65,1)}}),vertexShader:hn,fragmentShader:gn});return t.userData.sync=e=>{let n=T.voidslash,r=T.global,i=t.uniforms;i.uTrail.value=e.trail,i.uHeadSpeed.value=e.headSpeed,i.uStopped.value=e.stopped,i.uFlare.value=e.flare,i.uImpact.value.copy(e.impact),i.uFade.value=e.fade,i.uLife.value=n.sparkLife*r.particleLifetime,i.uLead.value=n.sparkLead,i.uRadius.value=n.sparkRadius,i.uThrow.value=n.sparkThrow*r.particleSpeed,i.uCarry.value=n.sparkCarry,i.uDrag.value=n.sparkDrag,i.uGravity.value=n.sparkGravity,i.uSize.value=n.sparkSize*r.particleSize,i.uSizeVariance.value=n.sparkSizeVariance*r.randomness,i.uRayLength.value=n.sparkRayLength,i.uLongRays.value=n.sparkLongRays,i.uGlareSize.value=n.glareSize*.63,i.uGlareRays.value=n.glareRays,i.uBurstLife.value=n.sparkBurstLife*r.particleLifetime,i.uBurstThrow.value=n.sparkBurstThrow*r.particleSpeed*r.explosionIntensity,i.uBurstDrag.value=n.sparkBurstDrag,i.uBurstSize.value=n.sparkBurstSize*r.particleSize,i.uCoreTight.value=n.sparkCoreTight,i.uRays.value=n.sparkRays,i.uRaySharp.value=n.sparkRaySharp,i.uTwinkle.value=n.sparkTwinkle*r.randomness,i.uTwinkleSpeed.value=n.sparkTwinkleSpeed*r.noiseSpeed,i.uGlareIntensity.value=n.glareIntensity*.57,i.uIntensity.value=n.sparkIntensity,i.uSoftFade.value=n.sparkSoftFade,i.uColorCore.value.copy(j(n.colorSparkCore)),i.uColorBody.value.copy(j(n.colorSpark))},t}var vn=`
  #define TAU 6.283185307179586

  attribute float aSprite;

  uniform float uTime;
  uniform float uLife;         // seconds a puff lasts, and its spawn period
  uniform float uHeadSpeed;
  uniform float uLead;         // metres ahead of the front it is laid down (negative: behind the lance)
  uniform float uRadius;       // how far off the axis, metres
  uniform float uCarry;        // fraction of the head's speed it keeps - nearly none, it lingers
  uniform float uRise;         // metres/second it climbs
  uniform float uSpread;       // metres/second it spreads outward, dragged to a stop
  uniform float uDrag;
  uniform float uSize;         // half-size of a puff at birth, metres
  uniform float uGrow;         // ... and how much it swells over its life, x
  uniform float uSizeVariance;
  uniform float uSpin;         // turns/second a puff turns
  uniform float uBright;       // fraction that are bright motes instead of puffs
  uniform float uBrightSize;
  uniform float uStopped;
  uniform float uFade;

  varying vec2  vUv;
  varying float vSeed;
  varying float vLife;
  varying float vBright;
  varying float vViewZ;

  ${P}
  ${qt}

  void main() {
    float period = max(uLife, 0.05);
    float phase = hash11(aSprite * 1.37 + uSeed * 0.31);
    float loop = uTime / period + phase;
    float generation = floor(loop);
    float life = fract(loop);
    float age = life * period;

    float base = aSprite * 3.71 + generation * 17.13 + uSeed;
    float r1 = hash11(base + 1.7);
    float r2 = hash11(base + 5.3);
    float r3 = hash11(base + 9.1);
    float r4 = hash11(base + 13.9);
    vec3  r5 = hash31(base + 21.7);
    float r6 = hash11(base + 29.3);

    float flightAge = max(age - uStopped, 0.0);
    float sBirth = uFront + uLead - flightAge * uHeadSpeed;
    float born = step(0.0, sBirth) * step(uStopped, age);
    float slip = (1.0 - uCarry) * uHeadSpeed * flightAge;
    float sNow = uFront + uLead - slip;

    vec3 tangent, side, up;
    voidFrame(sNow, tangent, side, up);
    vec3 root = voidSpine(sNow);

    float bright = step(r6, uBright);

    float a = r1 * TAU;
    vec3 radial = side * cos(a) + up * sin(a);
    float drag = max(uDrag, 0.001);
    float travel = uSpread * (0.3 + r2) * (1.0 - exp(-drag * age)) / drag;

    vec3 center = root
                + radial * (uRadius * (0.2 + r3 * 0.8) * mix(1.0, 1.3, bright) + travel)
                + vec3(0.0, uRise * age * mix(1.0, 1.6, bright), 0.0);

    float roll = mix(1.0 - uSizeVariance, 1.0 + uSizeVariance, r4);
    float puff = uSize * roll * (1.0 + uGrow * smoothstep(0.0, 1.0, life));
    float size = mix(puff, uBrightSize * roll, bright) * born;

    // A puff turns slowly; a mote does not.
    float spin = r5.x * TAU + age * uSpin * TAU * (r5.y - 0.5) * 2.0 * (1.0 - bright);
    float cs = cos(spin);
    float sn = sin(spin);
    vec2 q = vec2(position.x * cs - position.y * sn, position.x * sn + position.y * cs);

    vec4 mv = viewMatrix * vec4(center, 1.0);
    mv.xy += q * size;

    vUv = position.xy;
    vSeed = r5.z * 10.0 + r1;
    vLife = life;
    vBright = bright;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,yn=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uErode;        // how much of a puff the noise eats
  uniform float uNoiseScale;
  uniform float uNoiseSpeed;
  uniform float uInnerGlow;    // lit from inside while young
  uniform float uOpacity;
  uniform float uBrightIntensity;
  uniform float uTwinkleSpeed;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorShadow;
  uniform vec3  uColorBody;
  uniform vec3  uColorGlow;
  uniform vec3  uColorBright;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vSeed;
  varying float vLife;
  varying float vBright;
  varying float vViewZ;

  ${P}
  ${F}

  void main() {
    vec2 p = vUv;
    float d = length(p);
    if (d > 1.0) discard;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    float depthFade = softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);

    if (vBright > 0.5) {
      /* ---- a mote: a point of light, no coverage ---- */
      float g = exp(-d * d * 9.0);
      float tw = 0.55 + 0.45 * sin(uTime * uTwinkleSpeed * TAU + vSeed * TAU);
      float env = smoothstep(0.0, 0.1, vLife) * (1.0 - smoothstep(0.5, 1.0, vLife));
      vec3 color = uColorBright * g * tw * env * uBrightIntensity * uShaderIntensity * uFade * depthFade;
      if (max(color.r, max(color.g, color.b)) < 0.003) discard;
      gl_FragColor = vec4(color * uGlobalGlow, 0.0);
      return;
    }

    /* ---- a puff: smoke, eaten from its edges in as it dies ---- */
    float disc = 1.0 - smoothstep(0.15, 1.0, d);
    vec3 np = vec3(p * uNoiseScale + vSeed * 7.3, uTime * uNoiseSpeed + vSeed);
    float n = snoise01(np) * 0.65 + snoise01(np * 2.3 + 11.0) * 0.35;
    float erode = uErode + vLife * 0.35;
    float density = disc * smoothstep(erode - 0.25, erode + 0.25, n * (0.55 + 0.45 * disc));

    float env = smoothstep(0.0, 0.12, vLife) * (1.0 - smoothstep(0.45, 1.0, vLife));
    float alpha = clamp(density, 0.0, 1.0) * uOpacity * env * uFade * depthFade;
    if (alpha < 0.003) discard;

    vec3 col = mix(uColorShadow, uColorBody, density);
    col += uColorGlow * pow(density, 2.0) * uInnerGlow * (1.0 - vLife) * uShaderIntensity;

    gl_FragColor = vec4(col * alpha * uGlobalGlow, alpha);
  }
`;function bn(e){let t=new h({name:`VoidMote`,transparent:!0,depthWrite:!1,depthTest:!0,...tn,side:2,toneMapped:!1,uniforms:L({...e,uLife:{value:2.6},uHeadSpeed:{value:30},uLead:{value:-4.5},uRadius:{value:1.2},uCarry:{value:.06},uRise:{value:.35},uSpread:{value:.6},uDrag:{value:1.5},uSize:{value:.9},uGrow:{value:1.4},uSizeVariance:{value:.5},uSpin:{value:.08},uBright:{value:.3},uBrightSize:{value:.07},uStopped:{value:0},uFade:{value:1},uErode:{value:.5},uNoiseScale:{value:1.8},uNoiseSpeed:{value:.35},uInnerGlow:{value:.8},uOpacity:{value:.6},uBrightIntensity:{value:2},uTwinkleSpeed:{value:3},uSoftFade:{value:.6},uColorShadow:{value:new _(.05,.02,.09)},uColorBody:{value:new _(.2,.09,.42)},uColorGlow:{value:new _(.49,.27,.9)},uColorBright:{value:new _(.85,.77,1)}}),vertexShader:vn,fragmentShader:yn});return t.userData.sync=e=>{let n=T.voidslash,r=T.global,i=t.uniforms;i.uHeadSpeed.value=e.headSpeed,i.uStopped.value=e.stopped,i.uFade.value=e.fade,i.uLife.value=n.moteLife*r.particleLifetime,i.uLead.value=n.moteLead,i.uRadius.value=n.moteRadius,i.uCarry.value=n.moteCarry,i.uRise.value=n.moteRise*r.particleSpeed,i.uSpread.value=n.moteDrift*r.particleSpeed,i.uDrag.value=n.moteDrag,i.uSize.value=n.moteSize*r.particleSize,i.uGrow.value=n.moteGrow,i.uSizeVariance.value=n.moteSizeVariance*r.randomness,i.uSpin.value=n.moteSpin*r.animationSpeed,i.uBright.value=n.moteBright,i.uBrightSize.value=n.moteBrightSize*r.particleSize,i.uErode.value=n.moteErode,i.uNoiseScale.value=n.moteNoiseScale*r.noiseFrequency,i.uNoiseSpeed.value=n.moteNoiseSpeed*r.noiseSpeed,i.uInnerGlow.value=n.moteInnerGlow,i.uOpacity.value=n.moteOpacity*r.opacity,i.uBrightIntensity.value=n.moteBrightIntensity,i.uTwinkleSpeed.value=n.moteTwinkleSpeed*r.noiseSpeed,i.uSoftFade.value=n.moteSoftFade,i.uColorShadow.value.copy(j(n.colorMoteShadow)),i.uColorBody.value.copy(j(n.colorMote)),i.uColorGlow.value.copy(j(n.colorMoteGlow)),i.uColorBright.value.copy(j(n.colorMoteBright))},t}var xn=24,Sn=12,Cn=xn*Sn,wn=8,Tn=220,En=8,Dn=200,On=200,kn=260,An=96,jn=112,Mn=new v,Nn=new v(0,1,0),Pn=class extends He{constructor(e){super(`voidslash`,e)}createShaders(){this.spine=Jt(),this._path={origin:new v,dir:new v(0,0,1),side:new v(1,0,0),seed:0},this.lanceGeometry=Wt({sides:6,nose:1.3,thick:.14,jitter:.32,seed:5,capacity:Cn,indexOffset:0}),this.lanceMaterial=an(this.spine),this.lanceMesh=this._addMesh(this.lanceGeometry,this.lanceMaterial,8,M.VFX),this.debrisMaterial=dn(this.spine),this.chipGeometry=Wt({sides:6,nose:1.2,thick:.16,jitter:.3,seed:11,capacity:Tn,indexOffset:0}),this.sliverGeometry=Wt({sides:5,nose:1.7,thick:.1,jitter:.45,seed:23,capacity:Tn,indexOffset:Tn}),this.chipMesh=this._addMesh(this.chipGeometry,this.debrisMaterial,9,M.VFX),this.sliverMesh=this._addMesh(this.sliverGeometry,this.debrisMaterial,9,M.VFX),this.moteGeometry=Gt(kn,0),this.moteMaterial=bn(this.spine),this.moteMesh=this._addMesh(this.moteGeometry,this.moteMaterial,11,M.VFX),this.ribbonGeometry=Ye(jn,En),this.ribbonMaterial=mn(this.spine),this.ribbonMesh=this._addMesh(this.ribbonGeometry,this.ribbonMaterial,12,M.VFX),this.beamGeometry=Ye(An,wn),this.beamMaterial=cn(this.spine),this.beamMesh=this._addMesh(this.beamGeometry,this.beamMaterial,14,M.VFX),this.sparkGeometry=Gt(401,0),this.sparkMaterial=_n(this.spine),this.sparkMesh=this._addMesh(this.sparkGeometry,this.sparkMaterial,15,M.VFX),this._seed=0,this._burstTime=-1,this._impact=new v,this._lanceCount=1,this._beamCount=1,this._debrisCount=1,this._ribbonCount=1,this._sparkTrail=1,this._sparkBurst=1,this._moteCount=1,this._wakeLight=null,this._lanceState={burst:0,burstTime:0,fade:1},this._beamState={strands:1,span:1,flare:0,fade:1},this._debrisState={headSpeed:0,stopped:0,fade:1},this._ribbonState={strands:1,span:1,fade:1},this._sparkState={trail:1,headSpeed:0,stopped:0,flare:0,impact:this._impact,fade:1},this._moteState={headSpeed:0,stopped:0,fade:1}}_addMesh(e,t,n,r){let i=new l(e,t);return i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.layers.set(r),i.renderOrder=n,this.group.add(i),i}get instanceCount(){return this._lanceCount+this._beamCount+this._debrisCount*2+this._ribbonCount+1+this._sparkTrail+this._sparkBurst+this._moteCount}get impactDuration(){return Math.max(.05,T.voidslash.burstTime*T.global.lifetime)}get fadeDuration(){return Math.max(.05,T.voidslash.fadeTime*T.global.lifetime)}lightShimmer(){let e=T.voidslash,t=this.age*e.lightFlickerSpeed;return 1-e.lightFlicker*.5*(1-Math.sin(t*1.7)*Math.sin(t*3.1+1.3))}get travelSpeed(){return T.voidslash.speed*T.global.speed}_headPoint(e){return Xt(this._path,this.front+T.voidslash.lanceLead,e)}_wakePoint(e){let t=Math.max(0,this.front-T.voidslash.wakeLightBack);return Xt(this._path,t,e)}onSpawn(){this._seed=Math.random()*100,this._burstTime=-1,this._path.origin.copy(this.origin),this._path.dir.copy(this.direction),this._path.side.crossVectors(Nn,this.direction).normalize(),this._path.seed=this._seed,this._wakeLight=this.ctx.lights.acquire(),this._syncUniforms(0,1),this.lightBoost=T.voidslash.lightIntensity*.5*T.global.explosionIntensity}_syncUniforms(e,t){let n=T.voidslash,r=T.global;Yt(this.spine,this._path,this.front);let i=Math.max(0,this._burstTime),a=1-A.outQuad(E(e*1.3)),o=Math.max(1,Math.min(xn,Math.round(n.lanceRows))),s=Math.max(1,Math.min(Sn,Math.round(n.lanceAround)));this._lanceCount=o*s,this.lanceGeometry.instanceCount=this._lanceCount;let c=this._lanceState;c.burst=e,c.burstTime=i,c.fade=t,this.lanceMaterial.userData.sync(c),this._beamCount=Math.max(1,Math.min(wn,Math.round(n.beamStrands))),this.beamGeometry.instanceCount=this._beamCount;let l=this._beamState;l.strands=this._beamCount,l.span=Math.max(.5,Math.min(n.beamSpan,this.front+n.beamLead+.5)),l.flare=e>0?n.beamFlare*r.explosionIntensity*Math.max(0,1-e*2.5):0,l.fade=t*a,this.beamMaterial.userData.sync(l),this._debrisCount=Math.max(1,Math.min(Tn,Math.round(n.debrisCount*r.particleCount))),this.chipGeometry.instanceCount=this._debrisCount,this.sliverGeometry.instanceCount=Math.max(1,Math.round(this._debrisCount*n.debrisSlivers));let u=this._debrisState;u.headSpeed=this.travelSpeed,u.stopped=i,u.fade=t,this.debrisMaterial.userData.sync(u),this._ribbonCount=Math.max(1,Math.min(En,Math.round(n.ribbons))),this.ribbonGeometry.instanceCount=this._ribbonCount;let d=this._ribbonState;d.strands=this._ribbonCount,d.span=Math.max(.5,Math.min(n.ribbonSpan,this.front+n.ribbonLead+.5)),d.fade=t*a,this.ribbonMaterial.userData.sync(d),this._sparkTrail=Math.max(1,Math.min(Dn,Math.round(n.sparkCount*r.particleCount))),this._sparkBurst=Math.max(1,Math.min(On,Math.round(n.sparkBurst*r.particleCount))),this.sparkGeometry.instanceCount=1+this._sparkTrail+this._sparkBurst;let f=this._sparkState;f.trail=this._sparkTrail,f.headSpeed=this.travelSpeed,f.stopped=i,f.flare=e>0?n.glareFlare*r.explosionIntensity*Math.max(0,1-e*2):0,f.fade=t,this.sparkMaterial.userData.sync(f),this._moteCount=Math.max(1,Math.min(kn,Math.round(n.moteCount*r.particleCount))),this.moteGeometry.instanceCount=this._moteCount;let p=this._moteState;p.headSpeed=this.travelSpeed,p.stopped=i,p.fade=t,this.moteMaterial.userData.sync(p)}_updateWakeLight(e,t){if(!this._wakeLight)return;let n=T.voidslash,r=this.age*n.wakeBreathSpeed,i=1-n.wakeBreath*.5*(1-Math.sin(r*1.3)*Math.sin(r*.7+1.9));this._wakePoint(Mn),this.ctx.lights.set(this._wakeLight,Mn,j(n.wakeLightColor),n.wakeLightIntensity*t*i,n.wakeLightRadius,e)}onTravel(e){let t=T.voidslash,n=T.global;this._syncUniforms(0,1),this._headPoint(this.position),this._updateWakeLight(e,1),this.ctx.shake.rumble(t.rumble*n.cameraShake,e)}onImpact(){let e=T.voidslash,t=T.global;this._burstTime=0,this._headPoint(this._impact),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),24),this.lightBoost=e.lightIntensity*1.3*t.explosionIntensity}onFade(e,t){let n=T.voidslash;this._burstTime>=0&&(this._burstTime+=e);let r=E(t),i=t>1?1-A.inQuad(E(t-1)):1;this._syncUniforms(r,i),this._headPoint(this.position),this._updateWakeLight(e,Math.max(0,1-r*1.2)*i),t<=1&&this.ctx.shake.rumble(n.burnShake*T.global.cameraShake,e)}onDestroy(){this._burstTime=-1,this._lanceCount=1,this._beamCount=1,this._debrisCount=1,this._ribbonCount=1,this._sparkTrail=1,this._sparkBurst=1,this._moteCount=1,this.lanceGeometry.instanceCount=1,this.beamGeometry.instanceCount=1,this.chipGeometry.instanceCount=1,this.sliverGeometry.instanceCount=1,this.ribbonGeometry.instanceCount=1,this.sparkGeometry.instanceCount=1,this.moteGeometry.instanceCount=1,this.lanceMaterial.uniforms.uFade.value=0,this.lanceMaterial.uniforms.uBurst.value=0,this.lanceMaterial.uniforms.uBurstTime.value=0,this.beamMaterial.uniforms.uFade.value=0,this.beamMaterial.uniforms.uFlare.value=0,this.debrisMaterial.uniforms.uFade.value=0,this.debrisMaterial.uniforms.uStopped.value=0,this.ribbonMaterial.uniforms.uFade.value=0,this.sparkMaterial.uniforms.uFade.value=0,this.sparkMaterial.uniforms.uStopped.value=0,this.sparkMaterial.uniforms.uFlare.value=0,this.moteMaterial.uniforms.uFade.value=0,this.moteMaterial.uniforms.uStopped.value=0,this.ctx.lights.release(this._wakeLight),this._wakeLight=null}dispose(){this.lanceGeometry.dispose(),this.lanceMaterial.dispose(),this.beamGeometry.dispose(),this.beamMaterial.dispose(),this.chipGeometry.dispose(),this.sliverGeometry.dispose(),this.debrisMaterial.dispose(),this.ribbonGeometry.dispose(),this.ribbonMaterial.dispose(),this.sparkGeometry.dispose(),this.sparkMaterial.dispose(),this.moteGeometry.dispose(),this.moteMaterial.dispose(),super.dispose()}},Fn=new f(new v,1e4),In=new v,Ln=new v,Rn=new v,zn=new v,Bn=new v,Vn=[[1,0,0],[0,1,0],[0,0,1]],Hn=[[.1,.2],[.27,.62],[.45,1],[.65,.86],[.83,.52]];function Un({sides:e=7,jitter:t=.3,satellites:n=3,seed:r=3}={}){let i=Math.max(4,Math.round(e)),a=[],o=Hn.map(([e,n],a)=>{let o=[],s=a%2*.5;for(let c=0;c<i;c++){let l=(c+s)/i*Math.PI*2+(k(r*3.1+a*7.7+c*2.3)-.5)*(Math.PI/i)*t,u=n*(1+(k(r*13.7+a*5.1+c*2.9)-.5)*2*t*.45),d=e+(k(r*7.9+a*3.3+c*4.1)-.5)*.06*t;o.push(new v(d,Math.cos(l)*u,Math.sin(l)*u))}return o}),s=new v(0,0,0),c=new v(1,(k(r*17.3)-.5)*.3*t,(k(r*19.7)-.5)*.3*t),l=new v(.5,0,0),u=(e,t,n)=>{for(let r=0;r<t.length;r++)a.push([t[r],t[(r+1)%t.length],e,n])},d=(e,t,n)=>{for(let r=0;r<e.length;r++){let i=(r+1)%e.length;a.push([e[r],e[i],t[r],n]),a.push([e[i],t[i],t[r],n])}};u(s,o[0],l);for(let e=0;e<o.length-1;e++)d(o[e],o[e+1],l);u(c,o[o.length-1],l);let f=Math.max(0,Math.min(4,Math.round(n)));for(let e=0;e<f;e++){let n=r*23.1+e*11.7,i=.5+k(n+1.3)*.25,a=e/Math.max(f,1)*Math.PI*2+k(n+2.1)*1.2,o=.75-(i-.5)*1.2,s=new v(i,Math.cos(a)*o*.85,Math.sin(a)*o*.85),c=new v(0,Math.cos(a),Math.sin(a)),l=new v(.55+k(n+3.7)*.35,0,0).addScaledVector(c,.75).normalize(),d=new v().crossVectors(l,new v(0,1,0));d.lengthSq()<1e-4&&d.set(0,0,1),d.normalize();let p=new v().crossVectors(l,d).normalize(),m=.38+k(n+4.9)*.22,h=.16+k(n+5.3)*.1,g=[],_=m*.42;for(let e=0;e<5;e++){let r=e/5*Math.PI*2+(k(n+e*3.1)-.5)*.5*t,i=h*(1+(k(n+e*5.7)-.5)*2*t*.5);g.push(new v().copy(s).addScaledVector(l,_).addScaledVector(d,Math.cos(r)*i).addScaledVector(p,Math.sin(r)*i))}let y=new v().copy(s).addScaledVector(l,m),b=new v().copy(s).addScaledVector(l,-m*.25),x=new v().copy(s).addScaledVector(l,_);u(y,g,x),u(b,g,x)}let p=a.length,m=new Float32Array(p*9),h=new Float32Array(p*9),g=new Float32Array(p*9),_=new Float32Array(p*3),y=new Float32Array(p*3),b=new Float32Array(p*9),x=0,S=0;for(let e=0;e<p;e++){let[t,n,r]=a[e],i=a[e][3];if(In.subVectors(n,t),Ln.subVectors(r,t),Rn.crossVectors(In,Ln).normalize(),zn.copy(t).add(n).add(r).multiplyScalar(1/3),Bn.subVectors(zn,i),Rn.dot(Bn)<0){let e=n;n=r,r=e,Rn.negate()}let o=[t,n,r];for(let t=0;t<3;t++)m[x+0]=o[t].x,m[x+1]=o[t].y,m[x+2]=o[t].z,h[x+0]=Rn.x,h[x+1]=Rn.y,h[x+2]=Rn.z,g[x+0]=Vn[t][0],g[x+1]=Vn[t][1],g[x+2]=Vn[t][2],b[x+0]=zn.x,b[x+1]=zn.y,b[x+2]=zn.z,x+=3,_[S]=Math.max(0,Math.min(1,o[t].x)),y[S]=e,S+=1}let ee=new he;return ee.setAttribute(`position`,new C(m,3)),ee.setAttribute(`normal`,new C(h,3)),ee.setAttribute(`aBary`,new C(g,3)),ee.setAttribute(`aAxis`,new C(_,1)),ee.setAttribute(`aFace`,new C(y,1)),ee.setAttribute(`aPivot`,new C(b,3)),ee.boundingSphere=Fn,ee}function Wn(e=256,t=0){let n=Math.max(1,Math.round(e)),r=new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),i=new Uint16Array([0,1,2,0,2,3]),a=new Float32Array(n);for(let e=0;e<n;e++)a[e]=e+t;let o=new ge;return o.setAttribute(`position`,new C(r,3)),o.setAttribute(`aSprite`,new se(a,1)),o.setIndex(new C(i,1)),o.instanceCount=n,o.boundingSphere=Fn,o}var Gn=new f(new v,1e4),Kn=new v,qn=new v,Jn=new v,Yn=[[1,0,0],[0,1,0],[0,0,1]];function Xn({sides:e=6,top:t=1,bottom:n=.66,jitter:r=.3,seed:i=3,capacity:a=256,indexOffset:o=0}={}){let s=Math.max(3,Math.round(e)),c=Math.max(1,Math.round(a)),l=[];for(let e=0;e<s;e++){let t=e/s*Math.PI*2,n=1+(k(i*13.7+e*2.3)-.5)*2*r,a=(k(i*7.1+e*5.9)-.5)*2*r*.45;l.push(new v(Math.cos(t)*n,a,Math.sin(t)*n))}let u=new v(0,t,0),d=new v(0,-n,0),f=s*2,p=new Float32Array(f*3*3),m=new Float32Array(f*3*3),h=new Float32Array(f*3*3),g=new Float32Array(f*3),_=0,y=0,b=(e,t,n,r)=>{Kn.subVectors(t,e),qn.subVectors(n,e),Jn.crossVectors(Kn,qn).normalize();let i=[e,t,n];for(let e=0;e<3;e++)p[_+0]=i[e].x,p[_+1]=i[e].y,p[_+2]=i[e].z,m[_+0]=Jn.x,m[_+1]=Jn.y,m[_+2]=Jn.z,h[_+0]=Yn[e][0],h[_+1]=Yn[e][1],h[_+2]=Yn[e][2],_+=3,g[y++]=r};for(let e=0;e<s;e++){let t=l[e],n=l[(e+1)%s];b(t,u,n,1),b(n,d,t,0)}let x=new Float32Array(c);for(let e=0;e<c;e++)x[e]=e+o;let S=new ge;return S.setAttribute(`position`,new C(p,3)),S.setAttribute(`normal`,new C(m,3)),S.setAttribute(`aBary`,new C(h,3)),S.setAttribute(`aFacing`,new C(g,1)),S.setAttribute(`aShard`,new se(x,1)),S.instanceCount=c,S.boundingSphere=Gn,S}var Zn=.05,Qn=`
#ifndef GLACIAL_SPINE_INCLUDED
#define GLACIAL_SPINE_INCLUDED

uniform vec3  uOrigin;        // the caster's feet
uniform vec3  uDir;           // unit heading, flat
uniform vec3  uSide;          // up x dir - the lateral the drift swings along
uniform float uFront;         // metres the head has travelled
uniform float uSeed;
uniform float uDrift;         // amplitude of the lazy wander, metres
uniform float uDriftWaves;    // radians per metre
uniform float uDriftRise;     // the vertical wander, as a fraction of the lateral
uniform float uLaunchHeight;
uniform float uFlightHeight;
uniform float uRiseDistance;

/** How far onto its cruise height the shot is, s metres out. */
float glacialRise(float s) {
  float t = clamp(s / max(uRiseDistance, 0.01), 0.0, 1.0);
  return 1.0 - pow(1.0 - t, 3.0);          // outCubic - mirrors utils/math.js
}

/** A point on the flight path, s metres from the caster. */
vec3 glacialSpine(float s) {
  float k = max(s, 0.0);                   // nothing lives behind the caster
  float lateral  = uDrift * sin(k * uDriftWaves + uSeed);
  float vertical = uDrift * uDriftRise * sin(k * uDriftWaves * 0.71 + uSeed * 2.3 + 1.1);
  float height   = mix(uLaunchHeight, uFlightHeight, glacialRise(k));
  return uOrigin + uDir * k + uSide * lateral + vec3(0.0, height + vertical, 0.0);
}

/**
 * The local frame at s: where the path is going, and the two directions across
 * it that everything wrapped around the spine is placed in.
 */
void glacialFrame(float s, out vec3 tangent, out vec3 side, out vec3 up) {
  tangent = normalize(glacialSpine(s + ${Zn.toFixed(2)}) - glacialSpine(s - ${Zn.toFixed(2)}) + 1e-6);
  side = normalize(cross(vec3(0.0, 1.0, 0.0), tangent) + 1e-6);
  up = normalize(cross(tangent, side));
}
#endif
`;function $n(){return{uOrigin:{value:new v},uDir:{value:new v(0,0,1)},uSide:{value:new v(1,0,0)},uFront:{value:0},uSeed:{value:0},uDrift:{value:.15},uDriftWaves:{value:.16},uDriftRise:{value:.35},uLaunchHeight:{value:1.3},uFlightHeight:{value:1.6},uRiseDistance:{value:5}}}function er(e,t,n){let r=T.glacial,i=T.global;e.uOrigin.value.copy(t.origin),e.uDir.value.copy(t.dir),e.uSide.value.copy(t.side),e.uFront.value=n,e.uSeed.value=t.seed,e.uDrift.value=r.drift*i.noiseStrength,e.uDriftWaves.value=r.driftWaves*i.noiseFrequency,e.uDriftRise.value=r.driftRise,e.uLaunchHeight.value=r.launchHeight,e.uFlightHeight.value=r.flightHeight,e.uRiseDistance.value=r.riseDistance}function tr(e,t,n){let r=T.glacial,i=T.global,a=Math.max(t,0),o=r.drift*i.noiseStrength,s=r.driftWaves*i.noiseFrequency,c=o*Math.sin(a*s+e.seed),l=o*r.driftRise*Math.sin(a*s*.71+e.seed*2.3+1.1),u=ze(r.launchHeight,r.flightHeight,A.outCubic(E(a/Math.max(.01,r.riseDistance))));return n.copy(e.origin).addScaledVector(e.dir,a).addScaledVector(e.side,c),n.y+=u+l,n}var nr=`
#ifndef GLACIAL_ROTATION_INCLUDED
#define GLACIAL_ROTATION_INCLUDED
mat3 rotationAbout(vec3 axis, float angle) {
  float s = sin(angle);
  float c = cos(angle);
  float t = 1.0 - c;
  return mat3(
    t * axis.x * axis.x + c,          t * axis.x * axis.y + s * axis.z, t * axis.x * axis.z - s * axis.y,
    t * axis.x * axis.y - s * axis.z, t * axis.y * axis.y + c,          t * axis.y * axis.z + s * axis.x,
    t * axis.x * axis.z + s * axis.y, t * axis.y * axis.z - s * axis.x, t * axis.z * axis.z + c
  );
}
#endif
`,rr=`
#ifndef GLACIAL_ICE_INCLUDED
#define GLACIAL_ICE_INCLUDED
uniform vec3  uColorDeep;    // the glacial blue seen into the thick of it
uniform vec3  uColorIce;     // the body
uniform vec3  uColorFrost;   // white where the air is trapped, and the edges
uniform vec3  uColorGlow;    // the cold light inside
uniform sampler2D uEnvMap;
uniform float uEnvStrength;
uniform vec3  uSunColor;
uniform float uSunSpec;
uniform float uGloss;
uniform float uScreenKey;    // how far the key swings from the sun to the camera
uniform float uRim;
uniform float uRimPower;
uniform float uDispersion;   // the rim splits cyan against violet
uniform float uEdge;         // the hairline along every facet boundary
uniform float uEdgeWidth;    // ... in pixels
uniform vec3  uLightDir;     // shared: toward the sun

vec2 glacialEquirect(vec3 d) {
  float u = atan(d.z, d.x) * 0.15915494309 + 0.5;
  float v = asin(clamp(d.y, -1.0, 1.0)) * 0.31830988618 + 0.5;
  return vec2(u, v);
}

/* The stage probe, seen in the ice. */
vec3 glacialEnv(vec3 dir) {
  return texture2D(uEnvMap, glacialEquirect(dir)).rgb * uEnvStrength;
}

/*
 * The key, swung toward the camera. A crystal lit only by the overhead sun
 * lands its visible facets on one value and reads as a cut-out; a key that
 * sits upper-left of the view guarantees a lit face and a shadow face on
 * every facet from every angle.
 */
vec3 glacialKey(vec3 V) {
  vec3 camRight = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]));
  vec3 camUp = normalize(vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]));
  vec3 screenKey = normalize(-camRight * 0.55 + camUp * 0.72 + V * 0.4);
  return normalize(mix(normalize(uLightDir), screenKey, clamp(uScreenKey, 0.0, 1.0)));
}

/* Ice has an index of 1.31: almost nothing head-on, everything at a graze. */
float glacialFresnel(float NdotV, float power) {
  return 0.02 + 0.98 * pow(1.0 - NdotV, max(power, 0.05));
}

/* One exponent per channel: grazing facets go cyan on one flank, violet on the other. */
vec3 glacialRim(float NdotV) {
  float f = 1.0 - NdotV;
  return vec3(
    pow(f, max(uRimPower * (1.0 + uDispersion * 0.45), 0.05)),
    pow(f, max(uRimPower, 0.05)),
    pow(f, max(uRimPower * (1.0 - uDispersion * 0.35), 0.05))
  ) * uRim;
}

/* One tight sun highlight. */
vec3 glacialSpecular(vec3 N, vec3 V, vec3 L) {
  vec3 H = normalize(L + V);
  return uSunColor * pow(max(dot(N, H), 0.0), max(uGloss, 1.0)) * uSunSpec;
}

/* Constant width in pixels, whatever the distance. This is why it cannot be a texture. */
float glacialEdge(vec3 bary) {
  float e = min(min(bary.x, bary.y), bary.z);
  float w = fwidth(e) * max(uEdgeWidth, 0.1);
  return 1.0 - smoothstep(0.0, w, e);
}
#endif
`;function ir(){return{uColorDeep:{value:new _(.06,.24,.43)},uColorIce:{value:new _(.37,.69,.91)},uColorFrost:{value:new _(.93,.97,1)},uColorGlow:{value:new _(.66,.93,1)},uEnvMap:I.uEnvMap,uEnvStrength:{value:1},uSunColor:{value:new _(1,.95,.9)},uSunSpec:{value:1},uGloss:{value:90},uScreenKey:{value:.75},uRim:{value:.6},uRimPower:{value:3},uDispersion:{value:.6},uEdge:{value:.6},uEdgeWidth:{value:1.1}}}function ar(e){let t=T.glacial,n=T.global,r=T.environment;e.uColorDeep.value.copy(j(t.colorDeep)),e.uColorIce.value.copy(j(t.colorIce)),e.uColorFrost.value.copy(j(t.colorFrost)),e.uColorGlow.value.copy(j(t.colorGlow)),e.uEnvStrength.value=t.iceEnv*r.envIntensity,e.uSunColor.value.copy(j(r.sunColor)),e.uSunSpec.value=t.iceSunSpec*E(r.sunIntensity/3),e.uGloss.value=t.iceGloss,e.uScreenKey.value=t.iceScreenKey,e.uRim.value=t.iceRim*n.fresnel,e.uRimPower.value=t.iceRimPower,e.uDispersion.value=t.iceDispersion,e.uEdge.value=t.iceEdge,e.uEdgeWidth.value=t.iceEdgeWidth}var or=`
#ifndef GLACIAL_LATTICE_INCLUDED
#define GLACIAL_LATTICE_INCLUDED
float snowflakeSDF(vec2 p, float seed) {
  float r1 = hash11(seed + 1.3);
  float r2 = hash11(seed + 2.7);
  float r3 = hash11(seed + 4.1);
  float r4 = hash11(seed + 5.9);

  const float SECTOR = 1.0471975511965976;   // a sixth of a turn
  float a = atan(p.y, p.x);
  float rr = length(p);
  a = abs(mod(a + SECTOR * 0.5, SECTOR) - SECTOR * 0.5);
  vec2 q = vec2(cos(a), sin(a)) * rr;

  // The spar: tapering to its tip.
  float armW = 0.035 + 0.03 * r1;
  float d = max(abs(q.y) - armW * (1.0 - 0.45 * q.x), q.x - 1.0);

  // Side branches, each leaving the spar at sixty degrees.
  float branches = 2.0 + floor(r2 * 3.0);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= branches) break;
    float t = 0.22 + (float(i) + 0.5 * r3) / branches * 0.66;
    float len = (0.46 - 0.07 * float(i)) * (0.7 + 0.5 * r4) * (1.0 - t * 0.45);
    vec2 b = q - vec2(t, 0.0);
    vec2 br = vec2(b.x * 0.5 + b.y * 0.8660254, -b.x * 0.8660254 + b.y * 0.5);
    float bw = armW * 0.7 * (1.0 - br.x / max(len, 0.01) * 0.6);
    float bd = max(abs(br.y) - bw, max(-br.x, br.x - len));
    d = min(d, bd);
  }

  // The plate: a hexagon with its points on the arms.
  float coreR = 0.1 + 0.16 * r3;
  float hd = dot(q, vec2(0.8660254, 0.5)) - coreR * 0.8660254;
  d = min(d, hd);

  // And on some, a ring.
  if (r4 > 0.45) {
    float ringR = 0.42 + 0.22 * r1;
    float ringW = 0.018 + 0.012 * r2;
    float hr = abs(dot(q, vec2(0.8660254, 0.5)) - ringR * 0.8660254) - ringW;
    d = min(d, hr);
  }
  return d;
}
#endif
`,sr={blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205},cr=`
  #define TAU 6.283185307179586

  attribute vec3  aBary;
  attribute float aAxis;
  attribute float aFace;
  attribute vec3  aPivot;

  uniform float uTime;
  uniform float uLength;       // metres, nose to rear
  uniform float uRadius;       // girdle radius, metres
  uniform float uLead;         // metres the nose runs ahead of the front
  uniform float uRoll;         // turns/second it rolls about its own axis
  uniform float uWobble;       // radians the nose wanders off the tangent
  uniform float uWobbleSpeed;
  uniform float uBurst;        // 0..1 through the strike
  uniform float uBurstTime;    // seconds since it
  uniform float uBurstSpeed;   // metres/second the facets fly at
  uniform float uBurstSpin;    // turns/second they tumble
  uniform float uBurstDrag;
  uniform float uBurstGravity;
  uniform float uGrow;         // 0..1 - drawn out of the hand

  varying vec3  vBary;
  varying vec3  vNormal;
  varying vec3  vWorld;
  varying vec3  vLocal;        // the vertex on the unit crystal
  varying vec3  vLocalNormal;
  varying vec3  vFrameT;       // the crystal's axes, in world space
  varying vec3  vFrameS;
  varying vec3  vFrameU;
  varying float vAxis;         // 0 at the nose, 1 at the rear
  varying float vViewZ;

  ${P}
  ${Qn}
  ${nr}

  void main() {
    float s = uFront + uLead;
    vec3 tangent, side, up;
    glacialFrame(s, tangent, side, up);
    vec3 nose = glacialSpine(s);

    /* ---- the crystal's own frame: nose forward, rolling, nodding ---- */
    // Local x runs nose to rear, so the body's axis is minus the tangent.
    vec3 T = -tangent;
    float wobA = uWobble * sin(uTime * uWobbleSpeed + uSeed);
    float wobB = uWobble * 0.7 * sin(uTime * uWobbleSpeed * 0.73 + uSeed * 1.7 + 2.0);
    mat3 nod = rotationAbout(side, wobB) * rotationAbout(up, wobA);
    T = nod * T;
    vec3 S = nod * side;
    vec3 U = nod * up;
    // Rolling about its own axis, slowly: the facets turn through the key.
    mat3 roll = rotationAbout(T, uTime * uRoll * TAU + uSeed);
    S = roll * S;
    U = roll * U;
    mat3 frame = mat3(T, S, U);
    vec3 scale = vec3(uLength, uRadius, uRadius) * uGrow;

    /* ---- the strike: taken apart facet by facet ---- */
    vec3 pl = position;
    vec3 nl = normal;
    vec3 fly = vec3(0.0);
    if (uBurst > 0.0) {
      float fb = aFace * 2.31 + uSeed;
      float f1 = hash11(fb + 1.7);
      vec3  f3 = hash31(fb + 3.9);
      vec3 spinAxis = normalize(f3 * 2.0 - 1.0 + vec3(1e-4));
      mat3 rot = rotationAbout(spinAxis, uBurstSpin * uBurstTime * TAU * (0.4 + f1));
      // Gone by scale, never by alpha: the depth buffer stays honest while
      // the pieces cross each other.
      float shrink = 1.0 - smoothstep(0.3, 1.0, uBurst);
      pl = aPivot + rot * ((position - aPivot) * shrink);
      nl = rot * normal;
      vec3 dirL = normalize(normal + (aPivot - vec3(0.5, 0.0, 0.0)) * 0.9 + (f3 - 0.5) * 0.7);
      float drag = max(uBurstDrag, 0.01);
      float travel = uBurstSpeed * (0.4 + f1) * (1.0 - exp(-drag * uBurstTime)) / drag;
      fly = normalize(frame * dirL) * travel - vec3(0.0, 0.5 * uBurstGravity * uBurstTime * uBurstTime, 0.0);
    }

    vec3 world = nose + frame * (pl * scale) + fly;
    vec3 worldNormal = normalize(frame * (nl / max(scale, vec3(1e-5))));

    vBary = aBary;
    vNormal = worldNormal;
    vWorld = world;
    vLocal = position;
    vLocalNormal = nl;
    vFrameT = T;
    vFrameS = S;
    vFrameU = U;
    vAxis = aAxis;

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,lr=`
  #define TAU 6.283185307179586
  #define PI  3.141592653589793

  uniform float uTime;
  uniform float uLength;
  uniform float uRadius;
  uniform float uOpacity;      // how much the surface veils the inside
  uniform float uInnerLevel;   // brightness of the inner facets
  uniform float uInnerEdge;    // ... and their edges
  uniform float uCoreGlow;     // the cold light in the thick of it
  uniform float uNoseGlow;     // the nose is brilliant
  uniform float uNosePow;
  uniform float uSSS;          // light scattered through it toward the eye
  uniform float uSSSPower;
  uniform float uSSSDistort;
  uniform float uInner;        // the fracture planes inside
  uniform float uInnerScale;
  uniform float uInnerDepth;   // metres in they sit
  uniform float uInnerWidth;
  uniform float uHaze;         // trapped air, deeper still
  uniform float uHazeScale;
  uniform float uFrostEtch;    // the lattice on the rear facets
  uniform float uFrostStart;   // where along the axis it begins
  uniform float uFrostScale;   // flakes per crystal radius
  uniform float uPulse;        // the light inside breathes
  uniform float uPulseSpeed;
  uniform float uBurst;
  uniform float uBurstHeat;
  uniform float uIntensity;
  uniform float uRolloff;
  uniform float uSoftFade;
  uniform float uFade;
  uniform float uSeedLocal;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec3  vBary;
  varying vec3  vNormal;
  varying vec3  vWorld;
  varying vec3  vLocal;
  varying vec3  vLocalNormal;
  varying vec3  vFrameT;
  varying vec3  vFrameS;
  varying vec3  vFrameU;
  varying float vAxis;
  varying float vViewZ;

  ${P}
  ${F}
  ${rr}
  ${or}

  /* F2 - F1 Voronoi in the plane: cells with a distance to their edges. */
  float voronoiEdge(vec2 p) {
    vec2 n = floor(p);
    vec2 f = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < d1) {
          d2 = d1;
          d1 = d;
        } else if (d < d2) {
          d2 = d;
        }
      }
    }
    return sqrt(d2) - sqrt(d1);
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorld);
    #ifdef BACK_FACE
      // The inside of the far wall, seen from inside the crystal.
      N = -N;
    #endif
    vec3 K = glacialKey(V);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float NdotK = dot(N, K);

    // Thin at the nose and the rear, thick through the girdle.
    float thick = pow(sin(clamp(vAxis, 0.0, 1.0) * PI), 0.7);
    float nose = pow(1.0 - clamp(vAxis, 0.0, 1.0), max(uNosePow, 0.05));
    float breath = 1.0 + uPulse * sin(uTime * uPulseSpeed + vAxis * 4.0);
    float edge = glacialEdge(vBary);

    #ifdef BACK_FACE
      /* ================= the inside: the far facets, lit from within ====== */
      float lambert = 0.5 + 0.5 * NdotK;
      vec3 color = mix(uColorDeep, uColorIce, 0.25 + 0.55 * lambert) * uInnerLevel;
      // Deep where it is thick, and the cold light pooled there.
      color = mix(color, uColorDeep, thick * 0.35);
      color += uColorGlow * uCoreGlow * thick * breath * 0.6;
      color += mix(uColorGlow, uColorFrost, 0.6) * nose * uNoseGlow * 0.6;
      // The internal facet lines: the far wall's edges, seen through.
      color += uColorFrost * edge * uInnerEdge;
      color *= uIntensity * uShaderIntensity;
      color /= 1.0 + color * uRolloff;

      float flash = smoothstep(0.0, 0.1, uBurst) * (1.0 - smoothstep(0.1, 0.6, uBurst));
      color = mix(color, uColorFrost, clamp(flash * uBurstHeat, 0.0, 1.0));

      vec2 screenUV = gl_FragCoord.xy / uResolution;
      float alpha = softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
      if (alpha < 0.02) discard;
      gl_FragColor = vec4(color * uGlobalGlow * uFade, alpha);
    #else
      /* ================= the surface, over the inside ==================== */
      float fres = glacialFresnel(NdotV, uRimPower);
      float lambert = 0.5 + 0.5 * NdotK;

      // The body tint, lightest where the ice is thin.
      vec3 body = mix(uColorDeep, uColorIce, 0.3 + 0.7 * lambert);
      body = mix(body, uColorFrost, (1.0 - thick) * 0.35);

      /* ---- what is inside, seen through the surface ---- */
      // A ray into the ice, bent by its index, in the crystal's own frame.
      vec3 R = refract(-V, N, 1.0 / 1.31);
      vec3 Rl = vec3(dot(R, vFrameT), dot(R, vFrameS), dot(R, vFrameU)) / vec3(uLength, uRadius, uRadius);
      vec3 pin = vLocal + Rl * uInnerDepth;
      // Fracture planes: two families of cells, their edges the planes.
      float e1 = voronoiEdge(pin.xy * vec2(uInnerScale * 0.6, uInnerScale) + uSeedLocal);
      float e2 = voronoiEdge(pin.xz * vec2(uInnerScale * 0.6, uInnerScale) + uSeedLocal + 7.0);
      float crack = max(1.0 - smoothstep(0.0, uInnerWidth, e1), 1.0 - smoothstep(0.0, uInnerWidth, e2));
      crack *= 0.35 + 0.65 * thick;
      // And deeper still, a haze of trapped air.
      vec3 pdeep = vLocal + Rl * uInnerDepth * 2.2;
      float haze = smoothstep(0.35, 0.9, fbm3(pdeep * uHazeScale + uSeedLocal * 3.0) * 0.5 + 0.5);
      body = mix(body, uColorFrost * 0.85, haze * uHaze);

      /* ---- light scattered through it toward the eye ---- */
      vec3 Lt = normalize(-K + N * uSSSDistort);
      float sss = pow(clamp(dot(V, -Lt), 0.0, 1.0), max(uSSSPower, 0.1)) * uSSS * (1.0 - thick * 0.5);

      /* ---- the frost lattice etched over the rear facets ---- */
      // Evaluated everywhere and weighted after: the derivative the hairline
      // needs is only defined in uniform control flow.
      float frostW = smoothstep(uFrostStart, 1.0, vAxis) * uFrostEtch;
      // The facet's own plane, in local units, tiled and rolled per cell.
      vec3 nl = normalize(vLocalNormal);
      vec3 tu = normalize(cross(nl, vec3(0.13, 1.0, 0.21)));
      vec3 tv = cross(nl, tu);
      vec2 fp = vec2(dot(vLocal, tu), dot(vLocal, tv)) * uFrostScale;
      vec2 cell = floor(fp);
      vec2 fc = fract(fp) - 0.5;
      float cs = hash11(dot(cell, vec2(3.7, 11.3)) + uSeedLocal);
      float ang = cs * TAU;
      vec2 fr = vec2(fc.x * cos(ang) - fc.y * sin(ang), fc.x * sin(ang) + fc.y * cos(ang));
      float sd = snowflakeSDF(fr * 2.4, cs * 40.0);
      float fw = fwidth(sd) * 1.2;
      float etch = (1.0 - smoothstep(0.0, fw + 0.02, sd)) * step(0.3, cs);

      /* ---- assemble the body: matter, held under the bloom threshold ---- */
      vec3 color = body * (0.55 + 0.45 * lambert);
      color += uColorGlow * uCoreGlow * thick * breath * 0.35;
      color += uColorFrost * crack * uInner;
      color += uColorGlow * sss;
      color += uColorFrost * etch * frostW;
      color *= uIntensity * uShaderIntensity;
      color /= 1.0 + color * uRolloff;

      /* ---- and the light on it, which is allowed to bloom ---- */
      vec3 refl = reflect(-V, N);
      color += glacialEnv(refl) * fres;
      color += glacialSpecular(N, V, K);
      color += glacialRim(NdotV) * uColorFrost;
      color += uColorFrost * edge * uEdge;
      color += mix(uColorGlow, uColorFrost, 0.7) * nose * uNoseGlow * breath;

      float flash = smoothstep(0.0, 0.1, uBurst) * (1.0 - smoothstep(0.1, 0.6, uBurst));
      color = mix(color, uColorFrost, clamp(flash * uBurstHeat, 0.0, 1.0));

      // The surface veils the inside more where the ice is thick, where the
      // view grazes it, and where it is frosted.
      float alpha = uOpacity * mix(0.55, 1.0, thick);
      alpha = clamp(alpha + fres * 0.5 + crack * uInner * 0.3 + etch * frostW * 0.5 + haze * uHaze * 0.3, 0.0, 1.0);
      alpha = max(alpha, nose * 0.8);
      vec2 screenUV = gl_FragCoord.xy / uResolution;
      alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
      if (alpha < 0.02) discard;

      gl_FragColor = vec4(color * uGlobalGlow * uFade, alpha);
    #endif
  }
`;function ur(e,t,n){let r=new h({name:n?`GlacialCoreInside`:`GlacialCoreSurface`,transparent:!0,depthWrite:!0,depthTest:!0,blending:1,side:+!!n,toneMapped:!1,defines:n?{BACK_FACE:1}:{},uniforms:L({...e,...t,uLength:{value:2.6},uRadius:{value:.55},uLead:{value:.4},uRoll:{value:.12},uWobble:{value:.04},uWobbleSpeed:{value:2.2},uBurst:{value:0},uBurstTime:{value:0},uBurstSpeed:{value:8},uBurstSpin:{value:2},uBurstDrag:{value:2},uBurstGravity:{value:6},uGrow:{value:1},uOpacity:{value:.55},uInnerLevel:{value:.8},uInnerEdge:{value:.35},uCoreGlow:{value:.5},uNoseGlow:{value:1.6},uNosePow:{value:4},uSSS:{value:.7},uSSSPower:{value:3},uSSSDistort:{value:.4},uInner:{value:.5},uInnerScale:{value:3},uInnerDepth:{value:.25},uInnerWidth:{value:.06},uHaze:{value:.35},uHazeScale:{value:2.5},uFrostEtch:{value:.7},uFrostStart:{value:.45},uFrostScale:{value:2.5},uPulse:{value:.15},uPulseSpeed:{value:2.5},uBurstHeat:{value:1},uIntensity:{value:1},uRolloff:{value:.5},uSoftFade:{value:.25},uFade:{value:1},uSeedLocal:{value:0}}),vertexShader:cr,fragmentShader:lr});return r.userData.sync=e=>{let t=T.glacial,n=T.global,i=r.uniforms;i.uBurst.value=e.burst,i.uBurstTime.value=e.burstTime,i.uGrow.value=e.grow,i.uFade.value=e.fade,i.uSeedLocal.value=e.seed,i.uLength.value=t.coreLength,i.uRadius.value=t.coreRadius,i.uLead.value=t.coreLead,i.uRoll.value=t.coreRoll*n.animationSpeed,i.uWobble.value=t.coreWobble*n.noiseStrength,i.uWobbleSpeed.value=t.coreWobbleSpeed*n.noiseSpeed,i.uBurstSpeed.value=t.coreBurstSpeed*n.explosionIntensity,i.uBurstSpin.value=t.coreBurstSpin,i.uBurstDrag.value=t.coreBurstDrag,i.uBurstGravity.value=t.coreBurstGravity,i.uOpacity.value=t.coreOpacity*n.opacity,i.uInnerLevel.value=t.coreInnerLevel,i.uInnerEdge.value=t.coreInnerEdge,i.uCoreGlow.value=t.coreGlow,i.uNoseGlow.value=t.coreNoseGlow,i.uNosePow.value=t.coreNosePow,i.uSSS.value=t.coreScatter,i.uSSSPower.value=t.coreScatterPower,i.uSSSDistort.value=t.coreScatterDistort,i.uInner.value=t.coreFractures,i.uInnerScale.value=t.coreFractureScale*n.noiseFrequency,i.uInnerDepth.value=t.coreFractureDepth,i.uInnerWidth.value=t.coreFractureWidth,i.uHaze.value=t.coreHaze,i.uHazeScale.value=t.coreHazeScale*n.noiseFrequency,i.uFrostEtch.value=t.coreFrostEtch,i.uFrostStart.value=t.coreFrostStart,i.uFrostScale.value=t.coreFrostScale,i.uPulse.value=t.corePulse,i.uPulseSpeed.value=t.corePulseSpeed*n.noiseSpeed,i.uBurstHeat.value=t.coreBurstHeat,i.uIntensity.value=t.coreIntensity,i.uRolloff.value=t.coreRolloff,i.uSoftFade.value=t.coreSoftFade,ar(i)},r}function dr(){return ir()}var fr=`
  #define TAU 6.283185307179586

  attribute float aSprite;

  uniform float uTime;
  uniform float uTrail;        // how many slots are the trail; the rest are the strike's gout
  uniform float uLife;         // seconds one puff lasts, and its spawn period
  uniform float uHeadSpeed;    // metres/second the head is making - unwinds history
  uniform float uLead;         // metres ahead of the front it is shed (negative: off the crystal's rear)
  uniform float uRadius;       // how far off the axis it is born, metres
  uniform float uCarry;        // fraction of the head's speed the trail keeps - little, it lingers
  uniform float uSheath;       // fraction of the slots that sheath the crystal instead
  uniform float uSheathCarry;  // ... and how much of its speed those keep - nearly all
  uniform float uSheathBack;   // metres along the crystal the sheath is born over
  uniform float uSheathRadius; // x the crystal's radius
  uniform float uRise;         // metres/second it climbs
  uniform float uSpread;       // metres/second it spreads outward, dragged to a stop
  uniform float uDrag;
  uniform float uCurl;         // metres/second the curl field advects it
  uniform float uCurlScale;
  uniform float uCurlSpeed;
  uniform float uSize;         // half-size at birth, metres
  uniform float uGrow;         // ... and how much it swells over its life, x
  uniform float uSizeVariance;
  uniform float uStretch;      // how far a puff is drawn out along its motion, per m/s
  uniform float uStretchMax;
  uniform float uSpin;
  uniform float uBurstLife;
  uniform float uBurstThrow;
  uniform float uBurstDrag;
  uniform float uBurstSize;
  uniform vec3  uImpact;
  uniform float uStopped;
  uniform float uFade;

  varying vec2  vUv;
  varying float vSeed;
  varying float vLife;
  varying float vSheath;
  varying float vAspect;
  varying float vViewZ;

  ${P}
  ${Qn}

  /** Where a trail puff is, age seconds after it was shed. */
  vec3 vaporAt(float age, float carry, float lead, float radius, float r1, float r2, float r3, float sheath) {
    float flightAge = max(age - uStopped, 0.0);
    float slip = (1.0 - carry) * uHeadSpeed * flightAge;
    float sNow = uFront + lead - slip;

    vec3 tangent, side, up;
    glacialFrame(sNow, tangent, side, up);
    vec3 root = glacialSpine(sNow);

    float a = r1 * TAU;
    vec3 radial = side * cos(a) + up * sin(a);
    float drag = max(uDrag, 0.001);
    float travel = uSpread * (0.4 + r2) * (1.0 - exp(-drag * age)) / drag * (1.0 - sheath * 0.7);

    vec3 p = root + radial * (radius + travel) + vec3(0.0, uRise * age, 0.0);
    // Curl advection: the field is anchored to the path, so the coils it
    // lays down stay where they were laid.
    vec3 curl = curlNoise(root * uCurlScale + vec3(uSeed * 0.1) + vec3(0.0, uTime * uCurlSpeed, 0.0) + radial * 0.7);
    p += curl * uCurl * age * (1.0 - sheath * 0.75);
    return p;
  }

  void main() {
    vec3 center = vec3(0.0);
    vec3 velocity = vec3(0.0);
    float size = 0.0;
    float life = 0.0;
    float sheath = 0.0;
    float seed = 0.0;
    float spin = 0.0;

    if (aSprite < uTrail + 0.5) {
      /* ---- the trail, and the sheath ---- */
      float period = max(uLife, 0.05);
      float phase = hash11(aSprite * 1.37 + uSeed * 0.31);
      float loop = uTime / period + phase;
      float generation = floor(loop);
      life = fract(loop);
      float age = life * period;

      float base = aSprite * 3.71 + generation * 17.13 + uSeed;
      float r1 = hash11(base + 1.7);
      float r2 = hash11(base + 5.3);
      float r3 = hash11(base + 9.1);
      float r4 = hash11(base + 13.9);
      float r5 = hash11(base + 21.7);
      float r6 = hash11(base + 29.3);

      sheath = step(r6, uSheath);
      float carry = mix(uCarry, uSheathCarry, sheath);
      float lead = uLead - sheath * r5 * uSheathBack;
      float radius = uRadius * (0.3 + 0.7 * r3) * mix(1.0, uSheathRadius, sheath);

      float flightAge = max(age - uStopped, 0.0);
      float sBirth = uFront + lead - flightAge * uHeadSpeed;
      float born = step(0.0, sBirth) * step(uStopped, age);

      const float DT = 0.04;
      center = vaporAt(age, carry, lead, radius, r1, r2, r3, sheath);
      vec3 ahead = vaporAt(age + DT, carry, lead, radius, r1, r2, r3, sheath);
      velocity = (ahead - center) / DT;

      float grow = smoothstep(0.0, 0.1, life);
      float roll = mix(1.0 - uSizeVariance, 1.0 + uSizeVariance, r4);
      size = uSize * roll * (1.0 + uGrow * smoothstep(0.0, 1.0, life)) * grow * born * mix(1.0, 0.55, sheath);
      seed = r5 * 10.0 + r1;
      spin = r2 * TAU + age * uSpin * TAU * (r4 - 0.5) * 2.0;
    } else {
      /* ---- the gout thrown on the strike ---- */
      float i = aSprite - uTrail - 1.0;
      float base = i * 5.13 + uSeed + 77.0;
      float r1 = hash11(base + 1.7);
      float r2 = hash11(base + 5.3);
      vec3  r5 = hash31(base + 21.7);
      float r4 = hash11(base + 13.9);

      float age = max(uStopped - r1 * 0.08, 0.0);
      float period = max(uBurstLife, 0.05);
      life = age / period;
      float born = step(0.0001, uStopped) * step(life, 1.0);

      vec3 dir = normalize(r5 * 2.0 - 1.0 + vec3(0.0, 0.25, 0.0) + vec3(1e-4));
      float speed = uBurstThrow * (0.3 + r2 * 1.2);
      float drag = max(uBurstDrag, 0.001);
      float travel = speed * (1.0 - exp(-drag * age)) / drag;
      center = uImpact + dir * travel + vec3(0.0, uRise * age, 0.0);
      velocity = dir * speed * exp(-drag * age);

      float env = smoothstep(0.0, 0.08, life);
      size = uBurstSize * mix(1.0 - uSizeVariance, 1.0 + uSizeVariance, r4) * (1.0 + uGrow * life) * env * born;
      seed = base;
      spin = r4 * TAU;
    }

    /* ---- laid out in view space, drawn out along its own motion ---- */
    vec4 mv = viewMatrix * vec4(center, 1.0);
    vec2 vv = (viewMatrix * vec4(velocity, 0.0)).xy;
    float speed = length(vv);
    vec2 axisX = speed > 1e-3 ? vv / speed : vec2(cos(spin), sin(spin));
    vec2 axisY = vec2(-axisX.y, axisX.x);
    float aspect = 1.0 + min(uStretch * speed, uStretchMax);
    mv.xy += axisX * (position.x * size * aspect) + axisY * (position.y * size);

    vUv = position.xy;
    vSeed = seed;
    vLife = life;
    vSheath = sheath;
    vAspect = aspect;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,pr=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uErode;        // how much of a puff the noise eats
  uniform float uErodeOut;     // ... more as it dies
  uniform float uNoiseScale;
  uniform float uNoiseSpeed;
  uniform float uFlow;         // the noise streams back along the streak
  uniform float uLit;          // contrast between the lit and the shadow side
  uniform float uInnerGlow;    // lit by the crystal while young
  uniform float uSheathGlow;   // ... and the sheath, always
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorShade;   // the shadow side of a puff
  uniform vec3  uColorLit;     // ... and the lit side
  uniform vec3  uColorGlow;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vSeed;
  varying float vLife;
  varying float vSheath;
  varying float vAspect;
  varying float vViewZ;

  ${P}
  ${F}

  float puff(vec2 p, float d) {
    float disc = 1.0 - smoothstep(0.15, 1.0, d);
    vec3 np = vec3(p * vec2(vAspect, 1.0) * uNoiseScale - vec2(uTime * uFlow, 0.0) + vSeed * 7.3, uTime * uNoiseSpeed + vSeed);
    float n = snoise01(np) * 0.62 + snoise01(np * 2.3 + 11.0) * 0.38;
    float erode = uErode + vLife * uErodeOut;
    return disc * smoothstep(erode - 0.28, erode + 0.28, n * (0.5 + 0.5 * disc));
  }

  void main() {
    vec2 p = vUv;
    float d = length(p);
    if (d > 1.0) discard;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    float depthFade = softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);

    // Two samples, a little apart along the key: the difference is which
    // side of the puff faces the light.
    const vec2 KEY = vec2(-0.6, 0.8);
    float density = puff(p, d);
    float toward = puff(p + KEY * 0.28, length(p + KEY * 0.28));
    float lit = clamp(0.5 + (toward - density) * uLit, 0.0, 1.0);

    float env = smoothstep(0.0, 0.1, vLife) * (1.0 - smoothstep(0.55, 1.0, vLife));
    float alpha = clamp(density, 0.0, 1.0) * uOpacity * env * uFade * depthFade;
    if (alpha < 0.003) discard;

    vec3 col = mix(uColorShade, uColorLit, lit);
    col = mix(col, uColorLit, vSheath * 0.35);
    vec3 glow = uColorGlow * pow(density, 2.0) * (uInnerGlow * (1.0 - vLife) + uSheathGlow * vSheath) * uShaderIntensity;
    glow *= 0.44 * env * uFade * depthFade;

    gl_FragColor = vec4((col * alpha + glow) * uGlobalGlow, alpha);
  }
`;function mr(e){let t=new h({name:`GlacialVapor`,transparent:!0,depthWrite:!1,depthTest:!0,...sr,side:2,toneMapped:!1,uniforms:L({...e,uTrail:{value:400},uLife:{value:2.2},uHeadSpeed:{value:26},uLead:{value:-1.6},uRadius:{value:.55},uCarry:{value:.1},uSheath:{value:.3},uSheathCarry:{value:.93},uSheathBack:{value:1.8},uSheathRadius:{value:.9},uRise:{value:.25},uSpread:{value:.9},uDrag:{value:1.4},uCurl:{value:.7},uCurlScale:{value:.9},uCurlSpeed:{value:.3},uSize:{value:.32},uGrow:{value:2.2},uSizeVariance:{value:.5},uStretch:{value:.12},uStretchMax:{value:3.5},uSpin:{value:.1},uBurstLife:{value:1.6},uBurstThrow:{value:7},uBurstDrag:{value:2.2},uBurstSize:{value:.5},uImpact:{value:new v},uStopped:{value:0},uFade:{value:1},uErode:{value:.45},uErodeOut:{value:.35},uNoiseScale:{value:1.6},uNoiseSpeed:{value:.4},uFlow:{value:.6},uLit:{value:2.2},uInnerGlow:{value:.5},uSheathGlow:{value:.6},uOpacity:{value:.55},uSoftFade:{value:.6},uColorShade:{value:new _(.36,.55,.78)},uColorLit:{value:new _(.9,.96,1)},uColorGlow:{value:new _(.6,.9,1)}}),vertexShader:fr,fragmentShader:pr});return t.userData.sync=e=>{let n=T.glacial,r=T.global,i=t.uniforms;i.uTrail.value=e.trail,i.uHeadSpeed.value=e.headSpeed,i.uStopped.value=e.stopped,i.uImpact.value.copy(e.impact),i.uFade.value=e.fade,i.uLife.value=n.vaporLife*r.particleLifetime,i.uLead.value=n.vaporLead,i.uRadius.value=n.vaporRadius,i.uCarry.value=n.vaporCarry,i.uSheath.value=n.vaporSheath,i.uSheathCarry.value=n.vaporSheathCarry,i.uSheathBack.value=n.vaporSheathBack,i.uSheathRadius.value=n.vaporSheathRadius,i.uRise.value=n.vaporRise*r.particleSpeed,i.uSpread.value=n.vaporSpread*r.particleSpeed,i.uDrag.value=n.vaporDrag,i.uCurl.value=n.vaporCurl*r.turbulence,i.uCurlScale.value=n.vaporCurlScale*r.noiseFrequency,i.uCurlSpeed.value=n.vaporCurlSpeed*r.noiseSpeed,i.uSize.value=n.vaporSize*r.particleSize,i.uGrow.value=n.vaporGrow,i.uSizeVariance.value=n.vaporSizeVariance*r.randomness,i.uStretch.value=n.vaporStretch,i.uStretchMax.value=n.vaporStretchMax,i.uSpin.value=n.vaporSpin*r.animationSpeed,i.uBurstLife.value=n.vaporBurstLife*r.particleLifetime,i.uBurstThrow.value=n.vaporBurstThrow*r.particleSpeed*r.explosionIntensity,i.uBurstDrag.value=n.vaporBurstDrag,i.uBurstSize.value=n.vaporBurstSize*r.particleSize,i.uErode.value=n.vaporErode,i.uErodeOut.value=n.vaporErodeOut,i.uNoiseScale.value=n.vaporNoiseScale*r.noiseFrequency,i.uNoiseSpeed.value=n.vaporNoiseSpeed*r.noiseSpeed,i.uFlow.value=n.vaporFlow*r.noiseSpeed,i.uLit.value=n.vaporLit,i.uInnerGlow.value=n.vaporInnerGlow,i.uSheathGlow.value=n.vaporSheathGlow,i.uOpacity.value=n.vaporOpacity*r.opacity,i.uSoftFade.value=n.vaporSoftFade,i.uColorShade.value.copy(j(n.colorVaporShade)),i.uColorLit.value.copy(j(n.colorVaporLit)),i.uColorGlow.value.copy(j(n.colorVaporGlow))},t}var hr=`
  #define TAU 6.283185307179586
  #define PI  3.141592653589793

  attribute float aStrand;

  uniform float uTime;
  uniform float uStrands;
  uniform float uSpan;         // metres of path the silks reach back over
  uniform float uLead;         // where they start, metres ahead of the front (negative: off the crystal)
  uniform float uRadius;       // how far off the axis a silk bows at the tail, metres
  uniform float uHeadRadius;   // ... x that, at the head - the wake opens
  uniform float uFlatten;      // vertical component of the bow, x the lateral
  uniform float uCoil;         // turns one silk makes over the span
  uniform float uSpin;         // turns/second the weave rolls
  uniform float uBow;          // how sharply the silks converge at the ends
  uniform float uWander;
  uniform float uWanderScale;
  uniform float uWanderSpeed;
  uniform float uWidth;        // half-width at its broadest, metres
  uniform float uWidthBow;
  uniform float uFade;

  varying float vT;
  varying float vV;
  varying float vStrand;
  varying float vSeed;
  varying float vViewZ;

  ${P}
  ${Qn}

  vec3 silkAt(float t, float phase, float radius, float coil) {
    float s = max(uFront + uLead - t * uSpan, 0.0);

    vec3 tangent, side, up;
    glacialFrame(s, tangent, side, up);
    vec3 axis = glacialSpine(s);

    float profile = pow(sin(clamp(t, 0.0, 1.0) * PI), max(uBow, 0.05));
    float open = mix(uHeadRadius, 1.0, t);

    float a = phase + t * coil * TAU - uTime * uSpin * TAU;
    vec3 offset = (side * cos(a) + up * sin(a) * uFlatten) * radius * open * profile;

    float n1 = snoise(vec3(t * uWanderScale, uTime * uWanderSpeed, phase * 3.1));
    float n2 = snoise(vec3(t * uWanderScale + 19.3, uTime * uWanderSpeed, phase * 3.1 + 7.7));
    offset += (side * n1 + up * n2) * uWander * profile;

    return axis + offset;
  }

  void main() {
    float strand = aStrand;
    float roll = hash11(strand * 4.11 + uSeed);
    float roll2 = hash11(strand * 8.37 + uSeed + 13.1);

    float phase = (strand / max(uStrands, 1.0)) * TAU + roll * 1.1 + uSeed;
    float handed = mod(strand, 2.0) < 1.0 ? 1.0 : -1.0;
    float radius = uRadius * (0.7 + roll * 0.7);
    float coil = uCoil * (0.6 + roll2 * 1.0) * handed;

    float t = clamp(position.x, 0.0, 1.0);
    const float H = 0.01;
    vec3 p0 = silkAt(t, phase, radius, coil);
    vec3 p1 = silkAt(min(t + H, 1.0), phase, radius, coil);
    vec3 tangent = normalize(p1 - p0 + 1e-6);

    vec3 toEye = normalize(cameraPosition - p0);
    vec3 broad = cross(tangent, toEye);
    if (dot(broad, broad) < 1e-8) broad = vec3(0.0, 1.0, 0.0);
    broad = normalize(broad);

    float taper = pow(sin(clamp(t, 0.0, 1.0) * PI), max(uWidthBow, 0.05));
    float halfWidth = uWidth * taper * uFade * (0.7 + roll * 0.6);
    halfWidth *= step(0.0, uFront + uLead - t * uSpan);

    vec3 world = p0 + broad * (position.y * halfWidth);

    vT = t;
    vV = position.y;
    vStrand = strand;
    vSeed = uSeed;

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,gr=`
  #define PI 3.141592653589793

  uniform float uTime;
  uniform float uSoft;         // falloff across the strip
  uniform float uErode;        // how far the noise eats the silk into streamers
  uniform float uTailErode;    // ... more toward the tail
  uniform float uFiberScale;
  uniform float uFlow;         // the streamers run back along the silk
  uniform float uLit;
  uniform float uHeadGlow;
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorShade;
  uniform vec3  uColorLit;
  uniform vec3  uColorGlow;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying float vT;
  varying float vV;
  varying float vStrand;
  varying float vSeed;
  varying float vViewZ;

  ${P}
  ${F}

  float silk(float t, float v) {
    float across = clamp(1.0 - abs(v), 0.0, 1.0);
    float body = pow(across, max(uSoft, 0.05));
    float flow = fbm3(vec3(t * uFiberScale - uTime * uFlow, v * 1.6 + vStrand * 3.0, vStrand * 7.0 + vSeed)) * 0.5 + 0.5;
    float erode = uErode + t * uTailErode;
    return body * smoothstep(erode - 0.22, erode + 0.22, flow);
  }

  void main() {
    float density = silk(vT, vV);
    float toward = silk(vT - 0.02, vV + 0.3);
    float lit = clamp(0.5 + (toward - density) * uLit, 0.0, 1.0);

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    float depthFade = softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    float alpha = clamp(density, 0.0, 1.0) * uOpacity * uFade * depthFade;
    if (alpha < 0.003) discard;

    vec3 col = mix(uColorShade, uColorLit, lit);
    vec3 glow = uColorGlow * density * pow(1.0 - vT, 3.0) * uHeadGlow * uShaderIntensity * uFade * depthFade;

    gl_FragColor = vec4((col * alpha + glow) * uGlobalGlow, alpha);
  }
`;function _r(e){let t=new h({name:`GlacialSilk`,transparent:!0,depthWrite:!1,depthTest:!0,...sr,side:2,toneMapped:!1,uniforms:L({...e,uStrands:{value:5},uSpan:{value:16},uLead:{value:-1.2},uRadius:{value:1.3},uHeadRadius:{value:.3},uFlatten:{value:.8},uCoil:{value:.7},uSpin:{value:.1},uBow:{value:.5},uWander:{value:.3},uWanderScale:{value:1.5},uWanderSpeed:{value:.4},uWidth:{value:.55},uWidthBow:{value:.4},uFade:{value:1},uSoft:{value:1.4},uErode:{value:.45},uTailErode:{value:.3},uFiberScale:{value:5},uFlow:{value:.5},uLit:{value:2},uHeadGlow:{value:.6},uOpacity:{value:.4},uSoftFade:{value:.6},uColorShade:{value:new _(.36,.55,.78)},uColorLit:{value:new _(.9,.96,1)},uColorGlow:{value:new _(.6,.9,1)}}),vertexShader:hr,fragmentShader:gr});return t.userData.sync=e=>{let n=T.glacial,r=T.global,i=t.uniforms;i.uStrands.value=e.strands,i.uSpan.value=e.span,i.uFade.value=e.fade,i.uLead.value=n.silkLead,i.uRadius.value=n.silkRadius,i.uHeadRadius.value=n.silkHeadRadius,i.uFlatten.value=n.silkFlatten,i.uCoil.value=n.silkCoil,i.uSpin.value=n.silkSpin*r.animationSpeed,i.uBow.value=n.silkBow,i.uWander.value=n.silkWander*r.noiseStrength,i.uWanderScale.value=n.silkWanderScale*r.noiseFrequency,i.uWanderSpeed.value=n.silkWanderSpeed*r.noiseSpeed,i.uWidth.value=n.silkWidth,i.uWidthBow.value=n.silkWidthBow,i.uSoft.value=n.silkSoft,i.uErode.value=n.silkErode,i.uTailErode.value=n.silkTailErode,i.uFiberScale.value=n.silkFiberScale*r.noiseFrequency,i.uFlow.value=n.silkFlow*r.noiseSpeed,i.uLit.value=n.silkLit,i.uHeadGlow.value=n.silkHeadGlow,i.uOpacity.value=n.silkOpacity*r.opacity,i.uSoftFade.value=n.silkSoftFade,i.uColorShade.value.copy(j(n.colorVaporShade)),i.uColorLit.value.copy(j(n.colorVaporLit)),i.uColorGlow.value.copy(j(n.colorVaporGlow))},t}var vr=`
  #define TAU 6.283185307179586

  attribute float aSprite;

  uniform float uTime;
  uniform float uTrail;        // how many slots are the trail; the rest are the strike's shell
  uniform float uLife;
  uniform float uHeadSpeed;
  uniform float uLead;
  uniform float uRadius;
  uniform float uCarry;
  uniform float uFall;         // metres/second a flake settles
  uniform float uSpread;
  uniform float uDrag;
  uniform float uSize;         // radius of a small flake, metres
  uniform float uSizeVariance;
  uniform float uBig;          // fraction that are large
  uniform float uBigScale;     // ... and how much larger, x
  uniform float uSpin;         // turns/second in its own plane
  uniform float uTumble;       // turns/second it flips through the view
  uniform float uBurstLife;
  uniform float uBurstThrow;
  uniform float uBurstDrag;
  uniform vec3  uImpact;
  uniform float uStopped;
  uniform float uFade;

  varying vec2  vUv;
  varying float vSeed;
  varying float vLife;
  varying float vBig;
  varying float vViewZ;

  ${P}
  ${Qn}

  void main() {
    vec3 center = vec3(0.0);
    float size = 0.0;
    float life = 0.0;
    float seed = 0.0;
    float spin = 0.0;
    float tilt = 0.0;
    float big = 0.0;

    if (aSprite < uTrail + 0.5) {
      float period = max(uLife, 0.05);
      float phase = hash11(aSprite * 1.37 + uSeed * 0.31);
      float loop = uTime / period + phase;
      float generation = floor(loop);
      life = fract(loop);
      float age = life * period;

      float base = aSprite * 3.71 + generation * 17.13 + uSeed;
      float r1 = hash11(base + 1.7);
      float r2 = hash11(base + 5.3);
      float r3 = hash11(base + 9.1);
      float r4 = hash11(base + 13.9);
      vec3  r5 = hash31(base + 21.7);
      float r6 = hash11(base + 29.3);

      float flightAge = max(age - uStopped, 0.0);
      float sBirth = uFront + uLead - flightAge * uHeadSpeed;
      float born = step(0.0, sBirth) * step(uStopped, age);
      float slip = (1.0 - uCarry) * uHeadSpeed * flightAge;
      float sNow = uFront + uLead - slip;

      vec3 tangent, side, up;
      glacialFrame(sNow, tangent, side, up);
      vec3 root = glacialSpine(sNow);

      float a = r1 * TAU;
      vec3 radial = side * cos(a) + up * sin(a);
      float drag = max(uDrag, 0.001);
      float travel = uSpread * (0.3 + r2) * (1.0 - exp(-drag * age)) / drag;
      // A flake settles and sways as it does.
      float sway = sin(age * 2.1 + r3 * TAU) * 0.15 * age;
      center = root + radial * (uRadius * (0.2 + 0.8 * r3) + travel) + side * sway
             - vec3(0.0, uFall * age * (0.6 + r4 * 0.8), 0.0);

      big = step(r6, uBig);
      float grow = smoothstep(0.0, 0.08, life);
      float roll = mix(1.0 - uSizeVariance, 1.0 + uSizeVariance, r4);
      size = uSize * roll * mix(1.0, uBigScale, big) * grow * born;
      seed = base;
      spin = r5.x * TAU + age * uSpin * TAU * (r5.y - 0.5) * 2.0;
      tilt = r5.z * TAU + age * uTumble * TAU * (0.5 + r2);
    } else {
      float i = aSprite - uTrail - 1.0;
      float base = i * 5.13 + uSeed + 91.0;
      float r1 = hash11(base + 1.7);
      float r2 = hash11(base + 5.3);
      float r4 = hash11(base + 13.9);
      vec3  r5 = hash31(base + 21.7);
      float r6 = hash11(base + 29.3);

      float age = max(uStopped - r1 * 0.06, 0.0);
      float period = max(uBurstLife, 0.05);
      life = age / period;
      float born = step(0.0001, uStopped) * step(life, 1.0);

      vec3 dir = normalize(r5 * 2.0 - 1.0 + vec3(1e-4));
      float speed = uBurstThrow * (0.3 + r2 * 1.2);
      float drag = max(uBurstDrag, 0.001);
      float travel = speed * (1.0 - exp(-drag * age)) / drag;
      center = uImpact + dir * travel - vec3(0.0, uFall * age * age * 0.5, 0.0);

      big = step(r6, uBig);
      float env = smoothstep(0.0, 0.06, life);
      size = uSize * mix(1.0 - uSizeVariance, 1.0 + uSizeVariance, r4) * mix(1.0, uBigScale, big) * env * born;
      seed = base;
      spin = r4 * TAU + age * uSpin * TAU * (r5.y - 0.5) * 2.0;
      tilt = r5.z * TAU + age * uTumble * TAU * (0.5 + r2);
    }

    // A disc flipping through the view is an ellipse: squash it along one
    // axis by how far it has turned, and let that axis turn with the spin.
    float squash = 0.18 + 0.82 * abs(cos(tilt));
    vec2 q = position.xy * vec2(1.0, squash);
    float cs = cos(spin);
    float sn = sin(spin);
    q = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs);

    vec4 mv = viewMatrix * vec4(center, 1.0);
    mv.xy += q * size;

    vUv = position.xy;
    vSeed = seed;
    vLife = life;
    vBig = big;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,yr=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uFill;         // the pale body of the flake
  uniform float uEdgeGlow;     // ... and the light along its lines
  uniform float uSoft;         // how soft the fill's edge is, flake radii
  uniform float uTwinkle;
  uniform float uTwinkleSpeed;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorBody;
  uniform vec3  uColorEdge;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vSeed;
  varying float vLife;
  varying float vBig;
  varying float vViewZ;

  ${P}
  ${F}
  ${or}

  void main() {
    vec2 p = vUv;
    if (dot(p, p) > 1.0) discard;

    float sd = snowflakeSDF(p * 1.04, vSeed);
    float fw = fwidth(sd);
    float fill = 1.0 - smoothstep(0.0, fw + uSoft, sd);
    float line = 1.0 - smoothstep(0.0, fw * 1.6 + 0.004, abs(sd));

    float env = smoothstep(0.0, 0.1, vLife) * (1.0 - smoothstep(0.6, 1.0, vLife));
    float tw = mix(1.0, 0.5 + 0.5 * sin(uTime * uTwinkleSpeed + vSeed * TAU), uTwinkle);

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    float depthFade = softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);

    float alpha = fill * 0.48 * uFill * env * uFade * depthFade;
    vec3 glow = uColorEdge * line * uEdgeGlow * tw * mix(0.54, 0.32, vBig) * uShaderIntensity * env * uFade * depthFade;
    if (alpha < 0.003 && max(glow.r, max(glow.g, glow.b)) < 0.003) discard;

    gl_FragColor = vec4((uColorBody * alpha + glow) * uGlobalGlow, alpha);
  }
`;function br(e){let t=new h({name:`GlacialLattice`,transparent:!0,depthWrite:!1,depthTest:!0,...sr,side:2,toneMapped:!1,uniforms:L({...e,uTrail:{value:90},uLife:{value:2.4},uHeadSpeed:{value:26},uLead:{value:-1.5},uRadius:{value:.8},uCarry:{value:.08},uFall:{value:.2},uSpread:{value:.5},uDrag:{value:1.2},uSize:{value:.16},uSizeVariance:{value:.4},uBig:{value:.18},uBigScale:{value:3},uSpin:{value:.15},uTumble:{value:.2},uBurstLife:{value:1.6},uBurstThrow:{value:6},uBurstDrag:{value:2},uImpact:{value:new v},uStopped:{value:0},uFade:{value:1},uFill:{value:.35},uEdgeGlow:{value:1.2},uSoft:{value:.03},uTwinkle:{value:.5},uTwinkleSpeed:{value:3},uSoftFade:{value:.3},uColorBody:{value:new _(.7,.86,1)},uColorEdge:{value:new _(.85,.96,1)}}),vertexShader:vr,fragmentShader:yr});return t.userData.sync=e=>{let n=T.glacial,r=T.global,i=t.uniforms;i.uTrail.value=e.trail,i.uHeadSpeed.value=e.headSpeed,i.uStopped.value=e.stopped,i.uImpact.value.copy(e.impact),i.uFade.value=e.fade,i.uLife.value=n.latticeLife*r.particleLifetime,i.uLead.value=n.latticeLead,i.uRadius.value=n.latticeRadius,i.uCarry.value=n.latticeCarry,i.uFall.value=n.latticeFall*r.particleSpeed,i.uSpread.value=n.latticeSpread*r.particleSpeed,i.uDrag.value=n.latticeDrag,i.uSize.value=n.latticeSize*r.particleSize,i.uSizeVariance.value=n.latticeSizeVariance*r.randomness,i.uBig.value=n.latticeBig,i.uBigScale.value=n.latticeBigScale,i.uSpin.value=n.latticeSpin*r.animationSpeed,i.uTumble.value=n.latticeTumble*r.animationSpeed,i.uBurstLife.value=n.latticeBurstLife*r.particleLifetime,i.uBurstThrow.value=n.latticeBurstThrow*r.particleSpeed*r.explosionIntensity,i.uBurstDrag.value=n.latticeBurstDrag,i.uFill.value=n.latticeFill*r.opacity,i.uEdgeGlow.value=n.latticeEdgeGlow,i.uSoft.value=n.latticeSoft,i.uTwinkle.value=n.latticeTwinkle*r.randomness,i.uTwinkleSpeed.value=n.latticeTwinkleSpeed*r.noiseSpeed,i.uSoftFade.value=n.latticeSoftFade,i.uColorBody.value.copy(j(n.colorLattice)),i.uColorEdge.value.copy(j(n.colorLatticeEdge))},t}var xr=`
#ifndef GLACIAL_SHARD_PLACE_INCLUDED
#define GLACIAL_SHARD_PLACE_INCLUDED
  uniform float uTrail;        // how many slots are the trail; the rest are the strike's shell
  uniform float uLife;
  uniform float uHeadSpeed;
  uniform float uLead;
  uniform float uRadius;
  uniform float uThrow;
  uniform float uForward;
  uniform float uSpread;
  uniform float uCarry;
  uniform float uDrag;
  uniform float uGravity;
  uniform float uSize;
  uniform float uSizeVariance;
  uniform float uSpin;
  uniform float uGrowIn;
  uniform float uShrinkOut;
  uniform float uBurstLife;
  uniform float uBurstThrow;
  uniform float uBurstDrag;
  uniform float uBurstSize;
  uniform vec3  uImpact;
  uniform float uStopped;
  uniform float uSalt;         // this draw's own rolls: two variants must not fly the same arcs

  /**
   * Resolve one shard: its centre, its size (0 when it is not there), its
   * life, a tumble axis and angle, and two rolls for the fragment.
   */
  void shardPlace(float idx, out vec3 center, out float size, out float life,
                  out vec3 spinAxis, out float spinAngle, out float rollA, out float rollB) {
    if (idx < uTrail + 0.5) {
      /* ---- struck off the crystal and left in the wake ---- */
      float period = max(uLife, 0.05);
      float phase = hash11(idx * 1.37 + uSeed * 0.31 + uSalt);
      float loop = uTime / period + phase;
      float generation = floor(loop);
      life = fract(loop);
      float age = life * period;

      float base = idx * 3.71 + generation * 17.13 + uSeed + uSalt;
      float r1 = hash11(base + 1.7);
      float r2 = hash11(base + 5.3);
      float r3 = hash11(base + 9.1);
      float r4 = hash11(base + 13.9);
      vec3  r5 = hash31(base + 21.7);

      float flightAge = max(age - uStopped, 0.0);
      float sBirth = uFront + uLead - flightAge * uHeadSpeed;
      float born = step(0.0, sBirth) * step(uStopped, age);
      float slip = (1.0 - uCarry) * uHeadSpeed * flightAge;
      float sNow = uFront + uLead - slip;

      vec3 tangent, side, up;
      glacialFrame(sNow, tangent, side, up);
      vec3 root = glacialSpine(sNow);

      float a = r1 * TAU;
      vec3 radial = side * cos(a) + up * sin(a);
      vec3 launch = normalize(tangent * uForward + radial * uSpread + 1e-5);
      float speed = uThrow * (0.35 + r2 * 1.3);
      float drag = max(uDrag, 0.001);
      float travel = speed * (1.0 - exp(-drag * age)) / drag;

      center = root + radial * uRadius * (0.15 + r3) + launch * travel
             - vec3(0.0, 0.5 * uGravity * age * age, 0.0);

      float grow = smoothstep(0.0, max(uGrowIn, 0.01), life);
      float die = 1.0 - smoothstep(uShrinkOut, 1.0, life);
      float roll = mix(1.0 - uSizeVariance, 1.0 + uSizeVariance, r4 * r4);
      size = uSize * roll * grow * die * born;

      spinAxis = normalize(r5 * 2.0 - 1.0 + vec3(1e-4));
      spinAngle = (0.4 + r2 * 1.4) * uSpin * TAU * age + r1 * TAU;
      rollA = r2;
      rollB = r3;
    } else {
      /* ---- the shell thrown on the strike ---- */
      float i = idx - uTrail - 1.0;
      float base = i * 5.13 + uSeed + 53.0 + uSalt;
      float r1 = hash11(base + 1.7);
      float r2 = hash11(base + 5.3);
      float r3 = hash11(base + 9.1);
      float r4 = hash11(base + 13.9);
      vec3  r5 = hash31(base + 21.7);

      float age = max(uStopped - r1 * 0.05, 0.0);
      float period = max(uBurstLife, 0.05);
      life = age / period;
      float born = step(0.0001, uStopped) * step(life, 1.0);

      vec3 dir = normalize(r5 * 2.0 - 1.0 + uDir * 0.3 + vec3(1e-4));
      float speed = uBurstThrow * (0.3 + r2 * 1.2);
      float drag = max(uBurstDrag, 0.001);
      float travel = speed * (1.0 - exp(-drag * age)) / drag;

      center = uImpact + dir * travel - vec3(0.0, 0.5 * uGravity * age * age, 0.0);

      float env = smoothstep(0.0, 0.05, life) * (1.0 - smoothstep(0.5, 1.0, life));
      size = uBurstSize * mix(1.0 - uSizeVariance, 1.0 + uSizeVariance, r4 * r4) * env * born;

      spinAxis = normalize(r5.zxy * 2.0 - 1.0 + vec3(1e-4));
      spinAngle = (0.6 + r2 * 1.6) * uSpin * TAU * age + r3 * TAU;
      rollA = r2;
      rollB = r3;
    }
  }
#endif
`;function Sr(){return{uTrail:{value:120},uLife:{value:1.8},uHeadSpeed:{value:26},uLead:{value:-1.4},uRadius:{value:.5},uThrow:{value:2},uForward:{value:.2},uSpread:{value:.9},uCarry:{value:.35},uDrag:{value:1},uGravity:{value:1.5},uSize:{value:.11},uSizeVariance:{value:.6},uSpin:{value:.8},uGrowIn:{value:.06},uShrinkOut:{value:.65},uBurstLife:{value:1.4},uBurstThrow:{value:11},uBurstDrag:{value:2},uBurstSize:{value:.14},uImpact:{value:new v},uStopped:{value:0},uSalt:{value:0}}}function Cr(e,t){let n=T.glacial,r=T.global;e.uTrail.value=t.trail,e.uHeadSpeed.value=t.headSpeed,e.uStopped.value=t.stopped,e.uImpact.value.copy(t.impact),e.uLife.value=n.shardLife*r.particleLifetime,e.uLead.value=n.shardLead,e.uRadius.value=n.shardRadius,e.uThrow.value=n.shardThrow*r.particleSpeed,e.uForward.value=n.shardForward,e.uSpread.value=n.shardSpread,e.uCarry.value=n.shardCarry,e.uDrag.value=n.shardDrag,e.uGravity.value=n.shardGravity,e.uSize.value=n.shardSize*r.particleSize,e.uSizeVariance.value=n.shardSizeVariance*r.randomness,e.uSpin.value=n.shardSpin*r.animationSpeed,e.uGrowIn.value=n.shardGrowIn,e.uShrinkOut.value=n.shardShrinkOut,e.uBurstLife.value=n.shardBurstLife*r.particleLifetime,e.uBurstThrow.value=n.shardBurstThrow*r.particleSpeed*r.explosionIntensity,e.uBurstDrag.value=n.shardBurstDrag,e.uBurstSize.value=n.shardBurstSize*r.particleSize}var wr=`
  #define TAU 6.283185307179586

  attribute float aShard;
  attribute vec3  aBary;
  attribute float aFacing;

  uniform float uTime;
  uniform float uLong;         // how slender the slenderest shard is
  uniform float uFade;

  varying vec3  vBary;
  varying vec3  vNormal;
  varying vec3  vWorld;
  varying float vAxis;
  varying float vLife;
  varying float vRoll;
  varying float vViewZ;

  ${P}
  ${Qn}
  ${nr}
  ${xr}

  void main() {
    vec3 center;
    float size, life, spinAngle, rollA, rollB;
    vec3 spinAxis;
    shardPlace(aShard, center, size, life, spinAxis, spinAngle, rollA, rollB);
    size *= uFade;

    float slender = rollB;
    vec3 scale = vec3(size * mix(1.0, 0.65, slender), size * mix(1.0, uLong, slender), size * mix(1.0, 0.65, slender));
    mat3 rot = rotationAbout(spinAxis, spinAngle);

    vec3 world = center + rot * (position * scale);
    vec3 worldNormal = normalize(rot * (normal / max(scale, vec3(1e-5))));

    vBary = aBary;
    vNormal = worldNormal;
    vWorld = world;
    vAxis = position.y;
    vLife = life;
    vRoll = rollA;

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Tr=`
  uniform float uTime;
  uniform float uBands;
  uniform float uPosterize;
  uniform float uTip;          // light through the two points
  uniform float uTipStart;
  uniform float uBack;         // light through the shadow side
  uniform float uBackPower;
  uniform float uTwinkle;
  uniform float uTwinkleSpeed;
  uniform float uFlash;        // white the instant it is struck off
  uniform float uFlashLife;
  uniform float uIntensity;
  uniform float uRolloff;
  uniform float uSoftFade;
  uniform float uFade;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec3  vBary;
  varying vec3  vNormal;
  varying vec3  vWorld;
  varying float vAxis;
  varying float vLife;
  varying float vRoll;
  varying float vViewZ;

  ${P}
  ${F}
  ${rr}

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 K = glacialKey(V);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);

    /* ---- flat facets, stepped: a splinter is a small solid ---- */
    float lambert = dot(N, K) * 0.5 + 0.5;
    float steps = max(uBands, 1.0);
    float banded = floor(lambert * steps + 0.5) / steps;
    float lit = mix(lambert, banded, uPosterize);

    vec3 color = mix(uColorDeep, uColorIce, smoothstep(0.3, 0.66, lit));
    color = mix(color, uColorFrost, smoothstep(0.68, 0.99, lit) * 0.8);

    /* ---- light through the thin side and the two points ---- */
    float back = pow(clamp(dot(-N, K), 0.0, 1.0), max(uBackPower, 0.1));
    color += uColorGlow * back * uBack;
    float tip = smoothstep(uTipStart, 1.0, abs(vAxis));
    color += uColorGlow * tip * uTip;

    color *= uIntensity * uShaderIntensity;
    color /= 1.0 + color * uRolloff;

    /* ---- the light on it ---- */
    float fres = glacialFresnel(NdotV, uRimPower);
    color += glacialEnv(reflect(-V, N)) * fres * 0.6;
    color += glacialRim(NdotV) * uColorFrost;
    color += uColorFrost * glacialEdge(vBary) * uEdge;
    // A glint that blinks per facet as the shard turns.
    float twinkle = snoise01(N * 6.0 + vec3(vRoll * 30.0, uTime * uTwinkleSpeed, 0.0));
    color += glacialSpecular(N, V, K) * mix(1.0, smoothstep(0.35, 0.95, twinkle), uTwinkle);

    float flash = pow(1.0 - clamp(vLife / max(uFlashLife, 0.01), 0.0, 1.0), 3.0);
    color = mix(color, uColorFrost, clamp(flash * uFlash, 0.0, 1.0));

    // Never fades - it shrinks - so alpha is flat and the depth buffer sorts
    // the field against itself.
    float alpha = uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.02) discard;

    gl_FragColor = vec4(color * uGlobalGlow, alpha);
  }
`;function Er(e,t,n=0){let r=new h({name:`GlacialShard`,transparent:!0,depthWrite:!0,depthTest:!0,blending:1,side:0,toneMapped:!1,uniforms:L({...e,...t,...Sr(),uLong:{value:2.2},uFade:{value:1},uBands:{value:3},uPosterize:{value:.7},uTip:{value:.6},uTipStart:{value:.5},uBack:{value:.5},uBackPower:{value:2},uTwinkle:{value:.7},uTwinkleSpeed:{value:1.5},uFlash:{value:.8},uFlashLife:{value:.12},uIntensity:{value:1},uRolloff:{value:.5},uSoftFade:{value:.2}}),vertexShader:wr,fragmentShader:Tr});return r.uniforms.uSalt.value=n,r.userData.sync=e=>{let t=T.glacial,n=T.global,i=r.uniforms;Cr(i,e),i.uFade.value=e.fade,i.uLong.value=t.shardLong,i.uBands.value=t.shardBands,i.uPosterize.value=t.shardPosterize,i.uTip.value=t.shardTip,i.uTipStart.value=t.shardTipStart,i.uBack.value=t.shardBack,i.uBackPower.value=t.shardBackPower,i.uTwinkle.value=t.shardTwinkle*n.randomness,i.uTwinkleSpeed.value=t.shardTwinkleSpeed*n.noiseSpeed,i.uFlash.value=t.shardFlash,i.uFlashLife.value=t.shardFlashLife,i.uIntensity.value=t.shardIntensity,i.uRolloff.value=t.shardRolloff,i.uSoftFade.value=t.shardSoftFade,ar(i)},r}var Dr=`
  #define TAU 6.283185307179586

  attribute float aSprite;

  uniform float uTime;
  uniform float uGlintSize;    // x the shard's size
  uniform float uGlintChance;  // how often a facet catches the key
  uniform float uGlintSpeed;
  uniform float uFade;

  varying vec2  vUv;
  varying float vSeed;
  varying float vBright;
  varying float vViewZ;

  ${P}
  ${Qn}
  ${xr}

  void main() {
    vec3 center;
    float size, life, spinAngle, rollA, rollB;
    vec3 spinAxis;
    shardPlace(aSprite, center, size, life, spinAxis, spinAngle, rollA, rollB);

    // A facet catches the key when the shard has turned onto it: rare, sharp
    // and brief, keyed off the same tumble the shard is making.
    float catchLight = snoise01(vec3(spinAngle * 0.35, aSprite * 0.71, uTime * uGlintSpeed + rollB * 9.0));
    float bright = pow(smoothstep(1.0 - uGlintChance, 1.0, catchLight), 2.0);
    bright *= smoothstep(0.02, 0.15, life) * (1.0 - smoothstep(0.6, 0.95, life));

    float quad = size * uGlintSize * (0.6 + bright * 0.8) * uFade * step(0.001, bright);

    float spin = rollA * TAU;
    float cs = cos(spin);
    float sn = sin(spin);
    vec2 q = vec2(position.x * cs - position.y * sn, position.x * sn + position.y * cs);

    vec4 mv = viewMatrix * vec4(center, 1.0);
    // A hair toward the eye, so it draws over the shard that threw it.
    mv.z += 0.03;
    mv.xy += q * quad;

    vUv = position.xy;
    vSeed = aSprite * 1.3 + rollA;
    vBright = bright;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Or=`
  uniform float uCoreTight;
  uniform float uRays;
  uniform float uRaySharp;
  uniform float uIntensity;
  uniform float uSoftFade;
  uniform float uFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorRays;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vSeed;
  varying float vBright;
  varying float vViewZ;

  ${F}

  void main() {
    vec2 p = vUv;
    float d = length(p);
    float core = exp(-d * d * uCoreTight);
    float rx = pow(max(1.0 - abs(p.x), 0.0), 2.0) * exp(-abs(p.y) * uRaySharp);
    float ry = pow(max(1.0 - abs(p.y), 0.0), 2.0) * exp(-abs(p.x) * uRaySharp);
    float energy = (core + (rx + ry) * uRays) * vBright;
    if (energy < 0.003) discard;

    vec3 color = mix(uColorRays, uColorCore, clamp(core * 1.5, 0.0, 1.0));
    color *= energy * uIntensity * uShaderIntensity;

    float alpha = clamp(energy, 0.0, 1.0) * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    color /= 1.0 + color * 0.65;
    gl_FragColor = vec4(color, alpha);
  }
`;function kr(e,t=0){let n=new h({name:`GlacialGlint`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({...e,...Sr(),uGlintSize:{value:4},uGlintChance:{value:.3},uGlintSpeed:{value:2},uFade:{value:1},uCoreTight:{value:12},uRays:{value:1},uRaySharp:{value:16},uIntensity:{value:2.2},uSoftFade:{value:.15},uColorCore:{value:new _(1,1,1)},uColorRays:{value:new _(.75,.92,1)}}),vertexShader:Dr,fragmentShader:Or});return n.uniforms.uSalt.value=t,n.userData.sync=e=>{let t=T.glacial,r=T.global,i=n.uniforms;Cr(i,e),i.uFade.value=e.fade,i.uGlintSize.value=t.glintSize,i.uGlintChance.value=t.glintChance,i.uGlintSpeed.value=t.glintSpeed*r.noiseSpeed,i.uCoreTight.value=t.glintCoreTight,i.uRays.value=t.glintRays,i.uRaySharp.value=t.glintRaySharp,i.uIntensity.value=t.glintIntensity,i.uSoftFade.value=t.glintSoftFade,i.uColorCore.value.copy(j(t.colorGlintCore)),i.uColorRays.value.copy(j(t.colorGlint))},n}var Ar=`
  uniform float uWidth;
  uniform vec3  uHeading;

  varying vec2 vUv;
  varying vec2 vDirView;

  void main() {
    vUv = uv;

    // Which way forward is on screen: the bow wave stands ahead of the nose.
    vec2 dv = (viewMatrix * vec4(uHeading, 0.0)).xy;
    vDirView = length(dv) > 1e-4 ? normalize(dv) : vec2(0.0, 1.0);

    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * uWidth;
    gl_Position = projectionMatrix * mv;
  }
`,jr=`
  uniform float uTime;
  uniform float uSeedLocal;
  uniform float uLens;         // the glass ball: the frame pulled in toward the crystal
  uniform float uLensSize;     // its radius, x the quad
  uniform float uLensPower;
  uniform float uBow;          // the wave standing ahead of the nose
  uniform float uBowRadius;
  uniform float uBowWidth;
  uniform float uRing;         // the rings it sheds
  uniform float uRingRate;
  uniform float uRingWidth;
  uniform float uBurst;        // 0..1 - how much of the strike's ring is left
  uniform float uBurstFront;   // 0..1 - where that ring has got to
  uniform float uBurstWidth;
  uniform float uStrength;
  uniform float uFade;
  uniform float uShaderIntensity;

  varying vec2 vUv;
  varying vec2 vDirView;

  ${P}

  void main() {
    vec2 c = (vUv - 0.5) * 2.0;
    float d = length(c);
    if (d > 1.0) discard;
    float edge = 1.0 - smoothstep(0.72, 1.0, d);
    vec2 radial = d > 1e-4 ? c / d : vec2(0.0, 1.0);

    /* --- the glass ball --- */
    // A sphere bends the frame in toward its centre, harder toward its rim.
    float inside = 1.0 - smoothstep(0.0, max(uLensSize, 0.01), d);
    float lens = pow(inside, max(uLensPower, 0.2)) * (d / max(uLensSize, 0.01));
    lens *= uLens;

    /* --- the bow wave ahead of the nose --- */
    float ahead = dot(radial, vDirView);
    float bd = d - uBowRadius;
    float bow = exp(-(bd * bd) / max(1e-4, uBowWidth * uBowWidth)) * smoothstep(-0.2, 0.7, ahead) * uBow;

    /* --- the rings it sheds --- */
    float front = fract(uTime * uRingRate + uSeedLocal);
    float rd = d - front;
    float ring = exp(-(rd * rd) / max(1e-4, uRingWidth * uRingWidth)) * (1.0 - front) * uRing;

    /* --- and the one the strike fires --- */
    float sd = d - uBurstFront;
    float burst = uBurst * exp(-(sd * sd) / max(1e-4, uBurstWidth * uBurstWidth));

    vec2 offset = (-radial * lens + radial * (bow + ring * sin(rd * 12.0))) * uFade + radial * burst * sin(sd * 9.0);
    offset = clamp(offset, vec2(-1.0), vec2(1.0));

    // The ball of glass goes with the crystal; the ring it fired does not.
    float mask = clamp((lens + bow + ring) * uFade + burst, 0.0, 1.0) * edge;
    if (mask < 0.003) discard;

    gl_FragColor = vec4(offset * 0.5 + 0.5, uStrength * uShaderIntensity, mask);
  }
`;function Mr(){let e=new h({name:`GlacialWarp`,transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:L({uWidth:{value:4},uHeading:{value:new v(0,0,1)},uSeedLocal:{value:0},uLens:{value:.7},uLensSize:{value:.45},uLensPower:{value:1.4},uBow:{value:.5},uBowRadius:{value:.55},uBowWidth:{value:.08},uRing:{value:.35},uRingRate:{value:1.4},uRingWidth:{value:.1},uBurst:{value:0},uBurstFront:{value:0},uBurstWidth:{value:.2},uStrength:{value:1},uFade:{value:1}}),vertexShader:Ar,fragmentShader:jr});return e.userData.sync=t=>{let n=T.glacial,r=T.global,i=e.uniforms;i.uHeading.value.copy(t.heading),i.uWidth.value=t.size,i.uSeedLocal.value=t.seed,i.uBurst.value=t.burst,i.uBurstFront.value=t.burstFront,i.uFade.value=t.fade,i.uLens.value=n.warpLens,i.uLensSize.value=n.warpLensSize,i.uLensPower.value=n.warpLensPower,i.uBow.value=n.warpBow,i.uBowRadius.value=n.warpBowRadius,i.uBowWidth.value=n.warpBowWidth,i.uRing.value=n.warpRing,i.uRingRate.value=n.warpRingRate*r.animationSpeed,i.uRingWidth.value=n.warpRingWidth,i.uBurstWidth.value=n.warpBurstWidth,i.uStrength.value=n.warpStrength*r.distortion},e}var Nr=800,Pr=240,Fr=8,Ir=200,Lr=140,Rr=200,zr=160,Br=112,Vr=new v,Hr=new v(0,1,0),Ur=class extends He{constructor(e){super(`glacial`,e)}createShaders(){this.spine=$n(),this.ice=dr(),this._path={origin:new v,dir:new v(0,0,1),side:new v(1,0,0),seed:0},this.coreGeometry=Un({sides:7,jitter:.3,satellites:3,seed:3}),this.coreInsideMaterial=ur(this.spine,this.ice,!0),this.coreMaterial=ur(this.spine,this.ice,!1),this.coreInsideMesh=this._addMesh(this.coreGeometry,this.coreInsideMaterial,8,M.VFX),this.coreMesh=this._addMesh(this.coreGeometry,this.coreMaterial,9,M.VFX),this.gemGeometry=Xn({sides:6,top:1.1,bottom:.7,jitter:.3,seed:3,capacity:361}),this.splinterGeometry=Xn({sides:4,top:1.9,bottom:.9,jitter:.4,seed:17,capacity:361}),this.gemMaterial=Er(this.spine,this.ice,0),this.splinterMaterial=Er(this.spine,this.ice,1e3),this.gemMesh=this._addMesh(this.gemGeometry,this.gemMaterial,10,M.VFX),this.splinterMesh=this._addMesh(this.splinterGeometry,this.splinterMaterial,10,M.VFX),this.gemGlintGeometry=Wn(361,0),this.splinterGlintGeometry=Wn(361,0),this.gemGlintMaterial=kr(this.spine,0),this.splinterGlintMaterial=kr(this.spine,1e3),this.silkGeometry=Ye(Br,Fr),this.silkMaterial=_r(this.spine),this.silkMesh=this._addMesh(this.silkGeometry,this.silkMaterial,11,M.VFX),this.vaporGeometry=Wn(1041,0),this.vaporMaterial=mr(this.spine),this.vaporMesh=this._addMesh(this.vaporGeometry,this.vaporMaterial,12,M.VFX),this.latticeGeometry=Wn(341,0),this.latticeMaterial=br(this.spine),this.latticeMesh=this._addMesh(this.latticeGeometry,this.latticeMaterial,13,M.VFX),this.gemGlintMesh=this._addMesh(this.gemGlintGeometry,this.gemGlintMaterial,14,M.VFX),this.splinterGlintMesh=this._addMesh(this.splinterGlintGeometry,this.splinterGlintMaterial,14,M.VFX),this.warpGeometry=new ce(1,1),this.warpMaterial=Mr(),this.warpMesh=new l(this.warpGeometry,this.warpMaterial),this.warpMesh.frustumCulled=!1,this.warpMesh.layers.set(M.DISTORTION),this.group.add(this.warpMesh),this._seed=0,this._burstTime=-1,this._impact=new v,this._vaporTrail=1,this._vaporBurst=1,this._silkCount=1,this._latticeTrail=1,this._latticeBurst=1,this._gemTrail=1,this._splinterTrail=1,this._shardBurst=1,this._wakeLight=null,this._coreState={burst:0,burstTime:0,grow:1,fade:1,seed:0},this._vaporState={trail:1,headSpeed:0,stopped:0,impact:this._impact,fade:1},this._silkState={strands:1,span:1,fade:1},this._latticeState={trail:1,headSpeed:0,stopped:0,impact:this._impact,fade:1},this._gemState={trail:1,headSpeed:0,stopped:0,impact:this._impact,fade:1},this._splinterState={trail:1,headSpeed:0,stopped:0,impact:this._impact,fade:1},this._warpState={heading:new v(0,0,1),size:4,seed:0,burst:0,burstFront:0,fade:1}}_addMesh(e,t,n,r){let i=new l(e,t);return i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.layers.set(r),i.renderOrder=n,this.group.add(i),i}get instanceCount(){return 2+this._vaporTrail+this._vaporBurst+this._silkCount+this._latticeTrail+this._latticeBurst+(this._gemTrail+this._splinterTrail+this._shardBurst*2)*2}get impactDuration(){return Math.max(.05,T.glacial.burstTime*T.global.lifetime)}get fadeDuration(){return Math.max(.05,T.glacial.fadeTime*T.global.lifetime)}lightShimmer(){let e=T.glacial,t=this.age*e.lightShimmerSpeed;return 1-e.lightShimmer*.5*(1-Math.sin(t*1.3)*Math.sin(t*2.1+.7))}get travelSpeed(){return T.glacial.speed*T.global.speed}_nosePoint(e){return tr(this._path,this.front+T.glacial.coreLead,e)}_corePoint(e){let t=T.glacial;return tr(this._path,this.front+t.coreLead-t.coreLength*.45,e)}_wakePoint(e){let t=Math.max(0,this.front-T.glacial.wakeLightBack);return tr(this._path,t,e)}onSpawn(){this._seed=Math.random()*100,this._burstTime=-1,this._path.origin.copy(this.origin),this._path.dir.copy(this.direction),this._path.side.crossVectors(Hr,this.direction).normalize(),this._path.seed=this._seed,this._wakeLight=this.ctx.lights.acquire(),this._syncUniforms(0,1),this.lightBoost=T.glacial.lightIntensity*.4*T.global.explosionIntensity}_syncUniforms(e,t){let n=T.glacial,r=T.global;er(this.spine,this._path,this.front);let i=Math.max(0,this._burstTime),a=A.outCubic(E(this.age/Math.max(.02,n.growTime))),o=this._coreState;o.burst=e,o.burstTime=i,o.grow=a,o.fade=t,o.seed=this._seed,this.coreInsideMaterial.userData.sync(o),this.coreMaterial.userData.sync(o),this._vaporTrail=Math.max(1,Math.min(Nr,Math.round(n.vaporCount*r.particleCount))),this._vaporBurst=Math.max(1,Math.min(Pr,Math.round(n.vaporBurst*r.particleCount))),this.vaporGeometry.instanceCount=1+this._vaporTrail+this._vaporBurst;let s=this._vaporState;s.trail=this._vaporTrail,s.headSpeed=this.travelSpeed,s.stopped=i,s.fade=t,this.vaporMaterial.userData.sync(s),this._silkCount=Math.max(1,Math.min(Fr,Math.round(n.silks))),this.silkGeometry.instanceCount=this._silkCount;let c=this._silkState;c.strands=this._silkCount,c.span=Math.max(.5,Math.min(n.silkSpan,this.front+n.silkLead+.5)),c.fade=t*(1-A.inOutQuad(E(e*1.4))),this.silkMaterial.userData.sync(c),this._latticeTrail=Math.max(1,Math.min(Ir,Math.round(n.latticeCount*r.particleCount))),this._latticeBurst=Math.max(1,Math.min(Lr,Math.round(n.latticeBurst*r.particleCount))),this.latticeGeometry.instanceCount=1+this._latticeTrail+this._latticeBurst;let l=this._latticeState;l.trail=this._latticeTrail,l.headSpeed=this.travelSpeed,l.stopped=i,l.fade=t,this.latticeMaterial.userData.sync(l);let u=Math.max(1,Math.min(Rr,Math.round(n.shardCount*r.particleCount)));this._splinterTrail=Math.max(1,Math.min(Rr,Math.round(u*n.shardSplinters))),this._gemTrail=u,this._shardBurst=Math.max(1,Math.min(zr,Math.round(n.shardBurst*r.particleCount*.5))),this.gemGeometry.instanceCount=1+this._gemTrail+this._shardBurst,this.gemGlintGeometry.instanceCount=this.gemGeometry.instanceCount,this.splinterGeometry.instanceCount=1+this._splinterTrail+this._shardBurst,this.splinterGlintGeometry.instanceCount=this.splinterGeometry.instanceCount;let d=this._gemState;d.trail=this._gemTrail,d.headSpeed=this.travelSpeed,d.stopped=i,d.fade=t,this.gemMaterial.userData.sync(d),this.gemGlintMaterial.userData.sync(d);let f=this._splinterState;f.trail=this._splinterTrail,f.headSpeed=this.travelSpeed,f.stopped=i,f.fade=t,this.splinterMaterial.userData.sync(f),this.splinterGlintMaterial.userData.sync(f);let p=this._warpState;if(p.heading.copy(this.direction),p.size=n.warpSize*(1+e*n.warpBurstSize*r.explosionIntensity),p.seed=this._seed,this._burstTime>=0){let e=Math.max(.05,n.warpBurstLife);p.burst=n.warpBurst*Math.max(0,1-this._burstTime/e),p.burstFront=E(this._burstTime*n.warpBurstSpeed/Math.max(.01,p.size))}else p.burst=0,p.burstFront=0;p.fade=t*(1-A.outQuad(E(e*1.5))),this.warpMaterial.userData.sync(p),this._corePoint(this.warpMesh.position)}_updateWakeLight(e,t){if(!this._wakeLight)return;let n=T.glacial,r=this.age*n.wakeBreathSpeed,i=1-n.wakeBreath*.5*(1-Math.sin(r*1.3)*Math.sin(r*.7+1.9));this._wakePoint(Vr),this.ctx.lights.set(this._wakeLight,Vr,j(n.wakeLightColor),n.wakeLightIntensity*t*i,n.wakeLightRadius,e)}onTravel(e){let t=T.glacial,n=T.global;this._syncUniforms(0,1),this._corePoint(this.position),this._updateWakeLight(e,1),this.ctx.shake.rumble(t.rumble*n.cameraShake,e)}onImpact(){let e=T.glacial,t=T.global;this._burstTime=0,this._nosePoint(this._impact),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),24),this.lightBoost=e.lightIntensity*1.2*t.explosionIntensity}onFade(e,t){let n=T.glacial;this._burstTime>=0&&(this._burstTime+=e);let r=E(t),i=t>1?1-A.inQuad(E(t-1)):1;this._syncUniforms(r,i),this._corePoint(this.position),this._updateWakeLight(e,Math.max(0,1-r*1.2)*i),t<=1&&this.ctx.shake.rumble(n.burnShake*T.global.cameraShake,e)}onDestroy(){this._burstTime=-1,this._vaporTrail=1,this._vaporBurst=1,this._silkCount=1,this._latticeTrail=1,this._latticeBurst=1,this._gemTrail=1,this._splinterTrail=1,this._shardBurst=1,this.vaporGeometry.instanceCount=1,this.silkGeometry.instanceCount=1,this.latticeGeometry.instanceCount=1,this.gemGeometry.instanceCount=1,this.splinterGeometry.instanceCount=1,this.gemGlintGeometry.instanceCount=1,this.splinterGlintGeometry.instanceCount=1;for(let e of[this.coreInsideMaterial,this.coreMaterial])e.uniforms.uFade.value=0,e.uniforms.uGrow.value=0,e.uniforms.uBurst.value=0,e.uniforms.uBurstTime.value=0;for(let e of[this.vaporMaterial,this.latticeMaterial,this.gemMaterial,this.splinterMaterial,this.gemGlintMaterial,this.splinterGlintMaterial])e.uniforms.uFade.value=0,e.uniforms.uStopped.value=0;this.silkMaterial.uniforms.uFade.value=0,this.warpMaterial.uniforms.uFade.value=0,this.warpMaterial.uniforms.uBurst.value=0,this.ctx.lights.release(this._wakeLight),this._wakeLight=null}dispose(){this.coreGeometry.dispose(),this.coreInsideMaterial.dispose(),this.coreMaterial.dispose(),this.gemGeometry.dispose(),this.splinterGeometry.dispose(),this.gemMaterial.dispose(),this.splinterMaterial.dispose(),this.gemGlintGeometry.dispose(),this.splinterGlintGeometry.dispose(),this.gemGlintMaterial.dispose(),this.splinterGlintMaterial.dispose(),this.silkGeometry.dispose(),this.silkMaterial.dispose(),this.vaporGeometry.dispose(),this.vaporMaterial.dispose(),this.latticeGeometry.dispose(),this.latticeMaterial.dispose(),this.warpGeometry.dispose(),this.warpMaterial.dispose(),super.dispose()}},Wr=new f(new v,1e4);function Gr(e,t,n,r=!1){let i=new Float32Array(e*t*3),a=0;for(let r=0;r<e;r++)for(let e=0;e<t;e++){let[t,o]=n(r,e);i[a++]=t,i[a++]=o,i[a++]=0}let o=(e-1)*(t-1),s=new Uint16Array(o*6),c=0;for(let n=0;n<e-1;n++)for(let e=0;e<t-1;e++){let i=n*t+e,a=i+t;r?(s[c++]=i,s[c++]=i+1,s[c++]=a,s[c++]=a,s[c++]=i+1,s[c++]=a+1):(s[c++]=i,s[c++]=a,s[c++]=i+1,s[c++]=a,s[c++]=a+1,s[c++]=i+1)}return{positions:i,indices:s}}function Kr(e,t,n){let r=new ge;r.setAttribute(`position`,new C(e.positions,3)),r.setIndex(new C(e.indices,1));let i=new Float32Array(t);for(let e=0;e<t;e++)i[e]=e;return r.setAttribute(n,new se(i,1)),r.instanceCount=t,r.boundingSphere=Wr,r}function qr({lances:e=6,nodes:t=40,sides:n=12}={}){let r=Math.max(2,Math.round(t)),i=Math.max(3,Math.round(n));return Kr(Gr(r,i+1,(e,t)=>[e/(r-1),t/i]),Math.max(1,Math.round(e)),`aLance`)}var Jr=`
  varying vec2  vUv;
  varying float vViewZ;

  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Yr=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uGrown;
  uniform float uFront;
  uniform float uFade;
  uniform float uSeed;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uPulse;
  uniform float uCharge;

  uniform float uRailWidth;
  uniform float uRailOuter;
  uniform float uRailTwin;
  uniform float uRailInner;
  uniform float uRailMid;
  uniform float uRailHub;
  uniform float uRailGlow;
  uniform float uSpin;

  uniform float uGlyphs;
  uniform float uGlyphBand;
  uniform float uGlyphSeat;
  uniform float uGlyphWeight;
  uniform float uGlyphStrokes;
  uniform float uGlyphSweep;
  uniform float uGlyphSweepSpeed;
  uniform float uGlyphSweepWidth;
  uniform float uGlyphFlicker;
  uniform float uGlyphGlow;

  uniform float uStar;
  uniform float uStarWidth;
  uniform float uStarSpin;
  uniform float uHex;
  uniform float uOrbits;
  uniform float uOrbitRadius;
  uniform float uSpokes;
  uniform float uSpokeWidth;
  uniform float uSpokeGlow;
  uniform float uTicks;
  uniform float uTickCount;
  uniform float uTickWidth;
  uniform float uTickLength;

  uniform float uWash;
  uniform float uWashFalloff;
  uniform float uGrain;
  uniform float uGrainScale;

  uniform vec3  uColorLine;
  uniform vec3  uColorCore;
  uniform vec3  uColorGlyph;
  uniform vec3  uColorWash;
  uniform vec3  uColorFront;

  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vViewZ;

  ${P}
  ${F}

  #define RTAU 6.283185307179586
  #define RPI  3.141592653589793

  /**
   * A band around a circle, antialiased and energy conserving: the width is
   * floored at the pixel footprint and the brightness scaled back by however
   * far it had to open, so a rail seen edge-on gets wider and dimmer instead of
   * breaking into sparks.
   */
  float rail(float r, float radius, float width, float aa) {
    float w = max(width, aa);
    return (1.0 - smoothstep(0.0, w, abs(r - radius))) * (width / w);
  }

  /** A line of a given width, from a signed distance. Same energy rule. */
  float stroke(float d, float width, float aa) {
    float w = max(width, aa);
    return (1.0 - smoothstep(0.0, w, abs(d))) * (width / w);
  }

  /** Distance to the outline of a regular n-gon of apothem a, in polar. */
  float polygonEdge(float r, float ang, float sides, float apothem, float rot) {
    float sector = RTAU / max(sides, 3.0);
    float a = mod(ang - rot + sector * 0.5, sector) - sector * 0.5;
    return abs(r * cos(a) - apothem);
  }

  /** Distance from p to the segment ab. */
  float segment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    return length(pa - ba * h);
  }

  /**
   * One generated glyph in a cell running -0.5..0.5 on both axes: a subset of
   * a nine-stroke alphabet, each stroke kept or dropped on its own hash of the
   * cell's id. Angular where the growth's script was round — these are cut,
   * not grown — so the bowl is dropped and a second pair of diagonals added.
   */
  float glyph(vec2 p, float id, float weight) {
    float keep = clamp(uGlyphStrokes, 0.0, 1.0);
    float d = 1e3;

    if (hash11(id * 1.7 + 0.11) < keep + 0.25) d = min(d, segment(p, vec2(0.0, -0.42), vec2(0.0, 0.42)));
    if (hash11(id * 2.3 + 0.27) < keep) d = min(d, segment(p, vec2(-0.3, -0.36), vec2(-0.3, 0.18)));
    if (hash11(id * 3.1 + 0.43) < keep) d = min(d, segment(p, vec2(0.3, -0.18), vec2(0.3, 0.36)));
    if (hash11(id * 4.7 + 0.59) < keep) d = min(d, segment(p, vec2(-0.32, 0.26), vec2(0.32, 0.26)));
    if (hash11(id * 5.3 + 0.71) < keep) d = min(d, segment(p, vec2(-0.32, -0.26), vec2(0.32, -0.26)));
    if (hash11(id * 6.1 + 0.83) < keep) d = min(d, segment(p, vec2(-0.3, -0.3), vec2(0.0, 0.05)));
    if (hash11(id * 7.9 + 0.97) < keep) d = min(d, segment(p, vec2(0.3, 0.3), vec2(0.0, -0.05)));
    if (hash11(id * 8.3 + 1.13) < keep) d = min(d, segment(p, vec2(-0.28, 0.34), vec2(0.08, 0.0)));
    if (hash11(id * 9.7 + 1.31) < keep * 0.8) d = min(d, segment(p, vec2(0.28, -0.34), vec2(-0.08, 0.0)));

    return 1.0 - smoothstep(weight * 0.5, weight, d);
  }

  void main() {
    // Metres from the centre. Everything below is in metres.
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float r = length(p);
    float ang = atan(p.y, p.x);

    float aa = fwidth(r) + 1e-4;
    float footprint = max(fwidth(p.x), fwidth(p.y));
    float detail = 1.0 - smoothstep(0.02, 0.16, footprint);

    float outer = uRadius * uRailOuter;
    if (r > outer + aa * 6.0 + 0.5) discard;

    // Cut out of the floor as the front races to the boundary.
    float open = 1.0 - smoothstep(uGrown - 0.3, uGrown + 0.12, r);
    if (open < 0.002) discard;

    float beat = 1.0 + uPulse + uCharge * 0.6;
    float spin = uTime * uSpin * RTAU;

    /* ---- the rails ---- */
    float lines = 0.0;
    lines += rail(r, outer, uRailWidth, aa) * uRailGlow;
    lines += rail(r, uRadius * uRailTwin, uRailWidth * 0.6, aa) * uRailGlow * 0.8;
    lines += rail(r, uRadius * uRailInner, uRailWidth * 1.4, aa) * uRailGlow;
    lines += rail(r, uRadius * uRailMid, uRailWidth * 0.8, aa) * uRailGlow * 0.85;
    lines += rail(r, uRadius * uRailHub, uRailWidth * 1.1, aa) * uRailGlow;

    /* ---- graduations on the outer rail ---- */
    float tickPhase = fract((ang + spin) / RTAU * max(uTickCount, 1.0));
    float tickMask = 1.0 - smoothstep(uTickWidth * 0.5, uTickWidth, abs(tickPhase - 0.5) * 2.0);
    float tickBand = rail(r, outer - uRadius * uTickLength * 0.5, uRadius * uTickLength * 0.5, aa);
    lines += tickMask * tickBand * uTicks * detail;

    /* ---- the spokes, hub to inner rail ---- */
    {
      float sides = max(floor(uSpokes), 1.0);
      float sector = RTAU / sides;
      // Offset half a sector off the star's points, so the spokes run between
      // them rather than through them.
      float a = mod(ang - spin + sector * 0.5, sector) - sector * 0.5;
      float d = abs(sin(a)) * r;
      float span = smoothstep(uRadius * uRailHub, uRadius * uRailHub + 0.1, r) *
                   (1.0 - smoothstep(uRadius * uRailInner - 0.1, uRadius * uRailInner, r));
      lines += stroke(d, uSpokeWidth, aa) * span * uSpokeGlow;
    }

    /* ---- the hexagram, the hexagon through its points, the orbits ---- */
    {
      float R = uRadius * uRailMid;
      float rot = uTime * uStarSpin * RTAU;
      // A triangle of circumradius R has apothem R/2.
      float triA = polygonEdge(r, ang, 3.0, R * 0.5, rot);
      float triB = polygonEdge(r, ang, 3.0, R * 0.5, rot + RPI / 3.0);
      float star = stroke(min(triA, triB), uStarWidth, aa);
      star *= 1.0 - smoothstep(R * 0.97, R * 1.03, r);
      lines += star * uStar;

      // The hexagon has the star's six points as its corners: apothem R cos 30.
      float hex = stroke(polygonEdge(r, ang, 6.0, R * 0.8660254, rot + RPI / 6.0), uStarWidth * 0.7, aa);
      hex *= 1.0 - smoothstep(R * 0.99, R * 1.04, r);
      lines += hex * uHex;

      // A small circle on each point.
      float sector = RTAU / 6.0;
      float a = mod(ang - rot - RPI / 6.0 + sector * 0.5, sector) - sector * 0.5;
      // Back to cartesian in the sector's own frame: the point sits at (R, 0).
      vec2 q = vec2(r * cos(a) - R, r * sin(a));
      float orbit = rail(length(q), uRadius * uOrbitRadius, uStarWidth * 0.8, aa);
      lines += orbit * uOrbits;
    }

    /* ---- the glyph band ---- */
    float band = uRadius * uGlyphSeat;
    float bandHalf = uGlyphBand * 0.5;
    float inBand = step(abs(r - band), bandHalf);
    float glyphs = 0.0;
    if (inBand > 0.5 && detail > 0.01) {
      float cells = max(floor(uGlyphs), 1.0);
      float around = fract((ang + spin) / RTAU) * cells;
      float id = floor(around) + uSeed * 17.0;
      float cellWidth = RTAU * band / cells;
      vec2 q = vec2((fract(around) - 0.5) * cellWidth / max(uGlyphBand, 1e-3), (r - band) / uGlyphBand);
      glyphs = glyph(q, id, uGlyphWeight);

      float head = fract((ang + spin) / RTAU - uTime * uGlyphSweepSpeed);
      head = 1.0 - smoothstep(0.0, max(uGlyphSweepWidth, 1e-3), min(head, 1.0 - head));
      float flicker = 1.0 - uGlyphFlicker * hash11(floor(id) + floor(uTime * 7.0) * 0.37);
      glyphs *= flicker * (1.0 + head * uGlyphSweep);
      glyphs *= detail;
    }

    /* ---- the wash of light inside it all ---- */
    float wash = pow(clamp(1.0 - r / max(uRadius, 0.05), 0.0, 1.0), max(uWashFalloff, 0.05)) * uWash;
    float grain = (snoise01(vec3(p * uGrainScale, uSeed * 3.0 + uTime * 0.2)) - 0.5) * uGrain;
    wash *= 1.0 + grain * detail;
    // The hub fills as the beam winds up: the floor under the light is lit by it.
    wash += (1.0 - smoothstep(0.0, uRadius * uRailHub * 1.6, r)) * uCharge * 1.4;

    /* ---- the front racing out to the boundary ---- */
    float front = (1.0 - smoothstep(0.0, 0.5, abs(r - uGrown))) * uFront;

    /* ---- put it together ---- */
    vec3 color = mix(uColorLine, uColorCore, clamp(lines * 0.35, 0.0, 1.0)) * lines * beat;
    color += uColorGlyph * glyphs * uGlyphGlow * beat;
    color += uColorWash * wash * beat;
    color += uColorFront * front * 2.4;

    float alpha = clamp(lines * 0.85 + glyphs * 0.9 + wash + front, 0.0, 1.0);
    alpha *= open * uFade * uOpacity;
    if (alpha < 0.004) discard;

    color *= uGlow * uGlobalGlow;
    // The soft ceiling every additive pass here ends on: the terms above are
    // independent and stack, and a glyph on a rail in the wash sums past ten.
    color /= 1.0 + color * 0.16;

    gl_FragColor = vec4(color, alpha);
  }
`;function Xr(){let e=new h({name:`ShardRune`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({uQuadSize:{value:10},uRadius:{value:3.6},uGrown:{value:0},uFront:{value:0},uFade:{value:1},uSeed:{value:0},uOpacity:{value:1},uGlow:{value:1},uPulse:{value:0},uCharge:{value:0},uRailWidth:{value:.03},uRailOuter:{value:1},uRailTwin:{value:.955},uRailInner:{value:.84},uRailMid:{value:.6},uRailHub:{value:.15},uRailGlow:{value:1.8},uSpin:{value:.018},uGlyphs:{value:42},uGlyphBand:{value:.27},uGlyphSeat:{value:.905},uGlyphWeight:{value:.055},uGlyphStrokes:{value:.55},uGlyphSweep:{value:1.6},uGlyphSweepSpeed:{value:.17},uGlyphSweepWidth:{value:.1},uGlyphFlicker:{value:.28},uGlyphGlow:{value:2.4},uStar:{value:1.1},uStarWidth:{value:.028},uStarSpin:{value:-.011},uHex:{value:.7},uOrbits:{value:.9},uOrbitRadius:{value:.1},uSpokes:{value:6},uSpokeWidth:{value:.018},uSpokeGlow:{value:.65},uTicks:{value:.8},uTickCount:{value:60},uTickWidth:{value:.3},uTickLength:{value:.05},uWash:{value:.34},uWashFalloff:{value:2},uGrain:{value:.5},uGrainScale:{value:2.4},uColorLine:{value:new _},uColorCore:{value:new _},uColorGlyph:{value:new _},uColorWash:{value:new _},uColorFront:{value:new _}}),vertexShader:Jr,fragmentShader:Yr});return e.userData.sync=t=>{let n=T.shard,r=T.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uGrown.value=t.grown,i.uFront.value=t.front,i.uPulse.value=t.pulse*n.pulseDepth,i.uCharge.value=t.charge,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uRailWidth.value=n.runeRailWidth,i.uRailOuter.value=n.runeRailOuter,i.uRailTwin.value=n.runeRailTwin,i.uRailInner.value=n.runeRailInner,i.uRailMid.value=n.runeRailMid,i.uRailHub.value=n.runeRailHub,i.uRailGlow.value=n.runeRailGlow*r.shaderIntensity,i.uSpin.value=n.runeSpin,i.uGlyphs.value=Math.max(1,Math.round(n.runeGlyphs)),i.uGlyphBand.value=n.runeGlyphBand,i.uGlyphSeat.value=n.runeGlyphSeat,i.uGlyphWeight.value=n.runeGlyphWeight,i.uGlyphStrokes.value=n.runeGlyphStrokes,i.uGlyphSweep.value=n.runeGlyphSweep,i.uGlyphSweepSpeed.value=n.runeGlyphSweepSpeed,i.uGlyphSweepWidth.value=n.runeGlyphSweepWidth,i.uGlyphFlicker.value=n.runeGlyphFlicker*r.randomness,i.uGlyphGlow.value=n.runeGlyphGlow*r.shaderIntensity,i.uStar.value=n.runeStar*r.shaderIntensity,i.uStarWidth.value=n.runeStarWidth,i.uStarSpin.value=n.runeStarSpin,i.uHex.value=n.runeHex*r.shaderIntensity,i.uOrbits.value=n.runeOrbits*r.shaderIntensity,i.uOrbitRadius.value=n.runeOrbitRadius,i.uSpokes.value=Math.max(1,Math.round(n.runeSpokes)),i.uSpokeWidth.value=n.runeSpokeWidth,i.uSpokeGlow.value=n.runeSpokeGlow*r.shaderIntensity,i.uTicks.value=n.runeTicks,i.uTickCount.value=Math.max(1,Math.round(n.runeTickCount)),i.uTickWidth.value=n.runeTickWidth,i.uTickLength.value=n.runeTickLength,i.uWash.value=n.runeWash,i.uWashFalloff.value=n.runeWashFalloff,i.uGrain.value=n.runeGrain*r.noiseStrength,i.uGrainScale.value=n.runeGrainScale*r.noiseFrequency,i.uOpacity.value=n.runeOpacity*r.opacity,i.uGlow.value=n.runeGlow*r.glow,i.uColorLine.value.copy(j(n.colorRune)),i.uColorCore.value.copy(j(n.colorRuneCore)),i.uColorGlyph.value.copy(j(n.colorGlyph)),i.uColorWash.value.copy(j(n.colorRuneWash)),i.uColorFront.value.copy(j(n.colorRuneFront))},e}function Zr(e){let t=new me({color:16777215,roughness:.14,metalness:0,flatShading:!0,transparent:!0,side:2,depthWrite:!0}),n={uTime:I.uTime,uColorDeep:{value:new _},uColorBody:{value:new _},uColorRim:{value:new _},uColorVein:{value:new _},uColorTip:{value:new _},uColorBase:{value:new _},uDensity:{value:1.3},uFresnel:{value:2},uFresnelPower:{value:2.6},uDispersion:{value:.6},uFacetSharp:{value:.75},uScreenKey:{value:.7},uCleave:{value:.7},uCleaveScale:{value:7},uVein:{value:1.7},uVeinScale:{value:3.2},uVeinFlow:{value:.4},uVeinBase:{value:.7},uVeinSharp:{value:3},uBaseDark:{value:.28},uTipFrost:{value:.55},uTipStart:{value:.62},uGlint:{value:1.2},uGlintScale:{value:28},uGlintSpeed:{value:.6},uGlow:{value:1},uEdgeGlow:{value:1.1},uBodyGlow:{value:.45},uBirthGlow:{value:3},uCharge:{value:0},uChargeGlow:{value:2.4},uCore:{value:new v},uCoreLit:{value:0},uCoreGlow:{value:1.5},uCoreRadius:{value:3.6},uColorCore:{value:new _}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
         attribute float aSeed;
         attribute float aBirth;
         attribute float aFlow;
         varying vec3  vGemLocal;
         varying vec3  vGemWorld;
         varying float vGemSeed;
         varying float vGemBirth;
         varying float vGemFlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         vGemLocal = transformed;
         vGemSeed = aSeed;
         vGemBirth = aBirth;
         vGemFlow = aFlow;
         #ifdef USE_INSTANCING
           vGemWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
         #else
           vGemWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
         #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         uniform float uTime;
         uniform vec3  uColorDeep;
         uniform vec3  uColorBody;
         uniform vec3  uColorRim;
         uniform vec3  uColorVein;
         uniform vec3  uColorTip;
         uniform vec3  uColorBase;
         uniform float uDensity;
         uniform float uFresnel;
         uniform float uFresnelPower;
         uniform float uDispersion;
         uniform float uFacetSharp;
         uniform float uScreenKey;
         uniform float uCleave;
         uniform float uCleaveScale;
         uniform float uVein;
         uniform float uVeinScale;
         uniform float uVeinFlow;
         uniform float uVeinBase;
         uniform float uVeinSharp;
         uniform float uBaseDark;
         uniform float uTipFrost;
         uniform float uTipStart;
         uniform float uGlint;
         uniform float uGlintScale;
         uniform float uGlintSpeed;
         uniform float uGlow;
         uniform float uEdgeGlow;
         uniform float uBodyGlow;
         uniform float uBirthGlow;
         uniform float uCharge;
         uniform float uChargeGlow;
         uniform vec3  uCore;
         uniform float uCoreLit;
         uniform float uCoreGlow;
         uniform float uCoreRadius;
         uniform vec3  uColorCore;
         varying vec3  vGemLocal;
         varying vec3  vGemWorld;
         varying float vGemSeed;
         varying float vGemBirth;
         varying float vGemFlow;
         ${P}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           vec3  N   = normalize(normal);
           float ndv = clamp(dot(N, normalize(vViewPosition)), 0.0, 1.0);

           float thickness = clamp(ndv * uDensity, 0.0, 1.0);
           float rim = pow(1.0 - ndv, uFresnelPower);
           float fres = rim * uFresnel;

           // Height up this crystal's own axis, 0 at the floor, 1 at the tip.
           float up = clamp(vGemLocal.y, 0.0, 1.0);

           /* --- the flaws the corruption runs in ------------------------- */
           vec3  cp     = vGemWorld * uCleaveScale + vGemSeed * 41.0;
           float cleave = smoothstep(0.52, 0.97, ridged(cp, 4));

           /* --- the corruption itself ------------------------------------ */
           // Local space and climbing: the fluid belongs to this gem.
           vec3 vp = vGemLocal * vec3(uVeinScale * 2.2, uVeinScale, uVeinScale * 2.2);
           vp.y -= uTime * uVeinFlow + vGemFlow * 6.0;
           float fluid = ridged(vp + vGemSeed * 17.0, 4);
           fluid = pow(clamp(fluid, 0.0, 1.0), uVeinSharp);
           fluid *= mix(1.0, uVeinBase, up);
           fluid = clamp(fluid * (0.55 + 1.1 * cleave), 0.0, 1.0);

           /* --- body colour ---------------------------------------------- */
           vec3 body = mix(uColorBody, uColorDeep, thickness);
           body = mix(body, uColorRim, cleave * uCleave * 0.3);

           // The obsidian foot the violet grows out of.
           float foot = 1.0 - smoothstep(uBaseDark * 0.5, uBaseDark * 1.4 + 0.02, up +
                        (fbm3(vGemLocal * 6.0 + vGemSeed * 3.0) - 0.5) * 0.12);
           body = mix(body, uColorBase, foot);

           // The milky band in the last third.
           float frost = smoothstep(uTipStart, 1.0, up) *
                         (0.55 + 0.45 * fbm3(vGemLocal * 11.0 + vGemSeed * 5.0));
           body = mix(body, uColorTip, clamp(frost, 0.0, 1.0) * uTipFrost);

           /* --- facet lift, keyed from the camera and from a screen key --- */
           // Under one overhead sun a prism's visible facets all land on nearly
           // the same value. A key that lives in screen space — upper left,
           // where every stylised crystal on the sheet is lit from — puts a lit
           // face and a shadow face on every gem from every angle.
           vec3  keyView = normalize(vec3(-0.55, 0.72, 0.42));
           float keyLit  = clamp(dot(N, keyView), 0.0, 1.0);
           float lift    = mix(ndv, keyLit, uScreenKey);
           body *= mix(1.0, 0.45 + 1.0 * lift, uFacetSharp);

           diffuseColor.rgb *= body;

           /* --- dispersion ------------------------------------------------ */
           vec3 spread = vec3(
             pow(1.0 - ndv, uFresnelPower * (1.0 - 0.30 * uDispersion)),
             rim,
             pow(1.0 - ndv, uFresnelPower * (1.0 + 0.38 * uDispersion))
           );

           /* --- pinpoint glints on the facets ----------------------------- */
           float sp = snoise(vGemWorld * uGlintScale +
                             vec3(0.0, uTime * uGlintSpeed, 0.0) + vGemSeed * 23.0);
           sp = pow(clamp(sp, 0.0, 1.0), 16.0) * smoothstep(0.0, 0.7, fres + 0.25);

           /* --- the flare's light ----------------------------------------- */
           vec3  toCore = uCore - vGemWorld;
           float reach  = 1.0 - smoothstep(0.0, max(uCoreRadius, 0.05), length(toCore));
           float facing = clamp(dot(N, normalize(toCore + 1e-4)), 0.0, 1.0);
           float coreLit = reach * reach * (0.35 + 0.65 * facing) * uCoreLit;

           /* --- everything that emits ------------------------------------- */
           float hot = uVein * (1.0 + uCharge * uChargeGlow);
           // The glass itself, lit from inside. On a stage this dark the diffuse
           // is nearly nothing, and without this the body is whatever the flaws
           // are — maroon. This is what keeps it violet.
           vec3 glow = body * uBodyGlow * (1.0 - foot);
           glow += uColorRim * spread * uEdgeGlow * (1.0 - foot * 0.7);
           glow += uColorVein * fluid * hot;
           glow += uColorRim * sp * uGlint * 1.4;
           glow += uColorCore * coreLit * uCoreGlow * (1.0 + uCharge);
           glow += mix(uColorVein, uColorCore, 0.25) * vGemBirth * uBirthGlow;
           // As the charge peaks the whole body takes the light: the flaws stop
           // being flaws and the gem reads as a lamp.
           glow += uColorCore * uCharge * uCharge * 0.35 * (1.0 - foot);
           glow *= uGlow;

           // Soft ceiling. Every term above peaks at a grazing angle and they
           // stack; without a rolloff a facet on the silhouette sums past ten
           // and the gem is a white blob wearing the bloom pass.
           glow /= 1.0 + glow * 0.42;

           totalEmissiveRadiance += glow;

           // Denser through the body, thinner at the edges, near-solid where the
           // corruption has pooled and solid at the obsidian foot.
           diffuseColor.a = clamp(
             diffuseColor.a * (0.8 + 0.3 * fres) + fluid * 0.28 + frost * 0.14 + foot * 0.3,
             0.0, 1.0
           );
         }`)}),t.userData.uniforms=n,t.userData.sync=(e,r,i)=>{let a=T.shard,o=T.global;n.uColorDeep.value.copy(j(a.colorGemDeep)),n.uColorBody.value.copy(j(a.colorGem)),n.uColorRim.value.copy(j(a.colorGemRim)),n.uColorVein.value.copy(j(a.colorVein)),n.uColorTip.value.copy(j(a.colorGemTip)),n.uColorBase.value.copy(j(a.colorGemBase)),n.uColorCore.value.copy(j(a.colorFlareGlow)),n.uDensity.value=a.gemDepthTint,n.uFresnel.value=a.gemFresnel*o.fresnel,n.uFresnelPower.value=a.gemFresnelPower,n.uDispersion.value=a.gemDispersion,n.uFacetSharp.value=a.gemFacetSharp,n.uScreenKey.value=a.gemScreenKey,n.uCleave.value=a.gemCleave*o.shaderIntensity,n.uCleaveScale.value=a.gemCleaveScale*o.noiseFrequency,n.uVein.value=a.gemVein*o.shaderIntensity,n.uVeinScale.value=a.gemVeinScale*o.noiseFrequency,n.uVeinFlow.value=a.gemVeinFlow*o.noiseSpeed,n.uVeinBase.value=a.gemVeinBase,n.uVeinSharp.value=a.gemVeinSharp,n.uBaseDark.value=a.gemBaseDark,n.uTipFrost.value=a.gemTipFrost,n.uTipStart.value=a.gemTipStart,n.uGlint.value=a.gemGlint*o.shaderIntensity,n.uGlintScale.value=a.gemGlintScale,n.uGlintSpeed.value=a.gemGlintSpeed*o.noiseSpeed,n.uGlow.value=a.gemGlow*o.glow,n.uEdgeGlow.value=a.gemEdgeGlow,n.uBodyGlow.value=a.gemBodyGlow,n.uBirthGlow.value=a.gemBirthGlow,n.uCharge.value=i,n.uChargeGlow.value=a.gemChargeGlow,n.uCore.value.copy(e),n.uCoreLit.value=r,n.uCoreGlow.value=a.gemCoreBleed,n.uCoreRadius.value=a.gemCoreBleedRadius,t.opacity=a.gemOpacity*o.opacity,t.envMapIntensity=a.gemEnv,t.roughness=a.gemRoughness},t.userData.sync(n.uCore.value,0,0),t}var Qr=`
  #define STAU 6.283185307179586

  uniform float uTime;
  uniform float uRadius;
  uniform float uHeight;
  uniform float uRise;
  uniform float uFall;
  uniform float uFingers;
  uniform float uFingerDepth;
  uniform float uFlare;
  uniform float uLean;
  uniform float uCurl;
  uniform float uWobble;
  uniform float uWobbleScale;
  uniform float uSeed;

  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vUp;
  varying float vBearing;
  varying float vFinger;
  varying float vViewZ;

  ${P}

  void main() {
    float a = atan(position.z, position.x);
    float v = uv.y;

    vec2 ring = vec2(cos(a), sin(a));
    float wander = snoise(vec3(ring * uWobbleScale, uSeed));

    // The scallops: ridged noise, so their spacing, width and height all vary
    // on their own. 0.16 is 1/(2 pi), so the count means what it says.
    float n1 = snoise(vec3(ring * uFingers * 0.16, uSeed + 3.0));
    float n2 = snoise(vec3(ring * uFingers * 0.41, uSeed * 3.0 + 7.0));
    float finger = 1.0 - abs(n1 * 0.68 + n2 * 0.32 + wander * 0.12);
    finger = pow(clamp(finger, 0.0, 1.0), 2.4);

    // How tall this finger stands. The fall drops the wall between the fingers
    // first, so the crown ends as a ring of falling spikes rather than sinking
    // as one sheet.
    float depth = mix(1.0 - uFingerDepth, 1.0, finger);
    float h = uHeight * depth * uRise * (1.0 - uFall * uFall * mix(0.7, 0.35, finger));

    // The radius and its slope. The lean grows with the fall: a crown
    // collapses by falling away from its own axis, not by shrinking.
    float base = uRadius * (1.0 + uWobble * wander);
    float lean = uFlare + uLean * uFall;
    float r = base * (1.0 + lean * v) - uCurl * base * v * v * (1.0 - uFall);
    float dr = base * lean - 2.0 * uCurl * base * v * (1.0 - uFall);

    vec3 world = vec3(ring.x * r, h * v, ring.y * r);
    // Outward normal of a lathe with radius r(v) and height h: the cross of
    // the two surface tangents.
    vec3 nrm = normalize(vec3(ring.x * h, -dr, ring.y * h) + vec3(0.0, 1e-4, 0.0));

    vec4 worldPos = modelMatrix * vec4(world, 1.0);
    vec4 viewPos = viewMatrix * worldPos;

    vUp = v;
    vBearing = a;
    vFinger = finger;
    vNormalW = normalize(mat3(modelMatrix) * nrm);
    vViewDir = cameraPosition - worldPos.xyz;
    vViewZ = viewPos.z;

    gl_Position = projectionMatrix * viewPos;
  }
`,$r=`
  uniform float uTime;
  uniform float uRise;
  uniform float uFall;
  uniform float uTear;
  uniform float uFresnel;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uSoftFade;
  uniform float uSeed;
  uniform vec3  uColorWater;
  uniform vec3  uColorDeep;
  uniform vec3  uColorRim;
  uniform vec3  uColorCrest;

  uniform vec3  uLightDir;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vUp;
  varying float vBearing;
  varying float vFinger;
  varying float vViewZ;

  ${P}
  ${F}

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    vec3 L = normalize(uLightDir);

    // Sampled on the bearing and the height, so the tear is welded to the wall.
    vec2 ring = vec2(cos(vBearing), sin(vBearing));
    float sheet = snoise01(vec3(ring * 3.2, vUp * 1.9 - uTime * 0.5 + uSeed));
    sheet = sheet * 0.66 + snoise01(vec3(ring * 9.5, vUp * 5.5 - uTime * 1.1 + uSeed)) * 0.34;

    /* ---- the crest is torn, not cut ---- */
    // The threshold climbs with height and with the fall, so the wall goes to
    // spray from the tips down as it collapses.
    // Torn from low down: the sheet throws *jets*, not a bowl, so most of the
    // wall between the fingers has to be spray rather than sheet.
    float tearAt = smoothstep(0.12, 0.95, vUp) * (0.5 + uTear * 0.6) - 0.05 + uFall * 0.45;
    float body = smoothstep(tearAt, tearAt + 0.26, sheet);
    if (body < 0.01) discard;

    // The bright rim along every torn edge: the one term that makes a sheet
    // read as water rather than as a cut-out.
    float edge = clamp(body - smoothstep(tearAt + 0.07, tearAt + 0.34, sheet), 0.0, 1.0);

    /* ---- shading ---- */
    float lambert = clamp(dot(N, L), 0.0, 1.0);
    float rim = fresnelTerm(V, N, 2.2, uFresnel);
    vec3 H = normalize(L + V);
    float spec = pow(clamp(dot(N, H), 0.0, 1.0), 70.0);

    // The crest: only the last of the wall, on the fingers, broken by the tear.
    float crest = smoothstep(0.7, 1.0, vUp) * (0.25 + vFinger * 0.75) * smoothstep(0.35, 0.9, sheet);

    // Thin at the tips, deep at the foot — water gets its form from thickness.
    vec3 color = mix(uColorDeep, uColorWater, 0.2 + vUp * 0.6);
    color *= mix(0.45, 1.1, lambert);
    color += uColorRim * rim * 0.35;
    color = mix(color, uColorCrest, clamp(crest + edge * 0.7, 0.0, 1.0));
    color += uColorCrest * spec * (0.25 + crest);

    // Weighted onto the edges rather than onto the sheet.
    float alpha = body * (0.2 + rim * 0.3 + crest * 0.7 + edge * 0.85);
    // Faded into the floor at its foot, so the near wall does not draw a hard
    // scalloped band across the rune.
    alpha *= smoothstep(0.0, 0.18, vUp);
    alpha *= uRise * (1.0 - uFall * uFall * 0.85) * uFade * uOpacity;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.006) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;function ei(){let e=new h({name:`ShardSplash`,transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:L({uRadius:{value:1.8},uHeight:{value:1.5},uRise:{value:0},uFall:{value:0},uFingers:{value:24},uFingerDepth:{value:.72},uFlare:{value:.3},uLean:{value:1.1},uCurl:{value:.18},uWobble:{value:.08},uWobbleScale:{value:2.2},uTear:{value:.4},uFresnel:{value:1.7},uFade:{value:1},uOpacity:{value:1},uGlow:{value:1},uSoftFade:{value:.5},uSeed:{value:0},uColorWater:{value:new _},uColorDeep:{value:new _},uColorRim:{value:new _},uColorCrest:{value:new _}}),vertexShader:Qr,fragmentShader:$r});return e.userData.sync=t=>{let n=T.shard,r=T.global,i=e.uniforms;i.uRadius.value=t.radius,i.uRise.value=t.rise,i.uFall.value=t.fall,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uHeight.value=n.splashHeight,i.uFingers.value=n.splashFingers,i.uFingerDepth.value=n.splashFingerDepth,i.uFlare.value=n.splashFlare,i.uLean.value=n.splashLean,i.uCurl.value=n.splashCurl,i.uWobble.value=n.splashWobble*r.noiseStrength,i.uWobbleScale.value=n.splashWobbleScale*r.noiseFrequency,i.uTear.value=n.splashTear,i.uFresnel.value=n.splashFresnel*r.fresnel,i.uOpacity.value=n.splashOpacity*r.opacity,i.uGlow.value=n.splashGlow*r.glow,i.uColorWater.value.copy(j(n.colorWater)),i.uColorDeep.value.copy(j(n.colorWaterDeep)),i.uColorRim.value.copy(j(n.colorWaterRim)),i.uColorCrest.value.copy(j(n.colorWaterCrest))},e}var ti=`
  uniform float uSize;
  uniform float uCharge;
  uniform float uChargeGain;
  varying vec2 vP;

  void main() {
    vP = position.xy * 2.0;
    // Billboarded in view space, and grown as it charges.
    float size = uSize * (1.0 + uCharge * uChargeGain * 0.35);
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * size * 2.0;
    gl_Position = projectionMatrix * mv;
  }
`,ni=`
  #define FTAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uLit;
  uniform float uCharge;
  uniform float uChargeGain;
  uniform float uFade;
  uniform float uPulse;
  uniform float uCore;
  uniform float uCoreSize;
  uniform float uRays;
  uniform float uRayLength;
  uniform float uRaySharp;
  uniform float uDiagonals;
  uniform float uStreak;
  uniform float uStreakLength;
  uniform float uHalo;
  uniform float uHaloFalloff;
  uniform float uRing;
  uniform float uRingRadius;
  uniform float uSpin;
  uniform float uFlicker;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorGlow;
  uniform vec3  uColorHalo;
  uniform vec3  uColorStreak;
  uniform float uGlobalGlow;

  varying vec2 vP;

  ${P}

  /** A ray lobe: narrow, and narrower still toward its tip. */
  float lobe(float c, float d, float sharp, float len) {
    float tip = 1.0 - smoothstep(0.0, max(len, 1e-3), d);
    return pow(abs(c), sharp * (1.0 + d * 4.0)) * tip * tip / (1.0 + d * 3.0);
  }

  void main() {
    if (uLit <= 0.001) discard;

    vec2 p = vP;
    float d = length(p);
    if (d > 1.0) discard;
    float ang = atan(p.y, p.x);

    float flick = 1.0 - uFlicker * (0.5 + 0.5 * snoise(vec3(uTime * 9.0, uSeed, 0.0)));
    float charge = 1.0 + uCharge * uChargeGain;
    float spin = uTime * uSpin * FTAU;

    /* ---- the point ---- */
    float core = pow(1.0 - smoothstep(0.0, uCoreSize * (1.0 + uCharge * 0.5), d), 2.2) * uCore;

    /* ---- the rays ---- */
    // abs(cos 2a) has four lobes; the vertical pair is drawn longer, as the
    // sheet has it, by stretching the length on |sin a|.
    float a = ang - spin;
    float longRay = lobe(cos(2.0 * a), d, uRaySharp, uRayLength * mix(0.7, 1.0, abs(sin(a))));
    float diag = lobe(sin(2.0 * a), d, uRaySharp * 1.4, uRayLength * 0.55) * uDiagonals;
    float rays = (longRay + diag) * uRays;

    /* ---- the anamorphic streak ---- */
    float streak = exp(-abs(p.y) * 38.0) * (1.0 - smoothstep(0.0, max(uStreakLength, 1e-3), abs(p.x)));
    streak *= 1.0 - smoothstep(0.0, 0.06, abs(p.y)) * 0.3;
    streak *= uStreak;

    /* ---- the halo, and the ring at its edge ---- */
    float halo = pow(clamp(1.0 - d, 0.0, 1.0), uHaloFalloff) * uHalo;
    float ring = (1.0 - smoothstep(0.0, 0.05, abs(d - uRingRadius * (1.0 + uCharge * 0.2)))) * uRing;
    // The halo carries the pulse; the point does not — a point source holds.
    halo *= 1.0 + uPulse;

    /* ---- put it together ---- */
    float energy = (core * 1.6 + rays + streak) * charge + halo + ring;
    vec3 color = mix(uColorHalo, uColorGlow, clamp(rays + streak + core, 0.0, 1.0));
    color = mix(color, uColorCore, clamp(core * 1.4 + rays * 0.5, 0.0, 1.0));
    color += uColorStreak * streak * 0.5;
    color += uColorHalo * ring;
    color *= energy * uIntensity * uLit * flick;

    float alpha = clamp(energy * 0.8, 0.0, 1.0) * min(uLit, 1.0) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    color /= 1.0 + color * 0.08;
    gl_FragColor = vec4(color, alpha);
  }
`;function ri(){let e=new h({name:`ShardFlare`,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2,toneMapped:!1,uniforms:L({uSize:{value:1.9},uSeed:{value:0},uLit:{value:0},uCharge:{value:0},uChargeGain:{value:1.6},uFade:{value:1},uPulse:{value:0},uCore:{value:1},uCoreSize:{value:.13},uRays:{value:1},uRayLength:{value:1},uRaySharp:{value:3.2},uDiagonals:{value:.42},uStreak:{value:.75},uStreakLength:{value:1},uHalo:{value:.55},uHaloFalloff:{value:2.4},uRing:{value:.22},uRingRadius:{value:.5},uSpin:{value:.03},uFlicker:{value:.14},uIntensity:{value:2.2},uOpacity:{value:1},uColorCore:{value:new _},uColorGlow:{value:new _},uColorHalo:{value:new _},uColorStreak:{value:new _}}),vertexShader:ti,fragmentShader:ni});return e.userData.sync=t=>{let n=T.shard,r=T.global,i=e.uniforms;i.uLit.value=t.lit,i.uCharge.value=t.charge,i.uPulse.value=t.pulse*n.pulseDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uSize.value=n.flareSize,i.uChargeGain.value=n.flareChargeGain,i.uCore.value=n.flareCore,i.uCoreSize.value=n.flareCoreSize,i.uRays.value=n.flareRays,i.uRayLength.value=n.flareRayLength,i.uRaySharp.value=n.flareRaySharp,i.uDiagonals.value=n.flareDiagonals,i.uStreak.value=n.flareStreak,i.uStreakLength.value=n.flareStreakLength,i.uHalo.value=n.flareHalo,i.uHaloFalloff.value=n.flareHaloFalloff,i.uRing.value=n.flareRing,i.uRingRadius.value=n.flareRingRadius,i.uSpin.value=n.flareSpin,i.uFlicker.value=n.flareFlicker*r.randomness,i.uIntensity.value=n.flareIntensity*r.shaderIntensity,i.uOpacity.value=n.flareOpacity*r.opacity,i.uColorCore.value.copy(j(n.colorFlareCore)),i.uColorGlow.value.copy(j(n.colorFlareGlow)),i.uColorHalo.value.copy(j(n.colorFlareHalo)),i.uColorStreak.value.copy(j(n.colorFlareStreak))},e}var ii=`
  #define BTAU 6.283185307179586
  #define BPI  3.141592653589793

  attribute float aBeam;

  uniform vec3  uOrigin[MAX_BEAMS];
  uniform vec3  uTarget[MAX_BEAMS];
  uniform vec4  uState[MAX_BEAMS];

  uniform float uTime;
  uniform float uRadius;
  uniform float uRadiusMuzzle;
  uniform float uRadiusCurve;
  uniform float uFlare;
  uniform float uFlareWidth;
  uniform float uRipple;
  uniform float uRippleBands;
  uniform float uRippleSpeed;
  uniform float uStrike;
  uniform float uHold;

  varying float vT;
  varying float vA;
  varying float vFacing;
  varying float vLife;
  varying float vSeed;
  varying float vLive;
  varying float vReach;
  varying float vViewZ;

  void main() {
    int slot = int(aBeam + 0.5);
    vec3 from = uOrigin[slot];
    vec3 to = uTarget[slot];
    vec4 state = uState[slot];

    float life = state.x;
    float seed = state.y;
    float width = state.z;
    float live = state.w;

    // How far down the line the beam has reached: fast, eased out so it lands.
    float reach = clamp(life / max(uStrike, 1e-3), 0.0, 1.0);
    reach = 1.0 - pow(1.0 - reach, 3.0);
    // And how much of it is left. It holds while it burns, then snaps out.
    float spent = clamp((life - uHold) / max(1.0 - uHold, 1e-3), 0.0, 1.0);
    float fade = 1.0 - spent * spent;

    vec3 delta = to - from;
    float span = max(length(delta), 0.01);
    vec3 dir = delta / span;
    vec3 n1 = normalize(cross(dir, abs(dir.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 n2 = normalize(cross(dir, n1));

    float t = position.x * reach;
    float a = position.y;
    float angle = a * BTAU;
    vec3 nrm = n1 * cos(angle) + n2 * sin(angle);

    /* ---- half-width at t ---- */
    float r = mix(uRadiusMuzzle, uRadius, pow(clamp(t, 0.0, 1.0), max(uRadiusCurve, 0.01)));
    r *= 1.0 + uRipple * sin((t * uRippleBands - uTime * uRippleSpeed) * BTAU + seed * 13.0);
    r *= 1.0 + uFlare * smoothstep(1.0 - max(uFlareWidth, 1e-3), 1.0, t / max(reach, 1e-3));
    r *= width * fade;
    // Drawn to a point at the head while it is still travelling.
    r *= smoothstep(0.0, 0.04, position.x) * (1.0 - smoothstep(0.86, 1.0, position.x) * (1.0 - reach));

    vec3 here = mix(from, to, t) + nrm * max(r, 1e-5);
    // An idle slot is collapsed onto its own origin: no fragments, no branch.
    here = mix(from, here, live);

    vT = t;
    vA = a;
    vLife = life;
    vSeed = seed;
    vLive = live;
    vReach = reach;
    vFacing = abs(dot(normalize(cameraPosition - here), nrm));

    vec4 mv = viewMatrix * vec4(here, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ai=`
  #define BTAU 6.283185307179586

  uniform float uTime;
  uniform float uCoreFill;
  uniform float uEdgePower;
  uniform float uSheath;
  uniform float uPulse;
  uniform float uPulseBands;
  uniform float uPulseSpeed;
  uniform float uPulseSharp;
  uniform float uHeadGlow;
  uniform float uHeadWidth;
  uniform float uMuzzleGlow;
  uniform float uMuzzleWidth;
  uniform float uHold;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorInner;
  uniform vec3  uColorOuter;
  uniform vec3  uColorPulse;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying float vT;
  varying float vA;
  varying float vFacing;
  varying float vLife;
  varying float vSeed;
  varying float vLive;
  varying float vReach;
  varying float vViewZ;

  ${P}
  ${F}

  void main() {
    if (vLive < 0.5) discard;

    float spent = clamp((vLife - uHold) / max(1.0 - uHold, 1e-3), 0.0, 1.0);
    float fade = 1.0 - spent * spent;

    // Weighted toward the axis: the white belongs where the view ray runs
    // down the barrel.
    float facing = clamp(vFacing, 0.0, 1.0);
    float core = pow(facing, max(uCoreFill, 0.05));
    // ... and the opposite weighting for the sheath, with a definite edge.
    float sheath = pow(1.0 - facing, max(uEdgePower, 0.05)) * uSheath;
    sheath *= smoothstep(0.0, 0.25, 1.0 - facing);

    /* ---- charge racing from the flash to the body ---- */
    float phase = vT * uPulseBands - uTime * uPulseSpeed + vSeed;
    float pulse = pow(0.5 + 0.5 * sin(phase * BTAU), max(uPulseSharp, 1.0)) * uPulse;

    /* ---- the head, where it is going through something ---- */
    float head = 1.0 - smoothstep(0.0, max(uHeadWidth, 1e-3), abs(vT - vReach));
    head *= uHeadGlow;

    /* ---- the muzzle, where it leaves the light ---- */
    float muzzle = (1.0 - smoothstep(0.0, max(uMuzzleWidth, 1e-3), vT)) * uMuzzleGlow;

    float energy = core + sheath + pulse * (0.4 + core) + head + muzzle;
    vec3 color = mix(uColorOuter, uColorInner, clamp(core * 1.4, 0.0, 1.0));
    color = mix(color, uColorCore, clamp(pow(core, 2.0) + head + muzzle * 0.7, 0.0, 1.0));
    color += uColorPulse * pulse * 0.6;
    color *= energy * uIntensity * fade;

    float alpha = clamp(energy * 0.9, 0.0, 1.0) * fade * uOpacity;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    color /= 1.0 + color * 0.08;
    gl_FragColor = vec4(color, alpha);
  }
`;function oi(){let e=[],t=[],n=[];for(let r=0;r<6;r++)e.push(new v),t.push(new v(0,1,0)),n.push(new ue(0,0,1,0));let r=new h({name:`ShardBeam`,defines:{MAX_BEAMS:6},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({uOrigin:{value:e},uTarget:{value:t},uState:{value:n},uRadius:{value:.06},uRadiusMuzzle:{value:.13},uRadiusCurve:{value:.7},uFlare:{value:.6},uFlareWidth:{value:.12},uRipple:{value:.08},uRippleBands:{value:7},uRippleSpeed:{value:6},uStrike:{value:.1},uHold:{value:.5},uCoreFill:{value:2.2},uEdgePower:{value:2.4},uSheath:{value:.8},uPulse:{value:1.2},uPulseBands:{value:6},uPulseSpeed:{value:9},uPulseSharp:{value:7},uHeadGlow:{value:2.6},uHeadWidth:{value:.07},uMuzzleGlow:{value:1.7},uMuzzleWidth:{value:.08},uIntensity:{value:2.6},uOpacity:{value:1},uSoftFade:{value:.3},uColorCore:{value:new _(1,1,1)},uColorInner:{value:new _(.95,.7,1)},uColorOuter:{value:new _(.55,.18,.9)},uColorPulse:{value:new _(1,.35,.85)}}),vertexShader:ii,fragmentShader:ai});return r.userData.sync=()=>{let e=T.shard,t=T.global,n=r.uniforms;n.uRadius.value=e.beamRadius,n.uRadiusMuzzle.value=e.beamMuzzleRadius,n.uRadiusCurve.value=e.beamRadiusCurve,n.uFlare.value=e.beamFlare,n.uFlareWidth.value=e.beamFlareWidth,n.uRipple.value=e.beamRipple,n.uRippleBands.value=e.beamRippleBands,n.uRippleSpeed.value=e.beamRippleSpeed*t.noiseSpeed,n.uStrike.value=e.beamStrike,n.uHold.value=e.beamHold,n.uCoreFill.value=e.beamCoreFill,n.uEdgePower.value=e.beamEdgePower,n.uSheath.value=e.beamSheath*t.fresnel,n.uPulse.value=e.beamPulse*t.shaderIntensity,n.uPulseBands.value=e.beamPulseBands,n.uPulseSpeed.value=e.beamPulseSpeed*t.noiseSpeed,n.uPulseSharp.value=e.beamPulseSharp,n.uHeadGlow.value=e.beamHeadGlow*t.shaderIntensity,n.uHeadWidth.value=e.beamHeadWidth,n.uMuzzleGlow.value=e.beamMuzzleGlow*t.shaderIntensity,n.uMuzzleWidth.value=e.beamMuzzleWidth,n.uIntensity.value=e.beamIntensity*t.shaderIntensity,n.uOpacity.value=e.beamOpacity*t.opacity,n.uSoftFade.value=e.beamSoftFade,n.uColorCore.value.copy(j(e.colorBeamCore)),n.uColorInner.value.copy(j(e.colorBeamInner)),n.uColorOuter.value.copy(j(e.colorBeamOuter)),n.uColorPulse.value.copy(j(e.colorBeamPulse))},r}var si=class{constructor(e,t=null,n=0){this.factory=e,this.reset=t,this.free=[],this.activeCount=0;for(let t=0;t<n;t++)this.free.push(e())}acquire(){let e=this.free.pop()??this.factory();return this.activeCount++,e}release(e){e&&(this.reset?.(e),this.free.push(e),this.activeCount=Math.max(0,this.activeCount-1))}dispose(e){e&&this.free.forEach(e),this.free.length=0,this.activeCount=0}},ci=Object.freeze({SCORCH:0,RIPPLE:1,CRACK:2,SHOCKWAVE:3,DUSTRING:4,FOAM:5,FROST:6,ARC:7}),li=`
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
`,ui=`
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

  ${P}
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
`,di=class{constructor(e){this.group=new w,this.group.name=`GroundDecals`,e.add(this.group),this.geometry=new ce(1,1).rotateX(-Math.PI/2),this.active=[],this.pools=new Map}_poolFor(e){let t=this.pools.get(e);return t||(t=new si(()=>this._createDecal(e),e=>{e.mesh.visible=!1,this.group.remove(e.mesh)}),this.pools.set(e,t)),t}_createDecal(e){let t=e===ci.RIPPLE||e===ci.SHOCKWAVE||e===ci.ARC,n=new h({defines:{DECAL:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:t?2:1,toneMapped:!1,uniforms:L({uAge:{value:0},uSeed:{value:Math.random()},uIntensity:{value:1},uWidth:{value:.12},uRadius:{value:1},uColorA:{value:new _(.1,.06,.05)},uColorB:{value:new _(1,.5,.15)}}),vertexShader:li,fragmentShader:ui}),r=new l(this.geometry,n);return r.layers.set(M.VFX),r.renderOrder=t?8:6,r.frustumCulled=!1,{mesh:r,material:n,type:e,age:0,life:1,radius:1,growth:0}}prewarm(){let e=Object.values(ci).map(e=>{let t=this._poolFor(e).acquire();return t.mesh.visible=!0,this.group.add(t.mesh),t});return()=>{for(let t of e)this._poolFor(t.type).release(t)}}spawn(e,t,n={}){let{radius:r=2,life:i=2,colorA:a=null,colorB:o=null,intensity:s=1,width:c=.12,growth:l=0,height:u=.02}=n,d=this._poolFor(e).acquire(),f=d.material.uniforms;return d.age=0,d.life=Math.max(.05,i),d.radius=r,d.growth=l,f.uAge.value=0,f.uSeed.value=Math.random(),f.uIntensity.value=s,f.uWidth.value=c,f.uRadius.value=r,a&&f.uColorA.value.copy(a),o&&f.uColorB.value.copy(o),d.mesh.position.set(t.x,u,t.z),d.mesh.rotation.y=Math.random()*Math.PI*2,d.mesh.scale.setScalar(r*2),d.mesh.visible=!0,this.group.add(d.mesh),this.active.push(d),d}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.age+=e;let r=n.age/n.life;n.material.uniforms.uAge.value=r,n.growth!==0&&n.mesh.scale.setScalar(n.radius*2*(1+n.growth*r)),r>=1&&(this.active.splice(t,1),this._poolFor(n.type).release(n))}}clear(){for(let e of this.active)this._poolFor(e.type).release(e);this.active.length=0}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.material.dispose());this.pools.clear(),this.geometry.dispose(),this.group.parent?.remove(this.group)}},fi=Object.freeze({FIRE:0,WATER:1,AIR:2,EARTH:3,FROST:4,STORM:5}),pi=`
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

  ${P}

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
`,mi=`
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

  ${P}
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

    alpha = clamp(alpha, 0.0, 1.0);
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, 0.6);
    if (alpha < 0.004) discard;

    color *= uIntensity * uGlobalGlow * mix(0.7, 1.0, uShaderIntensity);
    gl_FragColor = vec4(color, alpha);
  }
`,hi=class{constructor(e){this.group=new w,this.group.name=`Bursts`,e.add(this.group),this.geometry=new y(1,4),this.pools=new Map,this.active=[]}_poolFor(e){let t=this.pools.get(e);return t||(t=new si(()=>this._create(e),e=>{e.mesh.visible=!1,this.group.remove(e.mesh)}),this.pools.set(e,t)),t}_create(e){let t=new h({defines:{BURST_MODE:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({uAge:{value:0},uSeed:{value:Math.random()},uDisplace:{value:.45},uTurbulence:{value:1},uIntensity:{value:1},uFresnel:{value:1},uOpacity:{value:1},uColorA:{value:new _(1,.9,.6)},uColorB:{value:new _(1,.45,.1)},uColorC:{value:new _(.4,.08,.03)}}),vertexShader:pi,fragmentShader:mi}),n=new l(this.geometry,t);return n.layers.set(M.VFX),n.renderOrder=14,n.frustumCulled=!1,{mesh:n,material:t,mode:e,age:0,life:1,radius:1,endRadius:2}}prewarm(){let e=Object.values(fi).map(e=>{let t=this._poolFor(e).acquire();return t.mesh.visible=!0,this.group.add(t.mesh),t});return()=>{for(let t of e)this._poolFor(t.mode).release(t)}}spawn(e,t,n={}){let{radius:r=.4,endRadius:i=3,life:a=.9,intensity:o=1,opacity:s=1,fresnel:c=1,displace:l=.45,turbulence:u=1,colorA:d=null,colorB:f=null,colorC:p=null,squash:m=1}=n,h=this._poolFor(e).acquire(),g=h.material.uniforms;return h.age=0,h.life=Math.max(.05,a),h.radius=r,h.endRadius=i,h.squash=m,g.uAge.value=0,g.uSeed.value=Math.random()*10,g.uIntensity.value=o,g.uOpacity.value=s,g.uFresnel.value=c,g.uDisplace.value=l,g.uTurbulence.value=u,d&&g.uColorA.value.copy(d),f&&g.uColorB.value.copy(f),p&&g.uColorC.value.copy(p),h.mesh.position.copy(t),h.mesh.scale.setScalar(r),h.mesh.visible=!0,this.group.add(h.mesh),this.active.push(h),h}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.age+=e;let r=Math.min(1,n.age/n.life);n.material.uniforms.uAge.value=r;let i=n.radius+(n.endRadius-n.radius)*A.outQuint(r);n.mesh.scale.set(i,i*n.squash,i),r>=1&&(this.active.splice(t,1),this._poolFor(n.mode).release(n))}}clear(){for(let e of this.active)this._poolFor(e.mode).release(e);this.active.length=0}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.material.dispose());this.pools.clear(),this.geometry.dispose(),this.group.parent?.remove(this.group)}},gi=Math.PI*2,_i=2.399963229728653,vi=24,yi=3,bi=Math.ceil(vi/yi),xi=128,Si=20,Ci=12,wi=4,Ti=Object.freeze({SPIRE:0,BLADE:1,SHARD:2}),V={},H=new v,U=new v,Ei=new v,Di=new v,Oi=new v;new v;var ki=new v(0,1,0),Ai=new b,ji=new _e,Mi=new _e;function Ni(e){let t=E((Math.sin(e)+Math.sin(e*1.5+1.7)*.62)/1.62*.5+.5);return t*t*(3-2*t)}var Pi=class extends He{constructor(e){super(`shard`,e)}get handlesOwnHits(){return!0}createShaders(){let e=this.ctx.environment;this.runeGeometry=new ce(1,1,1,1).rotateX(-Math.PI/2),this.runeMaterial=Xr(),this.rune=new l(this.runeGeometry,this.runeMaterial),this.rune.name=`ShardRune`,this.rune.layers.set(M.VFX),this.rune.renderOrder=6,this.rune.frustumCulled=!1,this.rune.visible=!1,this.group.add(this.rune),this.crystalMaterial=Zr(e),this._shapeKey=``,this.crystalMeshes=[],this.birthAttributes=[];for(let e=0;e<yi;e++){let t=this._buildGeometry(e),n=new se(new Float32Array(bi),1),r=new se(new Float32Array(bi),1),i=new se(new Float32Array(bi),1);for(let e=0;e<bi;e++)n.array[e]=Math.random()*10,i.array[e]=Math.random();t.setAttribute(`aSeed`,n),t.setAttribute(`aBirth`,r),t.setAttribute(`aFlow`,i);let a=new S(t,this.crystalMaterial,bi);a.name=`ShardCrystals${e}`,a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a.count=0,a.layers.set(M.WORLD),a.renderOrder=2,a.visible=!1,this.group.add(a),this.crystalMeshes.push(a),this.birthAttributes.push(r)}this.records=[];for(let e=0;e<vi;e++)this.records.push({tier:Ti.BLADE,angle:0,seatJitter:0,heightJitter:0,radiusJitter:0,leanJitter:0,yaw:0,stagger:0,eruptTime:-1,breached:!1});this.splashGeometry=new n(1,1,1,xi,Si,!0).translate(0,.5,0),this.splashMaterial=ei(),this.splash=new l(this.splashGeometry,this.splashMaterial),this.splash.name=`ShardSplash`,this.splash.layers.set(M.VFX),this.splash.renderOrder=11,this.splash.frustumCulled=!1,this.splash.visible=!1,this.group.add(this.splash),this.flareGeometry=new ce(1,1,1,1),this.flareMaterial=ri(),this.flare=new l(this.flareGeometry,this.flareMaterial),this.flare.name=`ShardFlare`,this.flare.layers.set(M.VFX),this.flare.renderOrder=20,this.flare.frustumCulled=!1,this.flare.visible=!1,this.group.add(this.flare),this.beamGeometry=qr({lances:6,nodes:32,sides:12}),this.beamGeometry.setAttribute(`aBeam`,this.beamGeometry.getAttribute(`aLance`)),this.beamGeometry.deleteAttribute(`aLance`),this.beamMaterial=oi(),this.beams=new l(this.beamGeometry,this.beamMaterial),this.beams.name=`ShardBeams`,this.beams.layers.set(M.VFX),this.beams.renderOrder=18,this.beams.frustumCulled=!1,this.beams.matrixAutoUpdate=!1,this.beams.visible=!1,this.group.add(this.beams),this._beamSlots=[];for(let e=0;e<6;e++)this._beamSlots.push({age:0,life:1,pending:null,dirX:0,dirZ:1,from:this.beamMaterial.uniforms.uOrigin.value[e],to:this.beamMaterial.uniforms.uTarget.value[e],state:this.beamMaterial.uniforms.uState.value[e]});this._burning=[];for(let e=0;e<Ci;e++)this._burning.push({dummy:null,time:0,eaten:0});this._seed=0,this._time=0,this._pulsePhase=0,this._pulse=0,this._charge=0,this._fireTimer=0,this._chargeTimer=0,this._mark=null,this._targets=[],this._ignited=!1,this._shattered=!1,this._flareAt=new v,this._runeState={radius:1,quadSize:1,grown:0,front:0,pulse:0,charge:0,fade:1,seed:0},this._splashState={radius:1,rise:0,fall:0,fade:1,seed:0},this._flareState={lit:0,charge:0,pulse:0,fade:1,seed:0}}_buildGeometry(e){let t=T.shard;return Je({seed:7.3+e*13.7,sides:t.crystalFacets,taper:t.crystalTaper,roughness:t.crystalRough,bend:t.crystalBend})}_syncGeometry(){let e=T.shard,t=`${Math.round(e.crystalFacets)}|${e.crystalTaper.toFixed(3)}|${e.crystalRough.toFixed(3)}|${e.crystalBend.toFixed(3)}`;if(t!==this._shapeKey){this._shapeKey=t;for(let e=0;e<yi;e++){let t=this.crystalMeshes[e],n=t.geometry,r=this._buildGeometry(e);for(let e of[`aSeed`,`aBirth`,`aFlow`])r.setAttribute(e,n.getAttribute(e));t.geometry=r,n.dispose()}}}createParticles(){let e=this.ctx.particles;this.mist=e.get(`shard.mist`,{capacity:2600,shape:R.SMOKE,additive:!1,curl:!0,swirl:!0,softFade:1.1}),this.mist.uniforms.uDrag.value=1.6,this.mist.uniforms.uEndSize.value=2.6,this.mist.uniforms.uSizeIn.value=.14,this.mist.uniforms.uFadeIn.value=.2,this.mist.uniforms.uFadeOut.value=.35,this.beads=e.get(`shard.beads`,{capacity:2400,shape:R.DROPLET,additive:!1,lit:!0,swirl:!0,softFade:.2}),this.beads.uniforms.uDrag.value=1.8,this.beads.uniforms.uEndSize.value=.85,this.beads.uniforms.uSizeIn.value=.06,this.beads.uniforms.uFadeIn.value=.04,this.beads.uniforms.uFadeOut.value=.8,this.glints=e.get(`shard.glints`,{capacity:2e3,shape:R.GLINT,additive:!0,curl:!0,softFade:.3}),this.glints.uniforms.uDrag.value=1.4,this.glints.uniforms.uEndSize.value=.3,this.glints.uniforms.uSizeIn.value=.05,this.glints.uniforms.uFadeIn.value=.05,this.glints.uniforms.uFadeOut.value=.4,this.drops=e.get(`shard.drops`,{capacity:2200,shape:R.DROPLET,additive:!1,lit:!0,softFade:.2}),this.drops.uniforms.uDrag.value=.15,this.drops.uniforms.uEndSize.value=.8,this.drops.uniforms.uSizeIn.value=.03,this.drops.uniforms.uFadeIn.value=.02,this.drops.uniforms.uFadeOut.value=.85,this.chips=e.get(`shard.chips`,{capacity:1200,shape:R.CHIP,additive:!1,lit:!0,softFade:.25}),this.chips.uniforms.uDrag.value=.6,this.chips.uniforms.uEndSize.value=.7,this.chips.uniforms.uSizeIn.value=.02,this.chips.uniforms.uFadeIn.value=.02,this.chips.uniforms.uFadeOut.value=.7,this.mistEmitter=new z,this.beadEmitter=new z,this.glintEmitter=new z}get impactDuration(){return Math.max(.05,T.shard.lifetime*T.global.lifetime)}get fadeDuration(){return Math.max(.05,T.shard.fadeTime)}lightShimmer(){let e=T.shard;return 1-e.lightPulse*.5+e.lightPulse*this._pulse+this._charge*.45}get instanceCount(){let e=0;for(let t of this.crystalMeshes)e+=t.count;return e}get radius(){return Math.max(.05,T.shard.zoneRadius)}_handPoint(e){let t=T.shard;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_centrePoint(e){return this.pointAt(1,e).setY(0)}_frontPoint(e){let t=this.phase===N.TRAVEL?this.u:1;return this.pointAt(t,e).setY(.12)}_flarePoint(e){return this._centrePoint(e),e.y=T.shard.flareHeight,e}_flareLit(){let e=T.shard;return A.outCubic(E((this._time-e.flareDelay)/Math.max(.01,e.flareTime)))}_ignitePop(){let e=T.shard,t=this._time-e.flareDelay;return t<0?0:e.flareIgnite*Math.exp(-t*7)*E(t/.05)}get _armed(){let e=T.shard;return e.laserEnabled?this._time>=e.flareDelay+e.flareTime+e.fireDelay:!1}_aimPoint(e,t){return e.set(t.position.x,T.dummies.height*E(T.shard.laserAim),t.position.z)}_deal(){let e=0,t=0,n=Math.random()*gi,r=Math.random()*gi;for(let i=0;i<vi;i++){let a=this.records[i];i===0?(a.tier=Ti.SPIRE,a.angle=Math.random()*gi,a.stagger=0):i%3==0?(a.tier=Ti.SHARD,a.angle=r+t++*_i,a.stagger=.5+Math.random()*.5):(a.tier=Ti.BLADE,a.angle=n+e++*_i,a.stagger=.12+Math.random()*.5),a.angle+=(Math.random()-.5)*.25,a.seatJitter=Math.random()*2-1,a.heightJitter=Math.random()*2-1,a.radiusJitter=Math.random()*2-1,a.leanJitter=Math.random()*2-1,a.yaw=Math.random()*gi,a.eruptTime=-1,a.breached=!1}}get _crystalCount(){return Math.min(vi,Math.max(1,Math.round(T.shard.crystals)))}_crystalHeight(e,t,n){let r=t.bladeHeight;return e.tier===Ti.SPIRE?r=t.spireHeight:e.tier===Ti.SHARD&&(r=t.shardHeight),Math.max(.05,r*(1+e.heightJitter*t.crystalHeightJitter*n.randomness))}_crystalRadius(e,t,n){let r=t.crystalRadius;return e.tier===Ti.SPIRE?r*=1.3:e.tier===Ti.SHARD&&(r*=1.25),Math.max(.01,r*(1+e.radiusJitter*t.crystalRadiusJitter*n.randomness))}_crystalSeat(e,t,n,r){this._centrePoint(r);let i=0;return i=e.tier===Ti.BLADE?this.radius*t.bladeSeat:e.tier===Ti.SHARD?this.radius*t.shardSeat:.08,i*=1+e.seatJitter*t.crystalSeatJitter*n.randomness,r.x+=Math.cos(e.angle)*i,r.z+=Math.sin(e.angle)*i,r}_crystalLean(e,t,n){Di.set(Math.cos(e.angle),0,Math.sin(e.angle));let r=t.bladeLean;return e.tier===Ti.SPIRE?r=.05:e.tier===Ti.SHARD&&(r=t.shardLean),r*(1+e.leanJitter*t.crystalLeanJitter*n.randomness)}_emergence(e,t){if(e.eruptTime<0)return-1;let n=this._time-e.eruptTime;if(n<0)return-1;let r=Math.max(.02,t.crystalTime),i=1+t.crystalOvershoot;if(n<=r)return A.outQuint(n/r)*i;let a=E((n-r)/Math.max(.05,t.crystalSettle));return i-t.crystalOvershoot*A.inQuad(a)}_updateCrystals(e){let t=T.shard,n=T.global,r=this._crystalCount,i=Math.max(.02,t.gemBirthFade),a=[0,0,0],o=!1;for(let s=0;s<r;s++){let r=this.records[s],c=s%yi,l=s/yi|0,u=this._emergence(r,t);if(u<0){Ai.position.set(0,-999,0),Ai.quaternion.identity(),Ai.scale.setScalar(1e-4),Ai.updateMatrix(),this.crystalMeshes[c].setMatrixAt(l,Ai.matrix),this.birthAttributes[c].array[l]=0,a[c]=Math.max(a[c],l+1);continue}o=!0;let d=this._crystalHeight(r,t,n),f=this._crystalRadius(r,t,n),p=this._crystalLean(r,t,n);!r.breached&&u>.2&&(r.breached=!0,this._breachFx(r,t,n,f,d)),Oi.crossVectors(ki,Di),Oi.lengthSq()<1e-8&&Oi.set(1,0,0),Oi.normalize(),Mi.setFromAxisAngle(Oi,p),ji.setFromAxisAngle(ki,r.yaw*t.crystalTwist),Mi.multiply(ji);let m=Math.min(1,u);this._crystalSeat(r,t,n,Ai.position),Ai.position.y=(u-1)*d*.85,e>0&&(Ai.position.y-=A.inCubic(e)*(d+f+.5)),Ai.quaternion.copy(Mi),Ai.scale.set(f*2,d,f*2).multiplyScalar(ze(.84,1,m)),Ai.updateMatrix(),this.crystalMeshes[c].setMatrixAt(l,Ai.matrix),this.birthAttributes[c].array[l]=E(1-(this._time-r.eruptTime)/i),a[c]=Math.max(a[c],l+1)}for(let e=0;e<yi;e++){let t=this.crystalMeshes[e];t.count=o?a[e]:0,t.visible=o&&a[e]>0,t.instanceMatrix.needsUpdate=!0,this.birthAttributes[e].needsUpdate=!0}}_crystalTip(e,t,n,r){let i=this._crystalHeight(e,t,n);this._crystalSeat(e,t,n,r);let a=this._crystalLean(e,t,n);return r.y+=Math.cos(a)*i,r.addScaledVector(Di,Math.sin(a)*i),r}onSpawn(){this.mistEmitter.reset(),this.beadEmitter.reset(),this.glintEmitter.reset(),this._time=0,this._charge=0,this._fireTimer=Math.max(0,T.shard.laserInterval),this._chargeTimer=0,this._mark=null,this._targets.length=0,this._ignited=!1,this._shattered=!1,this.beams.visible=!1,this._pulsePhase=Math.random()*40,this._pulse=0,this._seed=Math.random()*100,this._deal();for(let e of this._beamSlots)this._retireBeam(e);for(let e of this._burning)e.dummy=null;this._sync(1,0),this._muzzleFx()}_sync(e,t){let n=T.shard,r=T.global,i=this.phase===N.TRAVEL;this._centrePoint(U);let a=this.radius,o=i?0:this._time,s=this._pulse*E(e),c=this._runeState;c.radius=a,c.quadSize=(a+1.2)*2,c.grown=i?0:a*A.outQuint(E(o/Math.max(.01,n.runeTime))),c.front=i?0:1-E(o/Math.max(.01,n.runeTime)),c.pulse=s,c.charge=this._charge,c.fade=i?0:e,c.seed=this._seed,this.runeMaterial.userData.sync(c),this.rune.visible=!i,this.rune.position.set(U.x,n.runeHeight,U.z),this.rune.scale.set(c.quadSize,1,c.quadSize);let l=i?0:this._flareLit();this._flarePoint(this._flareAt);let u=this._flareState;u.lit=l*(1+this._ignitePop())*ze(1,.15,A.inQuad(E(t))),u.charge=this._charge,u.pulse=s,u.fade=e,u.seed=this._seed,this.flareMaterial.userData.sync(u),this.flare.visible=!i&&l>.001&&e>.001,this.flare.position.copy(this._flareAt),this._syncGeometry(),this.crystalMaterial.userData.sync(this._flareAt,l*e,this._charge);let d=t>0?E(this.fadeTime/Math.max(.05,n.crystalSinkTime)):0;this._updateCrystals(d);let f=n.splashRise+n.splashHold+n.splashFall,p=this._splashState;p.radius=a*n.splashRadius,p.rise=i?0:A.outQuint(E(o/Math.max(.01,n.splashRise))),p.fall=i?0:A.inQuad(E((o-n.splashRise-n.splashHold)/Math.max(.01,n.splashFall))),p.fade=e,p.seed=this._seed,this.splashMaterial.userData.sync(p),this.splash.visible=!i&&o<f&&p.rise>.001,this.splash.position.set(U.x,.02,U.z),this.beamMaterial.userData.sync(),this.mist.setGradient(j(n.colorMistA),j(n.colorMistB),j(n.colorMistC),j(n.colorMistD)),this.mist.uniforms.uGravity.value.set(0,n.mistRise,0),this.mist.uniforms.uSizeScale.value=n.mistSize*r.particleSize,this.mist.uniforms.uLifeScale.value=n.mistLifetime*.5*r.particleLifetime,this.mist.uniforms.uSpeedScale.value=n.mistSpeed*r.particleSpeed,this.mist.uniforms.uOpacity.value=n.mistOpacity*r.opacity,this.mist.uniforms.uTurbulence.value=n.mistTurbulence*.5*r.turbulence,this.mist.uniforms.uSwirl.value=n.mistSwirl,this.mist.uniforms.uSwirlExpand.value=n.mistSwirlExpand,this.beads.setGradient(j(n.colorBeadA),j(n.colorBeadB),j(n.colorBeadC),j(n.colorBeadD)),this.beads.uniforms.uGravity.value.set(0,n.beadRise,0),this.beads.uniforms.uSizeScale.value=n.beadSize*r.particleSize*7,this.beads.uniforms.uLifeScale.value=n.beadLifetime*.5*r.particleLifetime,this.beads.uniforms.uSpeedScale.value=r.particleSpeed,this.beads.uniforms.uOpacity.value=r.opacity,this.beads.uniforms.uSwirl.value=n.beadSwirl,this.beads.uniforms.uSwirlExpand.value=.35,this.glints.setGradient(j(n.colorGlintA),j(n.colorGlintB),j(n.colorGlintC),j(n.colorGlintD)),this.glints.uniforms.uGravity.value.set(0,n.beadRise*.6,0),this.glints.uniforms.uSizeScale.value=n.glintSize*r.particleSize*7,this.glints.uniforms.uLifeScale.value=n.glintLifetime*.5*r.particleLifetime,this.glints.uniforms.uSpeedScale.value=r.particleSpeed,this.glints.uniforms.uOpacity.value=r.opacity,this.glints.uniforms.uGlow.value=1.6*r.glow,this.glints.uniforms.uTurbulence.value=.5*r.turbulence,this.drops.setGradient(j(n.colorDropA),j(n.colorDropB),j(n.colorDropC),j(n.colorDropD)),this.drops.uniforms.uGravity.value.set(0,-9,0),this.drops.uniforms.uSizeScale.value=n.splashDropSize*r.particleSize*7,this.drops.uniforms.uLifeScale.value=n.splashDropLife*.5*r.particleLifetime,this.drops.uniforms.uSpeedScale.value=r.particleSpeed,this.drops.uniforms.uOpacity.value=r.opacity,this.chips.setGradient(j(n.colorGemRim),j(n.colorGem),j(n.colorGemDeep),j(n.colorGemBase)),this.chips.uniforms.uGravity.value.set(0,-9.5,0),this.chips.uniforms.uSizeScale.value=r.particleSize,this.chips.uniforms.uLifeScale.value=.6*r.particleLifetime,this.chips.uniforms.uSpeedScale.value=r.particleSpeed,this.chips.uniforms.uOpacity.value=r.opacity}_retireBeam(e){e.age=0,e.pending=null,e.state.set(0,e.state.y,1,0)}_freeBeam(){for(let e of this._beamSlots)if(e.state.w<.5)return e;return null}_aim(e,t){let n=T.shard;if(!this._armed||t<.5){this._mark=null,this._chargeTimer=0,this._charge=Math.max(0,this._charge-e*3.2);return}if(this._fireTimer+=e,this._mark&&!this._mark.alive&&(this._mark=null,this._chargeTimer=0),!this._mark){if(this._fireTimer<Math.max(.02,n.laserInterval)){this._charge=Math.max(0,this._charge-e*2.4);return}this._centrePoint(U);let t=this.ctx.dummies?.findTargets?.(U.x,U.z,n.laserRange,this._targets);if(this._mark=t&&t.length?t[0]:null,this._chargeTimer=0,!this._mark){this._charge=Math.max(0,this._charge-e*2.4);return}}this._chargeTimer+=e;let r=Math.max(.01,n.laserWarmup);if(this._charge=E(this._chargeTimer/r),this._chargeTimer<r)return;let i=Math.max(1,Math.round(n.laserVolley));if(this._fireBeam(this._mark),i>1)for(let e=1;e<i&&e<this._targets.length;e++){let t=this._targets[e];t!==this._mark&&t.alive&&this._fireBeam(t)}this._mark=null,this._chargeTimer=0,this._fireTimer=0}_fireBeam(e){let t=T.shard,n=T.global,r=this._freeBeam();if(!r)return;r.from.copy(this._flareAt),this._aimPoint(r.to,e);let i=r.to.x-r.from.x,a=r.to.z-r.from.z,o=Math.hypot(i,a);r.dirX=o>1e-4?i/o:this.direction.x,r.dirZ=o>1e-4?a/o:this.direction.z,r.age=0,r.life=Math.max(.05,t.laserLife),r.pending=e,r.state.set(0,Math.random()*10,Math.max(.01,t.laserWidth),1),this._charge=1,this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.4*n.explosionIntensity),this.ctx.shake.add(t.laserShake*n.explosionIntensity*n.cameraShake,4,26),this.ctx.flash.trigger(j(t.colorFlash),t.laserFlash*n.explosionIntensity),this._muzzleGlints(r.dirX,r.dirZ)}_stepBeams(e){let t=T.shard,n=!1;for(let r of this._beamSlots){if(r.state.w<.5)continue;n=!0,r.age+=e;let i=E(r.age/r.life);if(r.state.x=i,r.pending&&i>=t.beamStrike){let e=r.pending;r.pending=null,e.alive&&e.kill(r.dirX,r.dirZ,t.laserHit,!1)&&(this._impactFx(r.to,r.dirX,r.dirZ,e),this._ignite(e))}i>=1&&this._retireBeam(r)}this.beams.visible=n}_ignite(e){if(T.shard.burn.enabled){for(let t of this._burning)if(!t.dummy){t.dummy=e,t.time=0,t.eaten=0;return}}}_burn(e){let t=T.shard.burn;for(let n of this._burning){let r=n.dummy;if(r){if(r.state===`gone`||r.alive){n.dummy=null;continue}n.time+=e,r.corrode(E(n.time*Math.max(0,t.stain)),t.look),!(n.time<t.onset)&&(n.eaten=Math.min(1,n.eaten+Math.max(0,t.rate)*e),r.consume(n.eaten),n.eaten>=1&&(n.dummy=null))}}}_emitDefaults(e){V.inherit=null,V.anchor=null,V.spin=0,V.tint=null,V.time=e,V.sizeVariance=.6,V.lifeVariance=.45,V.speedVariance=.7}_muzzleFx(){let e=T.shard,t=T.global;this._handPoint(H),this.ctx.bursts.spawn(fi.AIR,H,{radius:e.muzzleSize*.25,endRadius:e.muzzleSize*t.explosionIntensity,life:.3,intensity:e.muzzleIntensity,opacity:.6,fresnel:2,displace:.4,colorA:j(e.colorBurstA),colorB:j(e.colorBurstB),colorC:j(e.colorBurstC)}),this._emitDefaults(I.uTime.value),V.position=H,V.radius=.16,V.direction=Ei.copy(this.direction),V.speed=3.2,V.spread=.6,V.size=.09,V.life=e.beadLifetime*.4,this.beads.emit(Math.round(e.seedBeads*t.particleCount),V),V.size=.08,V.life=e.glintLifetime*.5,this.glints.emit(Math.round(e.seedBeads*.6*t.particleCount),V),this.ctx.flash.trigger(j(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.4*t.explosionIntensity}_creepFx(e){let t=T.shard,n=T.global,r=Math.round(this.beadEmitter.tick(e,t.creepRate)*n.particleCount);if(r<=0)return;this._emitDefaults(I.uTime.value),V.direction=Ei.copy(this.direction).multiplyScalar(.3).setY(1).normalize(),V.speed=1.6,V.spread=.9,V.size=.07,V.life=t.beadLifetime*.35;let i=r,a=Math.ceil(r/Math.min(r,wi));for(;i>0;){this.pointAt(O(.15,1)*this.u,H).setY(.08),V.position=H,V.radius=.22;let e=Math.min(a,i);this.beads.emit(e,V),this.glints.emit(Math.max(1,e>>1),V),i-=a}}_breachFx(e,t,n,r,i){let a=I.uTime.value;this._crystalSeat(e,t,n,H),H.y=.05,this._emitDefaults(a),V.position=H,V.radius=r*.8,V.direction=Ei.set(0,1,0),V.speed=2.8+i*.6,V.spread=.8,V.size=.08,V.life=t.splashDropLife*.7,this.drops.emit(Math.round(14*n.particleCount),V),V.size=.9,V.speed=1.2,V.spread=.6,V.life=t.mistLifetime*.6,V.anchor=U,this.mist.emit(Math.round(4*n.particleCount),V),V.anchor=null,V.size=.07,V.speed=2,V.spread=1,V.life=t.glintLifetime*.6,this.glints.emit(Math.round(8*n.particleCount),V)}_muzzleGlints(e,t){let n=T.shard,r=T.global;this._centrePoint(U),this._emitDefaults(I.uTime.value),V.position=this._flareAt,V.radius=.2,V.direction=Ei.set(e,.35,t).normalize(),V.speed=3,V.spread=.9,V.size=.08,V.life=n.glintLifetime*.6,this.glints.emit(Math.round(30*r.particleCount),V),V.size=.08,V.speed=2,V.life=n.beadLifetime*.5,V.anchor=U,this.beads.emit(Math.round(14*r.particleCount),V)}_impactFx(e,t,n,r){let i=T.shard,a=T.global,o=I.uTime.value;H.copy(e),Ei.set(t,.45,n).normalize(),this._emitDefaults(o),V.position=H,V.radius=.2,V.direction=Ei,V.speed=4.2,V.speedVariance=.85,V.spread=.8,V.size=.09,V.life=i.beadLifetime*.6,this.beads.emit(Math.round(i.impactBeads*a.particleCount),V),V.size=.08,V.speed=5,V.life=i.glintLifetime*.7,this.glints.emit(Math.round(i.impactGlints*a.particleCount),V),V.size=.8,V.speed=1.6,V.spread=.9,V.life=i.mistLifetime*.5,V.anchor=H,this.mist.emit(Math.round(8*a.particleCount),V),V.anchor=null,H.set(r.position.x,0,r.position.z),this.ctx.decals.spawn(ci.SCORCH,H,{radius:i.impactScorch,life:i.stainLife*.7,intensity:i.stainIntensity,colorA:j(i.colorScorch),colorB:j(i.colorScorchEdge),height:.02})}_auraFx(e,t){let n=T.shard,r=T.global,i=I.uTime.value;this._centrePoint(U);let a=this.radius,o=1+this._pulse*n.pulseDepth+this._charge*.6,s=n.flareHeight;if(this._time>=n.mistDelay){let c=Math.round(this.mistEmitter.tick(e,n.mistRate*t*o)*r.particleCount);if(c>0){this._emitDefaults(i),V.anchor=U,V.speed=n.mistSpeed,V.spread=.5,V.size=.85,V.life=n.mistLifetime,V.spin=.3;let e=Math.ceil(c/Math.min(c,wi));for(;c>0;){let t=Math.random()*gi,n=a*O(.3,.7);H.set(U.x+Math.cos(t)*n,O(.05,s*.6),U.z+Math.sin(t)*n),V.position=H,V.radius=.3,V.direction=Ei.set(-Math.cos(t)*.4,1,-Math.sin(t)*.4).normalize(),this.mist.emit(Math.min(e,c),V),c-=e}}}let c=Math.round(this.beadEmitter.tick(e,n.beadRate*t*o)*r.particleCount);if(c>0){this._emitDefaults(i);let e=Math.random()*gi,t=a*O(.15,.6);H.set(U.x+Math.cos(e)*t,O(.2,s*1.5),U.z+Math.sin(e)*t),V.position=H,V.radius=.35,V.anchor=U,V.direction=Ei.set(0,1,0),V.speed=n.beadSpeed,V.spread=1,V.size=.1,V.life=n.beadLifetime,this.beads.emit(c,V)}let l=Math.round(this.glintEmitter.tick(e,n.glintRate*t*o)*r.particleCount);if(l>0){this._emitDefaults(i);let e=Math.random()*gi,t=a*O(.1,.55);H.set(U.x+Math.cos(e)*t,O(.3,s*1.6),U.z+Math.sin(e)*t),V.position=H,V.radius=.4,V.direction=Ei.set(0,1,0),V.speed=.4,V.spread=1,V.size=.07,V.life=n.glintLifetime,this.glints.emit(l,V)}}onTravel(e){this._sync(1,0),this._frontPoint(this.position),this.position.y+=.35,this._creepFx(e),this.ctx.shake.rumble(T.shard.rumble*T.global.cameraShake,e)}onImpact(){let e=T.shard,t=T.global,n=I.uTime.value;this._time=0;let r=this._centrePoint(U);for(let t=0;t<vi;t++){let n=this.records[t];n.eruptTime=e.crystalDelay+n.stagger*e.crystalStagger}this.ctx.decals.spawn(ci.RIPPLE,r,{radius:this.radius*e.splashRipple*t.explosionIntensity,life:1,width:.07,intensity:.4,colorA:j(e.colorWater),colorB:j(e.colorWaterRim)}),this.ctx.decals.spawn(ci.SCORCH,r,{radius:this.radius*.9,life:e.stainLife,intensity:e.stainIntensity,colorA:j(e.colorScorch),colorB:j(e.colorScorchEdge),height:.012});let i=Math.round(e.splashDrops*t.particleCount);if(i>0){this._emitDefaults(n),V.size=.1,V.life=e.splashDropLife,V.speedVariance=.6;let t=this.radius*e.splashRadius,a=Math.ceil(i/8),o=i;for(;o>0;){let n=Math.random()*gi;H.set(r.x+Math.cos(n)*t,.15,r.z+Math.sin(n)*t),V.position=H,V.radius=.2,V.direction=Ei.set(Math.cos(n)*.55,1,Math.sin(n)*.55).normalize(),V.speed=e.splashDropSpeed,V.spread=.35,this.drops.emit(Math.min(a,o),V),o-=a}}this._emitDefaults(n),V.position=r,V.radius=this.radius*.5,V.anchor=r,V.direction=Ei.set(0,1,0),V.speed=e.mistSpeed*2.6,V.spread=.9,V.size=1.2,V.life=e.mistLifetime*.9,V.spin=.35,this.mist.emit(Math.round(e.mistBurst*t.particleCount),V),this.ctx.shake.add(e.igniteShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),18),this.lightBoost=e.lightIntensity*.9*t.explosionIntensity}onFade(e,t){let n=T.shard,r=T.global,i=this._time;this._time+=e;let a=t<=1?0:E(t-1),o=1-A.inQuad(a);this._pulsePhase+=e*Math.max(0,n.pulseRate),this._pulse=Ni(this._pulsePhase)*(1-a*.6),!this._ignited&&i<n.flareDelay&&this._time>=n.flareDelay&&e>0&&(this._ignited=!0,this._igniteFx()),this._aim(e,o),this._stepBeams(e),this._burn(e),this._sync(o,a),this._centrePoint(this.position),this.position.y=ze(.4,n.flareHeight,E(n.lightHeight)*this._flareLit()),this._auraFx(e,o*(t<=1?1:.3)),this.ctx.shake.rumble(n.holdShake*o*r.cameraShake,e),a>0&&!this._shattered&&e>0&&(this._shattered=!0,this._shatterFx())}_igniteFx(){let e=T.shard,t=T.global,n=I.uTime.value;this._flarePoint(H),this._centrePoint(U),this._emitDefaults(n),V.position=H,V.radius=.5,V.anchor=U,V.direction=Ei.set(0,.15,0).normalize(),V.speed=e.beadSpeed*2.2,V.spread=1,V.size=.1,V.life=e.beadLifetime*1.2,this.beads.emit(Math.round(e.beadBurst*t.particleCount),V),V.anchor=null,V.size=.09,V.speed=3,V.life=e.glintLifetime,this.glints.emit(Math.round(e.beadBurst*.5*t.particleCount),V),this.ctx.shake.add(.2*t.explosionIntensity*t.cameraShake,2.6,22),this.ctx.flash.trigger(j(e.colorFlash),e.igniteFlash*t.explosionIntensity),this.lightBoost=Math.max(this.lightBoost,e.lightIntensity*1.1*t.explosionIntensity)}_shatterFx(){let e=T.shard,t=T.global,n=I.uTime.value,r=this._crystalCount,i=Math.round(e.shatterChips*t.particleCount);if(i<=0)return;this._emitDefaults(n),V.direction=Ei.set(0,1,0),V.speed=3.2,V.spread=.9,V.size=.12,V.sizeVariance=.7,V.life=1.1,V.spin=6;let a=Math.max(1,Math.round(i/r));for(let n=0;n<r;n++){let r=this.records[n];r.eruptTime<0||(this._crystalTip(r,e,t,H),H.y*=O(.3,.9),V.position=H,V.radius=.25,this.chips.emit(a,V),this.glints.emit(Math.max(1,a>>2),V))}}onDestroy(){for(let e of this._beamSlots)this._retireBeam(e);for(let e of this._burning)e.dummy=null;this._mark=null,this._targets.length=0,this.rune.visible=!1,this.splash.visible=!1,this.flare.visible=!1,this.beams.visible=!1;for(let e of this.crystalMeshes)e.count=0,e.visible=!1;this.runeMaterial.uniforms.uFade.value=0,this.flareMaterial.uniforms.uLit.value=0,this.splashMaterial.uniforms.uRise.value=0}dispose(){this.runeGeometry.dispose();for(let e of this.crystalMeshes)e.geometry.dispose();this.splashGeometry.dispose(),this.flareGeometry.dispose(),this.beamGeometry.dispose(),this.runeMaterial.dispose(),this.crystalMaterial.dispose(),this.splashMaterial.dispose(),this.flareMaterial.dispose(),this.beamMaterial.dispose(),super.dispose()}},Fi=new v,Ii=new v,Li=new v,Ri=new v,zi=new v,Bi=new v,Vi=new v,Hi=new v,Ui=new _e,Wi=new _e,Gi=new g,Ki=new i,qi=[0,0,0,0],Ji=[0,0,0,0],Yi=class{constructor(e){this.material=e,this.uniforms=e.userData.uniforms,this.geometry=null,this.capacity=0,this.mesh=null,this.mesh=new l(this._allocate(3),e),this.mesh.name=`IceStatue`,this.mesh.customDepthMaterial=e.userData.depth,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.layers.set(M.SHAPED),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.visible=!1,this.dummy=null,this.age=0,this.base=0,this.top=1.8,this.centre=new v,this.chunks=0,this.shattered=!1,this.flying=0,this.pivot=new Float32Array(144),this.radius=new Float32Array(48),this.offset=new Float32Array(144),this.velocity=new Float32Array(144),this.rotation=new Float32Array(192),this.spinAxis=new Float32Array(144),this.spinRate=new Float32Array(48),this.resting=new Uint8Array(48),this._area=new Float32Array(48),this._sum=new Float32Array(144),this._seeds=new Float32Array(144),this._meshes=[],this._posed=new Float32Array,this._normals=new Float32Array}get visible(){return this.mesh.visible}_allocate(e){let t=new he,n=(n,r)=>{let i=new C(new Float32Array(e*r),r);i.setUsage(ve),t.setAttribute(n,i)};return n(`position`,3),n(`normal`,3),n(`aFlat`,3),n(`aPivot`,3),n(`aCell`,1),n(`aEdge`,1),t.setDrawRange(0,0),this.capacity=e,this.geometry?.dispose(),this.geometry=t,this.mesh&&(this.mesh.geometry=t),t}bake(e,t,n){let r=e.skinnedMeshes(this._meshes);if(r.length===0)return!1;let i=0,a=0;for(let e of r){let t=e.geometry;i+=t.attributes.position.count,a+=t.index?t.index.count:t.attributes.position.count}a>this.capacity&&this._allocate(a),this._posed.length<i*3&&(this._posed=new Float32Array(i*3),this._normals=new Float32Array(i*3));let o=this._posed,s=this._normals,c=1/0,l=-1/0,u=0,d=0,f=0;for(let e of r){let t=e.geometry.attributes.position.count,n=e.geometry.attributes.normal;for(let r=0;r<t;r++){e.getVertexPosition(r,Fi).applyMatrix4(e.matrixWorld);let t=(f+r)*3;o[t]=Fi.x,o[t+1]=Fi.y,o[t+2]=Fi.z,Fi.y<c&&(c=Fi.y),Fi.y>l&&(l=Fi.y),u+=Fi.x,d+=Fi.z,n?(Qi(e,r,Ii),s[t]=Ii.x,s[t+1]=Ii.y,s[t+2]=Ii.z):(s[t]=0,s[t+1]=1,s[t+2]=0)}f+=t}this.base=c,this.top=l,this.centre.set(u/i,(c+l)*.5,d/i);let p=Math.max(1,Math.min(48,Math.round(t))),m=this._seeds,h=Math.max(.1,l-c),g=Math.sqrt(h*1.1/p)*.55,_=0,v=n*7.31+.17,y=()=>(v=(v*9301+49297)%233280,v/233280);for(let e=0;e<p;e++){let e=-1;for(let t=0;t<24&&e<0;t++){let n=Math.floor(y()*i),r=o[n*3],a=o[n*3+1],s=o[n*3+2],c=!0;for(let e=0;e<_;e++){let t=m[e*3]-r,n=m[e*3+1]-a,i=m[e*3+2]-s;if(t*t+n*n+i*i<g*g){c=!1;break}}(c||t===23)&&(e=n)}m[_*3]=o[e*3],m[_*3+1]=o[e*3+1],m[_*3+2]=o[e*3+2],_++}this.chunks=_;let b=this.geometry,x=b.attributes.position.array,S=b.attributes.normal.array,ee=b.attributes.aFlat.array,te=b.attributes.aPivot.array,ne=b.attributes.aCell.array,re=b.attributes.aEdge.array;this._area.fill(0),this._sum.fill(0);let ie=0;f=0;for(let e of r){let t=e.geometry,n=t.attributes.position.count,r=t.index,i=r?r.count/3:n/3;for(let e=0;e<i;e++){let t=f+(r?r.getX(e*3):e*3),n=f+(r?r.getX(e*3+1):e*3+1),i=f+(r?r.getX(e*3+2):e*3+2);Li.fromArray(o,t*3),Ri.fromArray(o,n*3),zi.fromArray(o,i*3),Bi.subVectors(Ri,Li),Vi.subVectors(zi,Li),Ii.crossVectors(Bi,Vi);let a=Ii.length()*.5;a>1e-12?Ii.multiplyScalar(1/(a*2)):Ii.set(0,1,0);let c=(Li.x+Ri.x+zi.x)/3,l=(Li.y+Ri.y+zi.y)/3,u=(Li.z+Ri.z+zi.z)/3,d=Xi(m,_,c,l,u);this._area[d]+=a,this._sum[d*3]+=c*a,this._sum[d*3+1]+=l*a,this._sum[d*3+2]+=u*a;for(let e=0;e<3;e++){let r=e===0?t:e===1?n:i,a=ie*3;x[a]=o[r*3],x[a+1]=o[r*3+1],x[a+2]=o[r*3+2],S[a]=s[r*3],S[a+1]=s[r*3+1],S[a+2]=s[r*3+2],ee[a]=Ii.x,ee[a+1]=Ii.y,ee[a+2]=Ii.z,ne[ie]=d,re[ie]=Zi(m,_,x[a],x[a+1],x[a+2]),ie++}}f+=n}for(let e=0;e<_;e++){let t=this._area[e];t>1e-9?(this.pivot[e*3]=this._sum[e*3]/t,this.pivot[e*3+1]=this._sum[e*3+1]/t,this.pivot[e*3+2]=this._sum[e*3+2]/t):(this.pivot[e*3]=m[e*3],this.pivot[e*3+1]=m[e*3+1],this.pivot[e*3+2]=m[e*3+2]),this.radius[e]=.02}for(let e=0;e<ie;e++){let t=ne[e],n=e*3;te[n]=this.pivot[t*3],te[n+1]=this.pivot[t*3+1],te[n+2]=this.pivot[t*3+2];let r=x[n]-te[n],i=x[n+1]-te[n+1],a=x[n+2]-te[n+2],o=Math.sqrt(r*r+i*i+a*a);o>this.radius[t]&&(this.radius[t]=o)}for(let e of[`position`,`normal`,`aFlat`,`aPivot`,`aCell`,`aEdge`])b.attributes[e].needsUpdate=!0;b.setDrawRange(0,ie),this.offset.fill(0),this.velocity.fill(0),this.resting.fill(0),this.spinRate.fill(0);for(let e=0;e<48;e++)this.rotation[e*4]=0,this.rotation[e*4+1]=0,this.rotation[e*4+2]=0,this.rotation[e*4+3]=1;this.shattered=!1,this.flying=0,this.age=0,this.dummy=e,this._writeChunks(1,0);let ae=this.uniforms;return ae.uSeed.value=n,ae.uBaseY.value=c,ae.uTopY.value=l,ae.uFreeze.value=0,ae.uFrostLine.value=c-.2,ae.uCrack.value=0,ae.uShatter.value=0,ae.uMelt.value=0,this.mesh.visible=!0,!0}shatter(e,t){if(!this.shattered){this.shattered=!0,this.uniforms.uShatter.value=1,this.uniforms.uCrack.value=0;for(let n=0;n<this.chunks;n++){let r=n*3,i=this.pivot[r]-this.centre.x,a=this.pivot[r+2]-this.centre.z,o=Math.hypot(i,a);o>1e-4?(i/=o,a/=o):(i=e.x,a=e.z);let s=(this.pivot[r+1]-this.base)/Math.max(.1,this.top-this.base),c=t.speed*O(.55,1.35)*(.7+.6*s);this.velocity[r]=(i+e.x*t.out)*c,this.velocity[r+1]=t.lift*O(.3,1.2)*(.5+.7*s),this.velocity[r+2]=(a+e.z*t.out)*c,Hi.set(O(-1,1),O(-1,1),O(-1,1)).normalize(),this.spinAxis[r]=Hi.x,this.spinAxis[r+1]=Hi.y,this.spinAxis[r+2]=Hi.z,this.spinRate[n]=O(.4,1)*t.spin*(Math.random()<.5?-1:1),this.resting[n]=0}this.flying=this.chunks}}update(e,t,n,r=null){if(this.age+=e,!this.shattered)return;let i=0;for(let n=0;n<this.chunks;n++){let a=n*3,o=this.radius[n];if(!this.resting[n]&&e>0){this.velocity[a+1]+=t.gravity*e,this.offset[a]+=this.velocity[a]*e,this.offset[a+1]+=this.velocity[a+1]*e,this.offset[a+2]+=this.velocity[a+2]*e;let s=o*.55-this.pivot[a+1];if(this.offset[a+1]<=s&&(this.offset[a+1]=s,this.velocity[a+1]<0)){let e=-this.velocity[a+1];this.velocity[a+1]=e*t.bounce,this.velocity[a]*=t.friction,this.velocity[a+2]*=t.friction,this.spinRate[n]*=.45,e>2.5&&r&&r(n,e);let i=this.velocity[a],o=this.velocity[a+1],s=this.velocity[a+2];i*i+o*o+s*s<.35&&(this.resting[n]=1,this.velocity[a]=0,this.velocity[a+1]=0,this.velocity[a+2]=0,this.spinRate[n]=0)}this.spinRate[n]!==0&&(Hi.fromArray(this.spinAxis,a),Ui.setFromAxisAngle(Hi,this.spinRate[n]*e),Wi.fromArray(this.rotation,n*4).premultiply(Ui).normalize(),Wi.toArray(this.rotation,n*4)),this.resting[n]||i++}}this.flying=i,this._writeChunks(1-n*.65,n)}_writeChunks(e,t){let n=this.uniforms.uChunkPos.value,r=this.uniforms.uChunkRot.value;for(let i=0;i<48;i++){let a=i*3,o=i*4;n[o]=this.offset[a],n[o+1]=this.offset[a+1]-t*this.radius[i]*.9,n[o+2]=this.offset[a+2],n[o+3]=e,r[o]=this.rotation[o],r[o+1]=this.rotation[o+1],r[o+2]=this.rotation[o+2],r[o+3]=this.rotation[o+3]}}chunkPosition(e,t){let n=e*3;return t.set(this.pivot[n]+this.offset[n],this.pivot[n+1]+this.offset[n+1],this.pivot[n+2]+this.offset[n+2])}hide(){this.mesh.visible=!1,this.dummy=null,this.shattered=!1,this.flying=0}dispose(){this.geometry?.dispose(),this.mesh.parent?.remove(this.mesh)}};function Xi(e,t,n,r,i){let a=0,o=1/0;for(let s=0;s<t;s++){let t=e[s*3]-n,c=e[s*3+1]-r,l=e[s*3+2]-i,u=t*t+c*c+l*l;u<o&&(o=u,a=s)}return a}function Zi(e,t,n,r,i){let a=1/0,o=1/0;for(let s=0;s<t;s++){let t=e[s*3]-n,c=e[s*3+1]-r,l=e[s*3+2]-i,u=t*t+c*c+l*l;u<a?(o=a,a=u):u<o&&(o=u)}return o===1/0?1:Math.sqrt(o)-Math.sqrt(a)}function Qi(e,t,n){let r=e.geometry,i=e.skeleton,a=r.attributes.normal,o=r.attributes.skinIndex,s=r.attributes.skinWeight;n.fromBufferAttribute(a,t),Gi.setFromMatrix4(e.bindMatrix),n.applyMatrix3(Gi);for(let e=0;e<4;e++)qi[e]=o.getComponent(t,e),Ji[e]=s.getComponent(t,e);Li.set(0,0,0);for(let e=0;e<4;e++){let t=Ji[e];if(t===0)continue;let r=i.bones[qi[e]];Ki.multiplyMatrices(r.matrixWorld,i.boneInverses[qi[e]]),Gi.setFromMatrix4(Ki),Ri.copy(n).applyMatrix3(Gi),Li.addScaledVector(Ri,t)}return Gi.setFromMatrix4(e.bindMatrixInverse),Li.applyMatrix3(Gi),Gi.setFromMatrix4(e.matrixWorld),Li.applyMatrix3(Gi),n.copy(Li).normalize()}function $i(e,t,n=null){let r=e.onBeforeCompile;e.onBeforeCompile=function(e,n){r&&r.call(this,e,n),t.call(this,e,n)};let i=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=function(){return`${i()}|${n??t.toString()}`},e}function ea(e,t,n){return e.includes(t)?e.replace(t,n):(console.warn(`[shaderPatch] token not found: ${t}`),e)}var ta=`
  uniform vec3  uColorDeep;
  uniform vec3  uColorIce;
  uniform vec3  uColorFrost;
  uniform vec3  uColorGlow;
  uniform sampler2D uEnvMap;
  uniform float uEnvStrength;
  uniform vec3  uSunColor;
  uniform float uSunSpec;
`,na=`
  #define ICE_TAU 6.283185307179586

  vec2 iceEquirect(vec3 d) {
    float u = atan(d.z, d.x) * 0.15915494309 + 0.5;
    float v = asin(clamp(d.y, -1.0, 1.0)) * 0.31830988618 + 0.5;
    return vec2(u, v);
  }

  /* The stage probe, seen in the ice. */
  vec3 iceEnv(vec3 dir) {
    return texture2D(uEnvMap, iceEquirect(dir)).rgb * uEnvStrength;
  }

  /* Ice has an index of 1.31: almost nothing head-on, everything at a graze. */
  float iceFresnel(float NdotV, float power) {
    return 0.02 + 0.98 * pow(1.0 - NdotV, power);
  }

  /* One tight sun highlight. */
  vec3 iceSpecular(vec3 N, vec3 V, vec3 L, float shininess) {
    vec3 H = normalize(L + V);
    return uSunColor * pow(max(dot(N, H), 0.0), shininess) * uSunSpec;
  }

  /* Two-band frost: white where the air is trapped, clear elsewhere. */
  float iceFrostPatch(vec3 p, float scale, float seed) {
    return smoothstep(0.25, 0.72, fbm3(p * scale + seed) * 0.5 + 0.5);
  }

  /* F2 - F1 Voronoi in the plane: cells with a distance to their edges. */
  float iceVoronoiEdge(vec2 p, out float id) {
    vec2 n = floor(p);
    vec2 f = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    id = 0.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < d1) {
          d2 = d1;
          d1 = d;
          id = hash11(dot(n + g, vec2(31.7, 57.1)));
        } else if (d < d2) {
          d2 = d;
        }
      }
    }
    return sqrt(d2) - sqrt(d1);
  }
`;function ra(){return{uColorDeep:{value:new _(.05,.23,.37)},uColorIce:{value:new _(.49,.78,.93)},uColorFrost:{value:new _(.92,.97,1)},uColorGlow:{value:new _(.56,.89,1)},uEnvMap:I.uEnvMap,uEnvStrength:{value:1},uSunColor:{value:new _(1,.95,.85)},uSunSpec:{value:1}}}function ia(e,t){e.uColorDeep.value.copy(j(t.colorDeep)),e.uColorIce.value.copy(j(t.colorIce)),e.uColorFrost.value.copy(j(t.colorFrost)),e.uColorGlow.value.copy(j(t.colorGlow)),e.uEnvStrength.value=t.envStrength*T.environment.envIntensity,e.uSunColor.value.copy(j(T.environment.sunColor)),e.uSunSpec.value=t.sunSpec*E(T.environment.sunIntensity/3)}var aa={transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,toneMapped:!1},oa=`
  uniform float uOuter;
  varying vec2 vLocal;
  varying vec3 vWorld;
  void main() {
    // A unit disc laid flat: metres from the centre come off xz, never y.
    vLocal = position.xz * uOuter;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,sa=`
  uniform float uTime;
  uniform float uRadius;
  uniform float uOuter;
  uniform float uFront;
  uniform float uSeed;
  uniform float uOpacity;
  uniform float uFrost;
  uniform float uFrostScale;
  uniform float uCrackScale;
  uniform float uCrackWidth;
  uniform float uCrackGlow;
  uniform float uDepth;
  uniform float uSpokes;
  uniform float uFootGlow;
  uniform float uSparkle;
  uniform float uPulse;
  uniform float uFade;
  uniform float uGlowFade;
  uniform vec3  uLightDir;
  ${ta}
  varying vec2 vLocal;
  varying vec3 vWorld;
  ${P}
  ${na}

  /* Radial cracks out of the centre: the sheet failed from the point in. */
  float spokes(vec2 local, float r, float R, float count, float width, float seed) {
    float a = atan(local.y, local.x) / ICE_TAU + 0.5;
    float k = a * count;
    float cell = floor(k);
    float f = fract(k);
    float centre = 0.5 + (hash11(cell + seed) - 0.5) * 0.45 + snoise(vec3(r * 1.7, cell * 3.1, seed)) * 0.1;
    float dist = abs(f - centre) * ICE_TAU / count * r;
    float w = width * (1.4 - 0.9 * clamp(r / R, 0.0, 1.0));
    float line = 1.0 - smoothstep(0.0, max(w, 1e-3), dist);
    float reach = R * (0.6 + 0.45 * hash11(cell * 7.7 + seed));
    return line * smoothstep(0.06 * R, 0.22 * R, r) * (1.0 - smoothstep(reach - 0.25, reach, r));
  }

  void main() {
    float r = length(vLocal);
    float R = uRadius;
    if (r > uFront) discard;
    vec2 dir = vLocal / max(r, 1e-4);
    vec3 V = normalize(cameraPosition - vWorld);

    /* ---- the sheet, its ragged rim, and the hoarfrost beyond it ---- */
    float rimNoise = snoise(vec3(dir * 2.6, uSeed)) * 0.1 * R;
    float sheet = 1.0 - smoothstep(R + rimNoise - 0.1, R + rimNoise + 0.1, r);
    float reach = (r - R) / max(uOuter - R, 0.05);
    float feather = fbm3(vec3(vLocal * uFrostScale, uSeed + 3.0)) * 0.5 + 0.5;
    feather = feather * 0.7 + (ridged(vec3(vLocal * uFrostScale * 2.3, uSeed), 3) - 0.4) * 0.5;
    float frost = smoothstep(0.1, 0.75, feather - reach * 1.15) * (1.0 - sheet) * (1.0 - smoothstep(0.8, 1.0, reach));

    /* ---- the surface ---- */
    vec3 N = normalize(vec3(
      snoise(vec3(vLocal * 5.0, uSeed)) * 0.05,
      1.0,
      snoise(vec3(vLocal * 5.0 + 7.0, uSeed)) * 0.05
    ));
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float fres = iceFresnel(NdotV, 3.0);
    float frosted = iceFrostPatch(vec3(vLocal, 0.0), 2.0, uSeed);

    // Clear ice lets the deep colour through; frosted ice is a pale body.
    vec3 body = mix(uColorDeep, uColorIce, 0.3 + 0.7 * frosted);
    body = mix(body, uColorFrost, frosted * 0.55);
    float lambert = 0.55 + 0.45 * max(dot(N, uLightDir), 0.0);
    vec3 lit = body * lambert;
    vec3 refl = reflect(-V, N);
    lit += iceEnv(refl) * (0.12 + 0.7 * fres) * (1.0 - frosted * 0.5);
    lit += iceSpecular(N, V, uLightDir, 110.0) * (1.0 - frosted * 0.4);

    // Glitter: tiny facets in the frost catching the sun.
    vec3 Nj = normalize(N + vec3(hash21(floor(vLocal.x * 60.0) + floor(vLocal.y * 60.0) * 131.0) - 0.5, 0.0).xzy * 0.5);
    vec3 H = normalize(uLightDir + V);
    float twinkle = 0.5 + 0.5 * sin(uTime * 3.0 + hash11(floor(vLocal.x * 60.0) * 3.7 + floor(vLocal.y * 60.0)) * 40.0);
    lit += uSunColor * pow(max(dot(Nj, H), 0.0), 60.0) * twinkle * uSparkle * (0.3 + 0.7 * frosted) * uSunSpec;

    /* ---- what is under the surface: cracks at a depth ---- */
    // The sheet has thickness. A layer a little way down is seen through
    // the surface from where the camera is, so it shifts against the top
    // as the view moves - which is the whole read of a slab rather than a
    // decal.
    vec2 deepLocal = vLocal - V.xz * (uDepth / max(V.y, 0.2));
    float id;
    float edge = iceVoronoiEdge(deepLocal * uCrackScale + uSeed, id);
    float web = 1.0 - smoothstep(0.0, uCrackWidth * uCrackScale, edge);
    web *= 0.55 + 0.45 * id;
    float rays = spokes(deepLocal, length(deepLocal), R, uSpokes, uCrackWidth, uSeed);
    float ring = 1.0 - smoothstep(0.0, uCrackWidth * 1.3, abs(length(deepLocal) - R * (0.52 + snoise(vec3(dir * 3.0, uSeed + 9.0)) * 0.05)));
    ring *= smoothstep(0.3, 0.6, hash11(floor(atan(deepLocal.y, deepLocal.x) * 3.0) + uSeed));
    float crack = max(max(web * 0.8, rays), ring * 0.7) * sheet;
    crack *= smoothstep(0.0, 0.25 * R, r);

    // And deeper still, a haze of trapped air.
    vec2 deeper = vLocal - V.xz * (uDepth * 2.2 / max(V.y, 0.2));
    float haze = smoothstep(0.35, 0.9, fbm3(vec3(deeper * 1.4, uSeed + 5.0)) * 0.5 + 0.5) * sheet;
    lit = mix(lit, uColorFrost * 0.7, haze * 0.25);

    /* ---- the cold light in it ---- */
    float pulse = 1.0 + uPulse * sin(uTime * 1.6 + r * 1.5);
    vec3 glow = uColorGlow * crack * uCrackGlow * pulse * uGlowFade;
    // Where the wall stands.
    glow += uColorGlow * exp(-pow(abs(r - R) / 0.09, 2.0)) * uFootGlow * uGlowFade;
    // The freeze front racing outward when it lands.
    float front = exp(-pow(abs(uFront - r) / 0.22, 2.0)) * (1.0 - smoothstep(uOuter - 0.4, uOuter, uFront));
    glow += uColorFrost * front * 2.6;

    /* ---- alpha ---- */
    float alpha = clamp(sheet * uOpacity + frost * uFrost, 0.0, 1.0);
    alpha = max(alpha, front * 0.9) * uFade;
    // Dark subsurface ice between cracks leaves a contrasting backing for
    // the prisoners. Retain the freeze front and the radial fracture web.
    lit *= mix(vec3(0.29, 0.48, 0.64), vec3(1.0), max(front, crack));
    glow *= uFade * 0.28;
    if (alpha < 0.003 && dot(glow, glow) < 1e-6) discard;
    gl_FragColor = vec4(lit * alpha + glow, alpha);
  }
`;function ca(e){return new h({uniforms:L({...e,uRadius:{value:3},uOuter:{value:4},uFront:{value:0},uSeed:{value:Math.random()*10},uOpacity:{value:.85},uFrost:{value:.75},uFrostScale:{value:1.6},uCrackScale:{value:1.1},uCrackWidth:{value:.035},uCrackGlow:{value:1.6},uDepth:{value:.12},uSpokes:{value:9},uFootGlow:{value:1.2},uSparkle:{value:1},uPulse:{value:.25},uFade:{value:1},uGlowFade:{value:1}}),vertexShader:oa,fragmentShader:sa,side:2,depthTest:!0,...aa})}var la=`
  uniform float uReveal;
  uniform float uHeight;
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying float vH;
  varying float vY;
  void main() {
    // A unit tube standing on y = 0. It grows out of the floor: the top is
    // pulled down to uReveal of the height, so every fragment knows both
    // where it sits on the finished wall (vH) and how high it is in metres.
    vec3 p = position;
    p.y *= uReveal;
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vUv = uv;
    vH = position.y;
    vY = p.y * uHeight;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ua=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uHeight;
  uniform float uRadius;
  uniform float uOpacity;
  uniform float uBody;
  uniform float uTopFade;
  uniform float uRimPower;
  uniform float uRimGlow;
  uniform float uFrostScale;
  uniform float uFrostAmount;
  uniform float uStriaScale;
  uniform float uFlow;
  uniform float uCaustic;
  uniform float uFootGlow;
  uniform float uCrackAmount;
  uniform float uBurn;
  uniform float uFade;
  uniform float uSeed;
  uniform vec3  uLightDir;
  ${ta}
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying float vH;
  varying float vY;
  ${P}
  ${na}

  void main() {
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(vNormal);
    float facing = dot(N, V);
    bool far = facing < 0.0;
    if (far) N = -N;
    float NdotV = abs(facing);
    float ang = vUv.x * ICE_TAU;
    vec2 around = vec2(cos(ang), sin(ang)) * uRadius;

    /* ---- the ice froze upward: vertical striations and a slow flow ---- */
    float stria = fbm3(vec3(around * uStriaScale, vY * 0.12 + uSeed)) * 0.5 + 0.5;
    float flow = snoise(vec3(around * 0.9, vY * 0.55 - uTime * uFlow + uSeed));
    float frosted = iceFrostPatch(vWorld + vec3(0.0, -uTime * 0.04, 0.0), uFrostScale, uSeed) * uFrostAmount;

    /* ---- a hairline of cracks, cells stretched up the wall ---- */
    float id;
    float edge = iceVoronoiEdge(vec2(ang * uRadius * 0.7, vY * 0.3) + uSeed, id);
    float cracks = (1.0 - smoothstep(0.0, 0.035, edge)) * uCrackAmount * (0.4 + 0.6 * id);

    /* ---- the profile: thick at the foot, thinning away toward the top ---- */
    float top = 1.0 - smoothstep(uTopFade, 1.0, vH + (stria - 0.5) * 0.08);
    float foot = exp(-vY * 2.4);
    // The lip: a faint bright ellipse where the tube ends.
    float lip = exp(-pow((1.0 - vH) / 0.02, 2.0)) * smoothstep(0.96, 1.02, uReveal) * (1.0 - step(0.001, uBurn));

    /* ---- death: it goes from the top down, a rime edge leading ---- */
    float burnLine = 1.0 - uBurn * 1.3 + (stria - 0.5) * 0.35;
    if (vH > burnLine) discard;
    float rime = (1.0 - smoothstep(0.0, 0.07, burnLine - vH)) * step(0.001, uBurn);

    /* ---- and the rising edge while it grows ---- */
    float grow = (1.0 - smoothstep(0.0, 0.08, uReveal - vH)) * (1.0 - smoothstep(0.92, 1.0, uReveal));

    /* ---- shading ---- */
    float fres = iceFresnel(NdotV, uRimPower);
    vec3 body = mix(uColorIce, uColorFrost, frosted);
    body = mix(body, uColorDeep, (1.0 - frosted) * 0.45 * (1.0 - fres));
    float lambert = 0.45 + 0.55 * (0.5 + 0.5 * dot(N, uLightDir));
    vec3 lit = body * lambert * (0.75 + 0.5 * stria);
    vec3 refl = reflect(-V, N);
    lit += iceEnv(refl) * (0.06 + 0.5 * fres) * (1.0 - frosted * 0.6);
    lit += iceSpecular(N, V, uLightDir, 70.0) * (1.0 - frosted * 0.5);

    /* ---- the light in it ---- */
    float caustic = pow(clamp(flow * 0.5 + 0.5, 0.0, 1.0), 5.0) * (1.0 - frosted * 0.7);
    vec3 glow = uColorGlow * caustic * uCaustic;
    glow += uColorGlow * foot * uFootGlow * 0.42;
    glow += uColorGlow * fres * uRimGlow;
    glow += uColorGlow * cracks * 0.8;
    glow += uColorFrost * (rime * 3.0 + grow * 2.5) + uColorGlow * lip * 0.9;

    /* ---- alpha ---- */
    float alpha = uBody * (0.6 + 0.4 * stria) + frosted * 0.3 + fres * 0.8 + cracks * 0.35;
    alpha = clamp(alpha, 0.0, 1.0) * top * uOpacity;
    alpha = max(alpha, lip * 0.5);
    // The far wall, seen through the near one, is dimmer - what says the tube
    // is a shell of ice rather than a painted cylinder.
    if (far) {
      alpha *= 0.55;
      glow *= 0.5;
    }
    // Thin the face-on panes while keeping the grazing silhouette and fracture web.
    float pane = smoothstep(0.23, 0.87, NdotV) * (1.0 - clamp(cracks + foot, 0.0, 1.0));
    alpha *= 1.0 - 0.78 * pane;
    // Compress overlapping fracture highlights across the receiver's torso.
    float windowMask = smoothstep(0.08, 0.32, vH) * (1.0 - smoothstep(0.68, 0.94, vH))
                     * smoothstep(0.32, 0.88, NdotV);
    // The near foot sits directly in front of the targets at combat
    // distance. Use metres here, so raising the wall cannot move the window.
    float sightline = (1.0 - smoothstep(1.4, 2.6, vY)) * smoothstep(0.22, 0.78, facing);
    windowMask = max(windowMask, sightline);
    alpha *= 1.0 - 0.64 * windowMask;
    glow *= 1.0 - 0.76 * sightline;
    glow *= (1.0 - 0.81 * pane) * 0.66;
    glow /= 1.0 + (0.22 + windowMask) * max(max(glow.r, glow.g), glow.b);
    alpha = max(alpha, max(rime, grow) * (0.8 - 0.46 * windowMask)) * uFade;
    glow *= uFade;
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(lit * alpha + glow * (0.6 + 0.4 * top), alpha);
  }
`;function da(e){return new h({uniforms:L({...e,uReveal:{value:0},uHeight:{value:4},uRadius:{value:3},uOpacity:{value:.6},uBody:{value:.18},uTopFade:{value:.55},uRimPower:{value:2.4},uRimGlow:{value:.6},uFrostScale:{value:1.4},uFrostAmount:{value:.5},uStriaScale:{value:2},uFlow:{value:.35},uCaustic:{value:.35},uFootGlow:{value:.9},uCrackAmount:{value:.4},uBurn:{value:0},uFade:{value:1},uSeed:{value:Math.random()*10}}),vertexShader:la,fragmentShader:ua,side:2,depthTest:!0,...aa})}var fa=`
  uniform float uTime;
  uniform float uRadius;
  uniform float uStrength;
  uniform float uTopFade;
  uniform float uStriaScale;
  uniform float uBurn;
  uniform float uFade;
  uniform float uSeed;
  uniform float uShaderIntensity;
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying float vH;
  varying float vY;
  ${P}

  void main() {
    vec3 N = normalize(vNormal);
    float ang = vUv.x * 6.283185307179586;
    vec2 around = vec2(cos(ang), sin(ang)) * uRadius;
    float stria = fbm3(vec3(around * uStriaScale, vY * 0.12 + uSeed)) * 0.5 + 0.5;
    float top = 1.0 - smoothstep(uTopFade, 1.0, vH + (stria - 0.5) * 0.3);
    float burnLine = 1.0 - uBurn * 1.3 + (stria - 0.5) * 0.35;
    if (vH > burnLine) discard;

    vec2 screenDir = (viewMatrix * vec4(N, 0.0)).xy;
    float len = length(screenDir);
    screenDir = len > 1e-4 ? screenDir / len : vec2(0.0, 1.0);
    vec2 offset = screenDir * (0.55 + 0.45 * stria);
    float strength = uStrength * uShaderIntensity * (0.6 + 0.4 * stria);
    // Match refraction to the clear window in the visible ice.
    float facing = abs(dot(N, normalize(cameraPosition - vWorld)));
    float torso = smoothstep(0.08, 0.32, vH) * (1.0 - smoothstep(0.68, 0.94, vH));
    strength *= 1.0 - 0.85 * torso * smoothstep(0.32, 0.88, facing);
    float coverage = top * uFade;
    if (coverage < 0.01) discard;
    gl_FragColor = vec4(offset * 0.5 + 0.5, strength, coverage);
  }
`;function pa(){return new h({uniforms:L({uReveal:{value:0},uHeight:{value:4},uRadius:{value:3},uStrength:{value:.5},uTopFade:{value:.55},uStriaScale:{value:2},uBurn:{value:0},uFade:{value:1},uSeed:{value:0}}),vertexShader:la,fragmentShader:fa,side:2,transparent:!0,depthWrite:!1,depthTest:!0,blending:1})}var ma=`
  attribute vec2 aData;
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying float vLocalY;
  varying float vFade;
  varying float vSeed;
  void main() {
    #ifdef USE_INSTANCING
      mat4 m = modelMatrix * instanceMatrix;
    #else
      mat4 m = modelMatrix;
    #endif
    vec4 world = m * vec4(position, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(m) * normal);
    vLocalY = position.y;
    vFade = aData.x;
    vSeed = aData.y;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ha=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uScreenKey;
  uniform float uInclusions;
  uniform float uRim;
  uniform float uFade;
  uniform vec3  uLightDir;
  ${ta}
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying float vLocalY;
  varying float vFade;
  varying float vSeed;
  ${P}
  ${na}

  void main() {
    if (vFade < 0.002) discard;
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorld);
    if (dot(N, V) < 0.0) N = -N;

    // The key is blended toward the camera: a prism lit only by the overhead
    // sun lands its visible facets on one value and reads as a cut-out. A
    // key that sits upper-left of the view guarantees a lit face and a
    // shadow face on every crystal from every angle.
    vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 screenKey = normalize(-camRight * 0.6 + camUp * 0.75 + V * 0.35);
    vec3 L = normalize(mix(uLightDir, screenKey, uScreenKey));

    float NdotL = dot(N, L);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float lambert = 0.5 + 0.5 * NdotL;
    float fres = iceFresnel(NdotV, 3.0);

    // Inclusions: frost trapped a little way inside, sampled along the view
    // so it sits behind the facet rather than on it.
    float incl = fbm3((vWorld - V * 0.04) * uInclusions + vSeed * 3.0) * 0.5 + 0.5;
    float frosted = smoothstep(0.3, 0.75, incl);

    vec3 body = mix(uColorDeep, uColorIce, 0.35 + 0.65 * lambert);
    body = mix(body, uColorFrost, frosted * 0.5);
    vec3 lit = body * lambert;
    // Light through the thin tip.
    float tip = smoothstep(0.25, 1.0, vLocalY);
    float through = pow(clamp(-NdotL * 0.5 + 0.5, 0.0, 1.0), 2.0) * tip;
    lit += uColorGlow * through * 0.5;
    vec3 refl = reflect(-V, N);
    lit += iceEnv(refl) * (0.2 + 0.8 * fres) * (1.0 - frosted * 0.5);
    lit += iceSpecular(N, V, L, 90.0);

    // A glint that twinkles per facet as the crystal turns.
    vec3 H = normalize(L + V);
    float tw = snoise(N * 5.0 + vec3(vSeed * 10.0, uTime * 1.3, -uTime * 0.7));
    vec3 glow = uSunColor * smoothstep(0.7, 0.95, tw) * pow(max(dot(N, H), 0.0), 6.0) * 1.2;
    glow += uColorGlow * fres * uRim;

    float alpha = (0.72 + 0.28 * frosted) * vFade * uOpacity * uFade;
    gl_FragColor = vec4(lit * alpha + glow * vFade * uFade, alpha);
  }
`;function ga(e){return new h({uniforms:L({...e,uOpacity:{value:.9},uScreenKey:{value:.55},uInclusions:{value:5},uRim:{value:.8},uFade:{value:1}}),vertexShader:ma,fragmentShader:ha,side:2,...aa,depthWrite:!0,depthTest:!0})}var _a=`
  uniform float uWidth;
  uniform float uHeight;
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 2.0;
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * vec2(uWidth, uHeight);
    gl_Position = projectionMatrix * mv;
  }
`,va=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uFade;
  uniform vec3 uColorGlow;
  uniform vec3 uColorFrost;
  varying vec2 vUv;
  ${P}
  void main() {
    float d = length(vUv);
    if (d > 1.0) discard;
    float breath = 1.0 + uPulse * sin(uTime * uPulseSpeed);
    float soft = pow(1.0 - d, 2.6);
    float core = pow(max(1.0 - d * 2.2, 0.0), 2.0);
    float shimmer = 0.85 + 0.15 * snoise(vec3(vUv * 2.0, uTime * 0.4));
    vec3 col = (uColorGlow * soft * 0.36 + uColorFrost * core * 0.13) * shimmer * breath * uIntensity * uFade;
    gl_FragColor = vec4(col, 1.0);
  }
`;function ya(e){return new h({uniforms:L({uColorGlow:e.uColorGlow,uColorFrost:e.uColorFrost,uWidth:{value:3},uHeight:{value:3},uIntensity:{value:.4},uPulse:{value:.2},uPulseSpeed:{value:1.8},uFade:{value:1}}),vertexShader:_a,fragmentShader:va,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1})}var ba=`
  #define ICE_CHUNKS 48
  attribute float aCell;
  attribute vec3  aPivot;
  attribute float aEdge;
  attribute vec3  aFlat;
  uniform vec4  uChunkPos[ICE_CHUNKS];
  uniform vec4  uChunkRot[ICE_CHUNKS];
  uniform float uShatter;
  varying vec3  vIceWorld;
  varying vec3  vIceBind;
  varying float vIceEdge;

  vec3 iceRotate(vec4 q, vec3 v) {
    return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
  }
`,xa=`
  int iceCell = int(aCell + 0.5);
  vec4 iceQ = uChunkRot[iceCell];
  vec4 iceP = uChunkPos[iceCell];
  vec3 objectNormal = iceRotate(iceQ, normalize(mix(normal, aFlat, uShatter)));
`,Sa=`
  vec3 transformed = aPivot + iceRotate(iceQ, (position - aPivot) * iceP.w) + iceP.xyz;
  vIceWorld = transformed;
  vIceBind = position;
  vIceEdge = aEdge;
`,Ca=`
  uniform float uShatter;
  uniform float uGap;
  uniform float uMelt;
  uniform float uSeed;
  varying vec3  vIceWorld;
  varying vec3  vIceBind;
  varying float vIceEdge;
`,wa=`
  if (uShatter > 0.5 && vIceEdge < uGap) discard;
  float iceMeltNoise = fbm3(vIceBind * 6.0 + uSeed) * 0.5 + 0.5;
  if (iceMeltNoise < uMelt) discard;
`,Ta=`
  uniform float uTime;
  uniform float uFreeze;
  uniform float uFrostLine;
  uniform float uBaseY;
  uniform float uTopY;
  uniform float uCrack;
  uniform float uCrackWidth;
  uniform float uCrackGlow;
  uniform float uFrostScale;
  uniform float uIceGlow;
  uniform float uIceRim;
  uniform float uIceClearcoat;
  uniform float uBodyRough;
  uniform float uBodyMetal;
  uniform float uIceRough;
  uniform float uFrostRough;
  uniform vec3  uBodyColor;
  uniform vec3  uRimColor;
  uniform float uRimPower;
  uniform float uRimEmissive;
  ${ta}
`;function Ea(e,t){let n={...t,uChunkPos:{value:new Float32Array(192)},uChunkRot:{value:new Float32Array(192)},uTime:I.uTime,uShatter:{value:0},uGap:{value:.012},uMelt:{value:0},uSeed:{value:0},uFreeze:{value:0},uFrostLine:{value:-1},uBaseY:{value:0},uTopY:{value:1.8},uCrack:{value:0},uCrackWidth:{value:.02},uCrackGlow:{value:3},uFrostScale:{value:9},uIceGlow:{value:.5},uIceRim:{value:1},uIceClearcoat:{value:.7},uBodyRough:{value:.78},uBodyMetal:{value:.15},uIceRough:{value:.08},uFrostRough:{value:.55},uBodyColor:{value:new _(.1,.12,.16)},uRimColor:{value:new _(.43,.82,1)},uRimPower:{value:2.6},uRimEmissive:{value:1.5}};for(let e=0;e<48;e++)n.uChunkPos.value[e*4+3]=1,n.uChunkRot.value[e*4+3]=1;let i=new x({name:`IceBody`,color:16777215,roughness:.2,metalness:0,clearcoat:1,clearcoatRoughness:.06,ior:1.31,envMapIntensity:1.3,side:2});e.registerShadowCasterWithPatch(i,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ba}`).replace(`#include <beginnormal_vertex>`,xa).replace(`#include <begin_vertex>`,Sa),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${P}\n${Ca}\n${Ta}\n${na}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
           ${wa}
           // How frozen this fragment is: the frost line has passed it, or
           // the whole body is done. Noise on the line so it climbs as a
           // crystallising edge rather than a waterline.
           float iceLineNoise = snoise(vIceBind * 3.2 + uSeed) * 0.1;
           float iceFrozen = 1.0 - smoothstep(-0.09, 0.09, vIceWorld.y + iceLineNoise - uFrostLine);
           iceFrozen = max(iceFrozen, step(0.999, uFreeze));
           float icePatch = iceFrostPatch(vIceBind, uFrostScale, uSeed);
           // The cracks climb the body too, ahead of the break.
           float iceCrackReach = smoothstep(0.0, 1.0, (uCrack * 1.4 - (vIceWorld.y - uBaseY) / max(uTopY - uBaseY, 0.1)) * 3.0);
           float iceCrack = (1.0 - smoothstep(0.0, uCrackWidth, vIceEdge)) * iceCrackReach * step(0.001, uCrack);`).replace(`#include <color_fragment>`,`#include <color_fragment>
           {
             vec3 iceBody = mix(uColorDeep, uColorIce, 0.45 + 0.55 * icePatch);
             iceBody = mix(iceBody, uColorFrost, icePatch * 0.55);
             // Dark sapphire interior contrasts with the pale frost on the
             // wall. The existing bright grazing rim outlines each statue.
             iceBody = mix(uColorDeep * 0.38, iceBody, 0.14 + 0.24 * icePatch);
             diffuseColor.rgb = mix(uBodyColor, iceBody, iceFrozen);
             // The inside of a piece: frosted, pale, denser than the skin.
             if (!gl_FrontFacing && uShatter > 0.5) diffuseColor.rgb = mix(uColorIce, uColorFrost, 0.65);
             diffuseColor.rgb *= 1.0 - iceCrack * 0.45;
           }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(uBodyRough, mix(uIceRough, uFrostRough, icePatch), iceFrozen);
           if (!gl_FrontFacing) roughnessFactor = max(roughnessFactor, 0.5);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = uBodyMetal * (1.0 - iceFrozen);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
           {
             vec3 iceV = normalize(vViewPosition);
             float iceNdotV = clamp(dot(iceV, normal), 0.0, 1.0);
             // The body's own rim, exactly as the dummy draws it, until the
             // frost takes that part of it.
             if (gl_FrontFacing) {
               float rim = pow(1.0 - iceNdotV, uRimPower);
               totalEmissiveRadiance += uRimColor * rim * uRimEmissive * (1.0 - iceFrozen);
             }
             // Cold light in the ice: at the graze, and a little everywhere.
             float iceRim = pow(1.0 - iceNdotV, 2.5);
             totalEmissiveRadiance += uColorGlow * (iceRim * uIceRim + 0.05) * iceFrozen * uIceGlow;
             // The frost line, crystallising.
             float line = exp(-pow(abs(vIceWorld.y + iceLineNoise - uFrostLine) / 0.05, 2.0));
             line *= step(0.001, uFreeze) * (1.0 - step(0.999, uFreeze));
             totalEmissiveRadiance += uColorFrost * line * 5.0;
             // The cracks, lit from within, flickering as they run.
             float flicker = 0.75 + 0.25 * sin(uTime * 28.0 + vIceEdge * 90.0 + uSeed);
             totalEmissiveRadiance += uColorGlow * iceCrack * uCrackGlow * flicker;
             // The wet edge of the melt.
             float meltEdge = 1.0 - smoothstep(0.0, 0.07, iceMeltNoise - uMelt);
             totalEmissiveRadiance += uColorFrost * meltEdge * 1.8 * step(0.001, uMelt);
           }`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
           #ifdef USE_CLEARCOAT
             material.clearcoat *= iceFrozen * uIceClearcoat * (1.0 - icePatch * 0.6);
           #endif`)},`ice-body`);let a=new c({depthPacking:r});return $i(a,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ba}`).replace(`#include <begin_vertex>`,`${xa}\n${Sa}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${P}\n${Ca}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>\n${wa}`)},`ice-body-depth`),i.userData.uniforms=n,i.userData.depth=a,i.userData.sync=()=>{let e=T.frost,t=T.dummies.look;n.uBodyColor.value.copy(j(t.color)),n.uBodyRough.value=t.roughness,n.uBodyMetal.value=t.metalness,n.uRimColor.value.copy(j(t.rimColor)),n.uRimPower.value=t.rimPower,n.uRimEmissive.value=t.rimEmissive,n.uGap.value=e.shatterGap,n.uCrackWidth.value=e.bodyCrackWidth,n.uCrackGlow.value=e.crackGlowBody*T.global.glow,n.uFrostScale.value=e.bodyFrostScale,n.uIceGlow.value=e.iceGlow*T.global.glow,n.uIceRim.value=e.iceRim,n.uIceClearcoat.value=e.iceClearcoat,n.uIceRough.value=e.iceRough,n.uFrostRough.value=e.frostRough,i.envMapIntensity=e.iceEnv*T.environment.envIntensity},i}var Da=Math.PI*2,Oa=48,ka=72,Aa=8,ja=4,Ma=new v,Na=new v,Pa=new _e,Fa=new b,W={position:new v,direction:new v,inherit:null,anchor:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0},Ia=class extends He{constructor(e){super(`frost`,e)}get impactDuration(){return Math.max(.05,T.frost.lifetime*T.global.lifetime)}get fadeDuration(){return Math.max(.05,T.frost.fadeTime)}get instanceCount(){return this._liveCrystals+this._flyingChunks}get cameraWeight(){return this.u<1?E(1-this.u*.4):ze(.8,.15,this.burn)}update(e){if(super.update(e),this.phase===N.DONE){for(let e of this.slots)if(e.live){this.phase=N.FADE,this.fadeTime=this.fadeDuration;return}}}get handlesOwnHits(){return!0}createShaders(){this.ctx.environment,this.ice=ra();let e=new te(1,96);e.rotateX(-Math.PI/2),this.floorMaterial=ca(this.ice),this.floor=new l(e,this.floorMaterial),this.floor.layers.set(M.VFX),this.floor.renderOrder=2,this.floor.frustumCulled=!1,this.group.add(this.floor);let t=new n(1,1,1,128,1,!0);t.translate(0,.5,0),this.wallMaterial=da(this.ice),this.wall=new l(t,this.wallMaterial),this.wall.layers.set(M.VFX),this.wall.renderOrder=10,this.wall.frustumCulled=!1,this.group.add(this.wall),this.refractMaterial=pa(),this.refract=new l(t,this.refractMaterial),this.refract.layers.set(M.DISTORTION),this.refract.frustumCulled=!1,this.group.add(this.refract),this.crystalMaterial=ga(this.ice),this.crown=this._crystals(Je({seed:3.3,sides:6,taper:.1,roughness:.32,bend:.18}),Oa,4),this.risers=this._crystals(Je({seed:8.1,sides:4,taper:.08,roughness:.5,bend:.1}),ka,5),this.crownSlots=[];for(let e=0;e<Oa;e++)this.crownSlots.push({angle:0,lean:0,yaw:0,height:1,width:1,seed:Math.random()});this.riserSlots=[];for(let e=0;e<ka;e++)this.riserSlots.push({live:!1,position:new v,orientation:new _e,spinAxis:new v(0,1,0),spinRate:0,rise:.5,drift:0,size:1,age:0,life:1,seed:Math.random()});this._liveCrystals=0,this.glowMaterial=ya(this.ice),this.glow=new l(new ce(1,1),this.glowMaterial),this.glow.layers.set(M.VFX),this.glow.renderOrder=11,this.glow.frustumCulled=!1,this.group.add(this.glow),this.statues=[],this.slots=[],this._statue(),this._targets=[],this._flyingChunks=0,this.centre=new v,this.fieldAge=0,this.burn=0,this.reveal=0,this._glints=new z(60),this._motes=new z(40),this._mist=new z(44),this._vapour=new z(20)}_crystals(e,t,n){let r=new se(new Float32Array(t*2),2).setUsage(ve);for(let e=0;e<t;e++)r.array[e*2+1]=Math.random()*10;e.setAttribute(`aData`,r);let i=new S(e,this.crystalMaterial,t);return i.count=0,i.layers.set(M.VFX),i.renderOrder=n,i.frustumCulled=!1,i.castShadow=!1,this.group.add(i),i.userData.data=r,i}_statue(){let e=new Yi(Ea(this.ctx.environment,this.ice));return this.group.add(e.mesh),this.statues.push(e),this.slots.push({statue:e,live:!1,delay:0,time:0,shattered:!1,done:!1,away:new v}),this.slots[this.slots.length-1]}createParticles(){let e=this.ctx.particles;this.glints=e.get(`frostGlint`,{capacity:1600,shape:R.GLINT,additive:!0,curl:!0,softFade:.3}),this.motes=e.get(`frostMote`,{capacity:1200,shape:R.SOFT,additive:!1,curl:!0,softFade:.4}),this.chips=e.get(`frostChip`,{capacity:1400,shape:R.CHIP,additive:!1,lit:!0,stretch:!1,softFade:.2}),this.vapour=e.get(`frostVapour`,{capacity:500,shape:R.SMOKE,additive:!1,curl:!0,softFade:.6}),this.mist=e.get(`frostMist`,{capacity:2600,shape:R.SMOKE,additive:!1,curl:!0,swirl:!0,softFade:1.1}),this.mist.uniforms.uDrag.value=1.6,this.mist.uniforms.uEndSize.value=2.6,this.mist.uniforms.uSizeIn.value=.14,this.mist.uniforms.uFadeIn.value=.2,this.mist.uniforms.uFadeOut.value=.35}onSpawn(){this.pointAt(1,this.centre),this.fieldAge=0,this.burn=0,this.reveal=0,this._liveCrystals=0,this._flyingChunks=0,this._glints.reset(),this._motes.reset(),this._mist.reset(),this._vapour.reset();for(let e of this.riserSlots)e.live=!1;for(let e of this.slots)this._freeSlot(e);this.floorMaterial.uniforms.uSeed.value=Math.random()*10;let e=Math.random()*10;this.wallMaterial.uniforms.uSeed.value=e,this.refractMaterial.uniforms.uSeed.value=e,this.floor.visible=!1,this.wall.visible=!1,this.refract.visible=!1,this.glow.visible=!1,this.crown.count=0,this.risers.count=0}onDestroy(){for(let e of this.slots)this._freeSlot(e);this.floor.visible=!1,this.wall.visible=!1,this.refract.visible=!1,this.glow.visible=!1,this.crown.count=0,this.risers.count=0}_freeSlot(e){e.statue.dummy&&e.statue.dummy.vanish(),e.statue.hide(),e.live=!1,e.done=!1,e.shattered=!1,e.time=0}advance(e){return this.front=this.length,this.u=1,this.pointAt(1,this.position),!0}onImpact(){let e=this.config,t=T.global,n=I.uTime.value,r=e.zoneRadius;this.pointAt(1,this.centre),this.position.copy(this.centre),this.position.y=1,this.fieldAge=0,this.floor.visible=!0,this.wall.visible=!0,this.refract.visible=!0,this.glow.visible=!0;let i=Math.min(Oa,Math.max(0,Math.round(e.crownCount)));for(let t=0;t<i;t++){let n=this.crownSlots[t];n.seed=Math.random(),n.angle=t/i*Da+O(-.4,.4)/Math.max(1,i*.12),n.lean=e.crownLean*O(.4,1.4),n.yaw=Math.random()*Da,n.height=O(.5,1.35),n.width=O(.65,1.3)}let a=Math.round(e.landGlints*t.particleCount);for(let t=0;t<a;t++){let t=Math.random()*Da,i=Math.sqrt(Math.random())*r;W.position.set(this.centre.x+Math.cos(t)*i,.05,this.centre.z+Math.sin(t)*i),W.anchor=null,W.direction.set(0,1,0),W.inherit=null,W.radius=.05,W.speed=O(.6,2.4),W.speedVariance=.4,W.spread=.5,W.size=e.glintSize*1.3,W.sizeVariance=.5,W.life=e.glintLife,W.lifeVariance=.4,W.spin=0,W.tint=null,W.time=n,this.glints.emit(1,W)}let o=Math.round(e.landMotes*t.particleCount);for(let t=0;t<o;t++){let t=Math.random()*Da;W.position.set(this.centre.x+Math.cos(t)*r,.15,this.centre.z+Math.sin(t)*r),W.direction.set(Math.cos(t),.6,Math.sin(t)).normalize(),W.radius=.2,W.speed=2.2,W.speedVariance=.5,W.spread=.5,W.size=e.moteSize*2,W.sizeVariance=.5,W.life=1.6,W.lifeVariance=.4,W.time=n,this.motes.emit(1,W)}this._mistDefaults(n),W.position.copy(this.centre).setY(.2),W.radius=r*.6,W.direction.set(0,1,0),W.speed=e.mistSpeed*2.4,W.spread=.9,W.size=1.2,W.life=e.mistLifetime*.9,W.spin=.35,this.mist.emit(Math.round(e.mistBurst*t.particleCount),W),this.lightBoost=e.landLight*t.explosionIntensity,this.ctx.shake.add(e.landShake*t.explosionIntensity*t.cameraShake,2.2,14),this._freezeTargets(),this._dress()}onFade(e,t){let n=this.config;this.fieldAge+=e,this.burn=t>1?E(t-1):0;let r=E((this.fieldAge-n.wallDelay)/Math.max(.05,n.wallRiseTime));this.reveal=Math.min(1.12,A.outBack(r)),this.burn<=0&&this._freezeTargets(),this._bodies(e),this._risers(e),this._dress(),this._emitters(e)}_freezeTargets(){let e=this.config,t=this.ctx.dummies;if(!t?.findTargets)return;let n=e.zoneRadius*Math.max(.05,e.freezeReach),r=t.findTargets(this.centre.x,this.centre.z,n,this._targets);for(let t of r){let n=null;for(let e of this.slots)if(!e.live){n=e;break}if(!n){if(this.slots.length>=Aa)break;n=this._statue()}if(!t.freeze())continue;if(!n.statue.bake(t,e.shatterChunks,Math.random()*100)){t.vanish();continue}n.live=!0,n.done=!1,n.shattered=!1,n.time=0;let r=t.position.x-this.centre.x,i=t.position.z-this.centre.z,a=Math.hypot(r,i);n.delay=e.freezeDelay+a/Math.max(.1,e.zoneRadius)*e.freezeStagger,a>1e-4?n.away.set(r/a,0,i/a):n.away.copy(this.direction),n.statue.material.userData.sync()}}_bodies(e){let t=this.config,n=T.global,r=I.uTime.value,i={gravity:t.shatterGravity,bounce:t.shatterBounce,friction:t.shatterFriction},a=Math.max(.05,t.freezeTime),o=a+Math.max(0,t.holdTime),s=o+Math.max(.05,t.crackTime),c=s+Math.max(0,t.meltDelay),l=Math.max(.05,t.meltTime),u=0;for(let d of this.slots){if(!d.live)continue;let f=d.statue,p=f.uniforms;f.material.userData.sync(),d.time+=e,this.burn>0&&!d.shattered&&(d.time=Math.max(d.time,d.delay+o+Math.max(.05,t.crackTime)*.5));let m=d.time-d.delay;if(m<0)continue;let h=E(m/a);p.uFreeze.value=h;let g=f.top-f.base;p.uFrostLine.value=f.base-.12+(g+.3)*A.outQuad(h),p.uCrack.value=d.shattered?0:E((m-o)/Math.max(.05,t.crackTime)),!d.shattered&&m>=s&&(d.shattered=!0,f.shatter(d.away,{speed:t.shatterSpeed*n.particleSpeed,lift:t.shatterLift*n.particleSpeed,out:t.shatterOut,spin:t.shatterSpin}),this._shatterBurst(f,r),f.dummy?.vanish(),f.dummy=null,this.lightBoost=Math.max(this.lightBoost,t.shatterLight*n.explosionIntensity),this.ctx.shake.add(t.shatterShake*n.explosionIntensity*n.cameraShake,2.4,20));let _=d.shattered?E((m-c)/l):0;if(p.uMelt.value=_*1.05,f.update(e,i,_,(e,t)=>this._chipLanding(f,e,t,r)),u+=f.flying,d.shattered&&_>0&&_<1){let i=this._vapour.tick(e,t.meltVapour*n.particleCount);for(let e=0;e<i;e++)f.chunkPosition(Math.floor(Math.random()*f.chunks),W.position),W.anchor=null,W.direction.set(0,1,0),W.inherit=null,W.radius=.08,W.speed=.35,W.speedVariance=.5,W.spread=.6,W.size=.22,W.sizeVariance=.4,W.life=1.4,W.lifeVariance=.4,W.spin=.6,W.tint=null,W.time=r,this.vapour.emit(1,W)}_>=1&&(f.hide(),d.live=!1,d.done=!0)}this._flyingChunks=u}_shatterBurst(e,t){let n=this.config,r=T.global,i=Math.round(n.shatterChips*r.particleCount);for(let r=0;r<i;r++){let r=Math.floor(Math.random()*e.chunks);e.chunkPosition(r,W.position),Ma.fromArray(e.velocity,r*3),W.anchor=null,W.direction.copy(Ma).normalize(),W.inherit=Ma.multiplyScalar(.45),W.radius=.08,W.speed=O(1.5,4.5),W.speedVariance=.5,W.spread=.7,W.size=n.chipSize,W.sizeVariance=.6,W.life=1.4,W.lifeVariance=.4,W.spin=9,W.tint=null,W.time=t,this.chips.emit(1,W)}W.inherit=null;let a=Math.round(n.shatterChips*.6*r.particleCount);for(let r=0;r<a;r++)W.position.copy(e.centre),W.position.y=ze(e.base,e.top,Math.random()),W.direction.set(O(-1,1),O(.2,1),O(-1,1)).normalize(),W.radius=.25,W.speed=2.5,W.speedVariance=.6,W.spread=.6,W.size=n.glintSize*1.2,W.sizeVariance=.5,W.life=1.2,W.lifeVariance=.5,W.spin=0,W.time=t,this.glints.emit(1,W);let o=Math.round(6*r.particleCount);for(let n=0;n<o;n++)W.position.copy(e.centre),W.position.y=ze(e.base,e.top,Math.random()),W.direction.set(O(-1,1),.4,O(-1,1)).normalize(),W.radius=.2,W.speed=1.6,W.speedVariance=.5,W.spread=.5,W.size=.28,W.sizeVariance=.4,W.life=1.3,W.lifeVariance=.3,W.spin=.8,W.time=t,this.vapour.emit(1,W)}_chipLanding(e,t,n,r){let i=this.config,a=T.global,o=Math.round(Math.min(8,n*1.2)*a.particleCount);o<=0||(e.chunkPosition(t,W.position),W.position.y=.03,W.anchor=null,W.direction.set(0,1,0),W.inherit=null,W.radius=.04,W.speed=1+n*.3,W.speedVariance=.5,W.spread=.8,W.size=i.chipSize*.7,W.sizeVariance=.5,W.life=.9,W.lifeVariance=.4,W.spin=8,W.tint=null,W.time=r,this.chips.emit(o,W))}_risers(e){let t=this.config,n=T.global,r=t.zoneRadius,i=Math.min(ka,Math.max(0,Math.round(t.shardCount*n.particleCount))),a=this.risers.userData.data,o=1-A.inQuad(this.burn),s=0,c=0;for(let l=0;l<ka;l++){let u=this.riserSlots[l];if(u.live&&(u.age+=e,u.age>=u.life&&(u.live=!1)),!u.live&&l<i&&this.burn<=0&&this.fieldAge>t.shardDelay+k(l*3.7)*1.5){let e=Math.random()*Da,n=Math.sqrt(Math.random())*r*.85;u.position.set(this.centre.x+Math.cos(e)*n,.02,this.centre.z+Math.sin(e)*n),u.orientation.setFromAxisAngle(Na.set(O(-1,1),O(-1,1),O(-1,1)).normalize(),Math.random()*Da),u.spinAxis.set(O(-1,1),O(-1,1),O(-1,1)).normalize(),u.spinRate=O(.4,1)*t.shardSpin*(Math.random()<.5?-1:1),u.rise=t.shardRise*O(.65,1.35),u.drift=O(-.5,.5),u.size=O(.45,1.4),u.age=0,u.life=t.shardLife*O(.7,1.3),u.live=!0}if(!u.live){a.setXY(l,0,u.seed*10),Fa.position.set(0,-999,0),Fa.scale.setScalar(1e-4),Fa.quaternion.identity(),Fa.updateMatrix(),this.risers.setMatrixAt(l,Fa.matrix),l<i&&(s=l+1);continue}u.position.y+=u.rise*n.particleSpeed*e;let d=Math.atan2(u.position.z-this.centre.z,u.position.x-this.centre.x)+u.drift*e,f=Math.hypot(u.position.x-this.centre.x,u.position.z-this.centre.z);u.position.x=this.centre.x+Math.cos(d)*f,u.position.z=this.centre.z+Math.sin(d)*f,Pa.setFromAxisAngle(u.spinAxis,u.spinRate*e),u.orientation.premultiply(Pa);let p=u.age/u.life,m=A.outQuad(E(p/.15))*(1-A.inQuad(E((p-.6)/.4)))*o,h=t.shardSize*u.size*n.particleSize;Fa.position.copy(u.position),Fa.quaternion.copy(u.orientation),Fa.scale.set(h*.55,h*2.2,h*.55),Fa.updateMatrix(),this.risers.setMatrixAt(l,Fa.matrix),a.setXY(l,m,u.seed*10),s=l+1,c++}this.risers.count=s,this.risers.instanceMatrix.needsUpdate=!0,a.needsUpdate=!0,this._liveCrystals=c}_crown(){let e=this.config,t=T.global,n=e.zoneRadius,r=Math.min(Oa,Math.max(0,Math.round(e.crownCount))),i=this.crown.userData.data,a=A.inQuad(this.burn),o=0;for(let s=0;s<r;s++){let r=this.crownSlots[s],c=A.outBack(E((this.fieldAge-e.crownDelay-r.seed*.3)/Math.max(.05,e.crownGrowTime))),l=Math.max(0,c)*(1-a),u=e.crownHeight*r.height*l,d=e.crownBase*r.width*Math.min(1,l*1.15),f=n*e.crownRadius;Fa.position.set(this.centre.x+Math.cos(r.angle)*f,-.02,this.centre.z+Math.sin(r.angle)*f),Fa.quaternion.setFromAxisAngle(Na.set(0,1,0),r.yaw),Pa.setFromAxisAngle(Na.set(-Math.sin(r.angle),0,Math.cos(r.angle)),-r.lean),Fa.quaternion.premultiply(Pa),Fa.scale.set(d,Math.max(1e-4,u),d),Fa.updateMatrix(),this.crown.setMatrixAt(s,Fa.matrix),i.setXY(s,E(l*1.5)*t.opacity,r.seed*10),u>.01&&o++}this.crown.count=r,this.crown.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0,this._liveCrystals+=o}_dress(){let e=this.config,t=T.global,n=e.zoneRadius,r=1-A.inQuad(this.burn);ia(this.ice,e);{let i=this.floorMaterial.uniforms,a=n*Math.max(1.02,e.floorReach),o=a*A.outCubic(E(this.fieldAge/Math.max(.05,e.floorFreezeTime)));i.uRadius.value=n,i.uOuter.value=a,i.uFront.value=this.burn>0?Math.max(0,a-(a-n*.2)*A.inCubic(this.burn)*1.3):Math.max(.01,o),i.uOpacity.value=e.floorOpacity*t.opacity,i.uFrost.value=e.floorFrost*t.opacity,i.uFrostScale.value=e.floorFrostScale*t.noiseFrequency,i.uCrackScale.value=e.crackScale,i.uCrackWidth.value=e.crackWidth,i.uCrackGlow.value=e.crackGlow*t.glow*t.shaderIntensity,i.uDepth.value=e.crackDepth,i.uSpokes.value=Math.max(1,Math.round(e.spokes)),i.uFootGlow.value=e.footGlow*t.glow*this.reveal*.62,i.uSparkle.value=e.floorSparkle,i.uPulse.value=e.floorPulse,i.uFade.value=1-A.inCubic(this.burn)*.85,i.uGlowFade.value=r,this.floor.position.set(this.centre.x,.012,this.centre.z),this.floor.scale.setScalar(a)}{let r=e.wallHeight,i=this.wallMaterial.uniforms;i.uReveal.value=this.reveal,i.uHeight.value=r,i.uRadius.value=n,i.uOpacity.value=e.wallOpacity*t.opacity,i.uBody.value=e.wallBody,i.uTopFade.value=e.wallTopFade,i.uRimPower.value=e.wallRimPower,i.uRimGlow.value=e.wallRimGlow*t.glow,i.uFrostScale.value=e.wallFrostScale*t.noiseFrequency,i.uFrostAmount.value=e.wallFrost,i.uStriaScale.value=e.wallStriaScale*t.noiseFrequency,i.uFlow.value=e.wallFlow*t.noiseSpeed,i.uCaustic.value=e.wallCaustic*t.glow,i.uFootGlow.value=e.wallFootGlow*t.glow*.64,i.uCrackAmount.value=e.wallCracks,i.uBurn.value=this.burn,i.uFade.value=1,this.wall.position.set(this.centre.x,0,this.centre.z),this.wall.scale.set(n,r,n),this.wall.visible=this.reveal>.001&&this.burn<.999;let a=this.refractMaterial.uniforms;a.uReveal.value=this.reveal,a.uHeight.value=r,a.uRadius.value=n,a.uStrength.value=e.wallRefraction,a.uTopFade.value=e.wallTopFade,a.uStriaScale.value=e.wallStriaScale*t.noiseFrequency,a.uBurn.value=this.burn,a.uFade.value=1,this.refract.position.copy(this.wall.position),this.refract.scale.copy(this.wall.scale),this.refract.visible=this.wall.visible&&e.wallRefraction>.001}{let n=this.crystalMaterial.uniforms;n.uOpacity.value=e.crystalOpacity*t.opacity,n.uScreenKey.value=e.crystalScreenKey,n.uInclusions.value=e.crystalInclusions*t.noiseFrequency,n.uRim.value=e.crystalRim*t.glow,n.uFade.value=1,this._crown()}{let i=this.glowMaterial.uniforms,a=n*e.glowRadius*2;i.uWidth.value=a,i.uHeight.value=a*.7,i.uIntensity.value=e.glowIntensity*t.glow*t.shaderIntensity*.25*A.outQuad(E(this.fieldAge/.5)),i.uPulse.value=e.glowPulse,i.uPulseSpeed.value=e.glowPulseSpeed,i.uFade.value=r*t.opacity,this.glow.position.set(this.centre.x,e.glowHeight,this.centre.z),this.glow.visible=r>.001}{let n=this.mist.uniforms;this.mist.setGradient(j(e.colorMistA),j(e.colorMistB),j(e.colorMistC),j(e.colorMistD)),n.uGravity.value.set(0,e.mistRise,0),n.uSizeScale.value=e.mistSize*t.particleSize,n.uLifeScale.value=e.mistLifetime*.5*t.particleLifetime,n.uSpeedScale.value=e.mistSpeed*t.particleSpeed,n.uOpacity.value=e.mistOpacity*t.opacity*.11,n.uTurbulence.value=e.mistTurbulence*.5*t.turbulence,n.uSwirl.value=e.mistSwirl,n.uSwirlExpand.value=e.mistSwirlExpand,n.uGlow.value=1}{let n=this.glints.uniforms;this.glints.setGradient(j(`#ffffff`),j(e.colorFrost),j(e.colorGlow),j(e.colorIce)),n.uGravity.value.set(0,e.glintRise,0),n.uDrag.value=1.2,n.uTurbulence.value=.35*t.turbulence,n.uTurbFrequency.value=.6,n.uTurbSpeed.value=.4,n.uEndSize.value=.6,n.uSizeIn.value=.1,n.uFadeIn.value=.1,n.uFadeOut.value=.45,n.uGlow.value=e.glintGlow*t.glow,n.uOpacity.value=t.opacity}{let n=this.motes.uniforms;this.motes.setGradient(j(e.colorFrost),j(e.colorFrost),j(e.colorIce),j(e.colorIce)),n.uGravity.value.set(0,e.moteFall,0),n.uDrag.value=1.6,n.uTurbulence.value=.5*t.turbulence,n.uTurbFrequency.value=.5,n.uTurbSpeed.value=.3,n.uEndSize.value=.8,n.uSizeIn.value=.15,n.uFadeIn.value=.2,n.uFadeOut.value=.5,n.uGlow.value=.9*t.glow,n.uOpacity.value=.7*t.opacity}{let n=this.chips.uniforms;this.chips.setGradient(j(e.colorFrost),j(e.colorIce),j(e.colorIce),j(e.colorDeep)),n.uGravity.value.set(0,e.shatterGravity*.8,0),n.uDrag.value=.6,n.uTurbulence.value=.1,n.uEndSize.value=.5,n.uSizeIn.value=.02,n.uFadeIn.value=.02,n.uFadeOut.value=.35,n.uGlow.value=1.1*t.glow,n.uOpacity.value=t.opacity,n.uLightDir.value.copy(I.uLightDir.value)}{let n=this.vapour.uniforms;this.vapour.setGradient(j(e.colorFrost),j(e.colorFrost),j(e.colorIce),j(e.colorIce)),n.uGravity.value.set(0,.25,0),n.uDrag.value=1.4,n.uTurbulence.value=.5*t.turbulence,n.uTurbFrequency.value=.6,n.uTurbSpeed.value=.3,n.uEndSize.value=1.7,n.uSizeIn.value=.1,n.uFadeIn.value=.15,n.uFadeOut.value=.6,n.uGlow.value=.5*t.glow,n.uOpacity.value=.3*t.opacity}}_emitters(e){let t=this.config,n=T.global,r=I.uTime.value,i=t.zoneRadius,a=(1-this.burn)*this.reveal,o=this._glints.tick(e,t.glintRate*n.particleCount*a);for(let e=0;e<o;e++){let e=Math.random()*Da,n=Math.sqrt(Math.random())*i*.95;W.position.set(this.centre.x+Math.cos(e)*n,O(.02,.6),this.centre.z+Math.sin(e)*n),W.anchor=null,W.direction.set(0,1,0),W.inherit=null,W.radius=.05,W.speed=O(.1,.5),W.speedVariance=.4,W.spread=.4,W.size=t.glintSize,W.sizeVariance=.6,W.life=t.glintLife,W.lifeVariance=.5,W.spin=0,W.tint=null,W.time=r,this.glints.emit(1,W)}let s=this._motes.tick(e,t.moteRate*n.particleCount*a);for(let e=0;e<s;e++){let e=Math.random()*Da,n=Math.sqrt(Math.random())*i*1.1;W.position.set(this.centre.x+Math.cos(e)*n,O(1.2,t.wallHeight*.8),this.centre.z+Math.sin(e)*n),W.direction.set(0,-1,0),W.radius=.1,W.speed=.15,W.speedVariance=.5,W.spread=.5,W.size=t.moteSize,W.sizeVariance=.5,W.life=t.moteLife,W.lifeVariance=.4,W.spin=0,W.time=r,this.motes.emit(1,W)}if(this.fieldAge>=t.mistDelay){let a=this._mist.tick(e,t.mistRate*n.particleCount*(1-this.burn));if(a>0){this._mistDefaults(r),W.speed=t.mistSpeed,W.spread=.5,W.size=.85,W.life=t.mistLifetime,W.spin=.3,W.radius=.3;let e=Math.ceil(a/Math.min(a,ja));for(;a>0;){let t=Math.random()*Da,n=i*O(.85,1.05);W.position.set(this.centre.x+Math.cos(t)*n,O(.1,.45),this.centre.z+Math.sin(t)*n),W.direction.set(Math.cos(t),.22,Math.sin(t)).normalize(),this.mist.emit(Math.min(e,a),W),a-=e}}}}_mistDefaults(e){W.inherit=null,W.anchor=this.centre,W.tint=null,W.time=e,W.sizeVariance=.6,W.lifeVariance=.45,W.speedVariance=.7}dispose(){super.dispose(),this.floorMaterial.dispose(),this.floor.geometry.dispose(),this.wallMaterial.dispose(),this.refractMaterial.dispose(),this.wall.geometry.dispose(),this.crystalMaterial.dispose(),this.crown.geometry.dispose(),this.risers.geometry.dispose(),this.glowMaterial.dispose(),this.glow.geometry.dispose();for(let e of this.statues)e.material.userData.depth.dispose(),e.material.dispose(),e.dispose()}},La=2.399963229728653,Ra=Math.PI*2;function za(e,t,n,r,i){let a=r-t,o=i-n,s=(t+r)*.5,c=(n+i)*.5,l=[];for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length],i=(n[0]-s)*a+(n[1]-c)*o,u=(r[0]-s)*a+(r[1]-c)*o,d=i<=0,f=u<=0;if(d&&l.push(n),d!==f){let e=i/(i-u);l.push([n[0]+(r[0]-n[0])*e,n[1]+(r[1]-n[1])*e])}}return l}function Ba({seed:e=3,cells:t=56,rim:n=44,depth:r=.085,bias:i=.44,jitter:a=.55,ragged:o=.22}={}){let s=Math.max(3,Math.round(t)),c=[];for(let t=0;t<n;t++){let r=t/n*Ra,i=Math.sin(r*3+e)*.5+Math.sin(r*7-e*2.3)*.28,a=1-o*(.35+.65*k(e*3.7+t*1.31))+i*o*.35;c.push([Math.cos(r)*a,Math.sin(r)*a])}let l=[];for(let t=0;t<s;t++){let n=((t+.5)/s)**+i,r=(k(e*5.1+t*2.7)-.5)*a*.9,o=(k(e*9.3+t*4.1)-.5)*a*(Ra/Math.sqrt(s)),c=Math.min(.98,Math.max(0,n*(1+r/Math.sqrt(s)))),u=t*La+o;l.push([Math.cos(u)*c,Math.sin(u)*c])}let u=[],d=[],f=[],p=[],m=[],h=0;for(let t=0;t<s;t++){let n=c;for(let e=0;e<s&&!(e!==t&&(n=za(n,l[t][0],l[t][1],l[e][0],l[e][1]),n.length<3));e++);if(n.length<3)continue;let i=0,a=0;for(let e of n)i+=e[0],a+=e[1];i/=n.length,a/=n.length;let o=h++,g=k(e*13.7+o*3.9),_=k(e*17.1+o*7.3),v=k(e*23.9+o*5.1),y=r*(.55+.75*v),b=(e,t,n,r,s)=>{u.push(e,t,n),d.push(i,a,o),f.push(g,_,v),p.push(r),m.push(s)};for(let e=0;e<n.length;e++){let t=n[e],r=n[(e+1)%n.length];b(i,0,a,1,0),b(r[0],0,r[1],0,0),b(t[0],0,t[1],0,0)}for(let e=0;e<n.length;e++){let t=n[e],r=n[(e+1)%n.length];b(t[0],0,t[1],0,0),b(r[0],0,r[1],0,0),b(t[0],-y,t[1],0,1),b(r[0],0,r[1],0,0),b(r[0],-y,r[1],0,1),b(t[0],-y,t[1],0,1)}}let g=new he;return g.setAttribute(`position`,new fe(u,3)),g.setAttribute(`aCell`,new fe(d,3)),g.setAttribute(`aRand`,new fe(f,3)),g.setAttribute(`aEdge`,new fe(p,1)),g.setAttribute(`aWall`,new fe(m,1)),g.computeVertexNormals(),g.userData.cells=h,g}var Va={map:`./textures/cathedral/color.jpg`,normalMap:`./textures/cathedral/normal.jpg`,roughnessMap:`./textures/cathedral/roughness.jpg`,aoMap:`./textures/cathedral/ao.jpg`},Ha=2.6,Ua=null;function Wa(){if(Ua)return Ua;let e=new a,t={amount:0,loaded:0},n={};for(let[r,i]of Object.entries(Va)){let a=e.load(i,()=>{t.loaded++,t.loaded>=4&&(t.amount=1)});a.wrapS=le,a.wrapT=le,a.anisotropy=8,r===`map`&&(a.colorSpace=m),n[r]=a}return Ua={...n,state:t},Ua}var Ga=`
  uniform sampler2D uAlbedoMap;
  uniform sampler2D uNormalMap;
  uniform sampler2D uRoughMap;
  uniform sampler2D uAOMap;
  uniform float uTexAmount;
  uniform float uTexScale;
  uniform float uNormalScale;
  uniform float uStoneRough;
  uniform float uStoneFloor;
  uniform float uStoneAO;
  uniform float uDustCoat;
  uniform float uDustSharp;
  uniform float uDustScale;
  uniform vec3  uColorStone;
  uniform vec3  uColorStoneDeep;
  uniform vec3  uColorDust;
  uniform vec3  uColorGrade;
  uniform float uDesat;
  uniform float uGrade;

  struct Stone {
    vec3  albedo;
    vec3  normal;   // world space
    float rough;
    float ao;
  };

  // Written by sampleStone in the map stage, read by the roughness, normal and
  // ambient-occlusion stages further down the shader. There is no varying to
  // carry them through, and repeating three texture fetches to recover them
  // would cost more than the globals do.
  float gStoneAO = 1.0;
  float gRoughness = 1.0;
  vec3  gStoneNormal = vec3(0.0, 1.0, 0.0);

  /**
   * Projection weights. A high power keeps the seams between the three planes
   * narrow, which matters on a slab: a soft blend across a vertical wall reads
   * as the grain fading out halfway up it.
   */
  vec3 triWeights(vec3 n) {
    vec3 b = pow(abs(n), vec3(6.0));
    return b / max(dot(b, vec3(1.0)), 1e-4);
  }

  vec3 triColor(sampler2D tex, vec3 p, vec3 w, float s) {
    return texture2D(tex, p.yz * s).rgb * w.x
         + texture2D(tex, p.zx * s).rgb * w.y
         + texture2D(tex, p.xy * s).rgb * w.z;
  }

  /**
   * Whiteout-blended triplanar normal: each projection is read as a tangent
   * space normal, swizzled into the orientation of its own plane, and summed by
   * the same weights the colour uses. Cheaper and steadier than building a real
   * tangent frame per plane, and on rock nobody can tell.
   */
  vec3 triNormal(sampler2D tex, vec3 p, vec3 n, vec3 w, float s, float strength) {
    vec3 nx = texture2D(tex, p.yz * s).xyz * 2.0 - 1.0;
    vec3 ny = texture2D(tex, p.zx * s).xyz * 2.0 - 1.0;
    vec3 nz = texture2D(tex, p.xy * s).xyz * 2.0 - 1.0;
    nx.xy *= strength;
    ny.xy *= strength;
    nz.xy *= strength;
    nx = vec3(nx.xy + n.zy, abs(nx.z) * n.x);
    ny = vec3(ny.xy + n.xz, abs(ny.z) * n.y);
    nz = vec3(nz.xy + n.xy, abs(nz.z) * n.z);
    return normalize(nx.zyx * w.x + ny.xzy * w.y + nz.xyz * w.z);
  }

  /**
   * The scan, projected onto a surface.
   *
   * uTexAmount is the loader's handshake: 0 until all four maps have landed,
   * and the procedural fallback carries the shading until they do. See
   * loaders/StoneTextures.js.
   */
  Stone sampleStone(vec3 wp, vec3 wn, float seed) {
    vec3 w = triWeights(wn);
    float s = uTexScale;

    Stone st;

    /* the procedural stand-in — broad value variation, no fine detail, so it
       never aliases while it is on screen */
    float macro = fbm3(wp * 0.6 + seed * 13.0) * 0.5 + 0.5;
    vec3 fallback = mix(uColorStoneDeep, uColorStone, smoothstep(0.25, 0.8, macro));

    vec3 sampled = triColor(uAlbedoMap, wp, w, s);
    st.albedo = mix(fallback, sampled, uTexAmount);

    float rough = triColor(uRoughMap, wp, w, s).r;
    st.rough = mix(0.92, rough, uTexAmount);

    float ao = triColor(uAOMap, wp, w, s).r;
    st.ao = mix(1.0, ao, uTexAmount);

    st.normal = mix(wn, triNormal(uNormalMap, wp, wn, w, s, uNormalScale), uTexAmount);

    // The scan is a *natural* rock and comes out faintly olive. Brutalist
    // concrete is neutral, so the albedo is pulled toward its own luminance and
    // then tinted — and the tint is normalised to unit luminance first, so it
    // shifts the hue and leaves the value alone. Grading after the sample
    // rather than editing the texture keeps this a live slider, and keeps the
    // floor (which uses the same maps, ungraded) reading as the same rock.
    float lum = dot(st.albedo, vec3(0.299, 0.587, 0.114));
    st.albedo = mix(st.albedo, vec3(lum), uDesat);
    vec3 tint = uColorGrade / max(1e-4, dot(uColorGrade, vec3(0.299, 0.587, 0.114)));
    st.albedo = mix(st.albedo, st.albedo * tint, uGrade);
    return st;
  }

  /**
   * Cement dust settling on a surface.
   *
   * Up-facing first, patchy, and gated on how much of the cloud has come down
   * yet. Returned as a coverage so the caller can pale the albedo, flatten the
   * normal and kill the roughness contrast with the one number.
   */
  float dustCoverage(vec3 wp, vec3 wn) {
    if (uDustCoat <= 0.001) return 0.0;
    float up = saturate(wn.y);
    float mottle = fbm3(wp * uDustScale) * 0.5 + 0.5;
    float face = pow(up, max(0.05, uDustSharp));
    return saturate(face * uDustCoat * (0.45 + 0.85 * mottle));
  }

  /** Apply that coverage to a sampled surface. Dust is pale, flat and matte. */
  void applyDust(inout Stone st, float coverage) {
    st.albedo = mix(st.albedo, uColorDust, coverage * 0.88);
    st.rough = mix(st.rough, 1.0, coverage * 0.8);
    st.normal = normalize(mix(st.normal, vec3(0.0, 1.0, 0.0), coverage * 0.35));
    st.ao = mix(st.ao, mix(st.ao, 1.0, 0.6), coverage);
  }
`;function Ka(){let e=Wa();return{uTime:I.uTime,uAlbedoMap:{value:e.map},uNormalMap:{value:e.normalMap},uRoughMap:{value:e.roughnessMap},uAOMap:{value:e.aoMap},uTexAmount:{value:0},uTexScale:{value:1/Ha},uNormalScale:{value:1.35},uStoneRough:{value:1},uStoneFloor:{value:.34},uStoneAO:{value:1},uDustCoat:{value:0},uDustSharp:{value:1.6},uDustScale:{value:1.4},uColorStone:{value:new _(.62,.6,.57)},uColorStoneDeep:{value:new _(.24,.23,.22)},uColorDust:{value:new _(.78,.74,.68)},uColorGrade:{value:new _(.78,.77,.74)},uDesat:{value:.35},uGrade:{value:.4}}}function qa(e,t,n){let r=Wa().state.amount*E(t.texAmount);e.uTexAmount.value+=(r-e.uTexAmount.value)*.25,e.uTexScale.value=1/Math.max(.05,t.texScale),e.uNormalScale.value=t.normalScale,e.uStoneRough.value=t.stoneRough,e.uStoneFloor.value=t.stoneRoughFloor,e.uStoneAO.value=t.stoneAO,e.uDustSharp.value=t.dustCoatSharp,e.uDustScale.value=t.dustCoatScale*n.noiseFrequency,e.uColorStone.value.copy(j(t.colorStone)),e.uColorStoneDeep.value.copy(j(t.colorStoneDeep)),e.uColorDust.value.copy(j(t.colorDustCoat)),e.uColorGrade.value.copy(j(t.colorStoneGrade)),e.uDesat.value=t.stoneDesat,e.uGrade.value=t.stoneGrade}var Ja=`
  uniform vec3  uColorDeep;
  uniform vec3  uColorGlass;
  uniform vec3  uColorGlow;
  uniform vec3  uColorLattice;
  uniform vec3  uColorVenom;
  uniform sampler2D uEnvMap;
  uniform float uEnvStrength;
  uniform vec3  uSunColor;
  uniform float uSunSpec;
`,Ya=`
  #define TOXIC_TAU 6.283185307179586

  vec2 toxicEquirect(vec3 d) {
    float u = atan(d.z, d.x) * 0.15915494309 + 0.5;
    float v = asin(clamp(d.y, -1.0, 1.0)) * 0.31830988618 + 0.5;
    return vec2(u, v);
  }

  /* The stage probe, seen in the glass. */
  vec3 toxicEnv(vec3 dir) {
    return texture2D(uEnvMap, toxicEquirect(dir)).rgb * uEnvStrength;
  }

  /* Glass has an index of 1.5: a little head-on, everything at a graze. */
  float toxicFresnel(float NdotV, float power) {
    return 0.04 + 0.96 * pow(1.0 - NdotV, power);
  }

  /* One tight sun highlight. */
  vec3 toxicSpecular(vec3 N, vec3 V, vec3 L, float shininess) {
    vec3 H = normalize(L + V);
    return uSunColor * pow(max(dot(N, H), 0.0), shininess) * uSunSpec;
  }

  /* F2 - F1 Voronoi in three dimensions: cells with a distance to their
     edges, and an id per cell. The facets of the glass. */
  float toxicCellEdge(vec3 p, out float id) {
    vec3 n = floor(p);
    vec3 f = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    id = 0.0;
    for (int k = -1; k <= 1; k++) {
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec3 g = vec3(float(i), float(j), float(k));
          vec3 o = hash31(dot(n + g, vec3(7.13, 113.17, 41.71)));
          vec3 r = g + o - f;
          float d = dot(r, r);
          if (d < d1) {
            d2 = d1;
            d1 = d;
            id = hash11(dot(n + g, vec3(31.7, 57.1, 17.3)));
          } else if (d < d2) {
            d2 = d;
          }
        }
      }
    }
    return sqrt(d2) - sqrt(d1);
  }
`;function Xa(){return{uColorDeep:{value:new _(.02,.16,.09)},uColorGlass:{value:new _(.18,.75,.45)},uColorGlow:{value:new _(.45,1,.72)},uColorLattice:{value:new _(.78,1,.92)},uColorVenom:{value:new _(.48,.24,.7)},uEnvMap:I.uEnvMap,uEnvStrength:{value:1},uSunColor:{value:new _(1,.95,.85)},uSunSpec:{value:1}}}function Za(e,t){e.uColorDeep.value.copy(j(t.colorDeep)),e.uColorGlass.value.copy(j(t.colorGlass)),e.uColorGlow.value.copy(j(t.colorGlow)),e.uColorLattice.value.copy(j(t.colorLattice)),e.uColorVenom.value.copy(j(t.colorVenom)),e.uEnvStrength.value=t.envStrength*T.environment.envIntensity,e.uSunColor.value.copy(j(T.environment.sunColor)),e.uSunSpec.value=t.sunSpec*E(T.environment.sunIntensity/3)}var Qa={transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,toneMapped:!1},$a=`
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec3 vDir;
  void main() {
    // A unit sphere; the ability places, scales and turns it. vDir is where
    // the fragment sits on the sphere, in the sphere's own frame, so the
    // lattice turns with it.
    vDir = normalize(position);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,eo=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uFar;
  uniform float uBuild;
  uniform float uOpacity;
  uniform float uBody;
  uniform float uRimPower;
  uniform float uRimGlow;
  uniform float uSparGlow;
  uniform float uCellScale;
  uniform float uCellWidth;
  uniform float uCellGlow;
  uniform float uSwirl;
  uniform float uSwirlScale;
  uniform float uSwirlSpeed;
  uniform float uFootGlow;
  uniform float uBurn;
  uniform float uFade;
  uniform vec3  uLightDir;
  ${Ja}
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec3 vDir;
  ${P}
  ${Ya}
  
  #define TOXIC_SPARS 28
  uniform vec4  uSpar[TOXIC_SPARS];
  uniform vec4  uSparTan[TOXIC_SPARS];
  uniform float uSparCount;
  uniform float uSparWidth;
  uniform float uSparSpeed;
  uniform float uSparGrow;

  float toxicLattice(vec3 d, float t, out float nodes) {
    float sum = 0.0;
    nodes = 0.0;
    for (int i = 0; i < TOXIC_SPARS; i++) {
      if (float(i) >= uSparCount) break;
      vec4 S = uSpar[i];
      vec4 T = uSparTan[i];
      float s = dot(d, S.xyz);
      // Only fragments near the plane can be on the arc; skip the rest.
      if (abs(s) > uSparWidth * 3.0) continue;
      vec3 B = cross(S.xyz, T.xyz);
      float along = atan(dot(d, B), dot(d, T.xyz));
      float reach = T.w * uSparGrow;
      float end = smoothstep(reach, reach - 0.35, abs(along));
      if (end <= 0.0) continue;
      // Needle: the width swells and pinches along its length.
      float swell = 1.0 + 0.45 * sin(along * 2.3 + S.w * 10.0) * sin(along * 5.1 + S.w * 3.0);
      float w = uSparWidth * swell * (0.35 + 0.65 * end);
      float aa = fwidth(s) * 0.8;
      float line = 1.0 - smoothstep(w - aa, w + aa, abs(s));
      // A pulse of light running along the spar.
      float pulse = 0.7 + 0.3 * sin(along * 3.0 - t * uSparSpeed + S.w * TOXIC_TAU);
      float bright = 0.55 + 0.45 * S.w;
      sum += line * pulse * bright * end;
    }
    nodes = smoothstep(0.9, 1.7, sum);
    return sum;
  }


  void main() {
    if (vWorld.y < 0.0) discard;
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(vNormal);
    // The far wall is seen from inside: light it as the face we are looking at.
    if (uFar > 0.5) N = -N;
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    vec3 d = normalize(vDir);

    /* ---- birth and death: the facets flash in, and flash and fall out,
       one by one, in two different orders ---- */
    float cellId;
    float cellEdge = toxicCellEdge(d * uCellScale + uSeed, cellId);
    float cellT = hash11(cellId * 73.1 + uSeed);
    float cellB = hash11(cellId * 41.7 + uSeed + 3.1);
    float dying = step(0.001, uBurn);
    if (dying > 0.5 && cellT < uBurn) discard;
    if (cellB > uBuild) discard;
    // The cells about to go, and the ones just arrived: their edges flare
    // and they flicker.
    float doomed = (1.0 - smoothstep(0.0, 0.14, cellT - uBurn)) * dying;
    float born = (1.0 - smoothstep(0.0, 0.14, uBuild - cellB)) * (1.0 - step(1.0, uBuild));
    float flare = max(doomed, born);
    float flicker = 0.6 + 0.4 * sin(uTime * 38.0 + cellId * 90.0);

    /* ---- the lattice, and the facets under it ---- */
    float nodes;
    float lattice = toxicLattice(d, uTime, nodes);
    float facet = 1.0 - smoothstep(0.0, uCellWidth, cellEdge);

    /* ---- the poison inside ---- */
    float swirl = fbm3(d * uSwirlScale + vec3(0.0, -uTime * uSwirlSpeed, 0.0) + uSeed) * 0.5 + 0.5;
    swirl = swirl * swirl;

    /* ---- the profile: lit from the rupture at its foot ---- */
    float foot = exp(-vWorld.y * 1.6);

    /* ---- shading ---- */
    float fres = toxicFresnel(NdotV, uRimPower);
    vec3 body = mix(uColorDeep, uColorGlass, 0.3 + 0.7 * fres);
    float lambert = 0.5 + 0.5 * (0.5 + 0.5 * dot(N, uLightDir));
    vec3 lit = body * lambert;
    vec3 refl = reflect(-V, N);
    lit += toxicEnv(refl) * (0.05 + 0.5 * fres);
    lit += toxicSpecular(N, V, uLightDir, 80.0);

    /* ---- the light in it ---- */
    vec3 glow = uColorGlow * fres * uRimGlow;
    glow += uColorGlass * swirl * uSwirl;
    glow += uColorGlow * foot * uFootGlow;
    glow += uColorLattice * lattice * uSparGlow * (0.75 + 0.6 * nodes);
    glow += uColorGlow * facet * uCellGlow * (1.0 + flare * 6.0 * flicker);
    glow += uColorLattice * flare * flicker * 0.35;

    /* ---- alpha ---- */
    float alpha = uBody * (0.55 + 0.45 * swirl) + fres * 0.85 + facet * 0.2;
    alpha += lattice * 0.45;
    alpha = clamp(alpha, 0.0, 1.0) * uOpacity;
    // The far wall, seen through the near one, is dimmer - what says the dome
    // is a shell of glass rather than a painted ball.
    if (uFar > 0.5) {
      alpha *= 0.5;
      glow *= 0.42;
    }
    // Keep the structural lattice legible through overlapping shell faces.
    float windowMask = smoothstep(0.18, 0.85, NdotV) * (1.0 - clamp(lattice + flare, 0.0, 1.0));
    alpha *= uFade * (1.0 - 0.68 * windowMask);
    glow *= uFade * (0.83 - 0.52 * windowMask);
    if (alpha < 0.003 && dot(glow, vec3(1.0)) < 0.003) discard;
    gl_FragColor = vec4(lit * alpha + glow, alpha);
  }
`;function to(e,t){return new h({uniforms:L({...e,uSpar:{value:new Float32Array(112)},uSparTan:{value:new Float32Array(112)},uSparCount:{value:0},uSparWidth:{value:.012},uSparSpeed:{value:2.5},uSparGrow:{value:1},uSparGlow:{value:1.6},uSeed:{value:0},uFar:{value:+!!t},uBuild:{value:0},uOpacity:{value:.85},uBody:{value:.12},uRimPower:{value:2.6},uRimGlow:{value:.55},uCellScale:{value:3.2},uCellWidth:{value:.03},uCellGlow:{value:.22},uSwirl:{value:.25},uSwirlScale:{value:2.2},uSwirlSpeed:{value:.12},uFootGlow:{value:.5},uBurn:{value:0},uFade:{value:1}}),vertexShader:$a,fragmentShader:eo,side:+!!t,depthTest:!0,...Qa})}var no=`
  uniform float uSeed;
  uniform float uBuild;
  uniform float uStrength;
  uniform float uCellScale;
  uniform float uBurn;
  uniform float uFade;
  uniform float uShaderIntensity;
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec3 vDir;
  ${P}

  float refrCellId(vec3 p) {
    vec3 n = floor(p);
    vec3 f = fract(p);
    float d1 = 8.0;
    float id = 0.0;
    for (int k = -1; k <= 1; k++) {
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec3 g = vec3(float(i), float(j), float(k));
          vec3 o = hash31(dot(n + g, vec3(7.13, 113.17, 41.71)));
          vec3 r = g + o - f;
          float d = dot(r, r);
          if (d < d1) {
            d1 = d;
            id = hash11(dot(n + g, vec3(31.7, 57.1, 17.3)));
          }
        }
      }
    }
    return id;
  }

  void main() {
    if (vWorld.y < 0.0) discard;
    vec3 d = normalize(vDir);
    if (uBurn > 0.001 || uBuild < 1.0) {
      float id = refrCellId(d * uCellScale + uSeed);
      if (hash11(id * 73.1 + uSeed) < uBurn) discard;
      if (hash11(id * 41.7 + uSeed + 3.1) > uBuild) discard;
    }
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorld);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    vec2 screenDir = (viewMatrix * vec4(N, 0.0)).xy;
    float len = length(screenDir);
    screenDir = len > 1e-4 ? screenDir / len : vec2(0.0, 1.0);
    float limb = 0.25 + 0.75 * pow(1.0 - NdotV, 1.5);
    float strength = uStrength * uShaderIntensity * limb;
    float coverage = uFade;
    if (coverage < 0.01) discard;
    gl_FragColor = vec4(screenDir * 0.5 + 0.5, strength, coverage);
  }
`;function ro(){return new h({uniforms:L({uSeed:{value:0},uBuild:{value:0},uStrength:{value:.5},uCellScale:{value:3.2},uBurn:{value:0},uFade:{value:1}}),vertexShader:$a,fragmentShader:no,side:0,transparent:!0,depthWrite:!1,depthTest:!0,blending:1})}var io=`
  vec3 toxicPlates(vec2 p) {
    vec2 n = floor(p);
    vec2 f = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    float id = 0.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < d1) {
          d2 = d1;
          d1 = d;
          id = hash11(dot(n + g, vec2(31.7, 57.1)));
        } else if (d < d2) {
          d2 = d;
        }
      }
    }
    return vec3(sqrt(d2) - sqrt(d1), id, sqrt(d1));
  }
`;function ao(e,t){let n=new me({color:16777215,roughness:.95,metalness:0,side:2}),r={...Ka(),...t,uGrown:{value:0},uGap:{value:.05},uHeave:{value:.07},uTilt:{value:.3},uRumble:{value:0},uDepth:{value:.12},uHeat:{value:1},uSeamGlow:{value:3},uCrackScale:{value:2.2},uCrackWidth:{value:.05},uCrackGlow:{value:2.5},uCrackReach:{value:.85},uStain:{value:.6},uEmber:{value:1},uEmberScale:{value:9},uPulse:{value:.3},uPulseSpeed:{value:2.2},uSeed:{value:Math.random()*10},uWallDark:{value:.6},uColorStain:{value:new _(.04,.09,.05)},uColorEmber:{value:new _(1,.45,.1)},uGlobalGlow:{value:1}};return e.registerShadowCasterWithPatch(n,e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
           attribute vec3  aCell;
           attribute vec3  aRand;
           attribute float aEdge;
           attribute float aWall;

           uniform float uTime;
           uniform float uGrown;
           uniform float uGap;
           uniform float uHeave;
           uniform float uTilt;
           uniform float uRumble;
           uniform float uDepth;

           varying vec3  vCrustWorld;
           varying vec3  vCrustNormal;
           varying vec3  vCrustRand;
           varying vec2  vCrustCell;
           varying float vCrustEdge;
           varying float vCrustWall;
           varying float vCrustDepth;
           varying float vCrustOpen;

           
    #define TX_TAU 6.283185307179586

    void crustFrame(out vec3 axis, out float ang, out float lift, out float open) {
      vec2  c      = aCell.xy;
      float radial = length(c);

      // A slab is whole until the front has passed its centroid.
      open = smoothstep(radial - 0.28, radial + 0.04, uGrown);

      // Domed: the middle came up, the lip stays welded to the floor.
      float profile = 1.0 - smoothstep(0.1, 1.0, radial);

      float yaw = aRand.z * TX_TAU;
      axis = vec3(cos(yaw), 0.0, sin(yaw));
      ang  = uTilt * (aRand.y * 2.0 - 1.0) * open * profile;
      lift = uHeave * (0.2 + 0.8 * aRand.x) * open * profile;
      // A tremor: every slab shivers on its own phase.
      lift += uRumble * (0.4 + 0.6 * profile) * open * sin(uTime * 27.0 + aRand.x * 40.0) * 0.5;
    }

    vec3 crustRotate(vec3 v, vec3 axis, float ang) {
      float s = sin(ang);
      float c = cos(ang);
      return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
    }
  `).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
           {
             vec3 axis; float ang; float lift; float open;
             crustFrame(axis, ang, lift, open);
             objectNormal = crustRotate(objectNormal, axis, ang);
             vCrustNormal = normalize(mat3(modelMatrix) * objectNormal);
           }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
           {
             vec3 axis; float ang; float lift; float open;
             crustFrame(axis, ang, lift, open);

             vec2 c = aCell.xy;
             // The seams open widest in the middle, where the venom is.
             float gap = uGap * (0.5 + 0.95 * aRand.x) * (0.35 + 0.65 * (1.0 - smoothstep(0.2, 1.0, length(c))));
             vec2 local = (transformed.xz - c) * (1.0 - gap);

             vec3 v = vec3(local.x, transformed.y, local.y);
             v = crustRotate(v, axis, ang);

             transformed = vec3(c.x + v.x, v.y + lift, c.y + v.z);

             vCrustEdge  = aEdge;
             vCrustWall  = aWall;
             vCrustRand  = aRand;
             vCrustCell  = c;
             vCrustOpen  = open;
             vCrustDepth = clamp(-position.y / max(uDepth, 1e-4), 0.0, 1.0);
             vCrustWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
           }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           varying vec3  vCrustWorld;
           varying vec3  vCrustNormal;
           varying vec3  vCrustRand;
           varying vec2  vCrustCell;
           varying float vCrustEdge;
           varying float vCrustWall;
           varying float vCrustDepth;
           varying float vCrustOpen;

           uniform float uTime;
           uniform float uHeat;
           uniform float uSeamGlow;
           uniform float uCrackScale;
           uniform float uCrackWidth;
           uniform float uCrackGlow;
           uniform float uCrackReach;
           uniform float uStain;
           uniform float uEmber;
           uniform float uEmberScale;
           uniform float uPulse;
           uniform float uPulseSpeed;
           uniform float uSeed;
           uniform float uWallDark;
           uniform float uGlobalGlow;
           uniform vec3  uColorStain;
           uniform vec3  uColorEmber;
           ${Ja}

           ${P}
           ${Ga}
           ${io}

           // Written by the map stage, read by the emissive stage.
           vec3 gCrustGlow = vec3(0.0);`).replace(`#include <map_fragment>`,`#include <map_fragment>
           {
             vec3 wn = normalize(vCrustNormal);
             Stone st = sampleStone(vCrustWorld, wn, vCrustRand.x * 7.0);
             st.albedo *= 0.8 + 0.4 * vCrustRand.y;

             // The exposed wall is the inside of the stone: dark at the top,
             // lit from below where the venom is.
             float shade = vCrustWall * pow(vCrustDepth, 0.7) * uWallDark;
             st.albedo = mix(st.albedo, uColorStain, shade * 0.6);
             st.rough = mix(st.rough, min(1.0, st.rough + 0.1), vCrustWall);

             float radial = length(vCrustCell);
             float centre = 1.0 - smoothstep(0.15, 1.0, radial);

             // The fracture network on the top faces, in world metres.
             vec2 cp = vCrustWorld.xz * uCrackScale + uSeed * 10.0;
             cp += (snoise01(vec3(vCrustWorld.xz * 1.3, uSeed + 9.0)) - 0.5) * 0.6;
             vec3 vor = toxicPlates(cp);
             float reach = 1.0 - smoothstep(uCrackReach * 0.45, uCrackReach, radial);
             float width = uCrackWidth * (0.6 + 0.9 * reach);
             float crack = (1.0 - smoothstep(0.0, width, vor.x)) * (1.0 - vCrustWall) * reach;
             float near = (1.0 - smoothstep(0.0, width * 5.0, vor.x)) * (1.0 - vCrustWall) * reach;
             float pulse = 1.0 - uPulse + uPulse * (0.5 + 0.5 * sin(uTime * uPulseSpeed - radial * 4.0 + vor.y * 5.0));

             // Light coming up round the edge of every slab.
             float rim = (1.0 - smoothstep(0.0, 0.14, vCrustEdge)) * (1.0 - vCrustWall) * vCrustOpen;
             // ...and up the wall from the venom below it.
             float wall = vCrustWall * pow(vCrustDepth, 1.3) * vCrustOpen;

             float seam = (rim * 0.9 + wall) * uSeamGlow * (0.35 + 0.65 * centre);
             vec3 glow = uColorGlow * seam * pulse + uColorGlass * crack * uCrackGlow * pulse;

             // Embers: the stage was burning when it broke, and the fire
             // still lives along the cracks in small hot points that flicker.
             float emberN = snoise01(vec3(vCrustWorld.xz * uEmberScale, uSeed * 3.0 + uTime * 0.7));
             float ember = pow(emberN, 7.0) * near * (0.6 + 0.4 * sin(uTime * 9.0 + vor.y * 40.0));
             glow += uColorEmber * ember * uEmber * 6.0;

             gCrustGlow = glow * uHeat;

             // Stained toward the middle, and dark round every lit edge.
             float stain = clamp(rim * 0.8 + crack * 0.6 + centre * 0.45, 0.0, 1.0) * uStain;
             st.albedo = mix(st.albedo, uColorStain, stain);
             // The embers scorch the stone round them black.
             st.albedo = mix(st.albedo, vec3(0.01), near * 0.35 * uEmber);

             diffuseColor.rgb *= st.albedo;
             gStoneAO = mix(1.0, st.ao, uStoneAO) * (1.0 - shade * 0.5);
             gStoneNormal = st.normal;
             gRoughness = st.rough;
           }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
           roughnessFactor = clamp(gRoughness * uStoneRough, uStoneFloor, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
           normal = normalize((viewMatrix * vec4(gStoneNormal, 0.0)).xyz) * faceDirection;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
           totalEmissiveRadiance += gCrustGlow * uGlobalGlow;`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
           reflectedLight.indirectDiffuse *= gStoneAO;
           reflectedLight.indirectSpecular *= mix(1.0, gStoneAO, 0.6);`)},`toxic-crust`),n.userData.uniforms=r,n.userData.sync=e=>{let t=T.toxic,n=T.global;qa(r,t,n),r.uDustCoat.value=0,r.uGrown.value=e.grown,r.uHeat.value=e.heat,r.uRumble.value=e.rumble,r.uDepth.value=t.plateDepth,r.uGap.value=t.plateGap,r.uHeave.value=t.plateHeave,r.uTilt.value=t.plateTilt,r.uSeamGlow.value=t.seamGlow*n.glow,r.uCrackScale.value=t.crustCrackScale*n.noiseFrequency,r.uCrackWidth.value=t.crustCrackWidth,r.uCrackGlow.value=t.crustCrackGlow*n.glow,r.uCrackReach.value=t.crustCrackReach,r.uStain.value=t.crustStain,r.uEmber.value=t.crustEmber,r.uEmberScale.value=t.crustEmberScale*n.noiseFrequency,r.uPulse.value=t.crustPulse,r.uPulseSpeed.value=t.crustPulseSpeed,r.uWallDark.value=t.plateWallDark,r.uColorStain.value.copy(j(t.colorStain)),r.uColorEmber.value.copy(j(t.colorEmber)),r.uGlobalGlow.value=n.glow*n.shaderIntensity},n}var oo=`
  attribute vec4 aRing;
  varying vec2 vP;
  varying vec4 vRing;
  void main() {
    // A unit quad laid flat: the rotation is baked into the vertices, so the
    // plane coordinate has to come from the uv.
    vP = (uv - 0.5) * 2.0;
    vRing = aRing;
    #ifdef USE_INSTANCING
      mat4 m = modelMatrix * instanceMatrix;
    #else
      mat4 m = modelMatrix;
    #endif
    gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0);
  }
`,so=`
  uniform float uSpikes;
  uniform float uSpikeReach;
  uniform float uFade;
  ${Ja}
  varying vec2 vP;
  varying vec4 vRing;
  ${P}
  ${Ya}

  void main() {
    float r = vRing.x;
    float seed = vRing.y;
    float strength = vRing.z * uFade;
    if (strength < 0.002) discard;
    float d = length(vP);
    if (d > 1.0) discard;
    float w = max(vRing.w, fwidth(d) * 1.5);

    float ring = exp(-pow((d - r) / w, 2.0));
    float wash = smoothstep(r, r - w * 4.0, d) * exp(-(r - d) * 5.0) * 0.3;

    // The comb of flares.
    float ang = atan(vP.y, vP.x) / TOXIC_TAU + 0.5;
    float k = max(4.0, uSpikes);
    float slot = floor(ang * k + seed * 13.0);
    float phase = fract(ang * k + seed * 13.0);
    float amp = hash11(slot + seed * 97.0);
    amp = amp * amp;
    float tooth = pow(max(0.0, 1.0 - abs(phase - 0.5) * 2.0), 2.5);
    float reach = w * (2.0 + uSpikeReach * amp);
    float flare = tooth * smoothstep(r + reach, r + w * 0.5, d) * smoothstep(r - w * 1.5, r, d);

    vec3 glow = uColorLattice * ring * 1.6 + uColorGlow * (flare * 0.9 + wash);
    float alpha = clamp(ring + flare * 0.6 + wash, 0.0, 1.0);
    glow *= strength;
    alpha *= strength * 0.55;
    if (alpha < 0.002 && dot(glow, vec3(1.0)) < 0.002) discard;
    gl_FragColor = vec4(glow, alpha);
  }
`;function co(e){return new h({uniforms:L({...e,uSpikes:{value:28},uSpikeReach:{value:12},uFade:{value:1}}),vertexShader:oo,fragmentShader:so,side:2,depthTest:!0,...Qa})}var lo=`
  #define GLASS_CHUNKS 48
  attribute float aCell;
  attribute vec3  aPivot;
  attribute float aEdge;
  attribute vec3  aFlat;
  uniform vec4  uChunkPos[GLASS_CHUNKS];
  uniform vec4  uChunkRot[GLASS_CHUNKS];
  uniform float uShatter;
  varying vec3  vGlassWorld;
  varying vec3  vGlassBind;
  varying float vGlassEdge;
  varying vec2  vGlassCell;

  vec3 glassRotate(vec4 q, vec3 v) {
    return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
  }
`,uo=`
  int glassCell = int(aCell + 0.5);
  vec4 glassQ = uChunkRot[glassCell];
  vec4 glassP = uChunkPos[glassCell];
  vec3 objectNormal = glassRotate(glassQ, normalize(mix(normal, aFlat, uShatter)));
`,fo=`
  vec3 transformed = aPivot + glassRotate(glassQ, (position - aPivot) * glassP.w) + glassP.xyz;
  vGlassWorld = transformed;
  vGlassBind = position;
  vGlassEdge = aEdge;
  vGlassCell = vec2(aPivot.y, aCell);
`,po=`
  uniform float uShatter;
  uniform float uGap;
  uniform float uMelt;
  uniform float uSeed;
  varying vec3  vGlassWorld;
  varying vec3  vGlassBind;
  varying float vGlassEdge;
  varying vec2  vGlassCell;
`,mo=`
  if (uShatter > 0.5 && vGlassEdge < uGap) discard;
  float glassMeltNoise = fbm3(vGlassBind * 6.0 + uSeed) * 0.5 + 0.5;
  if (glassMeltNoise < uMelt) discard;
`,ho=`
  uniform float uTime;
  uniform float uFreeze;
  uniform float uFrostLine;
  uniform float uBaseY;
  uniform float uTopY;
  uniform float uCellWise;
  uniform float uLead;
  uniform float uCrack;
  uniform float uCrackWidth;
  uniform float uCrackGlow;
  uniform float uSeamWidth;
  uniform float uSeamGlow;
  uniform float uSeamSet;
  uniform float uSwirl;
  uniform float uSwirlScale;
  uniform float uGlassGlow;
  uniform float uGlassRim;
  uniform float uGlassClearcoat;
  uniform float uBodyRough;
  uniform float uBodyMetal;
  uniform float uGlassRough;
  uniform vec3  uBodyColor;
  uniform vec3  uRimColor;
  uniform float uRimPower;
  uniform float uRimEmissive;
  ${Ja}
`;function go(e,t){let n={...t,uChunkPos:{value:new Float32Array(192)},uChunkRot:{value:new Float32Array(192)},uTime:I.uTime,uShatter:{value:0},uGap:{value:.012},uMelt:{value:0},uSeed:{value:0},uFreeze:{value:0},uFrostLine:{value:-1},uBaseY:{value:0},uTopY:{value:1.8},uCellWise:{value:.65},uLead:{value:.35},uCrack:{value:0},uCrackWidth:{value:.02},uCrackGlow:{value:3},uSeamWidth:{value:.012},uSeamGlow:{value:2.5},uSeamSet:{value:.3},uSwirl:{value:.3},uSwirlScale:{value:4},uGlassGlow:{value:.5},uGlassRim:{value:1},uGlassClearcoat:{value:.8},uBodyRough:{value:.78},uBodyMetal:{value:.15},uGlassRough:{value:.08},uBodyColor:{value:new _(.1,.12,.16)},uRimColor:{value:new _(.43,.82,1)},uRimPower:{value:2.6},uRimEmissive:{value:1.5}};for(let e=0;e<48;e++)n.uChunkPos.value[e*4+3]=1,n.uChunkRot.value[e*4+3]=1;let i=new x({name:`GlassBody`,color:16777215,roughness:.2,metalness:0,clearcoat:1,clearcoatRoughness:.05,ior:1.5,envMapIntensity:1.4,side:2});e.registerShadowCasterWithPatch(i,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${lo}`).replace(`#include <beginnormal_vertex>`,uo).replace(`#include <begin_vertex>`,fo),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${P}\n${po}\n${ho}\n${Ya}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
           ${mo}
           // How far through the conversion this fragment is. The front is a
           // height that climbs the body; each cell measures it against a
           // blend of its own height and its pivot's, so cells convert on
           // their own beats, with a little noise so the front crystallises
           // rather than floods.
           float glassSpan = max(uTopY - uBaseY, 0.1);
           float glassLocal = (vGlassWorld.y - uBaseY) / glassSpan;
           float glassCellY = (vGlassCell.x - uBaseY) / glassSpan + (hash11(vGlassCell.y * 3.7 + uSeed) - 0.5) * 0.2;
           float glassMeasure = mix(glassLocal, glassCellY, uCellWise);
           float glassNoise = snoise(vGlassBind * 3.2 + uSeed) * 0.04;
           float glassConv = (uFrostLine - uBaseY) / glassSpan - glassMeasure + glassNoise;
           float glassed = smoothstep(-0.025, 0.025, glassConv);
           glassed = max(glassed, step(0.999, uFreeze));
           // The seams: the lattice the body will break along.
           float glassSeam = 1.0 - smoothstep(0.0, uSeamWidth, vGlassEdge);
           // Ahead of the front they light first; on it they flash; behind
           // it they settle.
           float glassAhead = smoothstep(-uLead, -0.02, glassConv) * (1.0 - glassed);
           float glassBand = exp(-pow(glassConv / 0.05, 2.0)) * step(0.001, uFreeze) * (1.0 - step(0.999, uFreeze));
           // The cracks climb the body too, ahead of the break.
           float glassCrackReach = smoothstep(0.0, 1.0, (uCrack * 1.4 - glassLocal) * 3.0);
           float glassCrack = (1.0 - smoothstep(0.0, uCrackWidth, vGlassEdge)) * glassCrackReach * step(0.001, uCrack);
           // The poison in the glass.
           float glassSwirl = fbm3(vGlassBind * uSwirlScale + vec3(0.0, -uTime * 0.25, 0.0) + uSeed) * 0.5 + 0.5;
           glassSwirl *= glassSwirl;`).replace(`#include <color_fragment>`,`#include <color_fragment>
           {
             vec3 glassBody = mix(uColorDeep, uColorGlass, 0.2 + 0.5 * glassSwirl);
             // The dark body seen inside the glass.
             glassBody = mix(uBodyColor * 0.5, glassBody, 0.8);
             diffuseColor.rgb = mix(uBodyColor, glassBody, glassed);
             // The inside of a piece: dense glass, darker than the skin.
             if (!gl_FrontFacing && uShatter > 0.5) diffuseColor.rgb = mix(uColorDeep, uColorGlass, 0.35);
             diffuseColor.rgb *= 1.0 - glassCrack * 0.5;
           }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(uBodyRough, uGlassRough, glassed);
           if (!gl_FrontFacing) roughnessFactor = max(roughnessFactor, 0.35);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = uBodyMetal * (1.0 - glassed);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
           {
             vec3 glassV = normalize(vViewPosition);
             float glassNdotV = clamp(dot(glassV, normal), 0.0, 1.0);
             // The body's own rim, exactly as the dummy draws it, until the
             // glass takes that part of it.
             if (gl_FrontFacing) {
               float rim = pow(1.0 - glassNdotV, uRimPower);
               totalEmissiveRadiance += uRimColor * rim * uRimEmissive * (1.0 - glassed);
             }
             // Venom light in the glass: at the graze, and a little everywhere.
             float glassRim = pow(1.0 - glassNdotV, 2.5);
             totalEmissiveRadiance += uColorGlow * (glassRim * uGlassRim + 0.06) * glassed * uGlassGlow;
             totalEmissiveRadiance += uColorGlass * glassSwirl * uSwirl * glassed;
             // The lattice: growing ahead of the front, flashing on it,
             // settled behind it - pulsing faintly once the glass has set.
             float settle = uSeamSet * (0.8 + 0.2 * sin(uTime * 2.4 + vGlassCell.y * 1.7));
             float seamLit = glassAhead * 1.0 + glassBand * 2.5 + glassed * settle;
             totalEmissiveRadiance += uColorLattice * glassSeam * seamLit * uSeamGlow;
             // The front, crystallising.
             totalEmissiveRadiance += uColorGlow * glassBand * 2.5;
             // The cracks, lit from within, flickering as they run.
             float flicker = 0.75 + 0.25 * sin(uTime * 28.0 + vGlassEdge * 90.0 + uSeed);
             totalEmissiveRadiance += uColorLattice * glassCrack * uCrackGlow * flicker;
             // The hot edge of the dissolve.
             float meltEdge = 1.0 - smoothstep(0.0, 0.07, glassMeltNoise - uMelt);
             totalEmissiveRadiance += uColorGlow * meltEdge * 2.2 * step(0.001, uMelt);
           }`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
           #ifdef USE_CLEARCOAT
             material.clearcoat *= glassed * uGlassClearcoat;
           #endif`)},`toxic-glass-body`);let a=new c({depthPacking:r});return $i(a,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${lo}`).replace(`#include <begin_vertex>`,`${uo}\n${fo}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${P}\n${po}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>\n${mo}`)},`toxic-glass-depth`),i.userData.uniforms=n,i.userData.depth=a,i.userData.sync=()=>{let e=T.toxic,t=T.global,r=T.dummies.look;n.uBodyColor.value.copy(j(r.color)),n.uBodyRough.value=r.roughness,n.uBodyMetal.value=r.metalness,n.uRimColor.value.copy(j(r.rimColor)),n.uRimPower.value=r.rimPower,n.uRimEmissive.value=r.rimEmissive,n.uGap.value=e.shatterGap,n.uCellWise.value=e.convertCellWise,n.uLead.value=e.convertLead,n.uCrackWidth.value=e.bodyCrackWidth,n.uCrackGlow.value=e.crackGlowBody*t.glow,n.uSeamWidth.value=e.bodySeamWidth,n.uSeamGlow.value=e.bodySeamGlow*.79*t.glow,n.uSeamSet.value=e.bodySeamSet,n.uSwirl.value=e.bodySwirl*t.glow,n.uSwirlScale.value=e.bodySwirlScale*t.noiseFrequency,n.uGlassGlow.value=e.glassGlow*.71*t.glow,n.uGlassRim.value=e.glassRim,n.uGlassClearcoat.value=e.glassClearcoat,n.uGlassRough.value=e.glassRough,i.envMapIntensity=e.glassEnv*T.environment.envIntensity},i}var _o=Math.PI*2,vo=8,yo=4,bo=new v,xo=new v,So=new v,Co=new b,G={position:new v,direction:new v,inherit:null,anchor:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0},wo=class extends He{constructor(e){super(`toxic`,e)}get impactDuration(){return Math.max(.05,T.toxic.lifetime*T.global.lifetime)}get fadeDuration(){return Math.max(.05,T.toxic.fadeTime)}get instanceCount(){return this._flyingChunks+this._liveRings}get cameraWeight(){return this.u<1?E(1-this.u*.4):ze(.8,.15,this.burn)}update(e){if(super.update(e),this.phase===N.DONE){for(let e of this.slots)if(e.live){this.phase=N.FADE,this.fadeTime=this.fadeDuration;return}}}get handlesOwnHits(){return!0}createShaders(){let e=this.ctx.environment;this.toxic=Xa(),this.crustMaterial=ao(e,this.toxic),this._plateKey=``,this.crust=new l(this._buildPlate(),this.crustMaterial),this.crust.layers.set(M.WORLD),this.crust.castShadow=!1,this.crust.receiveShadow=!0,this.crust.frustumCulled=!1,this.crust.renderOrder=1,this.group.add(this.crust),this._crustState={grown:0,heat:0,rumble:0};let t=new p(1,80,56);this.domeFarMaterial=to(this.toxic,!0),this.domeNearMaterial=to(this.toxic,!1),this.domeNearMaterial.uniforms.uSpar.value=this.domeFarMaterial.uniforms.uSpar.value,this.domeNearMaterial.uniforms.uSparTan.value=this.domeFarMaterial.uniforms.uSparTan.value,this.domeFar=new l(t,this.domeFarMaterial),this.domeFar.layers.set(M.VFX),this.domeFar.renderOrder=9,this.domeFar.frustumCulled=!1,this.group.add(this.domeFar),this.domeNear=new l(t,this.domeNearMaterial),this.domeNear.layers.set(M.VFX),this.domeNear.renderOrder=10,this.domeNear.frustumCulled=!1,this.group.add(this.domeNear),this.refractMaterial=ro(),this.refract=new l(t,this.refractMaterial),this.refract.layers.set(M.DISTORTION),this.refract.frustumCulled=!1,this.group.add(this.refract);let n=new ce(2,2);n.rotateX(-Math.PI/2),this._ringData=new se(new Float32Array(16),4).setUsage(ve),n.setAttribute(`aRing`,this._ringData),this.ringMaterial=co(this.toxic),this.rings=new S(n,this.ringMaterial,4),this.rings.count=0,this.rings.layers.set(M.VFX),this.rings.renderOrder=4,this.rings.frustumCulled=!1,this.group.add(this.rings),this.ringSlots=[];for(let e=0;e<4;e++)this.ringSlots.push({live:!1,age:0,life:1,seed:0,strength:1,reach:1,width:.03});this._liveRings=0,this.statues=[],this.slots=[],this._statue(),this._targets=[],this._flyingChunks=0,this.centre=new v,this.fieldAge=0,this.burn=0,this.reveal=0,this._nextPulse=0,this._breakRung=!1,this._spores=new z(40),this._gas=new z(44),this._embers=new z(30),this._vapour=new z(20),this._shards=new z(60)}_buildPlate(){let e=this.config;return this._plateKey=`${e.plateCells}|${e.plateDepth}|${e.plateRagged}|${e.plateBias}`,Ba({seed:3+Math.random()*40,cells:e.plateCells,depth:e.plateDepth,bias:e.plateBias,ragged:e.plateRagged})}_syncPlate(){let e=this.config;if(`${e.plateCells}|${e.plateDepth}|${e.plateRagged}|${e.plateBias}`===this._plateKey)return;let t=this.crust.geometry;this.crust.geometry=this._buildPlate(),t.dispose()}_statue(){let e=new Yi(go(this.ctx.environment,this.toxic));return this.group.add(e.mesh),this.statues.push(e),this.slots.push({statue:e,live:!1,delay:0,time:0,shattered:!1,done:!1,away:new v}),this.slots[this.slots.length-1]}createParticles(){let e=this.ctx.particles;this.spores=e.get(`toxicSpore`,{capacity:1200,shape:R.SOFT,additive:!0,curl:!0,softFade:.3}),this.chips=e.get(`toxicChip`,{capacity:1400,shape:R.CHIP,additive:!1,lit:!0,stretch:!1,softFade:.2}),this.vapour=e.get(`toxicVapour`,{capacity:500,shape:R.SMOKE,additive:!1,curl:!0,softFade:.6}),this.embers=e.get(`toxicEmber`,{capacity:600,shape:R.SOFT,additive:!0,curl:!0,softFade:.25}),this.gas=e.get(`toxicGas`,{capacity:2600,shape:R.SMOKE,additive:!1,curl:!0,swirl:!0,softFade:1.1}),this.gas.uniforms.uDrag.value=1.6,this.gas.uniforms.uEndSize.value=2.6,this.gas.uniforms.uSizeIn.value=.14,this.gas.uniforms.uFadeIn.value=.2,this.gas.uniforms.uFadeOut.value=.35}onSpawn(){this.pointAt(1,this.centre),this.fieldAge=0,this.burn=0,this.reveal=0,this._flyingChunks=0,this._liveRings=0,this._nextPulse=0,this._breakRung=!1,this._spores.reset(),this._gas.reset(),this._embers.reset(),this._vapour.reset(),this._shards.reset();for(let e of this.ringSlots)e.live=!1;for(let e of this.slots)this._freeSlot(e);let e=Math.random()*10;this.crustMaterial.userData.uniforms.uSeed.value=Math.random()*10,this.domeFarMaterial.uniforms.uSeed.value=e,this.domeNearMaterial.uniforms.uSeed.value=e,this.refractMaterial.uniforms.uSeed.value=e,this._growLattice(),this.crust.visible=!1,this.domeFar.visible=!1,this.domeNear.visible=!1,this.refract.visible=!1,this.rings.count=0}onDestroy(){for(let e of this.slots)this._freeSlot(e);this.crust.visible=!1,this.domeFar.visible=!1,this.domeNear.visible=!1,this.refract.visible=!1,this.rings.count=0}_freeSlot(e){e.statue.dummy&&e.statue.dummy.vanish(),e.statue.hide(),e.live=!1,e.done=!1,e.shattered=!1,e.time=0}_growLattice(){let e=this.config,t=this.domeFarMaterial.uniforms.uSpar.value,n=this.domeFarMaterial.uniforms.uSparTan.value;for(let r=0;r<28;r++){xo.set(O(-1,1),O(-1,1),O(-1,1)).normalize(),So.set(O(-1,1),O(-1,1),O(-1,1)).cross(xo).normalize();let i=r*4;t[i]=xo.x,t[i+1]=xo.y,t[i+2]=xo.z,t[i+3]=Math.random(),n[i]=So.x,n[i+1]=So.y,n[i+2]=So.z,n[i+3]=ze(e.sparMinArc,e.sparMaxArc,Math.random()**1.4)}}advance(e){return this.front=this.length,this.u=1,this.pointAt(1,this.position),!0}onImpact(){let e=this.config,t=T.global,n=I.uTime.value,r=e.zoneRadius;this.pointAt(1,this.centre),this.position.copy(this.centre),this.position.y=1,this.fieldAge=0,this._nextPulse=e.pulsePeriod,this._syncPlate(),this.crust.visible=!0,this.crust.rotation.y=Math.random()*_o,this.domeFar.visible=!0,this.domeNear.visible=!0,this.refract.visible=!0,this._ring(e.ringReach,e.ringTime,e.ringIntensity,e.ringWidth);let i=Math.round(e.landSpores*t.particleCount);for(let t=0;t<i;t++){let t=Math.random()*_o,i=Math.sqrt(Math.random())*r;G.position.set(this.centre.x+Math.cos(t)*i,.05,this.centre.z+Math.sin(t)*i),G.anchor=null,G.direction.set(0,1,0),G.inherit=null,G.radius=.05,G.speed=O(.8,3),G.speedVariance=.4,G.spread=.45,G.size=e.sporeSize*1.4,G.sizeVariance=.5,G.life=e.sporeLife,G.lifeVariance=.4,G.spin=0,G.tint=null,G.time=n,this.spores.emit(1,G)}this._gasDefaults(n),G.position.copy(this.centre).setY(.2),G.radius=r*e.gasRadius*.6,G.direction.set(0,1,0),G.speed=e.gasSpeed*2.4,G.spread=.9,G.size=1.2,G.life=e.gasLifetime*.9,G.spin=.35,this.gas.emit(Math.round(e.gasBurst*t.particleCount),G),this.lightBoost=e.landLight*t.explosionIntensity,this.ctx.shake.add(e.landShake*t.explosionIntensity*t.cameraShake,2.2,14),this._freezeTargets(),this._dress()}_ring(e,t,n,r){let i=null;for(let e of this.ringSlots)if(!e.live){i=e;break}if(!i){i=this.ringSlots[0];for(let e of this.ringSlots)e.age>i.age&&(i=e)}i.live=!0,i.age=0,i.life=Math.max(.05,t),i.seed=Math.random()*10,i.strength=n,i.reach=e,i.width=r}onFade(e,t){let n=this.config;this.fieldAge+=e,this.burn=t>1?E(t-1):0,this.reveal=E((this.fieldAge-n.domeDelay)/Math.max(.05,n.domeRiseTime)),this.burn<=0&&this._freezeTargets(),this.burn<=0&&n.pulsePeriod>0&&this.fieldAge>=this._nextPulse&&(this._nextPulse+=Math.max(.2,n.pulsePeriod),this._ring(n.pulseReach,n.ringTime*1.2,n.pulseIntensity,n.ringWidth*.8)),this.burn>0&&!this._breakRung&&(this._breakRung=!0,this._ring(n.ringReach*.8,n.ringTime,n.ringIntensity*.7,n.ringWidth),this.lightBoost=Math.max(this.lightBoost,n.landLight*.5*T.global.explosionIntensity),this.ctx.shake.add(n.landShake*.5*T.global.explosionIntensity*T.global.cameraShake,2.4,16)),this._bodies(e),this._rings(e),this._dress(),this._emitters(e)}_freezeTargets(){let e=this.config,t=this.ctx.dummies;if(!t?.findTargets)return;let n=e.zoneRadius*Math.max(.05,e.convertReach),r=t.findTargets(this.centre.x,this.centre.z,n,this._targets);for(let t of r){let n=null;for(let e of this.slots)if(!e.live){n=e;break}if(!n){if(this.slots.length>=vo)break;n=this._statue()}if(!t.freeze())continue;if(!n.statue.bake(t,e.shatterChunks,Math.random()*100)){t.vanish();continue}n.live=!0,n.done=!1,n.shattered=!1,n.time=0;let r=t.position.x-this.centre.x,i=t.position.z-this.centre.z,a=Math.hypot(r,i);n.delay=e.convertDelay+a/Math.max(.1,e.zoneRadius)*e.convertStagger,a>1e-4?n.away.set(r/a,0,i/a):n.away.copy(this.direction),n.statue.material.userData.sync()}}_bodies(e){let t=this.config,n=T.global,r=I.uTime.value,i={gravity:t.shatterGravity,bounce:t.shatterBounce,friction:t.shatterFriction},a=Math.max(.05,t.convertTime),o=a+Math.max(0,t.holdTime),s=o+Math.max(.05,t.crackTime),c=s+Math.max(0,t.dissolveDelay),l=Math.max(.05,t.dissolveTime),u=0;for(let d of this.slots){if(!d.live)continue;let f=d.statue,p=f.uniforms;f.material.userData.sync(),d.time+=e,this.burn>0&&!d.shattered&&(d.time=Math.max(d.time,d.delay+o+Math.max(.05,t.crackTime)*.5));let m=d.time-d.delay;if(m<0)continue;let h=E(m/a);p.uFreeze.value=h;let g=f.top-f.base;p.uFrostLine.value=f.base-.1+(g+.35)*A.outQuad(h),p.uCrack.value=d.shattered?0:E((m-o)/Math.max(.05,t.crackTime)),!d.shattered&&m>=s&&(d.shattered=!0,f.shatter(d.away,{speed:t.shatterSpeed*n.particleSpeed,lift:t.shatterLift*n.particleSpeed,out:t.shatterOut,spin:t.shatterSpin}),this._shatterBurst(f,r),f.dummy?.vanish(),f.dummy=null,this.lightBoost=Math.max(this.lightBoost,t.shatterLight*n.explosionIntensity),this.ctx.shake.add(t.shatterShake*n.explosionIntensity*n.cameraShake,2.4,20));let _=d.shattered?E((m-c)/l):0;if(p.uMelt.value=_*1.05,f.update(e,i,_,(e,t)=>this._chipLanding(f,e,t,r)),u+=f.flying,d.shattered&&_>0&&_<1){let i=this._vapour.tick(e,t.dissolveVapour*n.particleCount);for(let e=0;e<i;e++)f.chunkPosition(Math.floor(Math.random()*f.chunks),G.position),G.anchor=null,G.direction.set(0,1,0),G.inherit=null,G.radius=.08,G.speed=.4,G.speedVariance=.5,G.spread=.6,G.size=.22,G.sizeVariance=.4,G.life=1.5,G.lifeVariance=.4,G.spin=.6,G.tint=null,G.time=r,this.vapour.emit(1,G)}_>=1&&(f.hide(),d.live=!1,d.done=!0)}this._flyingChunks=u}_shatterBurst(e,t){let n=this.config,r=T.global,i=Math.round(n.shatterChips*r.particleCount);for(let r=0;r<i;r++){let r=Math.floor(Math.random()*e.chunks);e.chunkPosition(r,G.position),bo.fromArray(e.velocity,r*3),G.anchor=null,G.direction.copy(bo).normalize(),G.inherit=bo.multiplyScalar(.45),G.radius=.08,G.speed=O(1.5,4.5),G.speedVariance=.5,G.spread=.7,G.size=n.chipSize,G.sizeVariance=.6,G.life=1.4,G.lifeVariance=.4,G.spin=9,G.tint=null,G.time=t,this.chips.emit(1,G)}G.inherit=null;let a=Math.round(n.shatterChips*.6*r.particleCount);for(let r=0;r<a;r++)G.position.copy(e.centre),G.position.y=ze(e.base,e.top,Math.random()),G.direction.set(O(-1,1),O(.2,1),O(-1,1)).normalize(),G.radius=.25,G.speed=2.5,G.speedVariance=.6,G.spread=.6,G.size=n.sporeSize*1.3,G.sizeVariance=.5,G.life=1.2,G.lifeVariance=.5,G.spin=0,G.time=t,this.spores.emit(1,G);let o=Math.round(6*r.particleCount);for(let n=0;n<o;n++)G.position.copy(e.centre),G.position.y=ze(e.base,e.top,Math.random()),G.direction.set(O(-1,1),.4,O(-1,1)).normalize(),G.radius=.2,G.speed=1.6,G.speedVariance=.5,G.spread=.5,G.size=.28,G.sizeVariance=.4,G.life=1.3,G.lifeVariance=.3,G.spin=.8,G.time=t,this.vapour.emit(1,G)}_chipLanding(e,t,n,r){let i=this.config,a=T.global,o=Math.round(Math.min(8,n*1.2)*a.particleCount);o<=0||(e.chunkPosition(t,G.position),G.position.y=.03,G.anchor=null,G.direction.set(0,1,0),G.inherit=null,G.radius=.04,G.speed=1+n*.3,G.speedVariance=.5,G.spread=.8,G.size=i.chipSize*.7,G.sizeVariance=.5,G.life=.9,G.lifeVariance=.4,G.spin=8,G.tint=null,G.time=r,this.chips.emit(o,G))}_rings(e){let t=this.config,n=T.global,r=this._ringData,i=0,a=0;for(let o=0;o<4;o++){let s=this.ringSlots[o];if(s.live&&(s.age+=e,s.age>=s.life&&(s.live=!1)),!s.live){r.setXYZW(o,0,0,0,.01),Co.position.set(0,-999,0),Co.scale.setScalar(1e-4),Co.quaternion.identity(),Co.updateMatrix(),this.rings.setMatrixAt(o,Co.matrix);continue}let c=s.age/s.life,l=ze(.08,1,A.outCubic(c)),u=A.outQuad(E(c/.08))*(1-A.inQuad(E((c-.25)/.75))),d=t.zoneRadius*s.reach;Co.position.set(this.centre.x,.02+o*.004,this.centre.z),Co.quaternion.identity(),Co.scale.set(d,1,d),Co.updateMatrix(),this.rings.setMatrixAt(o,Co.matrix),r.setXYZW(o,l,s.seed,u*s.strength*n.glow*n.shaderIntensity,s.width),i=o+1,a++}this.rings.count=i,this.rings.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0,this._liveRings=a}_dress(){let e=this.config,t=T.global,n=e.zoneRadius,r=1-A.inQuad(this.burn);Za(this.toxic,e);{this._syncPlate();let t=A.inCubic(this.burn),i=n*e.plateReach;this.crust.position.set(this.centre.x,.012-t*(e.plateDepth*i+.35),this.centre.z),this.crust.scale.setScalar(i);let a=this._crustState;a.grown=A.outQuad(E(this.fieldAge/Math.max(.05,e.plateBreakTime)))*1.3,a.heat=r,a.rumble=this.burn>0&&this.burn<.6?e.plateRumble:0,this.crustMaterial.userData.sync(a),this.crust.visible=this.burn<.999}{let r=this.reveal,i=n*(1-e.domeSink),a=this.fieldAge*e.domeSpin;for(let e of[this.domeFar,this.domeNear,this.refract])e.position.set(this.centre.x,i,this.centre.z),e.scale.setScalar(n),e.rotation.set(0,a,0);let o=Math.min(28,Math.max(0,Math.round(e.sparCount)));for(let n of[this.domeFarMaterial,this.domeNearMaterial]){let i=n.uniforms;i.uBuild.value=r,i.uOpacity.value=e.domeOpacity*t.opacity,i.uBody.value=e.domeBody,i.uRimPower.value=e.domeRimPower,i.uRimGlow.value=e.domeRimGlow*t.glow,i.uSparCount.value=o,i.uSparWidth.value=e.sparWidth,i.uSparSpeed.value=e.sparSpeed*t.noiseSpeed,i.uSparGrow.value=A.outCubic(E(r/.85)),i.uSparGlow.value=e.sparGlow*t.glow*t.shaderIntensity,i.uCellScale.value=e.cellScale,i.uCellWidth.value=e.cellWidth,i.uCellGlow.value=e.cellGlow*t.glow,i.uSwirl.value=e.domeSwirl*t.glow,i.uSwirlScale.value=e.domeSwirlScale*t.noiseFrequency,i.uSwirlSpeed.value=e.domeSwirlSpeed*t.noiseSpeed,i.uFootGlow.value=e.domeFootGlow*t.glow,i.uBurn.value=this.burn,i.uFade.value=1}let s=r>.001&&this.burn<.999;this.domeFar.visible=s,this.domeNear.visible=s;let c=this.refractMaterial.uniforms;c.uBuild.value=r,c.uStrength.value=e.domeRefraction,c.uCellScale.value=e.cellScale,c.uBurn.value=this.burn,c.uFade.value=1,this.refract.visible=s&&e.domeRefraction>.001}{let n=this.ringMaterial.uniforms;n.uSpikes.value=e.ringSpikes,n.uSpikeReach.value=e.ringSpikeReach,n.uFade.value=t.opacity}{let n=this.gas.uniforms;this.gas.setGradient(j(e.colorGasA),j(e.colorGasB),j(e.colorGasC),j(e.colorGasD)),n.uGravity.value.set(0,e.gasRise,0),n.uSizeScale.value=e.gasSize*t.particleSize,n.uLifeScale.value=e.gasLifetime*.5*t.particleLifetime,n.uSpeedScale.value=e.gasSpeed*t.particleSpeed,n.uOpacity.value=e.gasOpacity*t.opacity,n.uTurbulence.value=e.gasTurbulence*.5*t.turbulence,n.uSwirl.value=e.gasSwirl,n.uSwirlExpand.value=e.gasSwirlExpand,n.uGlow.value=1}{let n=this.spores.uniforms;this.spores.setGradient(j(e.colorLattice),j(e.colorGlow),j(e.colorGlass),j(e.colorVenom)),n.uGravity.value.set(0,e.sporeRise,0),n.uDrag.value=1.4,n.uTurbulence.value=.45*t.turbulence,n.uTurbFrequency.value=.7,n.uTurbSpeed.value=.5,n.uEndSize.value=.5,n.uSizeIn.value=.1,n.uFadeIn.value=.1,n.uFadeOut.value=.5,n.uGlow.value=e.sporeGlow*t.glow,n.uOpacity.value=t.opacity}{let n=this.chips.uniforms;this.chips.setGradient(j(e.colorGlow),j(e.colorGlass),j(e.colorGlass),j(e.colorDeep)),n.uGravity.value.set(0,e.shatterGravity*.8,0),n.uDrag.value=.6,n.uTurbulence.value=.1,n.uEndSize.value=.5,n.uSizeIn.value=.02,n.uFadeIn.value=.02,n.uFadeOut.value=.35,n.uGlow.value=1.1*t.glow,n.uOpacity.value=t.opacity,n.uLightDir.value.copy(I.uLightDir.value)}{let n=this.vapour.uniforms;this.vapour.setGradient(j(e.colorGlow),j(e.colorGlass),j(e.colorVenom),j(e.colorVenom)),n.uGravity.value.set(0,.35,0),n.uDrag.value=1.4,n.uTurbulence.value=.5*t.turbulence,n.uTurbFrequency.value=.6,n.uTurbSpeed.value=.3,n.uEndSize.value=1.8,n.uSizeIn.value=.1,n.uFadeIn.value=.15,n.uFadeOut.value=.6,n.uGlow.value=.5*t.glow,n.uOpacity.value=.32*t.opacity}{let n=this.embers.uniforms;this.embers.setGradient(j(`#fff1c0`),j(e.colorEmber),j(`#c02a08`),j(`#3a0a02`)),n.uGravity.value.set(0,e.emberRise,0),n.uDrag.value=1.1,n.uTurbulence.value=.6*t.turbulence,n.uTurbFrequency.value=.9,n.uTurbSpeed.value=.7,n.uEndSize.value=.3,n.uSizeIn.value=.05,n.uFadeIn.value=.05,n.uFadeOut.value=.5,n.uGlow.value=1.6*t.glow,n.uOpacity.value=t.opacity}}_emitters(e){let t=this.config,n=T.global,r=I.uTime.value,i=t.zoneRadius,a=(1-this.burn)*E(this.reveal),o=this._spores.tick(e,t.sporeRate*n.particleCount*a);for(let e=0;e<o;e++){let e=Math.random()*_o,n=Math.sqrt(Math.random())*i*.9;G.position.set(this.centre.x+Math.cos(e)*n,O(.02,.5),this.centre.z+Math.sin(e)*n),G.anchor=null,G.direction.set(0,1,0),G.inherit=null,G.radius=.05,G.speed=O(.1,.5),G.speedVariance=.4,G.spread=.4,G.size=t.sporeSize,G.sizeVariance=.6,G.life=t.sporeLife,G.lifeVariance=.5,G.spin=0,G.tint=null,G.time=r,this.spores.emit(1,G)}let s=this._embers.tick(e,t.emberRate*n.particleCount*(1-this.burn));for(let e=0;e<s;e++){let e=Math.random()*_o,n=Math.sqrt(Math.random())*i*t.plateReach*.85;G.position.set(this.centre.x+Math.cos(e)*n,.06,this.centre.z+Math.sin(e)*n),G.direction.set(0,1,0),G.radius=.05,G.speed=O(.3,1.2),G.speedVariance=.5,G.spread=.35,G.size=t.emberSize,G.sizeVariance=.6,G.life=t.emberLife,G.lifeVariance=.5,G.spin=0,G.time=r,this.embers.emit(1,G)}if(this.fieldAge>=t.gasDelay){let a=this._gas.tick(e,t.gasRate*n.particleCount*(1-this.burn));if(a>0){this._gasDefaults(r),G.speed=t.gasSpeed,G.spread=.5,G.size=.85,G.life=t.gasLifetime,G.spin=.3,G.radius=.3;let e=Math.ceil(a/Math.min(a,yo));for(;a>0;){let n=Math.random()*_o,r=i*t.gasRadius*O(.85,1.08);G.position.set(this.centre.x+Math.cos(n)*r,O(.1,.4),this.centre.z+Math.sin(n)*r),G.direction.set(Math.cos(n),.25,Math.sin(n)).normalize(),this.gas.emit(Math.min(e,a),G),a-=e}}}if(this.burn>0&&this.burn<.98){let a=this._shards.tick(e,t.breakChips*n.particleCount),o=i*(1-t.domeSink);for(let e=0;e<a;e++)xo.set(O(-1,1),O(-.2,1),O(-1,1)).normalize(),G.position.set(this.centre.x+xo.x*i,Math.max(.05,o+xo.y*i),this.centre.z+xo.z*i),G.direction.copy(xo).setY(xo.y*.4-.3).normalize(),G.radius=.06,G.speed=O(.8,2.6),G.speedVariance=.5,G.spread=.5,G.size=t.chipSize*1.2,G.sizeVariance=.6,G.life=1.6,G.lifeVariance=.4,G.spin=7,G.time=r,this.chips.emit(1,G)}}_gasDefaults(e){G.inherit=null,G.anchor=this.centre,G.tint=null,G.time=e,G.sizeVariance=.6,G.lifeVariance=.45,G.speedVariance=.7}dispose(){super.dispose(),this.crustMaterial.dispose(),this.crust.geometry.dispose(),this.domeFarMaterial.dispose(),this.domeNearMaterial.dispose(),this.refractMaterial.dispose(),this.domeFar.geometry.dispose(),this.ringMaterial.dispose(),this.rings.geometry.dispose();for(let e of this.statues)e.material.userData.depth.dispose(),e.material.dispose(),e.dispose()}},To=Object.freeze({spine:`B_Spine_02`,head:`b_Head_06`,jaw:`B_Jaw_07`,leftFoot:`b_Left_Foot_037`,rightFoot:`b_Right_Foot_039`,tail:`B_Tail_5_034`}),Eo=new pe,Do=new pe,Oo=new v,ko=new v,Ao=new v,jo=new v;function Mo(e,{wingspan:t=4}={}){let n=e.scene,r=e.animations?.[0]??null;r||console.warn(`[PhoenixRig] the export carries no flap cycle — the bird will hold its bind pose`),n.updateMatrixWorld(!0);let i=[];n.traverse(e=>{e.isSkinnedMesh&&i.push(e)}),i.length===0&&console.warn(`[PhoenixRig] no skinned mesh found`),Eo.makeEmpty();for(let e of i)e.computeBoundingBox(),Do.copy(e.boundingBox).applyMatrix4(e.matrixWorld),Eo.union(Do);Eo.isEmpty()&&Eo.setFromObject(n);let a=n.getObjectByName(To.spine),o=n.getObjectByName(To.head);a?a.getWorldPosition(Ao):Eo.getCenter(Ao),o?o.getWorldPosition(jo):jo.copy(Ao).add(new v(1,0,0));let s=jo.x-Ao.x,c=jo.z-Ao.z,l=Math.atan2(-s,c),u=Math.cos(l),d=Math.sin(l),f=1/0,p=-1/0,m=1/0,h=-1/0;for(let e=0;e<8;e++){let t=e&1?Eo.max.x:Eo.min.x,n=e&2?Eo.max.z:Eo.min.z,r=t*u+n*d,i=-t*d+n*u;f=Math.min(f,r),p=Math.max(p,r),m=Math.min(m,i),h=Math.max(h,i)}let g=t/Math.max(.001,p-f);Eo.getSize(Oo);let _=new w;_.name=`PhoenixPivot`,_.position.set(-Ao.x,-Ao.y,-Ao.z),_.add(n);let y=new w;y.name=`PhoenixBird`,y.scale.setScalar(g),y.rotation.y=l,y.add(_),y.updateMatrixWorld(!0);let b=new v(0,.4,.9),x=n.getObjectByName(To.jaw)??o;x&&(x.getWorldPosition(ko),y.worldToLocal(ko),b.copy(ko));let S=new v(0,-.3,-.2),ee=n.getObjectByName(To.leftFoot),te=n.getObjectByName(To.rightFoot);ee&&te&&(ee.getWorldPosition(ko),y.worldToLocal(ko),S.copy(ko),te.getWorldPosition(ko),y.worldToLocal(ko),S.add(ko).multiplyScalar(.5));for(let e of i)e.frustumCulled=!1,e.castShadow=!1,e.receiveShadow=!1;return{source:y,clip:r,bones:To,wingspan:t,length:(h-m)*g,height:Oo.y*g,beak:b,feet:S}}function No(e){let t=be(e.source);t.name=`Phoenix`;let n=new ne(t),r=null;e.clip&&(r=n.clipAction(e.clip),r.setLoop(ye,1/0),r.play());let i=[];t.traverse(e=>{e.isSkinnedMesh&&i.push(e)});let a=[],o=t.getObjectByName(e.bones.leftFoot),s=t.getObjectByName(e.bones.rightFoot);return o&&a.push(o),s&&a.push(s),{root:t,mixer:n,action:r,meshes:i,jaw:t.getObjectByName(e.bones.jaw)??t.getObjectByName(e.bones.head),head:t.getObjectByName(e.bones.head),feet:a}}var Po=`
  uniform float uTempCore;
  uniform float uTempEdge;
  uniform float uEmissionCurve;
  uniform float uPalette;
  uniform vec3  uColorCore;
  uniform vec3  uColorMid;
  uniform vec3  uColorEdge;
  uniform vec3  uColorEmber;
`,Fo=`
  /* Trilinear value noise on a hashed lattice: a third of the cost of simplex,
     and indistinguishable once four octaves of it are warped and sheared. */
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

  /* Rotated between octaves so the lattice never lines its features up. */
  const mat3 OCTAVE_ROT = mat3(
     0.00,  0.80,  0.60,
    -0.80,  0.36, -0.48,
    -0.60, -0.48,  0.64
  );

  /**
   * Turbulent flame field, 0..1.
   *
   * Progressive domain warping folds the field over itself, and every octave
   * drifts upward faster than the last, so fine detail outruns the coarse
   * shapes it rides on and tears into upward-licking tongues. The ridge is the
   * two finest octaves alone, for shredding a fringe into strands; the coarse
   * output is the field truncated to its two largest scales, which is what a
   * volume reads its temperature off (see the fireball for why).
   */
  float flameFbm(vec3 p, float rise, float warp, out float ridge, out float coarse) {
    float v = 0.0;
    float a = 0.5;
    float norm = 0.0;
    float scale = 1.0;
    ridge = 0.0;
    coarse = 0.5;
    for (int i = 0; i < 4; i++) {
      float n = vnoise(p);
      v += a * n;
      norm += a;
      if (i == 1) coarse = v / norm;
      if (i >= 2) ridge = max(ridge, 1.0 - abs(n * 2.0 - 1.0));
      p = OCTAVE_ROT * p * 2.17 + (n - 0.5) * warp * vec3(1.7, 0.9, 1.3);
      scale *= 2.17;
      p.y -= rise * scale * (1.0 + 0.6 * float(i));
      a *= 0.55;
    }
    return v / max(norm, 1e-4);
  }

  float flameFbm(vec3 p, float rise, float warp, out float ridge) {
    float coarse;
    return flameFbm(p, rise, warp, ridge, coarse);
  }

  /* Planckian radiator (Tanner Helland's fit), returned linear. */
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
    return c * c * (0.6 + 0.4 * c);
  }

  /**
   * Heat (0 fringe .. 1 core) to radiance. The radiator carries the dynamic
   * range — a white core many times brighter than the red gas beside it — and
   * the authored ramp is blended over it by uPalette.
   */
  vec3 fireColor(float heat) {
    heat = clamp(heat, 0.0, 1.0);
    float kelvin = mix(uTempEdge, uTempCore, heat);
    vec3 radiator = blackbody(kelvin) * pow(kelvin / max(uTempCore, 1.0), uEmissionCurve);
    vec3 artistic = gradient4(uColorCore, uColorMid, uColorEdge, uColorEmber, 1.0 - heat);
    return mix(radiator, artistic, clamp(uPalette, 0.0, 1.0));
  }
`,Io=()=>({uTempCore:{value:3600},uTempEdge:{value:1500},uEmissionCurve:{value:2.4},uPalette:{value:.3},uColorCore:{value:new _(1,.96,.82)},uColorMid:{value:new _(1,.62,.14)},uColorEdge:{value:new _(1,.22,.04)},uColorEmber:{value:new _(.25,.04,.01)}}),Lo=`
  uniform float uInflate;

  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec2 vUv;

  #include <skinning_pars_vertex>

  void main() {
    vUv = uv;
    #include <beginnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>

    // uInflate is handed over in the mesh's own units, so the stand-off is
    // the same number of metres whatever the export was authored in.
    transformed += normalize(objectNormal) * uInflate;
    vec4 world = modelMatrix * vec4(transformed, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * objectNormal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Ro=`
  uniform sampler2D uMap;
  uniform sampler2D uEmissiveMap;
  uniform float uTime;
  uniform float uSeed;
  uniform float uFlameScale;
  uniform float uFlameRise;
  uniform float uLick;
  uniform float uFeatherBurn;
  uniform float uRevealY;
  uniform float uRevealWidth;
  uniform float uDissolve;
  uniform float uGlobalGlow;
  uniform vec3  uRevealColor;
  uniform float uRevealGlow;

  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec2 vUv;

  ${P}
  ${F}
  ${Fo}

  /**
   * Everything a fragment of the bird has to decide before it is shaded.
   * Returns false when the fragment is gone — above the reveal plane, cut out
   * by the feather mask, or burnt away.
   */
  bool birdSurface(out vec4 base, out vec3 emis, out float fres, out float flame, out float ridge, out float edge) {
    base = texture2D(uMap, vUv);
    emis = texture2D(uEmissiveMap, vUv).rgb;

    vec3 N = normalize(vNormal);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(cameraPosition - vWorld);
    float facing = abs(dot(N, V));
    fres = 1.0 - facing;

    // The flames climb the body in world space, and are dragged upward harder
    // at the rim, so tongues lick off the silhouette instead of mottling it.
    vec3 p = vWorld * uFlameScale + vec3(uSeed, 0.0, uSeed * 0.5);
    p.y -= uTime * uFlameRise * uFlameScale;
    p.y -= fres * fres * uLick;
    flame = flameFbm(p, uTime * 0.12, 0.35, ridge);

    // The reveal: nothing under the plane, a molten line just above it.
    float above = vWorld.y - uRevealY;
    if (above < 0.0) return false;
    float revealEdge = 1.0 - smoothstep(0.0, max(uRevealWidth, 1e-3), above);

    // The plumage cut-out, gnawed at by the flames.
    float cut = 0.5 + uFeatherBurn * (flame - 0.5);
    if (base.a < cut) return false;

    // The burn-out: the body goes to embers from its coolest parts first.
    float dn = snoise01(vWorld * 2.6 + vec3(uSeed, uTime * 0.25, 0.0)) * 0.7 + flame * 0.3;
    vec2 dm = dissolveMask(dn, uDissolve * 1.15, 0.12);
    if (uDissolve > 0.0 && dm.x < 0.5) return false;

    edge = max(revealEdge, dm.y);
    return true;
  }
`,zo=`
  ${Po}
  uniform float uBodyHeat;
  uniform float uRimPower;
  uniform float uRimStrength;
  uniform float uFlameStrength;
  uniform float uEmission;
  uniform float uPaintShow;

  ${Ro}

  void main() {
    vec4 base; vec3 emis; float fres, flame, ridge, edge;
    if (!birdSurface(base, emis, fres, flame, ridge, edge)) discard;

    float rim = pow(fres, uRimPower);

    // Heat is read off three things: how bright the painted plumage is (the
    // export's own light and dark feathers become hot and cool ones), the
    // flames climbing the body, and the rim — the fresnel of fire.
    float lum = dot(base.rgb, vec3(0.299, 0.587, 0.114));
    float elum = max(emis.r, max(emis.g, emis.b));
    float heat = uBodyHeat * (0.35 + 0.65 * lum)
               + elum * 0.3
               + (flame - 0.5) * uFlameStrength
               + rim * uRimStrength * (0.55 + 0.7 * flame);

    vec3 col = fireColor(heat) * uEmission;
    // The painted plumage shows through where the body runs coolest.
    float cool = 1.0 - clamp(heat, 0.0, 1.0);
    col += base.rgb * cool * cool * uPaintShow;
    // The molten edges: the line it rises through, and the burn as it goes.
    col = mix(col, uRevealColor * uRevealGlow, edge);

    gl_FragColor = vec4(col * uGlobalGlow, 1.0);
  }
`,Bo=`
  ${Po}
  uniform float uRimPower;
  uniform float uAuraStrength;
  uniform float uAuraThreshold;
  uniform float uEmission;
  uniform float uOpacity;

  ${Ro}

  void main() {
    vec4 base; vec3 emis; float fres, flame, ridge, edge;
    if (!birdSurface(base, emis, fres, flame, ridge, edge)) discard;

    float rim = pow(fres, uRimPower);
    // Tongues rather than a glow: the rim is carved by the flame field and the
    // ridged strands, so what leaves the silhouette is fire, not haze.
    float tongue = smoothstep(uAuraThreshold - 0.22, uAuraThreshold + 0.22, flame * 0.75 + ridge * 0.35);
    float a = rim * tongue * uAuraStrength + edge * 0.8;
    if (a < 0.003) discard;

    float heat = rim * 0.85 + (flame - 0.5) * 0.6 + edge;
    vec3 col = fireColor(heat) * uEmission * a;
    col = mix(col, uRevealColor * uRevealGlow * 0.5, edge);

    gl_FragColor = vec4(col * uGlobalGlow * uOpacity, a * uOpacity);
  }
`,Vo=(e,t)=>({uMap:{value:e},uEmissiveMap:{value:t??e},uInflate:{value:0},uSeed:{value:Math.random()*10},uFlameScale:{value:1.6},uFlameRise:{value:1.8},uLick:{value:1.2},uFeatherBurn:{value:.35},uRevealY:{value:-1e3},uRevealWidth:{value:.18},uDissolve:{value:0},uRevealColor:{value:new _(1,.9,.6)},uRevealGlow:{value:6},uRimPower:{value:2.4},uEmission:{value:2.2}});function Ho(e,t){return new h({uniforms:L({...Io(),...Vo(e,t),uBodyHeat:{value:.55},uRimStrength:{value:1.4},uFlameStrength:{value:.6},uPaintShow:{value:.3}}),vertexShader:Lo,fragmentShader:zo,side:2,transparent:!1,depthWrite:!0,depthTest:!0,toneMapped:!1})}function Uo(e,t){return new h({uniforms:L({...Io(),...Vo(e,t),uAuraStrength:{value:1.2},uAuraThreshold:{value:.5},uOpacity:{value:1}}),vertexShader:Lo,fragmentShader:Bo,side:0,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1})}function Wo(e=160){let t=(e+1)*2,n=new Float32Array(t),r=new Float32Array(t),i=new Float32Array(t*3);for(let t=0;t<=e;t++)for(let i=0;i<2;i++){let a=t*2+i;n[a]=t/e,r[a]=i}let a=new Uint16Array(e*6);for(let t=0;t<e;t++){let e=t*2;a.set([e,e+1,e+2,e+1,e+3,e+2],t*6)}let o=new ge;o.setAttribute(`position`,new C(i,3)),o.setAttribute(`aS`,new C(n,1)),o.setAttribute(`aV`,new C(r,1)),o.setIndex(new C(a,1));let s=new Float32Array(12),c=new Float32Array(12);for(let e=0;e<12;e++)s[e]=Math.floor(e/2),c[e]=e%2;return o.setAttribute(`aSerpent`,new se(s,1)),o.setAttribute(`aLayer`,new se(c,1)),o.instanceCount=12,o.boundingSphere=new f(new v,1e4),o}var Go=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uCount;
  uniform float uRadius;
  uniform float uWeave;
  uniform float uWaves;
  uniform float uHeight;
  uniform float uLift;
  uniform float uLength;
  uniform float uSpeed;
  uniform float uWidth;
  uniform float uFloorWidth;
  uniform float uReveal;
  uniform float uSpin;

  attribute float aS;
  attribute float aV;
  attribute float aSerpent;
  attribute float aLayer;

  varying vec2  vST;
  varying float vLayer;
  varying float vSeed;
  varying float vArc;
  varying vec3  vWorld;

  /* The path: a lap round the pyre, swung in and out by uWaves S-bends and
     rising and dipping out of step with them, so no two moments repeat. */
  vec3 pathAt(float theta, float seed, float t) {
    float bend = sin(theta * uWaves + seed * 2.39 + t * 0.55);
    float r = uRadius * (1.0 + uWeave * bend);
    float y = uLift + uHeight * (0.5 + 0.5 * sin(theta * uWaves * 1.5 + seed * 4.1 - t * 1.3));
    return vec3(cos(theta) * r, y, sin(theta) * r);
  }

  void main() {
    vLayer = aLayer;
    vSeed = aSerpent;
    float live = step(aSerpent + 0.5, uCount);

    // The heads share the lap, spaced evenly round it; the trail is what is
    // behind each one, grown out of the head as the field ignites.
    float head = uTime * uSpeed * TAU + aSerpent * (TAU / max(uCount, 1.0)) + uSpin;
    float length = uLength * TAU * uReveal;
    float theta = head - (1.0 - aS) * length;

    vec3 p = pathAt(theta, aSerpent, uTime);
    vec3 p2 = pathAt(theta + 0.012, aSerpent, uTime);
    vec3 tangent = normalize(mat3(modelMatrix) * (p2 - p));
    vec3 world = (modelMatrix * vec4(p, 1.0)).xyz;

    if (aLayer < 0.5) {
      // Camera-facing, and always the same way up, so the flames' "up" is up.
      vec3 toEye = normalize(cameraPosition - world);
      vec3 side = normalize(cross(tangent, toEye));
      if (side.y < 0.0) side = -side;
      float w = uWidth * (0.3 + 0.7 * smoothstep(1.0, 0.78, aS)) * smoothstep(0.0, 0.5, aS);
      world += side * (aV - 0.5) * w;
    } else {
      // The pool on the floor: flat, wider, welded to the ground.
      vec3 side = normalize(cross(tangent, vec3(0.0, 1.0, 0.0)));
      float w = uFloorWidth * smoothstep(0.0, 0.35, aS) * (0.55 + 0.45 * smoothstep(1.0, 0.85, aS));
      world += side * (aV - 0.5) * w;
      world.y = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).y + 0.035;
    }

    vWorld = world;
    vST = vec2(aS, aV);
    vArc = theta;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
    if (live < 0.5 || uReveal <= 0.001) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
  }
`,Ko=`
  ${Po}
  uniform float uTime;
  uniform float uRadius;
  uniform float uNoiseScale;
  uniform float uFlow;
  uniform float uRise;
  uniform float uShred;
  uniform float uHeadGlow;
  uniform float uIntensity;
  uniform float uFloorGlow;
  uniform float uOpacity;
  uniform float uFade;
  uniform float uGlobalGlow;

  varying vec2  vST;
  varying float vLayer;
  varying float vSeed;
  varying float vArc;
  varying vec3  vWorld;

  ${P}
  ${F}
  ${Fo}

  void main() {
    float s = vST.x;                       // 0 tail → 1 head
    float across = abs(vST.y - 0.5) * 2.0; // 0 spine → 1 edge

    // The noise domain is the path itself, so the fire is carried by the
    // serpent rather than swum through; it streams back from the head.
    vec3 np = vec3(vArc * uRadius * 0.9 + uTime * uFlow, vST.y * 1.6 + vSeed * 3.7, vSeed * 11.0) * uNoiseScale;
    float ridge;
    float n = flameFbm(np, uTime * uRise, 0.3, ridge);
    float tail = 1.0 - s;

    float d;
    float heat;
    if (vLayer < 0.5) {
      // Solid along the spine, shredded at the edges, torn to strands by the
      // tail — and pointed at the head, where the serpent is all one hot core.
      float field = (1.0 - across * across) - 0.48
                  + (n - 0.5) * uShred * (0.5 + 0.9 * across)
                  - tail * 0.55 * (0.4 + 0.6 * ridge);
      d = smoothstep(0.0, 0.22, field);
      d *= smoothstep(0.0, 0.1, s);
      heat = (1.0 - across) * (0.28 + 0.42 * s)
           + (n - 0.5) * 0.35
           + uHeadGlow * smoothstep(0.75, 1.0, s) * (1.0 - across * across);
    } else {
      // The floor pool: soft, breathing with the flame above it.
      float bell = 1.0 - across * across;
      d = bell * bell * (0.35 + 0.65 * n) * smoothstep(0.0, 0.3, s) * uFloorGlow * 0.62;
      heat = 0.25 + 0.35 * bell * s + (n - 0.5) * 0.2;
    }

    vec3 col = fireColor(heat) * uIntensity * d;
    gl_FragColor = vec4(col * uGlobalGlow * uFade * uOpacity, d * uOpacity * uFade);
  }
`;function qo(){return new h({uniforms:L({...Io(),uCount:{value:3},uRadius:{value:3.5},uWeave:{value:.35},uWaves:{value:3},uHeight:{value:.35},uLift:{value:.3},uLength:{value:.42},uSpeed:{value:.28},uWidth:{value:.55},uFloorWidth:{value:1.2},uReveal:{value:0},uSpin:{value:0},uNoiseScale:{value:1.4},uFlow:{value:1.2},uRise:{value:.9},uShred:{value:1.1},uHeadGlow:{value:1.6},uIntensity:{value:2.2},uFloorGlow:{value:.5},uOpacity:{value:1},uFade:{value:1}}),vertexShader:Go,fragmentShader:Ko,side:2,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1})}function Jo(){let e=new n(1,1,1,96,12,!0);return e.boundingSphere=new f(new v,1e4),e}var Yo=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uRadius;
  uniform float uHeight;
  uniform float uFlare;
  uniform float uBreathe;
  uniform float uReveal;

  varying vec3  vWorld;
  varying vec3  vNormal;
  varying float vY;
  varying float vTheta;

  void main() {
    float y = position.y + 0.5;
    vY = y;
    vTheta = atan(position.z, position.x);

    // The sheet breathes and its top flares out and leans with the rising gas.
    float breathe = 1.0 + uBreathe * (sin(uTime * 2.1 + vTheta * 3.0) * 0.6 + sin(uTime * 3.7 - vTheta * 5.0) * 0.4);
    float flare = 1.0 + uFlare * y * y;
    float r = uRadius * breathe * flare * uReveal;
    vec3 p = vec3(position.x * r, y * uHeight * uReveal, position.z * r);

    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * vec3(position.x, 0.0, position.z));
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Xo=`
  #define TAU 6.283185307179586

  ${Po}
  uniform float uTime;
  uniform float uSeed;
  uniform float uNoiseScale;
  uniform float uRise;
  uniform float uShred;
  uniform float uWisp;
  uniform float uWaveSpeed;
  uniform float uWaveDepth;
  uniform float uHeat;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uFade;
  uniform float uGlobalGlow;

  varying vec3  vWorld;
  varying vec3  vNormal;
  varying float vY;
  varying float vTheta;

  ${P}
  ${F}
  ${Fo}

  void main() {
    float y = vY;

    // World-space noise, so there is no seam where the cylinder closes.
    vec3 np = vWorld * uNoiseScale + vec3(uSeed, 0.0, uSeed);
    np.y -= uTime * uRise * uNoiseScale;
    float ridge;
    float n = flameFbm(np, uTime * 0.3, 0.35, ridge);

    // Solid at the foot, torn into tongues by the top, with ridged wisps
    // taking over the last of it.
    float field = (1.0 - y) * 0.95 - 0.42
                + (n - 0.5) * uShred * (0.7 + y)
                + (ridge - 0.5) * uWisp * (0.3 + y);
    float d = smoothstep(0.0, 0.18, field) * smoothstep(0.0, 0.08, y);

    // Waves rolling up the sheet and round it.
    float wave = 1.0 - uWaveDepth + uWaveDepth * (0.5 + 0.5 * sin(y * 5.0 - uTime * uWaveSpeed * TAU + vTheta * 2.0));
    d *= wave;

    // A surface standing in for a volume: soften it where it turns edge-on,
    // or the cylinder's silhouette draws as a hard vertical line.
    vec3 V = normalize(cameraPosition - vWorld);
    float facing = abs(dot(normalize(vNormal), V));
    d *= mix(0.28, 0.81, facing);
    if (d < 0.003) discard;

    float heat = ((1.0 - y) * 0.6 + (n - 0.5) * 0.6 + 0.18) * uHeat;
    vec3 col = fireColor(heat) * uIntensity * d;
    gl_FragColor = vec4(col * uGlobalGlow * uFade * uOpacity, d * uOpacity * uFade);
  }
`;function Zo(){return new h({uniforms:L({...Io(),uSeed:{value:Math.random()*10},uRadius:{value:2.8},uHeight:{value:1.6},uFlare:{value:.25},uBreathe:{value:.07},uReveal:{value:0},uNoiseScale:{value:.9},uRise:{value:1.4},uShred:{value:1.2},uWisp:{value:.6},uWaveSpeed:{value:.9},uWaveDepth:{value:.3},uHeat:{value:1},uIntensity:{value:1.6},uOpacity:{value:.9},uFade:{value:1}}),vertexShader:Yo,fragmentShader:Xo,side:2,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1})}var Qo=`
  uniform float uSize;
  varying vec2 vLocal;
  void main() {
    // A flat-rotated quad has no y of its own to read: the plane frame is uv.
    vLocal = (uv - 0.5) * uSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,$o=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uRadius;
  uniform float uSpread;
  uniform float uFade;
  uniform float uScorch;
  uniform float uCrackScale;
  uniform float uCrackWidth;
  uniform float uCrackGlow;
  uniform float uCrackReach;
  uniform float uPulse;
  uniform float uPulseSpeed;
  uniform float uGlowRadius;
  uniform float uGlowIntensity;
  uniform float uEmberGlow;
  uniform float uFlash;
  uniform float uGlobalGlow;
  uniform vec3  uColorGlow;
  uniform vec3  uColorCrack;
  uniform vec3  uColorScorch;

  varying vec2 vLocal;

  ${P}

  /* Voronoi with the second-nearest cell kept: the plates are the cells and
     the cracks between them are where F2 - F1 goes to zero. */
  vec3 plates(vec2 p) {
    vec2 n = floor(p);
    vec2 f = fract(p);
    float f1 = 8.0;
    float f2 = 8.0;
    float id = 0.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < f1) { f2 = f1; f1 = d; id = hash11(dot(n + g, vec2(31.7, 57.1))); }
        else if (d < f2) { f2 = d; }
      }
    }
    return vec3(sqrt(f2) - sqrt(f1), id, sqrt(f1));
  }

  void main() {
    float dist = length(vLocal);
    float R = max(uRadius * uSpread, 0.01);

    // The burn: a ragged disc, darkest at the middle.
    float mottle = snoise01(vec3(vLocal * 0.7, uSeed));
    float inside = 1.0 - smoothstep(R * (0.5 + 0.3 * mottle), R * (0.85 + 0.25 * mottle), dist);
    float grain = 0.55 + 0.45 * snoise01(vec3(vLocal * 3.1, uSeed + 3.0));
    float scorch = inside * uScorch * grain;

    // The crust, split into plates by heat from below. The lattice is warped
    // so the plates are shards, not hexagons, and the cracks are widest at
    // the centre where the stone has taken the most.
    vec2 cp = vLocal * uCrackScale + vec2(uSeed * 10.0, uSeed * 7.0);
    cp += (snoise01(vec3(vLocal * 1.5, uSeed + 9.0)) - 0.5) * 0.7;
    vec3 vor = plates(cp);
    float reach = 1.0 - smoothstep(R * uCrackReach * 0.5, R * uCrackReach, dist);
    float width = uCrackWidth * (0.5 + 0.8 * reach);
    float crack = (1.0 - smoothstep(0.0, width, vor.x)) * reach * inside;
    // Heat rolling out from the centre along the cracks.
    float pulse = 1.0 - uPulse + uPulse * (0.5 + 0.5 * sin(uTime * uPulseSpeed - dist * 1.7 + vor.y * 4.0));
    crack *= pulse;

    // Lit from underneath: a broad glow the whole field sits on, breathing.
    float breath = 1.0 - uPulse * 0.35 + uPulse * 0.35 * sin(uTime * uPulseSpeed * 0.7 + 1.0);
    float glowR = max(uGlowRadius * uSpread, 0.01);
    float glow = exp(-dist * dist / (glowR * glowR * 0.45)) * uGlowIntensity * breath;
    // Embers cooling in the crust.
    float specks = snoise01(vec3(vLocal * 11.0, uSeed + uTime * 0.15));
    float ember = smoothstep(0.84, 0.95, specks) * inside * uEmberGlow
                * (0.6 + 0.4 * sin(uTime * 6.0 + specks * 60.0));

    // The cracks are what the eye reads; the glow is what the crust sits on.
    vec3 col = uColorGlow * glow * (0.35 + 0.65 * (1.0 - scorch))
             + uColorCrack * crack * uCrackGlow * (0.7 + 0.5 * glow)
             + uColorCrack * ember
             + uColorScorch * scorch
             + uColorGlow * uFlash * inside;
    col *= uFade * uGlobalGlow;

    // Premultiplied over: the colour adds, the alpha darkens the stone.
    float alpha = clamp(scorch * uFade + glow * 0.1 * uFade, 0.0, 1.0);
    if (alpha < 0.002 && max(col.r, max(col.g, col.b)) < 0.002) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function es(){return new h({uniforms:L({uSize:{value:12},uSeed:{value:Math.random()*10},uRadius:{value:5},uSpread:{value:0},uFade:{value:1},uScorch:{value:.85},uCrackScale:{value:1.4},uCrackWidth:{value:.08},uCrackGlow:{value:2.4},uCrackReach:{value:.75},uPulse:{value:.35},uPulseSpeed:{value:1.6},uGlowRadius:{value:5.5},uGlowIntensity:{value:1.4},uEmberGlow:{value:1.2},uFlash:{value:0},uColorGlow:{value:new _(1,.36,.06)},uColorCrack:{value:new _(1,.55,.12)},uColorScorch:{value:new _(.02,.01,.005)}}),vertexShader:Qo,fragmentShader:$o,side:2,transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,toneMapped:!1})}`${P}`;var ts=1.55,ns=`
  uniform float uWakeWidth;
  uniform float uWakeSpread;
  float cometProfile(float a) {
    return mix(1.0, uWakeWidth, smoothstep(0.0, 0.35, a)) * (1.0 + uWakeSpread * pow(a, 1.6));
  }
`;function rs(e=24){let t=new ge,n=new Float32Array(156);for(let e=0;e<26;e++){let t=e-1;n[e*6+0]=t,n[e*6+1]=-1,n[e*6+3]=t,n[e*6+4]=1}let r=new Uint16Array(150);for(let e=0;e<25;e++){let t=e*2;r.set([t,t+1,t+2,t+1,t+3,t+2],e*6)}t.setAttribute(`position`,new C(n,3)),t.setIndex(new C(r,1));let i=new se(new Float32Array(e),1);for(let t=0;t<e;t++)i.setX(t,t);let a=new se(new Float32Array(e*3),3).setUsage(ve),o=new se(new Float32Array(e*4),4).setUsage(ve);for(let t=0;t<e;t++)o.setW(t,Math.random()),o.setZ(t,-1);return t.setAttribute(`aIndex`,i),t.setAttribute(`aVel`,a),t.setAttribute(`aData`,o),t.instanceCount=e,t.boundingSphere=new f(new v,1e4),t}function is(e=24){let n=new ae(new Float32Array(e*24*4),24,e,t,s);return n.minFilter=ie,n.magFilter=ie,n.generateMipmaps=!1,n.needsUpdate=!0,n}var as=`
  uniform sampler2D uHistory;
  uniform float uNodes;
  uniform float uRounds;
  uniform float uHull;

  attribute float aIndex;
  attribute vec3  aVel;
  attribute vec4  aData;

  varying vec3  vCenter;
  varying vec3  vTangent;
  varying vec3  vHead;
  varying vec3  vWorld;
  varying float vS;
  varying float vRadius;
  varying vec4  vData;
  varying float vSpeed;

  ${ns}

  vec4 node(float n) {
    return texture2D(uHistory, vec2((n + 0.5) / uNodes, (aIndex + 0.5) / uRounds));
  }

  void main() {
    vData = aData;
    vSpeed = length(aVel);
    if (aData.z < 0.0) {
      gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
      return;
    }

    float n = position.x;
    float side = position.y;
    float last = uNodes - 1.0;
    float k = clamp(n, 0.0, last);
    vec4 here = node(k);
    vec4 prev = node(max(k - 1.0, 0.0));
    vec4 next = node(min(k + 1.0, last));
    vHead = node(0.0).xyz;

    // The tangent points at the head: forward, the way the round is flying.
    vec3 tangent = prev.xyz - next.xyz;
    float tl = length(tangent);
    tangent = tl > 1e-5 ? tangent / tl : (vSpeed > 1e-4 ? aVel / vSpeed : vec3(0.0, 1.0, 0.0));

    float r = max(aData.x, 1e-3);
    float L = max(aData.y, 1e-3);
    vec3 centre = here.xyz;
    float s = here.w;

    // The cap nodes sit one reach past either end, so the volume's round ends
    // are covered by geometry.
    if (n < 0.0) {
      float pad = r * uHull * 0.7;
      centre += tangent * pad;
      s = -pad;
    } else if (n > last) {
      float pad = r * cometProfile(1.0) * uHull;
      centre -= tangent * pad;
      s = L + pad;
    }

    float a = clamp(s / L, 0.0, 1.0);
    float radius = r * cometProfile(a);
    float halfWidth = max(radius, r * 0.35) * uHull;

    vec3 toCamera = normalize(cameraPosition - centre);
    vec3 binormal = cross(tangent, toCamera);
    float bl = length(binormal);
    binormal = bl > 1e-4 ? binormal / bl : vec3(1.0, 0.0, 0.0);

    vec3 world = centre + binormal * side * halfWidth;
    vCenter = centre;
    vTangent = tangent;
    vWorld = world;
    vS = s;
    vRadius = radius;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`,os=`
  ${Po}
  uniform float uTime;
  uniform float uIntensity;
  uniform float uPlume;
  uniform float uBulge;
  uniform float uBulgeScale;
  uniform float uShred;
  uniform float uNoiseScale;
  uniform float uFlow;
  uniform float uBuoyancy;
  uniform float uVortex;
  uniform float uLick;
  uniform float uDetach;
  uniform float uSoftness;
  uniform float uTailHeat;
  uniform float uHeatFollow;
  uniform float uScatter;
  uniform float uDensity;
  uniform float uSoot;
  uniform float uClarity;
  uniform float uSteps;
  uniform float uHalo;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform float uShaderIntensity;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec3  vCenter;
  varying vec3  vTangent;
  varying vec3  vHead;
  varying vec3  vWorld;
  varying float vS;
  varying float vRadius;
  varying vec4  vData;
  varying float vSpeed;

  ${P}
  ${F}
  ${Fo}
  ${ns}

  const float REACH_LO = 1.15;
  const float REACH_HI = ${ts.toFixed(2)};
  const float TAU = 6.283185307179586;

  /**
   * Density at a world point.
   * @param heat out — 0 at the perturbed surface, 1 in the burning core
   * @param bath out — how strongly the point is lit by the flame around it
   */
  float flameSample(vec3 p, out float heat, out float bath) {
    heat = 0.0;
    bath = 0.0;

    float r = max(vData.x, 1e-3);
    float L = max(vData.y, 1e-3);
    float age = vData.z;
    float seed = vData.w * 31.7;

    vec3 rel = p - vCenter;
    float ax = dot(rel, vTangent);
    vec3 perp = rel - vTangent * ax;
    float s = vS - ax;                                  // metres behind the head
    float a = clamp(s / L, 0.0, 1.0);                   // age along the wake
    float radius = r * cometProfile(a);

    // A local frame whose up is world up, so buoyancy pulls where gravity
    // actually cares.
    vec3 upAxis = vec3(0.0, 1.0, 0.0) - vTangent * vTangent.y;
    float upLen = length(upAxis);
    upAxis = upLen > 1e-3 ? upAxis / upLen : vec3(1.0, 0.0, 0.0);
    vec3 sideAxis = cross(vTangent, upAxis);
    float py = dot(perp, upAxis);
    float px = dot(perp, sideAxis);

    // The head is a ball; the plume belongs to the gas behind it, which has
    // had time to climb. The underside gets a quarter of the stretch so the
    // wake drapes instead of ending on a flat cut.
    float plume = mix(1.0, max(uPlume, 1.0), smoothstep(0.0, 0.45, a));
    float shapedY = py > 0.0 ? py / plume : py / (1.0 + (plume - 1.0) * 0.25);
    float rad = length(vec2(px, shapedY));

    // Overshoot past either end folds into the radius: round caps.
    float over = s - clamp(s, 0.0, L);
    rad = sqrt(rad * rad + over * over);

    // Conservative reject before any noise is paid for.
    if (rad / radius > REACH_HI * (1.0 + uBulge)) return 0.0;

    // Everything below is in head radii, and the gas streams back at the
    // round's own speed: fixed in the world, to first order.
    vec3 lp = vec3(px, py, s - age * vSpeed * uFlow) / r;

    // ---- 1. silhouette: lobes the comet's own size ----
    float lobe = vnoise(lp * vec3(1.0, 0.8, 0.7) * uBulgeScale + vec3(seed, age * 0.25, 0.0)) * 2.0 - 1.0;
    radius *= 1.0 + uBulge * lobe;
    float q = rad / radius;
    float edge = 1.0 - q;
    if (edge < -1.2) return 0.0;

    // ---- 2. vortex roll-up ----
    vec2 rp = rot2(lp.z * 0.07 + age * 0.9 + seed) * lp.xy;
    float phase = (s / r) * 0.38 - age * 1.6 + seed;
    float roll = uVortex * sin(phase * TAU) * smoothstep(0.0, 0.32, a) * exp(-q * q * 0.7);
    vec2 rolled = rot2(roll) * vec2(lp.z * 0.3, rp.y * 0.5);

    // ---- 3. turbulence ----
    vec3 np = vec3(rp.x, rolled.y, rolled.x) * uNoiseScale;
    np.y -= age * uBuoyancy;
    np.y -= uLick * q * q;
    np.z += uLick * 0.45 * q * q;
    float ridge, coarse;
    float n = flameFbm(np, age * uBuoyancy * 0.06, 0.2, ridge, coarse) * 2.0 - 1.0;
    coarse = coarse * 2.0 - 1.0;
    float fringe = smoothstep(0.3, 1.05, q);
    float turbulent = n * 0.75 + (0.5 - ridge) * 0.35 * fringe;

    // ---- 4. shred ----
    float shred = mix(mix(0.26, 1.0, a), 1.8 * uShred, smoothstep(0.06, 1.05, q))
                * (1.0 - smoothstep(REACH_LO, REACH_HI, q));
    float erosion = 0.9 * shred * (1.0 + 1.3 * a);
    float detach = uDetach * a * 0.55;
    float field = edge + turbulent * erosion - detach;
    float heatField = edge + coarse * uHeatFollow * 0.9 * shred - detach;

    float d = smoothstep(0.0, clamp(uSoftness, 0.05, 1.0), field);
    if (d <= 0.0) return 0.0;
    d *= 1.0 - smoothstep(0.7, 1.0, a);

    // ---- temperature ----
    float interior = clamp(heatField, 0.0, 1.0);
    interior = mix(interior, 0.55, a * a * 0.65);         // spent gas has mixed
    float cool = mix(uTailHeat, 1.0, pow(1.0 - a, 0.55));  // ...and radiated away
    heat = clamp(pow(interior, 1.15) * cool, 0.0, 1.0);
    bath = exp(-max(q - 0.5, 0.0) * 2.2) * (1.0 - heat);

    // Per radius, so the optical depth across a round is the same at any size.
    return d * uDensity / r;
  }

  void main() {
    float r = max(vData.x, 1e-3);
    float L = max(vData.y, 1e-3);
    float age = vData.z;
    float seed = vData.w * 31.7;

    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorld - ro);

    // The light the head throws: a soft ball round it, not part of the march,
    // added on top (premultiplied, so colour with no alpha is additive).
    vec3 toHead = vHead - ro;
    float along = max(dot(toHead, rd), 0.0);
    float miss = length(toHead - rd * along);
    float halo = exp(-max(miss - r * 0.35, 0.0) * 2.0 / r) * uHalo;
    vec3 haloColor = fireColor(0.5) * halo * 0.1;

    // Bound the march with the ellipsoid the volume actually occupies.
    float reach = REACH_HI * (1.0 + uBulge);
    vec3 up = vec3(0.0, 1.0, 0.0) - vTangent * vTangent.y;
    float upLen = length(up);
    up = upLen > 1e-3 ? up / upLen : vec3(1.0, 0.0, 0.0);
    vec3 side = cross(vTangent, up);

    float plume = max(uPlume, 1.0);
    float rPerp = max(vRadius * reach, r * 0.25);
    float rUp = rPerp * plume;
    float rDown = rPerp * (1.0 + (plume - 1.0) * 0.25);
    float rVert = (rUp + rDown) * 0.5;
    vec3 origin = vCenter + up * (rUp - rDown) * 0.5;
    float axial = abs(dot(rd, vTangent));
    float rLong = mix(rPerp, max(L * 0.6, rPerp), axial * axial);

    vec3 o = ro - origin;
    vec3 eo = vec3(dot(o, side) / rPerp, dot(o, up) / rVert, dot(o, vTangent) / rLong);
    vec3 ed = vec3(dot(rd, side) / rPerp, dot(rd, up) / rVert, dot(rd, vTangent) / rLong);
    float ea = dot(ed, ed);
    float eb = dot(eo, ed);
    float ec = dot(eo, eo) - 1.0;
    float disc = eb * eb - ea * ec;

    vec3 acc = vec3(0.0);
    float transmittance = 1.0;

    // Clip the march on the opaque scene: the ground and the bodies occlude
    // it, and the halo fades where the head is buried.
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    float packed = unpackRGBAToDepth(texture2D(uSceneDepth, screenUV));
    float sceneViewZ = perspectiveDepthToViewZ(packed, uCameraNear, uCameraFar);
    float dzdt = (viewMatrix * vec4(rd, 0.0)).z;
    float tScene = dzdt < -1e-5 ? sceneViewZ / dzdt : 1e6;
    haloColor *= clamp((tScene - along) / max(r, 1e-3) + 0.5, 0.0, 1.0);

    if (disc > 0.0) {
      float esq = sqrt(disc);
      float t0 = max((-eb - esq) / ea, 0.02);
      float t1 = min((-eb + esq) / ea, tScene);

      if (t1 > t0) {
        float steps = clamp(uSteps, 6.0, 48.0);
        float baseStep = (t1 - t0) / steps;
        // Dithered entry: a fixed start draws the slices as onion rings.
        float t = t0 + baseStep * hash13(vec3(gl_FragCoord.xy, fract(uTime) * 64.0));

        // One flicker for the whole ray: the ball brightens as a body.
        float flickN = vnoise(vec3(age * 5.3, seed, 0.0)) * 0.7
                     + vnoise(vec3(age * 13.1, seed * 2.0, 5.0)) * 0.3;
        float flick = clamp(1.0 + 0.27 * (flickN * 2.0 - 1.0), 0.6, 1.4);

        float stride = 1.0;
        for (int i = 0; i < 48; i++) {
          if (t >= t1 || transmittance < 0.012) break;

          float heat, bath;
          float d = flameSample(ro + rd * t, heat, bath);
          float stepSize = baseStep * stride;

          if (d > 0.002) {
            stride = 1.0;
            stepSize = baseStep;
            // Soften the contact with whatever the march ran into.
            d *= clamp((tScene - t) / max(r * 0.6, 1e-3), 0.0, 1.0);

            vec3 emission = fireColor(heat);
            // Single scatter: the sooty fringe is lit by the burn beside it.
            emission += mix(uColorEdge, uColorMid, bath) * uScatter * bath * bath * 0.06;

            acc += emission * uIntensity * flick * d * transmittance * stepSize;
            // Soot: only the white-hot gas turns clear.
            transmittance *= exp(-d * uSoot * mix(1.0, uClarity, heat * heat) * stepSize);
          } else {
            stride = min(stride * 1.6, 2.2);
          }
          t += stepSize;
        }
      }
    }

    float alpha = clamp((1.0 - transmittance) * uOpacity, 0.0, 1.0);
    vec3 color = (acc + haloColor * uIntensity) * uOpacity * uGlobalGlow * mix(0.65, 1.0, uShaderIntensity);
    if (alpha < 0.002 && max(color.r, max(color.g, color.b)) < 0.002) discard;
    gl_FragColor = vec4(color, alpha);
  }
`,ss=()=>({uHistory:{value:null},uNodes:{value:24},uRounds:{value:24},uHull:{value:3},uWakeWidth:{value:.6},uWakeSpread:{value:.7},uPlume:{value:1.5}});function cs(e,t,n){let r=ts*(1+e)*Math.max(1,t)*1.3;return Math.max(r,1.2+n*1.5)}function ls(){return new h({uniforms:L({...Io(),...ss(),uIntensity:{value:5},uBulge:{value:.28},uBulgeScale:{value:.5},uShred:{value:1.3},uNoiseScale:{value:3},uFlow:{value:1},uBuoyancy:{value:2.2},uVortex:{value:1.15},uLick:{value:3.2},uDetach:{value:.55},uSoftness:{value:.45},uTailHeat:{value:.45},uHeatFollow:{value:.2},uScatter:{value:.9},uDensity:{value:1.35},uSoot:{value:1.5},uClarity:{value:.62},uSteps:{value:26},uHalo:{value:.8},uOpacity:{value:1}}),vertexShader:as,fragmentShader:os,side:2,transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,toneMapped:!1})}var K=Object.freeze({RISE:`rise`,HUNT:`hunt`,SWOOP:`swoop`,BURNOUT:`burnout`}),us=Math.PI*2,ds=.04,fs=-1e3,ps=64;new v;var ms=new v,hs=new v,q=new v,gs=new v,_s=new v,vs=new v(0,1,0),J={position:new v,direction:new v,inherit:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0},ys=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),bs=class extends He{constructor(e){super(`phoenix`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return this.u<1?E(1-this.u*.4):.85}get impactDuration(){return Math.max(.05,T.phoenix.lifetime*T.global.lifetime)}get fadeDuration(){return Math.max(.05,T.phoenix.fadeTime)}get instanceCount(){let e=0;for(let t of this._fireballs)t.live&&e++;return e}get scaleK(){return this.rig?this.config.wingspan/Math.max(.01,this.rig.wingspan):1}createShaders(){let e=this.ctx.models?.phoenix??null;if(this.rig=e,this.root=new w,this.root.name=`PhoenixRoot`,this.tilt=new w,this.tilt.name=`PhoenixTilt`,this.frame=new w,this.frame.name=`PhoenixFrame`,this.root.add(this.tilt),this.tilt.add(this.frame),this.group.add(this.root),this.bird=null,this.birdMaterials=[],this.bodyMaterials=[],this.auraMaterials=[],e){let t=No(e);this.bird=t;for(let e of t.meshes){let t=e.material,n=t?.map??null,r=t?.emissiveMap??null,i=Ho(n,r);e.material=i,e.layers.set(M.WORLD),e.castShadow=!1,e.receiveShadow=!1,e.frustumCulled=!1,this.bodyMaterials.push(i),this.birdMaterials.push(i);for(let t=0;t<2;t++){let i=Uo(n,r);i.userData.shell=t;let a=new d(e.geometry,i);a.bind(e.skeleton,e.bindMatrix),a.bindMode=e.bindMode,a.layers.set(M.VFX),a.renderOrder=11+t,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,e.add(a),this.auraMaterials.push(i),this.birdMaterials.push(i)}}this.frame.add(t.root)}let t=new ce(1,1);t.rotateX(-Math.PI/2),this.groundMaterial=es(),this.ground=new l(t,this.groundMaterial),this.ground.layers.set(M.VFX),this.ground.renderOrder=5,this.ground.frustumCulled=!1,this.group.add(this.ground),this.skirtMaterial=Zo(),this.skirt=new l(Jo(),this.skirtMaterial),this.skirt.layers.set(M.VFX),this.skirt.renderOrder=9,this.skirt.frustumCulled=!1,this.group.add(this.skirt),this.serpentMaterial=qo(),this.serpents=new l(Wo(160),this.serpentMaterial),this.serpents.layers.set(M.VFX),this.serpents.renderOrder=10,this.serpents.frustumCulled=!1,this.group.add(this.serpents),this.fireballHistory=is(24);let n=rs(24);this.fireballMaterial=ls(),this.fireballMaterial.uniforms.uHistory.value=this.fireballHistory,this.fireballMesh=new l(n,this.fireballMaterial),this.fireballMesh.layers.set(M.VFX),this.fireballMesh.renderOrder=10.5,this.fireballMesh.frustumCulled=!1,this.fireballMesh.matrixAutoUpdate=!1,this.group.add(this.fireballMesh),this._fireballs=[];for(let e=0;e<24;e++)this._fireballs.push({live:!1,pos:new v,vel:new v,aim:new v,age:0,life:1,size:.4,seed:Math.random(),dummy:null,raw:new Float32Array(ps*4),rawHead:0,rawCount:0,wake:0});this.state=K.RISE,this.fieldAge=0,this.burn=0,this.centre=new v,this.pos=new v,this.hover=new v,this.yaw=0,this.pitch=0,this.roll=0,this.reveal=0,this.spin=0,this.seedHeight=0,this.mark=null,this.aimPoint=new v,this.lock=0,this.retargetTimer=0,this.volley=null,this.swoopT=0,this.swoopFrom=new v,this.swoopTo=new v,this.kicked=!1,this.flare=0,this.fieldLight=null,this.hitLight=null,this.hitPoint=new v,this.hitHeat=0,this._targets=[],this.targetsInRange=0,this._seedTrail=new z(120),this._embers=new z(90),this._bodyEmbers=new z(40),this._serpentEmbers=new z(30),this._smoke=new z(10),this._trail=new z(60)}createParticles(){let e=this.ctx.particles;this.embers=e.get(`phoenixEmber`,{capacity:1500,shape:R.SOFT,additive:!0,curl:!0,softFade:.3}),this.sparks=e.get(`phoenixSpark`,{capacity:800,shape:R.STREAK,additive:!0,stretch:!0,softFade:.1}),this.flashes=e.get(`phoenixFlash`,{capacity:64,shape:R.GLINT,additive:!0}),this.smoke=e.get(`phoenixSmoke`,{capacity:300,shape:R.SMOKE,additive:!1,curl:!0,softFade:.6}),this.trail=e.get(`phoenixTrail`,{capacity:600,shape:R.SOFT,additive:!0,curl:!0,softFade:.15})}onSpawn(){let e=this.config;this.state=K.RISE,this.fieldAge=0,this.burn=0,this.reveal=0,this.spin=Math.random()*us,this.pointAt(1,this.centre),this.hover.set(this.centre.x,e.altitude,this.centre.z),this.pos.set(this.centre.x,e.riseFrom,this.centre.z),this.yaw=Math.atan2(this.direction.x,this.direction.z),this.pitch=0,this.roll=0,this.mark=null,this.lock=0,this.retargetTimer=0,this.volley=null,this.swoopT=0,this.kicked=!1,this.flare=0,this.targetsInRange=0,this.hitHeat=0;for(let e of this._fireballs)e.live=!1;this._seedTrail.reset(),this._embers.reset(),this._bodyEmbers.reset(),this._serpentEmbers.reset(),this._smoke.reset(),this._trail.reset(),this.fieldLight=this.ctx.lights.acquire(),this.hitLight=this.ctx.lights.acquire(),this.seedHeight=0,this.position.copy(this.origin),this.position.y=e.seedHeight,this.root.visible=!1,this.ground.visible=!1,this.skirt.visible=!1,this.serpents.visible=!1,this.fireballMesh.visible=!1,this.bird?.action&&(this.bird.action.reset().play(),this.bird.mixer.setTime(Math.random()*3)),this._placeBird(),this._syncFireballs()}onDestroy(){this.ctx.lights.release(this.fieldLight),this.ctx.lights.release(this.hitLight),this.fieldLight=null,this.hitLight=null,this.mark=null,this.volley=null;for(let e of this._fireballs)e.live=!1;this._syncFireballs(),this.root.visible=!1}onTravel(e){let t=this.config,n=T.global,r=I.uTime.value,i=Math.sin(this.u*Math.PI);this.position.y=t.seedHeight*(1-this.u)+i*t.seedArc;let a=this._fireballs[0],o=t.speed*n.speed,s=(Math.cos(this.u*Math.PI)*Math.PI*t.seedArc-t.seedHeight)*(o/Math.max(.1,this.length));a.live||this._ignite(a),a.live=!0,a.pos.copy(this.position),a.vel.copy(this.direction).multiplyScalar(o).setY(s),a.aim.copy(this.centre),a.age=this.age,a.life=1,a.size=t.seedSize,a.dummy=null,this.fireballMesh.visible=!0,this._syncFireballs();let c=this._seedTrail.tick(e,t.seedTrail*n.particleCount);for(let e=0;e<c;e++)J.position.copy(this.position),J.direction.copy(this.direction).negate(),J.radius=.08,J.speed=1.2,J.speedVariance=.5,J.spread=.5,J.size=.12,J.sizeVariance=.5,J.life=.5,J.lifeVariance=.4,J.spin=0,J.tint=null,J.time=r,this.embers.emit(1,J);this._dress(t)}onImpact(){let e=this.config,t=T.global,n=I.uTime.value,r=e.zoneRadius;this.pointAt(1,this.centre),this.hover.set(this.centre.x,e.altitude,this.centre.z),this.pos.set(this.centre.x,e.riseFrom,this.centre.z),this.position.copy(this.centre),this.fieldAge=0,this.state=K.RISE,this._fireballs[0].live=!1,this.root.visible=!!this.bird,this.ground.visible=!0,this.skirt.visible=!0,this.serpents.visible=!0,this.fireballMesh.visible=!0,gs.set(this.centre.x,.3,this.centre.z),this.ctx.bursts.spawn(fi.FIRE,gs,{radius:.5,endRadius:r*.9,life:.75,intensity:1.6*t.explosionIntensity,opacity:.9,displace:.5,squash:.6,colorA:j(e.colorCore),colorB:j(e.colorMid),colorC:j(e.colorEdge)}),this.ctx.decals.spawn(ci.SHOCKWAVE,this.centre,{radius:r*1.4,life:.7,intensity:.7,width:.06,colorA:j(e.colorMid),colorB:j(e.colorEdge)}),this.ctx.decals.spawn(ci.DUSTRING,this.centre,{radius:r*1.1,life:1.8,intensity:.6,growth:.5,colorA:j(`#5a4034`),colorB:j(`#2a1d16`)});let i=Math.round(e.eruptionEmbers*t.particleCount);for(let t=0;t<i;t++){let t=Math.random()*us,i=Math.sqrt(Math.random())*r*.6;J.position.set(this.centre.x+Math.cos(t)*i,.1,this.centre.z+Math.sin(t)*i),J.direction.set(Math.cos(t)*.5,1.4,Math.sin(t)*.5).normalize(),J.radius=.1,J.speed=5.5,J.speedVariance=.6,J.spread=.5,J.size=e.emberSize*1.4,J.sizeVariance=.6,J.life=e.emberLife,J.lifeVariance=.5,J.spin=0,J.tint=null,J.time=n,this.embers.emit(1,J)}let a=Math.round(e.eruptionEmbers*.6*t.particleCount);for(let e=0;e<a;e++){let e=Math.random()*us;J.position.set(this.centre.x,.2,this.centre.z),J.direction.set(Math.cos(e),1.6,Math.sin(e)).normalize(),J.radius=.2,J.speed=9,J.speedVariance=.5,J.spread=.35,J.size=.06,J.sizeVariance=.5,J.life=.9,J.lifeVariance=.5,J.time=n,this.sparks.emit(1,J)}J.position.set(this.centre.x,.6,this.centre.z),J.speed=0,J.size=3,J.life=.16,J.spin=2,this.flashes.emit(1,J),this.lightBoost=e.eruptionLight*t.explosionIntensity,this.ctx.shake.add(e.eruptionShake*t.explosionIntensity*t.cameraShake,2.4,20),e.eruptionFlash>0&&this.ctx.flash.trigger(j(e.colorMid),e.eruptionFlash*t.explosionIntensity),this._placeBird()}onFade(e,t){let n=this.config;switch(this.fieldAge+=e,this.burn=t>1?E(t-1):0,t>=1&&this.state!==K.BURNOUT&&this._burnOut(),this.state){case K.RISE:this._rise(e,n);break;case K.HUNT:this._hunt(e,n);break;case K.SWOOP:this._swoop(e,n);break;case K.BURNOUT:this._burning(e,n);break;default:break}this._animateBird(e,n),this.state===K.HUNT&&this._volleyFrame(e,n),this._flyFireballs(e,n),this._dress(n),this._emitters(e,n),this._fieldLights(e,n)}_rise(e,t){let n=E(this.fieldAge/Math.max(.05,t.riseTime));this.reveal=n,this.pos.y=o.lerp(t.riseFrom,t.altitude,A.outCubic(n)),this.pos.x=this.centre.x,this.pos.z=this.centre.z,n>=1&&(this.state=K.HUNT,this.reveal=1,this.retargetTimer=t.retarget)}_hunt(e,t){this.pos.x=D(this.pos.x,this.hover.x,.02,e),this.pos.y=D(this.pos.y,this.hover.y,.02,e),this.pos.z=D(this.pos.z,this.hover.z,.02,e);let n=this.ctx.dummies?.findTargets?.(this.centre.x,this.centre.z,t.fireRange,this._targets)??this._targets;if(this.targetsInRange=n.length,this.mark&&!this.mark.alive&&(this.mark=null,this.volley=null,this.lock=0),!this.mark){if(this.lock=Math.max(0,this.lock-e*4),this.retargetTimer+=e,this.retargetTimer<t.retarget||(this.mark=n.length?n[0]:null,this.lock=0,!this.mark))return;let r=this.mark.position.x-this.centre.x,i=this.mark.position.z-this.centre.z;if(Math.hypot(r,i)<=t.kickRange){this._beginSwoop(t);return}}this._aimAt(this.aimPoint,this.mark,t);let r=Math.atan2(this.aimPoint.x-this.pos.x,this.aimPoint.z-this.pos.z);Math.abs(ys(this.yaw,r))<t.lockCone?this.lock=Math.min(1,this.lock+e/Math.max(.02,t.aimTime)):this.lock=Math.max(0,this.lock-e*2)}_volleyFrame(e,t){if(!this.mark||this.lock<1)return;this.volley||={fired:0,timer:0};let n=this.volley;n.timer+=e;let r=Math.max(1,Math.round(t.volleyRounds)),i=Math.max(.02,t.volleyInterval);for(;n.fired<r&&n.timer>=n.fired*i;)this._spit(this.mark,t),n.fired+=1;n.fired>=r&&n.timer>=r*i&&(this.volley=null,this.mark=null,this.lock=0,this.retargetTimer=0)}_aimAt(e,t,n){return e.set(t.position.x,T.dummies.height*E(n.aimHeight),t.position.z)}_beginSwoop(e){this.state=K.SWOOP,this.swoopT=0,this.kicked=!1,this.swoopFrom.copy(this.pos),this._aimAt(this.aimPoint,this.mark,e),q.set(this.aimPoint.x-this.pos.x,0,this.aimPoint.z-this.pos.z);let t=q.length();t>.001?q.multiplyScalar(1/t):q.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),this.swoopTo.copy(this.aimPoint).addScaledVector(q,-.35),this.swoopTo.y=Math.max(.5,this.aimPoint.y+e.kickHeight)}_swoop(e,t){this.swoopT+=e/Math.max(.1,t.kickTime);let n=Math.min(1,this.swoopT),r=Math.sin(Math.PI*n**.85);this.pos.lerpVectors(this.swoopFrom,this.swoopTo,r),this.mark&&!this.mark.alive&&!this.kicked&&(this.kicked=!0),!this.kicked&&n>=.5&&(this.kicked=!0,this._kick(t)),n>=1&&(this.state=K.HUNT,this.mark=null,this.lock=0,this.retargetTimer=t.retarget*.5)}_kick(e){let t=T.global,n=I.uTime.value,r=this.mark;if(!r)return;q.set(this.swoopTo.x-this.swoopFrom.x,0,this.swoopTo.z-this.swoopFrom.z);let i=q.length();i>.001?q.multiplyScalar(1/i):q.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),gs.set(this.aimPoint.x,this.aimPoint.y*.7,this.aimPoint.z),this._impactFx(gs,q,e.kickBurst,1.6,e),this.hitPoint.copy(gs),this.hitHeat=1,this.flare=Math.max(this.flare,1),r.alive&&r.kill(q.x,q.z,e.kickHit),e.impactScorch&&(gs.set(r.position.x,0,r.position.z),this.ctx.decals.spawn(ci.SCORCH,gs,{radius:1.1,life:4,intensity:.7,colorA:j(e.colorMid)})),this.lightBoost=Math.max(this.lightBoost,e.fireballLight*1.5*t.explosionIntensity),this.ctx.shake.add(e.kickShake*t.explosionIntensity*t.cameraShake,3,22),e.hitFlash>0&&this.ctx.flash.trigger(j(e.colorMid),e.hitFlash*1.5*t.explosionIntensity),J.position.copy(gs),J.direction.set(q.x,.8,q.z).normalize(),J.radius=.2,J.speed=7,J.speedVariance=.5,J.spread=.6,J.size=.07,J.sizeVariance=.5,J.life=.8,J.lifeVariance=.5,J.spin=0,J.tint=null,J.time=n,this.sparks.emit(Math.round(e.impactSparks*1.5*t.particleCount),J)}_spit(e,t){let n=T.global,r=I.uTime.value;this._muzzle(ms),this._aimAt(hs,e,t),q.copy(hs).sub(ms);let i=Math.max(.3,q.length());q.multiplyScalar(1/i);let a=t.spread*n.randomness;q.x+=(Math.random()-.5)*2*a,q.y+=(Math.random()-.5)*2*a,q.z+=(Math.random()-.5)*2*a,q.normalize();let o=Math.max(3,t.fireballSpeed)*n.particleSpeed,s=this._fireballs.find(e=>!e.live)??this._fireballs[0];s.live=!0,s.pos.copy(ms),s.vel.copy(q).multiplyScalar(o).addScaledVector(vs,o*t.fireballArc),s.aim.copy(hs),s.age=0,s.life=i/o,s.size=t.fireballSize*(1+(Math.random()-.5)*.3),s.seed=Math.random(),s.dummy=e,this._ignite(s),this._record(s),J.position.copy(ms),J.direction.copy(q),J.radius=0,J.speed=0,J.speedVariance=0,J.spread=0,J.size=t.spitFlash,J.sizeVariance=.25,J.life=.08,J.lifeVariance=.3,J.spin=6,J.tint=null,J.time=r,this.flashes.emit(1,J),J.radius=.06,J.speed=o*.45,J.speedVariance=.5,J.spread=.3,J.size=.05,J.sizeVariance=.5,J.life=.35,J.lifeVariance=.5,J.spin=0,this.sparks.emit(Math.round(8*n.particleCount),J),this.flare=Math.max(this.flare,.6),this.lightBoost=Math.max(this.lightBoost,t.spitLight*n.explosionIntensity),this.ctx.shake.add(t.spitShake*n.explosionIntensity*n.cameraShake,5,30)}_muzzle(e){return this.bird?.jaw?this.bird.jaw.getWorldPosition(e):(this.rig?e.copy(this.rig.beak):e.set(0,.4,.9),this.frame.localToWorld(e))}_flyFireballs(e,t){let n=T.global,r=Math.max(3,t.fireballSpeed)*n.particleSpeed;for(let n of this._fireballs){if(!n.live)continue;n.age+=e,n.dummy?.alive&&this._aimAt(n.aim,n.dummy,t),q.copy(n.aim).sub(n.pos);let i=q.length();if(i<(n.dummy?T.dummies.bodyRadius:0)+Math.max(.15,r*e*1.2)||n.age>n.life*2.5+.5){this._land(n,t);continue}q.multiplyScalar(r/i),n.vel.x=D(n.vel.x,q.x,t.fireballHoming,e),n.vel.y=D(n.vel.y,q.y,t.fireballHoming,e),n.vel.z=D(n.vel.z,q.z,t.fireballHoming,e),n.pos.addScaledVector(n.vel,e)}this._syncFireballs()}_land(e,t){let n=T.global;e.live=!1;let r=e.dummy;e.dummy=null,_s.copy(e.vel);let i=Math.hypot(_s.x,_s.z);i>1e-4?q.set(_s.x/i,0,_s.z/i):q.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),r&&e.pos.copy(e.aim).addScaledVector(q,-T.dummies.bodyRadius),gs.set(-q.x,0,-q.z),this._impactFx(e.pos,gs,t.impactRadius,1,t),this.hitPoint.copy(e.pos),this.hitHeat=1,r?.alive&&(r.kill(q.x,q.z,t.hit),t.impactScorch&&(gs.set(r.position.x,0,r.position.z),this.ctx.decals.spawn(ci.SCORCH,gs,{radius:.8,life:3.5,intensity:.6,colorA:j(t.colorMid)}))),this.lightBoost=Math.max(this.lightBoost,t.fireballLight*n.explosionIntensity),this.ctx.shake.add(t.hitShake*n.explosionIntensity*n.cameraShake,3,24),t.hitFlash>0&&this.ctx.flash.trigger(j(t.colorMid),t.hitFlash*n.explosionIntensity)}_impactFx(e,t,n,r,i){let a=T.global,o=I.uTime.value;this.ctx.bursts.spawn(fi.FIRE,e,{radius:.12*r,endRadius:n,life:.32,intensity:1.4*a.explosionIntensity,opacity:.7,displace:.55,colorA:j(i.colorCore),colorB:j(i.colorMid),colorC:j(i.colorEdge)}),J.position.copy(e),J.direction.set(t.x*.6,1,t.z*.6).normalize(),J.radius=.1,J.speed=6*r,J.speedVariance=.5,J.spread=.8,J.size=.06,J.sizeVariance=.5,J.life=.6,J.lifeVariance=.5,J.spin=0,J.tint=null,J.time=o,this.sparks.emit(Math.round(i.impactSparks*a.particleCount),J),J.direction.set(0,1,0),J.radius=n*.3,J.speed=1.6,J.spread=.8,J.size=i.emberSize*1.2,J.life=i.emberLife*.7,this.embers.emit(Math.round(i.impactSparks*.5*a.particleCount),J),J.radius=0,J.speed=0,J.size=n*1.4,J.sizeVariance=.2,J.life=.1,J.spin=3,this.flashes.emit(1,J),J.direction.set(0,1,0),J.radius=n*.2,J.speed=1.2,J.spread=.7,J.size=.5*r,J.sizeVariance=.4,J.life=1.2,J.lifeVariance=.3,J.spin=1.5,this.smoke.emit(Math.round(4*r*a.particleCount),J)}_ignite(e){e.rawHead=0,e.rawCount=0,e.wake=0}_record(e){let t=e.raw,n=e.pos;if(e.rawCount===0){t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=0,e.rawHead=0,e.rawCount=1;return}let r=e.rawHead*4,i=Math.hypot(n.x-t[r],n.y-t[r+1],n.z-t[r+2]);if(i<1e-4)return;let a=(e.rawHead+1)%ps,o=a*4;t[o]=n.x,t[o+1]=n.y,t[o+2]=n.z,t[o+3]=t[r+3]+i,e.rawHead=a,e.rawCount=Math.min(e.rawCount+1,ps)}_resample(e,t){let n=e.raw,r=e.rawCount,i=e.rawHead,a=this.fireballHistory.image.data,o=t*24*4,s=e=>(i-e+ps)%ps*4,c=e=>n[s(0)+3]-n[s(e)+3],l=r>0?c(r-1):0,u=Math.max(e.size*.5,Math.min(e.wake,l+e.size*.5));e.wake=u;let d=u/23,f,p,m;if(r>=2){let e=s(r-1),t=s(r-2);f=n[e]-n[t],p=n[e+1]-n[t+1],m=n[e+2]-n[t+2]}else f=-e.vel.x,p=-e.vel.y,m=-e.vel.z;let h=Math.hypot(f,p,m)||1;f/=h,p/=h,m/=h;let g=0;for(let e=0;e<24;e++){let t=e*d;for(;g+1<r&&c(g+1)<t;)g++;let i=o+e*4;if(g+1<r){let e=s(g),r=s(g+1),o=c(g),l=c(g+1),u=(t-o)/Math.max(l-o,1e-6);a[i]=n[e]+(n[r]-n[e])*u,a[i+1]=n[e+1]+(n[r+1]-n[e+1])*u,a[i+2]=n[e+2]+(n[r+2]-n[e+2])*u}else{let e=s(Math.max(r-1,0)),o=t-(r>0?c(r-1):0);a[i]=n[e]+f*o,a[i+1]=n[e+1]+p*o,a[i+2]=n[e+2]+m*o}a[i+3]=t}}_syncFireballs(){let e=this.fireballMesh.geometry,t=e.getAttribute(`aVel`),n=e.getAttribute(`aData`),r=this.config,i=!1;for(let e=0;e<this._fireballs.length;e++){let a=this._fireballs[e];if(!a.live){n.setZ(e,-1);continue}i=!0,this._record(a),a.wake=r.fireballTail,this._resample(a,e),t.setXYZ(e,a.vel.x,a.vel.y,a.vel.z),n.setXYZW(e,a.size,a.wake,a.age,a.seed)}t.needsUpdate=!0,n.needsUpdate=!0,i&&(this.fireballHistory.needsUpdate=!0)}_burnOut(){this.state=K.BURNOUT,this.mark=null,this.volley=null,this.lock=0,this.flare=Math.max(this.flare,1.2)}_burning(e,t){this.pos.y+=t.burnClimb*e,this.pos.x=D(this.pos.x,this.hover.x,.02,e),this.pos.z=D(this.pos.z,this.hover.z,.02,e)}_animateBird(e,t){let n=this.fieldAge,r=T.global,i=this.yaw;this.mark&&(i=Math.atan2(this.aimPoint.x-this.pos.x,this.aimPoint.z-this.pos.z));let a=this.state===K.SWOOP?t.turnRate*.05:t.turnRate,o=ys(this.yaw,i);this.yaw+=o*(1-a**+e);let s=0;if(this.mark){let e=this.aimPoint.x-this.pos.x,n=this.aimPoint.z-this.pos.z,r=this.pos.y-this.aimPoint.y;s=Math.min(Math.atan2(r,Math.max(.5,Math.hypot(e,n))),1.2)*t.aimPitch*this.lock}if(this.state===K.SWOOP){let e=Math.sin(Math.PI*Math.min(1,this.swoopT));s=t.divePitch*e*(this.swoopT<.5?1:.35)}let c=-o*t.bank;this.pitch=D(this.pitch,s,t.bankRate,e),this.roll=D(this.roll,c,t.bankRate,e);let l=this.state===K.HUNT?1:.25,u=Math.sin(n*t.hoverFrequency*us)*t.hoverAmplitude*this.reveal*l,d=(Math.sin(n*t.swaySpeed*1.31+1.7)+.5*Math.sin(n*t.swaySpeed*2.9))*t.sway,f=(Math.sin(n*t.swaySpeed*.93)+.5*Math.sin(n*t.swaySpeed*2.3+.8))*t.sway;if(this.root.position.set(this.pos.x,this.pos.y+u,this.pos.z),this.root.rotation.set(0,this.yaw,0),this.tilt.rotation.set(this.pitch+d,0,this.roll+f),this.frame.scale.setScalar(this.scaleK),this.position.copy(this.root.position),this.bird){let n=t.flapSpeed;this.state===K.SWOOP&&(n*=1.6),this.state===K.BURNOUT&&(n*=1.3),this.bird.mixer.update(e*n*r.animationSpeed)}this.flare=Math.max(0,this.flare-e*2.2),this._placeBird()}_placeBird(){this.root.updateMatrixWorld(!0)}_birdUnit(){let e=this.bird?.meshes[0];if(!e)return 1;let t=e.matrixWorld.elements;return Math.max(1e-6,Math.hypot(t[0],t[1],t[2]))}_dress(e){let t=T.global,n=t.opacity,r=e.zoneRadius,i=1-A.inQuad(this.burn),a=1+this.flare*e.flareStrength,s=t=>{t.uTempCore.value=e.tempCore,t.uTempEdge.value=e.tempEdge,t.uEmissionCurve.value=e.emissionCurve,t.uPalette.value=e.palette,t.uColorCore.value.copy(j(e.colorCore)),t.uColorMid.value.copy(j(e.colorMid)),t.uColorEdge.value.copy(j(e.colorEdge)),t.uColorEmber.value.copy(j(e.colorEmber))},c=this.state===K.RISE?ds:fs;for(let n of this.birdMaterials){let r=n.uniforms;s(r),r.uFlameScale.value=e.flameScale*t.noiseFrequency,r.uFlameRise.value=e.flameRise*t.noiseSpeed,r.uLick.value=e.lick,r.uFeatherBurn.value=e.featherBurn,r.uRevealY.value=c,r.uRevealWidth.value=e.revealWidth,r.uDissolve.value=this.burn,r.uRevealColor.value.copy(j(e.colorCore)),r.uRevealGlow.value=e.revealGlow*t.glow,r.uRimPower.value=e.rimPower}for(let n of this.bodyMaterials){let r=n.uniforms;r.uBodyHeat.value=e.bodyHeat*a,r.uRimStrength.value=e.rimStrength*t.fresnel,r.uFlameStrength.value=e.flameStrength*t.noiseStrength,r.uEmission.value=e.emission*t.glow*t.shaderIntensity*a,r.uPaintShow.value=e.paintShow}let l=this._birdUnit();for(let r of this.auraMaterials){let i=r.uniforms,o=r.userData.shell===1;i.uInflate.value=(o?e.auraSize*2.6:e.auraSize)/l,i.uAuraStrength.value=(o?e.auraStrength*.55:e.auraStrength)*t.fresnel*a,i.uAuraThreshold.value=o?e.auraThreshold+.12:e.auraThreshold,i.uLick.value=e.lick*(o?2.2:1),i.uEmission.value=e.emission*t.glow*t.shaderIntensity,i.uOpacity.value=n}{let o=this.groundMaterial.uniforms,s=A.outCubic(E(this.fieldAge/Math.max(.05,e.spreadTime))),c=r*2.8;o.uSize.value=c,o.uRadius.value=r*e.scorchRadius,o.uSpread.value=s,o.uFade.value=i*n,o.uScorch.value=e.scorchDark,o.uCrackScale.value=e.crackScale,o.uCrackWidth.value=e.crackWidth,o.uCrackGlow.value=e.crackGlow*t.glow*a,o.uCrackReach.value=e.crackReach,o.uPulse.value=e.glowPulse,o.uPulseSpeed.value=e.glowPulseSpeed,o.uGlowRadius.value=r*e.glowRadius,o.uGlowIntensity.value=e.glowIntensity*t.glow*a,o.uEmberGlow.value=e.groundEmbers*t.glow,o.uFlash.value=this.lightBoost*.01,o.uColorGlow.value.copy(j(e.colorGlow)),o.uColorCrack.value.copy(j(e.colorMid)),o.uColorScorch.value.copy(j(e.colorScorch)),this.ground.position.set(this.centre.x,.02,this.centre.z),this.ground.scale.setScalar(c)}{let o=this.skirtMaterial.uniforms;s(o);let c=A.outBack(E((this.fieldAge-.1)/Math.max(.05,e.skirtRiseTime)));o.uRadius.value=r*e.skirtRadius,o.uHeight.value=e.skirtHeight,o.uFlare.value=e.skirtFlare,o.uBreathe.value=e.skirtBreathe,o.uReveal.value=Math.max(0,c)*(1-A.inQuad(this.burn)*.6),o.uNoiseScale.value=e.skirtNoiseScale*t.noiseFrequency,o.uRise.value=e.skirtRise*t.noiseSpeed,o.uShred.value=e.skirtShred*t.noiseStrength,o.uWisp.value=e.skirtWisp,o.uWaveSpeed.value=e.skirtWaveSpeed,o.uWaveDepth.value=e.skirtWaveDepth,o.uHeat.value=e.skirtHeat*a,o.uIntensity.value=e.skirtIntensity*t.glow*t.shaderIntensity,o.uOpacity.value=e.skirtOpacity*n,o.uFade.value=i,this.skirt.position.set(this.centre.x,0,this.centre.z),this.skirt.visible=this.ground.visible&&c>.001}{let a=this.serpentMaterial.uniforms;s(a);let c=E((this.fieldAge-.25)/Math.max(.05,e.serpentGrowTime));a.uCount.value=o.clamp(Math.round(e.serpents),0,6),a.uRadius.value=r*e.serpentRadius,a.uWeave.value=e.serpentWeave,a.uWaves.value=Math.max(1,Math.round(e.serpentWaves)),a.uHeight.value=e.serpentHeight,a.uLift.value=e.serpentLift,a.uLength.value=e.serpentLength,a.uSpeed.value=e.serpentSpeed,a.uWidth.value=e.serpentWidth,a.uFloorWidth.value=e.serpentFloorWidth,a.uReveal.value=A.outCubic(c)*(1-A.inCubic(this.burn)),a.uSpin.value=this.spin,a.uNoiseScale.value=e.serpentNoiseScale*t.noiseFrequency,a.uFlow.value=e.serpentFlow*t.noiseSpeed,a.uRise.value=e.serpentRise*t.noiseSpeed,a.uShred.value=e.serpentShred*t.noiseStrength,a.uHeadGlow.value=e.serpentHeadGlow,a.uIntensity.value=e.serpentIntensity*t.glow*t.shaderIntensity,a.uFloorGlow.value=e.serpentFloorGlow,a.uOpacity.value=n,a.uFade.value=i,this.serpents.position.set(this.centre.x,0,this.centre.z),this.serpents.visible=this.ground.visible&&c>.001}{let r=cs(e.fireballBulge,e.fireballPlume,e.fireballHalo),i=this.fireballMaterial.uniforms;s(i),i.uHull.value=r,i.uWakeWidth.value=e.fireballWakeWidth,i.uWakeSpread.value=e.fireballWakeSpread,i.uPlume.value=e.fireballPlume,i.uIntensity.value=e.fireballIntensity*t.glow,i.uBulge.value=e.fireballBulge,i.uShred.value=e.fireballShred*t.noiseStrength,i.uNoiseScale.value=e.fireballNoiseScale*t.noiseFrequency,i.uFlow.value=e.fireballFlow,i.uBuoyancy.value=e.fireballBuoyancy*t.noiseSpeed,i.uVortex.value=e.fireballVortex,i.uDetach.value=e.fireballDetach,i.uSoftness.value=e.fireballSoftness,i.uTailHeat.value=e.fireballTailHeat,i.uDensity.value=e.fireballDensity,i.uSoot.value=e.fireballSoot,i.uSteps.value=e.fireballSteps,i.uHalo.value=e.fireballHalo,i.uOpacity.value=n}{let r=this.embers.uniforms;this.embers.setGradient(j(e.colorCore),j(e.colorMid),j(e.colorEdge),j(e.colorEmber)),r.uGravity.value.set(0,e.emberRise,0),r.uDrag.value=1.1,r.uTurbulence.value=.9*t.turbulence,r.uTurbFrequency.value=.7,r.uTurbSpeed.value=.5,r.uEndSize.value=.35,r.uSizeIn.value=.05,r.uFadeIn.value=.05,r.uFadeOut.value=.5,r.uGlow.value=e.emberGlow*t.glow,r.uOpacity.value=n}{let r=this.sparks.uniforms;this.sparks.setGradient(j(`#ffffff`),j(e.colorCore),j(e.colorMid),j(e.colorEdge)),r.uGravity.value.set(0,-9,0),r.uDrag.value=1.6,r.uTurbulence.value=.2,r.uStretch.value=.08,r.uEndSize.value=.3,r.uFadeOut.value=.5,r.uGlow.value=2.2*t.glow,r.uOpacity.value=n}{let r=this.flashes.uniforms;this.flashes.setGradient(j(`#ffffff`),j(e.colorCore),j(e.colorMid),j(e.colorMid)),r.uGravity.value.set(0,0,0),r.uDrag.value=1,r.uTurbulence.value=0,r.uEndSize.value=1.6,r.uSizeIn.value=.001,r.uFadeIn.value=0,r.uFadeOut.value=.3,r.uGlow.value=2.4*t.glow,r.uOpacity.value=n}{let r=this.smoke.uniforms;this.smoke.setGradient(j(`#4a3a30`),j(`#2c2420`),j(`#1c1815`),j(`#121010`)),r.uGravity.value.set(0,.9,0),r.uDrag.value=1.8,r.uTurbulence.value=.5*t.turbulence,r.uTurbFrequency.value=.9,r.uEndSize.value=2.8,r.uFadeIn.value=.15,r.uFadeOut.value=.4,r.uGlow.value=.25,r.uOpacity.value=e.smokeOpacity*n}{let r=this.trail.uniforms;this.trail.setGradient(j(`#ffffff`),j(e.colorCore),j(e.colorMid),j(e.colorEdge)),r.uGravity.value.set(0,1.2,0),r.uDrag.value=2.2,r.uTurbulence.value=1.1*t.turbulence,r.uTurbFrequency.value=1.6,r.uTurbSpeed.value=.8,r.uEndSize.value=.3,r.uSizeIn.value=.05,r.uFadeIn.value=.05,r.uFadeOut.value=.55,r.uGlow.value=2.4*t.glow,r.uOpacity.value=n}}_emitters(e,t){let n=T.global,r=I.uTime.value,i=t.zoneRadius,a=1-this.burn;{let o=this._embers.tick(e,t.emberRate*n.particleCount*this.reveal*a);for(let e=0;e<o;e++){let e=Math.random()*us,n=Math.sqrt(Math.random())*i*.85;J.position.set(this.centre.x+Math.cos(e)*n,.05+Math.random()*.3,this.centre.z+Math.sin(e)*n),J.direction.set(0,1,0),J.radius=.05,J.speed=.9,J.speedVariance=.6,J.spread=.5,J.size=t.emberSize,J.sizeVariance=.6,J.life=t.emberLife,J.lifeVariance=.5,J.spin=0,J.tint=null,J.time=r,this.embers.emit(1,J)}}if(this.bird){let i=t.bodyEmbers*(1+this.burn*8)*(this.state===K.RISE?this.reveal:1),a=this._bodyEmbers.tick(e,i*n.particleCount),o=t.wingspan*.5;for(let e=0;e<a;e++)J.position.set(this.root.position.x+(Math.random()-.5)*2*o,this.root.position.y+(Math.random()-.5)*o*.5,this.root.position.z+(Math.random()-.5)*o*.9),this.state===K.RISE&&(J.position.y=Math.max(.05,J.position.y)),J.direction.set(0,1,0),J.radius=.05,J.speed=1.2+this.burn*1.5,J.speedVariance=.5,J.spread=.6,J.size=t.emberSize*1.1,J.sizeVariance=.6,J.life=t.emberLife*.8,J.lifeVariance=.5,J.spin=0,J.tint=null,J.time=r,this.embers.emit(1,J)}{let i=o.clamp(Math.round(t.serpents),0,6),s=this.serpentMaterial.uniforms.uReveal.value,c=this._serpentEmbers.tick(e,t.serpentEmbers*i*n.particleCount*s*a);for(let e=0;e<c;e++){let e=Math.floor(Math.random()*i),n=r*t.serpentSpeed*us+us/Math.max(i,1)*e+this.spin-Math.random()*.4;this._serpentPoint(n,e,r,gs,t),J.position.copy(gs),J.direction.set(0,1,0),J.radius=t.serpentWidth*.3,J.speed=1,J.speedVariance=.5,J.spread=.7,J.size=t.emberSize*.9,J.sizeVariance=.5,J.life=t.emberLife*.6,J.lifeVariance=.5,J.spin=0,J.tint=null,J.time=r,this.embers.emit(1,J)}}{let o=this._smoke.tick(e,t.smokeRate*n.particleCount*this.reveal*a);for(let e=0;e<o;e++){let e=Math.random()*us,n=i*t.skirtRadius*(.9+Math.random()*.3);J.position.set(this.centre.x+Math.cos(e)*n,t.skirtHeight*.7,this.centre.z+Math.sin(e)*n),J.direction.set(Math.cos(e)*.3,1,Math.sin(e)*.3).normalize(),J.radius=.3,J.speed=1,J.speedVariance=.5,J.spread=.4,J.size=.9,J.sizeVariance=.4,J.life=2.4,J.lifeVariance=.4,J.spin=.6,J.tint=null,J.time=r,this.smoke.emit(1,J)}}{let i=0;for(let e of this._fireballs)e.live&&i++;if(i>0){let a=this.fireballHistory.image.data,o=this._trail.tick(e,t.trailRate*i*n.particleCount);for(let e=0;e<o;e++){let e=Math.floor(Math.random()*i),t=null,n=0;for(let r=0;r<this._fireballs.length;r++)if(this._fireballs[r].live&&e--===0){t=this._fireballs[r],n=r;break}if(!t)continue;let o=Math.random();if(o<.72){let e=Math.min(23,Math.floor(Math.random()**1.6*24)),i=(n*24+e)*4,o=e/23;J.position.set(a[i],a[i+1],a[i+2]),J.direction.set(0,1,0),J.radius=t.size*(.5+o*.4),J.speed=.9,J.speedVariance=.6,J.spread=.9,J.size=.05+t.size*.08,J.sizeVariance=.6,J.life=.5+o*.4,J.lifeVariance=.5,J.spin=0,J.tint=null,J.time=r,this.trail.emit(1,J)}else if(o<.92)J.position.copy(t.pos).addScaledVector(t.vel,-.02),J.direction.copy(t.vel).negate().normalize(),J.direction.y-=.6,J.direction.normalize(),J.radius=t.size*.5,J.speed=2.5,J.speedVariance=.6,J.spread=.5,J.size=.04,J.sizeVariance=.5,J.life=.45,J.lifeVariance=.5,J.spin=0,J.tint=null,J.time=r,this.sparks.emit(1,J);else if(t.wake>t.size*2){let e=(n*24+24-2)*4;J.position.set(a[e],a[e+1],a[e+2]),J.direction.set(0,1,0),J.radius=t.size*.5,J.speed=.5,J.speedVariance=.5,J.spread=.7,J.size=t.size*1.1,J.sizeVariance=.4,J.life=1.1,J.lifeVariance=.4,J.spin=1.2,J.tint=null,J.time=r,this.smoke.emit(1,J)}}}}}_serpentPoint(e,t,n,r,i){let a=i.zoneRadius*i.serpentRadius,o=Math.sin(e*i.serpentWaves+t*2.39+n*.55),s=a*(1+i.serpentWeave*o),c=i.serpentLift+i.serpentHeight*(.5+.5*Math.sin(e*i.serpentWaves*1.5+t*4.1-n*1.3));return r.set(this.centre.x+Math.cos(e)*s,c,this.centre.z+Math.sin(e)*s)}_fieldLights(e,t){let n=T.global,r=1-this.burn;if(this.fieldLight){gs.set(this.centre.x,.9,this.centre.z);let n=1-t.glowPulse*.3+t.glowPulse*.3*Math.sin(this.fieldAge*t.glowPulseSpeed*.7);this.lightColor.copy(j(t.colorGlow)),this.ctx.lights.set(this.fieldLight,gs,this.lightColor,t.fieldLight*n*this.reveal*r*(1+this.flare*.5),t.fieldLightRadius,e)}this.hitLight&&(this.hitHeat=Math.max(0,this.hitHeat-e*3),this.lightColor.copy(j(t.colorMid)),this.ctx.lights.set(this.hitLight,this.hitPoint,this.lightColor,t.fireballLight*this.hitHeat*n.explosionIntensity,t.lightRadius*.8,e))}lightShimmer(){let e=this.config,t=this.age,n=Math.sin(t*e.lightGutterSpeed)*Math.sin(t*e.lightGutterSpeed*.37+1.3);return 1-e.lightGutter*.5+e.lightGutter*.5*n+this.flare*.4}dispose(){super.dispose();for(let e of this.birdMaterials)e.dispose();this.groundMaterial.dispose(),this.skirtMaterial.dispose(),this.serpentMaterial.dispose(),this.fireballMaterial.dispose(),this.fireballHistory.dispose(),this.fireballMesh.geometry.dispose(),this.serpents.geometry.dispose(),this.skirt.geometry.dispose()}},xs=`
  uniform float uQuadSize;
  varying vec2 vP;
  void main() {
    // Off the uv, not the position: the quad is rotated flat, so its local
    // y is zero everywhere and only the uv still spans the plane.
    vP = (uv - 0.5) * uQuadSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ss=`
  #define TAU 6.283185307179586
  uniform float uTime;
  uniform float uRadius;
  uniform float uWidth;
  uniform float uGlow;
  uniform float uSoftness;
  uniform float uFill;
  uniform float uTicks;
  uniform float uTickLength;
  uniform float uTickWidth;
  uniform float uTickSpin;
  uniform float uSweep;
  uniform float uSweepSpeed;
  uniform float uPulse;
  uniform float uHot;
  uniform float uReveal;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColor;
  uniform vec3 uColorHot;
  varying vec2 vP;

  void main() {
    float r = length(vP);
    float R = max(0.05, uRadius) * uReveal;
    float a01 = atan(vP.y, vP.x) / TAU + 0.5;
    float inside = 1.0 - smoothstep(R - uSoftness, R, r);

    // The boundary: a band with a soft outside and a hard inside.
    float hw = uWidth * 0.5;
    float band = 1.0 - smoothstep(hw, hw + uSoftness, abs(r - R));

    // Marks stepping round the outside of it. Faster when the drone is hot,
    // which is the tell that it has gone from watching to hunting.
    float spin = uTickSpin * (1.0 + 2.0 * uHot);
    float tickBand = smoothstep(R + hw, R + hw + uSoftness, r)
                   * (1.0 - smoothstep(R + hw + uTickLength, R + hw + uTickLength + uSoftness, r));
    float tick = step(1.0 - uTickWidth, fract(a01 * uTicks + uTime * spin));

    // The radar sweep. Its trailing edge is the long fade.
    float sw = fract(a01 - uTime * uSweepSpeed * (1.0 + 1.5 * uHot));
    float sweep = pow(1.0 - sw, 7.0) * uSweep * inside;

    // A faint wash crowded to the rim, so the middle stays clear for the fight.
    float fill = uFill * pow(clamp(r / R, 0.0, 1.0), 3.0) * inside;

    // Contraction rings while hot: they run inward, to the drone.
    float pt = fract(uTime * 1.1);
    float pr = (1.0 - pt) * R;
    float pulse = (1.0 - smoothstep(0.0, 0.18, abs(r - pr))) * uHot * uPulse * (1.0 - pt) * inside;

    // Crosshair at the centre — where the drone is standing.
    float cross = (1.0 - smoothstep(0.0, 0.05, min(abs(vP.x), abs(vP.y)))) * (1.0 - smoothstep(0.35, 0.6, r)) * 0.6;

    vec3 col = mix(uColor, uColorHot, uHot);
    float alpha = band * uGlow + tickBand * tick * 0.85 + sweep + fill + pulse + cross;
    alpha *= uReveal;
    gl_FragColor = vec4(col * alpha * uGlobalGlow, alpha * uOpacity);
  }
`;function Cs(){return new h({uniforms:L({uQuadSize:{value:20},uRadius:{value:7},uWidth:{value:.22},uGlow:{value:1.6},uSoftness:{value:.06},uFill:{value:.12},uTicks:{value:36},uTickLength:{value:.35},uTickWidth:{value:.22},uTickSpin:{value:.04},uSweep:{value:.5},uSweepSpeed:{value:.35},uPulse:{value:.8},uHot:{value:0},uReveal:{value:0},uOpacity:{value:1},uColor:{value:new _(`#5fd0ff`)},uColorHot:{value:new _(`#ff3b2f`)}}),vertexShader:xs,fragmentShader:Ss,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1})}var ws=`
  varying vec2 vUv2;
  void main() {
    vUv2 = (uv - 0.5) * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ts=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uHot;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColor;
  uniform vec3 uColorHot;
  varying vec2 vUv2;
  ${P}
  void main() {
    float r = length(vUv2);
    float disc = pow(1.0 - smoothstep(0.0, 1.0, r), 1.6);
    // The floor is stone; the light lands on it unevenly.
    float grain = 0.85 + 0.15 * snoise(vec3(vUv2 * 3.0, uTime * 0.2));
    float a = disc * grain * uIntensity;
    vec3 col = mix(uColor, uColorHot, uHot);
    gl_FragColor = vec4(col * a * uGlobalGlow, a * uOpacity);
  }
`;function Es(){return new h({uniforms:L({uIntensity:{value:.6},uHot:{value:0},uOpacity:{value:1},uColor:{value:new _(`#bfe9ff`)},uColorHot:{value:new _(`#ff5a3c`)}}),vertexShader:ws,fragmentShader:Ts,transparent:!0,depthWrite:!1,blending:2,side:2,toneMapped:!1})}function Ds(e=48){let t=[],n=[],r=[],i=[];for(let i=0;i<=e;i++){let a=i/e*Math.PI*2;t.push(0,0,0),n.push(Math.cos(a),Math.sin(a),0),r.push(i/e,0)}for(let i=0;i<=e;i++){let a=i/e*Math.PI*2;t.push(Math.cos(a),Math.sin(a),1),n.push(Math.cos(a),Math.sin(a),0),r.push(i/e,1)}for(let t=0;t<e;t++){let n=t,r=t+1,a=e+1+t,o=e+1+t+1;i.push(n,a,r,r,a,o)}let a=new he;return a.setAttribute(`position`,new C(new Float32Array(t),3)),a.setAttribute(`normal`,new C(new Float32Array(n),3)),a.setAttribute(`uv`,new C(new Float32Array(r),2)),a.setIndex(i),a.computeBoundingSphere(),a}var Os=`
  varying vec2 vUv;
  varying vec3 vNormalV;
  void main() {
    vUv = uv;
    // The cone is scaled non-uniformly (radius, radius, length), so the normal
    // has to go through the normal matrix or the silhouette drifts.
    vNormalV = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ks=`
  #define TAU 6.283185307179586
  uniform float uTime;
  uniform float uIntensity;
  uniform float uEdge;
  uniform float uFalloff;
  uniform float uNoise;
  uniform float uNoiseScale;
  uniform float uHot;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColor;
  uniform vec3 uColorHot;
  varying vec2 vUv;
  varying vec3 vNormalV;
  ${P}
  void main() {
    // Thickest where the cone faces the camera, gone at its silhouette — which
    // is what a lit volume looks like from outside.
    float facing = abs(dot(normalize(vNormalV), vec3(0.0, 0.0, 1.0)));
    float body = pow(facing, uEdge);
    float along = pow(1.0 - vUv.y, uFalloff);
    // Dust in the beam, drifting down it.
    float n = 1.0 - uNoise * snoise01(vec3(cos(vUv.x * TAU) * uNoiseScale, sin(vUv.x * TAU) * uNoiseScale, vUv.y * 4.0 - uTime * 0.7));
    // A soft landing on the floor rather than a hard rim.
    float end = 1.0 - smoothstep(0.82, 1.0, vUv.y);
    float a = body * along * n * end * uIntensity;
    vec3 col = mix(uColor, uColorHot, uHot);
    gl_FragColor = vec4(col * a * uGlobalGlow, a * uOpacity);
  }
`;function As(){return new h({uniforms:L({uIntensity:{value:.35},uEdge:{value:1.6},uFalloff:{value:.6},uNoise:{value:.35},uNoiseScale:{value:2},uHot:{value:0},uOpacity:{value:1},uColor:{value:new _(`#bfe9ff`)},uColorHot:{value:new _(`#ff5a3c`)}}),vertexShader:Os,fragmentShader:ks,transparent:!0,depthWrite:!1,blending:2,side:2,toneMapped:!1})}var js=`
  varying vec2 vP;
  void main() {
    vP = (uv - 0.5) * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ms=`
  #define TAU 6.283185307179586
  uniform float uTime;
  uniform float uLock;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uGlobalGlow;
  uniform vec3 uColor;
  uniform vec3 uColorLocked;
  varying vec2 vP;

  float ring(float r, float R, float w) { return 1.0 - smoothstep(w, w + 0.02, abs(r - R)); }

  void main() {
    float r = length(vP);
    float lock = clamp(uLock, 0.0, 1.0);
    float ang = atan(vP.y, vP.x);

    // The outer ring shrinks onto the body as the lock builds.
    float R = mix(0.95, 0.55, lock);
    float outer = ring(r, R, 0.012);

    // Four brackets, turning while they hunt, still once they have it.
    float turn = uTime * 1.2 * (1.0 - lock);
    float sector = abs(fract((ang + turn) / TAU * 4.0 + 0.5) - 0.5) * 2.0; // 0 at each bracket centre
    float bracket = ring(r, R + 0.08, 0.02) * step(sector, 0.35);

    // Ticks at the cardinal points inside the ring.
    float sector2 = abs(fract((ang) / TAU * 4.0) - 0.5) * 2.0;
    float tick = (1.0 - smoothstep(0.0, 0.03, abs(r - (R - 0.12)) - 0.06)) * step(0.97, sector2) * lock;

    // The dot in the middle only lands with the lock.
    float dot_ = (1.0 - smoothstep(0.0, 0.05, r)) * smoothstep(0.85, 1.0, lock);
    // And it flashes when it does.
    float flash = smoothstep(0.98, 1.0, lock) * (0.6 + 0.4 * sin(uTime * 22.0));

    vec3 col = mix(uColor, uColorLocked, lock);
    float a = (outer + bracket + tick + dot_ * 2.0) * (1.0 + flash) * uIntensity;
    gl_FragColor = vec4(col * a * uGlobalGlow, a * uOpacity);
  }
`;function Ns(){return new h({uniforms:L({uLock:{value:0},uIntensity:{value:1.6},uOpacity:{value:1},uColor:{value:new _(`#ffc46a`)},uColorLocked:{value:new _(`#ff3b2f`)}}),vertexShader:js,fragmentShader:Ms,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2,toneMapped:!1})}var Ps=`
  varying vec2 vP;
  void main() {
    vP = (uv - 0.5) * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Fs=`
  uniform float uTime;
  uniform float uBlur;
  uniform float uSpin;
  uniform float uBlades;
  uniform float uOpacity;
  varying vec2 vP;
  void main() {
    float r = length(vP);
    if (r > 1.0) discard;
    float ang = atan(vP.y, vP.x);
    // The hub is solid metal underneath, so the disc starts a little way out.
    float radial = smoothstep(0.12, 0.35, r) * (1.0 - smoothstep(0.92, 1.0, r));
    // Streaks going round: the eye sees the blades as a smear with structure.
    float streak = 0.5 + 0.5 * sin(ang * uBlades * 2.0 + uTime * uSpin * 6.2831 * 0.37);
    // A pale haze rather than a dark one: against this sky a dark disc is
    // invisible, and a spinning rotor on camera reads as a grey smear anyway.
    float a = uBlur * radial * (0.22 + 0.16 * streak);
    // A bright rim where the tips catch the light.
    float rim = (1.0 - smoothstep(0.0, 0.06, abs(r - 0.93))) * 0.3 * uBlur;
    vec3 col = mix(vec3(0.42, 0.47, 0.55), vec3(0.85, 0.9, 1.0), rim);
    gl_FragColor = vec4(col, (a + rim) * uOpacity);
  }
`;function Is(){return new h({uniforms:L({uBlur:{value:0},uSpin:{value:0},uBlades:{value:2},uOpacity:{value:1}}),vertexShader:Ps,fragmentShader:Fs,transparent:!0,depthWrite:!1,blending:1,side:2,toneMapped:!1})}var Ls=`
  attribute vec3 aColor;
  attribute float aPhase;
  attribute float aStrobe;
  uniform float uTime;
  uniform float uSize;
  uniform float uStrobeRate;
  uniform vec2 uResolution;
  varying vec3 vColor;
  varying float vBlink;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float blink = aStrobe > 0.5
      ? step(0.92, fract(uTime * uStrobeRate + aPhase)) * 1.6
      : 0.7 + 0.3 * sin(uTime * 2.6 + aPhase * 6.2831);
    vBlink = blink;
    vColor = aColor;
    gl_PointSize = uSize * (1.0 + 0.8 * blink * aStrobe) * uResolution.y / max(0.5, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`,Rs=`
  uniform float uIntensity;
  uniform float uGlobalGlow;
  varying vec3 vColor;
  varying float vBlink;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float core = pow(clamp(1.0 - d, 0.0, 1.0), 2.4);
    float a = core * vBlink * uIntensity;
    gl_FragColor = vec4(vColor * a * uGlobalGlow + core * 0.6 * vBlink, a);
  }
`;function zs(){return new h({uniforms:L({uSize:{value:.12},uStrobeRate:{value:1.3},uIntensity:{value:1}}),vertexShader:Ls,fragmentShader:Rs,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})}function Bs(e){let t={uRevealY:{value:1e4},uRevealWidth:{value:.08},uRevealColor:{value:new _(`#7fe0ff`)},uRevealGlow:{value:6},uRimColor:{value:new _(`#6fd2ff`)},uRimStrength:{value:.35},uRimPower:{value:2.8}};return e.userData.droneUniforms=t,$i(e,e=>{Object.assign(e.uniforms,t),e.vertexShader=ea(e.vertexShader,`#include <common>`,`
          #include <common>
          varying vec3 vDroneWorld;
        `),e.vertexShader=ea(e.vertexShader,`#include <worldpos_vertex>`,`
          #include <worldpos_vertex>
          vDroneWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
        `),e.fragmentShader=ea(e.fragmentShader,`#include <common>`,`
          #include <common>
          uniform float uRevealY;
          uniform float uRevealWidth;
          uniform vec3 uRevealColor;
          uniform float uRevealGlow;
          uniform vec3 uRimColor;
          uniform float uRimStrength;
          uniform float uRimPower;
          varying vec3 vDroneWorld;
          float droneHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        `),e.fragmentShader=ea(e.fragmentShader,`#include <clipping_planes_fragment>`,`
          #include <clipping_planes_fragment>
          float droneAbove = vDroneWorld.y - uRevealY;
          // The fizz: a band above the plane where pixels are printed at random.
          float droneFizz = droneHash(floor(gl_FragCoord.xy * 0.5)) * uRevealWidth * 1.5;
          if (droneAbove > droneFizz) discard;
        `),e.fragmentShader=ea(e.fragmentShader,`#include <emissivemap_fragment>`,`
          #include <emissivemap_fragment>
          {
            // Hot just under the plane, and on the fizzing pixels above it.
            float edge = 1.0 - smoothstep(0.0, uRevealWidth, abs(droneAbove));
            edge = max(edge, step(0.0, droneAbove));
            float rim = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), uRimPower);
            totalEmissiveRadiance += uRevealColor * edge * uRevealGlow;
            totalEmissiveRadiance += uRimColor * rim * uRimStrength;
          }
        `)},`drone-body`),e}var Vs=new v(0,0,1),Y=Object.freeze({DEPLOY:`deploy`,STATION:`station`,RECALL:`recall`}),Hs=Math.PI*2,Us=16,Ws=.3,Gs=new v,Ks=new v,qs=new v,Js=new v,X=new v,Ys=new v,Xs=new v,Z={position:new v,direction:new v,inherit:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0},Zs=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),Qs=class extends He{constructor(e){super(`drone`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return 1}get scaleK(){return this.rig?this.config.size/Math.max(.01,this.rig.span):1}get impactDuration(){return .01}get fadeDuration(){return .01}createShaders(){let e=this.ctx.models?.drone??null;if(this.rig=e,this.root=new w,this.root.name=`DroneRoot`,this.tilt=new w,this.tilt.name=`DroneTilt`,this.frame=new w,this.frame.name=`DroneFrame`,this.root.add(this.tilt),this.tilt.add(this.frame),this.group.add(this.root),this.bodyMaterial=null,this.bodyMeshes=[],this.blades=[],this.rotors=[],this.height=.6,this.span=2,e){this.height=e.height,this.span=e.span;let t=e.source.clone(!0);t.traverse(e=>{e.isMesh&&(this.bodyMaterial||=Bs(e.material.clone()),e.material=this.bodyMaterial,e.layers.set(M.WORLD),e.castShadow=!1,e.receiveShadow=!1,e.frustumCulled=!1,this.bodyMeshes.push(e))}),this.frame.add(t);let n=new te(1,40);n.rotateX(-Math.PI/2),e.blades.forEach((r,i)=>{let a=t.getObjectByName(r.name);if(!a)return;this.blades.push({node:a,sign:i%2==0?1:-1,phase:i/e.blades.length*Hs});let o=new l(n,Is());o.position.copy(r.position),o.position.y+=.012,o.scale.setScalar(e.bladeRadius),o.layers.set(M.VFX),o.renderOrder=8,o.frustumCulled=!1,this.frame.add(o),this.rotors.push(o)}),this._buildNavLights(e)}let t=new ce(1,1);t.rotateX(-Math.PI/2),this.ringMaterial=Cs(),this.ring=new l(t,this.ringMaterial),this.ring.layers.set(M.VFX),this.ring.renderOrder=6,this.ring.frustumCulled=!1,this.group.add(this.ring),this.beamMaterial=As(),this.beam=new l(Ds(48),this.beamMaterial),this.beam.layers.set(M.VFX),this.beam.renderOrder=9,this.beam.frustumCulled=!1,this.group.add(this.beam),this.spotMaterial=Es(),this.spot=new l(t,this.spotMaterial),this.spot.layers.set(M.VFX),this.spot.renderOrder=7,this.spot.frustumCulled=!1,this.group.add(this.spot),this.reticleMaterial=Ns(),this.reticle=new l(new ce(1,1),this.reticleMaterial),this.reticle.layers.set(M.VFX),this.reticle.renderOrder=14,this.reticle.frustumCulled=!1,this.reticle.visible=!1,this.group.add(this.reticle),this.state=Y.DEPLOY,this.stateTime=0,this.pos=new v,this.vel=new v,this.yaw=0,this.pitch=0,this.roll=0,this.spin=0,this.bladeAngle=0,this.reveal=0,this.ringReveal=0,this.hot=0,this.steer=new re,this.firing=!1,this.mark=null,this.lock=0,this.retargetTimer=0,this.burst=null,this.aimPoint=new v,this.beamTarget=new v,this.beamAt=new v,this.spotLight=null,this.shadowsOn=!1,this._targets=[],this.targetsInRange=0,this._pending=[];for(let e=0;e<Us;e++)this._pending.push({live:!1,at:0,dummy:null,dirX:0,dirZ:1,point:new v});this._downwash=new z(20),this._printSparks=new z(30),this._navFront=``,this._navBack=``}_buildNavLights(e){let t=e.blades.length+2,n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t);e.blades.forEach((t,r)=>{n[r*3+0]=t.position.x,n[r*3+1]=t.position.y-.07,n[r*3+2]=t.position.z,i[r]=r/e.blades.length,a[r]=0});let o=e.blades.length;n[o*3+0]=0,n[o*3+1]=this.height*.15,n[o*3+2]=this.span*.22,i[o]=0,a[o]=1,n[(o+1)*3+0]=0,n[(o+1)*3+1]=this.height*.15,n[(o+1)*3+2]=-this.span*.22,i[o+1]=.5,a[o+1]=1;let s=new he;s.setAttribute(`position`,new C(n,3)),s.setAttribute(`aColor`,new C(r,3)),s.setAttribute(`aPhase`,new C(i,1)),s.setAttribute(`aStrobe`,new C(a,1)),s.computeBoundingSphere(),this.navMaterial=zs(),this.nav=new ee(s,this.navMaterial),this.nav.layers.set(M.VFX),this.nav.renderOrder=13,this.nav.frustumCulled=!1,this.frame.add(this.nav)}_syncNavColors(e){if(!this.nav||e.navColorFront===this._navFront&&e.navColorBack===this._navBack)return;this._navFront=e.navColorFront,this._navBack=e.navColorBack;let t=j(e.navColorFront),n=j(e.navColorBack),r=this.nav.geometry.getAttribute(`aColor`),i=this.nav.geometry.getAttribute(`position`),a=this.nav.geometry.getAttribute(`aStrobe`);for(let e=0;e<r.count;e++)if(a.getX(e)>.5)r.setXYZ(e,1,1,1);else{let a=i.getZ(e)>=0?t:n;r.setXYZ(e,a.r,a.g,a.b)}r.needsUpdate=!0}createParticles(){let e=this.ctx.particles;this.tracers=e.get(`droneTracer`,{capacity:256,shape:R.STREAK,additive:!0,stretch:!0,softFade:.05}),this.sparks=e.get(`droneSpark`,{capacity:512,shape:R.STREAK,additive:!0,stretch:!0,softFade:.1}),this.flashes=e.get(`droneFlash`,{capacity:64,shape:R.GLINT,additive:!0}),this.smoke=e.get(`droneSmoke`,{capacity:256,shape:R.SMOKE,additive:!1,curl:!0,softFade:.5}),this.casings=e.get(`droneCasing`,{capacity:128,shape:R.CHIP,additive:!1,lit:!0,softFade:.05}),this.dust=e.get(`droneDust`,{capacity:400,shape:R.SMOKE,additive:!1,curl:!0,softFade:.9})}get isOnStation(){return this.isActive&&this.state===Y.STATION}get targets(){return this._targets}setSteer(e,t){let n=Math.hypot(e,t),r=n>1?1/n:1;this.steer.set(e*r,t*r)}steerFromStick(e,t){let n=this.config,r=Math.hypot(e,t);if(r<1e-4)return this.setSteer(0,0);let i=o.clamp(n.stickDeadZone,0,.9),a=E((r-i)/(1-i))**+Math.max(.2,n.stickExpo);this.setSteer(e/r*a,t/r*a)}steerFromPointer(e){let t=this.config,n=Math.hypot(e.x,e.y);if(n<1e-4)return this.setSteer(0,0);let r=o.clamp(t.handDeadZone,0,.95),i=Math.max(r+.02,t.handFullRange),a=E((n-r)/(i-r))**+Math.max(.2,t.stickExpo);this.setSteer(e.x/n*a,e.y/n*a)}setFiring(e){this.firing=!!e&&this.state===Y.STATION}recall(){!this.isActive||this.state===Y.RECALL||(this.state=Y.RECALL,this.stateTime=0,this.firing=!1,this.mark=null,this.burst=null,this.lock=0,this.steer.set(0,0),this._castShadows(!1))}onSpawn(){let e=this.config;this.state=Y.DEPLOY,this.stateTime=0,this.pos.set(this.origin.x,e.launchHeight,this.origin.z),this.vel.set(0,0,0),this.yaw=Math.atan2(this.direction.x,this.direction.z),this.pitch=0,this.roll=0,this.spin=0,this.reveal=0,this.ringReveal=0,this.hot=0,this.steer.set(0,0),this.firing=!1,this.mark=null,this.lock=0,this.retargetTimer=0,this.burst=null,this.targetsInRange=0;for(let e of this._pending)e.live=!1;this._downwash.reset(),this._printSparks.reset(),this.beamTarget.set(this.origin.x,0,this.origin.z),this.beamAt.copy(this.beamTarget),this.spotLight=this.ctx.lights.acquire(),this._castShadows(!1),this.root.position.copy(this.pos),this.root.rotation.set(0,this.yaw,0),this.tilt.rotation.set(0,0,0),this.reticle.visible=!1,this.position.copy(this.pos);let t=T.global,n=this.span*this.scaleK;this.frame.scale.setScalar(this.scaleK),this.ctx.decals.spawn(ci.DUSTRING,this.origin,{radius:n*1.3,life:1.6,intensity:.6,growth:.6,colorA:j(`#8a919c`),colorB:j(`#454b55`)}),this._puff(this.origin,36,n*.5,3.2,1.8,e.downwashSize*1.3),this.ctx.shake.add(e.deployShake*t.cameraShake,2.2,18)}onDestroy(){this.ctx.lights.release(this.spotLight),this.spotLight=null,this.reticle.visible=!1,this.firing=!1,this.mark=null,this.burst=null,this.steer.set(0,0);for(let e of this._pending)e.live=!1;this._castShadows(!1)}_castShadows(e){if(this.shadowsOn!==e){this.shadowsOn=e;for(let t of this.bodyMeshes)t.castShadow=e}}update(e){if(!this.isActive)return;this.age+=e;let t=this.config;switch(this.state){case Y.DEPLOY:this._deploy(e,t);break;case Y.STATION:this._fly(e,t);break;case Y.RECALL:this._recall(e,t);break;default:break}this._animate(e,t),this.state===Y.STATION&&this._hunt(e,t),this._landRounds(t),this._aimBeam(e,t),this._dress(t),this._emitters(e,t),this._updateLight(e,this.reveal),this._spotLightFrame(e,t)}_deploy(e,t){this.stateTime+=e;let n=E(this.stateTime/Math.max(.05,t.deployTime));this.pos.y=o.lerp(t.launchHeight,t.altitude,A.outCubic(n)),this.reveal=n,this.ringReveal=A.outBack(E((n-.45)/.55)),this.spin=E(this.stateTime/Math.max(.05,t.bladeSpinUp)),n>=1&&(this.state=Y.STATION,this.stateTime=0,this.reveal=1,this.ringReveal=1,this._castShadows(!0))}_recall(e,t){this.stateTime+=e;let n=E(this.stateTime/Math.max(.05,t.recallTime));Ks.set(this.origin.x-this.pos.x,0,this.origin.z-this.pos.z);let r=Ks.length();r>.001&&Ks.multiplyScalar(Math.min(t.maxSpeed*1.4,r*4)/r),this.vel.x=D(this.vel.x,Ks.x,.002,e),this.vel.z=D(this.vel.z,Ks.z,.002,e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.pos.y=o.lerp(t.altitude,t.launchHeight,A.inQuad(n)),this.reveal=1-n,this.ringReveal=1-A.inQuad(E(n/.5)),this.hot=D(this.hot,0,.02,e),n>=1&&(this.phase=N.DONE,this.reveal=0)}_fly(e,t){let n=this.ctx.camera;Gs.setFromMatrixColumn(n.matrix,0),Gs.y=0,Gs.lengthSq()<1e-6&&Gs.set(1,0,0),Gs.normalize();let r=this.steer.x,i=this.steer.y;Ks.set(Gs.x*r+Gs.z*i,0,Gs.z*r-Gs.x*i),Ks.multiplyScalar(t.maxSpeed),this.vel.x=D(this.vel.x,Ks.x,t.acceleration,e),this.vel.z=D(this.vel.z,Ks.z,t.acceleration,e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.pos.y=D(this.pos.y,t.altitude,.05,e),Ys.set(this.pos.x-this.origin.x,0,this.pos.z-this.origin.z);let a=Math.max(1,t.leash),o=Ys.length();if(o>a){Ys.multiplyScalar(1/o),this.pos.x=this.origin.x+Ys.x*a,this.pos.z=this.origin.z+Ys.z*a;let e=this.vel.x*Ys.x+this.vel.z*Ys.z;e>0&&(this.vel.x-=Ys.x*e,this.vel.z-=Ys.z*e)}if(this.mark){let n=Math.atan2(this.aimPoint.x-this.pos.x,this.aimPoint.z-this.pos.z);this.yaw+=Zs(this.yaw,n)*(1-t.aimTurnRate**+e)}else if(this.vel.lengthSq()>.6){let n=Math.atan2(this.vel.x,this.vel.z);this.yaw+=Zs(this.yaw,n)*(1-t.turnRate**+e)}}_hunt(e,t){let n=this.ctx.dummies?.findTargets?.(this.pos.x,this.pos.z,t.range,this._targets)??this._targets;if(this.targetsInRange=n.length,this.hot=D(this.hot,+!!this.firing,.015,e),!this.firing){this.mark=null,this.burst=null,this.lock=Math.max(0,this.lock-e*4),this.retargetTimer=t.retarget;return}if(this.mark&&!this.mark.alive&&(this.mark=null,this.burst=null,this.lock=0),!this.mark&&(this.retargetTimer+=e,this.retargetTimer<t.retarget||(this.mark=n.length?n[0]:null,this.lock=0,!this.mark)))return;this._aimAt(this.aimPoint,this.mark,t);let r=Math.atan2(this.aimPoint.x-this.pos.x,this.aimPoint.z-this.pos.z);if(Math.abs(Zs(this.yaw,r))<t.lockCone?this.lock=Math.min(1,this.lock+e/Math.max(.02,t.lockTime)):this.lock=Math.max(0,this.lock-e*2),this.lock<1)return;this.burst||={fired:0,timer:0};let i=this.burst;i.timer+=e;let a=Math.max(1,Math.round(t.rounds)),o=Math.max(.01,t.burstTime)/a;for(;i.fired<a&&i.timer>=i.fired*o;)this._fireRound(this.mark,t),i.fired+=1;i.fired>=a&&i.timer>=t.burstTime&&(this.burst=null,this.mark=null,this.lock=0,this.retargetTimer=0)}_aimAt(e,t,n){return e.set(t.position.x,T.dummies.height*E(n.aimHeight),t.position.z)}_fireRound(e,t){let n=T.global,r=I.uTime.value;this._muzzle(qs),this._aimAt(Js,e,t),X.copy(Js).sub(qs);let i=Math.max(.2,X.length());X.multiplyScalar(1/i);let a=t.spread*n.randomness;X.x+=(Math.random()-.5)*2*a,X.y+=(Math.random()-.5)*2*a,X.z+=(Math.random()-.5)*2*a,X.normalize();let o=Math.max(5,t.tracerSpeed),s=i/(o*n.particleSpeed);Z.position.copy(qs),Z.direction.copy(X),Z.radius=0,Z.speed=o,Z.speedVariance=0,Z.spread=0,Z.size=t.tracerSize,Z.sizeVariance=.1,Z.life=s,Z.lifeVariance=0,Z.spin=0,Z.time=r,this.tracers.emit(1,Z),Z.speed=0,Z.size=t.muzzleSize,Z.sizeVariance=.25,Z.life=.07,Z.lifeVariance=.3,Z.spin=6,this.flashes.emit(1,Z),Z.direction.copy(X),Z.speed=1.6,Z.speedVariance=.4,Z.spread=.35,Z.size=.22,Z.sizeVariance=.4,Z.life=.7,Z.lifeVariance=.3,Z.spin=1.5,this.smoke.emit(2,Z),t.casings&&(Xs.set(Math.cos(this.yaw),.9,-Math.sin(this.yaw)).normalize(),Z.direction.copy(Xs),Z.speed=2.6,Z.speedVariance=.35,Z.spread=.3,Z.size=.05,Z.sizeVariance=.2,Z.life=1.6,Z.lifeVariance=.2,Z.spin=14,this.casings.emit(1,Z));let c=this._pending.find(e=>!e.live)??this._pending[0];c.live=!0,c.at=this.age+s,c.dummy=e;let l=Math.hypot(X.x,X.z);c.dirX=l>1e-4?X.x/l:Math.sin(this.yaw),c.dirZ=l>1e-4?X.z/l:Math.cos(this.yaw),c.point.copy(qs).addScaledVector(X,i),this.lightBoost=Math.max(this.lightBoost,t.muzzleLight*n.explosionIntensity),this.ctx.shake.add(t.fireShake*n.explosionIntensity*n.cameraShake,5,30),t.fireFlash>0&&this.ctx.flash.trigger(j(t.colorFlash),t.fireFlash*n.explosionIntensity)}_landRounds(e){let t=T.global,n=I.uTime.value;for(let r of this._pending){if(!r.live||this.age<r.at)continue;r.live=!1;let i=r.dummy;r.dummy=null;let a=r.point;Z.position.copy(a),Z.direction.set(-r.dirX,1.1,-r.dirZ).normalize(),Z.radius=.08,Z.speed=5.5,Z.speedVariance=.5,Z.spread=.85,Z.size=.05,Z.sizeVariance=.5,Z.life=.4,Z.lifeVariance=.5,Z.spin=0,Z.time=n,this.sparks.emit(Math.max(0,Math.round(e.impactSparks*t.particleCount)),Z),Z.speed=0,Z.size=.35,Z.life=.08,this.flashes.emit(1,Z),Z.direction.set(0,1,0),Z.speed=.8,Z.spread=.9,Z.size=.3,Z.life=.9,this.smoke.emit(3,Z),!(!i||!i.alive)&&i.kill(r.dirX,r.dirZ,e.hit)&&(this.ctx.bursts.spawn(fi.AIR,a,{radius:.12,endRadius:1.1,life:.3,intensity:1.2*t.explosionIntensity,opacity:.6,displace:.2}),e.scorch&&(Ys.set(i.position.x,0,i.position.z),this.ctx.decals.spawn(ci.SCORCH,Ys,{radius:.6,life:3,intensity:.5,colorA:j(e.colorSpark)})),this.ctx.shake.add(e.fireShake*1.5*t.explosionIntensity*t.cameraShake,3,22))}}_muzzle(e){return this.rig?e.copy(this.rig.socket):e.set(0,0,.3),this.frame.localToWorld(e)}_animate(e,t){let n=this.age,r=Math.sin(this.yaw),i=Math.cos(this.yaw),a=Math.cos(this.yaw),s=-Math.sin(this.yaw),c=Math.max(.1,t.maxSpeed),l=(this.vel.x*r+this.vel.z*i)/c,u=(this.vel.x*a+this.vel.z*s)/c,d=l*t.bank;if(this.mark){let e=this.aimPoint.x-this.pos.x,n=this.aimPoint.z-this.pos.z,r=this.pos.y-this.aimPoint.y;d+=Math.min(Math.atan2(r,Math.max(.5,Math.hypot(e,n))),1.2)*t.aimPitch*this.lock}let f=-u*t.bank;this.pitch=D(this.pitch,d,t.bankRate,e),this.roll=D(this.roll,f,t.bankRate,e);let p=Math.sin(n*t.hoverFrequency*Hs)*t.hoverAmplitude*this.reveal,m=(Math.sin(n*t.swaySpeed*1.31+1.7)+.5*Math.sin(n*t.swaySpeed*2.9))*t.sway,h=(Math.sin(n*t.swaySpeed*.93)+.5*Math.sin(n*t.swaySpeed*2.3+.8))*t.sway;this.root.position.set(this.pos.x,this.pos.y+p,this.pos.z),this.root.rotation.set(0,this.yaw,0),this.tilt.rotation.set(this.pitch+m,0,this.roll+h),this.frame.scale.setScalar(this.scaleK),this.position.copy(this.root.position),this.bladeAngle+=t.bladeSpeed*this.spin*Hs*e*T.global.animationSpeed;let g=t.counterRotate;for(let e of this.blades)e.node.rotation.y=this.bladeAngle*(g?e.sign:1)+e.phase;let _=t.bladeBlur*o.smoothstep(this.spin,.25,.85)*this.reveal;for(let e of this.rotors)e.material.uniforms.uBlur.value=_,e.material.uniforms.uSpin.value=t.bladeSpeed*this.spin,e.material.uniforms.uOpacity.value=T.global.opacity;this.root.updateMatrixWorld(!0)}_aimBeam(e,t){let n=this.age;if(this.mark)this.beamTarget.set(this.mark.position.x,0,this.mark.position.z);else{let e=this.firing?2.2:.7,t=this.firing?1.6:.5;this.beamTarget.set(this.pos.x+Math.sin(n*t)*e,0,this.pos.z+Math.cos(n*t*.83)*e)}let r=this.mark?t.beamSwing:t.beamSwing*8;this.beamAt.x=D(this.beamAt.x,this.beamTarget.x,r,e),this.beamAt.z=D(this.beamAt.z,this.beamTarget.z,r,e),this.beamAt.y=0,Ys.copy(this.root.position),Ys.y-=this.height*this.scaleK*Ws,X.copy(this.beamAt).sub(Ys);let i=Math.max(.2,X.length());X.multiplyScalar(1/i);let a=Math.tan(o.degToRad(Math.max(1,t.beamAngle)))*i;this.beam.position.copy(Ys),this.beam.quaternion.setFromUnitVectors(Vs,X),this.beam.scale.set(a,a,i),this.spot.position.set(this.beamAt.x,.025,this.beamAt.z),this.spot.scale.setScalar(a*2.4)}_dress(e){let t=T.global,n=t.opacity;if(this.bodyMaterial){let n=this.bodyMaterial.userData.droneUniforms,r=this.height*this.scaleK,i=this.root.position.y-r*.5-.05;n.uRevealY.value=i+(r+.3)*this.reveal,n.uRevealWidth.value=Math.max(.005,e.revealWidth),n.uRevealColor.value.copy(j(e.revealColor)),n.uRevealGlow.value=e.revealGlow*t.glow,n.uRimColor.value.copy(j(e.rimColor)),n.uRimStrength.value=e.rimStrength*t.fresnel,n.uRimPower.value=e.rimPower}if(this.navMaterial){this._syncNavColors(e);let n=this.navMaterial.uniforms;n.uSize.value=e.navSize,n.uStrobeRate.value=e.strobeRate,n.uIntensity.value=e.navLights*t.glow*o.smoothstep(this.reveal,.6,1)}{let t=this.ringMaterial.uniforms,r=(e.range+e.ringTickLength+1)*2;t.uQuadSize.value=r,t.uRadius.value=e.range,t.uWidth.value=e.ringWidth,t.uGlow.value=e.ringGlow,t.uSoftness.value=e.ringSoftness,t.uFill.value=e.ringFill,t.uTicks.value=Math.max(0,Math.round(e.ringTicks)),t.uTickLength.value=e.ringTickLength,t.uTickWidth.value=e.ringTickWidth,t.uTickSpin.value=e.ringTickSpin,t.uSweep.value=e.ringSweep,t.uSweepSpeed.value=e.ringSweepSpeed,t.uPulse.value=e.ringPulse,t.uHot.value=this.hot,t.uReveal.value=this.ringReveal,t.uOpacity.value=e.ringOpacity*n,t.uColor.value.copy(j(e.colorRing)),t.uColorHot.value.copy(j(e.colorRingHot)),this.ring.position.set(this.pos.x,.03,this.pos.z),this.ring.scale.setScalar(r),this.ring.visible=this.ringReveal>.001}{let r=this.beamMaterial.uniforms;r.uIntensity.value=e.beamIntensity*this.reveal*t.shaderIntensity,r.uEdge.value=e.beamEdge,r.uFalloff.value=e.beamFalloff,r.uNoise.value=e.beamNoise,r.uNoiseScale.value=e.beamNoiseScale,r.uHot.value=this.hot,r.uOpacity.value=n,r.uColor.value.copy(j(e.colorBeam)),r.uColorHot.value.copy(j(e.colorBeamHot)),this.beam.visible=this.reveal>.05;let i=this.spotMaterial.uniforms;i.uIntensity.value=e.spotIntensity*this.reveal*t.shaderIntensity,i.uHot.value=this.hot,i.uOpacity.value=n,i.uColor.value.copy(j(e.colorBeam)),i.uColorHot.value.copy(j(e.colorBeamHot)),this.spot.visible=this.beam.visible}if(this.mark){let r=this.reticleMaterial.uniforms;r.uLock.value=this.lock,r.uIntensity.value=e.reticleGlow*t.glow,r.uOpacity.value=n,r.uColor.value.copy(j(e.colorReticle)),r.uColorLocked.value.copy(j(e.colorLocked)),this.reticle.position.copy(this.aimPoint),this.reticle.quaternion.copy(this.ctx.camera.quaternion),this.reticle.scale.setScalar(e.reticleSize),this.reticle.visible=!0}else this.reticle.visible=!1;{let r=this.tracers.uniforms;this.tracers.setGradient(j(e.colorTracer),j(e.colorTracer),j(e.colorTracerTail),j(e.colorTracerTail)),r.uGravity.value.set(0,0,0),r.uDrag.value=.001,r.uTurbulence.value=0,r.uStretch.value=Math.max(0,(e.tracerLength/Math.max(.01,e.tracerSize)-1)/Math.max(5,e.tracerSpeed)),r.uEndSize.value=1,r.uSizeIn.value=.001,r.uFadeIn.value=0,r.uFadeOut.value=.92,r.uGlow.value=2.4*t.glow,r.uOpacity.value=n}{let r=this.sparks.uniforms;this.sparks.setGradient(j(`#ffffff`),j(e.colorSpark),j(e.colorTracerTail),j(`#3a1a08`)),r.uGravity.value.set(0,-14,0),r.uDrag.value=1.8,r.uTurbulence.value=.15,r.uStretch.value=.09,r.uEndSize.value=.3,r.uFadeOut.value=.5,r.uGlow.value=1.8*t.glow,r.uOpacity.value=n}{let r=this.flashes.uniforms;this.flashes.setGradient(j(`#ffffff`),j(e.colorFlash),j(e.colorTracerTail),j(e.colorTracerTail)),r.uGravity.value.set(0,0,0),r.uDrag.value=1,r.uTurbulence.value=0,r.uEndSize.value=1.6,r.uSizeIn.value=.001,r.uFadeIn.value=0,r.uFadeOut.value=.3,r.uGlow.value=2.2*t.glow,r.uOpacity.value=n}{let e=this.smoke.uniforms;this.smoke.setGradient(j(`#8c8c8c`),j(`#5a5f66`),j(`#3a3e44`),j(`#26292e`)),e.uGravity.value.set(0,.6,0),e.uDrag.value=2.2,e.uTurbulence.value=.4,e.uTurbFrequency.value=1.2,e.uEndSize.value=2.6,e.uFadeIn.value=.1,e.uFadeOut.value=.4,e.uGlow.value=.3,e.uOpacity.value=.35*n}{let e=this.casings.uniforms;this.casings.setGradient(j(`#e8b45a`),j(`#c99a3f`),j(`#a37a2c`),j(`#6b4d18`)),e.uGravity.value.set(0,-14,0),e.uDrag.value=.3,e.uTurbulence.value=0,e.uEndSize.value=1,e.uFadeIn.value=0,e.uFadeOut.value=.9,e.uGlow.value=.35,e.uOpacity.value=n}{let e=this.dust.uniforms;this.dust.setGradient(j(`#6f7580`),j(`#575d67`),j(`#3d434c`),j(`#2a2f36`)),e.uGravity.value.set(0,.25,0),e.uDrag.value=1.4,e.uTurbulence.value=.5,e.uTurbFrequency.value=.8,e.uEndSize.value=2.8,e.uFadeIn.value=.12,e.uFadeOut.value=.35,e.uGlow.value=.25,e.uOpacity.value=.32*n}}_emitters(e,t){let n=T.global,r=I.uTime.value,i=this.root.position.y,a=this.span*this.scaleK,o=t.downwash*(1-E((i-1.2)/8))*this.spin*this.reveal,s=this._downwash.tick(e,o*n.particleCount);for(let e=0;e<s;e++){let e=Math.random()*Hs;Z.position.set(this.pos.x+Math.cos(e)*a*.35,.06,this.pos.z+Math.sin(e)*a*.35),Z.direction.set(Math.cos(e),.12,Math.sin(e)),Z.radius=.15,Z.speed=2,Z.speedVariance=.5,Z.spread=.25,Z.size=t.downwashSize,Z.sizeVariance=.5,Z.life=1.6,Z.lifeVariance=.4,Z.spin=.6,Z.time=r,this.dust.emit(1,Z)}if(this.reveal>.02&&this.reveal<.98){let t=this.bodyMaterial?.userData.droneUniforms.uRevealY.value??this.root.position.y,i=this._printSparks.tick(e,40*n.particleCount);for(let e=0;e<i;e++){let e=Math.random()*Hs,n=Math.sqrt(Math.random())*a*.5;Z.position.set(this.pos.x+Math.cos(e)*n,t,this.pos.z+Math.sin(e)*n),Z.direction.set(0,1,0),Z.radius=.02,Z.speed=.4,Z.speedVariance=.5,Z.spread=.8,Z.size=.09,Z.sizeVariance=.5,Z.life=.35,Z.lifeVariance=.5,Z.spin=4,Z.time=r,this.flashes.emit(1,Z)}}}_puff(e,t,n,r,i,a){let o=I.uTime.value,s=Math.round(t*T.global.particleCount);for(let t=0;t<s;t++){let t=Math.random()*Hs;Z.position.set(e.x+Math.cos(t)*n*.4,.08,e.z+Math.sin(t)*n*.4),Z.direction.set(Math.cos(t),.2,Math.sin(t)),Z.radius=.1,Z.speed=r,Z.speedVariance=.5,Z.spread=.3,Z.size=a,Z.sizeVariance=.5,Z.life=i,Z.lifeVariance=.4,Z.spin=.8,Z.time=o,this.dust.emit(1,Z)}}_spotLightFrame(e,t){this.spotLight&&(Ys.set(this.beamAt.x,.7,this.beamAt.z),this.lightColor.copy(j(t.colorBeam)).lerp(j(t.colorBeamHot),this.hot),this.ctx.lights.set(this.spotLight,Ys,this.lightColor,t.spotLight*this.reveal,t.spotLightRadius,e))}lightShimmer(){return .94+.06*Math.sin(this.age*2.1)}dispose(){super.dispose(),this.bodyMaterial?.dispose(),this.ringMaterial.dispose(),this.beamMaterial.dispose(),this.spotMaterial.dispose(),this.reticleMaterial.dispose(),this.navMaterial?.dispose();for(let e of this.rotors)e.material.dispose()}},$s=Math.PI*2,ec=16,tc=new v,nc=new v,rc=new v,ic=new v,Q=new v,ac=new v,oc=new v,$={position:new v,direction:new v,inherit:null,radius:0,speed:1,speedVariance:.3,spread:.5,size:.2,sizeVariance:.3,life:1,lifeVariance:.3,spin:0,tint:null,time:0},sc=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),cc={flux:Rt,voidslash:Pn,glacial:Ur,shard:Pi,frost:Ia,toxic:wo,phoenix:bs,monowheel:class extends He{constructor(e){super(`monowheel`,e)}get handlesOwnHits(){return!0}get cameraWeight(){return 1}get scaleK(){return this.rig?this.config.size/Math.max(.01,this.rig.height):1}get impactDuration(){return .01}get fadeDuration(){return .01}createShaders(){let e=this.ctx.models?.monowheel??null;if(this.rig=e,this.root=new w,this.root.name=`MonowheelRoot`,this.tilt=new w,this.tilt.name=`MonowheelTilt`,this.frame=new w,this.frame.name=`MonowheelFrame`,this.root.add(this.tilt),this.tilt.add(this.frame),this.group.add(this.root),this.bodyMaterial=null,this.bodyMeshes=[],this.wheelNode=null,this.wheelBase=0,this.height=1.7,this.length=1.9,this.width=1.1,this.sockets=[new v(0,.8,.9)],this.axle=new v(0,.6,0),this.wheelRadius=.6,e){this.height=e.height,this.length=e.length,this.width=e.width,this.sockets=e.sockets,e.wheel&&(this.axle.copy(e.wheel.axle),this.wheelRadius=e.wheel.radius);let t=e.source.clone(!0);t.traverse(e=>{e.isMesh&&(this.bodyMaterial||=Bs(e.material.clone()),e.material=this.bodyMaterial,e.layers.set(M.WORLD),e.castShadow=!1,e.receiveShadow=!1,e.frustumCulled=!1,this.bodyMeshes.push(e))}),this.frame.add(t),e.wheel&&(this.wheelNode=t.getObjectByName(e.wheel.name)??null,this.wheelBase=this.wheelNode?.rotation.x??0)}let t=new ce(1,1);t.rotateX(-Math.PI/2),this.ringMaterial=Cs(),this.ring=new l(t,this.ringMaterial),this.ring.layers.set(M.VFX),this.ring.renderOrder=6,this.ring.frustumCulled=!1,this.group.add(this.ring),this.beamMaterial=As(),this.beam=new l(Ds(48),this.beamMaterial),this.beam.layers.set(M.VFX),this.beam.renderOrder=9,this.beam.frustumCulled=!1,this.group.add(this.beam),this.spotMaterial=Es(),this.spot=new l(t,this.spotMaterial),this.spot.layers.set(M.VFX),this.spot.renderOrder=7,this.spot.frustumCulled=!1,this.group.add(this.spot),this.reticleMaterial=Ns(),this.reticle=new l(new ce(1,1),this.reticleMaterial),this.reticle.layers.set(M.VFX),this.reticle.renderOrder=14,this.reticle.frustumCulled=!1,this.reticle.visible=!1,this.group.add(this.reticle),this.state=Y.DEPLOY,this.stateTime=0,this.pos=new v,this.speed=0,this.yaw=0,this.yawRate=0,this.pitch=0,this.roll=0,this.kick=0,this.kickVel=0,this.wheelAngle=0,this.reveal=0,this.ringReveal=0,this.hot=0,this.steer=new re,this.firing=!1,this.mark=null,this.lock=0,this.retargetTimer=0,this.burst=null,this.socketIndex=0,this.aimPoint=new v,this.beamTarget=new v,this.beamAt=new v,this.lightAt=new v,this.spotLight=null,this.shadowsOn=!1,this._targets=[],this.targetsInRange=0,this._pending=[];for(let e=0;e<ec;e++)this._pending.push({live:!1,at:0,dummy:null,dirX:0,dirZ:1,point:new v});this._treadDust=new z(20),this._printSparks=new z(30)}createParticles(){let e=this.ctx.particles;this.tracers=e.get(`botTracer`,{capacity:256,shape:R.STREAK,additive:!0,stretch:!0,softFade:.05}),this.sparks=e.get(`botSpark`,{capacity:512,shape:R.STREAK,additive:!0,stretch:!0,softFade:.1}),this.flashes=e.get(`botFlash`,{capacity:64,shape:R.GLINT,additive:!0}),this.muzzle=e.get(`botMuzzle`,{capacity:128,shape:R.STREAK,additive:!0,stretch:!0,softFade:.05}),this.smoke=e.get(`botSmoke`,{capacity:256,shape:R.SMOKE,additive:!1,curl:!0,softFade:.5}),this.casings=e.get(`botCasing`,{capacity:128,shape:R.CHIP,additive:!1,lit:!0,softFade:.05}),this.dust=e.get(`botDust`,{capacity:400,shape:R.SMOKE,additive:!1,curl:!0,softFade:.9})}get isOnStation(){return this.isActive&&this.state===Y.STATION}get targets(){return this._targets}setSteer(e,t){let n=Math.hypot(e,t),r=n>1?1/n:1;this.steer.set(e*r,t*r)}steerFromStick(e,t){let n=this.config,r=Math.hypot(e,t);if(r<1e-4)return this.setSteer(0,0);let i=o.clamp(n.stickDeadZone,0,.9),a=E((r-i)/(1-i))**+Math.max(.2,n.stickExpo);this.setSteer(e/r*a,t/r*a)}steerFromPointer(e){let t=this.config,n=Math.hypot(e.x,e.y);if(n<1e-4)return this.setSteer(0,0);let r=o.clamp(t.handDeadZone,0,.95),i=Math.max(r+.02,t.handFullRange),a=E((n-r)/(i-r))**+Math.max(.2,t.stickExpo);this.setSteer(e.x/n*a,e.y/n*a)}setFiring(e){this.firing=!!e&&this.state===Y.STATION}recall(){!this.isActive||this.state===Y.RECALL||(this.state=Y.RECALL,this.stateTime=0,this.firing=!1,this.mark=null,this.burst=null,this.lock=0,this.steer.set(0,0),this._castShadows(!1))}onSpawn(){let e=this.config;this.state=Y.DEPLOY,this.stateTime=0,this.pos.copy(this.origin).addScaledVector(this.direction,Math.max(0,e.deployDistance)),this.pos.y=0,this.speed=0,this.yaw=Math.atan2(this.direction.x,this.direction.z),this.yawRate=0,this.pitch=0,this.roll=0,this.kick=0,this.kickVel=0,this.wheelAngle=0,this.reveal=0,this.ringReveal=0,this.hot=0,this.steer.set(0,0),this.firing=!1,this.mark=null,this.lock=0,this.retargetTimer=0,this.burst=null,this.socketIndex=0,this.targetsInRange=0;for(let e of this._pending)e.live=!1;this._treadDust.reset(),this._printSparks.reset(),this.beamTarget.copy(this.pos).addScaledVector(this.direction,e.headlightReach),this.beamAt.copy(this.beamTarget),this.spotLight=this.ctx.lights.acquire(),this._castShadows(!1),this.root.position.copy(this.pos),this.root.rotation.set(0,this.yaw,0),this.tilt.rotation.set(0,0,0),this.reticle.visible=!1,this.position.copy(this.pos),this._placeFrame();let t=T.global,n=this.length*this.scaleK;this.ctx.decals.spawn(ci.DUSTRING,this.pos,{radius:n*1.1,life:1.6,intensity:.6,growth:.6,colorA:j(`#8a919c`),colorB:j(`#454b55`)}),this._puff(this.pos,30,n*.45,2.8,1.8,e.treadDustSize*1.3),this.ctx.shake.add(e.deployShake*t.cameraShake,2.2,18)}onDestroy(){this.ctx.lights.release(this.spotLight),this.spotLight=null,this.reticle.visible=!1,this.firing=!1,this.mark=null,this.burst=null,this.steer.set(0,0);for(let e of this._pending)e.live=!1;this._castShadows(!1)}_castShadows(e){if(this.shadowsOn!==e){this.shadowsOn=e;for(let t of this.bodyMeshes)t.castShadow=e}}update(e){if(!this.isActive)return;this.age+=e;let t=this.config;switch(this.state){case Y.DEPLOY:this._deploy(e,t);break;case Y.STATION:this._drive(e,t);break;case Y.RECALL:this._recall(e,t);break;default:break}this._animate(e,t),this.state===Y.STATION&&this._hunt(e,t),this._landRounds(t),this._aimBeam(e,t),this._dress(t),this._emitters(e,t),this._bodyLight(e,t),this._spotLightFrame(e,t)}_deploy(e,t){this.stateTime+=e;let n=E(this.stateTime/Math.max(.05,t.deployTime));this.reveal=n,this.ringReveal=A.outBack(E((n-.45)/.55)),n>=1&&(this.state=Y.STATION,this.stateTime=0,this.reveal=1,this.ringReveal=1,this._castShadows(!0))}_recall(e,t){this.stateTime+=e;let n=E(this.stateTime/Math.max(.05,t.recallTime));this.speed=D(this.speed,0,.01,e),this._roll(this.speed*e),this.pos.x+=Math.sin(this.yaw)*this.speed*e,this.pos.z+=Math.cos(this.yaw)*this.speed*e,this.yawRate=D(this.yawRate,0,.01,e),this.reveal=1-n,this.ringReveal=1-A.inQuad(E(n/.5)),this.hot=D(this.hot,0,.02,e),n>=1&&(this.phase=N.DONE,this.reveal=0)}_drive(e,t){let n=this.ctx.camera;tc.setFromMatrixColumn(n.matrix,0),tc.y=0,tc.lengthSq()<1e-6&&tc.set(1,0,0),tc.normalize();let r=this.steer.x,i=this.steer.y;nc.set(tc.x*r+tc.z*i,0,tc.z*r-tc.x*i);let a=Math.min(1,nc.length()),s=Math.sin(this.yaw),c=Math.cos(this.yaw),l=this.yaw,u=0,d=t.turnRate;if(this.mark)l=Math.atan2(this.aimPoint.x-this.pos.x,this.aimPoint.z-this.pos.z),d=t.aimTurnRate,u=a>.001?nc.x*s+nc.z*c:0;else if(a>.02){l=Math.atan2(nc.x,nc.z);let e=sc(this.yaw,l);u=a*Math.max(0,Math.cos(e))}let f=this.yaw;this.yaw+=sc(this.yaw,l)*(1-d**+e);let p=e>1e-5?sc(f,this.yaw)/e:0;this.yawRate=D(this.yawRate,o.clamp(p,-8,8),.02,e),this.speed=D(this.speed,u*t.maxSpeed,t.acceleration,e);let m=Math.sin(this.yaw),h=Math.cos(this.yaw),g=this.speed*e;this.pos.x+=m*g,this.pos.z+=h*g,ac.set(this.pos.x-this.origin.x,0,this.pos.z-this.origin.z);let _=Math.max(1,t.leash),v=ac.length();if(v>_){ac.multiplyScalar(1/v),this.pos.x=this.origin.x+ac.x*_,this.pos.z=this.origin.z+ac.z*_;let e=m*ac.x+h*ac.z;e*this.speed>0&&(this.speed*=1-Math.abs(e))}this._roll(g)}_roll(e){let t=Math.max(.01,this.wheelRadius*this.scaleK);this.wheelAngle+=e/t}_hunt(e,t){let n=this.ctx.dummies?.findTargets?.(this.pos.x,this.pos.z,t.range,this._targets)??this._targets;if(this.targetsInRange=n.length,this.hot=D(this.hot,+!!this.firing,.015,e),!this.firing){this.mark=null,this.burst=null,this.lock=Math.max(0,this.lock-e*4),this.retargetTimer=t.retarget;return}if(this.mark&&!this.mark.alive&&(this.mark=null,this.burst=null,this.lock=0),!this.mark&&(this.retargetTimer+=e,this.retargetTimer<t.retarget||(this.mark=n.length?n[0]:null,this.lock=0,!this.mark)))return;this._aimAt(this.aimPoint,this.mark,t);let r=Math.atan2(this.aimPoint.x-this.pos.x,this.aimPoint.z-this.pos.z);if(Math.abs(sc(this.yaw,r))<t.lockCone?this.lock=Math.min(1,this.lock+e/Math.max(.02,t.lockTime)):this.lock=Math.max(0,this.lock-e*2),this.lock<1)return;this.burst||={fired:0,timer:0};let i=this.burst;i.timer+=e;let a=Math.max(1,Math.round(t.rounds)),o=Math.max(.01,t.burstTime)/a;for(;i.fired<a&&i.timer>=i.fired*o;)this._fireRound(this.mark,t),i.fired+=1;i.fired>=a&&i.timer>=t.burstTime&&(this.burst=null,this.mark=null,this.lock=0,this.retargetTimer=0)}_aimAt(e,t,n){return e.set(t.position.x,T.dummies.height*E(n.aimHeight),t.position.z)}_fireRound(e,t){let n=T.global,r=I.uTime.value,i=this.socketIndex;this.socketIndex=(this.socketIndex+1)%this.sockets.length,this._muzzle(rc,i),this._aimAt(ic,e,t),Q.copy(ic).sub(rc);let a=Math.max(.2,Q.length());Q.multiplyScalar(1/a);let o=t.spread*n.randomness;Q.x+=(Math.random()-.5)*2*o,Q.y+=(Math.random()-.5)*2*o,Q.z+=(Math.random()-.5)*2*o,Q.normalize();let s=Math.max(.1,a-T.dummies.bodyRadius),c=Math.max(5,t.tracerSpeed),l=s/(c*n.particleSpeed);if($.position.copy(rc),$.direction.copy(Q),$.radius=0,$.speed=c,$.speedVariance=0,$.spread=0,$.size=t.tracerSize,$.sizeVariance=.1,$.life=l,$.lifeVariance=0,$.spin=0,$.time=r,this.tracers.emit(1,$),$.speed=0,$.size=t.muzzleSize,$.sizeVariance=.25,$.life=.07,$.lifeVariance=.3,$.spin=6,this.flashes.emit(1,$),$.direction.copy(Q),$.radius=.02,$.speed=t.muzzleLength/.06,$.speedVariance=.35,$.spread=.22,$.size=t.muzzleSize*.28,$.sizeVariance=.4,$.life=.08,$.lifeVariance=.35,$.spin=0,this.muzzle.emit(Math.max(0,Math.round(t.muzzleStreaks)),$),$.radius=0,$.speed=1.6,$.speedVariance=.4,$.spread=.35,$.size=.22,$.sizeVariance=.4,$.life=.7,$.lifeVariance=.3,$.spin=1.5,this.smoke.emit(2,$),t.casings){let e=this.sockets[i].x>=0?1:-1;oc.set(Math.cos(this.yaw)*e,.9,-Math.sin(this.yaw)*e).normalize(),$.direction.copy(oc),$.speed=2.6,$.speedVariance=.35,$.spread=.3,$.size=.05,$.sizeVariance=.2,$.life=1.6,$.lifeVariance=.2,$.spin=14,this.casings.emit(1,$)}let u=this._pending.find(e=>!e.live)??this._pending[0];u.live=!0,u.at=this.age+l,u.dummy=e;let d=Math.hypot(Q.x,Q.z);u.dirX=d>1e-4?Q.x/d:Math.sin(this.yaw),u.dirZ=d>1e-4?Q.z/d:Math.cos(this.yaw),u.point.copy(rc).addScaledVector(Q,s),this.kickVel-=t.recoil*30,this.lightBoost=Math.max(this.lightBoost,t.muzzleLight*n.explosionIntensity),this.ctx.shake.add(t.fireShake*n.explosionIntensity*n.cameraShake,5,30),t.fireFlash>0&&this.ctx.flash.trigger(j(t.colorFlash),t.fireFlash*n.explosionIntensity)}_landRounds(e){let t=T.global,n=I.uTime.value;for(let r of this._pending){if(!r.live||this.age<r.at)continue;r.live=!1;let i=r.dummy;r.dummy=null;let a=r.point;$.position.copy(a),$.direction.set(-r.dirX,1.1,-r.dirZ).normalize(),$.radius=.08,$.speed=5.5,$.speedVariance=.5,$.spread=.85,$.size=.05,$.sizeVariance=.5,$.life=.4,$.lifeVariance=.5,$.spin=0,$.time=n,this.sparks.emit(Math.max(0,Math.round(e.impactSparks*t.particleCount)),$),$.speed=0,$.size=.35,$.life=.08,this.flashes.emit(1,$),$.direction.set(0,1,0),$.speed=.8,$.spread=.9,$.size=.3,$.life=.9,this.smoke.emit(3,$),!(!i||!i.alive)&&i.kill(r.dirX,r.dirZ,e.hit)&&(this.ctx.bursts.spawn(fi.AIR,a,{radius:.12,endRadius:1.1,life:.3,intensity:1.2*t.explosionIntensity,opacity:.6,displace:.2}),e.scorch&&(ac.set(i.position.x,0,i.position.z),this.ctx.decals.spawn(ci.SCORCH,ac,{radius:.6,life:3,intensity:.5,colorA:j(e.colorSpark)})),this.ctx.shake.add(e.fireShake*1.5*t.explosionIntensity*t.cameraShake,3,22))}}_muzzle(e,t=0){return e.copy(this.sockets[t%this.sockets.length]),this.frame.localToWorld(e)}_nose(e){e.set(0,0,0);for(let t of this.sockets)e.add(t);return e.multiplyScalar(1/this.sockets.length),this.frame.localToWorld(e)}_animate(e,t){let n=this.age,r=Math.max(.1,t.maxSpeed),i=this.speed/r,a=i*t.lean,o=-this.yawRate*i*t.bankIntoTurns;this.pitch=D(this.pitch,a,t.leanRate,e),this.roll=D(this.roll,o,t.leanRate,e),this.kickVel+=(-this.kick*220-this.kickVel*16)*e,this.kick+=this.kickVel*e;let s=t.wobble*this.reveal,c=(Math.sin(n*t.wobbleSpeed*1.31+1.7)+.5*Math.sin(n*t.wobbleSpeed*2.9))*s,l=(Math.sin(n*t.wobbleSpeed*.93)+.5*Math.sin(n*t.wobbleSpeed*2.3+.8))*s;this.root.position.copy(this.pos),this.root.rotation.set(0,this.yaw,0),this.tilt.rotation.set(this.pitch+this.kick+c,0,this.roll+l),this._placeFrame(),this.position.copy(this.root.position),this.wheelNode&&(this.wheelNode.rotation.x=this.wheelBase+this.wheelAngle),this.root.updateMatrixWorld(!0)}_placeFrame(){let e=this.scaleK;this.tilt.position.set(0,this.axle.y*e,0),this.frame.position.set(0,-this.axle.y,0),this.frame.scale.setScalar(e)}_aimBeam(e,t){if(this.mark)this.beamTarget.set(this.mark.position.x,0,this.mark.position.z);else{let e=Math.max(.5,t.headlightReach);this.beamTarget.set(this.pos.x+Math.sin(this.yaw)*e,0,this.pos.z+Math.cos(this.yaw)*e)}let n=this.mark?t.beamSwing:t.beamSwing*8;this.beamAt.x=D(this.beamAt.x,this.beamTarget.x,n,e),this.beamAt.z=D(this.beamAt.z,this.beamTarget.z,n,e),this.beamAt.y=0,this._nose(ac),Q.copy(this.beamAt).sub(ac);let r=Math.max(.2,Q.length());Q.multiplyScalar(1/r);let i=Math.tan(o.degToRad(Math.max(1,t.beamAngle)))*r;this.beam.position.copy(ac),this.beam.quaternion.setFromUnitVectors(Vs,Q),this.beam.scale.set(i,i,r),this.spot.position.set(this.beamAt.x,.025,this.beamAt.z),this.spot.scale.setScalar(i*2.4)}_dress(e){let t=T.global,n=t.opacity;if(this.bodyMaterial){let n=this.bodyMaterial.userData.droneUniforms,r=this.height*this.scaleK;n.uRevealY.value=-.05+(r+.3)*this.reveal,n.uRevealWidth.value=Math.max(.005,e.revealWidth),n.uRevealColor.value.copy(j(e.revealColor)),n.uRevealGlow.value=e.revealGlow*t.glow,n.uRimColor.value.copy(j(e.rimColor)),n.uRimStrength.value=e.rimStrength*t.fresnel,n.uRimPower.value=e.rimPower}{let t=this.ringMaterial.uniforms,r=(e.range+e.ringTickLength+1)*2;t.uQuadSize.value=r,t.uRadius.value=e.range,t.uWidth.value=e.ringWidth,t.uGlow.value=e.ringGlow,t.uSoftness.value=e.ringSoftness,t.uFill.value=e.ringFill,t.uTicks.value=Math.max(0,Math.round(e.ringTicks)),t.uTickLength.value=e.ringTickLength,t.uTickWidth.value=e.ringTickWidth,t.uTickSpin.value=e.ringTickSpin,t.uSweep.value=e.ringSweep,t.uSweepSpeed.value=e.ringSweepSpeed,t.uPulse.value=e.ringPulse,t.uHot.value=this.hot,t.uReveal.value=this.ringReveal,t.uOpacity.value=e.ringOpacity*n,t.uColor.value.copy(j(e.colorRing)),t.uColorHot.value.copy(j(e.colorRingHot)),this.ring.position.set(this.pos.x,.03,this.pos.z),this.ring.scale.setScalar(r),this.ring.visible=this.ringReveal>.001}{let r=this.beamMaterial.uniforms;r.uIntensity.value=e.beamIntensity*this.reveal*t.shaderIntensity,r.uEdge.value=e.beamEdge,r.uFalloff.value=e.beamFalloff,r.uNoise.value=e.beamNoise,r.uNoiseScale.value=e.beamNoiseScale,r.uHot.value=this.hot,r.uOpacity.value=n,r.uColor.value.copy(j(e.colorBeam)),r.uColorHot.value.copy(j(e.colorBeamHot)),this.beam.visible=this.reveal>.05&&e.beamIntensity>0;let i=this.spotMaterial.uniforms;i.uIntensity.value=e.spotIntensity*this.reveal*t.shaderIntensity,i.uHot.value=this.hot,i.uOpacity.value=n,i.uColor.value.copy(j(e.colorBeam)),i.uColorHot.value.copy(j(e.colorBeamHot)),this.spot.visible=this.reveal>.05&&e.spotIntensity>0}if(this.mark){let r=this.reticleMaterial.uniforms;r.uLock.value=this.lock,r.uIntensity.value=e.reticleGlow*t.glow,r.uOpacity.value=n,r.uColor.value.copy(j(e.colorReticle)),r.uColorLocked.value.copy(j(e.colorLocked)),this.reticle.position.copy(this.aimPoint),this.reticle.quaternion.copy(this.ctx.camera.quaternion),this.reticle.scale.setScalar(e.reticleSize),this.reticle.visible=!0}else this.reticle.visible=!1;{let r=this.tracers.uniforms;this.tracers.setGradient(j(e.colorTracer),j(e.colorTracer),j(e.colorTracerTail),j(e.colorTracerTail)),r.uGravity.value.set(0,0,0),r.uDrag.value=.001,r.uTurbulence.value=0,r.uStretch.value=Math.max(0,(e.tracerLength/Math.max(.01,e.tracerSize)-1)/Math.max(5,e.tracerSpeed)),r.uEndSize.value=1,r.uSizeIn.value=.001,r.uFadeIn.value=0,r.uFadeOut.value=.92,r.uGlow.value=2.4*t.glow,r.uOpacity.value=n}{let r=this.sparks.uniforms;this.sparks.setGradient(j(`#ffffff`),j(e.colorSpark),j(e.colorTracerTail),j(`#3a1a08`)),r.uGravity.value.set(0,-14,0),r.uDrag.value=1.8,r.uTurbulence.value=.15,r.uStretch.value=.09,r.uEndSize.value=.3,r.uFadeOut.value=.5,r.uGlow.value=1.8*t.glow,r.uOpacity.value=n}{let r=this.flashes.uniforms;this.flashes.setGradient(j(`#ffffff`),j(e.colorFlash),j(e.colorTracerTail),j(e.colorTracerTail)),r.uGravity.value.set(0,0,0),r.uDrag.value=1,r.uTurbulence.value=0,r.uEndSize.value=1.6,r.uSizeIn.value=.001,r.uFadeIn.value=0,r.uFadeOut.value=.3,r.uGlow.value=2.2*t.glow,r.uOpacity.value=n}{let r=this.muzzle.uniforms;this.muzzle.setGradient(j(`#ffffff`),j(e.colorFlash),j(e.colorTracerTail),j(`#5a2408`)),r.uGravity.value.set(0,0,0),r.uDrag.value=9,r.uTurbulence.value=0,r.uStretch.value=.06,r.uEndSize.value=1.8,r.uSizeIn.value=.001,r.uFadeIn.value=0,r.uFadeOut.value=.5,r.uGlow.value=2.6*t.glow,r.uOpacity.value=n}{let e=this.smoke.uniforms;this.smoke.setGradient(j(`#8c8c8c`),j(`#5a5f66`),j(`#3a3e44`),j(`#26292e`)),e.uGravity.value.set(0,.6,0),e.uDrag.value=2.2,e.uTurbulence.value=.4,e.uTurbFrequency.value=1.2,e.uEndSize.value=2.6,e.uFadeIn.value=.1,e.uFadeOut.value=.4,e.uGlow.value=.3,e.uOpacity.value=.35*n}{let e=this.casings.uniforms;this.casings.setGradient(j(`#e8b45a`),j(`#c99a3f`),j(`#a37a2c`),j(`#6b4d18`)),e.uGravity.value.set(0,-14,0),e.uDrag.value=.3,e.uTurbulence.value=0,e.uEndSize.value=1,e.uFadeIn.value=0,e.uFadeOut.value=.9,e.uGlow.value=.35,e.uOpacity.value=n}{let e=this.dust.uniforms;this.dust.setGradient(j(`#6f7580`),j(`#575d67`),j(`#3d434c`),j(`#2a2f36`)),e.uGravity.value.set(0,.25,0),e.uDrag.value=1.4,e.uTurbulence.value=.5,e.uTurbFrequency.value=.8,e.uEndSize.value=2.8,e.uFadeIn.value=.12,e.uFadeOut.value=.35,e.uGlow.value=.25,e.uOpacity.value=.32*n}}_emitters(e,t){let n=T.global,r=I.uTime.value,i=Math.max(.1,t.maxSpeed),a=Math.abs(this.speed)/i,o=Math.min(1,Math.abs(this.yawRate)*.25),s=t.treadDust*(a+o*.5)*this.reveal,c=this._treadDust.tick(e,s*n.particleCount),l=this.speed>=0?-1:1,u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=this.width*this.scaleK*.2;for(let e=0;e<c;e++){let e=(Math.random()-.5)*2*f;$.position.set(this.pos.x+u*l*.2+Math.cos(this.yaw)*e,.05,this.pos.z+d*l*.2-Math.sin(this.yaw)*e),$.direction.set(u*l,.35,d*l),$.radius=.08,$.speed=1.2+a*1.8,$.speedVariance=.5,$.spread=.4,$.size=t.treadDustSize,$.sizeVariance=.5,$.life=1.4,$.lifeVariance=.4,$.spin=.6,$.time=r,this.dust.emit(1,$)}if(this.reveal>.02&&this.reveal<.98){let t=this.bodyMaterial?.userData.droneUniforms.uRevealY.value??this.root.position.y,i=this._printSparks.tick(e,40*n.particleCount),a=this.length*this.scaleK;for(let e=0;e<i;e++){let e=Math.random()*$s,n=Math.sqrt(Math.random())*a*.4;$.position.set(this.pos.x+Math.cos(e)*n,t,this.pos.z+Math.sin(e)*n),$.direction.set(0,1,0),$.radius=.02,$.speed=.4,$.speedVariance=.5,$.spread=.8,$.size=.09,$.sizeVariance=.5,$.life=.35,$.lifeVariance=.5,$.spin=4,$.time=r,this.flashes.emit(1,$)}}}_puff(e,t,n,r,i,a){let o=I.uTime.value,s=Math.round(t*T.global.particleCount);for(let t=0;t<s;t++){let t=Math.random()*$s;$.position.set(e.x+Math.cos(t)*n*.4,.08,e.z+Math.sin(t)*n*.4),$.direction.set(Math.cos(t),.2,Math.sin(t)),$.radius=.1,$.speed=r,$.speedVariance=.5,$.spread=.3,$.size=a,$.sizeVariance=.5,$.life=i,$.lifeVariance=.4,$.spin=.8,$.time=o,this.dust.emit(1,$)}}_bodyLight(e,t){this.light&&(this._nose(this.lightAt),this.lightColor.copy(j(t.lightColor)),this.ctx.lights.set(this.light,this.lightAt,this.lightColor,t.lightIntensity*this.reveal*this.lightShimmer()+this.lightBoost,t.lightRadius*(1+this.lightBoost*.02),e),this.lightBoost=Math.max(0,this.lightBoost-this.lightBoost*4.5*e-.5*e))}_spotLightFrame(e,t){this.spotLight&&(ac.set(this.beamAt.x,.7,this.beamAt.z),this.lightColor.copy(j(t.colorBeam)).lerp(j(t.colorBeamHot),this.hot),this.ctx.lights.set(this.spotLight,ac,this.lightColor,t.spotLight*this.reveal,t.spotLightRadius,e))}lightShimmer(){return .94+.06*Math.sin(this.age*2.1)}dispose(){super.dispose(),this.bodyMaterial?.dispose(),this.ringMaterial.dispose(),this.beamMaterial.dispose(),this.spotMaterial.dispose(),this.reticleMaterial.dispose()}},drone:Qs},lc=4,uc=class{constructor(e){this.ctx=e,this.active=[],this.selected=ke[0],this.pools=new Map;for(let[e,t]of Object.entries(cc))this.pools.set(e,new si(()=>{let e=new t(this.ctx);return this.ctx.scene.add(e.group),e.group.visible=!1,e}))}select(e){cc[e]&&(this.selected=e)}get elements(){return ke.filter(e=>cc[e])}prewarm(e){let t=this.pools.get(e);if(!t)return null;let n=t.acquire();return t.release(n),n}cast(e,t,n,r=this.selected){if(!cc[r])return null;if(this.active.length>=lc){let e=this.active.shift();e.destroy(),this.pools.get(e.element).release(e)}let i=this.pools.get(r).acquire();return i.spawn(e,t,n),this.active.push(i),i}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.update(e),n.isFinished&&(this.active.splice(t,1),n.destroy(),this.pools.get(n.element).release(n))}}clear(){for(let e of this.active)e.destroy(),this.pools.get(e.element).release(e);this.active.length=0}get focus(){for(let e=this.active.length-1;e>=0;e--)if(this.active[e].isActive)return this.active[e];return null}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.dispose());this.pools.clear()}},dc=class{constructor(){this._listeners=new Map}on(e,t){return this._listeners.has(e)||this._listeners.set(e,new Set),this._listeners.get(e).add(t),()=>this.off(e,t)}off(e,t){this._listeners.get(e)?.delete(t)}emit(e,...t){let n=this._listeners.get(e);if(n)for(let e of n)e(...t)}clear(){this._listeners.clear()}},fc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,pc=`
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

  ${P}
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
`,mc=class{constructor(){this.geometry=new ce(1,1,1,1).rotateX(-Math.PI/2).translate(0,0,.5),this.material=new h({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({uQuadLength:{value:10},uQuadWidth:{value:6},uQuadBack:{value:1},uLength:{value:8},uStart:{value:.9},uShaftWidth:{value:.42},uHeadLength:{value:2.6},uHeadWidth:{value:1.35},uRound:{value:.12},uEdge:{value:.09},uEdgeGlow:{value:2.6},uSoftness:{value:.06},uFill:{value:.3},uFillFalloff:{value:1.1},uStripes:{value:.55},uStripeSharp:{value:.62},uStripeDepth:{value:.55},uScrollSpeed:{value:2.4},uPulse:{value:.28},uPulseSpeed:{value:2.2},uNoise:{value:.45},uNoiseScale:{value:1.6},uNoiseSpeed:{value:.35},uCrystals:{value:.55},uCrystalScale:{value:2.4},uBaseRing:{value:.62},uBaseRingWidth:{value:.06},uTipGlyph:{value:.9},uTipGlyphSize:{value:1.15},uTipSpin:{value:.45},uRangeArc:{value:.55},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new _(.92,.98,1)},uColorEdge:{value:new _(.24,.7,1)},uColorInvalid:{value:new _(1,.41,.36)}}),vertexShader:fc,fragmentShader:pc}),this.mesh=new l(this.geometry,this.material),this.mesh.name=`AimIndicator`,this.mesh.layers.set(M.VFX),this.mesh.renderOrder=5,this.mesh.frustumCulled=!1,this.mesh.visible=!1}get object3D(){return this.mesh}update(e,t,n,r,i){let a=T.aim,o=this.material.uniforms,s=Math.max(a.baseRing,.2)+.4,c=n+Math.max(a.tipGlyphSize,.3)+.5,l=Math.max(a.headWidth,a.shaftWidth,a.baseRing,a.tipGlyphSize)+a.edge+a.round+.5,u=s+c,d=l*2;o.uQuadLength.value=u,o.uQuadWidth.value=d,o.uQuadBack.value=s,o.uLength.value=n,o.uStart.value=a.startOffset,o.uShaftWidth.value=a.shaftWidth,o.uHeadLength.value=a.headLength,o.uHeadWidth.value=a.headWidth,o.uRound.value=a.round,o.uEdge.value=a.edge,o.uEdgeGlow.value=a.edgeGlow,o.uSoftness.value=a.softness,o.uFill.value=a.fill,o.uFillFalloff.value=a.fillFalloff,o.uStripes.value=a.stripes,o.uStripeSharp.value=a.stripeSharp,o.uStripeDepth.value=a.stripeDepth,o.uScrollSpeed.value=a.scrollSpeed,o.uPulse.value=a.pulse,o.uPulseSpeed.value=a.pulseSpeed,o.uNoise.value=a.noise,o.uNoiseScale.value=a.noiseScale,o.uNoiseSpeed.value=a.noiseSpeed,o.uCrystals.value=a.crystals,o.uCrystalScale.value=a.crystalScale,o.uBaseRing.value=a.baseRing,o.uBaseRingWidth.value=a.baseRingWidth,o.uTipGlyph.value=a.tipGlyph,o.uTipGlyphSize.value=a.tipGlyphSize,o.uTipSpin.value=a.tipSpin,o.uRangeArc.value=a.rangeArc,o.uReveal.value=r,o.uInvalid.value=+!i,o.uOpacity.value=a.opacity*T.global.opacity,o.uColorCore.value.copy(j(a.colorCore)),o.uColorEdge.value.copy(j(a.colorEdge)),o.uColorInvalid.value.copy(j(a.colorInvalid)),this.mesh.position.set(e.x-Math.sin(t)*s,a.height,e.z-Math.cos(t)*s),this.mesh.rotation.set(0,t,0),this.mesh.scale.set(d,1,u)}setVisible(e){this.mesh.visible=e}dispose(){this.geometry.dispose(),this.material.dispose()}},hc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,gc=`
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

  ${P}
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
`,_c=`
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
`,vc=`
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
`,yc=class{constructor(){this.group=new w,this.group.name=`ZoneIndicator`,this.group.matrixAutoUpdate=!1,this.discGeometry=new ce(1,1,1,1).rotateX(-Math.PI/2),this.discMaterial=new h({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({uQuadSize:{value:12},uRadius:{value:4.4},uBoundary:{value:.34},uBias:{value:.35},uBoundaryGlow:{value:2.4},uLiner:{value:.05},uSoftness:{value:.05},uFill:{value:.18},uFillFalloff:{value:1.5},uRings:{value:2},uRingWidth:{value:.05},uRingSpeed:{value:.35},uCrawl:{value:.6},uCrawlScale:{value:1.3},uCrawlSpeed:{value:.45},uNoise:{value:.4},uNoiseScale:{value:1.2},uTicks:{value:24},uTickLength:{value:.42},uTickWidth:{value:.2},uTickSpin:{value:.06},uSweep:{value:.55},uSweepSpeed:{value:.4},uCore:{value:.85},uCoreSize:{value:.4},uCrosshair:{value:.5},uCrosshairLength:{value:1.1},uPulse:{value:.22},uPulseSpeed:{value:2},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new _(.92,.97,1)},uColorEdge:{value:new _(.49,.42,1)},uColorInvalid:{value:new _(1,.41,.36)}}),vertexShader:hc,fragmentShader:gc}),this.disc=new l(this.discGeometry,this.discMaterial),this.disc.name=`ZoneFootprint`,this.disc.layers.set(M.VFX),this.disc.renderOrder=5,this.disc.frustumCulled=!1,this.reachGeometry=Ye(T.zone.reachSegments+1,1),this.reachMaterial=new h({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:L({uCentre:{value:new v},uRadius:{value:20},uWidth:{value:.05},uSpin:{value:.03},uDashes:{value:64},uDashGap:{value:.42},uLead:{value:0},uLeadStrength:{value:.9},uIntensity:{value:.7},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new _(.92,.97,1)},uColorEdge:{value:new _(.49,.42,1)},uColorInvalid:{value:new _(1,.41,.36)}}),vertexShader:_c,fragmentShader:vc}),this.reach=new l(this.reachGeometry,this.reachMaterial),this.reach.name=`ZoneReachRing`,this.reach.layers.set(M.VFX),this.reach.renderOrder=5,this.reach.frustumCulled=!1,this.group.add(this.disc,this.reach),this.group.visible=!1}get object3D(){return this.group}update(e,t,n,r,i,a,o){let s=T.zone,c=s.opacity*T.global.opacity,l=+!o,u=E(a),d=Math.sin(Math.PI*u**1.7),f=r*A.outCubic(u)*(1+(s.snap-1)*d),p=(r*Math.max(1,s.snap)+s.boundary+.6)*2,m=this.discMaterial.uniforms;m.uQuadSize.value=p,m.uRadius.value=Math.max(.05,f),m.uBoundary.value=s.boundary,m.uBias.value=s.boundaryBias,m.uBoundaryGlow.value=s.boundaryGlow,m.uLiner.value=s.liner,m.uSoftness.value=s.softness,m.uFill.value=s.fill,m.uFillFalloff.value=s.fillFalloff,m.uRings.value=s.rings,m.uRingWidth.value=s.ringWidth,m.uRingSpeed.value=s.ringSpeed,m.uCrawl.value=s.crawl,m.uCrawlScale.value=s.crawlScale,m.uCrawlSpeed.value=s.crawlSpeed,m.uNoise.value=s.noise,m.uNoiseScale.value=s.noiseScale,m.uTicks.value=Math.max(0,Math.round(s.ticks)),m.uTickLength.value=s.tickLength,m.uTickWidth.value=s.tickWidth,m.uTickSpin.value=s.tickSpin,m.uSweep.value=s.sweep,m.uSweepSpeed.value=s.sweepSpeed,m.uCore.value=s.core,m.uCoreSize.value=s.coreSize,m.uCrosshair.value=s.crosshair,m.uCrosshairLength.value=s.crosshairLength,m.uPulse.value=s.pulse,m.uPulseSpeed.value=s.pulseSpeed,m.uReveal.value=u,m.uInvalid.value=l,m.uOpacity.value=c,m.uColorCore.value.copy(j(s.colorCore)),m.uColorEdge.value.copy(j(s.colorEdge)),m.uColorInvalid.value.copy(j(s.colorInvalid)),this.disc.position.set(e.x+Math.sin(t)*n,s.height,e.z+Math.cos(t)*n),this.disc.rotation.set(0,t,0),this.disc.scale.set(p,1,p);let h=this.reachMaterial.uniforms;h.uCentre.value.set(e.x,s.height,e.z),h.uRadius.value=Math.max(.2,i),h.uWidth.value=s.reachWidth,h.uSpin.value=s.reachSpin,h.uDashes.value=Math.max(0,Math.round(s.reachDashes)),h.uDashGap.value=s.reachDashGap,h.uLead.value=(t/(Math.PI*2)%1+1)%1,h.uLeadStrength.value=s.reachLead,h.uIntensity.value=s.reach,h.uReveal.value=u,h.uInvalid.value=l,h.uOpacity.value=c,h.uColorCore.value.copy(j(s.colorCore)),h.uColorEdge.value.copy(j(s.colorEdge)),h.uColorInvalid.value.copy(j(s.colorInvalid)),this.reach.visible=s.reach>.001}setVisible(e){this.group.visible=e}dispose(){this.discGeometry.dispose(),this.discMaterial.dispose(),this.reachGeometry.dispose(),this.reachMaterial.dispose()}},bc=new de(new v(0,1,0),0),xc=class extends dc{constructor(e){super(),this.camera=e,this.raycaster=new oe,this.raycaster.far=500,this.indicator=new mc,this.zone=new yc,this.group=new w,this.group.name=`AimIndicators`,this.group.add(this.indicator.object3D,this.zone.object3D),this.element=ke[0],this.armed=!1,this.reveal=0,this.origin=new v,this.direction=new v(0,0,1),this.distance=0,this.yaw=0,this.valid=!0,this._pointer=new re,this._hasPointer=!1,this._hit=new v,this._flat=new v}get object3D(){return this.group}get config(){return T[this.element]??T[ke[0]]}get shape(){return je(this.element)}get zoneRadius(){return Math.max(.05,this.config.zoneRadius??1)}setElement(e){T[e]&&(this.element=e)}get isArmed(){return this.armed}get facing(){return this.yaw}setOrigin(e){this.origin.set(e.x,0,e.z)}arm(){this.armed||(this.armed=!0,this.emit(`arm`))}cancel(){this.armed&&(this.armed=!1,this.emit(`cancel`))}toggle(){this.armed?this.cancel():this.arm()}get pointer(){return this._hasPointer?this._pointer:null}point(e){this._pointer.copy(e),this._hasPointer=!0}confirm(){return this.armed?!this.valid&&this.shape!==Oe.SUMMON?(this.emit(`reject`),!1):(this.armed=!1,this.emit(`cast`,this.origin,this.direction,this.distance),!0):!1}_resolve(){let e=this.config;if(this._hasPointer&&(this.raycaster.setFromCamera(this._pointer,this.camera),this.raycaster.ray.intersectPlane(bc,this._hit)&&(this._flat.copy(this._hit).sub(this.origin),this._flat.y=0,this._flat.lengthSq()>1e-6))){let t=this._flat.length();this.direction.copy(this._flat).multiplyScalar(1/t),this.yaw=Math.atan2(this.direction.x,this.direction.z),this.valid=t>=e.minRange,this.distance=o.clamp(t,Math.max(.2,e.minRange),Math.max(.4,e.range));return}this.valid=!1,this.distance=o.clamp(this.distance,Math.max(.2,e.minRange),Math.max(.4,e.range))}update(e){this._resolve();let t=this.shape===Oe.ZONE,n=Math.max(.01,t?T.zone.reveal:T.aim.reveal),r=+!!this.armed,i=e/n;this.reveal=o.clamp(this.reveal+o.clamp(r-this.reveal,-i,i),0,1);let a=this.reveal>.001&&this.shape!==Oe.SUMMON;this.indicator.setVisible(a&&!t),this.zone.setVisible(a&&t),a&&(t?this.zone.update(this.origin,this.yaw,this.distance,this.zoneRadius,this.config.range,this.reveal,this.valid):this.indicator.update(this.origin,this.yaw,this.distance,this.reveal,this.valid))}dispose(){this.indicator.dispose(),this.zone.dispose(),this.clear()}},Sc=e=>`<svg class="glyph-svg" viewBox="0 0 100 100" aria-hidden="true" fill="none"
     stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,Cc=Sc(`
  <ellipse cx="26" cy="74" rx="17" ry="6" transform="rotate(47 26 74)"/>
  <ellipse cx="47" cy="55" rx="10" ry="3.6" transform="rotate(47 47 55)"/>
  <path d="M37 86L78 26"/>
  <path d="M15 62L78 26"/>
  <path d="M16 88C38 72 44 52 66 38C76 31 84 26 93 20"/>
  <path d="M31 91C45 71 62 63 72 45C78 34 82 26 88 12"/>
  <path d="M52 74C56 80 58 83 58 86A6 6 0 0 1 46 86C46 83 48 80 52 74Z"/>
  <path d="M84 42V52M79 47H89"/>
  <path d="M62 14V22M58 18H66"/>
`),wc=Sc(`
  <circle cx="50" cy="50" r="44" stroke-dasharray="6 5"/>
  <circle cx="50" cy="50" r="9"/>
  <path d="M50 41V27M57.8 45.5L70 38.5M57.8 54.5L70 61.5M50 59V73M42.2 54.5L30 61.5M42.2 45.5L30 38.5"/>
  <circle cx="50" cy="22" r="6"/>
  <circle cx="74.5" cy="36" r="6"/>
  <circle cx="74.5" cy="64" r="6"/>
  <circle cx="50" cy="78" r="6"/>
  <circle cx="25.5" cy="64" r="6"/>
  <circle cx="25.5" cy="36" r="6"/>
`),Tc=Sc(`
  <path d="M50 78V46"/>
  <path d="M50 46C46 34 38 28 30 26C36 32 40 36 41 42C34 38 26 38 20 42C30 44 38 48 43 54"/>
  <path d="M50 46C54 34 62 28 70 26C64 32 60 36 59 42C66 38 74 38 80 42C70 44 62 48 57 54"/>
  <path d="M50 46C48 40 50 34 52 30M50 30L55 27"/>
  <path d="M50 78C44 74 38 68 36 62M50 78C56 74 62 68 64 62"/>
  <path d="M26 66C20 70 16 76 18 84C26 88 38 90 50 90C62 90 74 88 82 84C84 76 80 70 74 66"/>
`),Ec=Sc(`
  <circle cx="50" cy="50" r="44" stroke-dasharray="6 5"/>
  <circle cx="50" cy="58" r="18"/>
  <circle cx="50" cy="58" r="5"/>
  <path d="M50 40V28M50 76V70M32 58H26M74 58H68"/>
  <path d="M33 44C34 32 42 26 50 26C58 26 66 32 67 44"/>
  <path d="M60 30L76 34M60 36L76 40"/>
  <circle cx="77" cy="34" r="2.5"/>
  <circle cx="77" cy="40" r="2.5"/>
`),Dc=Sc(`
  <ellipse cx="50" cy="80" rx="36" ry="11"/>
  <path d="M50 78L42 40L50 12L58 40Z"/>
  <path d="M34 78L27 54L36 38L43 56"/>
  <path d="M66 78L73 54L64 38L57 56"/>
  <path d="M50 36V54M41 45H59"/>
  <path d="M44 39L56 51M56 39L44 51" stroke-width="2.6"/>
`),Oc=Sc(`
  <ellipse cx="50" cy="82" rx="34" ry="10"/>
  <path d="M16 82V26M84 82V26"/>
  <path d="M16 26C16 14 84 14 84 26"/>
  <path d="M16 26C16 38 84 38 84 26" stroke-dasharray="6 5"/>
  <circle cx="50" cy="44" r="7"/>
  <path d="M50 51V74M38 60L50 55L62 60"/>
  <path d="M44 62L50 68L47 74" stroke-width="2.6"/>
  <path d="M24 82L28 64L33 82M67 82L72 68L77 82"/>
`),kc=Sc(`
  <ellipse cx="50" cy="82" rx="36" ry="10"/>
  <path d="M14 82C14 34 86 34 86 82"/>
  <path d="M22 60C40 52 62 50 80 62"/>
  <path d="M30 44C44 64 56 70 72 46"/>
  <path d="M38 38C50 54 50 72 48 82"/>
  <circle cx="50" cy="57" r="3.5" stroke-width="2.6"/>
  <path d="M50 82L36 88M50 82L64 90M50 82L54 74" stroke-width="2.6"/>
`),Ac=Sc(`
  <path d="M10 90L42 58L50 66Z"/>
  <path d="M30 70L38 60M36 76L45 68"/>
  <path d="M46 62C58 58 56 42 70 36C82 30 84 22 90 12"/>
  <path d="M50 70C64 64 60 48 74 44C86 38 86 26 92 20"/>
  <path d="M72 24L78 18L82 26L75 30Z"/>
  <path d="M86 40L93 36L91 46Z"/>
  <path d="M60 22V32M55 27H65" stroke-width="2.6"/>
`),jc={flux:Cc,glacial:Sc(`
  <path d="M10 90L24 60L44 54L52 66L36 82Z"/>
  <path d="M24 60L52 66"/>
  <path d="M46 58C58 52 62 40 76 34C84 30 88 22 92 12"/>
  <path d="M50 68C62 66 66 52 78 46C86 42 90 34 94 26"/>
  <path d="M68 62V78M61 70H75M63 65L73 75M73 65L63 75" stroke-width="2.6"/>
  <path d="M80 16L84 10L87 18L82 22Z"/>
  <path d="M60 30L66 24L67 32Z"/>
`),drone:wc,phoenix:Tc,monowheel:Ec,shard:Dc,frost:Oc,toxic:kc,voidslash:Ac},Mc=`frost-sandbox.presets.v1`,Nc=`frost-sandbox.lastPreset`,Pc=class{constructor(){this.presets=this._read()}_read(){try{let e=localStorage.getItem(Mc);return e?JSON.parse(e):{}}catch(e){return console.warn(`[PresetManager] could not read presets`,e),{}}}_write(){try{localStorage.setItem(Mc,JSON.stringify(this.presets))}catch(e){console.warn(`[PresetManager] could not persist presets`,e)}}get names(){return Object.keys(this.presets).sort()}has(e){return Object.prototype.hasOwnProperty.call(this.presets,e)}save(e){return e?(this.presets[e]=Le(),this._write(),localStorage.setItem(Nc,e),!0):!1}load(e){let t=this.presets[e];return t?(Fe(t),localStorage.setItem(Nc,e),!0):!1}duplicate(e){if(!this.has(e))return null;let t=`${e} copy`,n=2;for(;this.has(t);)t=`${e} copy ${n++}`;return this.presets[t]=structuredClone(this.presets[e]),this._write(),t}remove(e){return this.has(e)?(delete this.presets[e],this._write(),!0):!1}reset(){Fe(structuredClone(Pe))}exportJSON(e=null){let t=e&&this.has(e)?this.presets[e]:Le(),n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${(e??`frost-settings`).replace(/\s+/g,`-`).toLowerCase()}.json`,i.click(),URL.revokeObjectURL(r)}exportAll(){let e=new Blob([JSON.stringify(this.presets,null,2)],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`frost-presets.json`,n.click(),URL.revokeObjectURL(t)}importFromFile(){return new Promise(e=>{let t=document.createElement(`input`);t.type=`file`,t.accept=`application/json,.json`,t.onchange=async()=>{let n=t.files?.[0];if(!n)return e({imported:[],applied:!1});try{let t=JSON.parse(await n.text());if(t&&t.global&&t.aim)Fe(t),e({imported:[],applied:!0});else{let n=[];for(let[e,r]of Object.entries(t))r&&typeof r==`object`&&(this.presets[e]=r,n.push(e));this._write(),e({imported:n,applied:!1})}}catch(t){console.error(`[PresetManager] import failed`,t),e({imported:[],applied:!1})}},t.click()})}get current(){return T}},Fc=class e{constructor(e={}){this.hooks=e,this.presets=new Pc,this.gui=new xe({title:`VFX Editor`,width:330}),this.gui.domElement.style.setProperty(`--title-height`,`30px`),this._presetState={name:`My preset`,selected:this.presets.names[0]??``},this._buildPresets(),this._buildGlobal(),this._buildAim(),this._buildZone(),this._buildFlux(),this._buildVoidSlash(),this._buildGlacial(),this._buildShard(),this._buildFrost(),this._buildToxic(),this._buildPhoenix(),this._buildMonowheel(),this._buildDrone(),this._buildEnvironment(),this._buildPost(),this._buildCamera(),this._buildCharacter(),this._buildDummies(),this.gui.foldersRecursive().forEach(e=>e.close())}static range(e,t,n,r,i,a,o){return e.add(t,n,r,i,a).name(o??n)}static castAnimation(e,t){return e.add(t,`castAnim`,De).name(`cast animation`)}static gradient(e,t,n,r){let i=e.addFolder(r);return i.addColor(t,`${n}A`).name(`birth`),i.addColor(t,`${n}B`).name(`early`),i.addColor(t,`${n}C`).name(`late`),i.addColor(t,`${n}D`).name(`death`),i}refresh(){this.gui.controllersRecursive().forEach(e=>e.updateDisplay())}toggle(){this.setHidden(!this._hidden)}get hidden(){return this._hidden}setHidden(e){this._hidden=e,this.gui.show(!e)}_buildPresets(){let e=this.gui.addFolder(`Presets`),t=this._presetState,n=e.add(t,`selected`,this.presets.names.length?this.presets.names:[``]).name(`preset`),r=()=>{let e=this.presets.names;n=n.options(e.length?e:[``]).name(`preset`),n.setValue(e.includes(t.selected)?t.selected:e[0]??``)};e.add(t,`name`).name(`name`),e.add({save:()=>{this.presets.save(t.name),t.selected=t.name,r(),this.hooks.onToast?.(`Saved preset "${t.name}"`)}},`save`).name(`Save preset`),e.add({load:()=>{this.presets.load(t.selected)&&(this.refresh(),this.hooks.onToast?.(`Loaded "${t.selected}"`))}},`load`).name(`Load preset`),e.add({duplicate:()=>{let e=this.presets.duplicate(t.selected);e&&(t.selected=e,r(),this.hooks.onToast?.(`Duplicated to "${e}"`))}},`duplicate`).name(`Duplicate`),e.add({remove:()=>{this.presets.remove(t.selected)&&(r(),this.hooks.onToast?.(`Preset deleted`))}},`remove`).name(`Delete`),e.add({exportOne:()=>this.presets.exportJSON()},`exportOne`).name(`Export current (JSON)`),e.add({exportAll:()=>this.presets.exportAll()},`exportAll`).name(`Export all presets`),e.add({import:async()=>{let e=await this.presets.importFromFile();r(),this.refresh(),this.hooks.onToast?.(e.applied?`Settings imported`:e.imported.length?`Imported ${e.imported.length} preset(s)`:`Nothing imported`)}},`import`).name(`Import JSON…`),e.add({reset:()=>{this.presets.reset(),this.refresh(),this.hooks.onToast?.(`Reset to defaults`)}},`reset`).name(`Reset to defaults`),this.presetFolder=e}_buildGlobal(){let t=this.gui.addFolder(`Global`),n=T.global,r=e.range;r(t,n,`timeScale`,.02,2,.01,`time scale`),r(t,n,`speed`,.1,4,.01,`cast speed`),r(t,n,`lifetime`,.1,4,.01,`lifetime`),r(t,n,`glow`,0,5,.01,`glow intensity`),r(t,n,`shaderIntensity`,0,2,.01,`shader intensity`),r(t,n,`opacity`,0,2,.01,`opacity`),r(t,n,`noiseFrequency`,.1,4,.01,`noise frequency`),r(t,n,`noiseSpeed`,0,4,.01,`noise speed`),r(t,n,`turbulence`,0,4,.01,`turbulence`),r(t,n,`randomness`,0,2,.01,`randomness`),r(t,n,`fresnel`,0,3,.01,`fresnel strength`),r(t,n,`distortion`,0,3,.01,`heat distortion`);let i=t.addFolder(`Particles`);r(i,n,`particleCount`,0,3,.01,`count`),r(i,n,`particleLifetime`,.1,3,.01,`lifetime`),r(i,n,`particleSpeed`,.1,3,.01,`speed`),r(i,n,`particleSize`,.1,3,.01,`size`),r(i,n,`emissionRate`,0,3,.01,`emission rate`);let a=t.addFolder(`Lighting & impact`);r(a,n,`lightIntensity`,0,4,.01,`light intensity`),r(a,n,`lightRadius`,.1,4,.01,`light radius`),r(a,n,`explosionIntensity`,0,3,.01,`impact intensity`),r(a,n,`cameraShake`,0,3,.01,`camera shake`),r(a,n,`animationSpeed`,0,3,.01,`animation speed`),this.globalFolder=t}_buildAim(){let t=this.gui.addFolder(`➤  Aim indicator`),n=T.aim,r=e.range,i=t.addFolder(`Silhouette (metres)`);r(i,n,`shaftWidth`,.05,2,.01,`shaft half-width`),r(i,n,`headLength`,.2,8,.05,`head length`),r(i,n,`headWidth`,.1,5,.01,`head half-width`),r(i,n,`round`,0,.6,.01,`corner rounding`),r(i,n,`startOffset`,0,5,.05,`gap at the caster`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`Rendering`);r(a,n,`edge`,.01,.5,.005,`outline thickness`),r(a,n,`edgeGlow`,0,8,.05,`outline glow`),r(a,n,`softness`,.005,.5,.005,`edge softness`),r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,4,.05,`fill falloff`),r(a,n,`opacity`,0,2,.01,`opacity`),a.addColor(n,`colorCore`).name(`core colour`),a.addColor(n,`colorEdge`).name(`edge colour`),a.addColor(n,`colorInvalid`).name(`too-close colour`);let o=t.addFolder(`Energy & frost`);r(o,n,`stripes`,0,4,.01,`chevrons / metre`),r(o,n,`stripeSharp`,0,1,.01,`chevron sharpness`),r(o,n,`stripeDepth`,0,1,.01,`chevron depth`),r(o,n,`scrollSpeed`,-10,10,.05,`scroll speed`),r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`),r(o,n,`noise`,0,1.5,.01,`frost noise`),r(o,n,`noiseScale`,.1,8,.05,`noise scale`),r(o,n,`noiseSpeed`,0,3,.01,`noise speed`),r(o,n,`crystals`,0,2,.01,`frost plates`),r(o,n,`crystalScale`,.2,10,.05,`plate scale`);let s=t.addFolder(`Rings & rosette`);r(s,n,`baseRing`,0,3,.01,`base ring radius`),r(s,n,`baseRingWidth`,.005,.4,.005,`base ring width`),r(s,n,`tipGlyph`,0,2,.01,`tip rosette`),r(s,n,`tipGlyphSize`,.1,4,.05,`rosette radius`),r(s,n,`tipSpin`,-3,3,.01,`rosette spin`),r(s,n,`rangeArc`,0,2,.01,`range arc`),r(s,n,`reveal`,.01,1,.005,`sweep-out time`)}_buildZone(){let t=this.gui.addFolder(`◎  Far-cast circle`),n=T.zone,r=e.range,i=t.addFolder(`The boundary (metres)`);r(i,n,`boundary`,.02,2,.01,`band thickness`),r(i,n,`boundaryBias`,0,1,.01,`band bias out/in`),r(i,n,`boundaryGlow`,0,8,.05,`band glow`),r(i,n,`liner`,.005,.4,.005,`inner liner`),r(i,n,`softness`,.005,.4,.005,`edge softness`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`The interior`);r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,5,.05,`fill falloff`),r(a,n,`rings`,0,12,.1,`contour rings`),r(a,n,`ringWidth`,.005,.5,.005,`ring width`),r(a,n,`ringSpeed`,-4,4,.01,`ring speed`),r(a,n,`crawl`,0,3,.01,`filaments`),r(a,n,`crawlScale`,.1,8,.05,`filaments / metre`),r(a,n,`crawlSpeed`,-4,4,.01,`filament crawl`),r(a,n,`noise`,0,1.5,.01,`break-up`),r(a,n,`noiseScale`,.1,8,.05,`break-up scale`);let o=t.addFolder(`Ticks, sweep & reticle`);r(o,n,`ticks`,0,96,1,`boundary ticks`),r(o,n,`tickLength`,.05,3,.01,`tick length`),r(o,n,`tickWidth`,.02,.9,.01,`tick duty`),r(o,n,`tickSpin`,-2,2,.005,`tick spin`),r(o,n,`sweep`,0,3,.01,`radar sweep`),r(o,n,`sweepSpeed`,-3,3,.01,`sweep speed`),r(o,n,`core`,0,3,.01,`centre mark`),r(o,n,`coreSize`,.05,3,.01,`centre size`),r(o,n,`crosshair`,0,3,.01,`reticle arms`),r(o,n,`crosshairLength`,.1,6,.05,`arm length`),r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`);let s=t.addFolder(`The reach ring`);r(s,n,`reach`,0,3,.01,`reach brightness`),r(s,n,`reachWidth`,.005,.5,.005,`reach width`),r(s,n,`reachDashes`,0,200,1,`dashes`),r(s,n,`reachDashGap`,0,.95,.01,`dash gap`),r(s,n,`reachSpin`,-1,1,.005,`dash creep`),r(s,n,`reachLead`,0,3,.01,`lead marker`);let c=t.addFolder(`Rendering`);r(c,n,`opacity`,0,2,.01,`opacity`),r(c,n,`reveal`,.01,1,.005,`snap-out time`),r(c,n,`snap`,1,2,.01,`snap overshoot`),c.addColor(n,`colorCore`).name(`core colour`),c.addColor(n,`colorEdge`).name(`fill colour`),c.addColor(n,`colorInvalid`).name(`too-close colour`)}_buildFlux(){let t=this.gui.addFolder(`✦  Shimmering Flux`),n=T.flux,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`speed`,4,90,.5,`flight speed (m/s)`),r(i,n,`burstTime`,.1,3,.01,`tears apart over`),r(i,n,`fadeTime`,.1,4,.01,`what is left fades over`),r(i,n,`cooldown`,0,10,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The flight path`);r(a,n,`weave`,0,3,.01,`wander (m)`),r(a,n,`weaveWaves`,.05,3,.01,`long swing (rad/m)`),r(a,n,`weaveWaves2`,.05,4,.01,`short swing (rad/m)`),r(a,n,`weaveRise`,0,2,.01,`vertical wander`),r(a,n,`launchHeight`,.2,3,.01,`launch height (m)`),r(a,n,`flightHeight`,.2,6,.01,`cruise height (m)`),r(a,n,`riseDistance`,.5,20,.1,`settles over (m)`),r(a,n,`trailSpan`,1,30,.1,`emitters seed over (m)`);let o=t.addFolder(`1 · The conical mesh trail`);r(o,n,`coneLength`,.5,25,.1,`reach back (m)`),r(o,n,`coneRadius`,.05,5,.01,`trailing mouth radius (m)`),r(o,n,`coneTip`,.005,.6,.005,`radius at the nose`),r(o,n,`coneFlare`,.1,4,.01,`flare (>1 horn)`),r(o,n,`coneRings`,2,80,1,`rings across it`),r(o,n,`coneRibs`,3,64,1,`ribs around it`),r(o,n,`coneSpiralArms`,1,12,1,`helices`),r(o,n,`coneSpiralTurns`,0,20,.1,`turns each makes`),r(o,n,`coneSpiralSpin`,-4,4,.01,`helix roll (turns/s)`),r(o,n,`coneFlow`,-8,8,.05,`rings travel (per second)`),r(o,n,`coneWire`,.1,6,.05,`ring/rib width (px)`),r(o,n,`coneSpiralWire`,.1,8,.05,`helix width (px)`),r(o,n,`coneMesh`,0,3,.01,`ring/rib strength`),r(o,n,`coneSpiral`,0,3,.01,`helix strength`),r(o,n,`coneFill`,0,.6,.005,`interior wash`),r(o,n,`coneFresnel`,0,3,.01,`silhouette rim`),r(o,n,`coneFresnelPower`,.5,8,.05,`rim tightness`),r(o,n,`coneErode`,0,1.5,.01,`eaten through`),r(o,n,`coneErodeScale`,.1,6,.05,`erosion scale`),r(o,n,`coneErodeSpeed`,0,6,.05,`erosion speed`),r(o,n,`coneWobble`,0,1,.005,`off a clean cone`),r(o,n,`coneWobbleScale`,.1,6,.05,`wobble scale`),r(o,n,`coneWobbleSpeed`,0,6,.05,`wobble speed`),r(o,n,`coneHead`,.01,.6,.005,`white nose reaches`),r(o,n,`coneNoseFade`,.001,.5,.005,`nose capped off`),r(o,n,`coneTailFade`,.05,1,.01,`mouth dissolves from`),r(o,n,`conePulse`,0,5,.01,`charge along it`),r(o,n,`conePulseFreq`,.2,10,.05,`charges over it`),r(o,n,`conePulseSpeed`,-6,6,.05,`charge speed`),r(o,n,`coneBurstFlare`,0,4,.01,`mouth blows open`),r(o,n,`coneIntensity`,0,8,.01,`intensity`),r(o,n,`coneOpacity`,0,2,.01,`opacity`),r(o,n,`coneSoftFade`,.02,3,.01,`soft fade (m)`),o.addColor(n,`colorConeCore`).name(`nose`),o.addColor(n,`colorCone`).name(`body`),o.addColor(n,`colorConeTail`).name(`mouth`);let s=t.addFolder(`2 · The fluid blood splatter`);r(s,n,`ligaments`,1,16,1,`strands`),r(s,n,`bloodRate`,.1,12,.05,`throws/second each`),r(s,n,`bloodLife`,.05,3,.01,`one strand lasts`),r(s,n,`bloodThrow`,0,20,.05,`thrown at (m/s)`),r(s,n,`bloodBack`,0,3,.01,`backwards along the path`),r(s,n,`bloodForward`,0,3,.01,`forwards, on the strike`),r(s,n,`bloodBurstThrow`,0,6,.05,`strike throws harder`),r(s,n,`bloodSpread`,0,3,.01,`off the axis`),r(s,n,`bloodCarry`,0,1,.01,`keeps the head's speed`),r(s,n,`bloodRootSpread`,0,8,.05,`tears from back to (m)`),r(s,n,`bloodGravity`,0,30,.1,`gravity`),r(s,n,`bloodNeck`,0,.95,.01,`stretch (tail is slower)`),r(s,n,`bloodCurl`,0,5,.05,`how far it bows`),r(s,n,`bloodWidth`,.005,.4,.005,`width (m)`),r(s,n,`bloodTaper`,.1,5,.05,`thins toward the tail`),r(s,n,`bloodBeads`,0,1.5,.01,`beading`),r(s,n,`bloodBeadFreq`,.2,12,.1,`beads over the strand`),r(s,n,`bloodNeckDepth`,0,1,.01,`thins before it breaks`),r(s,n,`bloodGloss`,1,120,.5,`highlight tightness`),r(s,n,`bloodSheen`,0,4,.01,`highlight strength`),r(s,n,`bloodRim`,0,3,.01,`lit through where thin`),r(s,n,`bloodOpacity`,0,1.5,.01,`opacity`),r(s,n,`bloodSoftFade`,.02,2,.01,`soft fade (m)`),s.addColor(n,`colorBloodDeep`).name(`in shadow`),s.addColor(n,`colorBlood`).name(`lit`),s.addColor(n,`colorBloodSheen`).name(`wet highlight`),s.addColor(n,`colorBloodRim`).name(`lit through`),r(s,n,`dropRate`,0,400,1,`droplets/second`),r(s,n,`dropRadius`,0,1,.01,`born within (m)`),r(s,n,`dropSize`,.005,.4,.005,`droplet size`),r(s,n,`dropLifetime`,.05,4,.01,`droplet lifetime`),r(s,n,`dropGravity`,0,40,.1,`droplet gravity`),r(s,n,`dropStretch`,0,2,.01,`droplet stretch`),r(s,n,`dropOpacity`,0,1.5,.01,`droplet opacity`),r(s,n,`dropGlow`,0,3,.01,`droplet glow`),r(s,n,`burstDrops`,0,600,1,`thrown by the strike`),e.gradient(s,n,`colorDrop`,`droplet gradient`);let c=t.addFolder(`3 · The chaotic energy ribbons`);r(c,n,`ribbons`,1,12,1,`strands`),r(c,n,`ribbonSpan`,1,30,.1,`reach back (m)`),r(c,n,`ribbonLead`,0,8,.05,`run past the head (m)`),r(c,n,`ribbonRadius`,0,4,.01,`coil radius (m)`),r(c,n,`ribbonCoil`,0,8,.05,`turns over the span`),r(c,n,`ribbonSpin`,-3,3,.01,`roll (turns/s)`),r(c,n,`ribbonSwell`,.1,3,.01,`where it is fattest`),r(c,n,`ribbonChaos`,0,4,.01,`thrown off axis (m)`),r(c,n,`ribbonChaosScale`,.1,8,.05,`chaos scale`),r(c,n,`ribbonChaosSpeed`,0,5,.01,`chaos speed`),r(c,n,`ribbonStraight`,0,1,.01,`run straight (fraction)`),r(c,n,`ribbonStraightRadius`,0,1,.01,`straight: orbit radius`),r(c,n,`ribbonStraightChaos`,0,1,.01,`straight: wander`),r(c,n,`ribbonStraightWidth`,.05,2,.01,`straight: width`),r(c,n,`ribbonWidth`,.005,.6,.005,`width (m)`),r(c,n,`ribbonWidthTip`,0,4,.01,`width at the tail`),r(c,n,`ribbonTwist`,0,1,.01,`how far the strip rolls`),r(c,n,`ribbonTwistTurns`,0,10,.05,`twists over the span`),r(c,n,`ribbonTwistSpeed`,-4,4,.01,`twist speed`),r(c,n,`ribbonTwistFace`,.02,1,.01,`width when edge-on`),r(c,n,`ribbonSharp`,.2,8,.05,`edge falloff`),r(c,n,`ribbonCore`,1,40,.5,`core thread`),r(c,n,`ribbonPulse`,0,5,.01,`charge along it`),r(c,n,`ribbonPulseFreq`,.2,10,.05,`charges over it`),r(c,n,`ribbonPulseSpeed`,-6,6,.05,`charge speed`),r(c,n,`ribbonFlicker`,0,1,.01,`stutter`),r(c,n,`ribbonFlickerScale`,.5,20,.1,`stutter scale`),r(c,n,`ribbonFlickerSpeed`,0,8,.05,`stutter speed`),r(c,n,`ribbonTailFade`,.05,1,.01,`dissolves at`),r(c,n,`ribbonIntensity`,0,8,.01,`intensity`),r(c,n,`ribbonOpacity`,0,2,.01,`opacity`),r(c,n,`ribbonSoftFade`,.02,3,.01,`soft fade (m)`),c.addColor(n,`colorRibbonCore`).name(`core`),c.addColor(n,`colorRibbon`).name(`crimson strands`),c.addColor(n,`colorRibbonAlt`).name(`rose strands`),c.addColor(n,`colorRibbonTail`).name(`tail`);let l=t.addFolder(`4 · The glinting sparkles`);r(l,n,`glintRate`,0,600,1,`sparkles/second`),r(l,n,`glintRadius`,0,2,.01,`born within (m)`),r(l,n,`glintSize`,.01,1,.005,`size`),r(l,n,`glintLifetime`,.05,4,.01,`lifetime`),r(l,n,`glintSpeed`,0,10,.05,`speed`),r(l,n,`glintRise`,-3,3,.01,`rise`),r(l,n,`glintDrift`,0,3,.01,`left behind`),r(l,n,`glintSpin`,0,6,.05,`star turns (rad/s)`),r(l,n,`glintTurbulence`,0,3,.01,`turbulence`),r(l,n,`glintGlow`,0,6,.01,`glow`),r(l,n,`castGlints`,0,300,1,`thrown on the cast`),r(l,n,`burstGlints`,0,600,1,`thrown by the strike`),e.gradient(l,n,`colorGlint`,`sparkle gradient`);let u=t.addFolder(`5 · The distortion wave`);r(u,n,`warpSize`,.5,16,.05,`reach (m)`),r(u,n,`warpLens`,0,3,.01,`the lens`),r(u,n,`warpLensPower`,.2,6,.05,`lens tightness`),r(u,n,`warpChurn`,0,3,.01,`how hard it boils`),r(u,n,`warpScale`,.1,6,.05,`churn scale`),r(u,n,`warpSpeed`,0,6,.05,`churn speed`),r(u,n,`warpWave`,0,3,.01,`wave packets`),r(u,n,`warpWaveRate`,0,8,.05,`waves/second`),r(u,n,`warpWaveWidth`,.02,.6,.005,`packet depth`),r(u,n,`warpRipples`,1,40,.5,`bands inside it`),r(u,n,`warpBurst`,0,6,.05,`the strike's wave`),r(u,n,`warpBurstLife`,.1,4,.05,`it lasts`),r(u,n,`warpBurstSpeed`,1,60,.5,`it crosses at (m/s)`),r(u,n,`warpBurstSize`,0,4,.05,`proxy grows by`),r(u,n,`warpBurstWidth`,.02,.8,.005,`its depth`),r(u,n,`warpStrength`,0,3,.01,`strength`);let d=t.addFolder(`6 · The lingering crimson motes`);r(d,n,`moteRate`,0,400,1,`motes/second`),r(d,n,`moteRadius`,0,2,.01,`born within (m)`),r(d,n,`moteSize`,.005,.4,.005,`size`),r(d,n,`moteLifetime`,.1,8,.05,`lifetime`),r(d,n,`moteSpeed`,0,8,.05,`speed`),r(d,n,`moteRise`,-3,3,.01,`rise`),r(d,n,`moteDrift`,0,3,.01,`left behind`),r(d,n,`moteTurbulence`,0,3,.01,`turbulence`),r(d,n,`moteOpacity`,0,2,.01,`opacity`),r(d,n,`moteGlow`,0,4,.01,`glow`),r(d,n,`castMotes`,0,300,1,`thrown on the cast`),r(d,n,`burstMotes`,0,600,1,`thrown by the strike`),e.gradient(d,n,`colorMote`,`mote gradient`);let f=t.addFolder(`The strike, camera & light`);r(f,n,`impactShake`,0,1,.005,`impact shake`),r(f,n,`shakeDuration`,.05,2,.01,`shake decay`),r(f,n,`rumble`,0,.3,.002,`flight rumble`),r(f,n,`burnShake`,0,.3,.002,`break-up rumble`),r(f,n,`lightIntensity`,0,160,.5,`light intensity`),r(f,n,`lightRadius`,.5,60,.1,`light radius`),r(f,n,`lightFlicker`,0,1,.01,`flicker depth`),r(f,n,`lightFlickerSpeed`,.5,30,.1,`flicker speed`),f.addColor(n,`lightColor`).name(`light colour`),this.fluxFolder=t}_buildVoidSlash(){let t=this.gui.addFolder(`🗡  Void Slash`),n=T.voidslash,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`speed`,4,90,.5,`flight speed (m/s)`),r(i,n,`burstTime`,.1,3,.01,`comes apart over`),r(i,n,`fadeTime`,.1,6,.01,`what is left fades over`),r(i,n,`cooldown`,0,10,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The flight path`);r(a,n,`drift`,0,3,.01,`wander (m)`),r(a,n,`driftWaves`,.02,2,.01,`swing (rad/m)`),r(a,n,`driftRise`,0,2,.01,`vertical wander`),r(a,n,`launchHeight`,.2,3,.01,`launch height (m)`),r(a,n,`flightHeight`,.2,6,.01,`cruise height (m)`),r(a,n,`riseDistance`,.5,20,.1,`settles over (m)`);let o=t.addFolder(`1 · The shadow core: the lance`);r(o,n,`lanceRows`,1,24,1,`rows of scales`),r(o,n,`lanceAround`,1,12,1,`scales around`),r(o,n,`lanceLength`,.5,12,.05,`point to rear (m)`),r(o,n,`lanceLead`,-2,4,.05,`point ahead of the front (m)`),r(o,n,`lanceRadius`,.05,2,.01,`rear radius (m)`),r(o,n,`lanceFlare`,.3,4,.01,`sharpness (>1 needle)`),r(o,n,`lanceScale`,.02,.6,.005,`scale size (m)`),r(o,n,`lanceTipScale`,.05,1,.01,`the point's scales, x`),r(o,n,`lanceLong`,1,5,.05,`scale length, x width`),r(o,n,`lanceTilt`,-.5,1,.01,`scale lean (rad)`),r(o,n,`lanceJitter`,0,1,.01,`placement jitter`),r(o,n,`lanceFrayStart`,0,1,.01,`frays from`),r(o,n,`lanceLift`,0,1.5,.01,`rear scales lift (rad)`),r(o,n,`lanceFraySpread`,0,1.5,.01,`rear scales stand off (m)`),r(o,n,`lanceFlutter`,0,1,.01,`they shiver`),r(o,n,`lanceFlutterSpeed`,0,12,.05,`shiver speed`),r(o,n,`lanceVein`,0,4,.01,`vein of light`),r(o,n,`lanceVeinWidth`,.02,.6,.01,`vein width`),r(o,n,`lanceVeinFlow`,0,12,.05,`pulses along it`),r(o,n,`lanceVeinSpeed`,-6,6,.05,`pulse speed`),r(o,n,`lanceTipGlow`,0,4,.01,`light at the point`),r(o,n,`lanceTipPow`,.3,12,.05,`how tight that is`),r(o,n,`lanceBurstSpeed`,0,30,.1,`strike: blown off at (m/s)`),r(o,n,`lanceBurstSpin`,0,8,.05,`strike: tumble (turns/s)`),r(o,n,`lanceBurstDrag`,.05,8,.05,`strike: drag`),r(o,n,`lanceBurstHeat`,0,2,.01,`strike: flash`),r(o,n,`lanceIntensity`,0,6,.01,`intensity`),r(o,n,`lanceRolloff`,.05,2,.01,`body roll-off (keeps it matter)`),r(o,n,`lanceOpacity`,0,1.5,.01,`opacity`),r(o,n,`lanceSoftFade`,.02,2,.01,`soft fade (m)`),o.addColor(n,`colorLanceGlow`).name(`the light in it`),o.addColor(n,`colorLanceHot`).name(`the point`);let s=t.addFolder(`How the black glass is lit`);r(s,n,`obsidianBands`,1,12,1,`facet steps`),r(s,n,`obsidianPosterize`,0,1,.01,`pushed toward the steps`),r(s,n,`obsidianScreenKey`,0,1,.01,`key: sun → camera-relative`),r(s,n,`obsidianAmbient`,0,2,.01,`ambient`),r(s,n,`obsidianRim`,0,5,.01,`silhouette rim`),r(s,n,`obsidianRimPower`,.2,8,.05,`rim tightness`),r(s,n,`obsidianEdge`,0,4,.01,`facet hairline`),r(s,n,`obsidianEdgeWidth`,.2,5,.05,`hairline (px)`),r(s,n,`obsidianSpecular`,0,6,.01,`glass highlight`),r(s,n,`obsidianGloss`,2,120,.5,`highlight tightness`),s.addColor(n,`colorObsidianDeep`).name(`facing away`),s.addColor(n,`colorObsidian`).name(`body`),s.addColor(n,`colorObsidianLit`).name(`facing the key`),s.addColor(n,`colorObsidianEdge`).name(`edges & rim`);let c=t.addFolder(`1 · ... and the beam down its axis`);r(c,n,`beamStrands`,1,8,1,`axis + satellites`),r(c,n,`beamSpan`,1,30,.1,`reach back (m)`),r(c,n,`beamLead`,-2,4,.05,`point ahead of the front (m)`),r(c,n,`beamRadius`,0,1,.005,`satellite orbit (m)`),r(c,n,`beamCoil`,0,12,.05,`satellite turns`),r(c,n,`beamSpin`,-6,6,.05,`satellite roll (turns/s)`),r(c,n,`beamWidth`,.005,1,.005,`width (m)`),r(c,n,`beamSatellite`,.05,1.5,.01,`satellite width, x`),r(c,n,`beamBow`,.05,3,.01,`pinched at the point`),r(c,n,`beamTailThin`,0,1,.01,`thin at the tail, x`),r(c,n,`beamWander`,0,1,.005,`wander (m)`),r(c,n,`beamWanderScale`,.1,10,.05,`wander scale`),r(c,n,`beamWanderSpeed`,0,6,.05,`wander speed`),r(c,n,`beamSoft`,.1,6,.05,`edge falloff`),r(c,n,`beamCore`,1,40,.5,`core thread`),r(c,n,`beamCoreWeight`,0,3,.01,`core strength`),r(c,n,`beamFiber`,0,1.5,.01,`fibres`),r(c,n,`beamFiberScale`,.5,20,.1,`fibre scale`),r(c,n,`beamFiberSpeed`,0,8,.05,`fibre speed`),r(c,n,`beamPulse`,0,5,.01,`charge along it`),r(c,n,`beamPulseFreq`,.2,10,.05,`charges over it`),r(c,n,`beamPulseSpeed`,-6,6,.05,`charge speed (+ to the point)`),r(c,n,`beamHeadGlow`,0,4,.01,`the point runs hotter`),r(c,n,`beamFlare`,0,6,.05,`strike: point blows open`),r(c,n,`beamIntensity`,0,8,.01,`intensity`),r(c,n,`beamOpacity`,0,2,.01,`opacity`),r(c,n,`beamSoftFade`,.02,3,.01,`soft fade (m)`),c.addColor(n,`colorBeamCore`).name(`core`),c.addColor(n,`colorBeam`).name(`body`),c.addColor(n,`colorBeamTail`).name(`tail`);let l=t.addFolder(`2 · The particle debris`);r(l,n,`debrisCount`,1,220,1,`chips`),r(l,n,`debrisSlivers`,0,1,.01,`slivers alongside them`),r(l,n,`debrisLife`,.1,4,.01,`one flake lasts`),r(l,n,`debrisLead`,-8,4,.05,`comes off ahead by (m)`),r(l,n,`debrisRadius`,0,3,.01,`born within (m)`),r(l,n,`debrisThrow`,0,20,.05,`thrown at (m/s)`),r(l,n,`debrisForward`,0,3,.01,`along the heading`),r(l,n,`debrisSpread`,0,3,.01,`off the axis`),r(l,n,`debrisCarry`,0,1.4,.01,`keeps the head's speed`),r(l,n,`debrisDrag`,.05,8,.05,`drag`),r(l,n,`debrisGravity`,0,20,.05,`gravity`),r(l,n,`debrisSize`,.01,.8,.005,`size (m)`),r(l,n,`debrisSizeVariance`,0,1,.01,`size spread`),r(l,n,`debrisLong`,1,5,.05,`longest sliver, x`),r(l,n,`debrisSpin`,0,4,.01,`tumble (turns/s)`),r(l,n,`debrisGrowIn`,.01,.6,.005,`snaps to size over`),r(l,n,`debrisShrinkOut`,.1,1,.01,`shrink starts at`),r(l,n,`debrisHot`,0,1,.01,`still lit (fraction)`),r(l,n,`debrisHotGlow`,0,4,.01,`that light`),r(l,n,`debrisHotPulse`,0,10,.05,`it breathes at`),r(l,n,`debrisFlash`,0,2,.01,`flash when it comes away`),r(l,n,`debrisFlashLife`,.01,.6,.005,`that flash lasts`),r(l,n,`debrisIntensity`,0,6,.01,`intensity`),r(l,n,`debrisRolloff`,.05,2,.01,`body roll-off`),r(l,n,`debrisSoftFade`,.02,2,.01,`soft fade (m)`),l.addColor(n,`colorDebrisGlow`).name(`the light in it`),l.addColor(n,`colorDebrisFlash`).name(`comes away as`);let u=t.addFolder(`3 · The shadow ribbon trails`);r(u,n,`ribbons`,1,8,1,`ribbons`),r(u,n,`ribbonSpan`,1,30,.1,`reach back (m)`),r(u,n,`ribbonLead`,-6,4,.05,`start ahead of the front (m)`),r(u,n,`ribbonRadius`,0,4,.01,`bow at the tail (m)`),r(u,n,`ribbonHeadRadius`,0,1,.01,`bow at the head, x`),r(u,n,`ribbonFlatten`,0,2,.01,`vertical half of the bow`),r(u,n,`ribbonCoil`,0,4,.01,`turns over the span`),r(u,n,`ribbonSpin`,-3,3,.01,`roll (turns/s)`),r(u,n,`ribbonBow`,.05,3,.01,`converges at the ends`),r(u,n,`ribbonWander`,0,2,.01,`wander (m)`),r(u,n,`ribbonWanderScale`,.1,8,.05,`wander scale`),r(u,n,`ribbonWanderSpeed`,0,5,.01,`wander speed`),r(u,n,`ribbonWidth`,.02,1.5,.005,`width (m)`),r(u,n,`ribbonWidthBow`,.05,3,.01,`points at both ends`),r(u,n,`ribbonTwist`,0,1,.01,`how far the silk rolls`),r(u,n,`ribbonTwistTurns`,0,10,.05,`twists over the span`),r(u,n,`ribbonTwistSpeed`,-4,4,.01,`twist speed`),r(u,n,`ribbonTwistFace`,.02,1,.01,`width when edge-on`),r(u,n,`ribbonSoft`,.1,6,.05,`edge falloff`),r(u,n,`ribbonFiber`,0,1.5,.01,`fibres`),r(u,n,`ribbonFiberScale`,.5,20,.1,`fibre scale`),r(u,n,`ribbonFiberSpeed`,0,8,.05,`fibre speed`),r(u,n,`ribbonHem`,.01,.6,.01,`lit hem width`),r(u,n,`ribbonHemGlow`,0,5,.01,`hem light`),r(u,n,`ribbonHeadGlow`,0,4,.01,`head end runs hotter`),r(u,n,`ribbonPulse`,0,5,.01,`charge along it`),r(u,n,`ribbonPulseFreq`,.2,10,.05,`charges over it`),r(u,n,`ribbonPulseSpeed`,-6,6,.05,`charge speed`),r(u,n,`ribbonInner`,0,2,.01,`violet through the shadow`),r(u,n,`ribbonOpacity`,0,1.5,.01,`shadow opacity`),r(u,n,`ribbonSoftFade`,.02,3,.01,`soft fade (m)`),u.addColor(n,`colorRibbonShadow`).name(`shadow`),u.addColor(n,`colorRibbon`).name(`violet`),u.addColor(n,`colorRibbonHem`).name(`hem`);let d=t.addFolder(`4 · The energy sparks`);r(d,n,`sparkCount`,1,200,1,`in the trail`),r(d,n,`sparkLife`,.1,3,.01,`one lasts`),r(d,n,`sparkLead`,-6,4,.05,`shed ahead by (m)`),r(d,n,`sparkRadius`,0,3,.01,`born within (m)`),r(d,n,`sparkThrow`,0,20,.05,`thrown at (m/s)`),r(d,n,`sparkCarry`,0,1.4,.01,`keeps the head's speed`),r(d,n,`sparkDrag`,.05,8,.05,`drag`),r(d,n,`sparkGravity`,0,20,.05,`gravity`),r(d,n,`sparkSize`,.01,.6,.005,`size (m)`),r(d,n,`sparkSizeVariance`,0,1,.01,`size spread`),r(d,n,`sparkRayLength`,0,3,.01,`ray reach, x`),r(d,n,`sparkLongRays`,0,1,.01,`long-rayed (fraction)`),r(d,n,`sparkCoreTight`,1,40,.5,`core tightness`),r(d,n,`sparkRays`,0,4,.01,`ray brightness`),r(d,n,`sparkRaySharp`,1,60,.5,`ray thinness`),r(d,n,`sparkTwinkle`,0,1,.01,`twinkle`),r(d,n,`sparkTwinkleSpeed`,0,20,.1,`twinkle speed`),r(d,n,`sparkIntensity`,0,8,.01,`intensity`),r(d,n,`sparkSoftFade`,.02,2,.01,`soft fade (m)`),r(d,n,`glareSize`,.05,4,.01,`glare at the point (m)`),r(d,n,`glareRays`,0,4,.01,`glare ray reach, x`),r(d,n,`glareIntensity`,0,8,.01,`glare intensity`),r(d,n,`glareFlare`,0,6,.05,`strike: glare blows open`),r(d,n,`sparkBurst`,1,200,1,`strike: thrown`),r(d,n,`sparkBurstLife`,.1,3,.01,`strike: they last`),r(d,n,`sparkBurstThrow`,0,40,.1,`strike: thrown at (m/s)`),r(d,n,`sparkBurstDrag`,.05,8,.05,`strike: drag`),r(d,n,`sparkBurstSize`,.01,.6,.005,`strike: size (m)`),d.addColor(n,`colorSparkCore`).name(`core`),d.addColor(n,`colorSpark`).name(`rays`);let f=t.addFolder(`6 · The lingering shadow motes`);r(f,n,`moteCount`,1,260,1,`puffs and motes`),r(f,n,`moteBright`,0,1,.01,`bright motes (fraction)`),r(f,n,`moteLife`,.2,8,.05,`one lasts`),r(f,n,`moteLead`,-12,4,.05,`laid down ahead by (m)`),r(f,n,`moteRadius`,0,4,.01,`off the axis (m)`),r(f,n,`moteCarry`,0,1,.01,`keeps the head's speed`),r(f,n,`moteRise`,-1,3,.01,`climbs at (m/s)`),r(f,n,`moteDrift`,0,4,.01,`spreads at (m/s)`),r(f,n,`moteDrag`,.05,8,.05,`drag`),r(f,n,`moteSize`,.05,3,.01,`puff size (m)`),r(f,n,`moteGrow`,0,4,.01,`swells by, x`),r(f,n,`moteSizeVariance`,0,1,.01,`size spread`),r(f,n,`moteSpin`,0,1,.005,`turns (turns/s)`),r(f,n,`moteErode`,0,1,.01,`eaten by noise`),r(f,n,`moteNoiseScale`,.2,8,.05,`noise scale`),r(f,n,`moteNoiseSpeed`,0,3,.01,`noise speed`),r(f,n,`moteInnerGlow`,0,4,.01,`lit from inside`),r(f,n,`moteOpacity`,0,1.5,.01,`shadow opacity`),r(f,n,`moteBrightSize`,.01,.5,.005,`bright mote size (m)`),r(f,n,`moteBrightIntensity`,0,8,.01,`bright mote intensity`),r(f,n,`moteTwinkleSpeed`,0,12,.05,`twinkle speed`),r(f,n,`moteSoftFade`,.02,3,.01,`soft fade (m)`),f.addColor(n,`colorMoteShadow`).name(`shadow`),f.addColor(n,`colorMote`).name(`violet`),f.addColor(n,`colorMoteGlow`).name(`lit inside`),f.addColor(n,`colorMoteBright`).name(`bright motes`);let p=t.addFolder(`The strike, camera & lights`);r(p,n,`impactShake`,0,1,.005,`impact shake`),r(p,n,`shakeDuration`,.05,2,.01,`shake decay`),r(p,n,`rumble`,0,.3,.002,`flight rumble`),r(p,n,`burnShake`,0,.3,.002,`break-up rumble`),r(p,n,`lightIntensity`,0,160,.5,`point light`),r(p,n,`lightRadius`,.5,60,.1,`point light radius`),r(p,n,`lightFlicker`,0,1,.01,`point light stutter`),r(p,n,`lightFlickerSpeed`,.5,40,.1,`stutter speed`),p.addColor(n,`lightColor`).name(`point light colour`),r(p,n,`wakeLightIntensity`,0,160,.5,`wake light`),r(p,n,`wakeLightRadius`,.5,60,.1,`wake light radius`),r(p,n,`wakeLightBack`,0,20,.1,`wake light sits back (m)`),r(p,n,`wakeBreath`,0,1,.01,`wake light breath`),r(p,n,`wakeBreathSpeed`,.2,20,.1,`breath speed`),p.addColor(n,`wakeLightColor`).name(`wake light colour`),this.voidslashFolder=t}_buildGlacial(){let t=this.gui.addFolder(`❆  Glacial Shard Storm`),n=T.glacial,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`speed`,4,90,.5,`flight speed (m/s)`),r(i,n,`growTime`,.02,1,.01,`grows out of the hand over`),r(i,n,`burstTime`,.1,3,.01,`comes apart over`),r(i,n,`fadeTime`,.1,6,.01,`what is left fades over`),r(i,n,`cooldown`,0,10,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The flight path`);r(a,n,`drift`,0,3,.01,`wander (m)`),r(a,n,`driftWaves`,.02,2,.01,`swing (rad/m)`),r(a,n,`driftRise`,0,2,.01,`vertical wander`),r(a,n,`launchHeight`,.2,3,.01,`launch height (m)`),r(a,n,`flightHeight`,.2,6,.01,`cruise height (m)`),r(a,n,`riseDistance`,.5,20,.1,`settles over (m)`);let o=t.addFolder(`1 · The subsurface ice mesh`);r(o,n,`coreLength`,.3,8,.05,`nose to rear (m)`),r(o,n,`coreRadius`,.05,2,.01,`girdle radius (m)`),r(o,n,`coreLead`,-2,4,.05,`nose ahead of the front (m)`),r(o,n,`coreRoll`,-2,2,.01,`roll (turns/s)`),r(o,n,`coreWobble`,0,.5,.005,`nose wander (rad)`),r(o,n,`coreWobbleSpeed`,0,10,.05,`wander speed`),r(o,n,`coreOpacity`,0,1,.01,`surface veils the inside`),r(o,n,`coreInnerLevel`,0,3,.01,`inner facets`),r(o,n,`coreInnerEdge`,0,3,.01,`inner facet lines`),r(o,n,`coreGlow`,0,3,.01,`light in the thick of it`),r(o,n,`coreNoseGlow`,0,5,.01,`the nose`),r(o,n,`coreNosePow`,.3,12,.05,`how tight that is`),r(o,n,`coreScatter`,0,3,.01,`light scattered through`),r(o,n,`coreScatterPower`,.2,12,.05,`scatter tightness`),r(o,n,`coreScatterDistort`,0,1.5,.01,`scatter bend`),r(o,n,`coreFractures`,0,3,.01,`fracture planes inside`),r(o,n,`coreFractureScale`,.2,12,.05,`fracture scale`),r(o,n,`coreFractureDepth`,0,1.5,.01,`fracture depth (m)`),r(o,n,`coreFractureWidth`,.005,.4,.005,`fracture width`),r(o,n,`coreHaze`,0,1.5,.01,`trapped air`),r(o,n,`coreHazeScale`,.2,10,.05,`air scale`),r(o,n,`coreFrostEtch`,0,2,.01,`frost etched on the rear`),r(o,n,`coreFrostStart`,0,1,.01,`etched from`),r(o,n,`coreFrostScale`,.5,10,.05,`flakes per radius`),r(o,n,`corePulse`,0,1,.01,`the light breathes`),r(o,n,`corePulseSpeed`,0,12,.05,`breath speed`),r(o,n,`coreBurstSpeed`,0,30,.1,`strike: facets fly at (m/s)`),r(o,n,`coreBurstSpin`,0,8,.05,`strike: tumble (turns/s)`),r(o,n,`coreBurstDrag`,.05,8,.05,`strike: drag`),r(o,n,`coreBurstGravity`,0,20,.1,`strike: gravity`),r(o,n,`coreBurstHeat`,0,2,.01,`strike: flash`),r(o,n,`coreIntensity`,0,6,.01,`intensity`),r(o,n,`coreRolloff`,.05,2,.01,`body roll-off (keeps it matter)`),r(o,n,`coreSoftFade`,.02,2,.01,`soft fade (m)`);let s=t.addFolder(`How the ice is lit`);s.addColor(n,`colorDeep`).name(`deep`),s.addColor(n,`colorIce`).name(`body`),s.addColor(n,`colorFrost`).name(`frost & edges`),s.addColor(n,`colorGlow`).name(`light inside`),r(s,n,`iceEnv`,0,3,.01,`probe in the facets`),r(s,n,`iceSunSpec`,0,4,.01,`sun highlight`),r(s,n,`iceGloss`,4,300,1,`highlight tightness`),r(s,n,`iceScreenKey`,0,1,.01,`key: sun → camera-relative`),r(s,n,`iceRim`,0,4,.01,`silhouette rim`),r(s,n,`iceRimPower`,.2,8,.05,`rim tightness`),r(s,n,`iceDispersion`,0,1.5,.01,`rim dispersion`),r(s,n,`iceEdge`,0,4,.01,`facet hairline`),r(s,n,`iceEdgeWidth`,.2,5,.05,`hairline (px)`);let c=t.addFolder(`2 · The fluid frost vapour`);r(c,n,`vaporCount`,1,800,1,`in the trail`),r(c,n,`vaporLife`,.2,6,.01,`one puff lasts`),r(c,n,`vaporLead`,-8,4,.05,`shed ahead by (m)`),r(c,n,`vaporRadius`,0,3,.01,`born within (m)`),r(c,n,`vaporCarry`,0,1,.01,`trail keeps the head's speed`),r(c,n,`vaporSheath`,0,1,.01,`sheath the crystal (fraction)`),r(c,n,`vaporSheathCarry`,0,1.2,.01,`sheath keeps the head's speed`),r(c,n,`vaporSheathBack`,0,6,.05,`sheath born over (m)`),r(c,n,`vaporSheathRadius`,0,3,.01,`sheath radius, x`),r(c,n,`vaporRise`,-1,3,.01,`climbs at (m/s)`),r(c,n,`vaporSpread`,0,4,.01,`spreads at (m/s)`),r(c,n,`vaporDrag`,.05,8,.05,`drag`),r(c,n,`vaporCurl`,0,4,.01,`curl (m/s)`),r(c,n,`vaporCurlScale`,.1,6,.01,`curl scale`),r(c,n,`vaporCurlSpeed`,0,3,.01,`curl speed`),r(c,n,`vaporSize`,.05,2,.01,`puff size (m)`),r(c,n,`vaporGrow`,0,6,.01,`swells by, x`),r(c,n,`vaporSizeVariance`,0,1,.01,`size spread`),r(c,n,`vaporStretch`,0,.6,.005,`drawn out per m/s`),r(c,n,`vaporStretchMax`,0,8,.05,`drawn out at most, x`),r(c,n,`vaporSpin`,0,1,.005,`turns (turns/s)`),r(c,n,`vaporErode`,0,1,.01,`eaten by noise`),r(c,n,`vaporErodeOut`,0,1,.01,`... more as it dies`),r(c,n,`vaporNoiseScale`,.2,8,.05,`noise scale`),r(c,n,`vaporNoiseSpeed`,0,3,.01,`noise speed`),r(c,n,`vaporFlow`,0,4,.01,`noise streams back at`),r(c,n,`vaporLit`,0,6,.05,`lit side vs shadow side`),r(c,n,`vaporInnerGlow`,0,3,.01,`lit while young`),r(c,n,`vaporSheathGlow`,0,3,.01,`sheath lit`),r(c,n,`vaporOpacity`,0,1.5,.01,`opacity`),r(c,n,`vaporSoftFade`,.02,3,.01,`soft fade (m)`),r(c,n,`vaporBurst`,1,240,1,`strike: gout`),r(c,n,`vaporBurstLife`,.1,4,.01,`strike: it lasts`),r(c,n,`vaporBurstThrow`,0,30,.1,`strike: thrown at (m/s)`),r(c,n,`vaporBurstDrag`,.05,8,.05,`strike: drag`),r(c,n,`vaporBurstSize`,.05,3,.01,`strike: puff size (m)`),c.addColor(n,`colorVaporShade`).name(`shadow side`),c.addColor(n,`colorVaporLit`).name(`lit side`),c.addColor(n,`colorVaporGlow`).name(`light in it`);let l=t.addFolder(`2 · ... and the silks`);r(l,n,`silks`,1,8,1,`silks`),r(l,n,`silkSpan`,1,30,.1,`reach back (m)`),r(l,n,`silkLead`,-6,4,.05,`start ahead of the front (m)`),r(l,n,`silkRadius`,0,4,.01,`bow at the tail (m)`),r(l,n,`silkHeadRadius`,0,1,.01,`bow at the head, x`),r(l,n,`silkFlatten`,0,2,.01,`vertical half of the bow`),r(l,n,`silkCoil`,0,4,.01,`turns over the span`),r(l,n,`silkSpin`,-3,3,.01,`roll (turns/s)`),r(l,n,`silkBow`,.05,3,.01,`converges at the ends`),r(l,n,`silkWander`,0,2,.01,`wander (m)`),r(l,n,`silkWanderScale`,.1,8,.05,`wander scale`),r(l,n,`silkWanderSpeed`,0,5,.01,`wander speed`),r(l,n,`silkWidth`,.02,2,.005,`width (m)`),r(l,n,`silkWidthBow`,.05,3,.01,`points at both ends`),r(l,n,`silkSoft`,.1,6,.05,`edge falloff`),r(l,n,`silkErode`,0,1,.01,`eaten into streamers`),r(l,n,`silkTailErode`,0,1,.01,`... more toward the tail`),r(l,n,`silkFiberScale`,.5,20,.1,`streamer scale`),r(l,n,`silkFlow`,0,4,.01,`streamers run back at`),r(l,n,`silkLit`,0,6,.05,`lit side vs shadow side`),r(l,n,`silkHeadGlow`,0,3,.01,`head end runs brighter`),r(l,n,`silkOpacity`,0,1.5,.01,`opacity`),r(l,n,`silkSoftFade`,.02,3,.01,`soft fade (m)`);let u=t.addFolder(`3 · The ordered frost lattice`);r(u,n,`latticeCount`,1,200,1,`in the trail`),r(u,n,`latticeLife`,.2,8,.05,`one lasts`),r(u,n,`latticeLead`,-12,4,.05,`laid down ahead by (m)`),r(u,n,`latticeRadius`,0,4,.01,`off the axis (m)`),r(u,n,`latticeCarry`,0,1,.01,`keeps the head's speed`),r(u,n,`latticeFall`,-1,3,.01,`settles at (m/s)`),r(u,n,`latticeSpread`,0,4,.01,`drifts out at (m/s)`),r(u,n,`latticeDrag`,.05,8,.05,`drag`),r(u,n,`latticeSize`,.02,1,.005,`flake radius (m)`),r(u,n,`latticeSizeVariance`,0,1,.01,`size spread`),r(u,n,`latticeBig`,0,1,.01,`large (fraction)`),r(u,n,`latticeBigScale`,1,8,.05,`large, x`),r(u,n,`latticeSpin`,0,2,.005,`spins (turns/s)`),r(u,n,`latticeTumble`,0,2,.005,`flips (turns/s)`),r(u,n,`latticeFill`,0,1.5,.01,`body`),r(u,n,`latticeEdgeGlow`,0,5,.01,`lines`),r(u,n,`latticeSoft`,0,.3,.005,`body softness`),r(u,n,`latticeTwinkle`,0,1,.01,`twinkle`),r(u,n,`latticeTwinkleSpeed`,0,12,.05,`twinkle speed`),r(u,n,`latticeSoftFade`,.02,3,.01,`soft fade (m)`),r(u,n,`latticeBurst`,1,140,1,`strike: thrown`),r(u,n,`latticeBurstLife`,.1,4,.01,`strike: they last`),r(u,n,`latticeBurstThrow`,0,30,.1,`strike: thrown at (m/s)`),r(u,n,`latticeBurstDrag`,.05,8,.05,`strike: drag`),u.addColor(n,`colorLattice`).name(`body`),u.addColor(n,`colorLatticeEdge`).name(`lines`);let d=t.addFolder(`4 · The glinting ice shards`);r(d,n,`shardCount`,1,200,1,`gems`),r(d,n,`shardSplinters`,0,1,.01,`splinters alongside them`),r(d,n,`shardLife`,.1,4,.01,`one lasts`),r(d,n,`shardLead`,-8,4,.05,`comes off ahead by (m)`),r(d,n,`shardRadius`,0,3,.01,`born within (m)`),r(d,n,`shardThrow`,0,20,.05,`thrown at (m/s)`),r(d,n,`shardForward`,0,3,.01,`along the heading`),r(d,n,`shardSpread`,0,3,.01,`off the axis`),r(d,n,`shardCarry`,0,1.4,.01,`keeps the head's speed`),r(d,n,`shardDrag`,.05,8,.05,`drag`),r(d,n,`shardGravity`,0,20,.05,`gravity`),r(d,n,`shardSize`,.01,.8,.005,`size (m)`),r(d,n,`shardSizeVariance`,0,1,.01,`size spread`),r(d,n,`shardLong`,1,5,.05,`slenderest, x`),r(d,n,`shardSpin`,0,4,.01,`tumble (turns/s)`),r(d,n,`shardGrowIn`,.01,.6,.005,`snaps to size over`),r(d,n,`shardShrinkOut`,.1,1,.01,`shrink starts at`),r(d,n,`shardBands`,1,12,1,`facet steps`),r(d,n,`shardPosterize`,0,1,.01,`pushed toward the steps`),r(d,n,`shardTip`,0,3,.01,`light through the points`),r(d,n,`shardTipStart`,0,1,.01,`points start at`),r(d,n,`shardBack`,0,3,.01,`light through the shadow side`),r(d,n,`shardBackPower`,.1,8,.05,`how tight that is`),r(d,n,`shardTwinkle`,0,1,.01,`facet glint blinks`),r(d,n,`shardTwinkleSpeed`,0,10,.05,`blink speed`),r(d,n,`shardFlash`,0,2,.01,`flash when struck off`),r(d,n,`shardFlashLife`,.01,.6,.005,`that flash lasts`),r(d,n,`shardIntensity`,0,6,.01,`intensity`),r(d,n,`shardRolloff`,.05,2,.01,`body roll-off`),r(d,n,`shardSoftFade`,.02,2,.01,`soft fade (m)`),r(d,n,`shardBurst`,1,320,1,`strike: thrown`),r(d,n,`shardBurstLife`,.1,3,.01,`strike: they last`),r(d,n,`shardBurstThrow`,0,40,.1,`strike: thrown at (m/s)`),r(d,n,`shardBurstDrag`,.05,8,.05,`strike: drag`),r(d,n,`shardBurstSize`,.01,.6,.005,`strike: size (m)`),r(d,n,`glintSize`,0,12,.05,`glint reach, x the shard`),r(d,n,`glintChance`,0,1,.01,`glint chance`),r(d,n,`glintSpeed`,0,10,.05,`glint speed`),r(d,n,`glintCoreTight`,1,40,.5,`glint core tightness`),r(d,n,`glintRays`,0,4,.01,`glint rays`),r(d,n,`glintRaySharp`,1,60,.5,`glint ray thinness`),r(d,n,`glintIntensity`,0,8,.01,`glint intensity`),r(d,n,`glintSoftFade`,.02,2,.01,`glint soft fade (m)`),d.addColor(n,`colorGlintCore`).name(`glint core`),d.addColor(n,`colorGlint`).name(`glint rays`);let f=t.addFolder(`5 · The refractive distortion`);r(f,n,`warpSize`,.5,16,.1,`proxy width (m)`),r(f,n,`warpLens`,0,3,.01,`the glass ball`),r(f,n,`warpLensSize`,.05,1,.01,`ball radius, x`),r(f,n,`warpLensPower`,.2,6,.05,`ball falloff`),r(f,n,`warpBow`,0,3,.01,`bow wave`),r(f,n,`warpBowRadius`,.05,1,.01,`bow radius, x`),r(f,n,`warpBowWidth`,.01,.5,.005,`bow width`),r(f,n,`warpRing`,0,3,.01,`rings shed`),r(f,n,`warpRingRate`,0,8,.05,`rings per second`),r(f,n,`warpRingWidth`,.01,.6,.005,`ring width`),r(f,n,`warpBurst`,0,4,.01,`strike: ring`),r(f,n,`warpBurstLife`,.05,3,.01,`strike: ring lasts`),r(f,n,`warpBurstSpeed`,0,40,.1,`strike: ring runs at (m/s)`),r(f,n,`warpBurstSize`,0,6,.05,`strike: proxy grows, x`),r(f,n,`warpBurstWidth`,.01,.8,.005,`strike: ring width`),r(f,n,`warpStrength`,0,4,.01,`strength`);let p=t.addFolder(`The strike, camera & lights`);r(p,n,`impactShake`,0,1,.005,`impact shake`),r(p,n,`shakeDuration`,.05,2,.01,`shake decay`),r(p,n,`rumble`,0,.3,.002,`flight rumble`),r(p,n,`burnShake`,0,.3,.002,`break-up rumble`),r(p,n,`lightIntensity`,0,160,.5,`crystal light`),r(p,n,`lightRadius`,.5,60,.1,`crystal light radius`),r(p,n,`lightShimmer`,0,1,.01,`crystal light shimmer`),r(p,n,`lightShimmerSpeed`,.5,40,.1,`shimmer speed`),p.addColor(n,`lightColor`).name(`crystal light colour`),r(p,n,`wakeLightIntensity`,0,160,.5,`wake light`),r(p,n,`wakeLightRadius`,.5,60,.1,`wake light radius`),r(p,n,`wakeLightBack`,0,20,.1,`wake light sits back (m)`),r(p,n,`wakeBreath`,0,1,.01,`wake light breath`),r(p,n,`wakeBreathSpeed`,.2,20,.1,`breath speed`),p.addColor(n,`wakeLightColor`).name(`wake light colour`),this.glacialFolder=t}_buildDrone(){let t=this.gui.addFolder(`✈  Sentinel Drone`),n=T.drone,r=e.range,i=t.addFolder(`The summon`);r(i,n,`range`,2,20,.1,`kill ring radius (m)`),r(i,n,`cooldown`,0,10,.05,`cooldown after recall`),r(i,n,`deployTime`,.2,4,.01,`deploys over (s)`),r(i,n,`recallTime`,.2,4,.01,`recalls over (s)`),r(i,n,`launchHeight`,.5,4,.01,`appears at (m)`),r(i,n,`deployShake`,0,.5,.005,`arrival rumble`),i.add(n,`watch`).name(`caster watches it`),e.castAnimation(i,n);let a=t.addFolder(`The airframe`);r(a,n,`size`,.5,6,.01,`span (m)`),r(a,n,`altitude`,1,10,.05,`hover height (m)`),r(a,n,`bladeSpeed`,0,60,.1,`rotor speed (rev/s)`),r(a,n,`bladeSpinUp`,.05,4,.01,`spin-up (s)`),r(a,n,`bladeBlur`,0,1.5,.01,`rotor blur`),a.add(n,`counterRotate`).name(`counter-rotate`),a.addColor(n,`rimColor`).name(`rim colour`),r(a,n,`rimStrength`,0,2,.01,`rim`),r(a,n,`rimPower`,.5,8,.05,`rim tightness`),a.addColor(n,`revealColor`).name(`print edge colour`),r(a,n,`revealWidth`,.005,.5,.005,`print edge (m)`),r(a,n,`revealGlow`,0,20,.1,`print edge glow`),r(a,n,`navLights`,0,4,.01,`nav lights`),r(a,n,`navSize`,.02,.4,.005,`nav light size (m)`),r(a,n,`strobeRate`,0,6,.05,`strobe (flashes/s)`),a.addColor(n,`navColorFront`).name(`front lamps`),a.addColor(n,`navColorBack`).name(`rear lamps`);let o=t.addFolder(`The hover`);r(o,n,`hoverAmplitude`,0,.6,.005,`bob (m)`),r(o,n,`hoverFrequency`,0,3,.01,`bobs/s`),r(o,n,`sway`,0,.2,.001,`wobble (rad)`),r(o,n,`swaySpeed`,0,4,.01,`wobble speed`),r(o,n,`bank`,0,.9,.005,`lean into speed (rad)`),r(o,n,`bankRate`,1e-4,.5,1e-4,`lean lag`),r(o,n,`aimPitch`,0,1,.01,`nose dips onto target`);let s=t.addFolder(`Flight & control`);r(s,n,`maxSpeed`,.5,25,.1,`top speed (m/s)`),r(s,n,`acceleration`,5e-4,.6,5e-4,`throttle lag`),r(s,n,`leash`,2,40,.1,`leash (m)`),r(s,n,`turnRate`,5e-4,.6,5e-4,`heading lag`),r(s,n,`stickDeadZone`,0,.5,.01,`stick dead zone`),r(s,n,`stickExpo`,.5,4,.05,`stick expo`),r(s,n,`handDeadZone`,0,.8,.01,`hand dead zone (ndc)`),r(s,n,`handFullRange`,.1,1,.01,`hand full stick (ndc)`),r(s,n,`downwash`,0,120,1,`floor dust (particles/s)`),r(s,n,`downwashSize`,.1,2.5,.01,`floor dust size`);let c=t.addFolder(`The range ring`);r(c,n,`ringWidth`,.02,1,.005,`band width (m)`),r(c,n,`ringGlow`,0,4,.01,`band glow`),r(c,n,`ringSoftness`,.005,.4,.005,`softness`),r(c,n,`ringFill`,0,.6,.005,`interior wash`),r(c,n,`ringTicks`,0,96,1,`ticks`),r(c,n,`ringTickLength`,0,1.2,.01,`tick length (m)`),r(c,n,`ringTickWidth`,.02,.9,.01,`tick duty`),r(c,n,`ringTickSpin`,-.5,.5,.005,`tick spin (rev/s)`),r(c,n,`ringSweep`,0,2,.01,`radar sweep`),r(c,n,`ringSweepSpeed`,0,2,.01,`sweep (rev/s)`),r(c,n,`ringPulse`,0,3,.01,`hot pulses`),r(c,n,`ringOpacity`,0,1,.01,`opacity`),c.addColor(n,`colorRing`).name(`watching`),c.addColor(n,`colorRingHot`).name(`hunting`);let l=t.addFolder(`The searchlight`);r(l,n,`beamAngle`,1,30,.1,`half-angle (deg)`),r(l,n,`beamIntensity`,0,2,.01,`cone`),r(l,n,`beamEdge`,.2,6,.05,`edge softness`),r(l,n,`beamFalloff`,0,3,.01,`fades toward the floor`),r(l,n,`beamNoise`,0,1,.01,`dust in the beam`),r(l,n,`beamNoiseScale`,.2,8,.05,`dust scale`),r(l,n,`beamSwing`,1e-4,.5,1e-4,`swing lag`),r(l,n,`spotIntensity`,0,3,.01,`pool on the floor`),r(l,n,`spotLight`,0,40,.1,`floor light`),r(l,n,`spotLightRadius`,.5,20,.1,`floor light radius`),l.addColor(n,`colorBeam`).name(`watching`),l.addColor(n,`colorBeamHot`).name(`hunting`);let u=t.addFolder(`Targeting`);r(u,n,`aimTurnRate`,1e-4,.5,1e-4,`turn-onto lag`),r(u,n,`lockTime`,.02,3,.01,`lock time (s)`),r(u,n,`lockCone`,.02,1.2,.01,`fires within (rad)`),r(u,n,`aimHeight`,0,1,.01,`aims at (body height)`),r(u,n,`retarget`,0,3,.01,`between targets (s)`),r(u,n,`reticleSize`,.2,4,.01,`reticle size (m)`),r(u,n,`reticleGlow`,0,5,.01,`reticle glow`),u.addColor(n,`colorReticle`).name(`locking`),u.addColor(n,`colorLocked`).name(`locked`);let d=t.addFolder(`The burst`);r(d,n,`rounds`,1,24,1,`rounds`),r(d,n,`burstTime`,.05,2,.01,`over (s)`),r(d,n,`tracerSpeed`,10,200,1,`tracer speed (m/s)`),r(d,n,`tracerSize`,.02,.4,.005,`tracer width (m)`),r(d,n,`tracerLength`,.1,6,.05,`tracer length (m)`),r(d,n,`spread`,0,.2,.001,`dispersion (rad)`),r(d,n,`muzzleSize`,0,2,.01,`muzzle flash (m)`),r(d,n,`muzzleLight`,0,200,1,`muzzle light`),d.add(n,`casings`).name(`eject casings`),r(d,n,`impactSparks`,0,80,1,`impact sparks`),d.add(n,`scorch`).name(`scorch the floor`),r(d,n,`fireShake`,0,.5,.005,`recoil shake`),r(d,n,`fireFlash`,0,.4,.005,`screen flash`),d.addColor(n,`colorTracer`).name(`tracer`),d.addColor(n,`colorTracerTail`).name(`tracer tail`),d.addColor(n,`colorFlash`).name(`flash`),d.addColor(n,`colorSpark`).name(`sparks`);let f=d.addFolder(`The hit`);r(f,n.hit,`impulse`,0,20,.1,`thrown at (m/s)`),r(f,n.hit,`lift`,0,10,.1,`lifted (m/s)`),r(f,n.hit,`spin`,0,5,.05,`torque`);let p=t.addFolder(`The body light`);r(p,n,`lightIntensity`,0,60,.5,`intensity`),r(p,n,`lightRadius`,.5,30,.1,`radius`),p.addColor(n,`lightColor`).name(`colour`),this.droneFolder=t}_buildPhoenix(){let t=this.gui.addFolder(`🔥  Serpent Tide Field`),n=T.phoenix,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`zoneRadius`,1,14,.1,`field radius (m)`),r(i,n,`speed`,4,90,.5,`seed speed (m/s)`),r(i,n,`seedHeight`,0,3,.01,`seed leaves at (m)`),r(i,n,`seedArc`,0,6,.05,`seed lob (m)`),r(i,n,`seedTrail`,0,400,1,`seed embers/s`),r(i,n,`seedSize`,.05,1.5,.01,`seed comet (m)`),r(i,n,`lifetime`,1,40,.1,`hunts for (s)`),r(i,n,`fadeTime`,.1,6,.01,`burns out over (s)`),r(i,n,`cooldown`,0,15,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The eruption`);r(a,n,`eruptionEmbers`,0,600,1,`embers thrown up`),r(a,n,`eruptionLight`,0,300,1,`light punch`),r(a,n,`eruptionShake`,0,1.5,.005,`shake`),r(a,n,`eruptionFlash`,0,.6,.005,`screen flash`),r(a,n,`spreadTime`,.05,3,.01,`scorch spreads over (s)`);let o=t.addFolder(`1 · The phoenix`),s=o.addFolder(`The flight`);r(s,n,`wingspan`,1,12,.05,`wingspan (m)`),r(s,n,`altitude`,.5,8,.05,`hover height (m)`),r(s,n,`riseTime`,.1,4,.01,`rises over (s)`),r(s,n,`riseFrom`,-3,0,.01,`rises from (m)`),r(s,n,`hoverAmplitude`,0,.6,.005,`bob (m)`),r(s,n,`hoverFrequency`,.05,3,.01,`bobs/s`),r(s,n,`sway`,0,.2,.001,`wobble (rad)`),r(s,n,`swaySpeed`,.1,4,.01,`wobble speed`),r(s,n,`flapSpeed`,.1,4,.01,`flap rate`),r(s,n,`turnRate`,1e-4,.2,1e-4,`turn (fraction left/s)`),r(s,n,`bank`,0,1.2,.01,`bank (rad)`),r(s,n,`bankRate`,.001,.5,.001,`bank rate`),r(s,n,`aimPitch`,0,1,.01,`head dips onto target`),r(s,n,`divePitch`,0,1.5,.01,`dive pitch (rad)`),r(s,n,`burnClimb`,0,5,.05,`lifts as it burns (m/s)`),r(s,n,`flareStrength`,0,3,.01,`flares as it acts`);let c=o.addFolder(`The fire it is made of`);r(c,n,`tempCore`,1500,8e3,10,`core (K)`),r(c,n,`tempEdge`,1e3,4e3,10,`edge (K)`),r(c,n,`emissionCurve`,.5,6,.05,`radiance exponent`),r(c,n,`palette`,0,1,.01,`radiator → palette`),c.addColor(n,`colorCore`).name(`core`),c.addColor(n,`colorMid`).name(`mid`),c.addColor(n,`colorEdge`).name(`edge`),c.addColor(n,`colorEmber`).name(`ember`),r(c,n,`bodyHeat`,0,1.5,.01,`plumage heat`),r(c,n,`rimPower`,.5,8,.05,`rim power`),r(c,n,`rimStrength`,0,4,.01,`rim heat`),r(c,n,`flameScale`,.2,6,.05,`flame scale (1/m)`),r(c,n,`flameRise`,0,6,.05,`flames climb (m/s)`),r(c,n,`flameStrength`,0,2,.01,`flames move the heat`),r(c,n,`lick`,0,5,.05,`rim drags them up`),r(c,n,`paintShow`,0,1.5,.01,`painted plumage shows`),r(c,n,`emission`,0,8,.05,`emission`),r(c,n,`featherBurn`,0,1,.01,`feather edges flicker`),r(c,n,`auraSize`,0,.3,.005,`aura stand-off (m)`),r(c,n,`auraStrength`,0,4,.01,`aura`),r(c,n,`auraThreshold`,0,1,.01,`aura sparseness`),r(c,n,`revealWidth`,.01,1,.005,`molten edge (m)`),r(c,n,`revealGlow`,0,20,.1,`molten edge glow`);let l=o.addFolder(`The hunt`);r(l,n,`fireRange`,1,30,.1,`engages within (m)`),r(l,n,`retarget`,0,3,.01,`between bodies (s)`),r(l,n,`aimTime`,.02,2,.01,`comes onto a body in (s)`),r(l,n,`lockCone`,.02,1.5,.01,`spits within (rad)`),r(l,n,`aimHeight`,0,1,.01,`aims at (of height)`),r(l,n,`spread`,0,.3,.001,`dispersion (rad)`);let u=o.addFolder(`The volley`);r(u,n,`volleyRounds`,1,12,1,`fireballs per body`),r(u,n,`volleyInterval`,.02,1,.01,`between them (s)`),r(u,n,`fireballSpeed`,3,80,.5,`speed (m/s)`),r(u,n,`fireballSize`,.05,1.5,.01,`head radius (m)`),r(u,n,`fireballTail`,.2,8,.05,`wake (m)`),r(u,n,`fireballArc`,0,1.5,.01,`lob`),r(u,n,`fireballHoming`,1e-4,.9,1e-4,`homing (fraction left/s)`);let d=u.addFolder(`The comet`);r(d,n,`fireballIntensity`,0,16,.05,`emission`),r(d,n,`fireballWakeWidth`,.1,1.5,.01,`wake pinch`),r(d,n,`fireballWakeSpread`,0,2,.01,`wake swell`),r(d,n,`fireballPlume`,1,3,.01,`plume`),r(d,n,`fireballBulge`,0,.8,.01,`lobes`),r(d,n,`fireballShred`,0,3,.01,`fringe shred`),r(d,n,`fireballNoiseScale`,.5,8,.05,`turbulence scale`),r(d,n,`fireballFlow`,0,2,.01,`gas hangs back`),r(d,n,`fireballBuoyancy`,0,6,.05,`buoyancy`),r(d,n,`fireballVortex`,0,3,.01,`roll-up`),r(d,n,`fireballDetach`,0,2,.01,`tears into puffs`),r(d,n,`fireballSoftness`,.05,1,.01,`softness`),r(d,n,`fireballTailHeat`,0,1,.01,`wake heat`),r(d,n,`fireballDensity`,0,4,.01,`density`),r(d,n,`fireballSoot`,0,5,.01,`soot`),r(d,n,`fireballSteps`,6,48,1,`march steps`),r(d,n,`fireballHalo`,0,3,.01,`halo`),r(d,n,`trailRate`,0,200,1,`shed / s each`),r(u,n,`spitFlash`,0,3,.01,`flash off the beak (m)`),r(u,n,`spitLight`,0,120,.5,`spit light`),r(u,n,`spitShake`,0,.5,.005,`spit shake`),r(u,n,`impactRadius`,.2,5,.05,`burst (m)`),r(u,n,`impactSparks`,0,120,1,`impact sparks`),u.add(n,`impactScorch`).name(`scorches under the body`),r(u,n,`hitShake`,0,1,.005,`hit shake`),r(u,n,`hitFlash`,0,.5,.005,`hit flash`),r(u,n,`fireballLight`,0,160,.5,`hit light`);let f=u.addFolder(`The kick it lands`);r(f,n.hit,`impulse`,0,30,.1,`impulse (m/s)`),r(f,n.hit,`lift`,0,20,.1,`lift`),r(f,n.hit,`spin`,0,8,.05,`spin`);let p=o.addFolder(`The talons`);r(p,n,`kickRange`,0,12,.1,`kicks within (m)`),r(p,n,`kickTime`,.2,3,.01,`dive and back (s)`),r(p,n,`kickHeight`,-.5,1.5,.01,`stops above the chest (m)`),r(p,n,`kickBurst`,.2,6,.05,`gout of fire (m)`),r(p,n,`kickShake`,0,1.5,.005,`shake`),r(p,n.kickHit,`impulse`,0,40,.1,`impulse (m/s)`),r(p,n.kickHit,`lift`,0,25,.1,`lift`),r(p,n.kickHit,`spin`,0,10,.05,`spin`);let m=t.addFolder(`2 · The serpentine fire trails`);r(m,n,`serpents`,0,6,1,`serpents`),r(m,n,`serpentGrowTime`,.05,5,.01,`grow out over (s)`),r(m,n,`serpentRadius`,.1,1.5,.01,`orbit (of field radius)`),r(m,n,`serpentWeave`,0,.9,.01,`S-bend swing`),r(m,n,`serpentWaves`,1,8,1,`bends per lap`),r(m,n,`serpentHeight`,0,2,.01,`rise and dip (m)`),r(m,n,`serpentLift`,0,2,.01,`spine height (m)`),r(m,n,`serpentLength`,.05,1,.01,`trail (of a lap)`),r(m,n,`serpentSpeed`,-1.5,1.5,.01,`laps/s`),r(m,n,`serpentWidth`,.05,2,.01,`width (m)`),r(m,n,`serpentFloorWidth`,0,4,.05,`floor pool (m)`),r(m,n,`serpentNoiseScale`,.2,6,.05,`noise scale`),r(m,n,`serpentFlow`,-6,6,.05,`flow`),r(m,n,`serpentRise`,0,4,.05,`rise`),r(m,n,`serpentShred`,0,3,.01,`shred`),r(m,n,`serpentHeadGlow`,0,4,.01,`head glow`),r(m,n,`serpentIntensity`,0,8,.05,`intensity`),r(m,n,`serpentFloorGlow`,0,2,.01,`floor glow`),r(m,n,`serpentEmbers`,0,120,1,`embers/s off each head`);let h=t.addFolder(`3 · The wispy flame waves`);r(h,n,`skirtRadius`,.05,1.5,.01,`ring (of field radius)`),r(h,n,`skirtHeight`,.1,6,.05,`height (m)`),r(h,n,`skirtRiseTime`,.05,3,.01,`stands up in (s)`),r(h,n,`skirtFlare`,-.5,1.5,.01,`top leans out`),r(h,n,`skirtBreathe`,0,.4,.005,`breathes`),r(h,n,`skirtNoiseScale`,.1,4,.05,`noise scale`),r(h,n,`skirtRise`,0,5,.05,`tongues climb (m/s)`),r(h,n,`skirtShred`,0,3,.01,`shred`),r(h,n,`skirtWisp`,0,2,.01,`wisps`),r(h,n,`skirtWaveSpeed`,-3,3,.01,`waves/s`),r(h,n,`skirtWaveDepth`,0,1,.01,`wave depth`),r(h,n,`skirtHeat`,0,2,.01,`heat`),r(h,n,`skirtIntensity`,0,8,.05,`intensity`),r(h,n,`skirtOpacity`,0,2,.01,`opacity`),r(h,n,`smokeRate`,0,80,1,`smoke/s`),r(h,n,`smokeOpacity`,0,1,.01,`smoke opacity`);let g=t.addFolder(`4 · The ground scorch`);r(g,n,`scorchRadius`,.2,2,.01,`reach (of field radius)`),r(g,n,`scorchDark`,0,1,.01,`darkening`),g.addColor(n,`colorScorch`).name(`char`),r(g,n,`crackScale`,.2,5,.05,`plates per metre`),r(g,n,`crackWidth`,.005,.4,.005,`crack width`),r(g,n,`crackGlow`,0,8,.05,`crack glow`),r(g,n,`crackReach`,.1,1.5,.01,`cracks run out to`),r(g,n,`groundEmbers`,0,5,.05,`embers in the crust`);let _=t.addFolder(`5 · The floating embers`);r(_,n,`emberRate`,0,500,1,`embers/s over the field`),r(_,n,`bodyEmbers`,0,300,1,`embers/s off the bird`),r(_,n,`emberSize`,.01,.4,.005,`size (m)`),r(_,n,`emberLife`,.2,8,.05,`life (s)`),r(_,n,`emberRise`,-2,6,.05,`lift (m/s²)`),r(_,n,`emberGlow`,0,8,.05,`glow`);let v=t.addFolder(`6 · The sub-surface glow`);r(v,n,`glowRadius`,.2,2.5,.01,`reach (of field radius)`),r(v,n,`glowIntensity`,0,6,.05,`intensity`),r(v,n,`glowPulse`,0,1,.01,`breath`),r(v,n,`glowPulseSpeed`,.1,8,.05,`breath speed`),v.addColor(n,`colorGlow`).name(`colour`);let y=t.addFolder(`The light`);r(y,n,`lightIntensity`,0,120,.5,`the bird`),r(y,n,`lightRadius`,1,40,.1,`bird light radius`),y.addColor(n,`lightColor`).name(`bird light colour`),r(y,n,`lightGutter`,0,1,.01,`gutter`),r(y,n,`lightGutterSpeed`,.5,30,.1,`gutter speed`),r(y,n,`fieldLight`,0,120,.5,`the pyre`),r(y,n,`fieldLightRadius`,1,40,.1,`pyre light radius`),this.phoenixFolder=t}_buildMonowheel(){let t=this.gui.addFolder(`◎  Monowheel Bot`),n=T.monowheel,r=e.range,i=t.addFolder(`The summon`);r(i,n,`range`,2,20,.1,`kill ring radius (m)`),r(i,n,`cooldown`,0,10,.05,`cooldown after recall`),r(i,n,`deployTime`,.2,4,.01,`deploys over (s)`),r(i,n,`recallTime`,.2,4,.01,`recalls over (s)`),r(i,n,`deployDistance`,0,6,.05,`appears ahead by (m)`),r(i,n,`deployShake`,0,.5,.005,`arrival rumble`),i.add(n,`watch`).name(`caster watches it`),e.castAnimation(i,n);let a=t.addFolder(`The chassis`);r(a,n,`size`,.5,4,.01,`height (m)`),a.addColor(n,`rimColor`).name(`rim colour`),r(a,n,`rimStrength`,0,2,.01,`rim`),r(a,n,`rimPower`,.5,8,.05,`rim tightness`),a.addColor(n,`revealColor`).name(`print edge colour`),r(a,n,`revealWidth`,.005,.5,.005,`print edge (m)`),r(a,n,`revealGlow`,0,20,.1,`print edge glow`);let o=t.addFolder(`The balance`);r(o,n,`lean`,0,.8,.005,`lean into speed (rad)`),r(o,n,`leanRate`,1e-4,.5,1e-4,`lean lag`),r(o,n,`bankIntoTurns`,0,.6,.005,`lean into turns`),r(o,n,`recoil`,0,.3,.002,`recoil rock (rad)`),r(o,n,`wobble`,0,.1,.001,`idle wobble (rad)`),r(o,n,`wobbleSpeed`,0,6,.01,`wobble speed`);let s=t.addFolder(`The drive`);r(s,n,`maxSpeed`,.5,20,.1,`top speed (m/s)`),r(s,n,`acceleration`,5e-4,.6,5e-4,`throttle lag`),r(s,n,`leash`,2,40,.1,`leash (m)`),r(s,n,`turnRate`,5e-4,.6,5e-4,`steering lag`),r(s,n,`stickDeadZone`,0,.5,.01,`stick dead zone`),r(s,n,`stickExpo`,.5,4,.05,`stick expo`),r(s,n,`handDeadZone`,0,.8,.01,`hand dead zone (ndc)`),r(s,n,`handFullRange`,.1,1,.01,`hand full stick (ndc)`),r(s,n,`treadDust`,0,160,1,`tread dust (particles/s)`),r(s,n,`treadDustSize`,.1,2.5,.01,`tread dust size`);let c=t.addFolder(`The range ring`);r(c,n,`ringWidth`,.02,1,.005,`band width (m)`),r(c,n,`ringGlow`,0,4,.01,`band glow`),r(c,n,`ringSoftness`,.005,.4,.005,`softness`),r(c,n,`ringFill`,0,.6,.005,`interior wash`),r(c,n,`ringTicks`,0,96,1,`ticks`),r(c,n,`ringTickLength`,0,1.2,.01,`tick length (m)`),r(c,n,`ringTickWidth`,.02,.9,.01,`tick duty`),r(c,n,`ringTickSpin`,-.5,.5,.005,`tick spin (rev/s)`),r(c,n,`ringSweep`,0,2,.01,`radar sweep`),r(c,n,`ringSweepSpeed`,0,2,.01,`sweep (rev/s)`),r(c,n,`ringPulse`,0,3,.01,`hot pulses`),r(c,n,`ringOpacity`,0,1,.01,`opacity`),c.addColor(n,`colorRing`).name(`watching`),c.addColor(n,`colorRingHot`).name(`hunting`);let l=t.addFolder(`The headlamp`);r(l,n,`beamAngle`,1,30,.1,`half-angle (deg)`),r(l,n,`beamIntensity`,0,2,.01,`cone`),r(l,n,`beamEdge`,.2,6,.05,`edge softness`),r(l,n,`beamFalloff`,0,3,.01,`fades toward the floor`),r(l,n,`beamNoise`,0,1,.01,`dust in the beam`),r(l,n,`beamNoiseScale`,.2,8,.05,`dust scale`),r(l,n,`beamSwing`,1e-4,.5,1e-4,`swing lag`),r(l,n,`headlightReach`,.5,15,.1,`lights ahead by (m)`),r(l,n,`spotIntensity`,0,3,.01,`pool on the floor`),r(l,n,`spotLight`,0,40,.1,`floor light`),r(l,n,`spotLightRadius`,.5,20,.1,`floor light radius`),l.addColor(n,`colorBeam`).name(`watching`),l.addColor(n,`colorBeamHot`).name(`hunting`);let u=t.addFolder(`Targeting`);r(u,n,`aimTurnRate`,1e-4,.5,1e-4,`turn-onto lag`),r(u,n,`lockTime`,.02,3,.01,`lock time (s)`),r(u,n,`lockCone`,.02,1.2,.01,`fires within (rad)`),r(u,n,`aimHeight`,0,1,.01,`aims at (body height)`),r(u,n,`retarget`,0,3,.01,`between targets (s)`),r(u,n,`reticleSize`,.2,4,.01,`reticle size (m)`),r(u,n,`reticleGlow`,0,5,.01,`reticle glow`),u.addColor(n,`colorReticle`).name(`locking`),u.addColor(n,`colorLocked`).name(`locked`);let d=t.addFolder(`The burst`);r(d,n,`rounds`,1,24,1,`rounds (alternating guns)`),r(d,n,`burstTime`,.05,2,.01,`over (s)`),r(d,n,`tracerSpeed`,10,200,1,`tracer speed (m/s)`),r(d,n,`tracerSize`,.02,.4,.005,`tracer width (m)`),r(d,n,`tracerLength`,.1,6,.05,`tracer length (m)`),r(d,n,`spread`,0,.2,.001,`dispersion (rad)`),r(d,n,`muzzleSize`,0,2,.01,`muzzle flash core (m)`),r(d,n,`muzzleLength`,0,3,.01,`muzzle flame (m)`),r(d,n,`muzzleStreaks`,0,16,1,`muzzle flame streaks`),r(d,n,`muzzleLight`,0,200,1,`muzzle light`),d.add(n,`casings`).name(`eject casings`),r(d,n,`impactSparks`,0,80,1,`impact sparks`),d.add(n,`scorch`).name(`scorch the floor`),r(d,n,`fireShake`,0,.5,.005,`recoil shake`),r(d,n,`fireFlash`,0,.4,.005,`screen flash`),d.addColor(n,`colorTracer`).name(`tracer`),d.addColor(n,`colorTracerTail`).name(`tracer tail`),d.addColor(n,`colorFlash`).name(`flash`),d.addColor(n,`colorSpark`).name(`sparks`);let f=d.addFolder(`The hit`);r(f,n.hit,`impulse`,0,20,.1,`thrown at (m/s)`),r(f,n.hit,`lift`,0,10,.1,`lifted (m/s)`),r(f,n.hit,`spin`,0,5,.05,`torque`);let p=t.addFolder(`The body light`);r(p,n,`lightIntensity`,0,60,.5,`intensity`),r(p,n,`lightRadius`,.5,30,.1,`radius`),p.addColor(n,`lightColor`).name(`colour`),this.monowheelFolder=t}_buildShard(){let t=this.gui.addFolder(`✦  Corrupted Shard`),n=T.shard,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,1,12,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,300,1,`seed speed`),r(i,n,`lifetime`,.5,20,.05,`hold time`),r(i,n,`fadeTime`,.1,8,.01,`fade time`),r(i,n,`cooldown`,0,10,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The sequence`);r(a,n,`runeTime`,.05,2,.01,`rune opens over`),r(a,n,`crystalDelay`,0,2,.01,`crystals start at`),r(a,n,`crystalTime`,.05,3,.01,`one rises over`),r(a,n,`crystalStagger`,0,2,.01,`first-to-last lag`),r(a,n,`crystalOvershoot`,0,.5,.005,`rise overshoot`),r(a,n,`crystalSettle`,.05,1.5,.01,`settle time`),r(a,n,`splashRise`,.05,1,.01,`crown rises over`),r(a,n,`splashHold`,0,1,.01,`crown hangs for`),r(a,n,`splashFall`,.1,3,.01,`crown falls over`),r(a,n,`mistDelay`,0,2,.01,`mist starts at`),r(a,n,`flareDelay`,0,3,.01,`flash ignites at`),r(a,n,`flareTime`,.02,2,.01,`flash lights over`),r(a,n,`fireDelay`,0,3,.01,`first beam after`),r(a,n,`pulseRate`,.05,6,.01,`pulse speed`),r(a,n,`pulseDepth`,0,2,.01,`pulse depth`);let o=t.addFolder(`1 · The ground rune`);r(o,n,`runeRailWidth`,.005,.2,.001,`rail width (m)`),r(o,n,`runeRailOuter`,.4,1.4,.005,`outer rail`),r(o,n,`runeRailTwin`,.4,1.3,.005,`twin rail`),r(o,n,`runeRailInner`,.2,1.2,.005,`inner rail`),r(o,n,`runeRailMid`,.1,1,.005,`star rail`),r(o,n,`runeRailHub`,.02,.6,.005,`hub`),r(o,n,`runeRailGlow`,0,6,.01,`rail glow`),r(o,n,`runeSpin`,-.2,.2,.001,`ring spin`),r(o,n,`runeGlyphs`,6,120,1,`glyphs`),r(o,n,`runeGlyphBand`,.05,1.2,.005,`band height (m)`),r(o,n,`runeGlyphSeat`,.3,1.3,.005,`band seat`),r(o,n,`runeGlyphWeight`,.01,.2,.001,`stroke weight`),r(o,n,`runeGlyphStrokes`,0,1,.01,`strokes kept`),r(o,n,`runeGlyphSweep`,0,4,.01,`read head`),r(o,n,`runeGlyphSweepSpeed`,-1,1,.005,`head speed`),r(o,n,`runeGlyphSweepWidth`,.01,.5,.005,`head width`),r(o,n,`runeGlyphFlicker`,0,1,.01,`glyph flicker`),r(o,n,`runeGlyphGlow`,0,6,.01,`glyph glow`),r(o,n,`runeStar`,0,4,.01,`hexagram`),r(o,n,`runeStarWidth`,.005,.15,.001,`star width (m)`),r(o,n,`runeStarSpin`,-.2,.2,.001,`star spin`),r(o,n,`runeHex`,0,4,.01,`hexagon`),r(o,n,`runeOrbits`,0,4,.01,`point circles`),r(o,n,`runeOrbitRadius`,.02,.3,.005,`circle radius`),r(o,n,`runeSpokes`,1,24,1,`spokes`),r(o,n,`runeSpokeWidth`,.004,.1,.001,`spoke width (m)`),r(o,n,`runeSpokeGlow`,0,4,.01,`spoke glow`),r(o,n,`runeTicks`,0,3,.01,`graduations`),r(o,n,`runeTickCount`,4,240,1,`tick count`),r(o,n,`runeTickWidth`,.02,1,.01,`tick width`),r(o,n,`runeTickLength`,.005,.3,.005,`tick length`),r(o,n,`runeWash`,0,2,.01,`inner wash`),r(o,n,`runeWashFalloff`,.2,6,.05,`wash falloff`),r(o,n,`runeGrain`,0,2,.01,`wash grain`),r(o,n,`runeGrainScale`,.2,10,.05,`grain scale`),r(o,n,`runeOpacity`,0,2,.01,`opacity`),r(o,n,`runeGlow`,0,3,.01,`glow`),r(o,n,`runeHeight`,.005,.2,.002,`hover height`),o.addColor(n,`colorRune`).name(`lines`),o.addColor(n,`colorRuneCore`).name(`line core`),o.addColor(n,`colorGlyph`).name(`glyphs`),o.addColor(n,`colorRuneWash`).name(`inner wash`),o.addColor(n,`colorRuneFront`).name(`opening front`);let s=t.addFolder(`2 · The crystal shards`);r(s,n,`crystals`,1,24,1,`crystals`),r(s,n,`spireHeight`,.5,8,.05,`spire height (m)`),r(s,n,`bladeHeight`,.3,6,.05,`blade height (m)`),r(s,n,`shardHeight`,.1,3,.05,`shard height (m)`),r(s,n,`crystalHeightJitter`,0,1,.01,`height jitter`),r(s,n,`crystalRadius`,.05,1.2,.01,`base radius (m)`),r(s,n,`crystalRadiusJitter`,0,1,.01,`radius jitter`),r(s,n,`bladeSeat`,.05,1,.005,`blade ring, x footprint`),r(s,n,`shardSeat`,.05,1.2,.005,`shard ring, x footprint`),r(s,n,`crystalSeatJitter`,0,1,.01,`seat jitter`),r(s,n,`bladeLean`,0,1.4,.01,`blade lean (rad)`),r(s,n,`shardLean`,0,1.5,.01,`shard lean (rad)`),r(s,n,`crystalLeanJitter`,0,1,.01,`lean jitter`),r(s,n,`crystalTwist`,0,2,.01,`twist`),r(s,n,`crystalFacets`,4,9,1,`facets`),r(s,n,`crystalTaper`,.02,.6,.005,`tip taper`),r(s,n,`crystalRough`,0,1,.01,`facet roughness`),r(s,n,`crystalBend`,0,.8,.01,`bend`),r(s,n,`crystalSinkTime`,.1,4,.01,`withdraw over`),r(s,n,`shatterChips`,0,400,1,`fragments on the way out`);let c=t.addFolder(`2 · What the stone is made of`);r(c,n,`gemDepthTint`,0,3,.01,`depth tint`),r(c,n,`gemFresnel`,0,5,.01,`rim gain`),r(c,n,`gemFresnelPower`,.5,6,.05,`rim power`),r(c,n,`gemDispersion`,0,1.5,.01,`dispersion`),r(c,n,`gemFacetSharp`,0,1,.01,`facet lift`),r(c,n,`gemScreenKey`,0,1,.01,`screen key`),r(c,n,`gemCleave`,0,2,.01,`cleavage planes`),r(c,n,`gemCleaveScale`,1,20,.1,`cleavage scale`),r(c,n,`gemVein`,0,5,.01,`corruption glow`),r(c,n,`gemVeinScale`,.5,10,.05,`corruption scale`),r(c,n,`gemVeinFlow`,0,3,.01,`corruption climb`),r(c,n,`gemVeinBase`,0,1,.01,`thins toward tip`),r(c,n,`gemVeinSharp`,.5,8,.05,`corruption sharpness`),r(c,n,`gemBaseDark`,0,.8,.005,`obsidian foot`),r(c,n,`gemTipFrost`,0,1,.01,`tip frost`),r(c,n,`gemTipStart`,0,1,.01,`frost starts at`),r(c,n,`gemGlint`,0,4,.01,`glints`),r(c,n,`gemGlintScale`,4,80,.5,`glint scale`),r(c,n,`gemGlintSpeed`,0,4,.01,`glint drift`),r(c,n,`gemGlow`,0,3,.01,`emissive master`),r(c,n,`gemEdgeGlow`,0,4,.01,`edge glow`),r(c,n,`gemBodyGlow`,0,2,.01,`body glow`),r(c,n,`gemBirthGlow`,0,10,.05,`birth flash`),r(c,n,`gemBirthFade`,.05,2,.01,`birth cools over`),r(c,n,`gemChargeGlow`,0,8,.05,`charge glow`),r(c,n,`gemCoreBleed`,0,5,.01,`lit by the flash`),r(c,n,`gemCoreBleedRadius`,.2,12,.05,`flash light reach`),r(c,n,`gemOpacity`,0,1,.01,`opacity`),r(c,n,`gemRoughness`,0,1,.01,`roughness`),r(c,n,`gemEnv`,0,3,.01,`reflections`),c.addColor(n,`colorGem`).name(`body`),c.addColor(n,`colorGemDeep`).name(`deep body`),c.addColor(n,`colorGemRim`).name(`rim`),c.addColor(n,`colorVein`).name(`corruption`),c.addColor(n,`colorGemTip`).name(`tip frost`),c.addColor(n,`colorGemBase`).name(`obsidian foot`);let l=t.addFolder(`3 · The radial water splash`);r(l,n,`splashRadius`,.1,1.2,.005,`crown seat, x footprint`),r(l,n,`splashHeight`,.1,5,.05,`crown height (m)`),r(l,n,`splashFingers`,4,60,1,`fingers`),r(l,n,`splashFingerDepth`,0,1,.01,`finger depth`),r(l,n,`splashFlare`,0,1,.01,`standing lean`),r(l,n,`splashLean`,0,3,.01,`falling lean`),r(l,n,`splashCurl`,0,.6,.01,`tip curl`),r(l,n,`splashWobble`,0,.3,.005,`wall wander`),r(l,n,`splashWobbleScale`,.5,6,.05,`wander scale`),r(l,n,`splashTear`,0,1,.01,`crest tear`),r(l,n,`splashFresnel`,0,4,.01,`rim gain`),r(l,n,`splashOpacity`,0,1,.01,`opacity`),r(l,n,`splashGlow`,0,3,.01,`glow`),r(l,n,`splashRipple`,.2,3,.01,`floor ring, x footprint`),r(l,n,`splashDrops`,0,600,1,`droplets`),r(l,n,`splashDropSpeed`,.5,16,.1,`droplet speed`),r(l,n,`splashDropSize`,.02,.4,.005,`droplet size`),r(l,n,`splashDropLife`,.2,4,.05,`droplet life`),l.addColor(n,`colorWater`).name(`water`),l.addColor(n,`colorWaterDeep`).name(`deep water`),l.addColor(n,`colorWaterRim`).name(`rim`),l.addColor(n,`colorWaterCrest`).name(`crest`),e.gradient(l,n,`colorDrop`,`Droplet gradient`);let u=t.addFolder(`4 · The dark mist tendrils`);r(u,n,`mistRate`,0,120,1,`rate`),r(u,n,`mistSize`,.1,4,.05,`size`),r(u,n,`mistLifetime`,.3,8,.05,`lifetime`),r(u,n,`mistSpeed`,0,4,.05,`speed`),r(u,n,`mistRise`,-1,3,.05,`rise`),r(u,n,`mistSwirl`,-4,4,.05,`coil speed`),r(u,n,`mistSwirlExpand`,0,2,.01,`coil widens by`),r(u,n,`mistOpacity`,0,1,.01,`opacity`),r(u,n,`mistTurbulence`,0,3,.01,`turbulence`),r(u,n,`mistBurst`,0,300,1,`gout as the floor breaks`),e.gradient(u,n,`colorMist`,`Mist gradient`);let d=t.addFolder(`5 · The glow flash`);r(d,n,`flareHeight`,.2,6,.05,`height (m)`),r(d,n,`flareSize`,.2,8,.05,`size (m)`),r(d,n,`flareCore`,0,3,.01,`white point`),r(d,n,`flareCoreSize`,.02,.5,.005,`point size`),r(d,n,`flareRays`,0,3,.01,`long rays`),r(d,n,`flareRayLength`,.1,1.2,.01,`ray length`),r(d,n,`flareRaySharp`,.5,12,.1,`ray sharpness`),r(d,n,`flareDiagonals`,0,2,.01,`diagonal rays`),r(d,n,`flareStreak`,0,3,.01,`lens streak`),r(d,n,`flareStreakLength`,.1,1.2,.01,`streak length`),r(d,n,`flareHalo`,0,3,.01,`halo`),r(d,n,`flareHaloFalloff`,.5,8,.05,`halo falloff`),r(d,n,`flareRing`,0,2,.01,`ring`),r(d,n,`flareRingRadius`,.1,1,.01,`ring radius`),r(d,n,`flareSpin`,-.5,.5,.005,`ray spin`),r(d,n,`flareFlicker`,0,1,.01,`flicker`),r(d,n,`flareChargeGain`,0,4,.05,`swell on charge`),r(d,n,`flareIgnite`,0,8,.05,`ignition pop`),r(d,n,`flareIntensity`,0,6,.05,`intensity`),r(d,n,`flareOpacity`,0,1,.01,`opacity`),d.addColor(n,`colorFlareCore`).name(`point`),d.addColor(n,`colorFlareGlow`).name(`rays`),d.addColor(n,`colorFlareHalo`).name(`halo`),d.addColor(n,`colorFlareStreak`).name(`streak`);let f=t.addFolder(`6 · The corrupted droplets`);r(f,n,`beadRate`,0,120,1,`bead rate`),r(f,n,`beadSize`,.02,.4,.005,`bead size`),r(f,n,`beadLifetime`,.3,8,.05,`bead lifetime`),r(f,n,`beadSpeed`,0,4,.05,`bead speed`),r(f,n,`beadRise`,-2,3,.05,`bead rise`),r(f,n,`beadSwirl`,-4,4,.05,`bead drift round`),r(f,n,`beadBurst`,0,400,1,`beads on ignition`),r(f,n,`glintRate`,0,120,1,`glint rate`),r(f,n,`glintSize`,.02,.3,.005,`glint size`),r(f,n,`glintLifetime`,.2,5,.05,`glint lifetime`),e.gradient(f,n,`colorBead`,`Bead gradient`),e.gradient(f,n,`colorGlint`,`Glint gradient`);let p=t.addFolder(`7 · The beam`);p.add(n,`laserEnabled`).name(`fires`),r(p,n,`laserRange`,1,30,.1,`range (m)`),r(p,n,`laserInterval`,.05,4,.01,`interval`),r(p,n,`laserWarmup`,0,2,.01,`warmup`),r(p,n,`laserVolley`,1,6,1,`targets per shot`),r(p,n,`laserLife`,.1,2,.01,`on screen for`),r(p,n,`laserWidth`,.1,4,.05,`thickness`),r(p,n,`laserAim`,0,1,.01,`aims up the body`),r(p,n,`laserShake`,0,2,.01,`shake`),r(p,n,`laserFlash`,0,2,.01,`flash`),r(p,n.laserHit,`impulse`,0,20,.1,`blow, back`),r(p,n.laserHit,`lift`,0,12,.1,`blow, up`),r(p,n.laserHit,`spin`,0,5,.05,`blow, torque`),r(p,n,`impactBeads`,0,300,1,`beads out of the wound`),r(p,n,`impactGlints`,0,300,1,`glints out of it`),r(p,n,`impactScorch`,0,3,.05,`mark under it (m)`);let m=t.addFolder(`7 · What the light burns`),h=n.burn;m.add(h,`enabled`).name(`burns bodies out`),r(m,h,`stain`,.1,8,.05,`violet takes over / second`),r(m,h,`onset`,0,4,.01,`flesh goes after`),r(m,h,`rate`,.05,6,.01,`body burnt / second`),r(m,h.look,`rimEmissive`,0,8,.05,`burnt rim glow`),r(m,h.look,`edgeEmissive`,0,16,.05,`burn line glow`),r(m,h.look,`edgeWidth`,.005,.4,.005,`burn line width`),m.addColor(h.look,`color`).name(`burnt flesh`),m.addColor(h.look,`rimColor`).name(`burnt rim`),m.addColor(h.look,`edgeColor`).name(`burn line`);let g=t.addFolder(`7 · The beam itself`);r(g,n,`beamRadius`,.01,.5,.005,`radius at target (m)`),r(g,n,`beamMuzzleRadius`,.01,.8,.005,`radius at the flash (m)`),r(g,n,`beamRadiusCurve`,.1,3,.05,`taper curve`),r(g,n,`beamFlare`,0,3,.01,`flare at target`),r(g,n,`beamFlareWidth`,.01,.6,.005,`flare length`),r(g,n,`beamRipple`,0,.6,.005,`ripple`),r(g,n,`beamRippleBands`,1,24,1,`ripple bands`),r(g,n,`beamRippleSpeed`,0,20,.1,`ripple speed`),r(g,n,`beamStrike`,.02,.6,.005,`arrives in`),r(g,n,`beamHold`,.05,.95,.005,`holds until`),r(g,n,`beamCoreFill`,.2,8,.05,`core weight`),r(g,n,`beamEdgePower`,.2,8,.05,`sheath power`),r(g,n,`beamSheath`,0,3,.01,`sheath gain`),r(g,n,`beamPulse`,0,4,.01,`racing charge`),r(g,n,`beamPulseBands`,1,24,1,`charge bands`),r(g,n,`beamPulseSpeed`,0,30,.1,`charge speed`),r(g,n,`beamPulseSharp`,1,20,.5,`charge sharpness`),r(g,n,`beamHeadGlow`,0,8,.05,`head glow`),r(g,n,`beamHeadWidth`,.01,.4,.005,`head width`),r(g,n,`beamMuzzleGlow`,0,8,.05,`muzzle glow`),r(g,n,`beamMuzzleWidth`,.01,.4,.005,`muzzle width`),r(g,n,`beamIntensity`,0,8,.05,`intensity`),r(g,n,`beamOpacity`,0,1,.01,`opacity`),r(g,n,`beamSoftFade`,.02,2,.01,`soft fade`),g.addColor(n,`colorBeamCore`).name(`core`),g.addColor(n,`colorBeamInner`).name(`inner`),g.addColor(n,`colorBeamOuter`).name(`sheath`),g.addColor(n,`colorBeamPulse`).name(`charge`);let _=t.addFolder(`Throw, ignition & hold`);r(_,n,`handHeight`,0,3,.01,`hand height`),r(_,n,`handForward`,-1,3,.01,`hand forward`),r(_,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(_,n,`muzzleSize`,.05,6,.05,`muzzle size`),r(_,n,`muzzleIntensity`,0,5,.01,`muzzle intensity`),r(_,n,`castFlash`,0,2,.01,`flash on release`),r(_,n,`seedBeads`,0,200,1,`beads off the hand`),r(_,n,`creepRate`,0,200,1,`beads off the seed`),r(_,n,`igniteFlash`,0,2,.01,`ignition flash`),r(_,n,`igniteShake`,0,3,.01,`landing shake`),r(_,n,`shakeDuration`,.1,4,.01,`shake duration`),r(_,n,`holdShake`,0,.5,.005,`hold rumble`),r(_,n,`rumble`,0,.5,.005,`creep rumble`),r(_,n,`stainLife`,.5,20,.1,`floor mark life`),r(_,n,`stainIntensity`,0,2,.01,`floor mark intensity`),_.addColor(n,`colorBurstA`).name(`shell inner`),_.addColor(n,`colorBurstB`).name(`shell mid`),_.addColor(n,`colorBurstC`).name(`shell core`),_.addColor(n,`colorScorch`).name(`floor mark`),_.addColor(n,`colorScorchEdge`).name(`floor mark edge`),_.addColor(n,`colorCastFlash`).name(`release flash`),_.addColor(n,`colorFlash`).name(`beam flash`);let v=t.addFolder(`Dynamic light`);r(v,n,`lightIntensity`,0,120,.5,`light intensity`),r(v,n,`lightRadius`,.5,50,.1,`light radius`),r(v,n,`lightHeight`,0,1,.01,`height, floor to flash`),r(v,n,`lightPulse`,0,1,.01,`owned by the pulse`),v.addColor(n,`lightColor`).name(`light colour`),this.shardFolder=t}_buildFrost(){let t=this.gui.addFolder(`❄️  Glacial Prison`),n=T.frost,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,1,8,.05,`prison radius (m)`),r(i,n,`range`,4,50,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`lifetime`,1,30,.1,`stands for (s)`),r(i,n,`fadeTime`,.1,8,.01,`thaws over (s)`),r(i,n,`cooldown`,0,15,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The landing`);r(a,n,`landShake`,0,1.5,.005,`shake`),r(a,n,`landLight`,0,300,1,`light punch`),r(a,n,`landGlints`,0,800,1,`glints thrown up`),r(a,n,`landMotes`,0,500,1,`frost off the rim`);let o=t.addFolder(`1 · Ice cylinder mesh`);r(o,n,`wallDelay`,0,1,.01,`stands at (s)`),r(o,n,`wallRiseTime`,.05,3,.01,`rises over (s)`),r(o,n,`wallHeight`,.5,12,.1,`height (m)`),r(o,n,`wallOpacity`,0,1,.01,`opacity`),r(o,n,`wallBody`,0,1,.01,`clear ice body`),r(o,n,`wallTopFade`,.1,1,.01,`thins from (of height)`),r(o,n,`wallRimPower`,.5,6,.05,`fresnel`),r(o,n,`wallRimGlow`,0,3,.01,`rim light`),r(o,n,`wallFrostScale`,.2,5,.01,`frost scale`),r(o,n,`wallFrost`,0,1.5,.01,`frosted`),r(o,n,`wallStriaScale`,.2,6,.05,`striation scale`),r(o,n,`wallFlow`,0,3,.01,`caustic climb (m/s)`),r(o,n,`wallCaustic`,0,2,.01,`caustic light`),r(o,n,`wallFootGlow`,0,3,.01,`lit at the foot`),r(o,n,`wallCracks`,0,1.5,.01,`hairline cracks`),r(o,n,`wallRefraction`,0,2,.01,`refraction`);let s=t.addFolder(`2 · Frost particles`);r(s,n,`glintRate`,0,400,1,`glints/s`),r(s,n,`glintSize`,.01,.4,.005,`glint size`),r(s,n,`glintLife`,.2,8,.05,`glint life (s)`),r(s,n,`glintRise`,-2,4,.05,`glint lift`),r(s,n,`glintGlow`,0,6,.05,`glint glow`),r(s,n,`moteRate`,0,300,1,`snow/s`),r(s,n,`moteSize`,.01,.3,.005,`snow size`),r(s,n,`moteLife`,.2,8,.05,`snow life (s)`),r(s,n,`moteFall`,-4,2,.05,`snow fall`);let c=t.addFolder(`3 · Ground ice decal`);r(c,n,`floorReach`,1,2.5,.01,`frost reaches (× radius)`),r(c,n,`floorFreezeTime`,.05,2,.01,`freezes over (s)`),r(c,n,`floorOpacity`,0,1,.01,`sheet opacity`),r(c,n,`floorFrost`,0,1,.01,`frost opacity`),r(c,n,`floorFrostScale`,.2,5,.01,`frost scale`),r(c,n,`crackScale`,.2,4,.01,`crack cells per metre`),r(c,n,`crackWidth`,.005,.15,.001,`crack width (m)`),r(c,n,`crackGlow`,0,6,.05,`crack light`),r(c,n,`crackDepth`,0,.5,.005,`crack depth (m)`),r(c,n,`spokes`,0,24,1,`radial cracks`),r(c,n,`footGlow`,0,4,.05,`foot ring`),r(c,n,`floorSparkle`,0,3,.01,`glitter`),r(c,n,`floorPulse`,0,1,.01,`breath`);let l=t.addFolder(`4 · Cold air mist`);r(l,n,`mistRate`,0,120,1,`rate`),r(l,n,`mistDelay`,0,2,.01,`starts at (s)`),r(l,n,`mistSize`,.1,4,.05,`size`),r(l,n,`mistLifetime`,.3,8,.05,`lifetime`),r(l,n,`mistSpeed`,0,4,.05,`rolls out at (m/s)`),r(l,n,`mistRise`,-1,3,.05,`rise`),r(l,n,`mistSwirl`,-4,4,.05,`coil speed`),r(l,n,`mistSwirlExpand`,0,2,.01,`coil widens by`),r(l,n,`mistOpacity`,0,1,.01,`opacity`),r(l,n,`mistTurbulence`,0,3,.01,`turbulence`),r(l,n,`mistBurst`,0,300,1,`gout as the floor freezes`),e.gradient(l,n,`colorMist`,`Mist gradient`);let u=t.addFolder(`5 · Rising shards`),d=u.addFolder(`In the air`);r(d,n,`shardCount`,0,72,1,`splinters`),r(d,n,`shardDelay`,0,3,.01,`start lifting at (s)`),r(d,n,`shardSize`,.02,.6,.005,`size (m)`),r(d,n,`shardRise`,0,3,.01,`rise (m/s)`),r(d,n,`shardLife`,.5,10,.05,`in the air (s)`),r(d,n,`shardSpin`,0,6,.05,`tumble (rad/s)`);let f=u.addFolder(`At the foot of the wall`);r(f,n,`crownCount`,0,48,1,`crystals`),r(f,n,`crownDelay`,0,2,.01,`grow at (s)`),r(f,n,`crownGrowTime`,.05,3,.01,`grow over (s)`),r(f,n,`crownHeight`,.1,3,.01,`height (m)`),r(f,n,`crownBase`,.02,.6,.005,`base radius (m)`),r(f,n,`crownRadius`,.5,1.3,.01,`stand at (× radius)`),r(f,n,`crownLean`,-.5,1,.01,`lean outward (rad)`);let p=u.addFolder(`The crystal`);r(p,n,`crystalOpacity`,0,1,.01,`opacity`),r(p,n,`crystalScreenKey`,0,1,.01,`key toward camera`),r(p,n,`crystalInclusions`,.5,15,.1,`inclusions scale`),r(p,n,`crystalRim`,0,3,.01,`rim light`);let m=t.addFolder(`6 · Ambient glow`);r(m,n,`glowRadius`,.2,3,.01,`reach (× radius)`),r(m,n,`glowHeight`,0,4,.01,`height (m)`),r(m,n,`glowIntensity`,0,3,.01,`intensity`),r(m,n,`glowPulse`,0,1,.01,`breath`),r(m,n,`glowPulseSpeed`,.1,8,.05,`breath speed`);let h=t.addFolder(`The frozen bodies`),g=h.addFolder(`The freeze`);r(g,n,`freezeReach`,.2,2,.01,`reach (× radius)`),r(g,n,`freezeDelay`,0,2,.01,`first body at (s)`),r(g,n,`freezeStagger`,0,2,.01,`outer bodies later by (s)`),r(g,n,`freezeTime`,.05,3,.01,`frost climbs over (s)`),r(g,n,`holdTime`,0,10,.05,`held frozen (s)`),r(g,n,`crackTime`,.05,3,.01,`cracks run over (s)`),r(g,n,`bodyCrackWidth`,.002,.08,.001,`crack width (m)`),r(g,n,`crackGlowBody`,0,10,.05,`crack light`);let _=h.addFolder(`The shatter`);r(_,n,`shatterChunks`,4,48,1,`pieces`),r(_,n,`shatterGap`,0,.05,.001,`gap between pieces (m)`),r(_,n,`shatterSpeed`,0,10,.05,`thrown at (m/s)`),r(_,n,`shatterLift`,0,10,.05,`thrown up (m/s)`),r(_,n,`shatterOut`,0,3,.01,`out of the circle`),r(_,n,`shatterSpin`,0,25,.1,`tumble (rad/s)`),r(_,n,`shatterGravity`,-30,-2,.1,`gravity`),r(_,n,`shatterBounce`,0,.9,.01,`bounce`),r(_,n,`shatterFriction`,0,1,.01,`friction`),r(_,n,`shatterChips`,0,500,1,`splinters`),r(_,n,`chipSize`,.01,.3,.005,`splinter size`),r(_,n,`shatterLight`,0,200,1,`light punch`),r(_,n,`shatterShake`,0,1,.005,`shake`);let v=h.addFolder(`The melt`);r(v,n,`meltDelay`,0,10,.05,`pieces lie for (s)`),r(v,n,`meltTime`,.1,6,.05,`melt over (s)`),r(v,n,`meltVapour`,0,80,1,`vapour puffs/s`);let y=h.addFolder(`The ice on the body`);r(y,n,`bodyFrostScale`,1,30,.1,`frost scale`),r(y,n,`iceRough`,0,1,.01,`clear roughness`),r(y,n,`frostRough`,0,1,.01,`frost roughness`),r(y,n,`iceGlow`,0,3,.01,`cold light in it`),r(y,n,`iceRim`,0,4,.01,`...at the graze`),r(y,n,`iceClearcoat`,0,1,.01,`glass coat`),r(y,n,`iceEnv`,0,4,.05,`reflections`);let b=t.addFolder(`The ice`);b.addColor(n,`colorDeep`).name(`deep`),b.addColor(n,`colorIce`).name(`ice`),b.addColor(n,`colorFrost`).name(`frost`),b.addColor(n,`colorGlow`).name(`cold light`),r(b,n,`envStrength`,0,3,.05,`reflections`),r(b,n,`sunSpec`,0,4,.05,`sun highlight`);let x=t.addFolder(`The light`);r(x,n,`lightIntensity`,0,200,.5,`intensity`),r(x,n,`lightRadius`,1,50,.1,`radius`),x.addColor(n,`lightColor`).name(`colour`),this.frostFolder=t}_buildToxic(){let t=this.gui.addFolder(`☣️  Toxic Shield`),n=T.toxic,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,1,8,.05,`barrier radius (m)`),r(i,n,`range`,4,50,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`lifetime`,1,30,.1,`stands for (s)`),r(i,n,`fadeTime`,.1,8,.01,`breaks over (s)`),r(i,n,`cooldown`,0,15,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The landing`);r(a,n,`landShake`,0,1.5,.005,`shake`),r(a,n,`landLight`,0,300,1,`light punch`),r(a,n,`landSpores`,0,800,1,`spores thrown up`);let o=t.addFolder(`1 · Crystalline barrier mesh`);r(o,n,`domeDelay`,0,1,.01,`stands at (s)`),r(o,n,`domeRiseTime`,.05,3,.01,`assembles over (s)`),r(o,n,`domeSink`,0,.9,.01,`sunk into the floor`),r(o,n,`domeSpin`,-.5,.5,.005,`lattice turns (rad/s)`),r(o,n,`domeOpacity`,0,1,.01,`opacity`),r(o,n,`domeBody`,0,1,.01,`clear glass body`),r(o,n,`domeRimPower`,.5,6,.05,`fresnel`),r(o,n,`domeRimGlow`,0,3,.01,`rim light`),r(o,n,`domeFootGlow`,0,3,.01,`lit at the foot`),r(o,n,`domeRefraction`,0,2,.01,`refraction`);let s=o.addFolder(`The lattice`);r(s,n,`sparCount`,0,28,1,`spars`),r(s,n,`sparWidth`,.002,.05,.001,`thickness`),r(s,n,`sparMinArc`,.1,3.14,.01,`shortest arc (rad)`),r(s,n,`sparMaxArc`,.1,3.14,.01,`longest arc (rad)`),r(s,n,`sparGlow`,0,5,.05,`glow`),r(s,n,`sparSpeed`,0,10,.05,`light runs at`),r(s,n,`cellScale`,.5,10,.05,`facets per radius`),r(s,n,`cellWidth`,.005,.15,.001,`facet seam width`),r(s,n,`cellGlow`,0,2,.01,`facet seam glow`);let c=o.addFolder(`The poison inside`);r(c,n,`domeSwirl`,0,2,.01,`swirl`),r(c,n,`domeSwirlScale`,.3,8,.05,`swirl scale`),r(c,n,`domeSwirlSpeed`,0,1,.005,`swirl speed`);let l=t.addFolder(`2 · Poison gas miasma`);r(l,n,`gasRate`,0,120,1,`rate`),r(l,n,`gasDelay`,0,2,.01,`starts at (s)`),r(l,n,`gasRadius`,.3,1.5,.01,`born at (× radius)`),r(l,n,`gasSize`,.1,4,.05,`size`),r(l,n,`gasLifetime`,.3,8,.05,`lifetime`),r(l,n,`gasSpeed`,0,4,.05,`seeps out at (m/s)`),r(l,n,`gasRise`,-1,3,.05,`rise`),r(l,n,`gasSwirl`,-4,4,.05,`coil speed`),r(l,n,`gasSwirlExpand`,0,2,.01,`coil widens by`),r(l,n,`gasOpacity`,0,1,.01,`opacity`),r(l,n,`gasTurbulence`,0,3,.01,`turbulence`),r(l,n,`gasBurst`,0,300,1,`gout as the floor breaks`),e.gradient(l,n,`colorGas`,`Gas gradient`);let u=l.addFolder(`The spores`);r(u,n,`sporeRate`,0,400,1,`spores/s`),r(u,n,`sporeSize`,.01,.4,.005,`size`),r(u,n,`sporeLife`,.2,8,.05,`life (s)`),r(u,n,`sporeRise`,-2,4,.05,`lift`),r(u,n,`sporeGlow`,0,6,.05,`glow`);let d=t.addFolder(`3 · Ground rupture decal`);r(d,n,`plateReach`,.5,1.6,.01,`reach (× radius)`),r(d,n,`plateCells`,8,120,1,`slabs`),r(d,n,`plateDepth`,.02,.4,.005,`slab depth`),r(d,n,`plateRagged`,0,.6,.01,`ragged rim`),r(d,n,`plateBias`,.2,1,.01,`cell bias`),r(d,n,`plateBreakTime`,.05,2,.01,`breaks over (s)`),r(d,n,`plateGap`,0,.3,.005,`seam gap`),r(d,n,`plateHeave`,0,.4,.005,`heave`),r(d,n,`plateTilt`,0,1,.01,`tilt (rad)`),r(d,n,`plateRumble`,0,.1,.001,`tremor (m)`),r(d,n,`plateWallDark`,0,1,.01,`wall shade`);let f=d.addFolder(`The venom in it`);r(f,n,`seamGlow`,0,10,.05,`seam light`),r(f,n,`crustCrackScale`,.3,8,.05,`cracks per metre`),r(f,n,`crustCrackWidth`,.005,.2,.001,`crack width`),r(f,n,`crustCrackGlow`,0,8,.05,`crack light`),r(f,n,`crustCrackReach`,.1,1,.01,`cracks reach`),r(f,n,`crustStain`,0,1,.01,`stain`),f.addColor(n,`colorStain`).name(`stain colour`),r(f,n,`crustPulse`,0,1,.01,`breath`),r(f,n,`crustPulseSpeed`,.1,8,.05,`breath speed`);let p=d.addFolder(`The embers`);r(p,n,`crustEmber`,0,3,.01,`in the cracks`),r(p,n,`crustEmberScale`,1,30,.1,`embers per metre`),p.addColor(n,`colorEmber`).name(`ember colour`),r(p,n,`emberRate`,0,200,1,`embers/s lifting`),r(p,n,`emberSize`,.01,.3,.005,`ember size`),r(p,n,`emberLife`,.2,5,.05,`ember life (s)`),r(p,n,`emberRise`,-2,5,.05,`ember lift`);let m=d.addFolder(`The stone`);r(m,n,`texAmount`,0,1,.01,`scan amount`),r(m,n,`texScale`,.3,8,.05,`scan tile (m)`),r(m,n,`normalScale`,0,3,.01,`normal strength`),r(m,n,`stoneRough`,.2,2,.01,`roughness`),r(m,n,`stoneRoughFloor`,0,1,.01,`roughness floor`),r(m,n,`stoneAO`,0,1,.01,`occlusion`),r(m,n,`stoneDesat`,0,1,.01,`desaturate`),r(m,n,`stoneGrade`,0,1,.01,`grade`),m.addColor(n,`colorStoneGrade`).name(`grade colour`),m.addColor(n,`colorStone`).name(`fallback light`),m.addColor(n,`colorStoneDeep`).name(`fallback dark`);let h=t.addFolder(`4 · Radial shockwave ring`);r(h,n,`ringReach`,.5,4,.01,`reach (× radius)`),r(h,n,`ringTime`,.1,4,.01,`runs out over (s)`),r(h,n,`ringWidth`,.005,.15,.001,`thickness`),r(h,n,`ringSpikes`,4,80,1,`flares`),r(h,n,`ringSpikeReach`,0,40,.5,`flare reach`),r(h,n,`ringIntensity`,0,5,.05,`intensity`),r(h,n,`pulsePeriod`,0,6,.05,`pulse every (s)`),r(h,n,`pulseReach`,.5,4,.01,`pulse reach (× radius)`),r(h,n,`pulseIntensity`,0,3,.05,`pulse intensity`);let g=t.addFolder(`The bodies turned to glass`),_=g.addFolder(`The conversion`);r(_,n,`convertReach`,.2,2,.01,`reach (× radius)`),r(_,n,`convertDelay`,0,2,.01,`first body at (s)`),r(_,n,`convertStagger`,0,2,.01,`outer bodies later by (s)`),r(_,n,`convertTime`,.05,3,.01,`climbs over (s)`),r(_,n,`convertCellWise`,0,1,.01,`cell by cell`),r(_,n,`convertLead`,.02,1,.01,`seams lead by`),r(_,n,`holdTime`,0,10,.05,`held as glass (s)`),r(_,n,`crackTime`,.05,3,.01,`cracks run over (s)`),r(_,n,`bodyCrackWidth`,.002,.08,.001,`crack width (m)`),r(_,n,`crackGlowBody`,0,10,.05,`crack light`);let v=g.addFolder(`The shatter`);r(v,n,`shatterChunks`,4,48,1,`pieces`),r(v,n,`shatterGap`,0,.05,.001,`gap between pieces (m)`),r(v,n,`shatterSpeed`,0,10,.05,`thrown at (m/s)`),r(v,n,`shatterLift`,0,10,.05,`thrown up (m/s)`),r(v,n,`shatterOut`,0,3,.01,`out of the circle`),r(v,n,`shatterSpin`,0,25,.1,`tumble (rad/s)`),r(v,n,`shatterGravity`,-30,-2,.1,`gravity`),r(v,n,`shatterBounce`,0,.9,.01,`bounce`),r(v,n,`shatterFriction`,0,1,.01,`friction`),r(v,n,`shatterChips`,0,500,1,`splinters`),r(v,n,`chipSize`,.01,.3,.005,`splinter size`),r(v,n,`shatterLight`,0,200,1,`light punch`),r(v,n,`shatterShake`,0,1,.005,`shake`),r(v,n,`breakChips`,0,400,1,`glass off the barrier/s`);let y=g.addFolder(`The dissolve`);r(y,n,`dissolveDelay`,0,10,.05,`pieces lie for (s)`),r(y,n,`dissolveTime`,.1,6,.05,`dissolve over (s)`),r(y,n,`dissolveVapour`,0,80,1,`vapour puffs/s`);let b=g.addFolder(`The glass on the body`);r(b,n,`bodySeamWidth`,.002,.05,.001,`lattice width (m)`),r(b,n,`bodySeamGlow`,0,8,.05,`lattice glow`),r(b,n,`bodySeamSet`,0,1,.01,`lattice once set`),r(b,n,`bodySwirl`,0,2,.01,`poison inside`),r(b,n,`bodySwirlScale`,.5,12,.1,`poison scale`),r(b,n,`glassGlow`,0,3,.01,`venom light in it`),r(b,n,`glassRim`,0,4,.01,`...at the graze`),r(b,n,`glassClearcoat`,0,1,.01,`glass coat`),r(b,n,`glassRough`,0,1,.01,`roughness`),r(b,n,`glassEnv`,0,4,.05,`reflections`);let x=t.addFolder(`The glass`);x.addColor(n,`colorDeep`).name(`deep`),x.addColor(n,`colorGlass`).name(`glass`),x.addColor(n,`colorGlow`).name(`venom light`),x.addColor(n,`colorLattice`).name(`lattice`),x.addColor(n,`colorVenom`).name(`bruise`),r(x,n,`envStrength`,0,3,.05,`reflections`),r(x,n,`sunSpec`,0,4,.05,`sun highlight`);let S=t.addFolder(`The light`);r(S,n,`lightIntensity`,0,200,.5,`intensity`),r(S,n,`lightRadius`,1,50,.1,`radius`),S.addColor(n,`lightColor`).name(`colour`),this.toxicFolder=t}_buildEnvironment(){let t=this.gui.addFolder(`Environment`),n=T.environment,r=e.range;r(t,n,`sunIntensity`,0,8,.01,`key intensity`),t.addColor(n,`sunColor`).name(`key colour`),r(t,n,`sunAzimuth`,0,Math.PI*2,.01,`key azimuth`),r(t,n,`sunElevation`,.05,1.5,.01,`key elevation`),r(t,n,`ambientIntensity`,0,3,.01,`ambient`),t.addColor(n,`ambientColor`).name(`ambient colour`),r(t,n,`hemiIntensity`,0,3,.01,`hemisphere`),r(t,n,`envIntensity`,0,3,.01,`env (IBL)`),r(t,n,`shadowRadius`,0,8,.05,`shadow softness`),r(t,n,`shadowBias`,-.01,.001,1e-4,`shadow bias`),r(t,n,`contactShadow`,0,1.5,.01,`contact shadow`);let i=t.addFolder(`Rim light`);r(i,n,`rimIntensity`,0,4,.01,`rim intensity`),i.addColor(n,`rimColor`).name(`rim colour`),r(i,n,`rimAzimuth`,0,Math.PI*2,.01,`rim azimuth`),r(i,n,`rimElevation`,.05,1.5,.01,`rim elevation`),i.addColor(n,`hemiSkyColor`).name(`hemi sky`),i.addColor(n,`hemiGroundColor`).name(`hemi bounce`);let a=t.addFolder(`Backdrop, fog & dust`);a.addColor(n,`backgroundColor`).name(`backdrop`),a.add(n,`fogEnabled`).name(`fog enabled`),a.addColor(n,`fogColor`).name(`fog colour`),r(a,n,`fogNear`,1,200,1,`fog near`),r(a,n,`fogFar`,10,400,1,`fog far`),r(a,n,`dustAmount`,0,3,.01,`floating dust`);let o=t.addFolder(`Stage floor`);o.add(n,`floorTexture`).name(`stone tile`),r(o,n,`floorTextureScale`,.5,24,.1,`tile size (m)`),r(o,n,`floorNormalScale`,0,3,.01,`relief strength`),r(o,n,`floorTexTint`,0,1,.01,`tint toward floor`),o.addColor(n,`floorColor`).name(`floor colour`),o.addColor(n,`floorTint`).name(`floor tint`),r(o,n,`floorRoughness`,.05,1,.01,`roughness`),r(o,n,`floorSheen`,0,1,.01,`sheen`),r(o,n,`floorPool`,0,1,.01,`light pool`)}_buildPost(){let t=this.gui.addFolder(`Post processing`),n=T.post,r=e.range;t.add(n,`enabled`).name(`enabled`),r(t,n,`exposure`,.1,3,.01,`exposure`),r(t,n,`bloomStrength`,0,3,.01,`bloom intensity`),r(t,n,`bloomRadius`,0,1.5,.01,`bloom radius`),r(t,n,`bloomThreshold`,0,2,.01,`bloom threshold`),r(t,n,`contrast`,.5,2,.01,`contrast`),r(t,n,`saturation`,0,2.5,.01,`saturation`),r(t,n,`temperature`,-.5,.5,.01,`temperature`),r(t,n,`lift`,-.2,.2,.005,`lift`),r(t,n,`gain`,.5,2,.01,`gain`),r(t,n,`vignette`,0,1.5,.01,`vignette`),r(t,n,`chromaticAberration`,0,3,.01,`chromatic aberration`),r(t,n,`grain`,0,.2,.001,`film grain`),r(t,n,`distortion`,0,.2,.001,`screen warp`),r(t,n,`flashStrength`,0,2,.01,`impact flash`)}_buildCamera(){let t=this.gui.addFolder(`Camera`),n=T.camera,r=e.range;r(t,n,`distance`,1,40,.1,`distance`).listen(),r(t,n,`minDistance`,1,20,.1,`min distance`),r(t,n,`maxDistance`,4,40,.1,`max distance`),r(t,n,`zoomSpeed`,.1,3,.01,`zoom speed`),r(t,n,`fov`,20,90,.5,`field of view`),r(t,n,`targetHeight`,0,4,.01,`target height`),r(t,n,`minPolar`,.05,1.5,.01,`min pitch`),r(t,n,`maxPolar`,.2,1.55,.01,`max pitch`),r(t,n,`damping`,.001,.5,.001,`follow damping`),r(t,n,`autoFrame`,0,1,.01,`auto framing`);let i=t.addFolder(`Edge panning`);r(i,n,`panDeadZone`,0,.95,.01,`dead zone`),r(i,n,`panSpeed`,0,20,.1,`pan speed`),r(i,n,`panRange`,0,30,.5,`pan range`),r(i,n,`panRecenter`,.01,1,.01,`recentre hold`),t.add({clear:()=>this.hooks.onClear?.()},`clear`).name(`Clear effects (C)`)}_buildCharacter(){let t=this.gui.addFolder(`Character`),n=T.character,r=e.range;r(t,T.global,`animationSpeed`,.1,3,.01,`playback rate`).listen();let i=t.addFolder(`Casting`);r(i,n,`castBlendIn`,.01,1,.01,`blend into cast`),r(i,n,`castBlendOut`,.01,1.5,.01,`blend back to idle`),i.add(n,`turnToAim`).name(`turn to aim`),r(i,n,`turnRate`,1e-6,.02,1e-6,`turn follow`);let a=t.addFolder(`Lunge`);r(a,n,`castLean`,0,1.2,.01,`lunge lean`),r(a,n,`castRecoil`,0,.8,.005,`lunge recoil`),r(a,n,`castSettle`,.2,8,.05,`lunge settle`)}_buildDummies(){let t=this.gui.addFolder(`Target dummies`),n=T.dummies,r=e.range;t.add(n,`enabled`).name(`enabled`),r(t,n,`count`,0,16,1,`how many`);let i=t.addFolder(`Where they stand`);r(i,n,`radius`,4,40,.5,`ring radius`),r(i,n,`minRadius`,1,20,.5,`no nearer than`),r(i,n,`separation`,.5,6,.1,`apart, metres`),i.add(n,`watch`).name(`turn to watch`),r(i,n,`turnRate`,1e-6,.5,1e-6,`turn follow`);let a=t.addFolder(`The blow`);a.add(n.hit,`enabled`).name(`abilities kill`),r(a,n.hit,`radius`,.2,6,.05,`line reach, metres`),r(a,n.hit,`zoneScale`,.2,2.5,.05,`far-cast footprint`),r(a,n,`bodyRadius`,.1,1.5,.02,`body radius`),r(a,n.hit,`impulse`,0,30,.1,`impulse`),r(a,n.hit,`lift`,0,16,.1,`lift`),r(a,n.hit,`spin`,-3,4,.05,`spin (torque)`);let o=t.addFolder(`The fall`);r(o,n.ragdoll,`gravity`,-60,-2,.5,`gravity`),r(o,n.ragdoll,`damping`,0,.6,.005,`air drag`),r(o,n.ragdoll,`iterations`,1,16,1,`solver passes`),r(o,n.ragdoll,`brace`,0,1,.01,`torso stiffness`),r(o,n.ragdoll,`radius`,.01,.4,.005,`joint radius`),r(o,n.ragdoll,`friction`,0,1,.01,`ground friction`),r(o,n.ragdoll,`bounce`,0,.8,.01,`ground bounce`),r(o,n.ragdoll,`sleep`,.001,.5,.001,`sleep threshold`);let s=t.addFolder(`Corpse & respawn`);r(s,n,`corpseTime`,0,20,.1,`lies there, seconds`),r(s,n,`dissolveTime`,.1,6,.05,`burns away, seconds`),r(s,n,`respawnDelay`,0,15,.1,`respawn delay`);let c=t.addFolder(`The look`);c.addColor(n.look,`color`).name(`body`),r(c,n.look,`roughness`,0,1,.01,`roughness`),r(c,n.look,`metalness`,0,1,.01,`metalness`),c.addColor(n.look,`rimColor`).name(`rim`),r(c,n.look,`rimPower`,.5,8,.05,`rim tightness`),r(c,n.look,`rimEmissive`,0,6,.05,`rim strength`),c.addColor(n.look,`edgeColor`).name(`burn edge`),r(c,n.look,`edgeEmissive`,0,20,.1,`burn glow`),r(c,n.look,`edgeWidth`,.01,.5,.005,`burn width`),r(c,n.look,`dissolveDetail`,1,30,.5,`burn detail`)}dispose(){this.gui.destroy()}},Ic=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==`,Lc=/(^|\/)[A-Za-z]:[\\/]|^\\\\/,Rc=class{constructor(){this.manager=new u,this.manager.setURLModifier(e=>Lc.test(e)?Ic:e),this.fbx=new Se(this.manager),this.gltf=new we(this.manager),this.hdr=new Ce(this.manager),this.texture=new a(this.manager),this._onProgress=null,this._loaded=0,this._total=0,this._settleWaiters=[],this.manager.onStart=(e,t,n)=>{this._loaded=t,this._total=n},this.manager.onProgress=(e,t,n)=>{this._loaded=t,this._total=n,this._onProgress?.(n?t/n:0,e)},this.manager.onLoad=()=>{this._loaded=this._total,this._settleWaiters.splice(0).forEach(e=>e())},this.manager.onError=e=>console.error(`[AssetLoader] failed: ${e}`)}onProgress(e){this._onProgress=e}settled(){return this._total===0||this._loaded>=this._total?Promise.resolve():new Promise(e=>this._settleWaiters.push(e))}loadFBX(e){return new Promise((t,n)=>{this.fbx.load(encodeURI(e),t,t=>{t.lengthComputable&&this._onProgress?.(t.loaded/t.total,e)},n)})}loadGLTF(e){return new Promise((t,n)=>{this.gltf.load(encodeURI(e),t,t=>{t.lengthComputable&&this._onProgress?.(t.loaded/t.total,e)},n)})}loadTexture(e){return new Promise((t,n)=>{this.texture.load(encodeURI(e),t,void 0,n)})}loadHDR(e){return new Promise((t,n)=>{this.hdr.load(encodeURI(e),t,void 0,n)})}},zc=new pe,Bc=new v,Vc=new v;function Hc(e,{span:t=2}={}){e.updateMatrixWorld(!0);let n=[],r=null;e.traverse(e=>{e.isMesh&&(/Blade/i.test(e.name)?n.push(e):e.name===`Socket`&&(r=e))}),n.length===0&&console.warn(`[DroneRig] no Blade* meshes found — the rotors will not spin`),r||console.warn(`[DroneRig] no Socket mesh found — rounds will leave from the centre`),zc.setFromObject(e),zc.getSize(Bc),zc.getCenter(Vc);let i=t/(Math.max(Bc.x,Bc.z)||1),a=Bc.y*i,o=new w;o.name=`DroneAirframe`,o.scale.setScalar(i),o.position.set(-Vc.x*i,-Vc.y*i,-Vc.z*i),o.add(e),o.updateMatrixWorld(!0);let s=null;r&&(s=r.getWorldPosition(new v),r.parent?.remove(r),r.geometry?.dispose());let c=n.map(e=>({name:e.name,position:e.getWorldPosition(new v)})).sort((e,t)=>Math.atan2(e.position.x,e.position.z)-Math.atan2(t.position.x,t.position.z)),l=.3;n.length&&(zc.setFromObject(n[0]),zc.getSize(Bc),l=Math.max(Bc.x,Bc.z)*.5);let u=s??new v(0,0,.3*t);return e.traverse(e=>{if(e.isMesh){e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1;for(let t of[].concat(e.material))for(let e of[t.map,t.normalMap,t.metalnessMap,t.roughnessMap])e&&(e.anisotropy=4)}}),{source:o,blades:c,socket:u,bladeRadius:l,height:a,span:t}}var Uc=new pe,Wc=new v,Gc=new v,Kc=new v;function qc(e,{height:t=1.7}={}){e.updateMatrixWorld(!0);let n=null,r=[];e.traverse(e=>{e.isMesh&&(/Tire/i.test(e.name)?n=e:/Socket/i.test(e.name)&&r.push(e))}),n||console.warn(`[MonowheelRig] no Tire mesh found — the wheel will not roll`),r.length===0&&console.warn(`[MonowheelRig] no Socket* meshes found — rounds will leave from the nose`);let i=r.map(e=>e.getWorldPosition(new v)).sort((e,t)=>e.x-t.x);for(let e of r)e.parent?.remove(e),e.geometry?.dispose();Uc.setFromObject(e),Uc.getSize(Wc),Gc.copy(Uc.min);let a=t/(Wc.y||1);n?n.getWorldPosition(Kc):Uc.getCenter(Kc);let o=new w;o.name=`MonowheelChassis`,o.scale.setScalar(a),o.position.set(-Kc.x*a,-Gc.y*a,-Kc.z*a),o.add(e),o.updateMatrixWorld(!0);let s=null;n&&(Uc.setFromObject(n),Uc.getSize(Wc),s={name:n.name,radius:Math.max(Wc.y,Wc.z)*.5,axle:n.getWorldPosition(new v)});let c=i.map(e=>new v((e.x-Kc.x)*a,(e.y-Gc.y)*a,(e.z-Kc.z)*a));return e.traverse(e=>{if(e.isMesh){e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1;for(let t of[].concat(e.material))for(let e of[t.map,t.normalMap,t.metalnessMap,t.roughnessMap])e&&(e.anisotropy=4)}}),Uc.setFromObject(o),Uc.getSize(Wc),c.length===0&&c.push(new v(0,t*.5,Wc.z*.5)),{source:o,wheel:s,sockets:c,height:t,length:Wc.z,width:Wc.x}}var Jc=new v;async function Yc(e){let{settings:t,ELEMENT_META:n}=Ee,r=Te({pack:`handcast`,host:e,config:Ee,AbilityManager:uc,ParticleEngine:St,DecalSystem:di,BurstSystem:hi,AimController:xc,frame:I,sigils:jc,Editor:Fc,builders:{flux:`_buildFlux`,voidslash:`_buildVoidSlash`,glacial:`_buildGlacial`,shard:`_buildShard`,frost:`_buildFrost`,toxic:`_buildToxic`,phoenix:`_buildPhoenix`,monowheel:`_buildMonowheel`,drone:`_buildDrone`},flushWithTime:!0}),i=new Rc,a=r.models,[o,s,c]=await Promise.all([i.loadGLTF(`./models/drone.glb`),i.loadGLTF(`./models/monowheelArmyBot.glb`),i.loadGLTF(`./models/phoenix_bird.glb`)]);a.drone=Hc(o.scene,{span:t.drone.size}),a.monowheel=qc(s.scene,{height:t.monowheel.size}),await i.settled?.(),a.phoenix=Mo(c,{wingspan:t.phoenix.wingspan});let l=null,u=null,d=!1,f=!1,p=!1,m=()=>!!l&&l.isActive,h=()=>m()&&l.state!==Y.RECALL,g=()=>!!l&&l.isOnStation,_=()=>{g()&&l.setFiring(d||f)},v=()=>{l=null,u=null,d=f=p=!1};r.toggleSummon=(i,a)=>{r.lastSummonChanged=!1;let o=n[i]?.label??i;if(m())if(i!==u){if(h())return`Recall the ${n[u]?.label??u} first`}else return l.state===Y.RECALL?null:(l.recall(),r.lastSummonChanged=!0,a?.(i,t[i].cooldown),`${o} recalled`);r.select(i),r.aim.cancel();let s=e.character.facing;Jc.set(Math.sin(s),0,Math.cos(s));let c=r.manager.cast(e.character.position,Jc,t[i].range,i);return c?(r.lastSummonChanged=!0,l=c,u=i,d=f=p=!1,e.character.playCast(t[i].castAnim),`${o} deployed — WASD to drive, Space or hold click to fire, same slot to recall`):null},r.capturesPointer=()=>g(),r.pointerFire=e=>{d=e,_()},r.summonOut=()=>h();let y=r.update;r.update=(n,r)=>{if(y(n,r),l&&!l.isActive&&v(),!g())return;let i=e.input.keys,a=0,o=0;(i.has(`KeyW`)||i.has(`ArrowUp`))&&(o+=1),(i.has(`KeyS`)||i.has(`ArrowDown`))&&--o,(i.has(`KeyD`)||i.has(`ArrowRight`))&&(a+=1),(i.has(`KeyA`)||i.has(`ArrowLeft`))&&--a;let s=a!==0||o!==0;s?l.setSteer(a,o):p&&l.setSteer(0,0),p=s;let c=i.has(`Space`);if(c!==f&&(f=c,_()),t[u]?.watch){let t=l.position.x-e.character.position.x,n=l.position.z-e.character.position.z;t*t+n*n>1&&e.character.turnToward(Math.atan2(t,n),e.settings.character.turnRate,r)}};let b=r.clear;return r.clear=()=>{b(),v()},r.alwaysUpdate=!0,r}export{Yc as create};