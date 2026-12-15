import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{E as t,En as n,Gt as r,Hr as i,Ht as a,Jt as o,Kt as s,Lt as c,Nr as l,Pr as u,Sr as d,Tr as f,_ as p,_r as m,ai as h,at as g,cn as _,ft as v,ii as y,l as b,lr as x,lt as S,mn as C,mr as ee,nt as te,oi as ne,pn as re,q as ie,s as ae,tn as oe,u as se,ut as ce,yn as le,z as ue}from"./three.core-DmEIKn_3.js";import{t as de}from"./lil-gui.esm-BsdZdNnU.js";import{n as fe,t as pe}from"./HDRLoader-DyfA5Iyk.js";import{t as me}from"./GLTFLoader-Do_NaIGn.js";import{t as he}from"./createRuntime-CRAiC2my.js";var ge=e({CAST_ANIMATIONS:()=>_e,CastShape:()=>ve,DEFAULT_SETTINGS:()=>Ce,ELEMENTS:()=>ye,ELEMENT_META:()=>be,applySettings:()=>we,castShapeOf:()=>xe,resetSettings:()=>Te,settings:()=>w,snapshotSettings:()=>Ee,zoneRadiusOf:()=>Se}),_e=[`cast1`,`cast2`,`cast3`],w={global:{timeScale:1,speed:1,lifetime:1,glow:1,shaderIntensity:1,noiseStrength:1,noiseFrequency:1,noiseSpeed:1,turbulence:1,randomness:1,particleCount:1,particleLifetime:1,particleSpeed:1,particleSize:1,emissionRate:1,lightIntensity:1,lightRadius:1,distortion:1,fresnel:1,opacity:1,animationSpeed:1,cameraShake:1,explosionIntensity:1},aim:{shaftWidth:.42,headLength:2.6,headWidth:1.35,round:.12,startOffset:.9,edge:.09,edgeGlow:2.6,softness:.06,fill:.3,fillFalloff:1.1,opacity:1,stripes:.55,stripeSharp:.62,stripeDepth:.55,scrollSpeed:2.4,pulse:.28,pulseSpeed:2.2,noise:.45,noiseScale:1.6,noiseSpeed:.35,crystals:.55,crystalScale:2.4,baseRing:.62,baseRingWidth:.06,tipGlyph:.9,tipGlyphSize:1.15,tipSpin:.45,rangeArc:.55,reveal:.055,colorCore:`#ecfbff`,colorEdge:`#3fb4ff`,colorInvalid:`#ff6a5c`,height:.035},zone:{boundary:.34,boundaryGlow:1.8,boundaryBias:.35,liner:.05,softness:.05,fill:.22,fillFalloff:1.5,rings:2,ringWidth:.05,ringSpeed:.35,crawl:.75,crawlScale:1.3,crawlSpeed:.45,noise:.4,noiseScale:1.2,ticks:24,tickLength:.42,tickWidth:.2,tickSpin:.06,sweep:.55,sweepSpeed:.4,core:.85,coreSize:.4,crosshair:.5,crosshairLength:1.1,pulse:.22,pulseSpeed:2,reach:.7,reachWidth:.05,reachDashes:64,reachDashGap:.42,reachSpin:.03,reachLead:.9,reachSegments:192,opacity:1,reveal:.07,snap:1.18,height:.035,colorCore:`#eaf7ff`,colorEdge:`#7c6bff`,colorInvalid:`#ff6a5c`},character:{castBlendIn:.12,castBlendOut:.3,turnToAim:!0,turnRate:2e-4,castLean:.34,castRecoil:.16,castSettle:2.6},dummies:{enabled:!0,count:6,radius:13,minRadius:5,separation:2.4,height:1.78,bodyRadius:.42,watch:!0,turnRate:.02,corpseTime:4.5,dissolveTime:1.3,respawnDelay:2,hit:{enabled:!0,radius:1.5,zoneScale:1,impulse:6,lift:3.4,spin:1.4},look:{color:`#1b2029`,roughness:.78,metalness:.15,rimColor:`#6fd2ff`,rimPower:2.6,rimEmissive:1.5,edgeColor:`#8fe6ff`,edgeEmissive:6,edgeWidth:.12,dissolveDetail:9},ragdoll:{gravity:-19,damping:.06,iterations:7,brace:.45,radius:.075,friction:.75,bounce:.06,sleep:.03}},slice:{enabled:!0,height:.6,tilt:16,separation:.09,split:1.8,upper:{impulse:.78,lift:.72,spin:.55},lower:{impulse:.22,lift:.1,spin:.2},collide:{enabled:!0,radius:.09,bounce:.2,friction:.45,maxPush:.05},interiorColor:`#2a1a14`,interiorEmissive:.35,edgeColor:`#b9ff72`,edgeEmissive:4,edgeWidth:.014},ward:{range:20,minRange:0,zoneRadius:5,speed:74,sealTime:.34,lifetime:5.2,fadeTime:1.3,cooldown:2.4,castAnim:`cast3`,bpm:58,beatDepth:.8,beatEmbers:46,beatGore:5,beatShake:.05,beatRing:.55,beatFlare:.42,handHeight:1.2,handForward:.6,handSide:-.16,height:4.4,riseCurve:1.3,bulge:.08,flare:.05,throb:.045,density:.15,innerDensity:.2,innerGain:.55,fresnel:1.7,fresnelGain:1.15,rimTop:.05,rimBase:.045,rimGlow:1.6,flowScale:1.15,flowStretch:.34,flowSpeed:.5,flowSharp:.55,flowGain:.8,warp:.45,cells:.35,cellScale:1.6,bands:2.6,bandSpeed:.4,bandWidth:.14,swirl:.5,spin:.05,crest:2.1,dissolveEdge:.2,softFade:.55,barrierGlow:1.1,opacity:1,colorMembrane:`#8d0f18`,colorFlow:`#e0241c`,colorRim:`#ff9a6a`,colorDeep:`#26030a`,runes:42,runeSize:.38,runeInset:.03,runeWeight:.048,runeStrokes:.55,runeSpin:.03,runeSweep:.7,runeSweepSpeed:.2,runeSweepWidth:.09,runeFlicker:.3,runeHalo:.6,runeGlow:2.4,runeBase:1,runeTop:.85,colorRune:`#ff3a16`,colorRuneCore:`#ffdcae`,monoliths:6,monolithRing:.62,monolithJitter:.16,monolithHeight:1.9,monolithHeightJitter:.5,monolithWidth:1.3,monolithThin:.55,monolithLean:.14,monolithSweep:.36,monolithSpread:1,rubble:9,rubbleHeight:.5,rubbleRing:.74,veinScale:1.4,veinWidth:.06,veinBranches:.35,veinDepth:.28,veinGlow:.35,veinFlow:.8,veinFlowSpeed:.9,veinFlash:.7,flashSpeed:3.4,flashWidth:1,glassRough:.42,facetTint:.42,cavity:.4,rimLight:.3,envIntensity:.55,obsidianGlow:1,colorObsidian:`#1c1416`,colorObsidianChar:`#070406`,colorVein:`#ff2f10`,colorVeinCore:`#ffdca6`,fieldPlates:.75,fieldRadial:.45,fieldWarp:.4,fieldSeam:.075,fieldSeamGlow:2.2,fieldCrust:.94,fieldRelief:.7,fieldHeat:.85,fieldHeatFalloff:1.5,fieldCool:.6,fieldFlow:.45,fieldEmber:.7,fieldEmberScale:4.5,fieldBoundary:.18,fieldBoundaryGlow:1.8,fieldCore:.4,fieldCoreSize:.26,fieldRings:1.4,fieldRingSpeed:.5,fieldOpacity:1,fieldHeight:.024,colorCrust:`#0b0708`,colorPlate:`#1d1214`,colorMagma:`#ff4a12`,colorMagmaHot:`#ffd8a0`,colorFieldEdge:`#ff2a14`,flareSize:5,flareHeight:1.15,flareBase:.8,flareCore:2.4,flareStreak:2.2,flareStreakWidth:.045,flareSpikes:6,flareSpikeGain:1.2,flareSpikeSharp:14,flareGhosts:.4,flareSpin:.035,shockWidth:.055,shockSpeed:2.6,flareOpacity:1,colorFlareCore:`#fff3dc`,colorFlareStreak:`#ff5c20`,colorFlareGhost:`#8f0f12`,hazeStrength:.7,hazeScale:2.2,hazeSpeed:1.4,hazeHeight:1.15,hazeWidth:.9,hazeFalloff:1.3,emberRate:300,emberSize:.1,emberSpeed:2.4,emberLifetime:1.9,emberRise:3.4,emberTurbulence:1.1,emberInset:.06,colorEmberA:`#ffe6bd`,colorEmberB:`#ff6a1e`,colorEmberC:`#c31408`,colorEmberD:`#2c0503`,fleckRate:34,fleckSize:.075,fleckSpeed:4.2,fleckLifetime:1.6,fleckGravity:-6.5,colorFleckA:`#3b2224`,colorFleckB:`#241618`,colorFleckC:`#150d0f`,colorFleckD:`#0d080a`,goreRate:30,goreSize:.11,goreSpeed:5,goreLifetime:1.1,goreGravity:-19,goreOpacity:.95,colorGoreA:`#c11a1e`,colorGoreB:`#7d0d13`,colorGoreC:`#48060b`,colorGoreD:`#210306`,smokeRate:62,smokeSize:1.15,smokeSpeed:1.1,smokeLifetime:2.6,smokeOpacity:.075,smokeRise:.7,colorSmokeA:`#4a2a26`,colorSmokeB:`#33201f`,colorSmokeC:`#241718`,colorSmokeD:`#150e10`,scorchRadius:2.2,scorchLife:9,scorchIntensity:.6,splatRate:3.5,splatRadius:.7,splatLife:5,splatIntensity:.85,trailRate:1.2,shockRadius:8.5,ringRate:.9,colorScorch:`#0a0505`,colorSplat:`#5c0a10`,colorSplatEdge:`#c0201c`,colorShockA:`#ff3a14`,colorShockB:`#ffd8a0`,lightIntensity:22,lightRadius:22,lightHeight:.3,lightColor:`#ff4a1c`,lightBeat:.6,muzzleSize:.55,muzzleIntensity:1.8,castFlash:.1,colorCastFlash:`#ff6a3a`,burstSize:2.4,burstIntensity:1.2,sealEmbers:260,sealGore:160,sealFlecks:90,sealShake:.95,shakeDuration:.7,sealFlash:.3,holdShake:.05,rumble:.03,colorBurstA:`#ff5a1e`,colorBurstB:`#ff8a4a`,colorBurstC:`#ffd9a0`,colorFlash:`#ff4a20`},acid:{range:20,minRange:0,zoneRadius:4.4,speed:68,bloomTime:.42,lifetime:5.6,fadeTime:1.5,cooldown:2.2,castAnim:`cast2`,boilRate:2,boilSharp:2.6,boilDepth:.9,boilThreshold:.55,goutBubbles:22,goutMotes:90,goutRing:.3,goutShake:.035,goutLift:1.7,handHeight:1.15,handForward:.6,handSide:-.16,poolPlates:.62,poolCraze:.55,poolWarp:.45,poolSeam:.05,poolSeamGlow:1.15,poolCrust:.95,poolRelief:.8,poolSheen:.32,poolGloss:.42,poolEtch:.35,poolEtchScale:1.6,poolPits:.12,poolPitScale:1.6,poolBoilRate:.5,poolHeat:.55,poolHeatFalloff:1.4,poolSpend:.6,poolFlow:.5,poolCaustic:.25,poolCausticScale:2.2,poolBoundary:.16,poolBoundaryGlow:.4,poolCore:.12,poolCoreSize:.4,poolRings:1.3,poolRingSpeed:.4,poolOpacity:1,poolHeight:.022,colorSludge:`#0a1104`,colorPlate:`#24310c`,colorAcid:`#8fff1e`,colorAcidHot:`#dcff9a`,colorPoolEdge:`#b6ff2e`,mistHeight:5.2,riseCurve:1.25,mistSteps:26,mistDensity:2.9,mistAbsorb:1.45,mistScale:.5,mistDetail:1.9,mistFilament:.5,mistThreshold:.52,mistRise:.5,mistStretch:.32,mistTwist:1.2,mistSpin:.02,mistEdge:.45,mistFlare:.4,mistFalloff:1.5,mistSkirt:.22,mistLobe:.32,mistTear:.24,mistGroundGlow:1.15,mistGroundFalloff:.85,mistShadow:2.2,mistShadowStep:.9,mistAmbient:.05,mistSaturate:2.2,mistOpacity:1,mistGlow:.85,colorMistDeep:`#0a1e05`,colorMistBody:`#4f8f1c`,colorMistEdge:`#b7f25a`,colorMistLight:`#93a862`,ringInset:0,ringHeight:.03,ringWidth:.085,ringCore:1.5,ringHalo:.4,ringHaloWidth:.4,ringSpill:.1,ringWobble:.008,ringWobbleScale:2.6,ringChevrons:34,ringChevronDepth:.32,ringScroll:.05,ringSweep:1.1,ringSweepSpeed:.2,ringSweepWidth:.12,ringTicks:6,ringOpacity:1,ringGlow:.95,collarHeight:.55,collarGain:.5,collarFalloff:2.3,collarFresnel:1.6,collarStreaks:16,collarStreakDepth:.35,collarStreakSpeed:1.1,collarSoftFade:.4,collarOpacity:1,colorRing:`#9dff2b`,colorRingCore:`#f4ffd6`,fumeStrength:.75,fumeScale:1.9,fumeSpeed:1.1,fumeSwirl:.35,fumeHeight:1.05,fumeWidth:.95,fumeFalloff:1.3,bubbleRate:44,bubbleSize:.16,bubbleSpeed:1.05,bubbleLifetime:1.6,bubbleRise:.45,bubbleTurbulence:.5,bubbleInset:.05,bubbleGrow:1.45,bubbleOpacity:.85,colorBubbleA:`#e8ffbe`,colorBubbleB:`#a6ff3c`,colorBubbleC:`#3d8a10`,colorBubbleD:`#1c3a06`,moteRate:110,moteSize:.05,moteSpeed:2,moteLifetime:1.4,moteRise:1.5,moteTurbulence:1.2,colorMoteA:`#f2ffd2`,colorMoteB:`#b6ff3a`,colorMoteC:`#57c414`,colorMoteD:`#16300a`,fogRate:46,fogSize:1.05,fogSpeed:.9,fogLifetime:2.9,fogOpacity:.06,fogRise:.35,fogSpread:.55,colorFogA:`#63823a`,colorFogB:`#455e22`,colorFogC:`#2c3e14`,colorFogD:`#16210a`,splashRate:16,splashSize:.085,splashSpeed:4.4,splashLifetime:1.2,splashGravity:-17,splashOpacity:.95,colorSplashA:`#c8ff62`,colorSplashB:`#78d418`,colorSplashC:`#3d7f0c`,colorSplashD:`#16300a`,etchRadius:1.5,etchLife:9,etchIntensity:.1,stainRate:1.4,stainRadius:.6,stainLife:5,stainIntensity:.22,trailRate:.9,shockRadius:7.5,ringRate:.28,colorEtch:`#141c09`,colorStain:`#2f4a08`,colorStainEdge:`#5c8f14`,colorShockA:`#8fff1e`,colorShockB:`#b6f05a`,melt:{enabled:!0,reach:1.05,impulse:0,lift:0,spin:0,onset:1.6,rate:1.8,boil:.55,stain:1.6,look:{color:`#1b2708`,rimColor:`#9be62a`,rimEmissive:1.8,edgeColor:`#d8ff7a`,edgeEmissive:3.8,edgeWidth:.045}},lightIntensity:18,lightRadius:20,lightHeight:.22,lightColor:`#7bf01c`,lightBoil:.55,muzzleSize:.5,muzzleIntensity:1.5,castFlash:.08,colorCastFlash:`#a8ff3a`,burstSize:2.2,burstIntensity:1,bloomBubbles:60,bloomMotes:260,bloomSplash:180,bloomShake:.7,shakeDuration:.7,bloomFlash:.22,holdShake:.035,rumble:.025,colorBurstA:`#7ee01a`,colorBurstB:`#b6ff3a`,colorBurstC:`#e9ffb4`,colorFlash:`#8fff28`},growth:{range:22,minRange:0,zoneRadius:4.2,speed:62,cooldown:3.2,castAnim:`cast3`,lifetime:7.4,fadeTime:2.2,sigilTime:.42,vineDelay:.18,vineTime:1.15,vineStagger:.38,bloomDelay:.85,bloomTime:1.05,fireDelay:.35,handHeight:1.25,handForward:.62,handSide:-.14,pulseRate:1.15,pulseDepth:.55,sigilRailWidth:.032,sigilRailOuter:1,sigilRailInner:.84,sigilRailHub:.2,sigilRailGlow:1.7,sigilSpin:.014,sigilRunes:46,sigilRuneBand:.32,sigilRuneSeat:.92,sigilRuneWeight:.05,sigilRuneStrokes:.52,sigilRuneSweep:1.5,sigilRuneSweepSpeed:.13,sigilRuneSweepWidth:.09,sigilRuneFlicker:.22,sigilRuneGlow:2.3,sigilTicks:.75,sigilTickCount:72,sigilTickWidth:.32,sigilTickLength:.055,sigilStar:1,sigilStarRadius:.66,sigilStarWidth:.028,sigilStarSpin:-.009,sigilFiligree:.95,sigilFiligreeSeat:.52,sigilFiligreeAmp:.075,sigilFiligreeLobes:6,sigilFiligreeWidth:.02,sigilFiligreeSpin:.018,sigilPool:.3,sigilPoolFalloff:2.2,sigilGrain:.45,sigilGrainScale:2.6,sigilOpacity:1,sigilGlow:1.15,sigilHeight:.028,vines:15,vineSeat:.74,vineSpread:.75,vineHeight:3.2,vineHeightJitter:.6,vineRise:.74,vineBelly:.36,vineLean:.55,vineTwist:.12,vineCurlAt:.78,vineCurlTurns:.45,vineCurlPinch:.42,vineCurlLift:.1,vineWander:.75,vineWanderScale:2.2,vineSway:.085,vineSwaySpeed:.75,vineThick:.085,vineTaper:.24,vineKnots:.32,vineKnotScale:9,barkScale:5.5,barkContrast:1.6,barkFibre:.55,barkFibreBands:3,barkFibreScale:26,barkRoughness:.92,barkEnv:.12,seamWidth:.05,seamBands:2.4,seamScale:5,seamFlow:.35,seamGlow:.45,sapPulse:1.4,sapSpeed:.34,sapWidth:.12,frontGlow:5,frontWidth:.09,vineRim:.22,vineRimPower:2.6,vineGlow:1,witherRise:.58,witherScale:3.2,witherEdge:.1,witherEdgeGlow:2.4,leaves:150,leafStart:.15,leafEnd:.97,leafSize:.32,leafSizeJitter:.6,leafAspect:.42,leafBias:.72,leafPoint:.78,leafPitch:.55,leafPitchJitter:.95,leafDroop:.35,leafCup:.22,leafOpen:.12,leafFlutter:.09,leafFlutterSpeed:1.7,leafVeins:7,leafVeinWidth:.09,leafVeinSkew:.55,leafRibWidth:.055,leafVeinGlow:.6,leafTranslucency:.85,leafSheen:.14,leafMottle:.3,leafRoughness:.6,leafEnv:.18,leafGlow:1,bloomHeight:3.2,bloomRise:.9,bloomScale:2.1,bloomSpin:.006,bloomBob:.055,bloomBobSpeed:.6,bloomStand:1,bloomAimPitch:.45,bloomTurnRate:7,whorlOuter:11,whorlMid:9,whorlInner:7,petalLengthOuter:1,petalLengthMid:.72,petalLengthInner:.44,petalPitchOuter:.9,petalPitchMid:.72,petalPitchInner:.52,petalCurveOuter:.55,petalCurveMid:.52,petalCurveInner:.32,petalWidthOuter:.46,petalWidthMid:.48,petalWidthInner:.52,petalLiftOuter:-.05,petalLiftMid:.03,petalLiftInner:.09,petalRoll:.31,petalPitchClosed:.16,petalBudLength:.45,petalOpenStagger:.22,petalWidthBias:.6,petalWidthPoint:.62,petalCup:.22,petalTwist:.22,petalJitter:.1,petalMargin:.17,petalMarginGlow:.1,petalVeins:6,petalVeinWidth:.1,petalVeinSkew:.7,petalRibWidth:.07,petalVeinGlow:.18,petalTipGlow:.25,petalChargeGain:2.2,petalTranslucency:.45,petalRim:.12,petalRimPower:2.4,petalShimmer:.25,petalShimmerScale:1.6,petalShimmerSpeed:.7,petalRoughness:.6,petalEnv:.08,petalGlow:.85,coreSize:.26,coreSeat:.5,coreIntensity:.7,coreChargeGain:2.6,coreFill:1.7,coreRim:.9,coreRimPower:2.2,coreBoil:.15,coreBoilScale:2.6,coreFilament:1,coreFilamentScale:4.5,coreFilamentSpeed:.5,coreBudDim:.3,coreSoftFade:.4,haloSize:2.2,haloGlow:.5,haloFalloff:2.6,haloRays:.28,haloRayCount:14,haloRaySharp:6,haloRaySpin:.02,haloRingInner:.52,haloRingOuter:.78,haloRingWidth:.012,haloRingSpin:-.05,haloTicks:.85,haloTickCount:48,haloTickWidth:.45,moteRate:90,moteSize:.055,moteLifetime:2.6,moteSpeed:.85,moteRise:.55,moteTurbulence:.7,colorMoteA:`#ffffff`,colorMoteB:`#b6ffb0`,colorMoteC:`#3ddc7f`,colorMoteD:`#0b3a22`,pollenRate:34,pollenSize:.09,pollenLifetime:4.2,pollenSpeed:.35,pollenRise:.05,colorPollenA:`#fff6c8`,colorPollenB:`#e8ff9a`,colorPollenC:`#9ad86a`,colorPollenD:`#2a4a20`,mistRate:5,mistSize:.9,mistLifetime:3.6,mistSpeed:.5,mistRise:.18,mistSpread:.55,mistOpacity:.14,colorMistA:`#cfeede`,colorMistB:`#8fc9a6`,colorMistC:`#4a7d61`,colorMistD:`#16281f`,driftRate:7,driftSize:.16,driftLifetime:4,driftSpeed:.7,driftGravity:-1.1,driftSpin:3.2,colorDriftA:`#d8ff9e`,colorDriftB:`#7fd85e`,colorDriftC:`#3c8a44`,colorDriftD:`#1a3320`,seedMotes:30,creepRate:26,trailRate:2.6,rootMotes:120,rootLeaves:26,rootMist:16,bloomMotes:180,bloomPollen:90,bloomLeaves:34,witherLeaves:90,stainRadius:.85,stainLife:5,stainIntensity:.5,colorStain:`#20301f`,colorStainEdge:`#5f8a3a`,laserEnabled:!0,laserRange:11,laserInterval:.62,laserWarmup:.26,laserVolley:1,laserLife:.42,laserWidth:1,laserAim:.62,laserShake:.16,laserFlash:.16,laserHit:{impulse:3.4,lift:2.6,spin:1.6},cutLeaves:40,cutMotes:90,cutSpeed:4.5,cutBurst:.65,lanceRadius:.085,lanceMuzzleRadius:.16,lanceRadiusCurve:.6,lanceFlare:.7,lanceFlareWidth:.14,lanceThrob:.16,lanceThrobBands:5,lanceThrobSpeed:2.2,lanceWander:.05,lanceWanderScale:4,lanceWanderSpeed:1.6,lanceStrike:.12,lanceHold:.42,lanceCoreFill:2.4,lanceEdgePower:2.6,lanceSheath:.75,lanceCoils:2,lanceCoilTurns:7,lanceCoilSpeed:1.1,lanceCoilWidth:.34,lanceCoilGain:.9,lanceMotes:1.1,lanceMoteScale:14,lanceMoteSpeed:3.2,lanceHeadGlow:2.4,lanceHeadWidth:.06,lanceIntensity:2.5,lanceOpacity:1,lanceSoftFade:.35,muzzleSize:.55,muzzleIntensity:1.4,castFlash:.1,rootBurst:2.4,rootIntensity:1.5,bloomFlash:.22,rootShake:.3,shakeDuration:.5,bloomShake:.18,holdShake:.035,rumble:.03,lightIntensity:12,lightRadius:12,lightHeight:.45,lightPulse:.45,colorSigil:`#5fe08a`,colorSigilCore:`#e6fff0`,colorRune:`#8affb0`,colorSigilPool:`#2f8f5a`,colorFront:`#d8ffb0`,colorBark:`#33291d`,colorBarkLight:`#6b5940`,colorSeam:`#57e08c`,colorSeamCore:`#bfffd8`,colorWither:`#ff9a3c`,colorLeaf:`#4e9c46`,colorLeafTip:`#a8e86a`,colorLeafDeep:`#1d4426`,colorLeafVein:`#9dffb4`,colorPetalOuter:`#12543f`,colorPetalMid:`#1f7a5c`,colorPetalInner:`#e8c05a`,colorPetalBase:`#0d2c22`,colorPetalMargin:`#bfe89a`,colorPetalVein:`#4fd89a`,colorCore:`#ffffff`,colorCoreMid:`#7cffd4`,colorCoreEdge:`#0e7a56`,colorHalo:`#5fe0b0`,colorHaloRing:`#c9ffe4`,colorLanceCore:`#ffffff`,colorLanceInner:`#a8ffb0`,colorLanceOuter:`#2fbf6a`,colorLanceCoil:`#dbff7a`,colorBurstA:`#e8ffd8`,colorBurstB:`#5fd88a`,colorBurstC:`#1d5c3a`,colorCastFlash:`#a8ffc8`,colorFlash:`#d8ffd0`,lightColor:`#6effa8`},cyber:{range:26,minRange:3.5,speed:22,shatterTime:.75,fadeTime:.85,cooldown:1.5,castAnim:`cast2`,bodyLength:5,launchHeight:1.35,flightHeight:1.85,riseDistance:4,bob:.12,bobSpeed:.9,formTime:.22,sway:.14,swayWaves:1.6,swaySpeed:1.6,swayRoot:.22,swayPitch:.45,swayPitchWaves:.9,bank:.35,wireWidth:.75,wireFloor:3.2,wireSolid:.3,wireGain:1.1,wireHalo:3,wireHaloGain:.25,facetFill:.02,facetRim:.8,facetPower:3.2,scanDepth:.38,scanFreq:34,scanSpeed:2.6,pulse:1,pulseFreq:2.6,pulseSpeed:1.2,pulseSharp:6,glitch:.025,glitchRate:16,glitchGain:2,headHeat:.6,headLength:.14,formEdge:.07,formRough:.06,formGlow:1.6,wireIntensity:.95,wireOpacity:.9,softFade:.35,colorWire:`#35d5ff`,colorHot:`#ffffff`,colorFacet:`#0b3f7a`,fillInflate:.006,fillCore:4,cloudDepth:.75,cloudScale:6.5,cloudFlow:1.5,fillIntensity:.75,fillOpacity:.34,colorFillCore:`#7fd4ff`,colorFillEdge:`#1050e0`,auraInflate:.03,auraRim:3.6,auraBreak:.45,auraIntensity:.65,auraOpacity:.24,colorAura:`#1a7bff`,trails:5,trailLength:9,trailTurns:1.8,trailSpin:.35,trailRadius:.85,trailSwell:.5,trailWidth:.06,trailWidthTip:.5,trailSharp:2.8,trailCore:20,trailPulse:1.3,trailPulseFreq:2.2,trailPulseSpeed:1.3,trailFlicker:.3,trailFlickerScale:6,trailFlickerSpeed:2.2,trailWander:.22,trailWanderScale:2,trailWanderSpeed:.8,trailIntensity:1.35,trailOpacity:.68,trailSoftFade:.4,colorTrailCore:`#ffffff`,colorTrail:`#4fe0ff`,colorTrailTail:`#0f47d8`,ghosts:5,ghostLag:.16,ghostTimeLag:.035,ghostInflate:.012,ghostFade:.6,ghostErode:.85,ghostErodeScale:1.3,ghostIntensity:.85,ghostOpacity:.36,colorGhost:`#3fb8ff`,runeWidth:2.6,runeOverrun:2,runeHeight:.02,runeCell:.8,runeDensity:.68,runeJitter:.32,runeTrace:.02,runePad:.13,runeVia:.05,runeLead:1.8,runeDecay:.16,runeBase:.06,runeGlow:1.2,runeBlip:2,runeBlipFreq:.45,runeBlipSpeed:3.2,runeUnder:.35,runeUnderLong:3.6,runeUnderWide:1.2,runeBlastSpeed:14,runeBlastLife:.9,runeBlastWidth:.4,runeBlastGain:2.2,runeIntensity:1.4,runeOpacity:.8,colorRune:`#0d3f66`,colorRuneLive:`#5fe6ff`,colorRuneHot:`#e8feff`,colorRuneUnder:`#1f6ad4`,warpInflate:.05,warpStrength:.9,warpScale:1.1,warpSpeed:1.3,moteRate:90,moteSize:.05,moteLifetime:.8,moteSpeed:1.1,moteRise:.4,moteDrift:.9,moteTurbulence:.6,moteGlow:1.4,colorMoteA:`#ffffff`,colorMoteB:`#8ef2ff`,colorMoteC:`#2a86ff`,colorMoteD:`#06214d`,sparkRate:55,sparkSize:.07,sparkLifetime:.55,sparkSpeed:4.5,sparkGravity:-3,sparkStretch:.35,sparkGlow:1.6,groundSparkRate:3,groundSparks:5,colorSparkA:`#ffffff`,colorSparkB:`#b6f6ff`,colorSparkC:`#3aa0ff`,colorSparkD:`#08265c`,wakeRate:40,wakeSize:.38,wakeLifetime:1.2,wakeSpeed:1,wakeRise:.35,wakeOpacity:.12,wakeTurbulence:.6,colorWakeA:`#9fd6ff`,colorWakeB:`#5f9fdd`,colorWakeC:`#2a4f80`,colorWakeD:`#101c30`,shatterSpread:.4,shatterSpin:1.6,shatterStagger:.5,burstSize:1.35,burstIntensity:1,burstSparks:110,burstMotes:90,shockRadius:4.2,arcRadius:3.4,arcIntensity:1.1,arcLife:1.1,impactFlash:.35,impactShake:.32,shakeDuration:.45,rumble:.03,burnShake:.05,castBurst:.85,castBurstGlow:1.4,castSparks:45,castFlash:.18,colorBurstA:`#e8feff`,colorBurstB:`#5fd6ff`,colorBurstC:`#0f45c8`,colorShockA:`#cdf6ff`,colorShockB:`#1e63ff`,colorArcA:`#0d2b52`,colorArcB:`#4fd8ff`,colorCastFlash:`#9fe6ff`,colorFlash:`#7fd9ff`,lightColor:`#4fd0ff`,lightIntensity:42,lightRadius:12,lightPulse:.3,lightPulseSpeed:12},venom:{range:16,minRange:2.5,speed:23,lifetime:3.9,cooldown:.5,castAnim:`cast2`,widthNear:.42,width:1.9,widthCurve:.8,gemCount:210,density:1,burstShare:.42,clumping:1.5,scatter:.5,frontBias:.82,heightNear:.45,height:2.4,heightCurve:1.6,peak:1.35,peakWidth:.3,rubble:.38,lean:.38,burstRadius:2.3,burstHeight:2.5,crown:.62,burstLean:1.05,burstLeanCurve:.8,spearShare:.16,spearScale:1.3,spearSlim:.78,shardShare:.3,shardScale:.34,burstStagger:.16,radius:.42,radiusJitter:.85,heightJitter:.62,leanJitter:.85,taper:.18,facets:6,gemRough:.16,bend:.3,twist:1,riseTime:.16,riseOvershoot:.16,riseStagger:.08,settle:.26,shatterDelay:.55,sinkTime:1,colorDeep:`#3c1a6e`,colorGem:`#7b3fd4`,colorGemRim:`#c9a3ff`,colorGemTip:`#ded2f8`,colorVenom:`#9dff3a`,gemOpacity:.97,gemRoughness:.12,depthTint:1.1,fresnel:2,fresnelPower:2.5,dispersion:.6,facetSharp:.72,cleave:.35,cleaveScale:5,venomGlow:1.15,venomScale:3.8,venomFlow:.5,venomBase:.25,venomSharp:5.5,tipFrost:.5,tipStart:.55,glint:.6,glintScale:30,glintSpeed:.6,gemGlow:.68,edgeGlow:.5,birthGlow:.9,birthFade:.22,envIntensity:1,gasRate:240,gasSize:1.15,gasSpread:3.2,gasSpeed:1.1,gasLifetime:2.4,gasOpacity:.08,gasRise:.22,gasTurbulence:.5,standingGas:.4,breachGasChance:.3,burstGas:150,colorGasA:`#a8c47a`,colorGasB:`#879a80`,colorGasC:`#7b7590`,colorGasD:`#1e1729`,dropSize:.075,dropSpeed:6.2,dropLifetime:1.7,dropGravity:-13.5,dropGlow:1.15,breachDrops:3,burstDrops:130,shatterDrops:4,dripRate:7,colorDropA:`#ecffb0`,colorDropB:`#a4ff2e`,colorDropC:`#5fb81a`,colorDropD:`#1d3a0c`,moteRate:120,moteSize:.05,moteSpeed:3,moteLifetime:2.4,moteRise:1.4,moteTurbulence:.6,moteGlow:1.2,burstMotes:170,shatterMotes:3,colorMoteA:`#f4ffd9`,colorMoteB:`#a8ff3c`,colorMoteC:`#c39bff`,colorMoteD:`#2a1046`,plateRadius:3.4,slabCount:74,slabDepth:.085,slabBias:.44,slabRagged:.3,slabGap:.055,slabHeave:.075,slabTilt:.42,slabGrowth:9,seamGlow:.85,seamReach:.045,stoneGrain:.7,stoneGrainScale:7,stoneSpeck:.3,stoneLip:.45,colorStone:`#8d8a86`,colorStoneDark:`#3a3733`,colorSeam:`#7ad42a`,colorStain:`#54761f`,crackRate:1.8,crackSpread:.85,crackLife:4,crackWidth:.42,crackIntensity:.3,colorCrackA:`#2b2620`,colorCrackB:`#27470f`,coreHeight:1.15,coreSize:.8,coreSwell:.35,coreFalloff:2.4,coreIntensity:2.4,coreOpacity:.62,coreBillow:.2,coreBillowScale:2.6,coreBreak:.45,coreBreakScale:3,coreBreakSpeed:.75,coreFlow:.55,coreFlicker:.14,coreFlickerSpeed:6.5,coreSoftFade:.55,coreFlare:.45,coreFlarePunch:.35,coreHold:.72,coreBleed:.4,coreBleedRadius:3,colorCore:`#f6ffe8`,colorCoreMid:`#a6ff32`,colorCoreEdge:`#5fd11a`,haloScale:2.4,haloFalloff:1.5,haloIntensity:.32,haloOpacity:.28,haloBillow:.16,haloBillowScale:1.8,haloBreak:.55,colorHaloCore:`#c8ff7a`,colorHaloMid:`#7fdc4a`,colorHaloEdge:`#7b3fd4`,lightIntensity:14,lightRadius:15,lightWaver:.16,lightColor:`#9bff45`,burstSize:3.8,burstIntensity:.9,shockRadius:4.2,impactShake:.72,impactFlash:.11,shakeDuration:.95,rumble:.055,colorBurstA:`#4e6b33`,colorBurstB:`#8fd44a`,colorBurstC:`#d8ffa0`,colorShockA:`#9dff3a`,colorShockB:`#d8ffb0`,colorFlash:`#d6ffa8`},quake:{range:17,minRange:3,speed:26,lifetime:5,cooldown:.8,castAnim:`cast3`,widthNear:.5,width:1.5,widthCurve:.85,stoneCount:96,density:1,blastShare:.44,clumping:1.4,scatter:.55,frontBias:.85,heightNear:.45,height:1.6,heightCurve:1.5,peak:1.5,peakWidth:.28,rubble:.45,lean:.42,blastRadius:3.8,blastHeight:3,crown:.5,blastLean:.42,blastLeanCurve:.9,blastLeanScatter:1.15,blastStagger:.13,monolithShare:.15,monolithScale:1.8,monolithGirth:2.2,blockShare:.42,blockScale:.4,radius:.8,radiusJitter:.55,heightJitter:.55,leanJitter:.85,twist:1,sides:6,taper:.92,flatten:.68,chip:.17,shear:.2,bevel:.13,stoneBend:.1,riseTime:.17,riseOvershoot:.15,riseStagger:.09,settle:.3,sinkDelay:.8,sinkTime:1.6,texScale:2.6,texAmount:1,normalScale:1.2,stoneRough:1,stoneRoughFloor:.34,stoneAO:1,envIntensity:1,breakPale:.5,grime:.55,damp:.6,dampHeight:.24,dustCoat:.5,dustCoatSharp:1.5,dustCoatScale:1.2,coatDelay:.35,coatTime:2.2,stoneDesat:.35,stoneGrade:.4,colorStoneGrade:`#c7c4be`,colorStone:`#9a948a`,colorStoneDeep:`#3d3a35`,colorDustCoat:`#cfc6b3`,colorDamp:`#241f1b`,dustRate:260,dustSize:1.2,dustSpread:2.4,dustSpeed:1.6,dustLifetime:3.4,dustOpacity:.045,dustRise:-.12,dustTurbulence:.85,dustDrag:1.6,breachDust:3,settleDust:.4,plumeDust:60,plumeSpeed:4.5,colorDustA:`#a79d8b`,colorDustB:`#7d7469`,colorDustC:`#5c564d`,colorDustD:`#2a2823`,ringRate:300,ringJets:20,ringRadius:8,ringSpeed:7,ringLift:.22,ringSize:1.5,ringThickness:.6,ringTime:.9,shrapnelCount:70,shrapnelSize:.28,shrapnelSizeJitter:.55,shrapnelSpeed:12,shrapnelSpread:1,shrapnelLift:.75,shrapnelGravity:-19,shrapnelSpin:9,shrapnelBounce:.32,shrapnelFriction:.55,shrapnelPuffSpeed:3.5,shrapnelDarken:.35,shrapnelTexScale:.35,gritRate:90,gritSize:.05,gritSpeed:5.5,gritGravity:-22,gritLifetime:1.5,breachGrit:4,blastGrit:140,trickleRate:12,colorGritA:`#9c9384`,colorGritB:`#6e685c`,colorGritC:`#403c34`,colorGritD:`#22201c`,moteRate:45,moteSize:.1,moteLifetime:4.5,moteFall:-.18,moteTurbulence:.5,moteGlow:.3,moteOpacity:.07,blastMotes:70,colorMoteA:`#efe6d2`,colorMoteB:`#c8bda6`,colorMoteC:`#8d8574`,colorMoteD:`#2c2a25`,craterRadius:4.2,plateCells:64,plateDepth:.09,plateBias:.42,plateRagged:.26,plateGap:.05,plateHeave:.085,plateTilt:.5,plateGrowth:11,plateWallDark:.85,plateSeamDust:.2,plateCoat:.5,fissureRadius:8.5,fissureLife:9,fissureArms:7,fissureWander:1.1,fissureWidth:.5,fissureBranches:.8,fissureBranchLength:.85,fissureOpen:.55,fissureLip:.22,fissureDepth:.85,fissureBreak:.45,fissureBreakScale:1.8,fissureGrowth:18,colorFissure:`#141210`,colorFissureLip:`#6f695d`,scarRate:1.4,scarSpread:1.6,scarLife:8,scarWidth:.45,scarIntensity:.22,colorScarA:`#231f1a`,colorScarB:`#3e3931`,warpLife:1.1,warpRadius:9,warpThickness:.8,warpRipples:6.5,warpChop:.4,warpChopScale:2.6,warpStrength:.45,warpColumn:.3,warpColumnWidth:5,warpColumnHeight:4,warpScale:1.5,warpSpeed:2.6,shockRadius:6.5,impactShake:.95,shakeDuration:1.5,impactFlash:.045,rumble:.075,colorShockA:`#d8cfbd`,colorShockB:`#8d8578`,colorFlash:`#e8e0d0`,lightIntensity:9,lightRadius:16,lightSettle:.5,lightColor:`#c9b596`},ink:{range:22,minRange:0,zoneRadius:5,speed:74,floodTime:.55,drainTime:1.15,lifetime:5.4,fadeTime:2,cooldown:2.8,castAnim:`cast3`,swellRate:1.15,swellSharp:1.35,swellDepth:.75,tideThreshold:.62,tideRipple:.9,tideSpray:34,tideShake:.022,handHeight:1.12,handForward:.62,handSide:-.14,trailInk:46,trailSpray:18,washRadius:1.24,washOpacity:.7,washBleed:.34,washDeckle:.42,washDeckleScale:2.6,washTooth:.42,washToothScale:5.5,washFibre:.3,washFibreScale:1.8,washDry:.55,inkRadius:1,inkOpacity:1,inkFeather:.42,inkTendril:.55,inkTendrilScale:1.9,inkEdge:.85,inkEdgeWidth:.5,granulation:.7,granulationScale:6.5,inkSwirl:1.6,inkVeil:1.15,inkVeilScale:.55,inkVeilSharp:3,waterOpacity:.86,waterDepth:.9,ripple:.03,rippleScale:1.15,rippleSpeed:.9,chop:.28,chopScale:3.2,sheen:.3,gloss:.7,caustic:.22,causticScale:2.4,causticSpeed:.55,rimFoam:.55,rimFoamWidth:.4,throatSize:.3,throatDepth:.9,throatLip:.28,throatSpin:1.5,rings:6,ringSpeed:.42,ringWidth:.17,ringTaper:.55,ringInk:1,ringFoam:.55,ringBristle:.7,ringBristleScale:9,ringWobble:.09,ringWobbleScale:2.4,ringReach:1.7,splatter:.4,splatterScale:.95,splatterSize:.5,splatterTail:2.2,splatterSpread:1.1,poolHeight:.024,poolOpacity:1,colorPaper:`#ded8c9`,colorPaperShade:`#8f8a7c`,colorInk:`#05070b`,colorInkWash:`#101f26`,colorWater:`#134b55`,colorWaterDeep:`#04141b`,colorFoam:`#e6f4f1`,colorRim:`#8fd8d0`,crownHeight:1.85,crownRise:.28,crownFall:2.2,crownFingers:26,crownFingerDepth:.62,crownFlare:.1,crownCurl:.1,crownLean:.16,crownWobble:.06,crownWobbleScale:2.8,crownSpin:.1,crownTear:.8,crownTearScale:4.6,crownFoam:.85,crownFresnel:1.7,crownStreak:.7,crownStreakScale:5.5,crownInk:.7,crownOpacity:1,crownGlow:1,crownSoftFade:.5,columnHeight:3.6,columnRise:.22,columnHold:.55,columnFall:1.3,columnFoot:.42,columnNeck:.15,columnHead:.3,columnWobble:.14,columnWobbleScale:2.2,columnSpin:.35,columnTear:.55,columnInk:1,columnFoam:.5,columnFresnel:.9,columnOpacity:.95,wispHeight:3.2,wispSteps:24,wispDensity:3.4,wispAbsorb:1.75,wispScale:.62,wispDetail:2.2,wispFilament:.62,wispThreshold:.48,wispRise:.35,wispStretch:.55,wispTwist:2.4,wispSpin:.14,wispWind:1.6,wispFunnel:.55,wispEdge:.5,wispFlare:.3,wispSkirt:.12,wispFalloff:1.35,wispLobe:.3,wispTear:.3,wispLight:.85,wispShadow:2.6,wispShadowStep:.8,wispAmbient:.08,wispSaturate:2.4,wispOpacity:1,wispClear:.85,wispClearSize:1.15,wispClearFade:1.1,colorWispDeep:`#04070a`,colorWispBody:`#12363d`,colorWispEdge:`#4e8f92`,colorWispLight:`#bfe6e0`,warpStrength:1.15,warpRipple:.85,warpScale:1.6,warpSpeed:.7,dropletRate:90,dropletSpeed:3.6,dropletLifetime:1.15,dropletSize:.075,colorDropletA:`#e8f6f3`,colorDropletB:`#8ecfc9`,colorDropletC:`#1d4d55`,colorDropletD:`#0a1f26`,sprayRate:60,spraySpeed:2.2,sprayLifetime:.9,spraySize:.11,colorSprayA:`#ffffff`,colorSprayB:`#cfeae6`,colorSprayC:`#6ba9a6`,colorSprayD:`#28494f`,fleckRate:44,fleckSpeed:2.9,fleckLifetime:1.5,fleckSize:.09,colorFleckA:`#26383d`,colorFleckB:`#0d171c`,colorFleckC:`#05080b`,colorFleckD:`#04060a`,hazeRate:22,hazeSpeed:.7,hazeLifetime:2.4,hazeSize:1.05,colorHazeA:`#9fc4c2`,colorHazeB:`#5c8d8f`,colorHazeC:`#22454c`,colorHazeD:`#0b1b21`,grip:{flow:1.7,swirl:6.4,tumble:.7,windUp:.55,winch:4,wade:.45,float:.8,crest:.55,buoy:3.4,rise:1.6,spiral:2.2,sink:2.4,grab:3.4,hold:1.1,depth:3.2,lift:0,impulse:0,spin:0,splashDroplets:40,splashSpray:30,splashFoam:.85,splashShake:.05},burstSize:2.6,burstIntensity:.85,shockRadius:7.5,stainRadius:4.6,stainLife:7,stainIntensity:.7,floodShake:.55,shakeDuration:.5,floodFlash:.05,rumble:.06,holdShake:.05,colorShockA:`#dff2ef`,colorShockB:`#3d777c`,colorStain:`#0a1418`,colorFlash:`#cfe8e6`,colorBurstA:`#eaf7f4`,colorBurstB:`#4f9298`,colorBurstC:`#0b2026`,lightIntensity:7.5,lightRadius:15,lightHeight:.35,lightSwell:.55,lightColor:`#7fd6cf`},astral:{range:24,minRange:0,zoneRadius:5.5,speed:68,lifetime:4.6,fadeTime:2,cooldown:4,castAnim:`cast2`,handHeight:1.15,handForward:.68,handSide:-.12,trailStars:40,coreRadius:1.05,coreHeight:3.4,seedSize:.16,coreSwell:.34,coreBloom:2.1,corePinch:.16,burstTime:.5,haloReach:7.5,ringWidth:.042,ringGlow:9,ringBeam:.75,ringSpin:.22,haloGlow:1.15,haloFalloff:2.4,haloWind:2.4,haloSpin:.3,haloFilament:.7,haloFilamentScale:2.2,colorPhoton:`#ffe9b8`,colorHalo:`#c98cff`,colorHaloCool:`#3a1c72`,lensReach:16,lensBend:.45,lensDrag:.3,nebulaRadius:8.5,nebulaCavity:2.5,nebulaSteps:34,nebulaDensity:2.4,nebulaAbsorb:.5,nebulaGlow:1.15,nebulaScale:.34,nebulaDetail:2.3,nebulaFilament:.62,nebulaThreshold:.5,nebulaEdge:.7,nebulaFlatten:.6,nebulaArms:3,nebulaArmSharp:1.5,nebulaArmWeight:.68,nebulaWind:2.4,nebulaTwist:1.6,nebulaSpin:.2,nebulaRise:.35,nebulaSpikes:9,nebulaSpikeSharp:9,nebulaSpikeReach:.95,nebulaSpikeGlow:.7,nebulaHeatFalloff:2.1,nebulaBeam:.3,nebulaOpacity:1,colorNebulaEdge:`#2e1558`,colorNebulaBody:`#8b46f0`,colorNebulaHot:`#ffb03a`,colorNebulaCore:`#fff3d0`,shardSize:.5,shardSpread:1.35,shardStagger:2.2,shardLife:2.6,shardOrbit:.55,shardLoft:.55,shardTumble:1.6,shardCrush:.86,shardFresnel:1.1,shardFresnelPower:2.3,shardVein:1.6,shardVeinScale:6,shardVeinSharp:3,shardGlint:1,shardGlintScale:24,shardHeatGlow:5,shardCoreBleed:1.5,shardCoreRadius:6.5,shardRoughness:.32,shardMetalness:.25,shardEnvIntensity:.7,colorShardBody:`#0a0714`,colorShardFacet:`#221838`,colorShardRim:`#b98cff`,colorShardVein:`#ffb54a`,colorShardHot:`#fff0cf`,shockRadius:17,shockSpeed:11,shockHeight:.03,shockWidth:.95,shockLift:.5,shockWobble:.55,shockWobbleScale:2.4,shockSpokes:28,shockSpokeSharp:1.7,shockSpokeDrift:.7,shockEdge:1,shockTrail:.14,shockGrain:.6,shockGrainScale:1.5,shockGlow:1.35,shockOpacity:1,colorShockHot:`#ffeccb`,colorShockBody:`#a76bff`,colorShockCool:`#2a1250`,warpStrength:1.5,warpWidth:1.2,warpRipples:6,warpChop:.45,warpChopScale:2.6,churnRate:1.6,churnSharp:1.9,churnDepth:.8,flareThreshold:.66,flareEmbers:40,flareStars:60,flareShake:.03,starRate:620,starSize:.055,starLifetime:1.5,starShell:1.15,starLoft:.45,starSwirl:5,starInfall:.97,colorStarA:`#ffffff`,colorStarB:`#ffd9a0`,colorStarC:`#b070ff`,colorStarD:`#2a1050`,emberRate:70,emberSpeed:5.5,emberLifetime:.9,emberSize:.1,colorEmberA:`#fff6dd`,colorEmberB:`#ffc257`,colorEmberC:`#ff7a2a`,colorEmberD:`#5c1f5e`,chipRate:26,chipSpeed:7.5,chipLifetime:1.6,chipSize:.12,colorChipA:`#6b5a8f`,colorChipB:`#2c2140`,colorChipC:`#151021`,colorChipD:`#0a0712`,dustRate:55,dustSpeed:2.6,dustLifetime:2.6,dustSize:.8,colorDustA:`#8e86a0`,colorDustB:`#5d5670`,colorDustC:`#332e42`,colorDustD:`#161320`,grip:{reach:2.1,well:.6,pull:7.5,swirl:9,tumble:.55,cartwheel:.45,windUp:.45,buoy:1.15,grab:4.2,spiral:2.8,swallow:2.4,devour:1.4,impulse:3,lift:2.6,spin:1,swallowEmbers:70,swallowStars:90,swallowShake:.06},implodeStars:220,implodeShake:.16,blastEmbers:220,blastChips:130,blastDust:70,blastStars:900,blastShake:.75,shakeDuration:.55,blastFlash:.28,scorchRadius:5.2,scorchLife:8,scorchIntensity:.4,rumble:.05,holdShake:.06,collapseFlash:.45,collapseShake:.35,colorScorch:`#100b18`,colorScorchEmber:`#2a1a44`,colorFlash:`#c9a2ff`,colorCollapseFlash:`#ffffff`,lightIntensity:26,lightRadius:22,lightPulse:.5,lightColor:`#b98cff`},cascade:{range:24,minRange:0,zoneRadius:4,speed:66,cooldown:3.4,castAnim:`cast3`,lifetime:7,fadeTime:2,glowTime:.34,markTime:.52,wispDelay:.22,wispTime:.9,crownDelay:.5,crownTime:.8,fireDelay:.3,handHeight:1.25,handForward:.62,handSide:-.14,pulseRate:1.05,pulseDepth:.6,glowHeight:.008,glowPool:.9,glowPoolFalloff:1.7,glowLip:.75,glowLipSeat:.9,glowLipWidth:.32,glowSpill:.2,glowSpillReach:1.45,glowSpillFalloff:2.7,glowWobble:.012,glowWobbleLobes:7,glowWobbleSpeed:.5,glowGrain:.28,glowGrainScale:1.6,glowSweep:.45,glowSweepSpeed:.08,glowSweepWidth:.2,glowOpacity:1,glowGlow:.95,markHeight:.03,markLineWidth:.034,markLineGlow:1.45,markPoints:4,markStarOuter:.94,markStarSharp:3.2,markStarSpin:.012,markInnerScale:.62,markInnerGain:.75,markDiamond:1,markDiamondSeat:.5,markDiamondAspect:1,markDiamondSpin:-.008,markSpear:1,markSpearFrom:.36,markSpearTo:.9,markSpearWidth:.055,markHooks:1,markHookCount:4,markHookSeat:.26,markHookSweep:.8,markHookWidth:.05,markHookSpin:.022,markRibs:.5,markRibCount:9,markRibLength:.16,markRibWidth:.22,markTicks:.35,markTickCount:32,markTickSeat:.72,markTickLength:.07,markHub:1,markHubRing:.1,markHubDot:.05,markWash:.32,markWashFalloff:1.6,markGrain:.45,markGrainScale:2.4,markOpacity:1,markGlow:.9,wisps:20,wispSeat:.57,wispSeatJitter:.44,wispSpread:1.11,wispHeight:4.4,wispHeightJitter:.28,wispRise:.15,wispLength:.86,wispWander:.13,wispWanderScale:1.7,wispWanderSpeed:.32,wispSwirl:-1.25,wispDraw:0,wispDrawAt:.43,wispWidth:.055,wispWidthBias:.45,wispIntensity:1.44,wispSoftEdge:3.85,wispErode:.72,wispErodeScale:3.1,wispErodeSpeed:.87,wispHeadFade:.01,wispTailFade:.12,wispSoftFade:0,wispOpacity:.85,wispGlow:1,crownHeight:3.1,crownRise:.9,crownScale:1.65,crownBob:.05,crownBobSpeed:.55,crownSpin:.03,crownTilt:.22,crownTiltSpeed:.05,crownSpears:10,crownBlades:16,crownShards:14,spearLength:1.85,bladeLength:1,shardLength:.55,crownLengthJitter:.28,crownFlatten:.72,crownJitter:.16,crownInner:.16,crownStagger:.4,crownSwell:.12,crownViolet:.42,crownRegrow:.9,crownRegrowDelay:.35,bladeWaist:.22,bladeRootPower:.55,bladeTipPower:.9,bladeWidth:.085,bladeThick:.4,bladeEdge:.8,bladeBow:.04,bladeTwist:.3,bladeEdgeGlow:.5,bladeEdgePower:14,bladeRim:.12,bladeRimPower:2.6,bladeTipGlow:.35,bladeTipStart:.8,bladeVein:.3,bladeVeinScale:5.5,bladeVeinBands:3,bladeVeinSharp:3.4,bladeHeartBleed:.12,bladeHeartReach:1.3,bladeChargeGain:.85,bladeBurnGlow:4,bladeRoughness:.45,bladeMetalness:.05,bladeEnv:.25,bladeGlow:1,heartSize:.24,heartSwell:.35,heartBoil:.13,heartBoilScale:2.4,heartFill:1.6,heartRim:.9,heartRimPower:2.2,heartFilament:1,heartFilamentScale:4.2,heartFilamentSpeed:.55,heartIntensity:.5,heartChargeGain:1.5,heartSoftFade:.4,haloSize:2.3,haloGlow:.22,haloFalloff:2.6,haloRays:.3,haloRayCount:16,haloRaySharp:6,haloRaySpin:.02,haloRingSeat:.62,haloRingWidth:.05,throwEnabled:!0,throwRange:12,throwInterval:.75,throwWarmup:.3,throwTargets:1,throwBlades:3,throwStagger:.07,throwAim:.62,throwLife:.55,throwStrike:.34,throwHold:.5,throwLength:1.45,throwSmear:.5,throwSpin:1.4,throwCurve:.22,throwLoft:.05,throwOverrun:2.4,throwHeat:1.2,throwFlare:2.6,throwShake:.14,throwFlash:.14,cutHit:{impulse:3.6,lift:2.6,spin:1.8},cutSparks:110,cutMotes:70,cutChips:26,cutSpeed:5.2,cutShake:.18,cutFlash:.12,grazeSparks:34,launchSparks:26,launchChips:6,trailRate:220,moteRate:80,moteSize:.055,moteLifetime:2.6,moteSpeed:.9,moteRise:.5,moteTurbulence:.65,moteSeat:.9,colorMoteA:`#ffffff`,colorMoteB:`#a8fff0`,colorMoteC:`#2ecfc4`,colorMoteD:`#0a3038`,sparkSize:.07,sparkLifetime:.9,sparkSpeed:6,sparkGravity:-1.6,colorSparkA:`#ffffff`,colorSparkB:`#ccfff6`,colorSparkC:`#4fd8ff`,colorSparkD:`#1a2a6b`,chipSize:.07,chipLifetime:2.4,chipSpeed:3.2,chipGravity:-5.5,chipSpin:5,colorChipA:`#cffff6`,colorChipB:`#4fd0c8`,colorChipC:`#2a3f8a`,colorChipD:`#101a2e`,mistRate:5,mistSize:.95,mistLifetime:3.6,mistSpeed:.5,mistRise:.16,mistSeat:.85,mistOpacity:.13,colorMistA:`#bfe8e6`,colorMistB:`#6fb3b8`,colorMistC:`#33555f`,colorMistD:`#141d24`,castMotes:30,creepRate:26,stainRate:2.6,landMotes:120,landSparks:70,landMist:16,landShake:.3,landFlash:.2,shakeDuration:.5,crownMotes:140,crownSparks:120,crownChips:22,crownShake:.2,crownFlash:.22,castFlash:.1,holdShake:.035,rumble:.03,stainRadius:.8,stainLife:5,stainIntensity:.45,colorStain:`#101f26`,colorStainEdge:`#2f6f70`,lightIntensity:12,lightRadius:12,lightHeight:.5,lightPulse:.45,colorMarkLine:`#5ff2ff`,colorMarkCore:`#e6ffff`,colorMarkDeep:`#2b6adf`,colorMarkWash:`#1a8fa8`,colorFront:`#dcffff`,colorGlowCore:`#7ffff2`,colorGlowPool:`#1fd3c8`,colorGlowRim:`#aefff4`,colorWispRoot:`#5fead8`,colorWispBody:`#2bc6bd`,colorWispTip:`#12586b`,colorBladeBody:`#08252f`,colorBladeFacet:`#1e8f92`,colorBladeBodyDeep:`#1b1240`,colorBladeFacetDeep:`#5f4bbd`,colorBladeEdge:`#3fe4ff`,colorBladeVein:`#a98cff`,colorBladeHot:`#8ff2ff`,colorHeart:`#7ff8e6`,colorHeartCore:`#ffffff`,colorHeartEdge:`#0f6f78`,colorHaloInner:`#9ffff0`,colorHaloOuter:`#166b7d`,colorCastFlash:`#a8fff0`,colorFlash:`#d8fffa`,lightColor:`#3ff0e0`},rend:{range:24,minRange:0,zoneRadius:5,speed:72,lifetime:6.2,fadeTime:2.4,cooldown:5.5,castAnim:`cast1`,handHeight:1.15,handForward:.7,handSide:-.1,trailMotes:34,seedStarSize:.34,seedHeight:2.6,sigilTime:.6,tendrilDelay:.3,tendrilTime:1,chargeTime:1.7,rendTime:.45,pillarRise:.34,pulseRate:1.3,pulseDepth:.55,sigilHeight:.03,sigilLineWidth:.035,sigilLineGlow:2.4,sigilStar:1,sigilStarPoints:4,sigilStarOuter:1,sigilStarSharp:2.6,sigilStarSpin:.012,sigilStarFill:.2,sigilStarInner:.7,sigilStarInnerScale:.46,sigilRings:1,sigilRingCount:5,sigilRingInner:.24,sigilRingSpread:.82,sigilRingWobble:.01,sigilRingWobbleLobes:7,sigilGlyphs:1,sigilGlyphCount:4,sigilGlyphSeat:.68,sigilGlyphSize:.11,sigilGlyphSpin:-.015,sigilTicks:.7,sigilTickCount:48,sigilTickSeat:1.04,sigilTickLength:.1,sigilTickSpin:.006,sigilCracks:1,sigilCrackCount:9,sigilCrackSeat:1.25,sigilCrackWander:.35,sigilCrackWidth:.07,sigilWash:.24,sigilWashFalloff:1.8,sigilGrain:.4,sigilGrainScale:2.2,sigilOpacity:1,sigilGlow:1.4,colorSigilLine:`#ffcf7a`,colorSigilCore:`#fff6e0`,colorSigilDeep:`#3a2a10`,colorSigilWash:`#ffab3c`,colorFront:`#fffaf0`,tendrils:32,tendrilSeat:.85,tendrilSeatJitter:.5,tendrilSpread:.9,tendrilReach:.5,tendrilCharge:.22,tendrilHeightJitter:.35,tendrilRise:.2,tendrilLength:.75,tendrilWind:1.7,tendrilShear:.9,tendrilCounter:.35,tendrilFlare:.35,tendrilDraw:.16,tendrilDrawAt:.62,tendrilWander:.8,tendrilWanderScale:1.6,tendrilWanderSpeed:.4,tendrilWidth:.008,tendrilWidthBias:.45,tendrilIntensity:.5,tendrilSoftEdge:1.4,tendrilErode:.45,tendrilErodeScale:3.2,tendrilErodeSpeed:.6,tendrilHead:.5,tendrilHeadWidth:.11,tendrilHeadRate:.55,tendrilHeadFade:.4,tendrilTailFade:.12,tendrilSoftFade:.5,tendrilOpacity:1,tendrilGlow:1,colorTendrilRoot:`#ffb14a`,colorTendrilWarm:`#ffd58f`,colorTendrilCold:`#a9c8ff`,colorTendrilTip:`#fffdf5`,shardDensity:1,shardSize:1.7,shardGirth:1,shardReach:3.4,shardFlight:.85,shardLoft:1,shardCurve:.6,shardRoll:.4,shardScatter:1.2,shardSettle:1.6,shardOrbit:1.5,shardCeiling:.42,shardDrift:.55,shardSpin:.35,shardTumble:.12,shardDebris:.8,shardFresnel:.6,shardFresnelPower:2.2,shardVein:.25,shardVeinScale:5,shardVeinSharp:2.6,shardSpine:.9,shardSpinePower:2.2,shardGlint:1,shardGlintScale:22,shardHeatGlow:5,shardBeamBleed:.5,shardBeamRadius:8,shardRoughness:.42,shardMetalness:.18,shardEnvIntensity:.45,colorShardBody:`#1b2436`,colorShardFacet:`#4a5878`,colorShardWarm:`#ffc86a`,colorShardCold:`#9fc4ff`,colorShardVein:`#ffe6ad`,colorShardHot:`#fffaf0`,pillarHeight:30,pillarRadius:.28,pillarSkirt:1.1,pillarSkirtPower:4.5,pillarTopFlare:1.25,pillarFlarePower:1.6,pillarWobble:.08,pillarWobbleScale:1.1,pillarWobbleSpeed:1.2,pillarSpin:.05,pillarBodyPower:1.3,pillarCorePower:9,pillarCore:.35,pillarRim:.35,pillarRimPower:2.2,pillarFlutes:22,pillarFluteSharp:.55,pillarFluteDepth:.6,pillarFluteDrift:.035,pillarStreamScale:1,pillarStreamSpeed:1.6,pillarHeadFade:.42,pillarFootGlow:.7,pillarFootReach:.12,pillarSoftFade:.6,pillarIntensity:.36,pillarOpacity:1,pillarGlow:1,pillarSparks:140,colorPillarCore:`#fffdf2`,colorPillarBody:`#ffd489`,colorPillarEdge:`#ffb254`,colorPillarCool:`#bcd8ff`,starSeat:.42,starSize:2,starDelay:.16,starTime:.5,starBob:.25,starBobSpeed:.18,starVertical:1,starVerticalSharp:7,starHorizontal:.72,starHorizontalSharp:11,starDiagonal:.1,starDiagonalSharp:7,starReach:.86,starFalloff:1.5,starHalo:.35,starCore:.06,starCoreGain:.9,starNeedles:.18,starNeedleCount:34,starNeedleSharp:9,starNeedleReach:.5,starNeedleSpin:.015,starRing:.3,starRingSeat:.5,starRingWidth:.008,starFlicker:.12,starFlickerRate:2.6,starIntensity:1.3,starOpacity:1,starGlow:1,colorStarCore:`#fffef8`,colorStarBody:`#ffe1a4`,colorStarEdge:`#ffb04a`,colorStarCool:`#a8c6ff`,haloRadius:1.5,haloSeat:.87,haloBand:.1,haloSecond:.92,haloDelay:.2,haloStagger:.09,haloTime:.45,haloTilt:.34,haloSpin:.09,haloLift:.3,haloRails:1.2,haloRailWidth:.03,haloDashes:.45,haloDashCount:40,haloDashDuty:.62,haloDashDrift:.03,haloGlyphs:.9,haloGlyphCount:8,haloGlyphSize:.03,haloSweep:1.1,haloSweepSharp:2.4,haloSweepRate:.22,haloGrain:.35,haloGrainScale:3,haloIntensity:1.2,haloOpacity:1,haloGlow:1,colorHaloCore:`#fff4d6`,colorHaloBody:`#ffc46a`,colorHaloCool:`#9dbcff`,warpReach:1.35,warpStrength:.35,warpRipples:3,warpSpeed:4.5,warpChop:.45,warpChopScale:2.2,moteRate:190,moteSeat:1,moteSize:.075,moteSpeed:1.6,moteLifetime:1.5,moteRise:1.6,moteTurbulence:.5,colorMoteA:`#fffdf4`,colorMoteB:`#ffd68a`,colorMoteC:`#ff9c3a`,colorMoteD:`#4a2a12`,sparkSize:.1,sparkSpeed:4.5,sparkLifetime:.9,sparkGravity:-1.4,trailRate:110,colorSparkA:`#ffffff`,colorSparkB:`#ffe2a8`,colorSparkC:`#ffab45`,colorSparkD:`#6b3a12`,chipSize:.11,chipSpeed:6.5,chipLifetime:1.6,chipGravity:-8.5,chipSpin:.4,colorChipA:`#7a6d55`,colorChipB:`#3e3527`,colorChipC:`#211c14`,colorChipD:`#100d09`,dustRate:40,dustSeat:.9,dustSize:.85,dustSpeed:2.2,dustLifetime:2.6,dustRise:-.3,dustOpacity:.75,colorDustA:`#9a8f7c`,colorDustB:`#6b6254`,colorDustC:`#3d382f`,colorDustD:`#1a1815`,castMotes:60,castFlash:.06,markMotes:90,markShake:.16,markFlash:.09,gildLife:9,gildIntensity:.35,strikeSparks:16,strikeChips:5,strikeShake:.035,shockRadius:14,rendSparks:420,rendMotes:260,rendChips:160,rendDust:90,rendShake:.9,shakeDuration:.6,rendFlash:.4,rumble:.04,holdShake:.05,colorCastFlash:`#ffd79a`,colorFlash:`#ffe6b8`,colorGild:`#1a1206`,colorGildEdge:`#5a3a12`,judge:{reach:1,impulse:0,lift:.25,spin:0,press:1.6,grab:9,grabY:1.6,stagger:.5,devour:.85,markMotes:26,burnMotes:90,condemnSparks:30,condemnRing:.9,takenMotes:90,takenShake:.07},lightIntensity:30,lightRadius:26,lightPulse:.4,lightHeight:.16,lightColor:`#ffcf7a`},camera:{distance:11.5,minDistance:3.5,maxDistance:30,zoomSpeed:1,zoomDamping:.002,minPolar:.35,maxPolar:1.32,fov:46,targetHeight:1.35,damping:.06,autoFrame:.35},environment:{sunIntensity:2.6,sunColor:`#e8f3ff`,sunAzimuth:2.95,sunElevation:.6,ambientIntensity:.14,ambientColor:`#8ea8d8`,hemiIntensity:.36,hemiSkyColor:`#bdd7ff`,hemiGroundColor:`#3a4552`,rimIntensity:1.1,rimColor:`#9ec2ff`,rimAzimuth:5.45,rimElevation:.35,envIntensity:.32,backgroundColor:`#121820`,fogEnabled:!0,fogColor:`#121820`,fogNear:26,fogFar:135,shadowBias:-8e-4,shadowRadius:2.2,floorColor:`#191f27`,floorTint:`#232b35`,floorRoughness:.88,floorSheen:.34,floorPool:.8,floorTexture:!1,floorTextureScale:12,floorNormalScale:.85,floorTexTint:.4,dustAmount:.85,contactShadow:.55},post:{enabled:!0,exposure:1.05,bloomStrength:.03,bloomRadius:.6,bloomThreshold:.88,vignette:.52,chromaticAberration:.4,contrast:1.12,saturation:1.08,temperature:-.03,lift:-.008,gain:1,grain:.045,distortion:.045,flashStrength:1}},ve=Object.freeze({LINE:`line`,ZONE:`zone`}),ye=[`ward`,`acid`,`growth`,`cyber`,`venom`,`quake`,`ink`,`astral`,`cascade`,`rend`],be={ward:{label:`Volcanic Ward`,accent:`#ff4a2a`,key:`Q`,hint:`Volcanic Horror Ward`,cast:ve.ZONE},acid:{label:`Caustic Bloom`,accent:`#9dff2b`,key:`E`,hint:`Poison Acid Aura`,cast:ve.ZONE},growth:{label:`Arborist's Growth`,accent:`#6effa8`,key:`R`,hint:`Arborist's Growth Chrono-Summon`,cast:ve.ZONE},cyber:{label:`Cyber Serpent`,accent:`#5fe9ff`,key:`F`,hint:`Neon Cyber Serpent`},venom:{label:`Venom Surge`,accent:`#a878f0`,key:`V`,hint:`Crystallized Venom Surge`},quake:{label:`Monolith Rift`,accent:`#c9bda6`,key:`X`,hint:`Brutalist Earth Blast`},ink:{label:`Sumi Tide`,accent:`#7fd6cf`,key:`B`,hint:`Ink-paint Water Zone`,cast:ve.ZONE},astral:{label:`Astral Void Blast`,accent:`#b98cff`,key:`Z`,hint:`Cosmic Singularity`,cast:ve.ZONE},cascade:{label:`Baleful Cascade`,accent:`#3ff0e0`,key:`N`,hint:`Baleful Cascade Mark`,cast:ve.ZONE},rend:{label:`Celestial Rend`,accent:`#ffcf7a`,key:`K`,hint:`Judgment Cascade`,cast:ve.ZONE}};function xe(e){return be[e]?.cast??ve.LINE}function Se(e){return xe(e)===ve.ZONE?w[e]?.zoneRadius??0:0}var Ce=structuredClone(w);function we(e,t=w){for(let n of Object.keys(e)){let r=e[n];r&&typeof r==`object`&&!Array.isArray(r)?t[n]&&typeof t[n]==`object`&&we(r,t[n]):n in t&&(t[n]=r)}return t}function Te(){we(structuredClone(Ce))}function Ee(){return structuredClone(w)}var De=(e,t,n)=>e<t?t:e>n?n:e,T=e=>De(e,0,1),E=(e,t,n)=>e+(t-e)*n,Oe=(e,t,n)=>{let r=T((n-e)/(t-e||1e-6));return r*r*(3-2*r)},D=(e,t)=>e+Math.random()*(t-e);function O(e){let t=Math.sin(e*127.1)*43758.5453123;return t-Math.floor(t)}var k={linear:e=>e,inQuad:e=>e*e,outQuad:e=>e*(2-e),inOutQuad:e=>e<.5?2*e*e:-1+(4-2*e)*e,inCubic:e=>e*e*e,outCubic:e=>1-(1-e)**3,inOutCubic:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,outQuint:e=>1-(1-e)**5,outExpo:e=>e>=1?1:1-2**(-10*e),outBack:e=>1+2.70158*(e-1)**3+1.70158*(e-1)**2,outElastic:e=>{if(e===0||e===1)return e;let t=2*Math.PI/3;return 2**(-10*e)*Math.sin((e*10-.75)*t)+1},pop:e=>Math.sin(Math.min(1,e)*Math.PI)**.6},ke=new Map;function A(e){let t=ke.get(e);return t||(t=new p(e),ke.set(e,t)),t}var j=Object.freeze({WORLD:0,VFX:1,DISTORTION:2,CONTACT:3,SHAPED:4}),M=Object.freeze({IDLE:`idle`,TRAVEL:`travel`,IMPACT:`impact`,FADE:`fade`,DONE:`done`}),Ae=new h(0,1,0),je=class{constructor(e,t){this.element=e,this.ctx=t,this.group=new te,this.group.name=`Ability:${e}`,this.group.layers.set(j.VFX),this.group.matrixAutoUpdate=!1,this.phase=M.IDLE,this.origin=new h,this.direction=new h(0,0,1),this.side=new h(1,0,0),this.length=1,this.front=0,this.u=0,this.position=new h,this.age=0,this.impactTime=0,this.fadeTime=0,this.light=null,this.lightColor=new p,this.lightBoost=0,this.createShaders(),this.createParticles()}get config(){return w[this.element]}get isActive(){return this.phase!==M.IDLE&&this.phase!==M.DONE}get isFinished(){return this.phase===M.DONE}get instanceCount(){return 0}get handlesOwnHits(){return!1}createShaders(){}createParticles(){}onSpawn(){}onTravel(e){}onImpact(){}onFade(e,t){}onDestroy(){}get impactDuration(){return 1.1}get fadeDuration(){return 1.2}lightShimmer(){return .9+.1*Math.sin(this.age*9.3)*Math.sin(this.age*3.7)}spawn(e,t,n){this.origin.set(e.x,0,e.z),this.direction.copy(t).setY(0).normalize(),this.side.crossVectors(this.direction,Ae).normalize(),this.length=Math.max(.1,n),this.front=0,this.u=0,this.age=0,this.impactTime=0,this.fadeTime=0,this.lightBoost=0,this.phase=M.TRAVEL,this.position.copy(this.origin),this.light=this.ctx.lights.acquire(),this.group.visible=!0,this.onSpawn()}pointAt(e,t){return t.copy(this.origin).addScaledVector(this.direction,e*this.length)}advance(e){let t=this.config.speed*w.global.speed,n=k.outQuad(T(this.age/.08));this.front+=t*n*e;let r=this.u;return this.u=T(this.front/this.length),this.pointAt(this.u,this.position),this.u>=1&&r<1}update(e){if(this.isActive)switch(this.age+=e,this.phase){case M.TRAVEL:{let t=this.advance(e);this.onTravel(e),this._updateLight(e,1),t&&(this.phase=M.IMPACT,this.impactTime=0,this.onImpact());break}case M.IMPACT:{this.impactTime+=e;let t=T(this.impactTime/this.impactDuration);this.onFade(e,t),this._updateLight(e,1-k.inQuad(t)*.45),t>=1&&(this.phase=M.FADE,this.fadeTime=0);break}case M.FADE:{this.fadeTime+=e;let t=T(this.fadeTime/this.fadeDuration);this.onFade(e,1+t),this._updateLight(e,(1-t)*.35),t>=1&&(this.phase=M.DONE);break}default:break}}_updateLight(e,t){if(!this.light)return;let n=this.config;this.lightColor.copy(A(n.lightColor));let r=this.lightShimmer();this.ctx.lights.set(this.light,this.position,this.lightColor,n.lightIntensity*t*r+this.lightBoost,n.lightRadius*(1+this.lightBoost*.02),e),this.lightBoost=Math.max(0,this.lightBoost-this.lightBoost*4.5*e-.5*e)}destroy(){this.onDestroy(),this.ctx.lights.release(this.light),this.light=null,this.group.visible=!1,this.phase=M.IDLE}dispose(){this.group.parent?.remove(this.group)}},N=`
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
`,P=`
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
`,F={uTime:{value:0},uDelta:{value:0},uResolution:{value:new y(1,1)},uSceneDepth:{value:null},uCameraNear:{value:.1},uCameraFar:{value:400},uEnvMap:{value:null},uLightDir:{value:new h(.45,.78,.44).normalize()},uShaderIntensity:{value:1},uGlobalGlow:{value:1}};function I(e={}){return{uTime:F.uTime,uResolution:F.uResolution,uSceneDepth:F.uSceneDepth,uCameraNear:F.uCameraNear,uCameraFar:F.uCameraFar,uLightDir:F.uLightDir,uShaderIntensity:F.uShaderIntensity,uGlobalGlow:F.uGlobalGlow,...e}}var Me=Object.freeze({INNER:0,OUTER:1}),Ne=Math.PI*2,Pe=`
  uniform float uTime;
  uniform float uBulge;
  uniform float uFlare;
  uniform float uThrob;     // beat × throb — the wall swelling on a beat
  uniform float uWobble;
  uniform float uSwirl;
  uniform float uSpin;
  uniform float uSeed;

  varying vec2  vUv;
  varying vec3  vWorld;
  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vViewZ;

  ${N}

  #define PI 3.14159265359

  void main() {
    vUv = uv;
    float up = clamp(uv.y, 0.0, 1.0);

    // The tube is unit radius, so its own xz *is* the outward direction.
    vec2 dir = normalize(position.xz + vec2(1e-5));

    // Barrel at the waist, open at the rim, swell on the beat.
    float profile = 1.0 + uBulge * sin(up * PI) + uFlare * up * up + uThrob;

    // Metre-scale lobes so the ring bulges and pinches instead of being turned
    // on a lathe. Weighted to the top: the membrane is pinned where it meets
    // the floor and loose where it is not.
    float lobe = snoise(vec3(dir * 1.7, uTime * 0.25 + uSeed));
    profile += lobe * uWobble * (0.3 + 0.7 * up);

    // Shear with height + a slow overall turn. Applied after the noise is
    // sampled so the lobes stay welded to the wall rather than swimming.
    float turn = uSwirl * up + uTime * uSpin * ${Ne.toFixed(6)};
    vec2 turned = rot2(turn) * dir;

    vec3 pos = vec3(turned.x * profile, position.y, turned.y * profile);

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorld = world.xyz;
    // Uniform in x/z, so the surface normal of an upright tube is simply its
    // outward direction taken through the model matrix.
    vNormalW = normalize(mat3(modelMatrix) * vec3(turned.x, 0.0, turned.y));
    vViewDir = cameraPosition - world.xyz;

    vec4 mv = viewMatrix * world;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Fe=`
  uniform float uTime;
  uniform float uDensity;
  uniform float uFresnel;
  uniform float uFresnelGain;
  uniform float uRimTop;
  uniform float uRimBase;
  uniform float uRimGlow;
  uniform float uFlowScale;
  uniform float uFlowStretch;
  uniform float uFlowSpeed;
  uniform float uFlowSharp;
  uniform float uFlowGain;
  uniform float uWarp;
  uniform float uCells;
  uniform float uCellScale;
  uniform float uBands;
  uniform float uBandSpeed;
  uniform float uBandWidth;
  uniform float uCrest;
  uniform float uRise;
  uniform float uDissolve;
  uniform float uDissolveEdge;
  uniform float uBeat;
  uniform float uSoftFade;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uGlow;
  uniform vec3  uColorMembrane;
  uniform vec3  uColorFlow;
  uniform vec3  uColorRim;
  uniform vec3  uColorDeep;

  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec2  vUv;
  varying vec3  vWorld;
  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vViewZ;

  ${N}
  ${P}

  #define TAU 6.28318530718

  void main() {
    float up = clamp(vUv.y, 0.0, 1.0);
    vec3  N = normalize(vNormalW);
    float ndv = clamp(abs(dot(N, normalize(vViewDir))), 0.0, 1.0);
    float fres = pow(1.0 - ndv, uFresnel) * uFresnelGain;

    /* ---- blood running down the wall ---- */
    vec3 sp = vec3(vWorld.xz * uFlowScale,
                   vWorld.y * uFlowScale * uFlowStretch + uTime * uFlowSpeed + uSeed * 5.0);
    float warp = fbm3(sp * 0.55) * uWarp;
    float fil = ridged(sp + warp, 4);
    float flow = smoothstep(mix(0.48, 0.86, uFlowSharp), 1.0, fil) * uFlowGain;

    /* ---- the membrane's cells ---- */
    // Two projections blended by the normal: an angular lookup would put a seam
    // down the back of the ward, and this is a closed surface.
    float cx = voronoi2(vec2(vWorld.z, vWorld.y) * uCellScale + uSeed).x;
    float cz = voronoi2(vec2(vWorld.x, vWorld.y) * uCellScale + uSeed * 3.1).x;
    vec3 nAbs = abs(N);
    float blend = nAbs.x / (nAbs.x + nAbs.z + 1e-4);
    float cellDist = mix(cz, cx, blend);
    float cells = (1.0 - smoothstep(0.0, 0.16, cellDist)) * uCells;

    /* ---- pressure rings climbing the wall ---- */
    float band = 0.5 + 0.5 * cos((up * uBands - uTime * uBandSpeed) * TAU);
    band = pow(band, mix(16.0, 2.0, clamp(uBandWidth, 0.0, 1.0)));

    /* ---- the two hot hoops ---- */
    float rimTop = smoothstep(1.0 - uRimTop, 1.0, up);
    float rimBase = smoothstep(uRimBase, 0.0, up);
    float edge = smoothstep(1.0 - uRimTop * 0.22, 1.0, up);
    float rims = (rimTop * rimTop + rimBase * rimBase + edge * 1.4) * uRimGlow;

    // While the ward is still closing, the leading edge of the wall runs hot.
    rims += rimTop * uCrest * (1.0 - uRise);

    /* ---- the beat ---- */
    float beat = 1.0 + uBeat;

    /* ---- coming apart ---- */
    // Burns from the rim down, eaten into by the same noise that drives the
    // runs, so the wall tears rather than dimming.
    float grain = fbm3(vec3(vWorld.xz * 1.1, vWorld.y * 0.7 + uSeed * 3.0)) * 0.5 + 0.5;
    float keep = clamp(1.0 - (up * 0.72 + grain * 0.42) / 1.14, 0.0, 1.0);
    vec2 dis = dissolveMask(keep, uDissolve, uDissolveEdge);

    /* ---- put it together ---- */
    float membrane = uDensity * (0.42 + flow * 0.85 + cells * 0.7 + band * 0.35) * beat;
    float light = (fres + rims * 0.55) * beat;

    float alpha = (membrane + light * 0.55) * uFade * uOpacity * dis.x;
    // Pinched off right at the floor so the wall does not end on a hard line.
    alpha *= smoothstep(0.0, 0.035, up);
    if (alpha < 0.004) discard;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    vec3 color = mix(uColorMembrane, uColorFlow, clamp(flow * 1.3 + cells * 0.5, 0.0, 1.0));
    #if WARD_PASS == 0
      // The far wall is seen *through* the near one and through whatever is
      // standing between them, so it is pushed deep and dark: it reads as the
      // inside of the volume rather than as a second, brighter shell.
      color = mix(uColorDeep, color, 0.55);
    #endif
    color = mix(color, uColorRim, clamp(rims * 0.5 + fres * 0.45, 0.0, 1.0));
    color += uColorRim * dis.y * 3.0;
    color *= uGlow * uGlobalGlow * beat;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;function Ie(e=Me.OUTER){let t=e===Me.INNER,n=new f({defines:{WARD_PASS:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:+!!t,toneMapped:!1,uniforms:I({uBulge:{value:.13},uFlare:{value:.05},uThrob:{value:0},uWobble:{value:.05},uSwirl:{value:.5},uSpin:{value:.05},uDensity:{value:.3},uFresnel:{value:1.7},uFresnelGain:{value:1.55},uRimTop:{value:.075},uRimBase:{value:.055},uRimGlow:{value:2.9},uFlowScale:{value:1.15},uFlowStretch:{value:.34},uFlowSpeed:{value:.5},uFlowSharp:{value:.55},uFlowGain:{value:1.35},uWarp:{value:.45},uCells:{value:.5},uCellScale:{value:1.6},uBands:{value:2.6},uBandSpeed:{value:.4},uBandWidth:{value:.14},uCrest:{value:2.1},uRise:{value:1},uDissolve:{value:0},uDissolveEdge:{value:.2},uBeat:{value:0},uSoftFade:{value:.55},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uGlow:{value:1.45},uColorMembrane:{value:new p(.55,.06,.09)},uColorFlow:{value:new p(1,.17,.1)},uColorRim:{value:new p(1,.73,.57)},uColorDeep:{value:new p(.2,.02,.04)}}),vertexShader:Pe,fragmentShader:Fe});return n.userData.sync=e=>{let r=w.ward,i=w.global,a=n.uniforms;a.uRise.value=e.rise,a.uDissolve.value=e.dissolve,a.uBeat.value=e.beat*r.beatDepth,a.uThrob.value=e.beat*r.throb,a.uFade.value=e.fade,a.uSeed.value=e.seed,a.uBulge.value=r.bulge,a.uFlare.value=r.flare,a.uWobble.value=r.bulge*.4*i.noiseStrength,a.uSwirl.value=r.swirl,a.uSpin.value=r.spin,a.uDensity.value=(t?r.innerDensity:r.density)*(t?r.innerGain:1),a.uFresnel.value=r.fresnel,a.uFresnelGain.value=r.fresnelGain*(t?.35:1)*i.fresnel,a.uRimTop.value=r.rimTop,a.uRimBase.value=r.rimBase,a.uRimGlow.value=r.rimGlow*(t?.6:1),a.uFlowScale.value=r.flowScale*i.noiseFrequency,a.uFlowStretch.value=r.flowStretch,a.uFlowSpeed.value=r.flowSpeed*i.noiseSpeed,a.uFlowSharp.value=r.flowSharp,a.uFlowGain.value=r.flowGain*i.shaderIntensity,a.uWarp.value=r.warp*i.noiseStrength,a.uCells.value=r.cells,a.uCellScale.value=r.cellScale*i.noiseFrequency,a.uBands.value=r.bands,a.uBandSpeed.value=r.bandSpeed*i.noiseSpeed,a.uBandWidth.value=r.bandWidth,a.uCrest.value=r.crest,a.uDissolveEdge.value=r.dissolveEdge,a.uSoftFade.value=r.softFade,a.uOpacity.value=r.opacity*i.opacity,a.uGlow.value=r.barrierGlow*i.glow,a.uColorMembrane.value.copy(A(r.colorMembrane)),a.uColorFlow.value.copy(A(r.colorFlow)),a.uColorRim.value.copy(A(r.colorRim)),a.uColorDeep.value.copy(A(r.colorDeep))},n}var Le=`
  varying vec2  vUv;
  varying float vViewZ;

  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Re=`
  uniform float uTime;
  uniform float uCount;
  uniform float uAspect;
  uniform float uWeight;
  uniform float uStrokes;
  uniform float uSpin;
  uniform float uSweep;
  uniform float uSweepSpeed;
  uniform float uSweepWidth;
  uniform float uFlicker;
  uniform float uHalo;
  uniform float uGlow;
  uniform float uBeat;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorRune;
  uniform vec3  uColorCore;

  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec2  vUv;
  varying float vViewZ;

  ${N}
  ${P}

  /** Distance from p to the segment ab. */
  float segDist(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    return length(pa - ba * h);
  }

  // A stroke is kept when its own hash falls under the density. The pair of
  // glyph index and stroke index is what makes the alphabet deterministic.
  #define STROKE(i, ax, ay, bx, by) \
    if (hash11(id * 13.7 + float(i) * 3.17 + uSeed * 1.7) < uStrokes) \
      d = min(d, segDist(q, vec2(ax, ay), vec2(bx, by)));

  void main() {
    float around = fract(vUv.x + uTime * uSpin);
    float across = clamp(vUv.y, 0.0, 1.0);

    float cell = around * uCount;
    float id = floor(cell);
    // Cell space, corrected so a glyph is not stretched when the ring is wide
    // and the band is shallow.
    vec2 q = vec2((fract(cell) - 0.5) * uAspect, across - 0.5);

    float d = 8.0;
    STROKE(0, -0.17,  0.30, -0.17,  0.00)
    STROKE(1, -0.17,  0.00, -0.17, -0.30)
    STROKE(2,  0.17,  0.30,  0.17,  0.00)
    STROKE(3,  0.17,  0.00,  0.17, -0.30)
    STROKE(4, -0.17,  0.30,  0.17,  0.30)
    STROKE(5, -0.17,  0.00,  0.17,  0.00)
    STROKE(6, -0.17, -0.30,  0.17, -0.30)
    STROKE(7, -0.17,  0.30,  0.17, -0.30)
    STROKE(8, -0.17, -0.30,  0.17,  0.30)
    // Every glyph keeps one stroke whatever the dice say, so the ring never
    // develops gaps that read as a broken band.
    float pick = floor(hash11(id * 7.91 + uSeed) * 3.0);
    if (pick < 1.0)      d = min(d, segDist(q, vec2(-0.17, 0.30), vec2(-0.17, -0.30)));
    else if (pick < 2.0) d = min(d, segDist(q, vec2( 0.17, 0.30), vec2( 0.17, -0.30)));
    else                 d = min(d, segDist(q, vec2(-0.17, 0.00), vec2( 0.17,  0.00)));

    float core = 1.0 - smoothstep(uWeight * 0.45, uWeight, d);
    float body = 1.0 - smoothstep(uWeight, uWeight * 2.1, d);
    float halo = (1.0 - smoothstep(uWeight, uWeight + 0.16, d)) * uHalo;

    /* ---- the read head running round the ring ---- */
    float head = fract(uTime * uSweepSpeed);
    float delta = abs(fract(around - head + 0.5) - 0.5);
    float sweep = smoothstep(uSweepWidth, 0.0, delta) * uSweep;

    /* ---- per-glyph stutter ---- */
    float step6 = floor(uTime * 6.0);
    float flick = 1.0 - uFlicker * hash11(id * 5.3 + step6 * 1.9 + uSeed);

    // The faint bar the glyphs sit on, so the band is a *band* between marks.
    float bar = (1.0 - smoothstep(0.34, 0.5, abs(q.y))) * 0.07;

    float beat = 1.0 + uBeat;
    float mask = (body + halo * 0.6 + bar) * flick * (1.0 + sweep) * beat;
    float alpha = clamp(mask, 0.0, 1.0) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, 0.35);
    if (alpha < 0.004) discard;

    vec3 color = uColorRune * (body + halo * 0.5 + bar) + uColorCore * core * (1.4 + sweep * 2.0);
    color *= uGlow * uGlobalGlow * flick * beat;

    gl_FragColor = vec4(color, alpha);
  }
`;function ze(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uCount:{value:30},uAspect:{value:1},uWeight:{value:.055},uStrokes:{value:.55},uSpin:{value:.03},uSweep:{value:.7},uSweepSpeed:{value:.2},uSweepWidth:{value:.09},uFlicker:{value:.3},uHalo:{value:.6},uGlow:{value:3},uBeat:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uColorRune:{value:new p(1,.23,.09)},uColorCore:{value:new p(1,.86,.68)}}),vertexShader:Le,fragmentShader:Re});return e.userData.sync=t=>{let n=w.ward,r=w.global,i=e.uniforms,a=t.gain??1,o=Math.max(1,Math.round(n.runes));i.uCount.value=o,i.uAspect.value=Math.max(.05,Ne*t.radius/o/Math.max(.02,n.runeSize)),i.uWeight.value=n.runeWeight,i.uStrokes.value=n.runeStrokes,i.uSpin.value=n.runeSpin,i.uSweep.value=n.runeSweep,i.uSweepSpeed.value=n.runeSweepSpeed,i.uSweepWidth.value=n.runeSweepWidth,i.uFlicker.value=n.runeFlicker*r.randomness,i.uHalo.value=n.runeHalo,i.uGlow.value=n.runeGlow*a*r.glow,i.uBeat.value=t.beat*n.beatDepth,i.uSeed.value=t.seed,i.uFade.value=t.fade,i.uOpacity.value=a*r.opacity,i.uColorRune.value.copy(A(n.colorRune)),i.uColorCore.value.copy(A(n.colorRuneCore))},e}var Be=`
  uniform float uSize;

  varying vec2  vP;
  varying float vViewZ;

  void main() {
    vP = position.xy * 2.0;

    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * uSize;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Ve=`
  uniform float uTime;
  uniform float uCore;
  uniform float uStreak;
  uniform float uStreakWidth;
  uniform float uSpikes;
  uniform float uSpikeGain;
  uniform float uSpikeSharp;
  uniform float uGhosts;
  uniform float uSpin;
  uniform float uShock;       // 0..1 — the ring's progress, <0 while it is idle
  uniform float uShockWidth;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform vec3  uColorCore;
  uniform vec3  uColorStreak;
  uniform vec3  uColorGhost;

  uniform float uGlobalGlow;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec2  vP;
  varying float vViewZ;

  ${P}

  #define TAU 6.28318530718

  void main() {
    vec2 p = vP;
    float r = length(p);

    /* ---- the source ---- */
    float core = 1.0 / (1.0 + r * r * 42.0);
    core = core * core * uCore;

    /* ---- the anamorphic streak ---- */
    float streak = exp(-abs(p.x) / max(uStreak * 0.35, 1e-3))
                 * exp(-abs(p.y) / max(uStreakWidth, 1e-3));

    /* ---- the starburst ---- */
    float ang = atan(p.y, p.x) + uTime * uSpin * TAU;
    float spikes = pow(abs(cos(ang * uSpikes * 0.5)), uSpikeSharp) * exp(-r * 2.6) * uSpikeGain;

    /* ---- ghosts along the axis ---- */
    float g1 = exp(-pow((r - 0.42) * 9.0, 2.0));
    float g2 = exp(-pow((r - 0.68) * 14.0, 2.0)) * 0.6;
    float ghosts = (g1 + g2) * uGhosts;

    /* ---- the ring the seal throws ---- */
    float shock = 0.0;
    if (uShock >= 0.0) {
      float radius = pow(clamp(uShock, 0.0, 1.0), 0.55);
      shock = smoothstep(uShockWidth, 0.0, abs(r - radius)) * (1.0 - clamp(uShock, 0.0, 1.0));
    }

    float mask = core + streak * 0.9 + spikes + ghosts * 0.5 + shock * 1.2;
    float alpha = clamp(mask, 0.0, 1.0) * uOpacity;
    if (alpha < 0.003) discard;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    // A generous fade distance: a lens flare should die *near* the geometry it
    // is standing behind, not clip against it.
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, 1.1);
    if (alpha < 0.003) discard;

    vec3 color = uColorCore * (core + shock * 0.8)
               + uColorStreak * (streak + spikes * 0.85)
               + uColorGhost * ghosts;
    color *= uIntensity * uGlobalGlow;

    gl_FragColor = vec4(color, alpha);
  }
`;function He(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uSize:{value:3.6},uCore:{value:1.7},uStreak:{value:1.6},uStreakWidth:{value:.045},uSpikes:{value:6},uSpikeGain:{value:.85},uSpikeSharp:{value:22},uGhosts:{value:.4},uSpin:{value:.035},uShock:{value:-1},uShockWidth:{value:.055},uIntensity:{value:1},uOpacity:{value:1},uColorCore:{value:new p(1,.95,.86)},uColorStreak:{value:new p(1,.36,.13)},uColorGhost:{value:new p(.56,.06,.07)}}),vertexShader:Be,fragmentShader:Ve});return e.userData.sync=t=>{let n=w.ward,r=w.global,i=e.uniforms;i.uSize.value=t.size,i.uIntensity.value=t.intensity*r.glow,i.uShock.value=t.shock,i.uOpacity.value=t.fade*n.flareOpacity*r.opacity,i.uCore.value=n.flareCore,i.uStreak.value=n.flareStreak,i.uStreakWidth.value=n.flareStreakWidth,i.uSpikes.value=Math.max(2,Math.round(n.flareSpikes)),i.uSpikeGain.value=n.flareSpikeGain,i.uSpikeSharp.value=n.flareSpikeSharp,i.uGhosts.value=n.flareGhosts,i.uSpin.value=n.flareSpin,i.uShockWidth.value=n.shockWidth,i.uColorCore.value.copy(A(n.colorFlareCore)),i.uColorStreak.value.copy(A(n.colorFlareStreak)),i.uColorGhost.value.copy(A(n.colorFlareGhost))},e}var Ue=`
  uniform float uWidth;
  uniform float uHeight;

  varying vec2 vUv;
  varying vec3 vWorld;

  void main() {
    vUv = uv;

    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * vec2(uWidth, uHeight);
    // World position for the noise, so the shimmer is welded to the floor and
    // does not slide when the camera moves.
    vWorld = (modelMatrix * vec4(position.x * uWidth, position.y * uHeight, 0.0, 1.0)).xyz;
    gl_Position = projectionMatrix * mv;
  }
`,We=`
  uniform float uTime;
  uniform float uStrength;
  uniform float uScale;
  uniform float uSpeed;
  uniform float uFalloff;
  uniform float uSeed;
  uniform float uShaderIntensity;

  varying vec2 vUv;
  varying vec3 vWorld;

  ${N}

  void main() {
    // Heat rises: the field scrolls up, and is stretched vertically so the
    // structures are columns rather than blobs.
    vec3 np = vec3(vWorld.xz * uScale, vWorld.y * uScale * 0.45 - uTime * uSpeed + uSeed);
    float nx = snoise(np);
    float ny = snoise(np + vec3(19.3, 7.7, 31.1));

    vec2 c = (vUv - 0.5) * 2.0;
    // Strongest just off the floor and thinning with height, feathered at both
    // sides so the warp never shows a border.
    float mask = (1.0 - smoothstep(0.25, 1.0, abs(c.x)))
               * (1.0 - smoothstep(0.0, 1.0, pow(clamp(vUv.y, 0.0, 1.0), 1.0 / max(uFalloff, 0.05))));
    mask *= smoothstep(0.0, 0.08, vUv.y);

    float strength = uStrength * uShaderIntensity * mask;
    if (strength < 0.002) discard;

    gl_FragColor = vec4(vec2(nx, ny) * 0.5 + 0.5, strength, mask);
  }
`;function Ge(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:I({uWidth:{value:8},uHeight:{value:5},uStrength:{value:1},uScale:{value:2.2},uSpeed:{value:1.4},uFalloff:{value:1.3},uSeed:{value:0}}),vertexShader:Ue,fragmentShader:We});return e.userData.sync=t=>{let n=w.ward,r=w.global,i=e.uniforms;i.uWidth.value=t.width,i.uHeight.value=t.height,i.uStrength.value=t.strength*n.hazeStrength*r.distortion,i.uScale.value=n.hazeScale*r.noiseFrequency,i.uSpeed.value=n.hazeSpeed*r.noiseSpeed,i.uFalloff.value=n.hazeFalloff,i.uSeed.value=t.seed},e}var Ke=`
  varying vec2  vUv;
  varying float vViewZ;

  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,qe=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uGrown;      // how far the fracture has raced out, metres
  uniform float uFront;      // brightness of the leading edge, 0 once it lands
  uniform float uPlates;
  uniform float uRadial;
  uniform float uWarp;
  uniform float uSeam;
  uniform float uSeamGlow;
  uniform float uCrust;
  uniform float uRelief;
  uniform float uHeat;
  uniform float uHeatFalloff;
  uniform float uFlow;
  uniform float uEmber;
  uniform float uEmberScale;
  uniform float uBoundary;
  uniform float uBoundaryGlow;
  uniform float uCore;
  uniform float uCoreSize;
  uniform float uRings;
  uniform float uRingSpeed;
  uniform float uBeat;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorCrust;
  uniform vec3  uColorPlate;
  uniform vec3  uColorMagma;
  uniform vec3  uColorHot;
  uniform vec3  uColorEdge;

  uniform vec3  uLightDir;
  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vViewZ;

  ${N}
  ${P}

  #define TAU 6.28318530718

  /**
   * Two-nearest voronoi.
   *
   * Returns x = distance to the nearest cell *edge* (0 on a seam, growing into
   * the plate) and y = a hash of the winning cell, used to give every plate its
   * own value. The second loop is the part that matters: it walks the winner's
   * neighbours and measures the distance to each bisector, which is the standard
   * construction for a crack network and the reason these seams fork and meet at
   * proper junctions instead of ending in mid-air.
   */
  vec2 voronoiCrack(vec2 p) {
    vec2 n = floor(p);
    vec2 f = fract(p);

    vec2 mg = vec2(0.0);
    vec2 mr = vec2(0.0);
    float md = 8.0;
    float id = 0.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < md) {
          md = d;
          mr = r;
          mg = g;
          id = hash11(dot(n + g, vec2(31.7, 57.1)));
        }
      }
    }

    float edge = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = mg + vec2(float(i), float(j));
        vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
        vec2 r = g + o - f;
        vec2 diff = r - mr;
        float dd = dot(diff, diff);
        if (dd > 1e-5) edge = min(edge, dot(0.5 * (mr + r), normalize(diff)));
      }
    }

    return vec2(edge, id);
  }

  void main() {
    // Metres from the centre of the ward. Everything below is in metres, so the
    // seams keep their physical width when the footprint is re-scaled.
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float rad = length(p);
    float ang = atan(p.y, p.x);

    float aa = fwidth(rad) + 0.02;
    float outer = uRadius + uBoundary * 0.5;
    if (rad > outer + aa * 6.0) discard;

    /* ---- the plates ---- */
    // Domain warped so the cells are not a jittered grid you can read.
    vec2 warp = vec2(fbm3(vec3(p * 0.55, uSeed)), fbm3(vec3(p * 0.55, uSeed + 19.7))) * uWarp;
    vec2 cellA = voronoiCrack((p + warp) * uPlates);

    // A second network in log-polar space: cells that are wedges near the middle
    // and grow outward, which is how stone fractures around an impact. Crossed
    // with the plates rather than blended, so uRadial adds shattering instead
    // of averaging two distance fields into mush.
    float spokes = max(4.0, uPlates * uRadius * 1.7);
    float rings = max(2.0, uPlates * 2.4);
    vec2 cellB = voronoiCrack(vec2(ang / TAU * spokes, log(rad + 0.6) * rings));

    float crackA = 1.0 - smoothstep(0.0, uSeam, cellA.x);
    float crackB = 1.0 - smoothstep(0.0, uSeam * 1.15, cellB.x);
    float crack = max(crackA, crackB * uRadial);

    // The much wider charred band either side of a seam. A crack is a shadow
    // first and a light second; without this the glow sits on top of the stone.
    float lip = max(1.0 - smoothstep(uSeam, uSeam * 3.2, cellA.x),
                    (1.0 - smoothstep(uSeam, uSeam * 3.2, cellB.x)) * uRadial);

    /* ---- relief ---- */
    // A height field for the crust: plates stand proud, seams are sunk, with a
    // grain over the top. Its gradient is taken in *world* space (screen
    // derivatives of p invert the pixel footprint), so the lighting is correct
    // however the camera is angled.
    float grain = fbm3(vec3(p * 3.1, uSeed * 5.0)) * 0.5 + 0.5;
    float height = smoothstep(0.0, uSeam * 3.0, cellA.x) * 0.75 + grain * 0.25;

    vec2 dpx = dFdx(p);
    vec2 dpy = dFdy(p);
    float det = dpx.x * dpy.y - dpx.y * dpy.x;
    vec2 grad = vec2(0.0);
    if (abs(det) > 1e-9) {
      float hx = dFdx(height);
      float hy = dFdy(height);
      grad = vec2(hx * dpy.y - hy * dpx.y, -hx * dpy.x + hy * dpx.x) / det;
    }
    vec3 N = normalize(vec3(-grad.x * uRelief, 1.0, -grad.y * uRelief));
    float lambert = clamp(dot(N, normalize(uLightDir)), 0.0, 1.0);

    /* ---- how hot it still is ---- */
    float beat = 1.0 + uBeat;
    float radial = clamp(rad / max(uRadius, 0.05), 0.0, 1.0);
    float heat = uHeat * pow(1.0 - radial, uHeatFalloff);
    // The melt is not static: brightness pumps along the inside of every seam.
    float pump = 0.55 + 0.45 * (snoise(vec3(p * 1.5, uTime * uFlow + uSeed * 3.0)) * 0.5 + 0.5);
    heat *= pump * beat;

    // Flecks glimmering in the seams — the ember bed, not particles.
    float fleck = pow(snoise01(vec3(p * uEmberScale, uSeed * 7.0 + uTime * 0.9)), 7.0) * uEmber;
    fleck *= lip;

    /* ---- the fracture racing out to the boundary ---- */
    float open = smoothstep(uGrown + 0.2, uGrown - 0.4, rad);
    float front = smoothstep(0.5, 0.0, abs(rad - uGrown)) * uFront;

    /* ---- the furniture: boundary band, centre pool, pressure rings ---- */
    float inner = max(0.01, uRadius - uBoundary * 0.5);
    float band = smoothstep(outer + aa, outer - aa, rad) * smoothstep(inner - aa, inner + aa, rad);
    float pool = smoothstep(uCoreSize * uRadius, 0.0, rad) * uCore;
    float ring = pow(0.5 + 0.5 * cos((radial * uRings - uTime * uRingSpeed) * TAU), 8.0);
    ring *= smoothstep(uRadius, uRadius * 0.2, rad) * 0.35;

    /* ---- put it together ---- */
    // The crust: dark basalt, every plate a slightly different value, charred
    // around the seams and lit by the stage's own key direction.
    vec3 crust = mix(uColorCrust, uColorPlate, cellA.y * 0.85 + grain * 0.15);
    crust *= mix(0.45, 1.25, lambert);
    crust = mix(crust, uColorCrust * 0.5, lip * 0.55);

    float meltMask = clamp(crack * 0.95 + fleck + front * 0.8, 0.0, 1.0);
    vec3 melt = mix(uColorMagma, uColorHot, clamp(heat * 0.55 + front, 0.0, 1.0));

    vec3 color = crust * (1.0 - meltMask);
    color += melt * meltMask * (heat + front * 1.6) * uSeamGlow;
    // Warm bounce onto the stone either side of a seam: what a metre of glowing
    // rock actually does to the basalt beside it.
    color += uColorMagma * lip * heat * 0.32;
    color += uColorEdge * (band * uBoundaryGlow + pool * beat + ring) * 0.9;

    float alpha = uCrust * (1.0 - meltMask * 0.4) + meltMask + band * 0.9 + pool * 0.5;
    alpha = clamp(alpha, 0.0, 1.0) * open * uFade * uOpacity;
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function Je(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:I({uQuadSize:{value:12},uRadius:{value:5},uGrown:{value:0},uFront:{value:0},uPlates:{value:1.5},uRadial:{value:.6},uWarp:{value:.4},uSeam:{value:.075},uSeamGlow:{value:3.4},uCrust:{value:.94},uRelief:{value:.7},uHeat:{value:1.2},uHeatFalloff:{value:1.5},uFlow:{value:.45},uEmber:{value:.7},uEmberScale:{value:4.5},uBoundary:{value:.18},uBoundaryGlow:{value:2.4},uCore:{value:1.5},uCoreSize:{value:.3},uRings:{value:1.4},uRingSpeed:{value:.5},uBeat:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uColorCrust:{value:new p(.04,.03,.03)},uColorPlate:{value:new p(.11,.07,.08)},uColorMagma:{value:new p(1,.29,.07)},uColorHot:{value:new p(1,.85,.63)},uColorEdge:{value:new p(1,.16,.08)}}),vertexShader:Ke,fragmentShader:qe});return e.userData.sync=t=>{let n=w.ward,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uGrown.value=t.grown,i.uFront.value=t.front,i.uBeat.value=t.beat*n.beatDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uPlates.value=n.fieldPlates*r.noiseFrequency,i.uRadial.value=n.fieldRadial,i.uWarp.value=n.fieldWarp*r.noiseStrength,i.uSeam.value=n.fieldSeam,i.uSeamGlow.value=n.fieldSeamGlow*r.shaderIntensity,i.uCrust.value=n.fieldCrust,i.uRelief.value=n.fieldRelief,i.uHeat.value=n.fieldHeat*t.cool*r.shaderIntensity,i.uHeatFalloff.value=n.fieldHeatFalloff,i.uFlow.value=n.fieldFlow*r.noiseSpeed,i.uEmber.value=n.fieldEmber,i.uEmberScale.value=n.fieldEmberScale*r.noiseFrequency,i.uBoundary.value=n.fieldBoundary,i.uBoundaryGlow.value=n.fieldBoundaryGlow,i.uCore.value=n.fieldCore*t.cool,i.uCoreSize.value=n.fieldCoreSize,i.uRings.value=n.fieldRings,i.uRingSpeed.value=n.fieldRingSpeed,i.uOpacity.value=n.fieldOpacity*r.opacity,i.uColorCrust.value.copy(A(n.colorCrust)),i.uColorPlate.value.copy(A(n.colorPlate)),i.uColorMagma.value.copy(A(n.colorMagma)),i.uColorHot.value.copy(A(n.colorMagmaHot)),i.uColorEdge.value.copy(A(n.colorFieldEdge))},e}function Ye(e){let t=new oe({color:16777215,roughness:.24,metalness:0,flatShading:!0,side:2}),n={uTime:F.uTime,uColorRock:{value:new p},uColorChar:{value:new p},uColorVein:{value:new p},uColorVeinCore:{value:new p},uVeinScale:{value:2.3},uVeinWidth:{value:.075},uVeinBranches:{value:.62},uVeinDepth:{value:.28},uVeinGlow:{value:3.6},uVeinFlow:{value:.8},uVeinFlowSpeed:{value:.9},uFlashY:{value:-10},uFlashWidth:{value:1},uFlashGain:{value:2.2},uFacetTint:{value:.42},uCavity:{value:.4},uRimLight:{value:.9},uFade:{value:1},uGlow:{value:1}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
         attribute float aSeed;
         varying vec3  vObsLocal;
         varying vec3  vObsWorld;
         varying float vObsSeed;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         vObsLocal = transformed;
         vObsSeed = aSeed;
         #ifdef USE_INSTANCING
           vObsWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
         #else
           vObsWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
         #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         uniform float uTime;
         uniform vec3  uColorRock;
         uniform vec3  uColorChar;
         uniform vec3  uColorVein;
         uniform vec3  uColorVeinCore;
         uniform float uVeinScale;
         uniform float uVeinWidth;
         uniform float uVeinBranches;
         uniform float uVeinDepth;
         uniform float uVeinGlow;
         uniform float uVeinFlow;
         uniform float uVeinFlowSpeed;
         uniform float uFlashY;
         uniform float uFlashWidth;
         uniform float uFlashGain;
         uniform float uFacetTint;
         uniform float uCavity;
         uniform float uRimLight;
         uniform float uFade;
         uniform float uGlow;
         varying vec3  vObsLocal;
         varying vec3  vObsWorld;
         varying float vObsSeed;
         ${N}

         /**
          * How much vein is at q, and how close to its middle.
          *
          * The vein is the zero crossing of an fbm field — the same construction
          * the meteor's lava seams use, because it is what a fracture actually
          * looks like: meandering, forked, never a scratch. A second, finer
          * octave supplies the twigs.
          *
          * Returns x = the vein, y = its hot middle.
          */
         vec2 veinField(vec3 q) {
           float f1 = fbm3(q * uVeinScale);
           float f2 = fbm3(q * uVeinScale * 2.7 + 11.3);
           float d = min(abs(f1), abs(f2) / max(uVeinBranches, 0.05));
           float body = 1.0 - smoothstep(uVeinWidth * 0.4, uVeinWidth, d);
           float core = 1.0 - smoothstep(0.0, uVeinWidth * 0.4, d);
           return vec2(body, core);
         }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           vec3  N   = normalize(normal);
           float ndv = clamp(dot(N, normalize(vViewPosition)), 0.0, 1.0);
           float rim = pow(1.0 - ndv, 2.4);

           /* --- the glass --- */
           float mottle = fbm3(vObsLocal * 3.6 + vObsSeed * 31.0) * 0.5 + 0.5;
           vec3  rock   = mix(uColorRock, uColorChar, smoothstep(0.25, 0.9, mottle));

           // Per-facet value break-up. The geometric normal in object space is
           // constant across a triangle, so hashing it gives every flat face its
           // own shade — the thing that separates cut stone from a noise-painted
           // ball, and it costs two derivatives.
           vec3  faceN = normalize(cross(dFdx(vObsLocal), dFdy(vObsLocal)));
           float facet = hash13(faceN * 37.0 + vObsSeed + 0.5);
           rock *= 1.0 + (facet - 0.5) * uFacetTint;

           // Cheap curvature occlusion: cut faces sit closer to the axis than
           // the shoulders do, so radius doubles as a cavity term.
           float cavity = smoothstep(0.35, 0.9, length(vObsLocal.xz) * 2.0);
           rock *= mix(1.0 - uCavity, 1.0, cavity);
           rock *= mix(0.5, 1.15, ndv);
           diffuseColor.rgb *= rock;

           /* --- what is trapped in it --- */
           // Sampled along the view ray at two depths: the melt is *behind* the
           // surface, so it has to slide as the camera moves. This is the whole
           // sub-surface read.
           vec3 V = normalize(cameraPosition - vObsWorld);
           vec2 near = veinField(vObsWorld - V * uVeinDepth * 0.55);
           vec2 far  = veinField(vObsWorld - V * uVeinDepth * 1.5 + vec3(7.1, 3.3, 5.9));

           float veins = near.x + far.x * 0.45;
           float core  = near.y + far.y * 0.3;
           // Strong looking into a face, nearly gone at a grazing angle: depth
           // in a translucent solid, rather than a pattern on its skin.
           veins *= mix(0.28, 1.0, ndv);
           core  *= mix(0.28, 1.0, ndv);

           // The melt crawls inside the vein rather than sitting still.
           float pulse = snoise(vObsWorld * 2.2 + vec3(0.0, uTime * uVeinFlowSpeed, 0.0) + vObsSeed * 7.0);
           veins *= mix(1.0, 0.4 + 0.8 * (pulse * 0.5 + 0.5), uVeinFlow);

           // The heartbeat, climbing the slab as a band of light.
           float wave = exp(-pow((vObsWorld.y - uFlashY) / max(uFlashWidth, 0.05), 2.0)) * uFlashGain;

           vec3 glow = mix(uColorVein, uColorVeinCore, clamp(core, 0.0, 1.0));
           glow *= veins * uVeinGlow * (1.0 + wave);
           // A sheath of heat around the silhouette — the slab is standing in a
           // pool of melt, and its edges catch it.
           glow += uColorVein * rim * uRimLight * (0.35 + wave * 0.65);

           glow *= uGlow * uFade;
           // The same soft ceiling the meteor uses: these terms are independent
           // and stack, and without it a vein crossing the rim sums past ten and
           // the bloom pass smears the slab into a white blob.
           glow /= 1.0 + glow * 0.22;

           totalEmissiveRadiance += glow;
         }`)}),t.userData.uniforms=n,t.userData.sync=e=>{let r=w.ward,i=w.global;n.uColorRock.value.copy(A(r.colorObsidian)),n.uColorChar.value.copy(A(r.colorObsidianChar)),n.uColorVein.value.copy(A(r.colorVein)),n.uColorVeinCore.value.copy(A(r.colorVeinCore)),n.uVeinScale.value=r.veinScale*i.noiseFrequency,n.uVeinWidth.value=r.veinWidth,n.uVeinBranches.value=r.veinBranches,n.uVeinDepth.value=r.veinDepth,n.uVeinGlow.value=r.veinGlow*i.shaderIntensity,n.uVeinFlow.value=r.veinFlow,n.uVeinFlowSpeed.value=r.veinFlowSpeed*i.noiseSpeed,n.uFlashY.value=e.flashY,n.uFlashWidth.value=r.flashWidth,n.uFlashGain.value=r.veinFlash,n.uFacetTint.value=r.facetTint*i.randomness,n.uCavity.value=r.cavity,n.uRimLight.value=r.rimLight*i.fresnel,n.uFade.value=e.fade,n.uGlow.value=r.obsidianGlow*i.glow,t.roughness=r.glassRough,t.envMapIntensity=r.envIntensity},t.userData.sync({flashY:-10,fade:1}),t}var Xe=Math.PI*2,Ze=[0,.22,.5,.75,.92];function Qe(e,t){return t+(1-t)*(1-e)**1.15}function $e({seed:e=1,sides:t=6,taper:n=.13,roughness:r=.28,bend:i=.22}={}){let a=Math.max(3,Math.round(t)),o=Math.min(.9,Math.max(.01,n)),s=O(e*1.77)*Xe,c=Math.cos(s),l=Math.sin(s),u=e=>i*.5*e**1.6,d=[];for(let t=0;t<a;t++){let n=(O(e*3.13+t*7.7)-.5)*(Xe/a)*.55*r*3;d.push(t/a*Xe+n)}let f=Ze.map((t,n)=>{let i=Qe(t,o)*.5,a=u(t),s=t+(O(e*5.9+n*2.3)-.5)*.06*r*(t>0);return d.map((o,u)=>{let d=1+(O(e*11.1+n*13.7+u*3.9)-.5)*r*1.3*(.35+.65*t),f=Math.max(.002,i*d);return[Math.cos(o)*f+c*a,s,Math.sin(o)*f+l*a]})}),p=u(1),m=[c*p+(O(e*17.3)-.5)*.09*r,1,l*p+(O(e*19.7)-.5)*.09*r],h=[0,0,0],g=[],_=e=>g.push(e[0],e[1],e[2]);for(let e=0;e<f.length-1;e++){let t=f[e],n=f[e+1];for(let e=0;e<a;e++){let r=(e+1)%a;_(t[e]),_(t[r]),_(n[e]),_(t[r]),_(n[r]),_(n[e])}}let v=f[f.length-1],y=f[0];for(let e=0;e<a;e++){let t=(e+1)%a;_(v[e]),_(v[t]),_(m),_(h),_(y[t]),_(y[e])}let b=new se;return b.setAttribute(`position`,new ie(g,3)),b.computeVertexNormals(),b}function et(e=5,t=5){return $e({seed:e*2.7+41,sides:t,taper:.22,roughness:.55,bend:.35})}function tt(e,t,n,r){return O(e*127.1+t*311.7+n*74.7+r*19.19)}function nt(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=e-i,c=t-a,l=n-o,u=s*s*(3-2*s),d=c*c*(3-2*c),f=l*l*(3-2*l),p=tt(i,a,o,r),m=tt(i+1,a,o,r),h=tt(i,a+1,o,r),g=tt(i+1,a+1,o,r),_=tt(i,a,o+1,r),v=tt(i+1,a,o+1,r),y=tt(i,a+1,o+1,r),b=tt(i+1,a+1,o+1,r),x=p+(m-p)*u,S=h+(g-h)*u,C=_+(v-_)*u,ee=y+(b-y)*u,te=x+(S-x)*d;return te+(C+(ee-C)*d-te)*f}function rt(e,t,n,r,i){let a=0,o=.5,s=1;for(let c=0;c<i;c++)a+=o*(nt(e*s,t*s,n*s,r+c*7.7)*2-1),s*=2.03,o*=.5;return a}function it({seed:e=1,detail:t=3,lumpiness:n=.26,noiseScale:r=1.5,roughness:i=.16,cuts:a=7,cutDepth:o=.2,craters:s=5,craterDepth:c=.18,craterSize:l=.5}={}){let u=new g(1,De(Math.round(t),0,3)).toNonIndexed(),d=u.attributes.position.array,f=(e,t)=>{let n=Math.acos(2*O(e)-1),r=O(t)*Xe,i=Math.sin(n);return{x:i*Math.cos(r),y:Math.cos(n),z:i*Math.sin(r)}},p=[];for(let t=0;t<Math.max(0,Math.round(a));t++){let n=f(e*2.3+t*9.1,e*5.7+t*4.3);n.offset=1-o*(.35+.9*O(e*13.1+t*6.7)),p.push(n)}let m=[];for(let t=0;t<Math.max(0,Math.round(s));t++){let n=f(e*3.1+t*12.9,e*7.7+t*5.3);n.radius=Math.max(.08,l*(.45+.8*O(e*11.3+t*3.7))),n.depth=c*(.5+O(e*17.9+t*2.1)),m.push(n)}for(let t=0;t<d.length;t+=3){let a=d[t],o=d[t+1],s=d[t+2],c=1;c+=rt(a*r,o*r,s*r,e,3)*n,c+=rt(a*r*4.3,o*r*4.3,s*r*4.3,e+31.7,2)*i*.5;for(let e of m){let t=Math.acos(De(a*e.x+o*e.y+s*e.z,-1,1))/e.radius;t>=1.4||(c-=e.depth*Math.max(0,1-t*t),c+=e.depth*.5*Oe(.72,1,t)*(1-Oe(1,1.4,t)))}c=Math.max(.35,c);let l=a*c,u=o*c,f=s*c;for(let e of p){let t=l*e.x+u*e.y+f*e.z-e.offset;t<=0||(l-=e.x*t,u-=e.y*t,f-=e.z*t)}d[t]=l,d[t+1]=u,d[t+2]=f}return u.attributes.position.needsUpdate=!0,u.computeVertexNormals(),u.computeBoundingSphere(),u}function at(e=72,t=24){let n=Math.max(2,Math.round(e)),r=Math.max(1,Math.round(t)),i=new Float32Array(n*2*3);for(let e=0;e<n;e++){let t=e/(n-1),r=e*6;i[r+0]=t,i[r+1]=-1,i[r+3]=t,i[r+4]=1}let a=new Uint16Array((n-1)*6);for(let e=0;e<n-1;e++){let t=e*2,n=e*6;a[n+0]=t,a[n+1]=t+1,a[n+2]=t+2,a[n+3]=t+1,a[n+4]=t+3,a[n+5]=t+2}let o=new Float32Array(r);for(let e=0;e<r;e++)o[e]=e;let s=new ce;return s.setAttribute(`position`,new b(i,3)),s.setAttribute(`aStrand`,new S(o,1)),s.setIndex(new b(a,1)),s.instanceCount=r,s.boundingSphere=new l(new h,1e4),s}var L=Object.freeze({SOFT:0,SMOKE:1,STREAK:2,LEAF:3,CHIP:4,RING:5,BUBBLE:6,DROPLET:7}),ot={start:3,origin:3,velocity:3,color:3,spawn:1,life:1,size:1,seed:1,spin:1};new p;var st=new h,ct=class{constructor({name:e,capacity:t=2e3,shape:n=L.SOFT,additive:r=!0,curl:i=!1,stretch:a=!1,swirl:o=!1,lit:c=!1,softFade:u=.6}){this.name=e,this.capacity=t,this.cursor=0;let d=new ce;d.setAttribute(`position`,new b(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),d.setAttribute(`uv`,new b(new Float32Array([0,0,1,0,1,1,0,1]),2)),d.setIndex(new b(new Uint16Array([0,1,2,0,2,3]),1)),this.data={},this.attributes={};for(let[e,n]of Object.entries(ot)){let r=new Float32Array(t*n),i=new S(r,n).setUsage(ue);this.data[e]=r,this.attributes[e]=i,d.setAttribute(`a${e[0].toUpperCase()}${e.slice(1)}`,i)}this.data.life.fill(0),d.instanceCount=t,d.boundingSphere=new l(new h,1e4),this.geometry=d;let m={SHAPE:n};i&&(m.USE_CURL=``),a&&(m.USE_STRETCH=``),o&&(m.USE_SWIRL=``),c&&(m.USE_LIT=``),this.material=new f({defines:m,transparent:!0,depthWrite:!1,depthTest:!0,blending:r?2:1,side:2,toneMapped:!1,uniforms:I({uGravity:{value:new h(0,-4.5,0)},uDrag:{value:.9},uTurbulence:{value:.6},uTurbFrequency:{value:.45},uTurbSpeed:{value:.35},uSwirl:{value:0},uSwirlExpand:{value:.4},uSpeedScale:{value:1},uSizeScale:{value:1},uLifeScale:{value:1},uEndSize:{value:.4},uSizeIn:{value:.08},uFadeIn:{value:.08},uFadeOut:{value:.55},uOpacity:{value:1},uGlow:{value:1},uStretch:{value:.15},uSoftFade:{value:u},uColor0:{value:new p(1,1,1)},uColor1:{value:new p(1,.7,.3)},uColor2:{value:new p(.6,.15,.05)},uColor3:{value:new p(.08,.06,.06)},uLightDir:{value:new h(.4,.8,.35).normalize()},uSoftness:{value:1}}),vertexShader:lt,fragmentShader:ut}),this.mesh=new s(d,this.material),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.layers.set(j.VFX),this.mesh.renderOrder=r?12:10,this.mesh.name=`Particles:${e}`,this._ranges=[],this._dirty=!1}get object3D(){return this.mesh}get uniforms(){return this.material.uniforms}emit(e,t){if(e<=0)return;e=Math.min(e,this.capacity);let{position:n,radius:r=0,direction:i=null,speed:a=1,speedVariance:o=.35,spread:s=.5,inherit:c=null,anchor:l=null,size:u=.2,sizeVariance:d=.4,life:f=1,lifeVariance:p=.3,spin:m=0,tint:h=null,time:g=0}=t,_=this.data;for(let t=0;t<e;t++){let e=this.cursor;this.cursor=(this.cursor+1)%this.capacity,this._markDirty(e);let t=e*3,v=0,y=0,b=0;if(r>0){let e=r*Math.cbrt(Math.random()),t=Math.random()*Math.PI*2,n=Math.acos(2*Math.random()-1),i=Math.sin(n);v=e*i*Math.cos(t),y=e*Math.cos(n),b=e*i*Math.sin(t)}_.start[t+0]=n.x+v,_.start[t+1]=n.y+y,_.start[t+2]=n.z+b;let x=l??n;_.origin[t+0]=x.x,_.origin[t+1]=x.y,_.origin[t+2]=x.z,i?st.copy(i):st.set(0,1,0),s>0&&(st.x+=(Math.random()-.5)*2*s,st.y+=(Math.random()-.5)*2*s,st.z+=(Math.random()-.5)*2*s),st.normalize().multiplyScalar(a*(1+(Math.random()-.5)*2*o)),c&&st.add(c),_.velocity[t+0]=st.x,_.velocity[t+1]=st.y,_.velocity[t+2]=st.z,_.spawn[e]=g,_.life[e]=Math.max(.05,f*(1+(Math.random()-.5)*2*p)),_.size[e]=Math.max(.001,u*(1+(Math.random()-.5)*2*d)),_.seed[e]=Math.random(),_.spin[e]=(Math.random()-.5)*2*m,h?(_.color[t+0]=h.r,_.color[t+1]=h.g,_.color[t+2]=h.b):(_.color[t+0]=1,_.color[t+1]=1,_.color[t+2]=1)}}countLive(e){let{spawn:t,life:n}=this.data,r=this.uniforms.uLifeScale.value,i=0;for(let a=0;a<this.capacity;a++){let o=e-t[a];o>=0&&o<=n[a]*r&&i++}return i}_markDirty(e){this._dirty=!0;let t=this._ranges,n=t[t.length-1];n&&e===n[0]+n[1]?n[1]++:t.push([e,1])}flush(){if(this._dirty){for(let[e,t]of Object.entries(ot)){let n=this.attributes[e];n.needsUpdate=!0,n.clearUpdateRanges?.();for(let[e,r]of this._ranges)n.addUpdateRange?.(e*t,r*t)}this._ranges.length=0,this._dirty=!1}}setGradient(e,t,n,r){let i=this.uniforms;i.uColor0.value.copy(e),i.uColor1.value.copy(t),i.uColor2.value.copy(n),i.uColor3.value.copy(r??n)}reset(){this.data.life.fill(0),this.data.spawn.fill(-1e4);for(let e of Object.keys(ot))this.attributes[e].needsUpdate=!0;this._ranges.length=0,this._dirty=!1,this.cursor=0}dispose(){this.geometry.dispose(),this.material.dispose()}},lt=`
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

  ${N}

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
`,ut=`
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

  ${N}
  ${P}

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

    #else                                // DROPLET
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
`,dt=class{constructor(e){this.scene=e,this.systems=new Map}get(e,t){let n=this.systems.get(e);return n||(n=new ct({name:e,...t}),this.systems.set(e,n),this.scene.add(n.object3D)),n}flush(){for(let e of this.systems.values())e.flush()}countLive(e){let t=0;for(let n of this.systems.values())t+=n.countLive(e);return t}reset(){for(let e of this.systems.values())e.reset()}dispose(){for(let e of this.systems.values())this.scene.remove(e.object3D),e.dispose();this.systems.clear()}},R=class{constructor(e=30){this.rate=e,this._accumulator=0}tick(e,t=this.rate){this._accumulator+=t*w.global.emissionRate*e;let n=Math.floor(this._accumulator);return this._accumulator-=n,Math.min(n,240)}reset(){this._accumulator=0}},ft=class{constructor(e,t=null,n=0){this.factory=e,this.reset=t,this.free=[],this.activeCount=0;for(let t=0;t<n;t++)this.free.push(e())}acquire(){let e=this.free.pop()??this.factory();return this.activeCount++,e}release(e){e&&(this.reset?.(e),this.free.push(e),this.activeCount=Math.max(0,this.activeCount-1))}dispose(e){e&&this.free.forEach(e),this.free.length=0,this.activeCount=0}},z=Object.freeze({SCORCH:0,RIPPLE:1,CRACK:2,SHOCKWAVE:3,DUSTRING:4,FOAM:5,FROST:6,ARC:7}),pt=`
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
`,mt=`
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

  ${N}
  ${P}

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
`,ht=class{constructor(e){this.group=new te,this.group.name=`GroundDecals`,e.add(this.group),this.geometry=new C(1,1).rotateX(-Math.PI/2),this.active=[],this.pools=new Map}_poolFor(e){let t=this.pools.get(e);return t||(t=new ft(()=>this._createDecal(e),e=>{e.mesh.visible=!1,this.group.remove(e.mesh)}),this.pools.set(e,t)),t}_createDecal(e){let t=e===z.RIPPLE||e===z.SHOCKWAVE||e===z.ARC,n=new f({defines:{DECAL:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:t?2:1,toneMapped:!1,uniforms:I({uAge:{value:0},uSeed:{value:Math.random()},uIntensity:{value:1},uWidth:{value:.12},uRadius:{value:1},uColorA:{value:new p(.1,.06,.05)},uColorB:{value:new p(1,.5,.15)}}),vertexShader:pt,fragmentShader:mt}),r=new s(this.geometry,n);return r.layers.set(j.VFX),r.renderOrder=t?8:6,r.frustumCulled=!1,{mesh:r,material:n,type:e,age:0,life:1,radius:1,growth:0}}prewarm(){let e=Object.values(z).map(e=>{let t=this._poolFor(e).acquire();return t.mesh.visible=!0,this.group.add(t.mesh),t});return()=>{for(let t of e)this._poolFor(t.type).release(t)}}spawn(e,t,n={}){let{radius:r=2,life:i=2,colorA:a=null,colorB:o=null,intensity:s=1,width:c=.12,growth:l=0,height:u=.02}=n,d=this._poolFor(e).acquire(),f=d.material.uniforms;return d.age=0,d.life=Math.max(.05,i),d.radius=r,d.growth=l,f.uAge.value=0,f.uSeed.value=Math.random(),f.uIntensity.value=s,f.uWidth.value=c,f.uRadius.value=r,a&&f.uColorA.value.copy(a),o&&f.uColorB.value.copy(o),d.mesh.position.set(t.x,u,t.z),d.mesh.rotation.y=Math.random()*Math.PI*2,d.mesh.scale.setScalar(r*2),d.mesh.visible=!0,this.group.add(d.mesh),this.active.push(d),d}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.age+=e;let r=n.age/n.life;n.material.uniforms.uAge.value=r,n.growth!==0&&n.mesh.scale.setScalar(n.radius*2*(1+n.growth*r)),r>=1&&(this.active.splice(t,1),this._poolFor(n.type).release(n))}}clear(){for(let e of this.active)this._poolFor(e.type).release(e);this.active.length=0}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.material.dispose());this.pools.clear(),this.geometry.dispose(),this.group.parent?.remove(this.group)}},gt=Object.freeze({FIRE:0,WATER:1,AIR:2,EARTH:3,FROST:4,STORM:5}),_t=`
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

  ${N}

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
`,vt=`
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

  ${N}
  ${P}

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
`,yt=class{constructor(e){this.group=new te,this.group.name=`Bursts`,e.add(this.group),this.geometry=new g(1,4),this.pools=new Map,this.active=[]}_poolFor(e){let t=this.pools.get(e);return t||(t=new ft(()=>this._create(e),e=>{e.mesh.visible=!1,this.group.remove(e.mesh)}),this.pools.set(e,t)),t}_create(e){let t=new f({defines:{BURST_MODE:e},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uAge:{value:0},uSeed:{value:Math.random()},uDisplace:{value:.45},uTurbulence:{value:1},uIntensity:{value:1},uFresnel:{value:1},uOpacity:{value:1},uColorA:{value:new p(1,.9,.6)},uColorB:{value:new p(1,.45,.1)},uColorC:{value:new p(.4,.08,.03)}}),vertexShader:_t,fragmentShader:vt}),n=new s(this.geometry,t);return n.layers.set(j.VFX),n.renderOrder=14,n.frustumCulled=!1,{mesh:n,material:t,mode:e,age:0,life:1,radius:1,endRadius:2}}prewarm(){let e=Object.values(gt).map(e=>{let t=this._poolFor(e).acquire();return t.mesh.visible=!0,this.group.add(t.mesh),t});return()=>{for(let t of e)this._poolFor(t.mode).release(t)}}spawn(e,t,n={}){let{radius:r=.4,endRadius:i=3,life:a=.9,intensity:o=1,opacity:s=1,fresnel:c=1,displace:l=.45,turbulence:u=1,colorA:d=null,colorB:f=null,colorC:p=null,squash:m=1}=n,h=this._poolFor(e).acquire(),g=h.material.uniforms;return h.age=0,h.life=Math.max(.05,a),h.radius=r,h.endRadius=i,h.squash=m,g.uAge.value=0,g.uSeed.value=Math.random()*10,g.uIntensity.value=o,g.uOpacity.value=s,g.uFresnel.value=c,g.uDisplace.value=l,g.uTurbulence.value=u,d&&g.uColorA.value.copy(d),f&&g.uColorB.value.copy(f),p&&g.uColorC.value.copy(p),h.mesh.position.copy(t),h.mesh.scale.setScalar(r),h.mesh.visible=!0,this.group.add(h.mesh),this.active.push(h),h}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.age+=e;let r=Math.min(1,n.age/n.life);n.material.uniforms.uAge.value=r;let i=n.radius+(n.endRadius-n.radius)*k.outQuint(r);n.mesh.scale.set(i,i*n.squash,i),r>=1&&(this.active.splice(t,1),this._poolFor(n.mode).release(n))}}clear(){for(let e of this.active)this._poolFor(e.mode).release(e);this.active.length=0}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.material.dispose());this.pools.clear(),this.geometry.dispose(),this.group.parent?.remove(this.group)}},bt=24,xt=32,St=56,Ct=2,wt=Math.ceil(St/Ct),Tt=Object.freeze({SLAB:0,RUBBLE:1}),Et=Math.PI*2,Dt=4,B={},V=new h,Ot=new h,kt=new h,At=new h,jt=new h(0,1,0),Mt=new _,Nt=new le,Pt=new le;function Ft(e){let t=Math.exp(-(((e-.08)*9.5)**2)),n=Math.exp(-(((e-.3)*12)**2))*.55;return Math.min(1,t+n)}function It(e,t){return Math.max(0,Math.min(t,Math.round(e)))}function Lt(e,t){let n=e-t;return Math.atan2(Math.sin(n),Math.cos(n))}var Rt=class extends je{constructor(e){super(`ward`,e)}createShaders(){let e=this.ctx.environment;this.groundGeometry=new C(1,1,1,1).rotateX(-Math.PI/2),this.groundMaterial=Je(),this.ground=new s(this.groundGeometry,this.groundMaterial),this.ground.name=`WardGround`,this.ground.layers.set(j.VFX),this.ground.renderOrder=5,this.ground.frustumCulled=!1,this.ground.visible=!1,this.group.add(this.ground),this.barrierGeometry=new t(1,1,1,96,18,!0).translate(0,.5,0),this.barrierMaterials=[Ie(Me.INNER),Ie(Me.OUTER)],this.barriers=[];for(let[e,t]of this.barrierMaterials.entries()){let n=new s(this.barrierGeometry,t);n.name=e===0?`WardBarrierInner`:`WardBarrierOuter`,n.layers.set(j.VFX),n.renderOrder=e===0?8:13,n.frustumCulled=!1,n.visible=!1,this.group.add(n),this.barriers.push(n)}this.runeGeometry=new t(1,1,1,160,1,!0).translate(0,.5,0),this.runeMaterials=[ze(),ze()],this.runeBands=[];for(let e=0;e<2;e++){let t=new s(this.runeGeometry,this.runeMaterials[e]);t.name=e===0?`WardRunesBase`:`WardRunesRim`,t.layers.set(j.VFX),t.renderOrder=12,t.frustumCulled=!1,t.visible=!1,this.group.add(t),this.runeBands.push(t)}this.obsidianMaterial=Ye(e),this._shapeKey=``,this.stoneMeshes=[],this.seedAttributes=[];for(let e=0;e<Ct;e++){let t=this._buildStoneGeometry(e),n=new S(new Float32Array(wt),1);for(let e=0;e<wt;e++)n.array[e]=Math.random()*10;t.setAttribute(`aSeed`,n);let r=new v(t,this.obsidianMaterial,wt);r.name=`WardObsidian${e}`,r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,r.layers.set(j.WORLD),r.renderOrder=2,this.group.add(r),this.stoneMeshes.push(r),this.seedAttributes.push(n)}this.flareGeometry=new C(1,1,1,1),this.flareMaterial=He(),this.flare=new s(this.flareGeometry,this.flareMaterial),this.flare.name=`WardFlare`,this.flare.layers.set(j.VFX),this.flare.renderOrder=16,this.flare.frustumCulled=!1,this.flare.visible=!1,this.group.add(this.flare),this.hazeGeometry=new C(1,1,1,1),this.hazeMaterial=Ge(),this.haze=new s(this.hazeGeometry,this.hazeMaterial),this.haze.name=`WardHaze`,this.haze.layers.set(j.DISTORTION),this.haze.frustumCulled=!1,this.haze.visible=!1,this.group.add(this.haze),this.stones=[];for(let e=0;e<St;e++)this.stones.push({role:Tt.SLAB,index:0,spread:0,radial:0,heightJitter:0,widthJitter:0,leanJitter:0,yawJitter:0,stagger:0});this._drawn=0,this._slabCount=0,this._seed=0,this._sealTime=0,this._markDistance=0,this._beatPhase=0,this._beat=0,this._shock=-1,this._flarePunch=0,this._state={rise:0,dissolve:0,beat:0,fade:1,seed:0},this._groundState={radius:1,quadSize:1,grown:0,front:0,cool:1,beat:0,fade:1,seed:0},this._runeState={radius:1,gain:1,beat:0,fade:1,seed:0},this._stoneState={flashY:-10,fade:1},this._flareState={size:1,intensity:0,shock:-1,fade:1},this._hazeState={width:1,height:1,strength:0,seed:0}}_buildStoneGeometry(e){let t=w.ward;return $e({seed:7.3+e*23.9,sides:5,taper:.44,roughness:.55,bend:t.monolithLean*.9})}_syncStoneGeometry(){let e=w.ward.monolithLean.toFixed(3);if(e!==this._shapeKey){this._shapeKey=e;for(let e=0;e<Ct;e++){let t=this.stoneMeshes[e],n=t.geometry,r=this._buildStoneGeometry(e);r.setAttribute(`aSeed`,this.seedAttributes[e]),t.geometry=r,n.dispose()}}}createParticles(){let e=this.ctx.particles;this.embers=e.get(`ward.embers`,{capacity:5e3,shape:L.SOFT,additive:!0,curl:!0,softFade:.35}),this.embers.uniforms.uDrag.value=1.1,this.embers.uniforms.uEndSize.value=.18,this.embers.uniforms.uSizeIn.value=.04,this.embers.uniforms.uFadeIn.value=.06,this.embers.uniforms.uFadeOut.value=.42,this.flecks=e.get(`ward.flecks`,{capacity:2e3,shape:L.CHIP,additive:!1,lit:!0,softFade:.25}),this.flecks.uniforms.uDrag.value=.35,this.flecks.uniforms.uEndSize.value=.7,this.flecks.uniforms.uFadeOut.value=.72,this.gore=e.get(`ward.gore`,{capacity:3e3,shape:L.SOFT,additive:!1,softFade:.2}),this.gore.uniforms.uDrag.value=.55,this.gore.uniforms.uEndSize.value=.55,this.gore.uniforms.uSizeIn.value=.06,this.gore.uniforms.uFadeIn.value=.04,this.gore.uniforms.uFadeOut.value=.62,this.smoke=e.get(`ward.smoke`,{capacity:2400,shape:L.SMOKE,additive:!1,curl:!0,softFade:1.1}),this.smoke.uniforms.uDrag.value=1.9,this.smoke.uniforms.uEndSize.value=3.2,this.smoke.uniforms.uSizeIn.value=.12,this.smoke.uniforms.uFadeIn.value=.18,this.smoke.uniforms.uFadeOut.value=.3,this.emberEmitter=new R,this.fleckEmitter=new R,this.goreEmitter=new R,this.smokeEmitter=new R,this.splatEmitter=new R,this.ringEmitter=new R}get instanceCount(){return this._drawn}get impactDuration(){return Math.max(.05,w.ward.lifetime*w.global.lifetime)}get fadeDuration(){return Math.max(.05,w.ward.fadeTime)}lightShimmer(){let e=w.ward;return 1-e.lightBeat*.55+e.lightBeat*this._beat*1.35}get radius(){return Math.max(.05,w.ward.zoneRadius)}_handPoint(e){let t=w.ward;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_centrePoint(e){return this.pointAt(1,e).setY(0)}_frontPoint(e){let t=this.phase===M.TRAVEL?this.u:1;return this.pointAt(t,e).setY(.12)}_riseAmount(){let e=w.ward,t=Math.max(.01,e.sealTime);return k.outCubic(T(this._sealTime/(t*1.35)))**+Math.max(.05,e.riseCurve)}_grownAmount(){let e=Math.max(.01,w.ward.sealTime);return this.radius*k.outQuint(T(this._sealTime/(e*.75)))}get barrierHeight(){return Math.max(.05,w.ward.height*this._riseAmount())}onSpawn(){this.emberEmitter.reset(),this.fleckEmitter.reset(),this.goreEmitter.reset(),this.smokeEmitter.reset(),this.splatEmitter.reset(),this.ringEmitter.reset(),this._markDistance=0,this._sealTime=0,this._beatPhase=0,this._beat=0,this._shock=-1,this._flarePunch=0,this._drawn=0,this._seed=Math.random()*100,this._rollStones(),this._sync(1,0),this._muzzleFx()}_rollStones(){for(let e=0;e<St;e++){let t=this.stones[e],n=e<bt;t.role=n?Tt.SLAB:Tt.RUBBLE,t.index=n?e:e-bt,t.spread=D(-.5,.5),t.radial=D(-1,1),t.heightJitter=D(-1,1),t.widthJitter=D(-1,1),t.leanJitter=D(-1,1),t.yawJitter=D(-.5,.5),t.stagger=Math.random()}}_sync(e,t){let n=w.ward,r=w.global,i=this.phase===M.TRAVEL;this._centrePoint(V);let a=V.x,o=V.z,s=this.radius,c=i?0:this._riseAmount(),l=Math.max(.05,n.height*c),u=this._beat*T(e);this._syncStoneGeometry();let d=this._groundState;d.radius=s,d.quadSize=(s+n.fieldBoundary+1.2)*2,d.grown=i?0:this._grownAmount(),d.front=i?0:1-T(this._sealTime/Math.max(.01,n.sealTime*.75)),d.cool=1-n.fieldCool*k.inQuad(T(t)),d.beat=u,d.fade=i?0:e,d.seed=this._seed,this.groundMaterial.userData.sync(d),this.ground.visible=!i,this.ground.position.set(a,n.fieldHeight,o),this.ground.scale.set(d.quadSize,1,d.quadSize);let f=this._state;f.rise=c,f.dissolve=t,f.beat=u,f.fade=e,f.seed=this._seed;for(let e of this.barrierMaterials)e.userData.sync(f);for(let e of this.barriers)e.visible=!i&&c>.001,e.position.set(a,0,o),e.scale.set(s,l,s);let p=this._runeState;p.radius=s,p.beat=u,p.fade=e,p.seed=this._seed;let m=u*n.throb,h=Math.max(.02,n.runeSize);for(let[e,r]of this.runeBands.entries()){let u=e===1,d=u?n.runeTop:n.runeBase,f=s*(1+m+(u?n.flare:0))+n.runeInset,g=u?Math.max(h*.6,l-h):.015;p.gain=d*(u?1-T(t*1.4):1),p.seed=this._seed+(u?37.7:0),this.runeMaterials[e].userData.sync(p),r.visible=!i&&c>.02&&d>.001&&(!u||l>h*1.4),r.position.set(a,g,o),r.scale.set(f,h,f)}this._syncStones(e,t,i);let g=this._flareState;g.size=n.flareSize*(.55+.45*c),g.intensity=(n.flareBase+this._beat*n.beatFlare+this._flarePunch)*r.explosionIntensity,g.shock=this._shock,g.fade=e,this.flareMaterial.userData.sync(g),this.flare.visible=!i&&g.intensity>.01,this.flare.position.set(a,n.flareHeight,o);let _=this._hazeState;_.width=s*2*n.hazeWidth,_.height=Math.max(.2,n.height*n.hazeHeight*Math.max(c,.25)),_.strength=i?0:e*(.6+.4*this._beat),_.seed=this._seed,this.hazeMaterial.userData.sync(_),this.haze.visible=!i,this.haze.position.set(a,_.height*.5,o),this.embers.setGradient(A(n.colorEmberA),A(n.colorEmberB),A(n.colorEmberC),A(n.colorEmberD)),this.embers.uniforms.uGravity.value.set(0,n.emberRise,0),this.embers.uniforms.uSizeScale.value=n.emberSize*r.particleSize*7,this.embers.uniforms.uLifeScale.value=n.emberLifetime*.5*r.particleLifetime,this.embers.uniforms.uSpeedScale.value=r.particleSpeed,this.embers.uniforms.uOpacity.value=r.opacity,this.embers.uniforms.uGlow.value=1.3*r.glow,this.embers.uniforms.uTurbulence.value=n.emberTurbulence*r.turbulence,this.flecks.setGradient(A(n.colorFleckA),A(n.colorFleckB),A(n.colorFleckC),A(n.colorFleckD)),this.flecks.uniforms.uGravity.value.set(0,n.fleckGravity,0),this.flecks.uniforms.uSizeScale.value=n.fleckSize*r.particleSize*7,this.flecks.uniforms.uLifeScale.value=n.fleckLifetime*.5*r.particleLifetime,this.flecks.uniforms.uSpeedScale.value=r.particleSpeed,this.flecks.uniforms.uOpacity.value=r.opacity,this.gore.setGradient(A(n.colorGoreA),A(n.colorGoreB),A(n.colorGoreC),A(n.colorGoreD)),this.gore.uniforms.uGravity.value.set(0,n.goreGravity,0),this.gore.uniforms.uSizeScale.value=n.goreSize*r.particleSize*7,this.gore.uniforms.uLifeScale.value=n.goreLifetime*.5*r.particleLifetime,this.gore.uniforms.uSpeedScale.value=r.particleSpeed,this.gore.uniforms.uOpacity.value=n.goreOpacity*r.opacity,this.gore.uniforms.uGlow.value=.35*r.glow,this.smoke.setGradient(A(n.colorSmokeA),A(n.colorSmokeB),A(n.colorSmokeC),A(n.colorSmokeD)),this.smoke.uniforms.uGravity.value.set(0,n.smokeRise,0),this.smoke.uniforms.uSizeScale.value=n.smokeSize*r.particleSize,this.smoke.uniforms.uLifeScale.value=n.smokeLifetime*.5*r.particleLifetime,this.smoke.uniforms.uSpeedScale.value=n.smokeSpeed*r.particleSpeed,this.smoke.uniforms.uOpacity.value=n.smokeOpacity*r.opacity,this.smoke.uniforms.uTurbulence.value=.4*r.turbulence}_syncStones(e,t,n){let r=w.ward,i=w.global,a=It(r.monoliths,bt),o=It(r.rubble,xt),s=this.radius,c=Math.max(.01,r.monolithSweep);this._centrePoint(V);let l=V.x,u=V.z,d=Math.atan2(-this.direction.z,-this.direction.x),f=[0,0],p=0;for(let e=0;e<St;e++){let m=this.stones[e],h=m.role===Tt.SLAB,g=h?a:o,_=e%Ct,v=f[_];if(!(!n&&m.index<g&&v<wt))continue;let y=(m.index+m.spread*r.monolithSpread*i.randomness)/g*Et+(h?0:Math.PI/g),b=(Math.abs(Lt(y,d))/Math.PI*.75+m.stagger*.25)*c+(h?0:c*.35),x=k.outCubic(T((this._sealTime-b)/.24));if(x<=.001)continue;let S=Math.max(.05,(h?r.monolithHeight:r.rubbleHeight)*(1+m.heightJitter*r.monolithHeightJitter*i.randomness)),C=Math.max(.02,r.monolithWidth*(h?1:.72)*(1+m.widthJitter*.35*i.randomness)),ee=s*T((h?r.monolithRing:r.rubbleRing)+m.radial*r.monolithJitter),te=Math.cos(y),ne=Math.sin(y),re=(x-1)*S*.9;t>0&&(re-=k.inCubic(t)*(S+.6)),Mt.position.set(l+te*ee,re,u+ne*ee);let ie=-y+m.yawJitter;Pt.setFromAxisAngle(jt,ie);let ae=r.monolithLean*(1+m.leanJitter*.6)*(h?1:1.8);At.set(-ne,0,te).normalize(),Nt.setFromAxisAngle(At,ae),Mt.quaternion.copy(Nt).multiply(Pt),Mt.scale.set(C*r.monolithThin,S*E(.88,1,x),C),Mt.updateMatrix(),this.stoneMeshes[_].setMatrixAt(v,Mt.matrix),f[_]=v+1,p++}for(let e=0;e<Ct;e++){let t=this.stoneMeshes[e];t.count=f[e],t.instanceMatrix.needsUpdate=!0,t.visible=f[e]>0}this._drawn=p,this._slabCount=Math.min(a,bt);let m=this._stoneState;m.flashY=n?-10:this._beatPhase*(60/Math.max(1,w.ward.bpm))*r.flashSpeed,m.fade=e,this.obsidianMaterial.userData.sync(m)}_muzzleFx(){let e=w.ward,t=w.global;this._handPoint(V),this.ctx.bursts.spawn(gt.FIRE,V,{radius:e.muzzleSize*.25,endRadius:e.muzzleSize*t.explosionIntensity,life:.32,intensity:e.muzzleIntensity,opacity:.85,fresnel:1.3,displace:.6,colorA:A(e.colorBurstC),colorB:A(e.colorBurstA),colorC:A(e.colorBurstB)}),B.position=V,B.radius=.18,B.direction=kt.copy(this.direction),B.speed=e.emberSpeed*2.4,B.speedVariance=.8,B.spread=.75,B.inherit=null,B.anchor=null,B.size=.16,B.sizeVariance=.7,B.life=e.emberLifetime*.7,B.lifeVariance=.5,B.spin=0,B.tint=null,B.time=F.uTime.value,this.embers.emit(Math.round(30*t.particleCount),B),this.ctx.flash.trigger(A(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.6*t.explosionIntensity}_surgeFx(e){let t=w.ward,n=w.global,r=F.uTime.value,i=Math.round(this.emberEmitter.tick(e,t.emberRate*.45)*n.particleCount);if(i>0){B.direction=kt.copy(this.direction).multiplyScalar(.35).setY(1).normalize(),B.speed=t.emberSpeed*1.3,B.speedVariance=.8,B.spread=.9,B.inherit=null,B.anchor=null,B.size=.13,B.sizeVariance=.7,B.life=t.emberLifetime*.65,B.lifeVariance=.5,B.spin=0,B.tint=null,B.time=r;let e=i,n=Math.ceil(i/Math.min(i,Dt));for(;e>0;)this.pointAt(D(.15,1)*this.u,V).setY(.1),B.position=V,B.radius=.3,this.embers.emit(Math.min(n,e),B),e-=n}let a=1/Math.max(.05,t.trailRate);for(;this.front-this._markDistance>=a;){this._markDistance+=a;let e=T(this._markDistance/this.length);this.pointAt(e,V),V.x+=this.side.x*D(-.5,.5),V.z+=this.side.z*D(-.5,.5),this.ctx.decals.spawn(z.SCORCH,V,{radius:t.splatRadius*D(.6,1.1),life:t.splatLife*.6,intensity:t.splatIntensity*.8,colorA:A(t.colorSplat),colorB:A(t.colorSplatEdge),height:.028})}}_wardFx(e,t){let n=w.ward,r=w.global,i=F.uTime.value;this._centrePoint(V);let a=V.x,o=V.z,s=this.radius,c=this.barrierHeight,l=Math.round(this.emberEmitter.tick(e,n.emberRate*t)*r.particleCount);if(l>0){B.direction=kt.set(0,1,0),B.speed=n.emberSpeed,B.speedVariance=.75,B.spread=.55,B.inherit=null,B.anchor=null,B.size=.1,B.sizeVariance=.7,B.life=n.emberLifetime,B.lifeVariance=.5,B.spin=0,B.tint=null,B.time=i;let e=Math.ceil(l/Math.min(l,Dt));for(;l>0;){let t=Math.random()*Et,r=s*(1-n.emberInset)*Math.sqrt(Math.random());V.set(a+Math.cos(t)*r,D(.02,.3),o+Math.sin(t)*r),B.position=V,B.radius=.22,this.embers.emit(Math.min(e,l),B),l-=e}}let u=Math.round(this.fleckEmitter.tick(e,n.fleckRate*t)*r.particleCount);if(u>0){let e=Math.random()*Et,t=s*n.monolithRing;V.set(a+Math.cos(e)*t,D(.2,n.monolithHeight),o+Math.sin(e)*t),B.position=V,B.radius=.35,B.direction=kt.set(Math.cos(e)*.4,1,Math.sin(e)*.4).normalize(),B.speed=n.fleckSpeed,B.speedVariance=.7,B.spread=.8,B.size=.09,B.sizeVariance=.7,B.life=n.fleckLifetime,B.lifeVariance=.5,B.spin=9,B.time=i,this.flecks.emit(u,B)}let d=Math.round(this.goreEmitter.tick(e,n.goreRate*t)*r.particleCount);if(d>0){let e=Math.random()*Et,t=s*D(.9,1);V.set(a+Math.cos(e)*t,D(.25,1)*Math.max(c,.2),o+Math.sin(e)*t),B.position=V,B.radius=.25,B.direction=kt.set(-Math.cos(e)*.6,-.5,-Math.sin(e)*.6).normalize(),B.speed=n.goreSpeed*.45,B.speedVariance=.8,B.spread=.6,B.size=.1,B.sizeVariance=.75,B.life=n.goreLifetime,B.lifeVariance=.5,B.spin=0,B.time=i,this.gore.emit(d,B)}let f=Math.round(this.smokeEmitter.tick(e,n.smokeRate*t)*r.particleCount);if(f>0){let e=Math.random()*Et,t=s*Math.sqrt(Math.random());V.set(a+Math.cos(e)*t,.14,o+Math.sin(e)*t),B.position=V,B.radius=s*.22,B.direction=kt.set(0,1,0),B.speed=n.smokeSpeed,B.speedVariance=.7,B.spread=.85,B.size=.85,B.sizeVariance=.5,B.life=n.smokeLifetime,B.lifeVariance=.4,B.spin=.4,B.time=i,this.smoke.emit(f,B)}let p=this.splatEmitter.tick(e,n.splatRate*t);for(let e=0;e<p;e++){let e=Math.random()*Et,t=s*Math.sqrt(Math.random())*.95;V.set(a+Math.cos(e)*t,0,o+Math.sin(e)*t),this.ctx.decals.spawn(z.SCORCH,V,{radius:n.splatRadius*D(.55,1.2),life:n.splatLife,intensity:n.splatIntensity,colorA:A(n.colorSplat),colorB:A(n.colorSplatEdge),height:.032})}let m=this.ringEmitter.tick(e,n.ringRate*t);for(let e=0;e<m;e++)this._centrePoint(V),this.ctx.decals.spawn(z.SHOCKWAVE,V,{radius:s*1.1,life:.8,width:.06,intensity:.55,colorA:A(n.colorShockA),colorB:A(n.colorShockB)})}_beatFx(e){let t=w.ward,n=w.global,r=F.uTime.value;this._centrePoint(V);let i=V.x,a=V.z,o=this.radius,s=this.barrierHeight,c=Math.round(t.beatEmbers*e*n.particleCount);c>0&&(B.position=V.set(i,.08,a),B.radius=o*.85,B.direction=kt.set(0,1,0),B.speed=t.emberSpeed*1.8,B.speedVariance=.7,B.spread=.4,B.inherit=null,B.anchor=null,B.size=.13,B.sizeVariance=.7,B.life=t.emberLifetime*1.2,B.lifeVariance=.45,B.spin=0,B.tint=null,B.time=r,this.embers.emit(c,B));let l=Math.round(t.beatGore*e*n.particleCount);if(l>0){let e=Math.random()*Et;B.position=V.set(i+Math.cos(e)*o*.95,D(.3,.9)*Math.max(s,.3),a+Math.sin(e)*o*.95),B.radius=.4,B.direction=kt.set(-Math.cos(e),.35,-Math.sin(e)).normalize(),B.speed=t.goreSpeed,B.speedVariance=.8,B.spread=.8,B.size=.12,B.sizeVariance=.8,B.life=t.goreLifetime*1.2,B.lifeVariance=.5,B.spin=0,B.time=r,this.gore.emit(l,B)}t.beatRing>.001&&(this._centrePoint(V),this.ctx.decals.spawn(z.SHOCKWAVE,V,{radius:o*1.15,life:.55,width:.05,intensity:t.beatRing*e,colorA:A(t.colorShockA),colorB:A(t.colorShockB)})),this.ctx.shake.add(t.beatShake*e*n.explosionIntensity,3,26),this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.25*e)}onTravel(e){this._sync(1,0),this._frontPoint(this.position),this.position.y+=.35,this._surgeFx(e),this.ctx.shake.rumble(w.ward.rumble*w.global.cameraShake,e)}onImpact(){let e=w.ward,t=w.global,n=F.uTime.value;this._sealTime=0,this._shock=0,this._flarePunch=1.6,this._beatPhase=0,this._beat=1;let r=this._centrePoint(Ot);this.ctx.bursts.spawn(gt.FIRE,r,{radius:e.burstSize*.22,endRadius:e.burstSize*t.explosionIntensity,life:.38,intensity:e.burstIntensity,opacity:.4,fresnel:2.4,displace:.4,squash:.6,colorA:A(e.colorBurstA),colorB:A(e.colorBurstB),colorC:A(e.colorBurstC)}),this.ctx.decals.spawn(z.SHOCKWAVE,r,{radius:e.shockRadius*t.explosionIntensity,life:.7,width:.05,intensity:1,colorA:A(e.colorShockA),colorB:A(e.colorShockB)}),this.ctx.decals.spawn(z.SCORCH,r,{radius:e.scorchRadius,life:e.scorchLife,intensity:e.scorchIntensity,colorA:A(e.colorScorch),colorB:A(e.colorMagma),height:.014}),B.position=r,B.radius=this.radius*.4,B.direction=kt.set(0,1,0),B.speed=e.goreSpeed*2.1,B.speedVariance=.9,B.spread=1,B.inherit=null,B.anchor=null,B.size=.14,B.sizeVariance=.85,B.life=e.goreLifetime*1.5,B.lifeVariance=.6,B.spin=0,B.tint=null,B.time=n,this.gore.emit(Math.round(e.sealGore*t.particleCount),B),B.radius=this.radius*.7,B.speed=e.emberSpeed*2.6,B.spread=.85,B.size=.15,B.life=e.emberLifetime*1.3,this.embers.emit(Math.round(e.sealEmbers*t.particleCount),B),B.speed=e.fleckSpeed*1.8,B.spread=.75,B.size=.11,B.life=e.fleckLifetime*1.2,B.spin=11,this.flecks.emit(Math.round(e.sealFlecks*t.particleCount),B),B.speed=e.smokeSpeed*2.4,B.spread=1,B.size=1.5,B.life=e.smokeLifetime*1.2,B.spin=.5,this.smoke.emit(Math.round(46*t.particleCount),B),this.ctx.shake.add(e.sealShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),22),this.ctx.flash.trigger(A(e.colorFlash),e.sealFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.5*t.explosionIntensity}onFade(e,t){let n=w.ward;this._sealTime+=e;let r=t<=1?0:T(t-1),i=1-k.inQuad(r),a=this._beatPhase;this._beatPhase+=e*Math.max(1,n.bpm)/60,Math.floor(this._beatPhase)>Math.floor(a)&&(this._beatPhase-=Math.floor(this._beatPhase),r<.75&&this._beatFx(i)),this._beat=Ft(this._beatPhase%1)*(1-r*.65),this._shock>=0&&(this._shock+=e*n.shockSpeed,this._shock>1&&(this._shock=-1)),this._flarePunch=Math.max(0,this._flarePunch-this._flarePunch*3.4*e-.25*e),this._sync(i,r),this._centrePoint(this.position),this.position.y=Math.max(.3,this.barrierHeight*T(n.lightHeight)),this._wardFx(e,i*(t<=1?1:.35)),this.ctx.shake.rumble(n.holdShake*i*w.global.cameraShake,e)}onDestroy(){this._drawn=0;for(let e of this.stoneMeshes)e.count=0,e.visible=!1;for(let e of this.barriers)e.visible=!1;for(let e of this.runeBands)e.visible=!1;this.ground.visible=!1,this.flare.visible=!1,this.haze.visible=!1;for(let e of this.barrierMaterials)e.uniforms.uFade.value=0;for(let e of this.runeMaterials)e.uniforms.uFade.value=0;this.groundMaterial.uniforms.uFade.value=0}dispose(){this.groundGeometry.dispose(),this.barrierGeometry.dispose(),this.runeGeometry.dispose(),this.flareGeometry.dispose(),this.hazeGeometry.dispose();for(let e of this.stoneMeshes)e.geometry.dispose();for(let e of this.barrierMaterials)e.dispose();for(let e of this.runeMaterials)e.dispose();this.groundMaterial.dispose(),this.obsidianMaterial.dispose(),this.flareMaterial.dispose(),this.hazeMaterial.dispose(),super.dispose()}},zt=`
  varying vec2 vUv;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vViewDir = cameraPosition - world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Bt=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uGrown;       // how far the corrosion has spread, metres
  uniform float uFront;       // brightness of the leading edge, 0 once it lands
  uniform float uPlates;
  uniform float uCraze;
  uniform float uWarp;
  uniform float uSeam;
  uniform float uSeamGlow;
  uniform float uCrust;
  uniform float uRelief;
  uniform float uSheen;
  uniform float uGloss;
  uniform float uEtch;
  uniform float uEtchScale;
  uniform float uPits;
  uniform float uPitScale;
  uniform float uBoilRate;
  uniform float uHeat;
  uniform float uHeatFalloff;
  uniform float uFlow;
  uniform float uCaustic;
  uniform float uCausticScale;
  uniform float uBoundary;
  uniform float uBoundaryGlow;
  uniform float uCore;
  uniform float uCoreSize;
  uniform float uRings;
  uniform float uRingSpeed;
  uniform float uBoil;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorSludge;
  uniform vec3  uColorCrust;
  uniform vec3  uColorAcid;
  uniform vec3  uColorHot;
  uniform vec3  uColorEdge;

  uniform vec3  uLightDir;
  uniform float uGlobalGlow;

  varying vec2 vUv;
  varying vec3 vViewDir;

  ${N}
  ${P}

  #define TAU 6.28318530718

  /**
   * Two-nearest voronoi: x = distance to the nearest cell *edge*, y = a hash of
   * the winning cell.
   *
   * The second loop is the part that matters. It walks the winner's neighbours
   * and measures the distance to each bisector, which is the standard crack-
   * network construction and the reason these seams fork and meet at proper
   * junctions instead of ending in mid-air. Thresholding a plain distance field
   * gives round blobs with gaps between them — cracked mud, not etched stone.
   */
  vec2 voronoiEtch(vec2 p) {
    vec2 n = floor(p);
    vec2 f = fract(p);

    vec2 mg = vec2(0.0);
    vec2 mr = vec2(0.0);
    float md = 8.0;
    float id = 0.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < md) {
          md = d;
          mr = r;
          mg = g;
          id = hash11(dot(n + g, vec2(31.7, 57.1)));
        }
      }
    }

    float edge = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = mg + vec2(float(i), float(j));
        vec2 o = hash21(dot(n + g, vec2(7.13, 113.17)));
        vec2 r = g + o - f;
        vec2 diff = r - mr;
        float dd = dot(diff, diff);
        if (dd > 1e-5) edge = min(edge, dot(0.5 * (mr + r), normalize(diff)));
      }
    }

    return vec2(edge, id);
  }

  /**
   * Gas breaking the surface.
   *
   * A jittered grid where every cell keeps its own clock and its own size, and
   * draws the expanding rim of one bubble. Because the phase is a fract() of a
   * per-cell rate, the pool boils continuously without any two cells ever being
   * in step — which is what stops it reading as a looping texture. Nine cheap
   * hashes per pixel, and it replaces a particle system.
   *
   * @returns vec2(rim brightness, the dark crater under it)
   */
  vec2 surfaceBoil(vec2 p, float scale, float rate, float seed) {
    vec2 g = p * scale;
    vec2 n = floor(g);
    vec2 f = fract(g);

    float rim = 0.0;
    float crater = 0.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 o = vec2(float(i), float(j));
        float cell = dot(n + o, vec2(41.3, 289.1)) + seed;
        float id = hash11(cell);
        vec2 jitter = hash21(cell * 1.37);

        // Every cell runs at its own rate, so the grid never pulses together.
        float phase = fract(uTime * rate * (0.45 + id * 1.1) + id * 9.0);
        float size = 0.16 + id * 0.30;
        float r = phase * size;

        float d = length(o + jitter - f);
        float w = max(0.018, size * 0.22 * (1.0 - phase * 0.6));
        // A ring that opens, thins and goes out — one bubble, start to burst.
        float ring = smoothstep(w, 0.0, abs(d - r)) * (1.0 - phase) * (1.0 - phase);
        rim = max(rim, ring);
        crater = max(crater, smoothstep(r, r * 0.2, d) * (1.0 - phase) * 0.8);
      }
    }
    return vec2(rim, crater);
  }

  void main() {
    // Metres from the centre of the bloom. Everything below is in metres, so
    // the crazing keeps its physical width when the footprint is re-scaled.
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float rad = length(p);
    vec2 dir = rad > 1e-4 ? p / rad : vec2(1.0, 0.0);

    /* ---- the corroded boundary ---- */
    // Bays and headlands: one low frequency on the bearing for the shape of the
    // outline, one higher for the bite taken out of it. A clean disc reads as a
    // decal however good the interior is.
    float bearing = fbm3(vec3(dir * 1.9, uSeed)) * 0.5 + 0.5;
    float bite = snoise01(vec3(dir * 5.4, uSeed * 3.1 + uTime * 0.05));
    float outer = uRadius * (0.90 + bearing * 0.20 + bite * 0.06) + uBoundary * 0.5;

    float aa = fwidth(rad) + 0.02;
    if (rad > outer + aa * 6.0) discard;

    /* ---- how much detail this pixel can actually resolve ---- */
    // Metres of floor one pixel covers. Near the camera that is a centimetre;
    // out at the far rim, where the floor is nearly edge-on, it is tens of
    // centimetres — and every high-frequency term below (the fine crazing, the
    // caustics, the boiling rims, the specular off a derivative normal) then
    // samples a different part of its field in each neighbouring pixel and
    // sparkles into a band of white speckle lying across the pool.
    //
    // Fading those terms out as the footprint outgrows their features is what a
    // mip chain does for a texture, and it is the only thing that keeps a
    // procedural surface honest at a grazing angle.
    float footprint = max(fwidth(p.x), fwidth(p.y));
    float detail = 1.0 - smoothstep(0.02, 0.13, footprint);

    /* ---- the etched stone ---- */
    vec2 warp = vec2(fbm3(vec3(p * 0.6, uSeed)), fbm3(vec3(p * 0.6, uSeed + 23.1))) * uWarp;
    vec2 plate = voronoiEtch((p + warp) * uPlates);
    // A second, much finer network laid over the first. Acid does not shatter
    // stone into plates the way heat does — it *crazes* it, and the crazing is
    // what carries the read at close range.
    vec2 craze = voronoiEtch((p - warp * 0.4) * uPlates * 4.3 + 31.7);

    float seamA = 1.0 - smoothstep(0.0, uSeam, plate.x);
    float seamB = 1.0 - smoothstep(0.0, uSeam * 1.6, craze.x);
    float seam = max(seamA, seamB * uCraze * detail);

    // The wide bleached lip either side of a channel — where the acid has wicked
    // into the stone. A channel is a stain first and a light second.
    float lip = max(1.0 - smoothstep(uSeam, uSeam * 3.4, plate.x),
                    (1.0 - smoothstep(uSeam, uSeam * 3.0, craze.x)) * uCraze * 0.6 * detail);

    /* ---- pits eaten clean through ---- */
    // Where a cell's own hash beats the threshold the acid has taken the whole
    // plate out, leaving a hole with a bright rim of live acid around it.
    vec2 pitCell = voronoi2(p * uPitScale + uSeed * 5.0);
    float pitMask = step(1.0 - uPits, pitCell.y);
    float pit = pitMask * smoothstep(0.42, 0.16, pitCell.x);
    float pitRim = pitMask * smoothstep(0.10, 0.0, abs(pitCell.x - 0.34));

    /* ---- relief ---- */
    float grain = fbm3(vec3(p * 3.4, uSeed * 5.0)) * 0.5 + 0.5;
    // Plates stand proud, channels and pits are sunk, grain on top. The gradient
    // is taken in *world* space — screen derivatives of p invert the pixel
    // footprint — so the lighting is right however the camera is angled.
    float height = smoothstep(0.0, uSeam * 3.0, plate.x) * 0.7 + grain * 0.3 - pit * 0.55;

    vec2 dpx = dFdx(p);
    vec2 dpy = dFdy(p);
    float det = dpx.x * dpy.y - dpx.y * dpy.x;
    vec2 grad = vec2(0.0);
    if (abs(det) > 1e-9) {
      float hx = dFdx(height);
      float hy = dFdy(height);
      grad = vec2(hx * dpy.y - hy * dpx.y, -hx * dpy.x + hy * dpx.x) / det;
    }
    vec3 N = normalize(vec3(-grad.x * uRelief, 1.0, -grad.y * uRelief));
    vec3 L = normalize(uLightDir);
    float lambert = clamp(dot(N, L), 0.0, 1.0);

    /* ---- it is wet ---- */
    // One Blinn lobe plus a broad sheen. The cheapest thing on this stage that
    // says *liquid*; without it the pool is scorched rock that happens to be
    // green.
    vec3 V = normalize(vViewDir);
    vec3 H = normalize(L + V);
    float spec = pow(clamp(dot(N, H), 0.0, 1.0), mix(8.0, 90.0, uGloss)) * uSheen;
    // The bleached lip either side of a channel is dry stone, not liquid, and a
    // tight lobe left running across it draws one continuous jagged highlight
    // over the whole pool — which at a low camera angle reads as a bolt lying on
    // the floor rather than as a wet surface.
    spec *= (1.0 - lip * 0.65) * detail;
    float sheen = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0) * uSheen * 0.35;

    /* ---- how live the acid still is ---- */
    float surge = 1.0 + uBoil;
    float radial = clamp(rad / max(uRadius, 0.05), 0.0, 1.0);
    float heat = uHeat * pow(1.0 - radial, uHeatFalloff);
    // Not static: brightness crawls along the inside of every channel.
    float pump = 0.5 + 0.5 * (snoise(vec3(p * 1.7, uTime * uFlow + uSeed * 3.0)) * 0.5 + 0.5);
    heat *= pump * surge;

    // Caustics on the standing acid, drawn where the crust is *not* — the
    // interference pattern you get off a shallow disturbed liquid.
    vec2 cp = p * uCausticScale;
    float c1 = snoise(vec3(cp, uTime * 0.7 + uSeed));
    float c2 = snoise(vec3(cp * 1.43 + 11.0, -uTime * 0.53 + uSeed));
    float caustic = pow(clamp(1.0 - abs(c1 + c2) * 0.9, 0.0, 1.0), 6.0) * uCaustic * detail;

    /* ---- gas coming off it ---- */
    vec2 boil = surfaceBoil(p, uPitScale * 0.62, uBoilRate, uSeed * 11.0) * detail;

    /* ---- the corrosion racing out to the boundary ---- */
    float open = smoothstep(uGrown + 0.25, uGrown - 0.5, rad);
    // Eaten rather than wiped in: the growing edge is chewed by its own noise,
    // so the pool spreads the way a stain does.
    float chew = snoise01(vec3(p * uEtchScale, uSeed * 7.0)) * uEtch;
    open = clamp(open - chew * smoothstep(uGrown - 1.2, uGrown + 0.1, rad), 0.0, 1.0);
    float front = smoothstep(0.6, 0.0, abs(rad - uGrown)) * uFront;

    /* ---- the furniture: boundary band, centre pool, pressure rings ---- */
    float inner = max(0.01, outer - uBoundary);
    float band = smoothstep(outer + aa, outer - aa, rad) * smoothstep(inner - aa, inner + aa, rad);
    float pool = smoothstep(uCoreSize * uRadius, 0.0, rad) * uCore;
    float ring = pow(0.5 + 0.5 * cos((radial * uRings - uTime * uRingSpeed) * TAU), 8.0);
    ring *= smoothstep(uRadius, uRadius * 0.2, rad) * 0.35;

    /* ---- put it together ---- */
    // The crust: sludge, every plate a slightly different value, bleached around
    // the channels and lit by the stage's own key direction.
    vec3 crust = mix(uColorSludge, uColorCrust, plate.y * 0.8 + grain * 0.2);
    crust *= mix(0.42, 1.3, lambert);
    crust = mix(crust, uColorCrust * 1.4, lip * 0.4);
    crust = mix(crust, uColorSludge * 0.35, boil.y * 0.7);

    float acidMask = clamp(seam * 0.95 + pit * 0.85 + pitRim + front * 0.8 + boil.x * 0.9, 0.0, 1.0);
    vec3 acid = mix(uColorAcid, uColorHot, clamp(heat * 0.5 + front + boil.x * 0.5, 0.0, 1.0));

    vec3 color = crust * (1.0 - acidMask);
    color += acid * acidMask * (heat + front * 1.5) * uSeamGlow;
    // Bounce onto the stone either side of a channel: what a metre of glowing
    // liquid actually does to the rock beside it.
    color += uColorAcid * lip * heat * 0.3;
    color += uColorHot * caustic * heat * (1.0 - acidMask) * 0.8;
    color += uColorEdge * (band * uBoundaryGlow + pool * surge + ring) * 0.9;
    // Weighted to where there is actually standing acid to reflect off.
    color += (spec + sheen) * mix(uColorAcid, uColorHot, 0.55) * (0.12 + acidMask * 0.95);

    float alpha = uCrust * (1.0 - acidMask * 0.35) + acidMask + band * 0.9 + pool * 0.5;
    alpha = clamp(alpha, 0.0, 1.0) * open * uFade * uOpacity;
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    gl_FragColor = vec4(color, alpha);
  }
`;function Vt(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:I({uQuadSize:{value:12},uRadius:{value:5},uGrown:{value:0},uFront:{value:0},uPlates:{value:.9},uCraze:{value:.55},uWarp:{value:.45},uSeam:{value:.07},uSeamGlow:{value:2.6},uCrust:{value:.95},uRelief:{value:.8},uSheen:{value:1},uGloss:{value:.7},uEtch:{value:.5},uEtchScale:{value:1.6},uPits:{value:.3},uPitScale:{value:1.6},uBoilRate:{value:.5},uHeat:{value:1.1},uHeatFalloff:{value:1.4},uFlow:{value:.5},uCaustic:{value:.8},uCausticScale:{value:2.2},uBoundary:{value:.22},uBoundaryGlow:{value:2.2},uCore:{value:.5},uCoreSize:{value:.3},uRings:{value:1.3},uRingSpeed:{value:.4},uBoil:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uColorSludge:{value:new p(.04,.06,.02)},uColorCrust:{value:new p(.13,.16,.05)},uColorAcid:{value:new p(.42,1,.09)},uColorHot:{value:new p(.86,1,.55)},uColorEdge:{value:new p(.55,1,.16)}}),vertexShader:zt,fragmentShader:Bt});return e.userData.sync=t=>{let n=w.acid,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uGrown.value=t.grown,i.uFront.value=t.front,i.uBoil.value=t.boil*n.boilDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uPlates.value=n.poolPlates*r.noiseFrequency,i.uCraze.value=n.poolCraze,i.uWarp.value=n.poolWarp*r.noiseStrength,i.uSeam.value=n.poolSeam,i.uSeamGlow.value=n.poolSeamGlow*r.shaderIntensity,i.uCrust.value=n.poolCrust,i.uRelief.value=n.poolRelief,i.uSheen.value=n.poolSheen,i.uGloss.value=n.poolGloss,i.uEtch.value=n.poolEtch,i.uEtchScale.value=n.poolEtchScale*r.noiseFrequency,i.uPits.value=n.poolPits,i.uPitScale.value=n.poolPitScale*r.noiseFrequency,i.uBoilRate.value=n.poolBoilRate*r.noiseSpeed,i.uHeat.value=n.poolHeat*t.spent*r.shaderIntensity,i.uHeatFalloff.value=n.poolHeatFalloff,i.uFlow.value=n.poolFlow*r.noiseSpeed,i.uCaustic.value=n.poolCaustic*t.spent,i.uCausticScale.value=n.poolCausticScale*r.noiseFrequency,i.uBoundary.value=n.poolBoundary,i.uBoundaryGlow.value=n.poolBoundaryGlow,i.uCore.value=n.poolCore*t.spent,i.uCoreSize.value=n.poolCoreSize,i.uRings.value=n.poolRings,i.uRingSpeed.value=n.poolRingSpeed,i.uOpacity.value=n.poolOpacity*r.opacity,i.uColorSludge.value.copy(A(n.colorSludge)),i.uColorCrust.value.copy(A(n.colorPlate)),i.uColorAcid.value.copy(A(n.colorAcid)),i.uColorHot.value.copy(A(n.colorAcidHot)),i.uColorEdge.value.copy(A(n.colorPoolEdge))},e}var Ht=Math.PI*2,Ut=`
  varying vec3 vWorld;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Wt=`
  uniform float uTime;
  uniform vec3  uCentre;       // world, at the base of the column
  uniform float uRadius;
  uniform float uHeight;
  uniform float uSteps;
  uniform float uDensity;
  uniform float uAbsorb;
  uniform float uScale;
  uniform float uDetail;
  uniform float uFilament;
  uniform float uThreshold;
  uniform float uRise;
  uniform float uStretch;
  uniform float uTwist;
  uniform float uSpin;
  uniform float uEdge;
  uniform float uFlare;
  uniform float uFalloff;
  uniform float uSkirt;
  uniform float uLobe;
  uniform float uTear;
  uniform float uGroundGlow;
  uniform float uGroundFalloff;
  uniform float uShadow;
  uniform float uShadowStep;
  uniform float uAmbient;
  uniform float uSaturate;
  uniform float uBoil;
  uniform float uDissolve;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uGlow;
  uniform vec3  uColorDeep;
  uniform vec3  uColorBody;
  uniform vec3  uColorEdge;
  uniform vec3  uColorGlow;
  uniform vec3  uColorLight;

  uniform vec3  uLightDir;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying vec3 vWorld;

  ${N}
  ${P}

  #define MAX_STEPS 64

  /**
   * Where the ray is inside the column, and how far up it is.
   *
   * The shape is a cylinder that opens with height, so the radial test is taken
   * against the *local* radius rather than a constant — the cloud is a chimney,
   * not a tube.
   */
  float shellProfile(vec3 q, out float h) {
    h = clamp(q.y / max(uHeight, 1e-3), 0.0, 1.0);
    float rr = uRadius * (1.0 + uFlare * h);

    // The wall is not turned on a lathe. Its radius wanders with bearing and
    // height, weighted upward because the gas is held at the floor by the pool
    // and loose above it. Without this the cloud is a *can* of gas however good
    // the noise inside it is — which is the single thing that gives a volume
    // away as a cylinder with a shader on it.
    vec2 dir = normalize(q.xz + vec2(1e-5));
    float lobe = snoise(vec3(dir * 1.6, q.y * 0.4 - uTime * uRise * 0.35 + uSeed));
    rr *= 1.0 + lobe * uLobe * (0.2 + 0.8 * h);

    float r = length(q.xz) / max(rr, 1e-3);
    // Soft wall, and a skirt that keeps the gas hugging the floor just past the
    // boundary instead of stopping dead on it.
    float wall = smoothstep(1.0 + uSkirt * (1.0 - h), uEdge, r);
    return wall * pow(1.0 - h, uFalloff);
  }

  /** Three octaves, twisted about the axis. The shape of the gas. */
  float mistNoise(vec3 q, float h) {
    // The column turns as it climbs and drifts as a whole: a vortex, which is
    // what a rising plume off a hot floor actually does. Sampled *after* the
    // twist so the structures are welded to the gas rather than swimming
    // through it.
    float turn = uTwist * h + uTime * uSpin;
    vec2 xz = rot2(turn) * q.xz;

    // A low stretch squashes the sampling axis, which elongates the features
    // along it: the difference between a plume climbing and fog drifting.
    vec3 np = vec3(xz * uScale, q.y * uScale * uStretch - uTime * uRise + uSeed);
    float n = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      n += a * snoise(np);
      np = np * 2.03 + vec3(17.3, 5.1, 9.7);
      a *= 0.5;
    }
    n = n * 0.5 + 0.5;

    // Ridged detail folded in: filaments and holes, so the cloud has wisps
    // torn out of it instead of being a uniform fog with a gradient on it.
    float fil = 1.0 - abs(snoise(vec3(xz, q.y * 0.6) * uScale * uDetail + uSeed * 3.0));
    return mix(n, fil, uFilament);
  }

  /** Density at a world point. Empty space costs one profile evaluation. */
  float density(vec3 p) {
    vec3 q = p - uCentre;
    float h;
    float shell = shellProfile(q, h);
    if (shell <= 0.002) return 0.0;

    float n = mistNoise(q, h);
    // Carved rather than faded: below the threshold there is simply no gas — and
    // the threshold *climbs*, so the crown tears into separate wisps while the
    // body at the pool stays solid. A cloud with a lid is a cloud nobody
    // believes.
    float d = smoothstep(uThreshold + uTear * h, 1.0, n) * shell;
    // The boil pushes the whole column, hardest at its feet.
    return d * uDensity * (1.0 + uBoil * (1.4 - h));
  }

  /** One cheap octave, for the shadow tap only. */
  float densityCoarse(vec3 p) {
    vec3 q = p - uCentre;
    float h;
    float shell = shellProfile(q, h);
    if (shell <= 0.002) return 0.0;
    float turn = uTwist * h + uTime * uSpin;
    vec2 xz = rot2(turn) * q.xz;
    float n = snoise(vec3(xz * uScale, q.y * uScale * uStretch - uTime * uRise + uSeed)) * 0.5 + 0.5;
    return smoothstep(uThreshold + uTear * h, 1.0, n) * shell * uDensity;
  }

  /**
   * The ray's entry and exit distance through the column.
   * Handles the camera being inside it, and a ray running parallel to the axis.
   */
  bool cylinderSpan(vec3 ro, vec3 rd, out float t0, out float t1) {
    vec2 oc = ro.xz - uCentre.xz;
    // The widest the chimney ever gets, so the span always contains the shape.
    float rMax = uRadius * (1.0 + max(uFlare, 0.0) + max(uSkirt, 0.0) + max(uLobe, 0.0));
    float a = dot(rd.xz, rd.xz);
    float b = dot(oc, rd.xz);
    float c = dot(oc, oc) - rMax * rMax;

    float tn = -1e9;
    float tf = 1e9;

    if (a < 1e-7) {
      if (c > 0.0) return false;          // parallel to the axis and outside
    } else {
      float disc = b * b - a * c;
      if (disc < 0.0) return false;
      float s = sqrt(disc);
      tn = (-b - s) / a;
      tf = (-b + s) / a;
    }

    float yb = uCentre.y;
    float yt = uCentre.y + uHeight;
    if (abs(rd.y) < 1e-7) {
      if (ro.y < yb || ro.y > yt) return false;
    } else {
      float k0 = (yb - ro.y) / rd.y;
      float k1 = (yt - ro.y) / rd.y;
      tn = max(tn, min(k0, k1));
      tf = min(tf, max(k0, k1));
    }

    t0 = max(tn, 0.0);
    t1 = tf;
    return t1 > t0;
  }

  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorld - cameraPosition);

    float t0, t1;
    if (!cylinderSpan(ro, rd, t0, t1)) discard;

    /* ---- stop the march at the opaque scene ---- */
    // Third row of the view matrix is the camera's basis Z in world space; the
    // depth buffer is a *view* depth, so it has to be divided by the cosine
    // between the ray and that axis to become a distance along this ray.
    vec3 camFwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    float packed = unpackRGBAToDepth(texture2D(uSceneDepth, screenUV));
    float sceneViewZ = perspectiveDepthToViewZ(packed, uCameraNear, uCameraFar);
    float sceneT = (-sceneViewZ) / max(dot(rd, camFwd), 1e-4);
    t1 = min(t1, sceneT);
    if (t1 <= t0) discard;

    float steps = clamp(uSteps, 4.0, float(MAX_STEPS));
    float dt = (t1 - t0) / steps;
    // Jittered start. Without it the march bands into visible shells, and the
    // banding is the single most obvious tell that a volume is stepped.
    float jitter = hash13(vec3(gl_FragCoord.xy, uTime * 60.0));
    float t = t0 + dt * jitter;

    vec3 acc = vec3(0.0);
    float trans = 1.0;

    for (int i = 0; i < MAX_STEPS; i++) {
      if (float(i) >= steps || trans < 0.012) break;

      vec3 p = ro + rd * t;
      float d = density(p);

      if (d > 0.002) {
        float h = clamp((p.y - uCentre.y) / max(uHeight, 1e-3), 0.0, 1.0);

        // The pool is the key light, and it is *underneath* the gas.
        float lift = exp(-uGroundFalloff * (p.y - uCentre.y));
        vec3 fromBelow = uColorGlow * lift * uGroundGlow;

        // One tap toward the sun. A full shadow march would cost as much as the
        // volume itself for a term the eye only reads as "the top is darker".
        float above = densityCoarse(p + uLightDir * uShadowStep);
        vec3 fromAbove = uColorLight * exp(-uShadow * above);

        // Thin gas is bright and yellow, thick gas is deep and saturated —
        // the whole reason a cloud has form instead of being a silhouette.
        vec3 body = mix(uColorEdge, uColorDeep, clamp(d * uSaturate, 0.0, 1.0));
        body = mix(body, uColorBody, 0.5);

        float a = 1.0 - exp(-d * uAbsorb * dt);
        acc += body * (fromBelow + fromAbove + uAmbient) * a * trans;
        trans *= 1.0 - a;
      }

      t += dt;
    }

    float alpha = (1.0 - trans) * uFade * uOpacity;
    // The collapse thins the gas from the top down: it sinks back into the pool
    // rather than blinking out.
    if (uDissolve > 0.0) alpha *= 1.0 - uDissolve;
    if (alpha < 0.004) discard;

    acc *= uGlow * uGlobalGlow;
    // Premultiplied: acc is already an integral weighted by its own alpha, so
    // the material is flagged premultipliedAlpha and no divide is needed.
    gl_FragColor = vec4(acc, alpha);
  }
`;function Gt(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,premultipliedAlpha:!0,side:1,toneMapped:!1,uniforms:I({uCentre:{value:new h},uRadius:{value:5},uHeight:{value:4.5},uSteps:{value:26},uDensity:{value:1.6},uAbsorb:{value:1.5},uScale:{value:.42},uDetail:{value:1.9},uFilament:{value:.4},uThreshold:{value:.42},uRise:{value:.5},uStretch:{value:.32},uTwist:{value:1.6},uSpin:{value:.12},uEdge:{value:.55},uFlare:{value:.25},uFalloff:{value:1.4},uSkirt:{value:.12},uLobe:{value:.3},uTear:{value:.22},uGroundGlow:{value:1.5},uGroundFalloff:{value:.55},uShadow:{value:2.2},uShadowStep:{value:.9},uAmbient:{value:.12},uSaturate:{value:1.6},uBoil:{value:0},uDissolve:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uGlow:{value:1},uColorDeep:{value:new p(.06,.18,.03)},uColorBody:{value:new p(.24,.55,.08)},uColorEdge:{value:new p(.62,.95,.24)},uColorGlow:{value:new p(.45,1,.12)},uColorLight:{value:new p(.5,.6,.34)}}),vertexShader:Ut,fragmentShader:Wt});return e.userData.sync=t=>{let n=w.acid,r=w.global,i=e.uniforms;i.uCentre.value.copy(t.centre),i.uRadius.value=t.radius,i.uHeight.value=t.height,i.uBoil.value=t.boil*n.boilDepth,i.uDissolve.value=t.dissolve,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uSteps.value=n.mistSteps,i.uDensity.value=n.mistDensity,i.uAbsorb.value=n.mistAbsorb,i.uScale.value=n.mistScale*r.noiseFrequency,i.uDetail.value=n.mistDetail,i.uFilament.value=n.mistFilament,i.uThreshold.value=n.mistThreshold,i.uRise.value=n.mistRise*r.noiseSpeed,i.uStretch.value=n.mistStretch,i.uTwist.value=n.mistTwist,i.uSpin.value=n.mistSpin*Ht,i.uEdge.value=n.mistEdge,i.uFlare.value=n.mistFlare,i.uFalloff.value=n.mistFalloff,i.uSkirt.value=n.mistSkirt,i.uLobe.value=n.mistLobe*r.noiseStrength,i.uTear.value=n.mistTear,i.uGroundGlow.value=n.mistGroundGlow*r.shaderIntensity,i.uGroundFalloff.value=n.mistGroundFalloff,i.uShadow.value=n.mistShadow,i.uShadowStep.value=n.mistShadowStep,i.uAmbient.value=n.mistAmbient,i.uSaturate.value=n.mistSaturate,i.uOpacity.value=n.mistOpacity*r.opacity,i.uGlow.value=n.mistGlow*r.glow,i.uColorDeep.value.copy(A(n.colorMistDeep)),i.uColorBody.value.copy(A(n.colorMistBody)),i.uColorEdge.value.copy(A(n.colorMistEdge)),i.uColorGlow.value.copy(A(n.colorAcid)),i.uColorLight.value.copy(A(n.colorMistLight))},e}var Kt=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,qt=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uWidth;
  uniform float uCore;
  uniform float uHalo;
  uniform float uHaloWidth;
  uniform float uSpill;
  uniform float uWobble;
  uniform float uWobbleScale;
  uniform float uChevrons;
  uniform float uChevronDepth;
  uniform float uScroll;
  uniform float uSweep;
  uniform float uSweepSpeed;
  uniform float uSweepWidth;
  uniform float uTicks;
  uniform float uBoil;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uGlow;
  uniform vec3  uColorRing;
  uniform vec3  uColorCore;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${N}
  ${P}

  #define TAU 6.28318530718

  void main() {
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float rad = length(p);
    float ang = atan(p.y, p.x);
    vec2 dir = rad > 1e-4 ? p / rad : vec2(1.0, 0.0);

    // The far side of the ring is nearly edge-on: one pixel there covers tens of
    // centimetres of floor, where near the camera it covers one.
    float aa = fwidth(rad);
    // A perfect circle reads as UI, so the radius wanders with the bearing — but
    // out on that far arc a three-centimetre wander is a long way across the
    // screen, and the ring picks up a notch. Damp it with the footprint: the
    // wobble is only worth having where it can be seen as a wobble.
    float wob = snoise(vec3(dir * uWobbleScale, uSeed + uTime * 0.12));
    float R = uRadius * (1.0 + wob * uWobble * (1.0 - smoothstep(0.02, 0.11, aa)));
    float d = abs(rad - R);

    float surge = 1.0 + uBoil;

    // Floor the core at the pixel footprint and give back the brightness that
    // widening it cost — the same light over a wider band, which is what a thin
    // bright line at a grazing angle actually does.
    float w0 = max(uWidth, 1e-3) * (1.0 + uBoil * 0.35);
    float w = max(w0, aa * 0.9);
    float conserve = w0 / w;

    // Core, then halo. The core is deliberately allowed to blow out — the
    // bloom pass is what turns it into the band on the reference sheet.
    float core = exp(-pow(d / w, 2.0)) * uCore * conserve;
    float halo = exp(-d / max(uHaloWidth, 1e-3)) * uHalo;
    // Inward only: the wash belongs to the pool, and spilling it outward makes
    // the footprint unreadable.
    float spill = smoothstep(R, R * 0.35, rad) * uSpill;

    // Energy running round the band.
    float chev = pow(0.5 + 0.5 * cos(ang * uChevrons - uTime * uScroll * TAU), 3.0);
    float ticks = pow(0.5 + 0.5 * cos(ang * uTicks), 24.0);
    float head = pow(0.5 + 0.5 * cos(ang - uTime * uSweepSpeed * TAU), 1.0 / max(uSweepWidth, 1e-3));

    float band = core * (1.0 - uChevronDepth + uChevronDepth * chev);
    band += core * ticks * 0.8;
    band += core * head * uSweep;

    float bright = (band + halo * (0.6 + 0.4 * chev)) * surge;
    vec3 color = mix(uColorRing, uColorCore, clamp(core * 0.8, 0.0, 1.0));
    color = color * bright + uColorRing * spill * surge * 0.6;

    float alpha = clamp(bright + spill, 0.0, 3.0) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    color *= uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;function Jt(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uQuadSize:{value:12},uRadius:{value:5},uWidth:{value:.09},uCore:{value:2.6},uHalo:{value:.8},uHaloWidth:{value:.45},uSpill:{value:.18},uWobble:{value:.02},uWobbleScale:{value:2.6},uChevrons:{value:34},uChevronDepth:{value:.3},uScroll:{value:.06},uSweep:{value:1.2},uSweepSpeed:{value:.22},uSweepWidth:{value:.12},uTicks:{value:6},uBoil:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uGlow:{value:1},uColorRing:{value:new p(.45,1,.12)},uColorCore:{value:new p(.92,1,.72)}}),vertexShader:Kt,fragmentShader:qt});return e.userData.sync=t=>{let n=w.acid,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uBoil.value=t.boil*n.boilDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uWidth.value=n.ringWidth,i.uCore.value=n.ringCore*t.gain*r.shaderIntensity,i.uHalo.value=n.ringHalo*t.gain,i.uHaloWidth.value=n.ringHaloWidth,i.uSpill.value=n.ringSpill,i.uWobble.value=n.ringWobble*r.noiseStrength,i.uWobbleScale.value=n.ringWobbleScale*r.noiseFrequency,i.uChevrons.value=n.ringChevrons,i.uChevronDepth.value=n.ringChevronDepth,i.uScroll.value=n.ringScroll,i.uSweep.value=n.ringSweep,i.uSweepSpeed.value=n.ringSweepSpeed,i.uSweepWidth.value=n.ringSweepWidth,i.uTicks.value=n.ringTicks,i.uOpacity.value=n.ringOpacity*r.opacity,i.uGlow.value=n.ringGlow*r.glow,i.uColorRing.value.copy(A(n.colorRing)),i.uColorCore.value.copy(A(n.colorRingCore))},e}var Yt=`
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vViewZ;

  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    // An upright tube of uniform radius: the outward direction *is* the normal.
    vNormalW = normalize(mat3(modelMatrix) * vec3(position.x, 0.0, position.z));
    vViewDir = cameraPosition - world.xyz;
    vec4 mv = viewMatrix * world;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Xt=`
  uniform float uTime;
  uniform float uGain;
  uniform float uFalloff;
  uniform float uFresnel;
  uniform float uStreaks;
  uniform float uStreakDepth;
  uniform float uStreakSpeed;
  uniform float uChevrons;
  uniform float uScroll;
  uniform float uBoil;
  uniform float uSoftFade;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uGlow;
  uniform vec3  uColorRing;
  uniform vec3  uColorCore;

  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vViewZ;

  ${N}
  ${P}

  #define TAU 6.28318530718

  void main() {
    float up = clamp(vUv.y, 0.0, 1.0);

    // Bright at the foot, gone by the crown.
    float body = pow(1.0 - up, uFalloff);

    // Vertical filaments licking up off the band, torn by their own noise so
    // the collar is not a gradient with stripes on it.
    float streak = snoise01(vec3(vUv.x * uStreaks, up * 2.2 - uTime * uStreakSpeed, uSeed));
    body *= 1.0 - uStreakDepth + uStreakDepth * streak;

    float chev = pow(0.5 + 0.5 * cos(vUv.x * TAU * uChevrons - uTime * uScroll * TAU), 3.0);
    body *= 0.7 + 0.3 * chev;

    // A sheet of light seen edge-on is where you look through the most of it.
    float rim = fresnelTerm(vViewDir, vNormalW, uFresnel, 1.0);
    float bright = body * (0.65 + rim * 0.9) * uGain * (1.0 + uBoil);

    // Pale only in the last centimetres, where it is genuinely the same light as
    // the ring. Carried further up it doubles the ring's white against the far
    // rim, and 16 streaks compressed into that grazing arc turn the pair into a
    // jagged bolt lying across the pool.
    vec3 color = mix(uColorRing, uColorCore, clamp(pow(1.0 - up, 6.0) * 0.55, 0.0, 1.0));

    float alpha = clamp(bright, 0.0, 2.0) * uFade * uOpacity;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= bright * uGlow * uGlobalGlow;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;function Zt(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uGain:{value:1.4},uFalloff:{value:2.2},uFresnel:{value:1.6},uStreaks:{value:26},uStreakDepth:{value:.55},uStreakSpeed:{value:1.1},uChevrons:{value:34},uScroll:{value:.06},uBoil:{value:0},uSoftFade:{value:.4},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uGlow:{value:1},uColorRing:{value:new p(.45,1,.12)},uColorCore:{value:new p(.92,1,.72)}}),vertexShader:Yt,fragmentShader:Xt});return e.userData.sync=t=>{let n=w.acid,r=w.global,i=e.uniforms;i.uBoil.value=t.boil*n.boilDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uGain.value=n.collarGain*t.gain*r.shaderIntensity,i.uFalloff.value=n.collarFalloff,i.uFresnel.value=n.collarFresnel*r.fresnel,i.uStreaks.value=n.collarStreaks,i.uStreakDepth.value=n.collarStreakDepth,i.uStreakSpeed.value=n.collarStreakSpeed*r.noiseSpeed,i.uChevrons.value=n.ringChevrons,i.uScroll.value=n.ringScroll,i.uSoftFade.value=n.collarSoftFade,i.uOpacity.value=n.collarOpacity*r.opacity,i.uGlow.value=n.ringGlow*r.glow,i.uColorRing.value.copy(A(n.colorRing)),i.uColorCore.value.copy(A(n.colorRingCore))},e}var Qt=`
  uniform float uWidth;
  uniform float uHeight;

  varying vec2 vUv;
  varying vec3 vWorld;

  void main() {
    vUv = uv;

    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * vec2(uWidth, uHeight);
    // World position for the noise, so the shimmer is welded to the floor and
    // does not slide when the camera moves.
    vWorld = (modelMatrix * vec4(position.x * uWidth, position.y * uHeight, 0.0, 1.0)).xyz;
    gl_Position = projectionMatrix * mv;
  }
`,$t=`
  uniform float uTime;
  uniform float uStrength;
  uniform float uScale;
  uniform float uSpeed;
  uniform float uFalloff;
  uniform float uSwirl;
  uniform float uBoil;
  uniform float uSeed;
  uniform float uShaderIntensity;

  varying vec2 vUv;
  varying vec3 vWorld;

  ${N}

  void main() {
    // Rolls as it rises: the sampling plane is turned by height, so the warp
    // shares the mist's vortex instead of running straight up past it.
    vec2 xz = rot2(vWorld.y * uSwirl + uTime * 0.15) * vWorld.xz;
    vec3 np = vec3(xz * uScale, vWorld.y * uScale * 0.45 - uTime * uSpeed + uSeed);
    float nx = snoise(np);
    float ny = snoise(np + vec3(19.3, 7.7, 31.1));

    vec2 c = (vUv - 0.5) * 2.0;
    // Strongest just off the floor and thinning with height, feathered at both
    // sides so the warp never shows a border.
    float mask = (1.0 - smoothstep(0.25, 1.0, abs(c.x)))
               * (1.0 - smoothstep(0.0, 1.0, pow(clamp(vUv.y, 0.0, 1.0), 1.0 / max(uFalloff, 0.05))));
    mask *= smoothstep(0.0, 0.08, vUv.y);

    float strength = uStrength * uShaderIntensity * mask * (1.0 + uBoil);
    if (strength < 0.002) discard;

    gl_FragColor = vec4(vec2(nx, ny) * 0.5 + 0.5, strength, mask);
  }
`;function en(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:I({uWidth:{value:8},uHeight:{value:5},uStrength:{value:1},uScale:{value:1.9},uSpeed:{value:1.1},uFalloff:{value:1.3},uSwirl:{value:.35},uBoil:{value:0},uSeed:{value:0}}),vertexShader:Qt,fragmentShader:$t});return e.userData.sync=t=>{let n=w.acid,r=w.global,i=e.uniforms;i.uWidth.value=t.width,i.uHeight.value=t.height,i.uStrength.value=t.strength*n.fumeStrength*r.distortion,i.uScale.value=n.fumeScale*r.noiseFrequency,i.uSpeed.value=n.fumeSpeed*r.noiseSpeed,i.uFalloff.value=n.fumeFalloff,i.uSwirl.value=n.fumeSwirl,i.uBoil.value=t.boil*n.boilDepth,i.uSeed.value=t.seed},e}var tn=Math.PI*2,nn=48,rn=1/Math.cos(Math.PI/nn),an=4,on=16,H={},U=new h,sn=new h,cn=new h;function ln(e){let t=Math.sin(e),n=Math.sin(e*1.6180339+1.31),r=Math.sin(e*2.4142136+4.07);return T((t+n*.72+r*.46)/2.18*.5+.5)}var un=class extends je{constructor(e){super(`acid`,e)}get handlesOwnHits(){return!0}createShaders(){this.poolGeometry=new C(1,1,1,1).rotateX(-Math.PI/2),this.poolMaterial=Vt(),this.pool=new s(this.poolGeometry,this.poolMaterial),this.pool.name=`AcidPool`,this.pool.layers.set(j.VFX),this.pool.renderOrder=5,this.pool.frustumCulled=!1,this.pool.visible=!1,this.group.add(this.pool),this.mistGeometry=new t(1,1,1,nn,1,!1).translate(0,.5,0),this.mistMaterial=Gt(),this.mist=new s(this.mistGeometry,this.mistMaterial),this.mist.name=`AcidMist`,this.mist.layers.set(j.VFX),this.mist.renderOrder=9,this.mist.frustumCulled=!1,this.mist.visible=!1,this.group.add(this.mist),this.ringGeometry=new C(1,1,1,1).rotateX(-Math.PI/2),this.ringMaterial=Jt(),this.ring=new s(this.ringGeometry,this.ringMaterial),this.ring.name=`AcidRing`,this.ring.layers.set(j.VFX),this.ring.renderOrder=14,this.ring.frustumCulled=!1,this.ring.visible=!1,this.group.add(this.ring),this.collarGeometry=new t(1,1,1,96,1,!0).translate(0,.5,0),this.collarMaterial=Zt(),this.collar=new s(this.collarGeometry,this.collarMaterial),this.collar.name=`AcidCollar`,this.collar.layers.set(j.VFX),this.collar.renderOrder=14,this.collar.frustumCulled=!1,this.collar.visible=!1,this.group.add(this.collar),this.fumeGeometry=new C(1,1,1,1),this.fumeMaterial=en(),this.fume=new s(this.fumeGeometry,this.fumeMaterial),this.fume.name=`AcidFume`,this.fume.layers.set(j.DISTORTION),this.fume.frustumCulled=!1,this.fume.visible=!1,this.group.add(this.fume),this._seed=0,this._bloomTime=0,this._markDistance=0,this._boilPhase=0,this._boilRaw=0,this._boil=0,this._poolState={radius:1,quadSize:1,grown:0,front:0,spent:1,boil:0,fade:1,seed:0},this._mistState={centre:new h,radius:1,height:1,boil:0,dissolve:0,fade:1,seed:0},this._ringState={radius:1,quadSize:1,gain:1,boil:0,fade:1,seed:0},this._collarState={gain:1,boil:0,fade:1,seed:0},this._fumeState={width:1,height:1,strength:0,boil:0,seed:0},this._melts=[];for(let e=0;e<on;e++)this._melts.push({dummy:null,time:0,eaten:0});this._meltCount=0,this._found=[],this._force={impulse:0,lift:0,spin:0}}createParticles(){let e=this.ctx.particles;this.bubbles=e.get(`acid.bubbles`,{capacity:1600,shape:L.BUBBLE,additive:!1,curl:!0,softFade:.3}),this.bubbles.uniforms.uDrag.value=1.4,this.bubbles.uniforms.uSizeIn.value=.05,this.bubbles.uniforms.uFadeIn.value=.06,this.bubbles.uniforms.uFadeOut.value=.94,this.motes=e.get(`acid.motes`,{capacity:4e3,shape:L.SOFT,additive:!0,curl:!0,softFade:.35}),this.motes.uniforms.uDrag.value=1.2,this.motes.uniforms.uEndSize.value=.2,this.motes.uniforms.uSizeIn.value=.04,this.motes.uniforms.uFadeIn.value=.06,this.motes.uniforms.uFadeOut.value=.4,this.fog=e.get(`acid.fog`,{capacity:2200,shape:L.SMOKE,additive:!1,curl:!0,softFade:1.1}),this.fog.uniforms.uDrag.value=1.8,this.fog.uniforms.uEndSize.value=3,this.fog.uniforms.uSizeIn.value=.14,this.fog.uniforms.uFadeIn.value=.2,this.fog.uniforms.uFadeOut.value=.3,this.splash=e.get(`acid.splash`,{capacity:2e3,shape:L.SOFT,additive:!1,softFade:.2}),this.splash.uniforms.uDrag.value=.5,this.splash.uniforms.uEndSize.value=.5,this.splash.uniforms.uSizeIn.value=.05,this.splash.uniforms.uFadeIn.value=.04,this.splash.uniforms.uFadeOut.value=.6,this.bubbleEmitter=new R,this.moteEmitter=new R,this.fogEmitter=new R,this.splashEmitter=new R,this.stainEmitter=new R,this.ringEmitter=new R}get impactDuration(){return Math.max(.05,w.acid.lifetime*w.global.lifetime)}get fadeDuration(){return Math.max(.05,w.acid.fadeTime)}lightShimmer(){let e=w.acid;return 1-e.lightBoil*.5+e.lightBoil*this._boil*1.4}get radius(){return Math.max(.05,w.acid.zoneRadius)}_handPoint(e){let t=w.acid;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_centrePoint(e){return this.pointAt(1,e).setY(0)}_frontPoint(e){let t=this.phase===M.TRAVEL?this.u:1;return this.pointAt(t,e).setY(.1)}_grownAmount(){let e=Math.max(.01,w.acid.bloomTime);return this.radius*k.outQuint(T(this._bloomTime/(e*.8)))}_riseAmount(){let e=w.acid,t=Math.max(.01,e.bloomTime);return k.outCubic(T(this._bloomTime/(t*1.6)))**+Math.max(.05,e.riseCurve)}get mistHeight(){return Math.max(.05,w.acid.mistHeight*this._riseAmount())}onSpawn(){this._releaseMelts(),this.bubbleEmitter.reset(),this.moteEmitter.reset(),this.fogEmitter.reset(),this.splashEmitter.reset(),this.stainEmitter.reset(),this.ringEmitter.reset(),this._markDistance=0,this._bloomTime=0,this._boilPhase=Math.random()*40,this._boilRaw=0,this._boil=0,this._seed=Math.random()*100,this._sync(1,0),this._muzzleFx()}_sync(e,t){let n=w.acid,r=w.global,i=this.phase===M.TRAVEL;this._centrePoint(U);let a=U.x,o=U.z,s=this.radius,c=i?0:this._riseAmount(),l=this._boil*T(e),u=this._poolState;u.radius=s,u.quadSize=(s+n.poolBoundary+1.4)*2,u.grown=i?0:this._grownAmount(),u.front=i?0:1-T(this._bloomTime/Math.max(.01,n.bloomTime*.8)),u.spent=1-n.poolSpend*k.inQuad(T(t)),u.boil=l,u.fade=i?0:e,u.seed=this._seed,this.poolMaterial.userData.sync(u),this.pool.visible=!i,this.pool.position.set(a,n.poolHeight,o),this.pool.scale.set(u.quadSize,1,u.quadSize);let d=this._mistState;d.centre.set(a,0,o),d.radius=s,d.height=Math.max(.05,n.mistHeight*c),d.boil=l,d.dissolve=k.inQuad(T(t)),d.fade=e,d.seed=this._seed,this.mistMaterial.userData.sync(d);let f=s*(1+Math.max(0,n.mistFlare)+Math.max(0,n.mistSkirt))*rn;this.mist.visible=!i&&c>.001,this.mist.position.set(a,0,o),this.mist.scale.set(f,d.height,f);let p=s+n.ringInset,m=i?0:k.outCubic(T(this._bloomTime/Math.max(.01,n.bloomTime*.5))),h=this._ringState;h.radius=p,h.quadSize=(p+n.ringHaloWidth*3+1)*2,h.gain=m,h.boil=l,h.fade=e,h.seed=this._seed,this.ringMaterial.userData.sync(h),this.ring.visible=!i&&m>.001,this.ring.position.set(a,n.ringHeight,o),this.ring.scale.set(h.quadSize,1,h.quadSize);let g=this._collarState;g.gain=m,g.boil=l,g.fade=e,g.seed=this._seed,this.collarMaterial.userData.sync(g);let _=Math.max(.02,n.collarHeight*m);this.collar.visible=this.ring.visible&&n.collarGain>.001,this.collar.position.set(a,n.ringHeight,o),this.collar.scale.set(p,_,p);let v=this._fumeState;v.width=s*2*n.fumeWidth,v.height=Math.max(.2,n.mistHeight*n.fumeHeight*Math.max(c,.25)),v.strength=i?0:e,v.boil=l,v.seed=this._seed,this.fumeMaterial.userData.sync(v),this.fume.visible=!i,this.fume.position.set(a,v.height*.5,o),this.bubbles.setGradient(A(n.colorBubbleA),A(n.colorBubbleB),A(n.colorBubbleC),A(n.colorBubbleD)),this.bubbles.uniforms.uGravity.value.set(0,n.bubbleRise,0),this.bubbles.uniforms.uSizeScale.value=n.bubbleSize*r.particleSize*7,this.bubbles.uniforms.uLifeScale.value=n.bubbleLifetime*.5*r.particleLifetime,this.bubbles.uniforms.uSpeedScale.value=r.particleSpeed,this.bubbles.uniforms.uOpacity.value=n.bubbleOpacity*r.opacity,this.bubbles.uniforms.uEndSize.value=n.bubbleGrow,this.bubbles.uniforms.uGlow.value=1*r.glow,this.bubbles.uniforms.uTurbulence.value=n.bubbleTurbulence*r.turbulence,this.motes.setGradient(A(n.colorMoteA),A(n.colorMoteB),A(n.colorMoteC),A(n.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,n.moteRise,0),this.motes.uniforms.uSizeScale.value=n.moteSize*r.particleSize*7,this.motes.uniforms.uLifeScale.value=n.moteLifetime*.5*r.particleLifetime,this.motes.uniforms.uSpeedScale.value=r.particleSpeed,this.motes.uniforms.uOpacity.value=r.opacity,this.motes.uniforms.uGlow.value=1.4*r.glow,this.motes.uniforms.uTurbulence.value=n.moteTurbulence*r.turbulence,this.fog.setGradient(A(n.colorFogA),A(n.colorFogB),A(n.colorFogC),A(n.colorFogD)),this.fog.uniforms.uGravity.value.set(0,n.fogRise,0),this.fog.uniforms.uSizeScale.value=n.fogSize*r.particleSize,this.fog.uniforms.uLifeScale.value=n.fogLifetime*.5*r.particleLifetime,this.fog.uniforms.uSpeedScale.value=n.fogSpeed*r.particleSpeed,this.fog.uniforms.uOpacity.value=n.fogOpacity*r.opacity,this.fog.uniforms.uTurbulence.value=.45*r.turbulence,this.splash.setGradient(A(n.colorSplashA),A(n.colorSplashB),A(n.colorSplashC),A(n.colorSplashD)),this.splash.uniforms.uGravity.value.set(0,n.splashGravity,0),this.splash.uniforms.uSizeScale.value=n.splashSize*r.particleSize*7,this.splash.uniforms.uLifeScale.value=n.splashLifetime*.5*r.particleLifetime,this.splash.uniforms.uSpeedScale.value=r.particleSpeed,this.splash.uniforms.uOpacity.value=n.splashOpacity*r.opacity,this.splash.uniforms.uGlow.value=.5*r.glow}_muzzleFx(){let e=w.acid,t=w.global;this._handPoint(U),this.ctx.bursts.spawn(gt.WATER,U,{radius:e.muzzleSize*.25,endRadius:e.muzzleSize*t.explosionIntensity,life:.3,intensity:e.muzzleIntensity,opacity:.8,fresnel:1.5,displace:.55,colorA:A(e.colorBurstC),colorB:A(e.colorBurstA),colorC:A(e.colorBurstB)}),H.position=U,H.radius=.16,H.direction=cn.copy(this.direction),H.speed=e.moteSpeed*2.6,H.speedVariance=.8,H.spread=.7,H.inherit=null,H.anchor=null,H.size=.12,H.sizeVariance=.7,H.life=e.moteLifetime*.7,H.lifeVariance=.5,H.spin=0,H.tint=null,H.time=F.uTime.value,this.motes.emit(Math.round(26*t.particleCount),H),this.ctx.flash.trigger(A(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.5*t.explosionIntensity}_creepFx(e){let t=w.acid,n=w.global,r=F.uTime.value,i=Math.round(this.moteEmitter.tick(e,t.moteRate*.4)*n.particleCount);if(i>0){H.direction=cn.copy(this.direction).multiplyScalar(.3).setY(1).normalize(),H.speed=t.moteSpeed*1.2,H.speedVariance=.8,H.spread=.9,H.inherit=null,H.anchor=null,H.size=.1,H.sizeVariance=.7,H.life=t.moteLifetime*.6,H.lifeVariance=.5,H.spin=0,H.tint=null,H.time=r;let e=i,n=Math.ceil(i/Math.min(i,an));for(;e>0;)this.pointAt(D(.15,1)*this.u,U).setY(.08),H.position=U,H.radius=.28,this.motes.emit(Math.min(n,e),H),e-=n}let a=1/Math.max(.05,t.trailRate);for(;this.front-this._markDistance>=a;){this._markDistance+=a;let e=T(this._markDistance/this.length);this.pointAt(e,U),U.x+=this.side.x*D(-.5,.5),U.z+=this.side.z*D(-.5,.5),this.ctx.decals.spawn(z.SCORCH,U,{radius:t.stainRadius*D(.6,1.1),life:t.stainLife*.6,intensity:t.stainIntensity*.8,colorA:A(t.colorStain),colorB:A(t.colorStainEdge),height:.026})}}_auraFx(e,t){let n=w.acid,r=w.global,i=F.uTime.value;this._centrePoint(U);let a=U.x,o=U.z,s=this.radius,c=1+this._boil*n.boilDepth,l=Math.round(this.bubbleEmitter.tick(e,n.bubbleRate*t*c)*r.particleCount);if(l>0){let e=Math.random()*tn,t=s*(1-n.bubbleInset)*Math.sqrt(Math.random());U.set(a+Math.cos(e)*t,D(.02,.2),o+Math.sin(e)*t),H.position=U,H.radius=.3,H.direction=cn.set(0,1,0),H.speed=n.bubbleSpeed,H.speedVariance=.6,H.spread=.35,H.inherit=null,H.anchor=null,H.size=.14,H.sizeVariance=.65,H.life=n.bubbleLifetime,H.lifeVariance=.45,H.spin=0,H.tint=null,H.time=i,this.bubbles.emit(l,H)}let u=Math.round(this.moteEmitter.tick(e,n.moteRate*t*c)*r.particleCount);if(u>0){H.direction=cn.set(0,1,0),H.speed=n.moteSpeed,H.speedVariance=.75,H.spread=.55,H.inherit=null,H.anchor=null,H.size=.09,H.sizeVariance=.7,H.life=n.moteLifetime,H.lifeVariance=.5,H.spin=0,H.tint=null,H.time=i;let e=Math.ceil(u/Math.min(u,an));for(;u>0;){let t=Math.random()*tn,n=s*Math.sqrt(Math.random());U.set(a+Math.cos(t)*n,D(.02,.28),o+Math.sin(t)*n),H.position=U,H.radius=.2,this.motes.emit(Math.min(e,u),H),u-=e}}let d=Math.round(this.fogEmitter.tick(e,n.fogRate*t)*r.particleCount);if(d>0){let e=Math.random()*tn,t=s*D(.55,1.05);U.set(a+Math.cos(e)*t,.12,o+Math.sin(e)*t),H.position=U,H.radius=s*.18,H.direction=cn.set(Math.cos(e)*n.fogSpread,.35,Math.sin(e)*n.fogSpread).normalize(),H.speed=n.fogSpeed,H.speedVariance=.7,H.spread=.8,H.size=.8,H.sizeVariance=.5,H.life=n.fogLifetime,H.lifeVariance=.4,H.spin=.35,H.time=i,this.fog.emit(d,H)}let f=Math.round(this.splashEmitter.tick(e,n.splashRate*t*c)*r.particleCount);if(f>0){let e=Math.random()*tn,t=s*Math.sqrt(Math.random())*.9;U.set(a+Math.cos(e)*t,.1,o+Math.sin(e)*t),H.position=U,H.radius=.2,H.direction=cn.set(Math.cos(e)*.35,1,Math.sin(e)*.35).normalize(),H.speed=n.splashSpeed,H.speedVariance=.8,H.spread=.55,H.size=.1,H.sizeVariance=.75,H.life=n.splashLifetime,H.lifeVariance=.5,H.spin=0,H.time=i,this.splash.emit(f,H)}let p=this.stainEmitter.tick(e,n.stainRate*t);for(let e=0;e<p;e++){let e=Math.random()*tn,t=s*Math.sqrt(Math.random())*1.05;U.set(a+Math.cos(e)*t,0,o+Math.sin(e)*t),this.ctx.decals.spawn(z.SCORCH,U,{radius:n.stainRadius*D(.55,1.2),life:n.stainLife,intensity:n.stainIntensity,colorA:A(n.colorStain),colorB:A(n.colorStainEdge),height:.03})}let m=this.ringEmitter.tick(e,n.ringRate*t);for(let e=0;e<m;e++)this._centrePoint(U),this.ctx.decals.spawn(z.SHOCKWAVE,U,{radius:s*1.15,life:.9,width:.065,intensity:.45,colorA:A(n.colorShockA),colorB:A(n.colorShockB)})}_goutFx(e){let t=w.acid,n=w.global,r=F.uTime.value;this._centrePoint(U);let i=U.x,a=U.z,o=this.radius,s=Math.round(t.goutBubbles*e*n.particleCount);s>0&&(H.position=U.set(i,.08,a),H.radius=o*.8,H.direction=cn.set(0,1,0),H.speed=t.bubbleSpeed*t.goutLift,H.speedVariance=.7,H.spread=.3,H.inherit=null,H.anchor=null,H.size=.16,H.sizeVariance=.7,H.life=t.bubbleLifetime*1.15,H.lifeVariance=.45,H.spin=0,H.tint=null,H.time=r,this.bubbles.emit(s,H));let c=Math.round(t.goutMotes*e*n.particleCount);c>0&&(H.position=U.set(i,.06,a),H.radius=o*.85,H.speed=t.moteSpeed*t.goutLift,H.spread=.45,H.size=.12,H.life=t.moteLifetime*1.2,this.motes.emit(c,H)),t.goutRing>.001&&(this._centrePoint(U),this.ctx.decals.spawn(z.SHOCKWAVE,U,{radius:o*1.2,life:.6,width:.06,intensity:t.goutRing*e,colorA:A(t.colorShockA),colorB:A(t.colorShockB)})),this.ctx.shake.add(t.goutShake*e*n.explosionIntensity,3.2,24),this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.2*e)}_advanceBoil(e,t,n){let r=w.acid;this._boilPhase+=e*Math.max(0,r.boilRate);let i=ln(this._boilPhase)**+Math.max(.05,r.boilSharp);this._boilRaw<r.boilThreshold&&i>=r.boilThreshold&&n<.8&&e>0&&this._goutFx(t),this._boilRaw=i,this._boil=i*(1-n*.7)}_melt(e,t){let n=w.acid.melt,r=this.ctx.dummies;if(!n.enabled||!r?.findBodies)return;this._centrePoint(sn);let i=this.radius*Math.max(.05,n.reach),a=r.findBodies(sn.x,sn.z,i,this._found);this._force.impulse=n.impulse,this._force.lift=n.lift,this._force.spin=n.spin;for(let e of a){if(this._meltCount>=on)break;if(this._meltOf(e))continue;if(e.alive){let t=e.position;if(cn.set(t.x-sn.x,0,t.z-sn.z),cn.lengthSq()<1e-6?cn.copy(this.direction):cn.normalize(),!e.kill(cn.x,cn.z,this._force))continue}else if(!e.bodyPoint(U))continue;let t=this._melts[this._meltCount++];t.dummy=e,t.time=0,t.eaten=0}let o=Math.max(0,1-n.boil+n.boil*this._boil*1.8),s=Math.max(0,n.rate)*o*T(t);for(let t=this._meltCount-1;t>=0;t--){let r=this._melts[t],i=r.dummy;if(!i||i.finished||i.alive){this._dropMelt(t);continue}r.time+=e,i.corrode(T(r.time*Math.max(0,n.stain)),n.look),!(r.time<n.onset)&&(r.eaten=Math.min(1,r.eaten+s*e),i.consume(r.eaten),r.eaten>=1&&this._dropMelt(t))}}_meltOf(e){for(let t=0;t<this._meltCount;t++)if(this._melts[t].dummy===e)return this._melts[t];return null}_dropMelt(e){let t=this._meltCount-1,n=this._melts[e];n.dummy=null,n.time=0,n.eaten=0,this._melts[e]=this._melts[t],this._melts[t]=n,this._meltCount=t}_releaseMelts(){for(let e=0;e<this._meltCount;e++){let t=this._melts[e];t.dummy=null,t.time=0,t.eaten=0}this._meltCount=0}onTravel(e){this._sync(1,0),this._frontPoint(this.position),this.position.y+=.3,this._creepFx(e),this.ctx.shake.rumble(w.acid.rumble*w.global.cameraShake,e)}onImpact(){let e=w.acid,t=w.global,n=F.uTime.value;this._bloomTime=0;let r=this._centrePoint(sn);this.ctx.bursts.spawn(gt.WATER,r,{radius:e.burstSize*.22,endRadius:e.burstSize*t.explosionIntensity,life:.4,intensity:e.burstIntensity,opacity:.35,fresnel:2.6,displace:.45,squash:.55,colorA:A(e.colorBurstA),colorB:A(e.colorBurstB),colorC:A(e.colorBurstC)}),this.ctx.decals.spawn(z.SHOCKWAVE,r,{radius:e.shockRadius*t.explosionIntensity,life:.75,width:.055,intensity:1,colorA:A(e.colorShockA),colorB:A(e.colorShockB)}),this.ctx.decals.spawn(z.SCORCH,r,{radius:e.etchRadius,life:e.etchLife,intensity:e.etchIntensity,colorA:A(e.colorEtch),colorB:A(e.colorStain),height:.013}),H.position=r,H.radius=this.radius*.55,H.direction=cn.set(0,1,0),H.speed=e.moteSpeed*2.4,H.speedVariance=.9,H.spread=.9,H.inherit=null,H.anchor=null,H.size=.13,H.sizeVariance=.85,H.life=e.moteLifetime*1.4,H.lifeVariance=.6,H.spin=0,H.tint=null,H.time=n,this.motes.emit(Math.round(e.bloomMotes*t.particleCount),H),H.radius=this.radius*.7,H.speed=e.bubbleSpeed*2.2,H.spread=.5,H.size=.18,H.life=e.bubbleLifetime*1.2,this.bubbles.emit(Math.round(e.bloomBubbles*t.particleCount),H),H.radius=this.radius*.5,H.speed=e.splashSpeed*1.8,H.spread=.85,H.size=.12,H.life=e.splashLifetime*1.3,this.splash.emit(Math.round(e.bloomSplash*t.particleCount),H),H.radius=this.radius*.65,H.speed=e.fogSpeed*3,H.spread=1,H.size=1.4,H.life=e.fogLifetime*1.15,H.spin=.4,this.fog.emit(Math.round(52*t.particleCount),H),this.ctx.shake.add(e.bloomShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),20),this.ctx.flash.trigger(A(e.colorFlash),e.bloomFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.3*t.explosionIntensity}onFade(e,t){let n=w.acid;this._bloomTime+=e;let r=t<=1?0:T(t-1),i=1-k.inQuad(r);this._advanceBoil(e,i,r),this._sync(i,r),this._centrePoint(this.position),this.position.y=Math.max(.25,this.mistHeight*T(n.lightHeight)),this._auraFx(e,i*(t<=1?1:.3)),this._melt(e,i),this.ctx.shake.rumble(n.holdShake*i*w.global.cameraShake,e)}onDestroy(){this._releaseMelts(),this.pool.visible=!1,this.mist.visible=!1,this.ring.visible=!1,this.collar.visible=!1,this.fume.visible=!1,this.poolMaterial.uniforms.uFade.value=0,this.mistMaterial.uniforms.uFade.value=0,this.ringMaterial.uniforms.uFade.value=0,this.collarMaterial.uniforms.uFade.value=0}dispose(){this.poolGeometry.dispose(),this.mistGeometry.dispose(),this.ringGeometry.dispose(),this.collarGeometry.dispose(),this.fumeGeometry.dispose(),this.poolMaterial.dispose(),this.mistMaterial.dispose(),this.ringMaterial.dispose(),this.collarMaterial.dispose(),this.fumeMaterial.dispose(),super.dispose()}},dn=new l(new h,1e4);function fn(e,t,n,r=!1){let i=new Float32Array(e*t*3),a=0;for(let r=0;r<e;r++)for(let e=0;e<t;e++){let[t,o]=n(r,e);i[a++]=t,i[a++]=o,i[a++]=0}let o=(e-1)*(t-1),s=new Uint16Array(o*6),c=0;for(let n=0;n<e-1;n++)for(let e=0;e<t-1;e++){let i=n*t+e,a=i+t;r?(s[c++]=i,s[c++]=i+1,s[c++]=a,s[c++]=a,s[c++]=i+1,s[c++]=a+1):(s[c++]=i,s[c++]=a,s[c++]=i+1,s[c++]=a,s[c++]=a+1,s[c++]=i+1)}return{positions:i,indices:s}}function pn(e,t,n){let r=new ce;r.setAttribute(`position`,new b(e.positions,3)),r.setIndex(new b(e.indices,1));let i=new Float32Array(t);for(let e=0;e<t;e++)i[e]=e;return r.setAttribute(n,new S(i,1)),r.instanceCount=t,r.boundingSphere=dn,r}function mn({vines:e=14,nodes:t=56,sides:n=9}={}){let r=Math.max(2,Math.round(t)),i=Math.max(3,Math.round(n));return pn(fn(r,i+1,(e,t)=>[e/(r-1),t/i]),Math.max(1,Math.round(e)),`aVine`)}function hn({leaves:e=220,along:t=7,across:n=5}={}){let r=Math.max(2,Math.round(t)),i=Math.max(2,Math.round(n));return pn(fn(r,i,(e,t)=>[e/(r-1),t/(i-1)*2-1]),Math.max(1,Math.round(e)),`aLeaf`)}function gn({petals:e=48,along:t=11,across:n=7}={}){let r=Math.max(2,Math.round(t)),i=Math.max(2,Math.round(n));return pn(fn(r,i,(e,t)=>[e/(r-1),t/(i-1)*2-1]),Math.max(1,Math.round(e)),`aPetal`)}function _n({lances:e=6,nodes:t=40,sides:n=12}={}){let r=Math.max(2,Math.round(t)),i=Math.max(3,Math.round(n));return pn(fn(r,i+1,(e,t)=>[e/(r-1),t/i]),Math.max(1,Math.round(e)),`aLance`)}function vn(e,t,n=null){let r=e.onBeforeCompile;e.onBeforeCompile=function(e,n){r&&r.call(this,e,n),t.call(this,e,n)};let i=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=function(){return`${i()}|${n??t.toString()}`},e}function yn(){return{uTime:F.uTime,uCentre:{value:new h},uSeed:{value:0},uGrow:{value:0},uStagger:{value:.35},uWither:{value:0},uCount:{value:12},uRadius:{value:4},uSeat:{value:.72},uSpread:{value:.7},uHeight:{value:3.4},uHeightJitter:{value:.4},uRise:{value:.78},uBelly:{value:.34},uLean:{value:.24},uTwist:{value:.34},uCurlAt:{value:.68},uCurlTurns:{value:.55},uCurlPinch:{value:.45},uCurlLift:{value:.12},uWander:{value:.5},uWanderScale:{value:2.2},uSway:{value:.09},uSwaySpeed:{value:.8},uThick:{value:.115},uTaper:{value:.22},uKnots:{value:.3},uKnotScale:{value:9}}}function bn(e,t){let n=w.growth,r=w.global;e.uCentre.value.copy(t.centre),e.uSeed.value=t.seed,e.uGrow.value=t.grow,e.uWither.value=t.wither,e.uCount.value=Math.max(1,Math.round(n.vines)),e.uRadius.value=Math.max(.05,n.zoneRadius),e.uSeat.value=n.vineSeat,e.uSpread.value=n.vineSpread*r.randomness,e.uHeight.value=n.vineHeight,e.uHeightJitter.value=n.vineHeightJitter*r.randomness,e.uRise.value=n.vineRise,e.uBelly.value=n.vineBelly,e.uLean.value=n.vineLean,e.uTwist.value=n.vineTwist,e.uCurlAt.value=n.vineCurlAt,e.uCurlTurns.value=n.vineCurlTurns,e.uCurlPinch.value=n.vineCurlPinch,e.uCurlLift.value=n.vineCurlLift,e.uWander.value=n.vineWander*r.noiseStrength,e.uWanderScale.value=n.vineWanderScale*r.noiseFrequency,e.uSway.value=n.vineSway,e.uSwaySpeed.value=n.vineSwaySpeed*r.noiseSpeed,e.uThick.value=n.vineThick,e.uTaper.value=n.vineTaper,e.uKnots.value=n.vineKnots*r.randomness,e.uKnotScale.value=n.vineKnotScale*r.noiseFrequency,e.uStagger.value=n.vineStagger}var xn=`
  #ifndef GROWTH_PATH_INCLUDED
  #define GROWTH_PATH_INCLUDED

  #define GTAU 6.283185307179586
  #define GPI  3.141592653589793

  uniform float uTime;
  uniform vec3  uCentre;
  uniform float uSeed;
  uniform float uGrow;
  uniform float uStagger;
  uniform float uWither;

  uniform float uCount;
  uniform float uRadius;
  uniform float uSeat;
  uniform float uSpread;
  uniform float uHeight;
  uniform float uHeightJitter;
  uniform float uRise;
  uniform float uBelly;
  uniform float uLean;
  uniform float uTwist;
  uniform float uCurlAt;
  uniform float uCurlTurns;
  uniform float uCurlPinch;
  uniform float uCurlLift;
  uniform float uWander;
  uniform float uWanderScale;
  uniform float uSway;
  uniform float uSwaySpeed;
  uniform float uThick;
  uniform float uTaper;
  uniform float uKnots;
  uniform float uKnotScale;

  /**
   * One tendril's dice: bearing scatter, height, handedness, phase.
   *
   * Four hashes of the instance index and the cast's seed, and they are the
   * whole of a stem's identity — which is why re-seeding a cast reshuffles the
   * nest without touching a single control.
   */
  vec4 vineDice(float vine) {
    return vec4(
      hash11(vine * 7.13 + uSeed * 3.11),
      hash11(vine * 3.71 + uSeed * 5.77 + 11.3),
      hash11(vine * 11.9 + uSeed * 2.33 + 27.1),
      hash11(vine * 5.17 + uSeed * 9.71 + 41.9)
    );
  }

  /**
   * How far *this* stem has grown, 0..1.
   *
   * The nest has to come up ragged. Fourteen tendrils that leave the floor on
   * the same frame and stop on the same frame read as one object opening, which
   * is exactly what a summon must not look like — so each lags the first by up
   * to 'uStagger' of the whole climb and then runs its remainder faster.
   */
  float vineGrowth(float vine) {
    float lag = clamp(vineDice(vine).w * uStagger, 0.0, 0.85);
    return clamp((uGrow - lag) / max(1.0 - lag, 1e-3), 0.0, 1.0);
  }

  /** A point on a tendril's centre line. 't' is 0 at the foot, 1 at the tip. */
  vec3 vinePoint(float vine, float t) {
    vec4 d = vineDice(vine);
    float u = clamp(t, 0.0, 1.0);

    float bearing = ((vine + (d.x - 0.5) * uSpread) / max(uCount, 1.0)) * GTAU;
    float hand = d.z < 0.5 ? -1.0 : 1.0;

    float foot = uRadius * uSeat * (0.75 + 0.5 * d.y);
    float height = uHeight * (1.0 - uHeightJitter * 0.5 + uHeightJitter * d.y);

    // How far out the stem is at this height: planted out at the ring, bowed
    // past it at the waist, drawn back in under the bloom. The bow is what
    // makes the nest read as a *cage* rather than as a cone of sticks.
    float radial = mix(foot, foot * uLean, smoothstep(0.0, 1.0, u));
    radial += foot * uBelly * sin(u * GPI);

    float twist = bearing + hand * uTwist * u * GTAU;

    // The tip curls, and that one term is what says "grown" instead of
    // "extruded": the last stretch spirals inward and lifts as it tightens.
    float c = smoothstep(uCurlAt, 1.0, u);
    twist += hand * uCurlTurns * c * c * GTAU;
    radial *= mix(1.0, uCurlPinch, c);

    float y = height * pow(u, max(uRise, 0.05)) + height * uCurlLift * c;
    vec3 p = uCentre + vec3(cos(twist) * radial, y, sin(twist) * radial);

    // Wander (baked into the stem) and sway (alive), both weighted up the stem
    // so the foot stays planted in the floor and only the tip moves.
    float phase = d.w * 31.7;
    p.x += snoise(vec3(u * uWanderScale, phase, uSeed)) * uWander * u;
    p.z += snoise(vec3(u * uWanderScale + 17.1, phase, uSeed + 5.3)) * uWander * u;
    p.x += sin(uTime * uSwaySpeed + phase) * uSway * u * u;
    p.z += sin(uTime * uSwaySpeed * 0.73 + phase * 1.7) * uSway * u * u;

    return p;
  }

  /**
   * Half-width of the stem at t, metres.
   *
   * 'grow' is the stem's own front: the taper that draws a finished tendril to
   * a point at its tip has to follow the front while it is still climbing, or a
   * half-grown stem ends in a flat disc hanging in the air.
   */
  float vineRadius(float vine, float t, float grow) {
    vec4 d = vineDice(vine);
    float u = clamp(t, 0.0, 1.0);

    float r = uThick * (0.72 + 0.56 * d.y) * mix(1.0, uTaper, pow(u, 0.75));
    // Knots. A stem is not a machined rod, and the lumps are most of what sells
    // the wood at the silhouette.
    r *= 1.0 + uKnots * snoise(vec3(u * uKnotScale, d.w * 19.0, uSeed));
    // Written forwards (edge0 < edge1) rather than as a reversed smoothstep:
    // the spec leaves reversed edges undefined, and this one is evaluated with
    // 'grow' at zero on the frame before a cast starts.
    r *= 1.0 - smoothstep(grow - 0.07, grow, u);
    return max(r, 1e-5);
  }

  /**
   * The stem's local frame at t.
   *
   * The reference axis is the stem's own outward radial, taken from the point
   * itself — a smooth function of t by construction. That matters more than it
   * looks: the usual trick (cross the tangent with world up, swap axes near the
   * poles) *flips* somewhere up a tendril that passes through vertical, and a
   * frame that flips between two rows of a tube twists every quad between them
   * into a bow tie.
   */
  void vineFrame(float vine, float t, vec3 here, out vec3 tangent, out vec3 n1, out vec3 n2) {
    float step_ = 0.012;
    float ahead = t + step_;
    float flip = 1.0;
    if (ahead > 1.0) { ahead = t - step_; flip = -1.0; }

    tangent = (vinePoint(vine, ahead) - here) * flip;
    tangent = dot(tangent, tangent) > 1e-12 ? normalize(tangent) : vec3(0.0, 1.0, 0.0);

    vec3 outward = here - vec3(uCentre.x, here.y, uCentre.z);
    if (dot(outward, outward) < 1e-8) outward = vec3(1.0, 0.0, 0.0);
    outward = normalize(outward);

    n2 = cross(tangent, outward);
    if (dot(n2, n2) < 1e-10) n2 = cross(tangent, vec3(0.0, 0.0, 1.0));
    n2 = normalize(n2);
    n1 = normalize(cross(n2, tangent));
  }

  #endif
`,Sn=`
  attribute float aVine;
  varying vec3  vGrowthWorld;
  varying vec3  vGrowthNormal;
  varying float vGrowthT;
  varying float vGrowthFront;
  varying float vGrowthSeed;
  varying float vGrowthAngle;
  vec3 gPosition;
  vec3 gNormal;

  void growthVertex() {
    float vine = aVine;
    float grow = vineGrowth(vine);
    // The tube is drawn in the *grown* part of the stem, so the whole buffer
    // compresses into it: a tendril extends rather than fading in, and it keeps
    // every one of its samples while it does.
    float t = position.x * grow;

    vec3 here = vinePoint(vine, t);
    vec3 tangent, n1, n2;
    vineFrame(vine, t, here, tangent, n1, n2);

    float angle = position.y * GTAU;
    gNormal = n1 * cos(angle) + n2 * sin(angle);
    gPosition = here + gNormal * vineRadius(vine, t, grow);

    vGrowthWorld = gPosition;
    vGrowthNormal = gNormal;
    vGrowthT = t;
    vGrowthFront = grow;
    vGrowthSeed = vineDice(vine).w;
    vGrowthAngle = position.y;
  }
`,Cn=`
  uniform vec3  uColorBark;
  uniform vec3  uColorBarkLight;
  uniform vec3  uColorSeam;
  uniform vec3  uColorSeamCore;
  uniform vec3  uColorFront;
  uniform vec3  uColorWither;
  uniform float uBarkScale;
  uniform float uBarkContrast;
  uniform float uFibre;
  uniform float uFibreBands;
  uniform float uFibreScale;
  uniform float uSeamWidth;
  uniform float uSeamBands;
  uniform float uSeamScale;
  uniform float uSeamFlow;
  uniform float uSeamGlow;
  uniform float uSapPulse;
  uniform float uSapSpeed;
  uniform float uSapWidth;
  uniform float uFrontGlow;
  uniform float uFrontWidth;
  uniform float uRimGlow;
  uniform float uRimPower;
  uniform float uWither;
  uniform float uWitherRise;
  uniform float uWitherScale;
  uniform float uWitherEdge;
  uniform float uGlow;
  varying vec3  vGrowthWorld;
  varying vec3  vGrowthNormal;
  varying float vGrowthT;
  varying float vGrowthFront;
  varying float vGrowthSeed;
  varying float vGrowthAngle;
`,wn=`
  float growthWither(vec3 world, float t, float seed, out float edge) {
    edge = 0.0;
    if (uWither <= 0.0) return 1.0;
    float n = fbm3(world * uWitherScale + seed * 37.0) * 0.5 + 0.5;
    float keep = mix(n, 1.0 - t, clamp(uWitherRise, 0.0, 1.0));
    edge = 1.0 - smoothstep(0.0, max(uWitherEdge, 1e-3), keep - uWither);
    return keep - uWither;
  }
`;function Tn(){return`
    {
      vec3  N = normalize(vGrowthNormal);
      vec3  V = normalize(vViewPosition);
      // Absolute rather than clamped: on a closed tube seen edge-on the far
      // wall is still wood, and clamping paints it flat black.
      float ndv = abs(dot(N, V));

      /* ---- the wood ---- */
      float grain = fbm3(vGrowthWorld * uBarkScale + vGrowthSeed * 23.0) * 0.5 + 0.5;
      grain = clamp((grain - 0.5) * uBarkContrast + 0.5, 0.0, 1.0);
      // Fibres, in the stem's own frame so they run the length of it.
      float fib = ridged(vec3(vGrowthAngle * uFibreBands, vGrowthT * uFibreScale, vGrowthSeed * 7.0), 4);
      fib = clamp(fib * 0.55, 0.0, 1.0);

      vec3 bark = mix(uColorBark, uColorBarkLight, grain);
      bark *= mix(1.0 - uFibre * 0.6, 1.0 + uFibre * 0.25, fib);
      // Cheap curvature: the far side of a round stem is in its own shadow long
      // before the sun stops reaching it.
      bark *= mix(0.55, 1.1, ndv);
      // Charred back along the burn. Wood that is being eaten away goes *dark*
      // first and glows second; adding light without taking the albedo out
      // bleaches the stump instead of burning it, which reads as bone.
      bark *= mix(1.0, 0.18, clamp(witherEdge, 0.0, 1.0));
      diffuseColor.rgb *= bark;

      /* ---- what is running inside it ---- */
      float f = fbm3(vec3(
        vGrowthAngle * uSeamBands,
        vGrowthT * uSeamScale - uTime * uSeamFlow,
        vGrowthSeed * 13.0
      ));
      float d = abs(f);
      float seam = 1.0 - smoothstep(uSeamWidth * 0.35, uSeamWidth, d);
      float core = 1.0 - smoothstep(0.0, uSeamWidth * 0.35, d);

      // Sap: a bright band climbing the stem, on its own phase per tendril, so
      // the nest pulses out of step with itself instead of flashing as one.
      float wave = fract(uTime * uSapSpeed + vGrowthSeed);
      float sap = exp(-pow((vGrowthT - wave) / max(uSapWidth, 1e-3), 2.0)) * uSapPulse;

      vec3 glow = mix(uColorSeam, uColorSeamCore, clamp(core, 0.0, 1.0));
      glow *= seam * uSeamGlow * (1.0 + sap);

      /* ---- the growing tip ---- */
      // Bright while the front is still moving and all but out once it stops:
      // this is the bud, and a bud that keeps burning after the stem has
      // finished is a lamp on a stick.
      float behind = vGrowthFront - vGrowthT;
      float front = 1.0 - smoothstep(0.0, max(uFrontWidth, 1e-3), behind);
      front *= mix(0.18, 1.0, 1.0 - smoothstep(0.9, 1.0, vGrowthFront));
      glow += uColorFront * front * uFrontGlow;

      /* ---- the sheath of light around the silhouette ---- */
      glow += uColorSeam * pow(1.0 - ndv, max(uRimPower, 0.05)) * uRimGlow;

      /* ---- and the line the wither leaves as it eats back ---- */
      // Only the last of the band is hot: an ember is a *line*, and the noisy
      // threshold that makes the burn ragged would otherwise light half a stem.
      float ember = pow(clamp(witherEdge, 0.0, 1.0), 3.0);
      glow += uColorWither * ember * uWitherEdgeGain;

      glow *= uGlow;
      // The same soft ceiling the rest of the project uses: these terms are
      // independent and stack, and without it a seam crossing the rim sums past
      // ten and the bloom pass smears the stem into a white worm.
      glow /= 1.0 + glow * 0.2;
      totalEmissiveRadiance += glow;
    }
  `}function En(){return{uColorBark:{value:new p},uColorBarkLight:{value:new p},uColorSeam:{value:new p},uColorSeamCore:{value:new p},uColorFront:{value:new p},uColorWither:{value:new p},uBarkScale:{value:5.5},uBarkContrast:{value:1.5},uFibre:{value:.55},uFibreBands:{value:3},uFibreScale:{value:26},uSeamWidth:{value:.1},uSeamBands:{value:2.4},uSeamScale:{value:5},uSeamFlow:{value:.35},uSeamGlow:{value:2.6},uSapPulse:{value:2.2},uSapSpeed:{value:.35},uSapWidth:{value:.12},uFrontGlow:{value:4.5},uFrontWidth:{value:.09},uRimGlow:{value:.5},uRimPower:{value:2.6},uWitherRise:{value:.55},uWitherScale:{value:3.2},uWitherEdge:{value:.16},uWitherEdgeGain:{value:5},uGlow:{value:1}}}function Dn(e,t){let n=En(),r={...t,...n,uWitherEdgeGain:n.uWitherEdgeGain},i=new oe({name:`GrowthVine`,color:16777215,roughness:.82,metalness:0,side:2});return e.registerShadowCasterWithPatch(i,e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${N}\n${xn}\n${Sn}`).replace(`#include <beginnormal_vertex>`,`growthVertex();
vec3 objectNormal = gNormal;`).replace(`#include <begin_vertex>`,`vec3 transformed = gPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${N}\n${Cn}\nuniform float uWitherEdgeGain;\nuniform float uTime;\n${wn}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
         float witherEdge;
         if (growthWither(vGrowthWorld, vGrowthT, vGrowthSeed, witherEdge) < 0.0) discard;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>${Tn()}`)}),i.userData.uniforms=r,i.userData.depth=Mn(r,Sn,{name:`vine`,fragmentDecl:`
      uniform float uWither;
      uniform float uWitherRise;
      uniform float uWitherScale;
      uniform float uWitherEdge;
      varying vec3  vGrowthWorld;
      varying float vGrowthT;
      varying float vGrowthT;
      varying float vGrowthSeed;
      ${wn}
    `,cull:`float witherEdge;
           if (growthWither(vGrowthWorld, vGrowthT, vGrowthSeed, witherEdge) < 0.0) discard;`}),i.userData.sync=()=>{let e=w.growth,t=w.global,n=r;n.uColorBark.value.copy(A(e.colorBark)),n.uColorBarkLight.value.copy(A(e.colorBarkLight)),n.uColorSeam.value.copy(A(e.colorSeam)),n.uColorSeamCore.value.copy(A(e.colorSeamCore)),n.uColorFront.value.copy(A(e.colorFront)),n.uColorWither.value.copy(A(e.colorWither)),n.uBarkScale.value=e.barkScale*t.noiseFrequency,n.uBarkContrast.value=e.barkContrast,n.uFibre.value=e.barkFibre,n.uFibreBands.value=e.barkFibreBands,n.uFibreScale.value=e.barkFibreScale,n.uSeamWidth.value=e.seamWidth,n.uSeamBands.value=e.seamBands,n.uSeamScale.value=e.seamScale*t.noiseFrequency,n.uSeamFlow.value=e.seamFlow*t.noiseSpeed,n.uSeamGlow.value=e.seamGlow*t.shaderIntensity,n.uSapPulse.value=e.sapPulse,n.uSapSpeed.value=e.sapSpeed*t.noiseSpeed,n.uSapWidth.value=e.sapWidth,n.uFrontGlow.value=e.frontGlow*t.shaderIntensity,n.uFrontWidth.value=e.frontWidth,n.uRimGlow.value=e.vineRim*t.fresnel,n.uRimPower.value=e.vineRimPower,n.uWitherRise.value=e.witherRise,n.uWitherScale.value=e.witherScale*t.noiseFrequency,n.uWitherEdge.value=e.witherEdge,n.uWitherEdgeGain.value=e.witherEdgeGlow*t.shaderIntensity,n.uGlow.value=e.vineGlow*t.glow,i.roughness=e.barkRoughness,i.envMapIntensity=e.barkEnv},i.userData.sync(),i}var On=`
  attribute float aLeaf;
  uniform float uLeafStart;
  uniform float uLeafEnd;
  uniform float uLeafSize;
  uniform float uLeafSizeJitter;
  uniform float uLeafAspect;
  uniform float uLeafBias;
  uniform float uLeafPoint;
  uniform float uLeafPitch;
  uniform float uLeafPitchJitter;
  uniform float uLeafDroop;
  uniform float uLeafCup;
  uniform float uLeafOpen;
  uniform float uLeafFlutter;
  uniform float uLeafFlutterSpeed;

  varying vec3  vLeafWorld;
  varying vec3  vLeafNormal;
  varying vec2  vLeafUv;
  varying float vLeafSeed;
  varying float vLeafOpen;
  vec3 gPosition;
  vec3 gNormal;

  /** Half-width of the blade at u, in metres, for a leaf 'len' long. */
  float leafHalfWidth(float u, float len) {
    float shaped = pow(clamp(u, 0.0, 1.0), max(uLeafBias, 0.05));
    return len * uLeafAspect * pow(sin(shaped * GPI), max(uLeafPoint, 0.05));
  }

  /**
   * One point on one blade.
   *
   * Evaluated three times per vertex so the normal can be taken as a proper
   * cross product of the two surface derivatives — a leaf that is drooping,
   * cupped *and* fluttering has no normal worth guessing at, and a wrong one
   * on a lit material is instantly obvious as the light sweeps past.
   */
  vec3 leafPoint(float u, float v, vec3 base, vec3 axis, vec3 lateral, vec3 up, float len) {
    float halfWidth = leafHalfWidth(u, len);
    // The blade sags along its own length, and the sag is what separates
    // foliage from a fan of blades.
    float sag = uLeafDroop * len * u * u;
    vec3 p = base + axis * (len * u) - up * sag;
    p += lateral * (v * halfWidth);
    // ... and it channels across, edges above the midrib.
    p += up * (uLeafCup * halfWidth * v * v);
    return p;
  }

  void growthVertex() {
    float host = mod(aLeaf, max(uCount, 1.0));
    float d0 = hash11(aLeaf * 1.37 + uSeed * 2.11);
    float d1 = hash11(aLeaf * 2.71 + uSeed * 3.37);
    float d2 = hash11(aLeaf * 3.91 + uSeed * 5.93);
    float d3 = hash11(aLeaf * 5.13 + uSeed * 7.71);

    float t = mix(uLeafStart, uLeafEnd, d0);
    float grow = vineGrowth(host);

    // A leaf unfurls once the growth front has gone *past* where it is clipped
    // on — which is the whole reason the foliage reads as having grown out of
    // the stem rather than as having been dressed onto it afterwards.
    float open = smoothstep(t, t + max(uLeafOpen, 1e-3), grow);
    // And it curls up and drops as the nest withers, tip-first like the wood.
    open *= 1.0 - smoothstep(0.0, 1.0, clamp((uWither - (1.0 - t) * 0.55) * 2.2, 0.0, 1.0));
    vLeafOpen = open;

    vec3 anchor = vinePoint(host, t);
    vec3 tangent, n1, n2;
    vineFrame(host, t, anchor, tangent, n1, n2);

    float roll = d1 * GTAU;
    vec3 outward = n1 * cos(roll) + n2 * sin(roll);
    vec3 base = anchor + outward * vineRadius(host, t, grow) * 0.85;

    // The stalk leaves the stem sideways and forward: 'pitch' is how far it is
    // swung from square toward the tip of the tendril it grows on.
    float pitch = uLeafPitch + (d3 - 0.5) * uLeafPitchJitter;
    float flutter = sin(uTime * uLeafFlutterSpeed + d3 * GTAU) * uLeafFlutter;
    pitch += flutter;

    vec3 axis = normalize(outward * cos(pitch) + tangent * sin(pitch));
    vec3 lateral = cross(axis, outward);
    if (dot(lateral, lateral) < 1e-10) lateral = cross(axis, vec3(0.0, 1.0, 0.0));
    lateral = normalize(lateral);
    vec3 up = normalize(cross(lateral, axis));

    float len = uLeafSize * (1.0 - uLeafSizeJitter * 0.5 + uLeafSizeJitter * d2) * open;

    float u = position.x;
    float v = position.y;
    gPosition = leafPoint(u, v, base, axis, lateral, up, len);

    // Two neighbours, mirrored at the edges so the tip and the rim still have
    // something to look at.
    float du = u < 0.98 ? 0.02 : -0.02;
    float dv = v < 0.98 ? 0.02 : -0.02;
    vec3 pu = leafPoint(u + du, v, base, axis, lateral, up, len);
    vec3 pv = leafPoint(u, v + dv, base, axis, lateral, up, len);
    vec3 tu = (pu - gPosition) * sign(du);
    vec3 tv = (pv - gPosition) * sign(dv);
    gNormal = cross(tu, tv);
    gNormal = dot(gNormal, gNormal) > 1e-14 ? normalize(gNormal) : up;

    vLeafWorld = gPosition;
    vLeafNormal = gNormal;
    vLeafUv = vec2(u, v);
    vLeafSeed = d2;
  }
`,kn=`
  uniform vec3  uColorLeaf;
  uniform vec3  uColorLeafTip;
  uniform vec3  uColorLeafDeep;
  uniform vec3  uColorVein;
  uniform float uVeinCount;
  uniform float uVeinWidth;
  uniform float uVeinSkew;
  uniform float uRibWidth;
  uniform float uVeinGlow;
  uniform float uLeafTranslucency;
  uniform float uLeafSheen;
  uniform float uLeafMottle;
  uniform float uGlow;
  uniform vec3  uLightDir;
  varying vec3  vLeafWorld;
  varying vec3  vLeafNormal;
  varying vec2  vLeafUv;
  varying float vLeafSeed;
  varying float vLeafOpen;
`;function An(){return`
    {
      float u = clamp(vLeafUv.x, 0.0, 1.0);
      float v = vLeafUv.y;
      vec3  N = normalize(vLeafNormal);
      vec3  V = normalize(vViewPosition);

      /* ---- the blade ---- */
      float mottle = fbm3(vLeafWorld * 7.0 + vLeafSeed * 41.0) * 0.5 + 0.5;
      vec3 blade = mix(uColorLeafDeep, uColorLeaf, smoothstep(0.0, 0.55, u));
      blade = mix(blade, uColorLeafTip, smoothstep(0.55, 1.0, u));
      blade *= 1.0 + (mottle - 0.5) * uLeafMottle;
      diffuseColor.rgb *= blade;

      /* ---- the venation ---- */
      // The midrib runs the length of the blade and thins out with it.
      float rib = 1.0 - smoothstep(0.0, max(uRibWidth, 1e-3), abs(v));
      // The laterals fan: skewing the band coordinate by |v| is what tips them
      // away from square and toward the tip, which is what a leaf's veins do.
      float lat = abs(fract(u * uVeinCount + abs(v) * uVeinSkew) - 0.5) * 2.0;
      lat = 1.0 - smoothstep(0.0, max(uVeinWidth, 1e-3), lat);
      // Nothing runs off the edge of the blade or out past the tip.
      lat *= smoothstep(0.0, 0.12, u) * (1.0 - smoothstep(0.82, 1.0, u));
      lat *= 1.0 - smoothstep(0.55, 0.95, abs(v));

      float veins = clamp(rib + lat * 0.8, 0.0, 1.5);

      /* ---- light through it ---- */
      // Wrapped rather than clamped: the sheet is thin, so what is behind it
      // reaches the camera. This is the whole of the subsurface read.
      float back = clamp(dot(-N, normalize(uLightDir)), 0.0, 1.0);
      float through = pow(back, 2.2) * uLeafTranslucency;
      // A little specular sheen off the cuticle, so a wet leaf catches the sky.
      float sheen = pow(clamp(dot(reflect(-V, N), normalize(uLightDir)), 0.0, 1.0), 24.0);

      vec3 glow = uColorVein * veins * uVeinGlow;
      glow += uColorLeafTip * through;
      glow += vec3(1.0) * sheen * uLeafSheen;
      glow *= uGlow * clamp(vLeafOpen, 0.0, 1.0);
      glow /= 1.0 + glow * 0.25;
      totalEmissiveRadiance += glow;
    }
  `}function jn(e,t){let n={...t,uLightDir:F.uLightDir,uLeafStart:{value:.14},uLeafEnd:{value:.97},uLeafSize:{value:.42},uLeafSizeJitter:{value:.6},uLeafAspect:{value:.42},uLeafBias:{value:.72},uLeafPoint:{value:.78},uLeafPitch:{value:.55},uLeafPitchJitter:{value:.9},uLeafDroop:{value:.34},uLeafCup:{value:.22},uLeafOpen:{value:.12},uLeafFlutter:{value:.09},uLeafFlutterSpeed:{value:1.7},uColorLeaf:{value:new p},uColorLeafTip:{value:new p},uColorLeafDeep:{value:new p},uColorVein:{value:new p},uVeinCount:{value:7},uVeinWidth:{value:.09},uVeinSkew:{value:.55},uRibWidth:{value:.09},uVeinGlow:{value:1.5},uLeafTranslucency:{value:1.1},uLeafSheen:{value:.35},uLeafMottle:{value:.3},uGlow:{value:1}},r=new oe({name:`GrowthLeaf`,color:16777215,roughness:.62,metalness:0,side:2});return e.registerShadowCasterWithPatch(r,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${N}\n${xn}\n${On}`).replace(`#include <beginnormal_vertex>`,`growthVertex();
vec3 objectNormal = gNormal;`).replace(`#include <begin_vertex>`,`vec3 transformed = gPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${N}\n${kn}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
         // A leaf that has not opened yet is a point, but a point is still a
         // fragment or two at the near plane. Cut them.
         if (vLeafOpen < 0.02) discard;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>${An()}`)}),r.userData.uniforms=n,r.userData.depth=Mn(n,On,{name:`leaf`,fragmentDecl:`varying float vLeafOpen;`,cull:`if (vLeafOpen < 0.02) discard;`}),r.userData.sync=()=>{let e=w.growth,t=w.global,i=n;i.uLeafStart.value=e.leafStart,i.uLeafEnd.value=e.leafEnd,i.uLeafSize.value=e.leafSize,i.uLeafSizeJitter.value=e.leafSizeJitter*t.randomness,i.uLeafAspect.value=e.leafAspect,i.uLeafBias.value=e.leafBias,i.uLeafPoint.value=e.leafPoint,i.uLeafPitch.value=e.leafPitch,i.uLeafPitchJitter.value=e.leafPitchJitter*t.randomness,i.uLeafDroop.value=e.leafDroop,i.uLeafCup.value=e.leafCup,i.uLeafOpen.value=e.leafOpen,i.uLeafFlutter.value=e.leafFlutter,i.uLeafFlutterSpeed.value=e.leafFlutterSpeed*t.noiseSpeed,i.uColorLeaf.value.copy(A(e.colorLeaf)),i.uColorLeafTip.value.copy(A(e.colorLeafTip)),i.uColorLeafDeep.value.copy(A(e.colorLeafDeep)),i.uColorVein.value.copy(A(e.colorLeafVein)),i.uVeinCount.value=e.leafVeins,i.uVeinWidth.value=e.leafVeinWidth,i.uVeinSkew.value=e.leafVeinSkew,i.uRibWidth.value=e.leafRibWidth,i.uVeinGlow.value=e.leafVeinGlow*t.shaderIntensity,i.uLeafTranslucency.value=e.leafTranslucency,i.uLeafSheen.value=e.leafSheen,i.uLeafMottle.value=e.leafMottle*t.randomness,i.uGlow.value=e.leafGlow*t.glow,r.roughness=e.leafRoughness,r.envMapIntensity=e.leafEnv},r.userData.sync(),r}function Mn(e,t,{name:r,fragmentDecl:i=``,cull:a=``}={}){let s=new o({depthPacking:n});return vn(s,n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\n${N}\n${xn}\n${t}`).replace(`#include <begin_vertex>`,`growthVertex();
vec3 transformed = gPosition;`),a&&(n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\n${N}\n${i}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>\n${a}`))},`growth-depth:${r}`),s}function Nn(){return{uTime:F.uTime,uCentre:{value:new h},uScale:{value:1},uSeed:{value:0},uFacing:{value:new h(0,0,1)},uOpen:{value:0},uCharge:{value:0},uFade:{value:1}}}var Pn=`
  #define BTAU 6.283185307179586
  #define BPI  3.141592653589793

  attribute float aPetal;

  uniform vec3  uCentre;
  uniform float uScale;
  uniform float uSeed;
  uniform float uOpen;
  uniform float uTime;
  uniform vec3  uFacing;

  uniform vec3  uWhorlCount;
  uniform vec3  uWhorlLength;
  uniform vec3  uWhorlPitch;
  uniform vec3  uWhorlCurve;
  uniform vec3  uWhorlWidth;
  uniform vec3  uWhorlLift;
  uniform vec3  uWhorlRoll;
  uniform float uPitchClosed;
  uniform float uBudLength;
  uniform float uOpenStagger;
  uniform float uWidthBias;
  uniform float uWidthPoint;
  uniform float uCup;
  uniform float uTwist;
  uniform float uSpin;
  uniform float uJitter;

  varying vec3  vPetalWorld;
  varying vec3  vPetalNormal;
  varying vec2  vPetalUv;
  varying float vPetalWhorl;
  varying float vPetalSeed;
  varying float vPetalLive;
  vec3 gPosition;
  vec3 gNormal;

  /** Pick the component of a vec3 that a whorl index names. */
  float whorlPick(vec3 v, float whorl) {
    return whorl < 0.5 ? v.x : (whorl < 1.5 ? v.y : v.z);
  }

  /** Half-width of the blade at u, metres. */
  float petalHalfWidth(float u, float len, float width) {
    float shaped = pow(clamp(u, 0.0, 1.0), max(uWidthBias, 0.05));
    return len * width * pow(sin(shaped * BPI), max(uWidthPoint, 0.05));
  }

  /**
   * One point on one petal.
   *
   * Evaluated three times per vertex so the normal is a real cross product of
   * the surface derivatives. A petal is bent, cupped and twisted at once; there
   * is no analytic normal worth writing out, and a wrong one on a lit material
   * is instantly obvious the moment the key light sweeps across the bloom.
   */
  vec3 petalPoint(
    float u, float v,
    vec3 base, vec3 outDir, vec3 upDir, vec3 sideDir,
    float pitch, float curve, float len, float width
  ) {
    float a = pitch + curve * u;
    vec3 radial = outDir * sin(a) + upDir * cos(a);
    vec3 along  = outDir * cos(a) - upDir * sin(a);

    vec3 p = base + radial * (len * u);

    float w = petalHalfWidth(u, len, width);
    // The blade twists about its own spine toward the tip: the single thing
    // that stops a whorl of petals reading as a paper fan.
    float tw = uTwist * u * u;
    vec3 nrm0 = normalize(cross(along, sideDir));
    vec3 side = sideDir * cos(tw) + nrm0 * sin(tw);
    vec3 nrm  = nrm0 * cos(tw) - sideDir * sin(tw);

    p += side * (v * w);
    // ... and it channels along it, edges standing above the midrib.
    p += nrm * (uCup * w * (1.0 - v * v));
    return p;
  }

  void bloomVertex() {
    /* ---- which whorl, and where in it ---- */
    float idx = aPetal;
    float whorl = 0.0;
    float within = idx;
    if (within >= uWhorlCount.x) { within -= uWhorlCount.x; whorl = 1.0; }
    if (whorl > 0.5 && within >= uWhorlCount.y) { within -= uWhorlCount.y; whorl = 2.0; }
    float count = max(whorlPick(uWhorlCount, whorl), 1.0);
    // Capacity past the live count is collapsed rather than drawn. Cheaper than
    // three draw calls, and the count stays a live slider.
    float live = step(within, count - 0.5) * step(whorl, 2.5);

    float seed = hash11(idx * 4.17 + uSeed * 3.7);
    vPetalWhorl = whorl;
    vPetalSeed = seed;
    vPetalLive = live;

    /* ---- where it points ---- */
    float roll = whorlPick(uWhorlRoll, whorl);
    float spin = uSpin * uTime * BTAU * (mod(whorl, 2.0) < 0.5 ? 1.0 : -1.0);
    float angle = (within / count) * BTAU + roll + spin + (seed - 0.5) * uJitter;

    // The frame the whorls are dealt around. uFacing is the flower's axis and
    // the two others span its face: with the axis vertical this is the old flat
    // pose exactly (petals in the ground plane), and with it horizontal the
    // bloom is standing and looking down the axis. Derived here rather than
    // handed in because it has to stay a single continuous rotation as the
    // ability swings the axis onto a new body — three uniforms drifting out of
    // orthogonality mid-turn would shear the petals.
    vec3 upDir = normalize(uFacing);
    vec3 planeX = cross(vec3(0.0, 1.0, 0.0), upDir);
    float planeLen = length(planeX);
    // Straight up or straight down: no world-up to take a bearing from, so fall
    // back to +X, which reproduces the original pose.
    planeX = planeLen > 1e-3 ? planeX / planeLen : vec3(1.0, 0.0, 0.0);
    vec3 planeY = normalize(cross(upDir, planeX));

    vec3 outDir = planeX * cos(angle) + planeY * sin(angle);
    vec3 sideDir = planeY * cos(angle) - planeX * sin(angle);

    /* ---- how far open ---- */
    // Outer first. A bloom whose whorls open together is a shape scaling up;
    // one whose whorls open in sequence is a flower.
    float lag = clamp(whorl * uOpenStagger, 0.0, 0.9);
    float o = clamp((uOpen - lag) / max(1.0 - lag, 1e-3), 0.0, 1.0);
    o = o * o * (3.0 - 2.0 * o);

    float pitch = mix(uPitchClosed, whorlPick(uWhorlPitch, whorl), o);
    float curve = whorlPick(uWhorlCurve, whorl) * o;
    float len = whorlPick(uWhorlLength, whorl) * uScale * mix(uBudLength, 1.0, o);
    len *= 1.0 + (seed - 0.5) * 0.14;
    float width = whorlPick(uWhorlWidth, whorl);

    vec3 base = uCentre + upDir * (whorlPick(uWhorlLift, whorl) * uScale);

    float u = position.x;
    float v = position.y;
    gPosition = petalPoint(u, v, base, outDir, upDir, sideDir, pitch, curve, len, width);

    // Mirrored at the far edges so the tip and the rim still have a neighbour.
    float du = u < 0.98 ? 0.015 : -0.015;
    float dv = v < 0.98 ? 0.015 : -0.015;
    vec3 pu = petalPoint(u + du, v, base, outDir, upDir, sideDir, pitch, curve, len, width);
    vec3 pv = petalPoint(u, v + dv, base, outDir, upDir, sideDir, pitch, curve, len, width);
    vec3 tu = (pu - gPosition) * sign(du);
    vec3 tv = (pv - gPosition) * sign(dv);
    gNormal = cross(tu, tv);
    gNormal = dot(gNormal, gNormal) > 1e-14 ? normalize(gNormal) : upDir;

    gPosition = mix(uCentre, gPosition, live);

    vPetalWorld = gPosition;
    vPetalNormal = gNormal;
    vPetalUv = vec2(u, v);
  }
`,Fn=`
  uniform vec3  uColorOuter;
  uniform vec3  uColorMid;
  uniform vec3  uColorInner;
  uniform vec3  uColorBase;
  uniform vec3  uColorMargin;
  uniform vec3  uColorVein;
  uniform float uMargin;
  uniform float uMarginGlow;
  uniform float uVeins;
  uniform float uVeinWidth;
  uniform float uVeinSkew;
  uniform float uRibWidth;
  uniform float uVeinGlow;
  uniform float uTipGlow;
  uniform float uTranslucency;
  uniform float uRimGlow;
  uniform float uRimPower;
  uniform float uShimmer;
  uniform float uShimmerScale;
  uniform float uShimmerSpeed;
  uniform float uCharge;
  uniform float uChargeGain;
  uniform float uFade;
  uniform float uGlow;
  uniform float uTime;
  uniform vec3  uLightDir;
  varying vec3  vPetalWorld;
  varying vec3  vPetalNormal;
  varying vec2  vPetalUv;
  varying float vPetalWhorl;
  varying float vPetalSeed;
  varying float vPetalLive;
`;function In(){return`
    {
      float u = clamp(vPetalUv.x, 0.0, 1.0);
      float v = vPetalUv.y;
      vec3  N = normalize(vPetalNormal);
      vec3  V = normalize(vViewPosition);

      /* ---- the blade ---- */
      // Each whorl has its own hue: the outer ones are the cold green of the
      // canopy, the innermost is the gold at the heart of the flower.
      vec3 body = vPetalWhorl < 0.5
        ? uColorOuter
        : (vPetalWhorl < 1.5 ? uColorMid : uColorInner);
      vec3 blade = mix(uColorBase, body, smoothstep(0.0, 0.5, u));
      // The pale margin down both edges. It is what draws the *outline* of a
      // petal against the petal behind it, and without it a whorl is one leaf.
      float margin = smoothstep(1.0 - max(uMargin, 1e-3), 1.0, abs(v));
      blade = mix(blade, uColorMargin, margin * 0.85);
      diffuseColor.rgb *= blade;

      /* ---- the venation ---- */
      float rib = 1.0 - smoothstep(0.0, max(uRibWidth, 1e-3), abs(v));
      float lat = abs(fract(u * uVeins + abs(v) * uVeinSkew) - 0.5) * 2.0;
      lat = 1.0 - smoothstep(0.0, max(uVeinWidth, 1e-3), lat);
      lat *= smoothstep(0.0, 0.1, u) * (1.0 - smoothstep(0.8, 1.0, u));
      lat *= 1.0 - smoothstep(0.5, 0.95, abs(v));
      float veins = clamp(rib * 0.9 + lat * 0.7, 0.0, 1.6);

      /* ---- light through it, and light along its edge ---- */
      float back = clamp(dot(-N, normalize(uLightDir)), 0.0, 1.0);
      float through = pow(back, 2.0) * uTranslucency;
      float ndv = abs(dot(N, V));
      float rim = pow(1.0 - ndv, max(uRimPower, 0.05));

      /* ---- the chrono shimmer ---- */
      // A slow band of light crossing the whole bloom in world space, so it
      // sweeps *across* the whorls rather than each petal carrying its own.
      float shim = snoise(vPetalWorld * uShimmerScale - vec3(0.0, uTime * uShimmerSpeed, 0.0));
      shim = pow(clamp(shim * 0.5 + 0.5, 0.0, 1.0), 5.0) * uShimmer;

      vec3 glow = uColorVein * veins * uVeinGlow;
      glow += uColorMargin * margin * uMarginGlow;
      glow += body * through;
      glow += uColorMargin * rim * uRimGlow;
      // The tip lights as the core charges — the bloom visibly winds up before
      // it fires, which is the only warning the lance gives. In the petal's own
      // hue, carried toward the margin: lighting every tip with the *inner*
      // whorl's gold washes the outer petals cream and costs the bloom its
      // colour, which is the one thing the reference sheet is emphatic about.
      vec3 tip = mix(body, uColorMargin, 0.6);
      glow += tip * smoothstep(0.55, 1.0, u) * uTipGlow * (1.0 + uCharge * uChargeGain);
      glow += uColorMargin * shim;

      glow *= uGlow * uFade;
      glow /= 1.0 + glow * 0.22;
      totalEmissiveRadiance += glow;
    }
  `}function Ln(e,t){let n={...t,uLightDir:F.uLightDir,uWhorlCount:{value:new h(10,8,6)},uWhorlLength:{value:new h(1,.72,.44)},uWhorlPitch:{value:new h(1.16,.86,.5)},uWhorlCurve:{value:new h(.62,.5,.34)},uWhorlWidth:{value:new h(.34,.36,.42)},uWhorlLift:{value:new h(-.05,.03,.09)},uWhorlRoll:{value:new h(0,.31,.62)},uPitchClosed:{value:.16},uBudLength:{value:.45},uOpenStagger:{value:.22},uWidthBias:{value:.68},uWidthPoint:{value:.8},uCup:{value:.22},uTwist:{value:.22},uSpin:{value:.008},uJitter:{value:.1},uColorOuter:{value:new p},uColorMid:{value:new p},uColorInner:{value:new p},uColorBase:{value:new p},uColorMargin:{value:new p},uColorVein:{value:new p},uMargin:{value:.3},uMarginGlow:{value:.9},uVeins:{value:6},uVeinWidth:{value:.1},uVeinSkew:{value:.7},uRibWidth:{value:.07},uVeinGlow:{value:1.6},uTipGlow:{value:.8},uTranslucency:{value:1.4},uRimGlow:{value:.7},uRimPower:{value:2.4},uShimmer:{value:.6},uShimmerScale:{value:1.6},uShimmerSpeed:{value:.7},uChargeGain:{value:2.2},uGlow:{value:1}},r=new oe({name:`ArcaneBloomPetal`,color:16777215,roughness:.44,metalness:0,side:2});return e.registerShadowCasterWithPatch(r,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${N}\n${Pn}`).replace(`#include <beginnormal_vertex>`,`bloomVertex();
vec3 objectNormal = gNormal;`).replace(`#include <begin_vertex>`,`vec3 transformed = gPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${N}\n${Fn}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
         if (vPetalLive < 0.5) discard;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>${In()}`)}),r.userData.uniforms=n,r.userData.depth=Rn(n),r.userData.sync=()=>{let e=w.growth,t=w.global,i=n;i.uWhorlCount.value.set(Math.max(1,Math.round(e.whorlOuter)),Math.max(1,Math.round(e.whorlMid)),Math.max(1,Math.round(e.whorlInner))),i.uWhorlLength.value.set(e.petalLengthOuter,e.petalLengthMid,e.petalLengthInner),i.uWhorlPitch.value.set(e.petalPitchOuter,e.petalPitchMid,e.petalPitchInner),i.uWhorlCurve.value.set(e.petalCurveOuter,e.petalCurveMid,e.petalCurveInner),i.uWhorlWidth.value.set(e.petalWidthOuter,e.petalWidthMid,e.petalWidthInner),i.uWhorlLift.value.set(e.petalLiftOuter,e.petalLiftMid,e.petalLiftInner),i.uWhorlRoll.value.set(0,e.petalRoll,e.petalRoll*2),i.uPitchClosed.value=e.petalPitchClosed,i.uBudLength.value=e.petalBudLength,i.uOpenStagger.value=e.petalOpenStagger,i.uWidthBias.value=e.petalWidthBias,i.uWidthPoint.value=e.petalWidthPoint,i.uCup.value=e.petalCup,i.uTwist.value=e.petalTwist,i.uSpin.value=e.bloomSpin,i.uJitter.value=e.petalJitter*t.randomness,i.uColorOuter.value.copy(A(e.colorPetalOuter)),i.uColorMid.value.copy(A(e.colorPetalMid)),i.uColorInner.value.copy(A(e.colorPetalInner)),i.uColorBase.value.copy(A(e.colorPetalBase)),i.uColorMargin.value.copy(A(e.colorPetalMargin)),i.uColorVein.value.copy(A(e.colorPetalVein)),i.uMargin.value=e.petalMargin,i.uMarginGlow.value=e.petalMarginGlow*t.shaderIntensity,i.uVeins.value=e.petalVeins,i.uVeinWidth.value=e.petalVeinWidth,i.uVeinSkew.value=e.petalVeinSkew,i.uRibWidth.value=e.petalRibWidth,i.uVeinGlow.value=e.petalVeinGlow*t.shaderIntensity,i.uTipGlow.value=e.petalTipGlow*t.shaderIntensity,i.uTranslucency.value=e.petalTranslucency,i.uRimGlow.value=e.petalRim*t.fresnel,i.uRimPower.value=e.petalRimPower,i.uShimmer.value=e.petalShimmer*t.shaderIntensity,i.uShimmerScale.value=e.petalShimmerScale*t.noiseFrequency,i.uShimmerSpeed.value=e.petalShimmerSpeed*t.noiseSpeed,i.uChargeGain.value=e.petalChargeGain,i.uGlow.value=e.petalGlow*t.glow,r.roughness=e.petalRoughness,r.envMapIntensity=e.petalEnv},r.userData.sync(),r}function Rn(e){let t=new o({depthPacking:n});return vn(t,t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${N}\n${Pn}`).replace(`#include <begin_vertex>`,`bloomVertex();
vec3 transformed = gPosition;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vPetalLive;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
if (vPetalLive < 0.5) discard;`)}),t}var zn=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uBoil;
  uniform float uBoilScale;

  varying vec3  vLocal;
  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vViewZ;
  varying float vDisp;

  ${N}

  void main() {
    // The charge is not a sphere. Displacing along the normal by a slow fbm
    // gives it a boiling silhouette, which is the difference between a light
    // source and a light that is *alive*.
    vec3 sample_ = normal * uBoilScale + vec3(uSeed * 5.3) - vec3(0.0, uTime * 0.55, 0.0);
    float n = fbm4(sample_) * 0.7 + ridged(sample_ * 1.6, 4) * 0.3;
    vDisp = n;

    vec3 displaced = position + normal * n * uBoil;
    vec4 world = modelMatrix * vec4(displaced, 1.0);
    vLocal = normalize(position);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);

    vec4 mv = viewMatrix * world;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Bn=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uCharge;
  uniform float uChargeGain;
  uniform float uOpen;
  uniform float uFade;
  uniform float uIntensity;
  uniform float uCoreFill;
  uniform float uRimPower;
  uniform float uRimGain;
  uniform float uFilament;
  uniform float uFilamentScale;
  uniform float uFilamentSpeed;
  uniform float uPetalShadow;
  uniform vec3  uColorCore;
  uniform vec3  uColorMid;
  uniform vec3  uColorEdge;
  uniform float uGlobalGlow;
  uniform float uSoftFade;
  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec3  vLocal;
  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vViewZ;
  varying float vDisp;

  ${N}
  ${P}

  void main() {
    float ndv = clamp(dot(normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0);

    // Weighted *toward* the axis rather than the rim: the path a view ray takes
    // through a ball of light is longest through the middle, so the middle is
    // what has to be white. Rim-weighting a core gives you a bubble.
    float depth = pow(ndv, max(uCoreFill, 0.05));
    float rim = pow(1.0 - ndv, max(uRimPower, 0.05)) * uRimGain;

    // Filaments turning inside it — the chrono thread, wound up.
    vec3 q = vLocal * uFilamentScale + vec3(0.0, uTime * uFilamentSpeed, uSeed * 3.1);
    float fil = ridged(q, 4) * 0.5;
    fil = pow(clamp(fil, 0.0, 1.0), 3.0) * uFilament;

    float energy = depth + rim + fil;
    vec3 color = gradient4(uColorCore, uColorCore, uColorMid, uColorEdge, 1.0 - depth);
    color *= energy * uIntensity * (1.0 + uCharge * uChargeGain);
    // The bloom's own petals are in front of it from most angles and this pass
    // is additive, so it would otherwise burn straight through them. Fading it
    // toward the closed bud is what keeps the charge *inside* the flower.
    color *= mix(uPetalShadow, 1.0, clamp(uOpen, 0.0, 1.0));
    color *= uGlobalGlow * uFade;

    float alpha = clamp(energy * 0.85, 0.0, 1.0) * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color, alpha);
  }
`;function Vn(e){let t=new f({name:`ArcaneBloomCore`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uCentre:e.uCentre,uScale:e.uScale,uSeed:e.uSeed,uOpen:e.uOpen,uCharge:e.uCharge,uFade:e.uFade,uChargeGain:{value:2.4},uIntensity:{value:2.6},uCoreFill:{value:1.7},uRimPower:{value:2.2},uRimGain:{value:.9},uBoil:{value:.14},uBoilScale:{value:2.6},uFilament:{value:1},uFilamentScale:{value:4.5},uFilamentSpeed:{value:.5},uPetalShadow:{value:.35},uSoftFade:{value:.4},uColorCore:{value:new p(1,1,1)},uColorMid:{value:new p(.4,1,.8)},uColorEdge:{value:new p(.05,.5,.3)}}),vertexShader:zn,fragmentShader:Bn});return t.userData.sync=()=>{let e=w.growth,n=w.global,r=t.uniforms;r.uIntensity.value=e.coreIntensity*n.shaderIntensity,r.uChargeGain.value=e.coreChargeGain,r.uCoreFill.value=e.coreFill,r.uRimPower.value=e.coreRimPower,r.uRimGain.value=e.coreRim*n.fresnel,r.uBoil.value=e.coreBoil*n.turbulence,r.uBoilScale.value=e.coreBoilScale*n.noiseFrequency,r.uFilament.value=e.coreFilament,r.uFilamentScale.value=e.coreFilamentScale*n.noiseFrequency,r.uFilamentSpeed.value=e.coreFilamentSpeed*n.noiseSpeed,r.uPetalShadow.value=e.coreBudDim,r.uSoftFade.value=e.coreSoftFade,r.uColorCore.value.copy(A(e.colorCore)),r.uColorMid.value.copy(A(e.colorCoreMid)),r.uColorEdge.value.copy(A(e.colorCoreEdge))},t.userData.sync(),t}var Hn=`
  uniform float uSize;
  varying vec2 vUv;

  void main() {
    vUv = position.xy;
    // Billboarded in view space: the quad's own orientation is thrown away and
    // the corners are offset in the camera's plane, so the halo faces the lens
    // from any angle without the ability having to aim it.
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * uSize;
    gl_Position = projectionMatrix * mv;
  }
`,Un=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uCharge;
  uniform float uOpen;
  uniform float uFade;
  uniform float uGlow;
  uniform float uFalloff;
  uniform float uRays;
  uniform float uRayCount;
  uniform float uRaySharp;
  uniform float uRaySpin;
  uniform float uRingA;
  uniform float uRingB;
  uniform float uRingWidth;
  uniform float uRingSpin;
  uniform float uTicks;
  uniform float uTickCount;
  uniform float uTickWidth;
  uniform vec3  uColorHalo;
  uniform vec3  uColorRing;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${N}

  #define HTAU 6.283185307179586

  void main() {
    vec2 p = vUv * 2.0;
    float r = length(p);
    if (r > 1.0) discard;
    float ang = atan(p.y, p.x);

    /* ---- the bloom of light itself ---- */
    float halo = pow(clamp(1.0 - r, 0.0, 1.0), max(uFalloff, 0.05));

    /* ---- rays combed out of it ---- */
    float sweep = ang + uTime * uRaySpin * HTAU;
    float ray = pow(clamp(0.5 + 0.5 * cos(sweep * uRayCount), 0.0, 1.0), max(uRaySharp, 1.0));
    // Never at the very centre (a star of hard spokes meeting in a point reads
    // as a lens artefact) and gone before the rim.
    ray *= smoothstep(0.05, 0.3, r) * (1.0 - smoothstep(0.55, 1.0, r)) * uRays;

    /* ---- the chrono rings ---- */
    float aa = fwidth(r) + 1e-4;
    float w = max(uRingWidth, aa * 1.5);
    float ringA = (1.0 - smoothstep(0.0, w, abs(r - uRingA))) * (uRingWidth / w);
    float ringB = (1.0 - smoothstep(0.0, w, abs(r - uRingB))) * (uRingWidth / w);

    // Ticks around the outer ring, counter-turning against the inner one: this
    // is the only place the summon says *chrono* out loud, so it is a dial.
    float tickAngle = ang + uTime * uRingSpin * HTAU;
    float tick = step(1.0 - uTickWidth, abs(fract(tickAngle / HTAU * uTickCount) * 2.0 - 1.0));
    ringB *= mix(1.0, tick, clamp(uTicks, 0.0, 1.0));

    vec3 color = uColorHalo * halo * (1.0 + uCharge * 1.5);
    color += uColorHalo * ray;
    color += uColorRing * (ringA + ringB) * (0.7 + 0.6 * uCharge);

    float alpha = clamp(halo + ray * 0.7 + (ringA + ringB) * 0.8, 0.0, 1.0);
    alpha *= uFade * smoothstep(0.0, 0.35, uOpen);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color * uGlow * uGlobalGlow, alpha);
  }
`;function Wn(e){let t=new f({name:`ArcaneBloomHalo`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uSeed:e.uSeed,uOpen:e.uOpen,uCharge:e.uCharge,uFade:e.uFade,uSize:{value:3},uGlow:{value:1},uFalloff:{value:2.6},uRays:{value:.5},uRayCount:{value:14},uRaySharp:{value:6},uRaySpin:{value:.02},uRingA:{value:.52},uRingB:{value:.78},uRingWidth:{value:.012},uRingSpin:{value:-.05},uTicks:{value:.8},uTickCount:{value:48},uTickWidth:{value:.45},uColorHalo:{value:new p},uColorRing:{value:new p}}),vertexShader:Hn,fragmentShader:Un});return t.userData.sync=e=>{let n=w.growth,r=w.global,i=t.uniforms;i.uSize.value=e,i.uGlow.value=n.haloGlow*r.glow,i.uFalloff.value=n.haloFalloff,i.uRays.value=n.haloRays*r.shaderIntensity,i.uRayCount.value=Math.max(2,Math.round(n.haloRayCount)),i.uRaySharp.value=n.haloRaySharp,i.uRaySpin.value=n.haloRaySpin,i.uRingA.value=n.haloRingInner,i.uRingB.value=n.haloRingOuter,i.uRingWidth.value=n.haloRingWidth,i.uRingSpin.value=n.haloRingSpin,i.uTicks.value=n.haloTicks,i.uTickCount.value=Math.max(1,Math.round(n.haloTickCount)),i.uTickWidth.value=n.haloTickWidth,i.uColorHalo.value.copy(A(n.colorHalo)),i.uColorRing.value.copy(A(n.colorHaloRing))},t.userData.sync(3),t}var Gn=`
  varying vec2  vUv;
  varying float vViewZ;

  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Kn=`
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

  uniform float uRailWidth;
  uniform float uRailOuter;
  uniform float uRailInner;
  uniform float uRailHub;
  uniform float uRailGlow;

  uniform float uRunes;
  uniform float uRuneBand;
  uniform float uRuneSeat;
  uniform float uRuneWeight;
  uniform float uRuneStrokes;
  uniform float uRuneSpin;
  uniform float uRuneSweep;
  uniform float uRuneSweepSpeed;
  uniform float uRuneSweepWidth;
  uniform float uRuneFlicker;
  uniform float uRuneGlow;

  uniform float uTicks;
  uniform float uTickCount;
  uniform float uTickWidth;
  uniform float uTickLength;

  uniform float uStar;
  uniform float uStarRadius;
  uniform float uStarWidth;
  uniform float uStarSpin;

  uniform float uFiligree;
  uniform float uFiligreeSeat;
  uniform float uFiligreeAmp;
  uniform float uFiligreeLobes;
  uniform float uFiligreeWidth;
  uniform float uFiligreeSpin;

  uniform float uPool;
  uniform float uPoolFalloff;
  uniform float uGrain;
  uniform float uGrainScale;

  uniform vec3  uColorLine;
  uniform vec3  uColorCore;
  uniform vec3  uColorRune;
  uniform vec3  uColorPool;
  uniform vec3  uColorFront;

  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vViewZ;

  ${N}
  ${P}

  #define STAU 6.283185307179586
  #define SPI  3.141592653589793

  /**
   * A band around a circle, antialiased and energy conserving.
   *
   * The width is floored at the pixel footprint and the brightness scaled back
   * by however far it had to open — so a rail the camera is looking along gets
   * wider and dimmer instead of breaking into sparks. This is the single most
   * important function in the file.
   */
  float rail(float r, float radius, float width, float aa) {
    float w = max(width, aa);
    return (1.0 - smoothstep(0.0, w, abs(r - radius))) * (width / w);
  }

  /** Distance to the outline of a regular n-gon of apothem a, in polar. */
  float polygonEdge(float r, float ang, float sides, float apothem, float rot) {
    float sector = STAU / max(sides, 3.0);
    float a = mod(ang - rot + sector * 0.5, sector) - sector * 0.5;
    return abs(r * cos(a) - apothem);
  }

  /** Distance from p to the segment ab. The rune alphabet is built out of it. */
  float segment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    return length(pa - ba * h);
  }

  /**
   * One generated glyph, in a cell running -0.5..0.5 on both axes.
   *
   * Nine candidate strokes, each kept or dropped on its own hash of the cell's
   * id — so a glyph is a *subset* of an alphabet rather than a symbol looked up
   * from one. Two cells never carry the same mark unless they draw the same
   * subset, which at nine strokes is unlikely enough to never be seen in a ring
   * of forty. Raising uRuneStrokes keeps more of them and the script gets
   * denser; nothing about the ring is re-cut.
   */
  float glyph(vec2 p, float id, float weight) {
    float keep = clamp(uRuneStrokes, 0.0, 1.0);
    float d = 1e3;

    // The spine, and the two rails either side of it.
    if (hash11(id * 1.7 + 0.11) < keep + 0.25) d = min(d, segment(p, vec2(0.0, -0.42), vec2(0.0, 0.42)));
    if (hash11(id * 2.3 + 0.27) < keep) d = min(d, segment(p, vec2(-0.3, -0.34), vec2(-0.3, 0.2)));
    if (hash11(id * 3.1 + 0.43) < keep) d = min(d, segment(p, vec2(0.3, -0.2), vec2(0.3, 0.34)));
    // Cross bars.
    if (hash11(id * 4.7 + 0.59) < keep) d = min(d, segment(p, vec2(-0.32, 0.24), vec2(0.32, 0.24)));
    if (hash11(id * 5.3 + 0.71) < keep) d = min(d, segment(p, vec2(-0.32, -0.24), vec2(0.32, -0.24)));
    // Diagonals — the strokes that make it read as script rather than as a grid.
    if (hash11(id * 6.1 + 0.83) < keep) d = min(d, segment(p, vec2(-0.3, -0.3), vec2(0.0, 0.05)));
    if (hash11(id * 7.9 + 0.97) < keep) d = min(d, segment(p, vec2(0.3, 0.3), vec2(0.0, -0.05)));
    if (hash11(id * 8.3 + 1.13) < keep) d = min(d, segment(p, vec2(-0.28, 0.32), vec2(0.06, -0.02)));
    // And a bowl, so some glyphs are round.
    if (hash11(id * 9.7 + 1.31) < keep * 0.7) d = min(d, abs(length(p - vec2(0.0, -0.12)) - 0.17));

    return 1.0 - smoothstep(weight * 0.5, weight, d);
  }

  void main() {
    // Metres from the centre. Everything below is in metres.
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float r = length(p);
    float ang = atan(p.y, p.x);

    float aa = fwidth(r) + 1e-4;
    // How much floor one pixel covers. Fine detail is faded out as it outgrows
    // its own features, which is what a mip chain does for a texture.
    float footprint = max(fwidth(p.x), fwidth(p.y));
    float detail = 1.0 - smoothstep(0.02, 0.16, footprint);

    float outer = uRadius * uRailOuter;
    if (r > outer + aa * 6.0 + 0.5) discard;

    // The sigil is cut *out* of the floor as the growth races to the boundary,
    // so nothing is visible past the front.
    float open = 1.0 - smoothstep(uGrown - 0.35, uGrown + 0.15, r);
    if (open < 0.002) discard;

    float beat = 1.0 + uPulse;

    /* ---- the rails ---- */
    float spin = uTime * uRuneSpin * STAU;
    float lines = 0.0;
    lines += rail(r, outer, uRailWidth, aa) * uRailGlow;
    lines += rail(r, uRadius * uRailInner, uRailWidth * 1.6, aa) * uRailGlow;
    lines += rail(r, uRadius * uRailHub, uRailWidth * 0.9, aa) * uRailGlow * 0.8;

    /* ---- the ticks around the outer rail ---- */
    float tickPhase = fract((ang + spin * 0.35) / STAU * max(uTickCount, 1.0));
    float tickMask = 1.0 - smoothstep(uTickWidth * 0.5, uTickWidth, abs(tickPhase - 0.5) * 2.0);
    float tickBand = rail(r, outer - uRadius * uTickLength * 0.5, uRadius * uTickLength * 0.5, aa);
    lines += tickMask * tickBand * uTicks * detail;

    /* ---- the star: a triangle and its inverse ---- */
    float apothem = uRadius * uStarRadius * 0.5;
    float rot = uTime * uStarSpin * STAU;
    float triA = polygonEdge(r, ang, 3.0, apothem, rot);
    float triB = polygonEdge(r, ang, 3.0, apothem, rot + SPI / 3.0);
    float star = 1.0 - smoothstep(0.0, max(uStarWidth, aa), min(triA, triB));
    // Clipped to the disc the star is inscribed in, or the polygon's edges run
    // out to infinity along their own lines.
    star *= 1.0 - smoothstep(uRadius * uStarRadius * 0.96, uRadius * uStarRadius * 1.02, r);
    lines += star * uStar;

    /* ---- the vine filigree ---- */
    // A pair of circles that *wander*: the radius breathes with the angle, so
    // the arcs weave instead of running true. Two of them, counter-turning.
    float fa = ang + uTime * uFiligreeSpin * STAU;
    float fb = ang - uTime * uFiligreeSpin * STAU * 0.7;
    float seatA = uRadius * uFiligreeSeat;
    float seatB = uRadius * uFiligreeSeat * 0.78;
    float wobbleA = uFiligreeAmp * uRadius * sin(fa * uFiligreeLobes + uSeed);
    float wobbleB = uFiligreeAmp * uRadius * 0.7 * sin(fb * (uFiligreeLobes + 3.0) + uSeed * 2.3);
    float fil = rail(r, seatA + wobbleA, uFiligreeWidth, aa);
    fil += rail(r, seatB + wobbleB, uFiligreeWidth * 0.8, aa) * 0.8;
    lines += fil * uFiligree;

    /* ---- the rune band ---- */
    float band = uRadius * uRuneSeat;
    float bandHalf = uRuneBand * 0.5;
    float inBand = step(abs(r - band), bandHalf);
    float runes = 0.0;
    if (inBand > 0.5 && detail > 0.01) {
      float cells = max(floor(uRunes), 1.0);
      // The ring turns, and the glyphs turn with it — a band whose script slid
      // through stationary cells would read as a ticker tape.
      float around = fract((ang + spin) / STAU) * cells;
      float id = floor(around) + uSeed * 17.0;
      // Cell space: x across the arc scaled so a glyph is as wide as it is
      // tall, y across the band.
      float cellWidth = STAU * band / cells;
      vec2 q = vec2((fract(around) - 0.5) * cellWidth / max(uRuneBand, 1e-3), (r - band) / uRuneBand);
      runes = glyph(q, id, uRuneWeight);

      // A read head running round the ring, and a per-glyph stutter under it.
      float head = fract((ang + spin) / STAU - uTime * uRuneSweepSpeed);
      head = 1.0 - smoothstep(0.0, max(uRuneSweepWidth, 1e-3), min(head, 1.0 - head));
      float flicker = 1.0 - uRuneFlicker * hash11(floor(id) + floor(uTime * 6.0) * 0.37);
      runes *= flicker * (1.0 + head * uRuneSweep);
      runes *= detail;
    }

    /* ---- the pool of light inside it all ---- */
    float pool = pow(clamp(1.0 - r / max(uRadius, 0.05), 0.0, 1.0), max(uPoolFalloff, 0.05)) * uPool;
    float grain = (snoise01(vec3(p * uGrainScale, uSeed * 3.0 + uTime * 0.15)) - 0.5) * uGrain;
    pool *= 1.0 + grain * detail;

    /* ---- the growth front racing out to the boundary ---- */
    float front = (1.0 - smoothstep(0.0, 0.55, abs(r - uGrown))) * uFront;

    /* ---- put it together ---- */
    vec3 color = mix(uColorLine, uColorCore, clamp(lines * 0.35, 0.0, 1.0)) * lines * beat;
    color += uColorRune * runes * uRuneGlow * beat;
    color += uColorPool * pool * beat;
    color += uColorFront * front * 2.2;

    float alpha = clamp(lines * 0.85 + runes * 0.9 + pool + front, 0.0, 1.0);
    alpha *= open * uFade * uOpacity;
    if (alpha < 0.004) discard;

    color *= uGlow * uGlobalGlow;
    // The soft ceiling every additive pass in this project ends on: the terms
    // above are independent and stack, and a rune sitting on a rail sitting in
    // the pool sums past ten without it.
    color /= 1.0 + color * 0.16;

    gl_FragColor = vec4(color, alpha);
  }
`;function qn(){let e=new f({name:`NatureSigil`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uQuadSize:{value:12},uRadius:{value:4},uGrown:{value:0},uFront:{value:0},uFade:{value:1},uSeed:{value:0},uOpacity:{value:1},uGlow:{value:1},uPulse:{value:0},uRailWidth:{value:.035},uRailOuter:{value:1},uRailInner:{value:.84},uRailHub:{value:.2},uRailGlow:{value:1.6},uRunes:{value:44},uRuneBand:{value:.34},uRuneSeat:{value:.92},uRuneWeight:{value:.055},uRuneStrokes:{value:.5},uRuneSpin:{value:.012},uRuneSweep:{value:1.4},uRuneSweepSpeed:{value:.14},uRuneSweepWidth:{value:.08},uRuneFlicker:{value:.25},uRuneGlow:{value:2.2},uTicks:{value:.7},uTickCount:{value:72},uTickWidth:{value:.35},uTickLength:{value:.05},uStar:{value:1},uStarRadius:{value:.66},uStarWidth:{value:.03},uStarSpin:{value:-.01},uFiligree:{value:.9},uFiligreeSeat:{value:.5},uFiligreeAmp:{value:.07},uFiligreeLobes:{value:6},uFiligreeWidth:{value:.022},uFiligreeSpin:{value:.02},uPool:{value:.32},uPoolFalloff:{value:2.2},uGrain:{value:.5},uGrainScale:{value:2.6},uColorLine:{value:new p},uColorCore:{value:new p},uColorRune:{value:new p},uColorPool:{value:new p},uColorFront:{value:new p}}),vertexShader:Gn,fragmentShader:Kn});return e.userData.sync=t=>{let n=w.growth,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uGrown.value=t.grown,i.uFront.value=t.front,i.uPulse.value=t.pulse*n.pulseDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uRailWidth.value=n.sigilRailWidth,i.uRailOuter.value=n.sigilRailOuter,i.uRailInner.value=n.sigilRailInner,i.uRailHub.value=n.sigilRailHub,i.uRailGlow.value=n.sigilRailGlow*r.shaderIntensity,i.uRunes.value=Math.max(1,Math.round(n.sigilRunes)),i.uRuneBand.value=n.sigilRuneBand,i.uRuneSeat.value=n.sigilRuneSeat,i.uRuneWeight.value=n.sigilRuneWeight,i.uRuneStrokes.value=n.sigilRuneStrokes,i.uRuneSpin.value=n.sigilSpin,i.uRuneSweep.value=n.sigilRuneSweep,i.uRuneSweepSpeed.value=n.sigilRuneSweepSpeed,i.uRuneSweepWidth.value=n.sigilRuneSweepWidth,i.uRuneFlicker.value=n.sigilRuneFlicker*r.randomness,i.uRuneGlow.value=n.sigilRuneGlow*r.shaderIntensity,i.uTicks.value=n.sigilTicks,i.uTickCount.value=Math.max(1,Math.round(n.sigilTickCount)),i.uTickWidth.value=n.sigilTickWidth,i.uTickLength.value=n.sigilTickLength,i.uStar.value=n.sigilStar*r.shaderIntensity,i.uStarRadius.value=n.sigilStarRadius,i.uStarWidth.value=n.sigilStarWidth,i.uStarSpin.value=n.sigilStarSpin,i.uFiligree.value=n.sigilFiligree*r.shaderIntensity,i.uFiligreeSeat.value=n.sigilFiligreeSeat,i.uFiligreeAmp.value=n.sigilFiligreeAmp*r.noiseStrength,i.uFiligreeLobes.value=n.sigilFiligreeLobes,i.uFiligreeWidth.value=n.sigilFiligreeWidth,i.uFiligreeSpin.value=n.sigilFiligreeSpin,i.uPool.value=n.sigilPool,i.uPoolFalloff.value=n.sigilPoolFalloff,i.uGrain.value=n.sigilGrain*r.noiseStrength,i.uGrainScale.value=n.sigilGrainScale*r.noiseFrequency,i.uOpacity.value=n.sigilOpacity*r.opacity,i.uGlow.value=n.sigilGlow*r.glow,i.uColorLine.value.copy(A(n.colorSigil)),i.uColorCore.value.copy(A(n.colorSigilCore)),i.uColorRune.value.copy(A(n.colorRune)),i.uColorPool.value.copy(A(n.colorSigilPool)),i.uColorFront.value.copy(A(n.colorFront))},e}var Jn=`
  #define LTAU 6.283185307179586
  #define LPI  3.141592653589793

  attribute float aLance;

  uniform vec3  uOrigin[MAX_LANCES];
  uniform vec3  uTarget[MAX_LANCES];
  uniform vec4  uState[MAX_LANCES];

  uniform float uTime;
  uniform float uRadius;
  uniform float uRadiusMuzzle;
  uniform float uRadiusCurve;
  uniform float uFlare;
  uniform float uFlareWidth;
  uniform float uThrob;
  uniform float uThrobBands;
  uniform float uThrobSpeed;
  uniform float uWander;
  uniform float uWanderScale;
  uniform float uWanderSpeed;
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

  ${N}

  void main() {
    int slot = int(aLance + 0.5);
    vec3 from = uOrigin[slot];
    vec3 to = uTarget[slot];
    vec4 state = uState[slot];

    float life = state.x;
    float seed = state.y;
    float width = state.z;
    float live = state.w;

    // How far down the line the lance has actually reached. Fast, and eased out
    // so it *lands* rather than stopping dead.
    float reach = clamp(life / max(uStrike, 1e-3), 0.0, 1.0);
    reach = 1.0 - pow(1.0 - reach, 3.0);
    // And how much of it is left. It holds while it cuts, then snaps out.
    float spent = clamp((life - uHold) / max(1.0 - uHold, 1e-3), 0.0, 1.0);
    float fade = 1.0 - spent * spent;

    vec3 delta = to - from;
    float span = max(length(delta), 0.01);
    vec3 dir = delta / span;
    vec3 n1 = normalize(cross(dir, abs(dir.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 n2 = normalize(cross(dir, n1));

    float t = position.x * reach;
    float a = position.y;
    float angle = a * LTAU;
    vec3 nrm = n1 * cos(angle) + n2 * sin(angle);

    /* ---- half-width at t ---- */
    float r = mix(uRadiusMuzzle, uRadius, pow(clamp(t, 0.0, 1.0), max(uRadiusCurve, 0.01)));
    r *= 1.0 + uThrob * sin((t * uThrobBands - uTime * uThrobSpeed) * LTAU + seed * 13.0);
    r *= 1.0 + uFlare * smoothstep(1.0 - max(uFlareWidth, 1e-3), 1.0, t / max(reach, 1e-3));
    r *= width * fade;
    // Drawn to a point at the head while it is still travelling, so the strike
    // is a spearhead rather than a rod that appears at full length.
    r *= smoothstep(0.0, 0.06, position.x) * (1.0 - smoothstep(0.86, 1.0, position.x) * (1.0 - reach));

    /* ---- the axis, with a little life in it ---- */
    vec3 axis = mix(from, to, t);
    float ends = sin(clamp(position.x, 0.0, 1.0) * LPI);
    axis += n1 * snoise(vec3(t * uWanderScale, uTime * uWanderSpeed, seed)) * uWander * ends;
    axis += n2 * snoise(vec3(t * uWanderScale + 21.3, uTime * uWanderSpeed, seed + 4.1)) * uWander * ends;

    vec3 here = axis + nrm * max(r, 1e-5);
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
`,Yn=`
  #define LTAU 6.283185307179586

  uniform float uTime;
  uniform float uCoreFill;
  uniform float uEdgePower;
  uniform float uSheath;
  uniform float uCoils;
  uniform float uCoilTurns;
  uniform float uCoilSpeed;
  uniform float uCoilWidth;
  uniform float uCoilGain;
  uniform float uMotes;
  uniform float uMoteScale;
  uniform float uMoteSpeed;
  uniform float uHeadGlow;
  uniform float uHeadWidth;
  uniform float uHold;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uSoftFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorInner;
  uniform vec3  uColorOuter;
  uniform vec3  uColorCoil;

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

  ${N}
  ${P}

  void main() {
    if (vLive < 0.5) discard;

    float spent = clamp((vLife - uHold) / max(1.0 - uHold, 1e-3), 0.0, 1.0);
    float fade = 1.0 - spent * spent;

    // Weighted toward the axis: the path a view ray takes through the tube is
    // longest looking straight down it, so that is where the white belongs.
    float core = pow(clamp(vFacing, 0.0, 1.0), max(uCoreFill, 0.05));
    // ... and the opposite weighting for the sheath around it, which is what
    // gives the lance a silhouette instead of a soft edge.
    float sheath = pow(1.0 - clamp(vFacing, 0.0, 1.0), max(uEdgePower, 0.05)) * uSheath;

    /* ---- the helices ---- */
    float coilPhase = vA * uCoils - vT * uCoilTurns + uTime * uCoilSpeed + vSeed;
    float coil = abs(fract(coilPhase) - 0.5) * 2.0;
    coil = 1.0 - smoothstep(0.0, max(uCoilWidth, 1e-3), coil);
    coil *= uCoilGain;

    /* ---- motes carried along inside it ---- */
    float motes = snoise01(vec3(vA * 3.0, vT * uMoteScale - uTime * uMoteSpeed, vSeed * 7.0));
    motes = pow(motes, 8.0) * uMotes;

    /* ---- the head, where it is going through something ---- */
    float head = 1.0 - smoothstep(0.0, max(uHeadWidth, 1e-3), abs(vT - vReach));
    head *= uHeadGlow;

    float energy = core + sheath + coil + motes + head;
    vec3 color = mix(uColorOuter, uColorInner, clamp(core * 1.3, 0.0, 1.0));
    color = mix(color, uColorCore, clamp(pow(core, 2.0) + head, 0.0, 1.0));
    color += uColorCoil * coil * 0.7;
    color *= energy * uIntensity * fade;

    float alpha = clamp(energy * 0.9, 0.0, 1.0) * fade * uOpacity;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    color /= 1.0 + color * 0.1;
    gl_FragColor = vec4(color, alpha);
  }
`;function Xn(){let e=[],t=[],n=[];for(let r=0;r<6;r++)e.push(new h),t.push(new h(0,1,0)),n.push(new ne(0,0,1,0));let r=new f({name:`GrowthLance`,defines:{MAX_LANCES:6},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uOrigin:{value:e},uTarget:{value:t},uState:{value:n},uRadius:{value:.085},uRadiusMuzzle:{value:.16},uRadiusCurve:{value:.6},uFlare:{value:.7},uFlareWidth:{value:.14},uThrob:{value:.16},uThrobBands:{value:5},uThrobSpeed:{value:2.2},uWander:{value:.05},uWanderScale:{value:4},uWanderSpeed:{value:1.6},uStrike:{value:.12},uHold:{value:.42},uCoreFill:{value:2.4},uEdgePower:{value:2.6},uSheath:{value:.75},uCoils:{value:2},uCoilTurns:{value:7},uCoilSpeed:{value:1.1},uCoilWidth:{value:.34},uCoilGain:{value:.9},uMotes:{value:1.1},uMoteScale:{value:14},uMoteSpeed:{value:3.2},uHeadGlow:{value:2.2},uHeadWidth:{value:.06},uIntensity:{value:2.4},uOpacity:{value:1},uSoftFade:{value:.35},uColorCore:{value:new p(1,1,1)},uColorInner:{value:new p(.6,1,.6)},uColorOuter:{value:new p(.1,.7,.35)},uColorCoil:{value:new p(.8,1,.4)}}),vertexShader:Jn,fragmentShader:Yn});return r.userData.sync=()=>{let e=w.growth,t=w.global,n=r.uniforms;n.uRadius.value=e.lanceRadius,n.uRadiusMuzzle.value=e.lanceMuzzleRadius,n.uRadiusCurve.value=e.lanceRadiusCurve,n.uFlare.value=e.lanceFlare,n.uFlareWidth.value=e.lanceFlareWidth,n.uThrob.value=e.lanceThrob,n.uThrobBands.value=e.lanceThrobBands,n.uThrobSpeed.value=e.lanceThrobSpeed*t.noiseSpeed,n.uWander.value=e.lanceWander*t.noiseStrength,n.uWanderScale.value=e.lanceWanderScale*t.noiseFrequency,n.uWanderSpeed.value=e.lanceWanderSpeed*t.noiseSpeed,n.uStrike.value=e.lanceStrike,n.uHold.value=e.lanceHold,n.uCoreFill.value=e.lanceCoreFill,n.uEdgePower.value=e.lanceEdgePower,n.uSheath.value=e.lanceSheath*t.fresnel,n.uCoils.value=Math.max(1,Math.round(e.lanceCoils)),n.uCoilTurns.value=e.lanceCoilTurns,n.uCoilSpeed.value=e.lanceCoilSpeed*t.noiseSpeed,n.uCoilWidth.value=e.lanceCoilWidth,n.uCoilGain.value=e.lanceCoilGain*t.shaderIntensity,n.uMotes.value=e.lanceMotes,n.uMoteScale.value=e.lanceMoteScale*t.noiseFrequency,n.uMoteSpeed.value=e.lanceMoteSpeed*t.noiseSpeed,n.uHeadGlow.value=e.lanceHeadGlow*t.shaderIntensity,n.uHeadWidth.value=e.lanceHeadWidth,n.uIntensity.value=e.lanceIntensity*t.shaderIntensity,n.uOpacity.value=e.lanceOpacity*t.opacity,n.uSoftFade.value=e.lanceSoftFade,n.uColorCore.value.copy(A(e.colorLanceCore)),n.uColorInner.value.copy(A(e.colorLanceInner)),n.uColorOuter.value.copy(A(e.colorLanceOuter)),n.uColorCoil.value.copy(A(e.colorLanceCoil))},r}var Zn=Math.PI*2,Qn=18,$n=340,er=32,tr=4,W={},nr=new h,rr=new h,ir=new h,ar=new h,or=new h;function sr(e){return T((Math.sin(e)+Math.sin(e*1.5+2.31)*.62)/1.62*.5+.5)}var cr=class extends je{constructor(e){super(`growth`,e)}get handlesOwnHits(){return!0}createShaders(){let e=this.ctx.environment;this._shape=yn(),this._bloomState=Nn(),this.sigilGeometry=new C(1,1,1,1).rotateX(-Math.PI/2),this.sigilMaterial=qn(),this.sigil=new s(this.sigilGeometry,this.sigilMaterial),this.sigil.name=`NatureSigil`,this.sigil.layers.set(j.VFX),this.sigil.renderOrder=6,this.sigil.frustumCulled=!1,this.sigil.visible=!1,this.group.add(this.sigil),this.vineGeometry=mn({vines:Qn,nodes:56,sides:9}),this.vineMaterial=Dn(e,this._shape),this.vines=this._solid(this.vineGeometry,this.vineMaterial,`GrowthVines`),this.leafGeometry=hn({leaves:$n,along:7,across:5}),this.leafMaterial=jn(e,this._shape),this.foliage=this._solid(this.leafGeometry,this.leafMaterial,`GrowthFoliage`),this.petalGeometry=gn({petals:er,along:14,across:9}),this.petalMaterial=Ln(e,this._bloomState),this.petals=this._solid(this.petalGeometry,this.petalMaterial,`ArcaneBloom`),this.coreGeometry=new g(1,4),this.coreMaterial=Vn(this._bloomState),this.core=new s(this.coreGeometry,this.coreMaterial),this.core.name=`ArcaneBloomCore`,this.core.layers.set(j.VFX),this.core.renderOrder=16,this.core.frustumCulled=!1,this.core.visible=!1,this.group.add(this.core),this.haloGeometry=new C(1,1,1,1),this.haloMaterial=Wn(this._bloomState),this.halo=new s(this.haloGeometry,this.haloMaterial),this.halo.name=`ArcaneBloomHalo`,this.halo.layers.set(j.VFX),this.halo.renderOrder=15,this.halo.frustumCulled=!1,this.halo.visible=!1,this.group.add(this.halo),this.lanceGeometry=_n({lances:6,nodes:40,sides:12}),this.lanceMaterial=Xn(),this.lances=new s(this.lanceGeometry,this.lanceMaterial),this.lances.name=`GrowthLances`,this.lances.layers.set(j.VFX),this.lances.renderOrder=18,this.lances.frustumCulled=!1,this.lances.matrixAutoUpdate=!1,this.lances.visible=!1,this.group.add(this.lances),this._lanceSlots=[];for(let e=0;e<6;e++)this._lanceSlots.push({age:0,life:1,pending:null,dirX:0,dirZ:1,from:this.lanceMaterial.uniforms.uOrigin.value[e],to:this.lanceMaterial.uniforms.uTarget.value[e],state:this.lanceMaterial.uniforms.uState.value[e]});this._seed=0,this._bloomTime=0,this._markDistance=0,this._pulsePhase=0,this._pulse=0,this._charge=0,this._shed=!1,this._fireTimer=0,this._chargeTimer=0,this._mark=null,this._targets=[],this._facing=new h(0,0,1),this._facingTarget=new h(0,0,1),this._lightAt=new h,this._sigilState={radius:1,quadSize:1,grown:0,front:0,pulse:0,fade:1,seed:0},this._shapeState={centre:new h,seed:0,grow:0,wither:0}}_solid(e,t,n){let r=new s(e,t);return r.name=n,r.customDepthMaterial=t.userData.depth,r.castShadow=!0,r.receiveShadow=!0,r.layers.set(j.SHAPED),r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.visible=!1,this.group.add(r),r}createParticles(){let e=this.ctx.particles;this.motes=e.get(`growth.motes`,{capacity:4e3,shape:L.SOFT,additive:!0,curl:!0,softFade:.35}),this.motes.uniforms.uDrag.value=1.1,this.motes.uniforms.uEndSize.value=.15,this.motes.uniforms.uSizeIn.value=.05,this.motes.uniforms.uFadeIn.value=.07,this.motes.uniforms.uFadeOut.value=.45,this.pollen=e.get(`growth.pollen`,{capacity:2200,shape:L.SOFT,additive:!1,curl:!0,softFade:.3}),this.pollen.uniforms.uDrag.value=1.9,this.pollen.uniforms.uEndSize.value=.6,this.pollen.uniforms.uSizeIn.value=.09,this.pollen.uniforms.uFadeIn.value=.16,this.pollen.uniforms.uFadeOut.value=.5,this.mist=e.get(`growth.mist`,{capacity:2200,shape:L.SMOKE,additive:!1,curl:!0,softFade:1.1}),this.mist.uniforms.uDrag.value=1.9,this.mist.uniforms.uEndSize.value=2.8,this.mist.uniforms.uSizeIn.value=.15,this.mist.uniforms.uFadeIn.value=.22,this.mist.uniforms.uFadeOut.value=.32,this.drift=e.get(`growth.drift`,{capacity:1400,shape:L.LEAF,additive:!1,lit:!0,softFade:.25}),this.drift.uniforms.uDrag.value=1.4,this.drift.uniforms.uEndSize.value=.9,this.drift.uniforms.uSizeIn.value=.05,this.drift.uniforms.uFadeIn.value=.08,this.drift.uniforms.uFadeOut.value=.4,this.moteEmitter=new R,this.pollenEmitter=new R,this.mistEmitter=new R,this.driftEmitter=new R}get impactDuration(){return Math.max(.05,w.growth.lifetime*w.global.lifetime)}get fadeDuration(){return Math.max(.05,w.growth.fadeTime)}lightShimmer(){let e=w.growth;return 1-e.lightPulse*.5+e.lightPulse*this._pulse+this._charge*.35}get instanceCount(){return this.vineGeometry.instanceCount+this.leafGeometry.instanceCount+this.petalGeometry.instanceCount}get radius(){return Math.max(.05,w.growth.zoneRadius)}_handPoint(e){let t=w.growth;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_centrePoint(e){return this.pointAt(1,e).setY(0)}_frontPoint(e){let t=this.phase===M.TRAVEL?this.u:1;return this.pointAt(t,e).setY(.12)}_sigilGrown(){let e=w.growth;return this.radius*k.outQuint(T(this._bloomTime/Math.max(.01,e.sigilTime)))}_vineGrow(){let e=w.growth;return k.outCubic(T((this._bloomTime-e.vineDelay)/Math.max(.01,e.vineTime)))}_bloomLift(){let e=w.growth;return k.outCubic(T((this._bloomTime-e.bloomDelay*.6)/Math.max(.01,e.bloomTime*1.3)))}_bloomOpen(){let e=w.growth;return k.outCubic(T((this._bloomTime-e.bloomDelay)/Math.max(.01,e.bloomTime)))}get _armed(){let e=w.growth;return e.laserEnabled?this._bloomTime>=e.bloomDelay+e.bloomTime+e.fireDelay:!1}_bloomPoint(e,t){let n=w.growth;return this._centrePoint(e),e.y=n.bloomHeight-n.bloomRise*(1-t)+Math.sin(F.uTime.value*n.bloomBobSpeed*Zn)*n.bloomBob*t,e}_lightPoint(e,t,n){let r=w.growth.coreSeat*t*T(n);return e.copy(this._bloomState.uCentre.value).addScaledVector(this._facing,r)}_aimPoint(e,t){return e.set(t.position.x,w.dummies.height*T(w.growth.laserAim),t.position.z)}_facingFor(e,t){let n=w.growth,r=this._bloomState.uCentre.value;t?e.set(t.x-r.x,(t.y-r.y)*T(n.bloomAimPitch),t.z-r.z):e.copy(this.direction).setY(0).negate(),e.lengthSq()<1e-8&&e.copy(this.direction).setY(0).negate(),e.lengthSq()<1e-8&&e.set(0,0,-1),e.normalize();let i=T(n.bloomStand);return e.set(e.x*i,E(1,e.y,i),e.z*i),e.lengthSq()>1e-8?e.normalize():e.set(0,1,0)}_turnBloom(e){let t=this._facingTarget;if(e<=0||t.lengthSq()<1e-8)return;let n=Math.max(0,w.growth.bloomTurnRate),r=n>0?1-Math.exp(-n*e):1;this._facing.dot(t)<-.9995&&(this._facing.x+=.02,this._facing.normalize()),this._facing.lerp(t,r),this._facing.lengthSq()<1e-8?this._facing.copy(t):this._facing.normalize()}onSpawn(){this.moteEmitter.reset(),this.pollenEmitter.reset(),this.mistEmitter.reset(),this.driftEmitter.reset(),this._markDistance=0,this._bloomTime=0,this._charge=0,this._fireTimer=Math.max(0,w.growth.laserInterval),this._chargeTimer=0,this._mark=null,this._shed=!1,this._targets.length=0,this.lances.visible=!1,this._pulsePhase=Math.random()*40,this._pulse=0,this._seed=Math.random()*100,this._facingFor(this._facingTarget,null),this._facing.copy(this._facingTarget);for(let e of this._lanceSlots)this._retireLance(e);this._sync(1,0),this._muzzleFx()}_sync(e,t){let n=w.growth,r=w.global,i=this.phase===M.TRAVEL;this._centrePoint(rr);let a=this.radius,o=this._pulse*T(e),s=this._sigilState;s.radius=a,s.quadSize=(a+1.4)*2,s.grown=i?0:this._sigilGrown(),s.front=i?0:1-T(this._bloomTime/Math.max(.01,n.sigilTime)),s.pulse=o,s.fade=i?0:e,s.seed=this._seed,this.sigilMaterial.userData.sync(s),this.sigil.visible=!i,this.sigil.position.set(rr.x,n.sigilHeight,rr.z),this.sigil.scale.set(s.quadSize,1,s.quadSize);let c=i?0:this._vineGrow(),l=this._shapeState;l.centre.copy(rr),l.seed=this._seed,l.grow=c,l.wither=T((t-.12)/.88),bn(this._shape,l),this.vineMaterial.userData.sync(),this.leafMaterial.userData.sync();let u=Math.min(Qn,Math.max(1,Math.round(n.vines)));this.vineGeometry.instanceCount=u;let d=Math.floor(Math.min($n,Math.max(0,Math.round(n.leaves)))/u);this.leafGeometry.instanceCount=Math.max(0,d*u),this.vines.visible=!i&&c>.001,this.foliage.visible=this.vines.visible&&this.leafGeometry.instanceCount>0;let f=i?0:this._bloomLift(),p=i?0:this._bloomOpen()*(1-k.inQuad(T(t))),m=n.bloomScale*E(.3,1,f)*E(1,.72,T(t)),h=this._bloomState;this._bloomPoint(h.uCentre.value,f),h.uScale.value=m,h.uSeed.value=this._seed,h.uOpen.value=p,h.uCharge.value=this._charge,h.uFade.value=e,h.uFacing.value.copy(this._facing),this.petalMaterial.userData.sync(),this.coreMaterial.userData.sync();let g=Math.max(1,Math.round(n.whorlOuter))+Math.max(1,Math.round(n.whorlMid))+Math.max(1,Math.round(n.whorlInner));this.petalGeometry.instanceCount=Math.min(er,g),this.petals.visible=!i&&f>.002,this._lightPoint(this._lightAt,m,p),ir.copy(this._lightAt);let _=Math.max(.02,n.coreSize*m);this.core.visible=this.petals.visible,this.core.position.copy(ir),this.core.scale.setScalar(_);let v=Math.max(.05,n.haloSize*m);this.haloMaterial.userData.sync(v),this.halo.visible=this.petals.visible&&p>.02,this.halo.position.copy(ir),this.lanceMaterial.userData.sync(),this.motes.setGradient(A(n.colorMoteA),A(n.colorMoteB),A(n.colorMoteC),A(n.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,n.moteRise,0),this.motes.uniforms.uSizeScale.value=n.moteSize*r.particleSize*7,this.motes.uniforms.uLifeScale.value=n.moteLifetime*.5*r.particleLifetime,this.motes.uniforms.uSpeedScale.value=r.particleSpeed,this.motes.uniforms.uOpacity.value=r.opacity,this.motes.uniforms.uGlow.value=1.5*r.glow,this.motes.uniforms.uTurbulence.value=n.moteTurbulence*r.turbulence,this.pollen.setGradient(A(n.colorPollenA),A(n.colorPollenB),A(n.colorPollenC),A(n.colorPollenD)),this.pollen.uniforms.uGravity.value.set(0,n.pollenRise,0),this.pollen.uniforms.uSizeScale.value=n.pollenSize*r.particleSize*7,this.pollen.uniforms.uLifeScale.value=n.pollenLifetime*.5*r.particleLifetime,this.pollen.uniforms.uSpeedScale.value=r.particleSpeed,this.pollen.uniforms.uOpacity.value=r.opacity,this.mist.setGradient(A(n.colorMistA),A(n.colorMistB),A(n.colorMistC),A(n.colorMistD)),this.mist.uniforms.uGravity.value.set(0,n.mistRise,0),this.mist.uniforms.uSizeScale.value=n.mistSize*r.particleSize,this.mist.uniforms.uLifeScale.value=n.mistLifetime*.5*r.particleLifetime,this.mist.uniforms.uSpeedScale.value=n.mistSpeed*r.particleSpeed,this.mist.uniforms.uOpacity.value=n.mistOpacity*r.opacity,this.mist.uniforms.uTurbulence.value=.4*r.turbulence,this.drift.setGradient(A(n.colorDriftA),A(n.colorDriftB),A(n.colorDriftC),A(n.colorDriftD)),this.drift.uniforms.uGravity.value.set(0,n.driftGravity,0),this.drift.uniforms.uSizeScale.value=n.driftSize*r.particleSize*7,this.drift.uniforms.uLifeScale.value=n.driftLifetime*.5*r.particleLifetime,this.drift.uniforms.uSpeedScale.value=r.particleSpeed,this.drift.uniforms.uOpacity.value=r.opacity}_retireLance(e){e.age=0,e.pending=null,e.state.set(0,e.state.y,1,0)}_freeLance(){for(let e of this._lanceSlots)if(e.state.w<.5)return e;return null}_aim(e,t){let n=w.growth;if(this._turnBloom(e),!this._armed||t<.5){this._mark=null,this._chargeTimer=0,this._charge=Math.max(0,this._charge-e*3.2),this._facingFor(this._facingTarget,null);return}if(this._fireTimer+=e,this._mark&&!this._mark.alive&&(this._mark=null,this._chargeTimer=0),!this._mark){if(this._fireTimer<Math.max(.02,n.laserInterval)){this._charge=Math.max(0,this._charge-e*2.4);return}this._centrePoint(rr);let t=this.ctx.dummies?.findTargets?.(rr.x,rr.z,n.laserRange,this._targets);if(this._mark=t&&t.length?t[0]:null,this._chargeTimer=0,!this._mark){this._charge=Math.max(0,this._charge-e*2.4),this._facingFor(this._facingTarget,null);return}}this._facingFor(this._facingTarget,this._aimPoint(or,this._mark)),this._chargeTimer+=e;let r=Math.max(.01,n.laserWarmup);if(this._charge=T(this._chargeTimer/r),this._chargeTimer<r)return;let i=Math.max(1,Math.round(n.laserVolley));if(this._fireLance(this._mark),i>1)for(let e=1;e<i&&e<this._targets.length;e++){let t=this._targets[e];t!==this._mark&&t.alive&&this._fireLance(t)}this._mark=null,this._chargeTimer=0,this._fireTimer=0}_fireLance(e){let t=w.growth,n=w.global,r=this._freeLance();if(!r)return;r.from.copy(this._lightAt),this._aimPoint(r.to,e);let i=r.to.x-r.from.x,a=r.to.z-r.from.z,o=Math.hypot(i,a);r.dirX=o>1e-4?i/o:this.direction.x,r.dirZ=o>1e-4?a/o:this.direction.z,r.age=0,r.life=Math.max(.05,t.laserLife),r.pending=e,r.state.set(0,Math.random()*10,Math.max(.01,t.laserWidth),1),this._charge=1,this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.35*n.explosionIntensity),this.ctx.shake.add(t.laserShake*n.explosionIntensity*n.cameraShake,4,26),this.ctx.flash.trigger(A(t.colorFlash),t.laserFlash*n.explosionIntensity),this._muzzleMotes()}_stepLances(e){let t=w.growth,n=!1;for(let r of this._lanceSlots){if(r.state.w<.5)continue;n=!0,r.age+=e;let i=T(r.age/r.life);if(r.state.x=i,r.pending&&i>=t.lanceStrike){let e=r.pending;r.pending=null,e.alive&&e.kill(r.dirX,r.dirZ,t.laserHit,!0)&&this._cutFx(e,r.dirX,r.dirZ)}i>=1&&this._retireLance(r)}this.lances.visible=n}_muzzleFx(){let e=w.growth,t=w.global;this._handPoint(nr),this.ctx.bursts.spawn(gt.WATER,nr,{radius:e.muzzleSize*.25,endRadius:e.muzzleSize*t.explosionIntensity,life:.3,intensity:e.muzzleIntensity,opacity:.7,fresnel:1.8,displace:.5,colorA:A(e.colorBurstA),colorB:A(e.colorBurstB),colorC:A(e.colorBurstC)}),W.position=nr,W.radius=.16,W.direction=ar.copy(this.direction),W.speed=e.moteSpeed*3.4,W.speedVariance=.8,W.spread=.6,W.inherit=null,W.anchor=null,W.size=.11,W.sizeVariance=.7,W.life=e.moteLifetime*.6,W.lifeVariance=.5,W.spin=0,W.tint=null,W.time=F.uTime.value,this.motes.emit(Math.round(e.seedMotes*t.particleCount),W),this.ctx.flash.trigger(A(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.4*t.explosionIntensity}_muzzleMotes(){let e=w.growth,t=w.global;W.position=ir.copy(this._lightAt),W.radius=.28,W.direction=ar.copy(this._facing).setY(this._facing.y+.3).normalize(),W.speed=e.moteSpeed*2.6,W.speedVariance=.9,W.spread=1,W.inherit=null,W.anchor=null,W.size=.1,W.sizeVariance=.8,W.life=e.moteLifetime*.7,W.lifeVariance=.5,W.spin=0,W.tint=null,W.time=F.uTime.value,this.motes.emit(Math.round(46*t.particleCount),W)}_cutFx(e,t,n){let r=w.growth,i=w.global,a=F.uTime.value;nr.copy(e.cutPoint),ar.set(t,.5,n).normalize(),W.position=nr,W.radius=.18,W.direction=ar,W.speed=r.cutSpeed,W.speedVariance=.85,W.spread=.8,W.inherit=null,W.anchor=null,W.size=.1,W.sizeVariance=.8,W.life=r.moteLifetime*.8,W.lifeVariance=.5,W.spin=0,W.tint=null,W.time=a,this.motes.emit(Math.round(r.cutMotes*i.particleCount),W),W.speed=r.cutSpeed*.7,W.size=.18,W.life=r.driftLifetime*.7,W.spin=r.driftSpin,this.drift.emit(Math.round(r.cutLeaves*i.particleCount),W),this.ctx.bursts.spawn(gt.AIR,nr,{radius:.1,endRadius:r.cutBurst*i.explosionIntensity,life:.22,intensity:1.2,opacity:.22,fresnel:3,displace:.5,colorA:A(r.colorBurstA),colorB:A(r.colorBurstB),colorC:A(r.colorBurstC)})}_creepFx(e){let t=w.growth,n=w.global,r=F.uTime.value,i=Math.round(this.moteEmitter.tick(e,t.creepRate)*n.particleCount);if(i>0){W.direction=ar.copy(this.direction).multiplyScalar(.25).setY(1).normalize(),W.speed=t.moteSpeed*1.3,W.speedVariance=.8,W.spread=.9,W.inherit=null,W.anchor=null,W.size=.09,W.sizeVariance=.7,W.life=t.moteLifetime*.55,W.lifeVariance=.5,W.spin=0,W.tint=null,W.time=r;let e=i,n=Math.ceil(i/Math.min(i,tr));for(;e>0;)this.pointAt(D(.15,1)*this.u,nr).setY(.08),W.position=nr,W.radius=.26,this.motes.emit(Math.min(n,e),W),e-=n}let a=1/Math.max(.05,t.trailRate);for(;this.front-this._markDistance>=a;){this._markDistance+=a;let e=T(this._markDistance/this.length);this.pointAt(e,nr),nr.x+=this.side.x*D(-.45,.45),nr.z+=this.side.z*D(-.45,.45),this.ctx.decals.spawn(z.SCORCH,nr,{radius:t.stainRadius*D(.6,1.1),life:t.stainLife*.6,intensity:t.stainIntensity*.8,colorA:A(t.colorStain),colorB:A(t.colorStainEdge),height:.024})}}_auraFx(e,t){let n=w.growth,r=w.global,i=F.uTime.value;this._centrePoint(rr);let a=this.radius,o=n.vineHeight,s=1+this._pulse*n.pulseDepth,c=Math.round(this.moteEmitter.tick(e,n.moteRate*t*s)*r.particleCount);if(c>0){W.direction=ar.set(0,1,0),W.speed=n.moteSpeed,W.speedVariance=.75,W.spread=.6,W.inherit=null,W.anchor=null,W.size=.09,W.sizeVariance=.7,W.life=n.moteLifetime,W.lifeVariance=.5,W.spin=0,W.tint=null,W.time=i;let e=Math.ceil(c/Math.min(c,tr));for(;c>0;){let t=Math.random()*Zn,r=a*n.vineSeat*D(.7,1.15);nr.set(rr.x+Math.cos(t)*r,D(.05,o*.95),rr.z+Math.sin(t)*r),W.position=nr,W.radius=.3,this.motes.emit(Math.min(e,c),W),c-=e}}let l=Math.round(this.pollenEmitter.tick(e,n.pollenRate*t)*r.particleCount);l>0&&(ir.copy(this._bloomState.uCentre.value),W.position=ir,W.radius=a*.45,W.direction=ar.set(0,-.2,0).normalize(),W.speed=n.pollenSpeed,W.speedVariance=.9,W.spread=1,W.size=.11,W.sizeVariance=.7,W.life=n.pollenLifetime,W.lifeVariance=.4,W.spin=0,W.time=i,this.pollen.emit(l,W));let u=Math.round(this.mistEmitter.tick(e,n.mistRate*t)*r.particleCount);if(u>0){let e=Math.random()*Zn,t=a*D(.5,1.05);nr.set(rr.x+Math.cos(e)*t,.14,rr.z+Math.sin(e)*t),W.position=nr,W.radius=a*.2,W.direction=ar.set(Math.cos(e)*n.mistSpread,.3,Math.sin(e)*n.mistSpread).normalize(),W.speed=n.mistSpeed,W.speedVariance=.7,W.spread=.8,W.size=.85,W.sizeVariance=.5,W.life=n.mistLifetime,W.lifeVariance=.4,W.spin=.3,W.time=i,this.mist.emit(u,W)}let d=Math.round(this.driftEmitter.tick(e,n.driftRate*t)*r.particleCount);if(d>0){let e=Math.random()*Zn,t=a*n.vineSeat*D(.6,1.1);nr.set(rr.x+Math.cos(e)*t,D(o*.35,o*1.05),rr.z+Math.sin(e)*t),W.position=nr,W.radius=.35,W.direction=ar.set(Math.cos(e)*.4,.2,Math.sin(e)*.4).normalize(),W.speed=n.driftSpeed,W.speedVariance=.8,W.spread=.7,W.size=.16,W.sizeVariance=.6,W.life=n.driftLifetime,W.lifeVariance=.45,W.spin=n.driftSpin,W.time=i,this.drift.emit(d,W)}}onTravel(e){this._sync(1,0),this._frontPoint(this.position),this.position.y+=.35,this._creepFx(e),this.ctx.shake.rumble(w.growth.rumble*w.global.cameraShake,e)}onImpact(){let e=w.growth,t=w.global,n=F.uTime.value;this._bloomTime=0;let r=this._centrePoint(rr);this.ctx.bursts.spawn(gt.AIR,r,{radius:e.rootBurst*.2,endRadius:e.rootBurst*t.explosionIntensity,life:.42,intensity:e.rootIntensity,opacity:.4,fresnel:2.4,displace:.4,squash:.5,colorA:A(e.colorBurstA),colorB:A(e.colorBurstB),colorC:A(e.colorBurstC)}),this.ctx.decals.spawn(z.SHOCKWAVE,r,{radius:this.radius*1.25*t.explosionIntensity,life:.8,width:.05,intensity:.9,colorA:A(e.colorSigil),colorB:A(e.colorSigilCore)}),this.ctx.decals.spawn(z.SCORCH,r,{radius:this.radius*.95,life:e.stainLife,intensity:e.stainIntensity,colorA:A(e.colorStain),colorB:A(e.colorStainEdge),height:.012}),W.position=r,W.radius=this.radius*.6,W.direction=ar.set(0,1,0),W.speed=e.moteSpeed*3,W.speedVariance=.9,W.spread=.9,W.inherit=null,W.anchor=null,W.size=.12,W.sizeVariance=.85,W.life=e.moteLifetime*1.3,W.lifeVariance=.6,W.spin=0,W.tint=null,W.time=n,this.motes.emit(Math.round(e.rootMotes*t.particleCount),W),W.radius=this.radius*.7,W.speed=e.driftSpeed*2.4,W.spread=1,W.size=.17,W.life=e.driftLifetime,W.spin=e.driftSpin,this.drift.emit(Math.round(e.rootLeaves*t.particleCount),W),W.radius=this.radius*.75,W.speed=e.mistSpeed*3.2,W.spread=1,W.size=1.3,W.life=e.mistLifetime*1.1,W.spin=.35,this.mist.emit(Math.round(e.rootMist*t.particleCount),W),this.ctx.shake.add(e.rootShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),18),this.lightBoost=e.lightIntensity*1.1*t.explosionIntensity}onFade(e,t){let n=w.growth,r=w.global,i=this._bloomTime;this._bloomTime+=e;let a=t<=1?0:T(t-1),o=1-k.inQuad(a);this._pulsePhase+=e*Math.max(0,n.pulseRate),this._pulse=sr(this._pulsePhase)*(1-a*.6);let s=n.bloomDelay+n.bloomTime;i<s&&this._bloomTime>=s&&e>0&&this._bloomFx(),this._aim(e,o),this._stepLances(e),this._sync(o,a),this._centrePoint(this.position),this.position.y=E(.4,this._bloomState.uCentre.value.y,T(n.lightHeight)*this._bloomLift()),this._auraFx(e,o*(t<=1?1:.35)),this.ctx.shake.rumble(n.holdShake*o*r.cameraShake,e),a>0&&!this._shed&&e>0&&(this._shed=!0,this._witherFx())}_bloomFx(){let e=w.growth,t=w.global,n=F.uTime.value;ir.copy(this._lightAt),this.ctx.bursts.spawn(gt.AIR,ir,{radius:.3,endRadius:e.bloomScale*2.6*t.explosionIntensity,life:.5,intensity:1.6,opacity:.45,fresnel:2.2,displace:.35,colorA:A(e.colorBurstA),colorB:A(e.colorBurstB),colorC:A(e.colorBurstC)}),W.position=ir,W.radius=e.bloomScale*.7,W.direction=ar.set(0,1,0),W.speed=e.moteSpeed*2.2,W.speedVariance=.9,W.spread=1,W.inherit=null,W.anchor=null,W.size=.1,W.sizeVariance=.8,W.life=e.moteLifetime*1.2,W.lifeVariance=.5,W.spin=0,W.tint=null,W.time=n,this.motes.emit(Math.round(e.bloomMotes*t.particleCount),W),W.speed=e.pollenSpeed*3,W.size=.12,W.life=e.pollenLifetime,this.pollen.emit(Math.round(e.bloomPollen*t.particleCount),W),W.speed=e.driftSpeed*2,W.size=.17,W.life=e.driftLifetime,W.spin=e.driftSpin,this.drift.emit(Math.round(e.bloomLeaves*t.particleCount),W),this.ctx.shake.add(e.bloomShake*t.explosionIntensity*t.cameraShake,2.6,20),this.ctx.flash.trigger(A(e.colorFlash),e.bloomFlash*t.explosionIntensity),this.lightBoost=Math.max(this.lightBoost,e.lightIntensity*.8*t.explosionIntensity)}_witherFx(){let e=w.growth,t=w.global;this._centrePoint(rr),W.position=nr.set(rr.x,e.vineHeight*.55,rr.z),W.radius=this.radius*e.vineSeat,W.direction=ar.set(0,-.15,0).normalize(),W.speed=e.driftSpeed*1.4,W.speedVariance=.9,W.spread=1,W.inherit=null,W.anchor=null,W.size=.17,W.sizeVariance=.7,W.life=e.driftLifetime*1.2,W.lifeVariance=.5,W.spin=e.driftSpin,W.tint=null,W.time=F.uTime.value,this.drift.emit(Math.round(e.witherLeaves*t.particleCount),W)}onDestroy(){for(let e of this._lanceSlots)this._retireLance(e);this._mark=null,this._shed=!1,this._targets.length=0,this.sigil.visible=!1,this.vines.visible=!1,this.foliage.visible=!1,this.petals.visible=!1,this.core.visible=!1,this.halo.visible=!1,this.lances.visible=!1,this.sigilMaterial.uniforms.uFade.value=0,this._bloomState.uFade.value=0,this._bloomState.uOpen.value=0,this._shape.uGrow.value=0}dispose(){this.sigilGeometry.dispose(),this.vineGeometry.dispose(),this.leafGeometry.dispose(),this.petalGeometry.dispose(),this.coreGeometry.dispose(),this.haloGeometry.dispose(),this.lanceGeometry.dispose(),this.sigilMaterial.dispose(),this.vineMaterial.userData.depth.dispose(),this.vineMaterial.dispose(),this.leafMaterial.userData.depth.dispose(),this.leafMaterial.dispose(),this.petalMaterial.userData.depth.dispose(),this.petalMaterial.dispose(),this.coreMaterial.dispose(),this.haloMaterial.dispose(),this.lanceMaterial.dispose(),super.dispose()}},lr=Object.freeze({WIRE:0,FILL:1,AURA:2,WAKE:3,WARP:4}),ur=`
  #define TAU 6.283185307179586
  #define PI  3.141592653589793

  uniform float uTime;
  uniform float uSeed;

  /* --- the cast's state --- */
  uniform float uForm;        // how much of the body exists, head → tail
  uniform float uShatter;     // 0..1, the body coming apart
  uniform float uFade;        // master dim
  uniform float uFormEdge;    // width of the hot edge on the materialising front
  uniform float uFormRough;   // how ragged that front is
  uniform float uFormGlow;

  /* --- the swim --- */
  uniform float uSway;
  uniform float uSwayWaves;
  uniform float uSwaySpeed;
  uniform float uSwayRoot;
  uniform float uSwayPitch;
  uniform float uSwayPitchWaves;

  /* --- per pass --- */
  uniform float uInflate;
  uniform float uGain;
  uniform float uOpacity;
  uniform float uSoftFade;

  /* --- the shatter --- */
  uniform float uShatterSpread;
  uniform float uShatterSpin;
  uniform float uShatterStagger;

  /* --- the wake --- */
  uniform float uGhostLag;
  uniform float uGhostTimeLag;
  uniform float uGhostInflate;
  uniform float uGhostFade;
  uniform float uGhostErode;
  uniform float uGhostErodeScale;

  /* --- the wireframe --- */
  uniform float uWireWidth;
  uniform float uWireFloor;
  uniform float uWireSolid;
  uniform float uWireGain;
  uniform float uWireHalo;
  uniform float uWireHaloGain;
  uniform float uFacetFill;
  uniform float uFacetRim;
  uniform float uFacetPower;
  uniform float uScanDepth;
  uniform float uScanFreq;
  uniform float uScanSpeed;
  uniform float uPulse;
  uniform float uPulseFreq;
  uniform float uPulseSpeed;
  uniform float uPulseSharp;
  uniform float uGlitch;
  uniform float uGlitchRate;
  uniform float uGlitchGain;
  uniform float uHeadHeat;
  uniform float uHeadLength;

  /* --- the energy fill --- */
  uniform float uFillCore;
  uniform float uCloudDepth;
  uniform float uCloudScale;
  uniform float uCloudFlow;

  /* --- the aura --- */
  uniform float uAuraRim;
  uniform float uAuraBreak;

  /* --- the warp --- */
  uniform float uWarpStrength;
  uniform float uWarpScale;
  uniform float uWarpSpeed;

  uniform vec3 uColorWire;
  uniform vec3 uColorHot;
  uniform vec3 uColorFacet;
  uniform vec3 uColorFillCore;
  uniform vec3 uColorFillEdge;
  uniform vec3 uColorAura;
  uniform vec3 uColorGhost;

  uniform float uShaderIntensity;
  uniform float uGlobalGlow;
`,dr=`
  ${ur}

  attribute vec3 aBary;
  attribute vec3 aFacet;
  attribute vec3 aBurst;
  attribute float aSeed;
  #ifdef GHOSTS
    attribute float aGhost;
  #endif

  varying vec3 vBary;
  varying vec3 vLocal;
  varying vec3 vNormal;
  varying vec3 vViewNormal;
  varying vec3 vView;
  varying vec3 vWorld;
  varying float vS;
  varying float vSeed;
  varying float vShatter;
  varying float vGhost;
  varying float vViewZ;

  /**
   * The spine, in canonical body space.
   *
   * s runs 0 at the nose to 1 at the tail tip. The lateral wave is the swim;
   * the vertical one is slower and out of phase with it, which is what keeps the
   * motion from reading as a flat cardboard cut-out weaving left and right.
   * Amplitude grows from uSwayRoot at the head to full at the tail, so the
   * head leads and the body is dragged after it.
   */
  vec2 spineAt(float s, float time) {
    float amp = uSway * mix(uSwayRoot, 1.0, s);
    float lateral = sin((s * uSwayWaves - time * uSwaySpeed) * TAU + uSeed * 6.1);
    float vertical = sin((s * uSwayPitchWaves - time * uSwaySpeed * 0.61) * TAU + uSeed * 2.7 + 1.31);
    return vec2(lateral * amp, vertical * amp * uSwayPitch);
  }

  /* Rodrigues: rotate v about the unit axis by angle. */
  vec3 rotateAxis(vec3 v, vec3 axis, float angle) {
    float c = cos(angle);
    return v * c + cross(axis, v) * sin(angle) + axis * dot(axis, v) * (1.0 - c);
  }

  /**
   * Place a point of the rest body on the swimming one.
   *
   * The frames come back as well because the *normal* has to travel with the
   * bend — a deformed position with an undeformed normal reads as a decal
   * sliding over a still object, and every rim term in this file would lie.
   */
  vec3 deform(vec3 rest, float time, out vec3 fwd, out vec3 right, out vec3 up) {
    float s = clamp(0.5 - rest.z, 0.0, 1.0);
    const float H = 0.014;

    vec3 c0 = vec3(spineAt(s, time), 0.5 - s);
    vec3 c1 = vec3(spineAt(s + H, time), 0.5 - s - H);

    fwd = normalize(c0 - c1);
    right = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));
    up = cross(fwd, right);
    return c0 + right * rest.x + up * rest.y;
  }

  void main() {
    float ghost = 0.0;
    #ifdef GHOSTS
      // Index 0 is the first copy *behind* the body, not the body itself — the
      // other passes already draw that.
      ghost = aGhost + 1.0;
    #endif
    float time = uTime - ghost * uGhostTimeLag;

    vec3 fwd, right, up;
    vec3 pos = deform(position, time, fwd, right, up);
    vec3 nrm = normalize(right * normal.x + up * normal.y + fwd * normal.z);

    pos += nrm * (uInflate + ghost * uGhostInflate);
    // Straight back down the flight line: the model matrix puts local +Z on the
    // heading, so a lag in local z *is* a lag along the path.
    pos.z -= ghost * uGhostLag;

    float shatter = 0.0;
    if (uShatter > 0.0) {
      // Every facet is rebuilt about its own centroid, carried through the same
      // deformation, so the body tears apart mid-swim.
      vec3 ffwd, fright, fup;
      vec3 centre = deform(aFacet, time, ffwd, fright, fup);
      centre.z -= ghost * uGhostLag;

      // Staggered per facet: the head lets go first and the tail hangs on, which
      // is what makes it read as a body coming apart rather than as a puff.
      float delay = aSeed * uShatterStagger;
      shatter = clamp((uShatter - delay) / max(1e-3, 1.0 - uShatterStagger), 0.0, 1.0);

      vec3 rel = pos - centre;
      float spin = shatter * uShatterSpin * (aSeed - 0.5) * TAU;
      rel = rotateAxis(rel, aBurst, spin);
      // Shards shrink as they fly: the debris thins out instead of hanging in
      // the air as a cloud of full-size triangles.
      rel *= 1.0 - shatter * 0.6;

      pos = centre + aBurst * (shatter * shatter * uShatterSpread * (0.45 + aSeed))
          + rel
          + vec3(0.0, -shatter * shatter * uShatterSpread * 0.35, 0.0);
      nrm = rotateAxis(nrm, aBurst, spin);
    }

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vec4 mv = viewMatrix * world;

    vBary = aBary;
    vLocal = position;
    vSeed = aSeed;
    vS = clamp(0.5 - position.z, 0.0, 1.0);
    vShatter = shatter;
    vGhost = ghost;
    vWorld = world.xyz;
    // The model matrix is a rigid frame with one uniform scale on it, so this is
    // the normal matrix and no inverse-transpose is needed.
    vNormal = normalize(mat3(modelMatrix) * nrm);
    vViewNormal = normalize(normalMatrix * nrm);
    vView = cameraPosition - world.xyz;
    vViewZ = mv.z;

    gl_Position = projectionMatrix * mv;
  }
`,fr=`
  ${ur}

  uniform sampler2D uSceneDepth;
  uniform vec2 uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;

  varying vec3 vBary;
  varying vec3 vLocal;
  varying vec3 vNormal;
  varying vec3 vViewNormal;
  varying vec3 vView;
  varying vec3 vWorld;
  varying float vS;
  varying float vSeed;
  varying float vShatter;
  varying float vGhost;
  varying float vViewZ;

  ${N}
  ${P}

  void main() {
    /* ---- the reveal: the body exists from the nose back to uForm ---- */
    // Ragged, and welded to the body rather than to the world, so the front
    // crawls down the animal instead of the animal sliding through a curtain.
    float ragged = snoise(vec3(vLocal.xy * 11.0, vS * 6.0 + uSeed * 3.7)) * uFormRough;
    float grow = uForm - vS + ragged;
    if (grow < 0.0) discard;
    float front = 1.0 - smoothstep(0.0, max(uFormEdge, 1e-3), grow);

    vec3 normal = normalize(vNormal);
    vec3 view = normalize(vView);
    float facing = clamp(abs(dot(view, normal)), 0.0, 1.0);

    float alpha = 0.0;
    vec3 color = vec3(0.0);

    #if PASS == 4                                     /* WARP */
      // Rim-weighted, like real refraction: the offset is largest where the
      // surface turns away, and nil where we look straight through it.
      float rim = pow(1.0 - facing, 2.0);
      vec2 wobble = vec2(
        snoise(vec3(vWorld.xz * uWarpScale, uTime * uWarpSpeed)),
        snoise(vec3(vWorld.xz * uWarpScale + 31.7, uTime * uWarpSpeed + 5.1))
      );
      vec2 offset = normalize(vViewNormal.xy + wobble * 0.35 + 1e-4) * rim;
      float strength = uWarpStrength * uShaderIntensity * rim * uFade;
      if (strength < 0.002) discard;
      gl_FragColor = vec4(offset * 0.5 + 0.5, strength, rim);
      return;
    #endif

    #if PASS == 0                                     /* WIRE */
      /*
       * A constant-width wireframe: the barycentric minimum divided by its own
       * screen-space derivative is the distance to the nearest edge *in pixels*,
       * so the mesh reads at the same weight whether the serpent is at the
       * caster's feet or twenty-five metres downrange. Interpolating a width in
       * body space instead would thicken the far end into a solid.
       */
      float w = min(min(vBary.x, vBary.y), vBary.z);
      float pix = max(fwidth(w), 1e-6);
      float d = w / pix;
      float edge = 1.0 - smoothstep(uWireWidth, uWireWidth + 1.2, d);
      float halo = exp(-d / max(uWireHalo, 0.1));

      /*
       * ... and the same argument applied to the *mesh*, which is what stops the
       * head reading as a white lump. Two thirds of this animal's triangles are
       * in its jaws; once one of them is only a few pixels across, its three
       * edges overlap and the "wireframe" there fills in solid. One over fwidth is
       * the triangle's inradius in pixels, so fading the wire out below a few of
       * them is the mesh-density equivalent of a mip chain — the dense head
       * dissolves into the energy fill behind it instead of clipping to white,
       * and the sparse body keeps its lines.
       */
      float dense = smoothstep(uWireFloor, uWireFloor * 4.0, 1.0 / pix);
      // What the fade takes out comes back as an even glow over the facet, so
      // the head — and the whole animal, seen from across the arena — reads as a
      // lit body rather than dissolving. The construct is *drawn* as a mesh up
      // close and *is* a shape at distance, and nothing about it dims in
      // between.
      float solid = (1.0 - dense) * uWireSolid;

      /* holographic banding, running down the body */
      float scan = mix(1.0, 0.5 + 0.5 * sin((vS * uScanFreq - uTime * uScanSpeed) * TAU), uScanDepth);

      /* charge running head-ward along the mesh */
      float phase = fract(vS * uPulseFreq + uTime * uPulseSpeed);
      float pulse = pow(1.0 - abs(phase * 2.0 - 1.0), max(uPulseSharp, 0.05)) * uPulse;

      /* a few facets misfiring each frame — the thing is being *computed* */
      float flicker = step(1.0 - uGlitch, hash13(vec3(vSeed * 37.0, floor(uTime * uGlitchRate), 1.7)));

      /* the interior: almost nothing, plus a rim so the volume is legible */
      float rim = pow(1.0 - facing, max(uFacetPower, 0.05)) * uFacetRim;
      float body = uFacetFill + rim;

      /* heat at the nose, where it is going through the air */
      float head = (1.0 - smoothstep(0.0, max(uHeadLength, 1e-3), vS)) * uHeadHeat;

      float wire = (edge * uWireGain * dense + halo * uWireHaloGain * dense + solid * uWireGain) * scan;
      wire *= 1.0 + pulse + flicker * uGlitchGain;

      float energy = wire + body + head + front * uFormGlow;
      color = mix(uColorFacet, uColorWire, clamp(wire * 0.8, 0.0, 1.0));
      color = mix(color, uColorHot, clamp(pulse * 0.8 + head + front, 0.0, 1.0));
      color *= energy;
      alpha = clamp(energy * 0.85, 0.0, 1.0);

    #elif PASS == 1                                   /* FILL */
      /*
       * Weighted the opposite way to a rim: brightest where the view ray runs
       * *through* the body, which is a volume integral done for the price of a
       * pow. The clouds are sampled in body space so they are carried by the
       * animal rather than swum through.
       */
      float core = pow(facing, max(uFillCore, 0.05));
      float clouds = fbm3(vec3(vLocal.xy * uCloudScale, vS * uCloudScale * 0.55 - uTime * uCloudFlow + uSeed)) * 0.5 + 0.5;
      clouds = mix(1.0, clouds, uCloudDepth);

      float energy = core * clouds;
      color = mix(uColorFillEdge, uColorFillCore, clamp(core * 1.5, 0.0, 1.0));
      color = mix(color, uColorHot, front * 0.8);
      color *= energy + front * 0.6;
      alpha = clamp(energy * 0.9 + front * 0.3, 0.0, 1.0);

    #elif PASS == 2                                   /* AURA */
      float rim = pow(1.0 - facing, max(uAuraRim, 0.05));
      // Broken up, or the shell reads as a second skin sitting off the body.
      float grain = mix(1.0, snoise01(vec3(vLocal.xy * 6.0, vS * 4.0 - uTime * 0.6)), uAuraBreak);
      float energy = rim * grain;
      color = uColorAura * energy;
      alpha = clamp(energy, 0.0, 1.0);

    #elif PASS == 3                                   /* WAKE */
      // Each copy is fainter and coarser than the one in front of it. The tail
      // weighting keeps the ghosts off the nose, where they would only smear the
      // silhouette the wire pass is carrying.
      float decay = pow(uGhostFade, vGhost);
      float tail = smoothstep(0.0, 0.35, vS);
      float rim = pow(1.0 - facing, 1.7) + 0.22;
      float erode = fbm3(vec3(vWorld.xz * uGhostErodeScale, vWorld.y * uGhostErodeScale - uTime * 0.7)) * 0.5 + 0.5;
      erode = mix(1.0, erode, uGhostErode);

      float energy = rim * decay * tail * erode;
      color = mix(uColorGhost, uColorFillEdge, clamp(1.0 - decay, 0.0, 1.0)) * energy;
      alpha = clamp(energy, 0.0, 1.0);
    #endif

    /* ---- shards dim as they fly, so the debris resolves rather than piles up ---- */
    alpha *= 1.0 - vShatter * 0.55;
    color *= 1.0 - vShatter * 0.3;

    alpha *= uFade * uOpacity;
    color *= uGain * uShaderIntensity;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    // Soft shoulder, and a hard one by this project's standards. Five additive
    // passes over one body clip to a white sausage the moment two of them
    // overlap, and what is lost when they do is the *hue* — a neon construct
    // that reads white is just a bright shape. Rolling off here keeps the cyan
    // in the highlights instead of letting the tone map take it.
    color /= 1.0 + color * 0.22;
    gl_FragColor = vec4(color, alpha);
  }
`;function pr(e){let t=e===lr.WAKE,n=e===lr.WARP,r={PASS:e};t&&(r.GHOSTS=``);let i=new f({name:`CyberSerpent:${e}`,defines:r,transparent:!0,depthWrite:!1,depthTest:!n,blending:n?1:2,side:2,toneMapped:!1,uniforms:I({uSeed:{value:0},uForm:{value:1},uShatter:{value:0},uFade:{value:1},uFormEdge:{value:.06},uFormRough:{value:.05},uFormGlow:{value:2.2},uSway:{value:.035},uSwayWaves:{value:1.6},uSwaySpeed:{value:1.7},uSwayRoot:{value:.25},uSwayPitch:{value:.5},uSwayPitchWaves:{value:1.1},uInflate:{value:0},uGain:{value:1},uOpacity:{value:1},uSoftFade:{value:.5},uShatterSpread:{value:.5},uShatterSpin:{value:1.4},uShatterStagger:{value:.55},uGhostLag:{value:.12},uGhostTimeLag:{value:.03},uGhostInflate:{value:.004},uGhostFade:{value:.62},uGhostErode:{value:.8},uGhostErodeScale:{value:1.4},uWireWidth:{value:.7},uWireFloor:{value:1.5},uWireSolid:{value:.45},uWireGain:{value:1.5},uWireHalo:{value:3.5},uWireHaloGain:{value:.55},uFacetFill:{value:.045},uFacetRim:{value:.5},uFacetPower:{value:2.6},uScanDepth:{value:.3},uScanFreq:{value:26},uScanSpeed:{value:3},uPulse:{value:1.4},uPulseFreq:{value:2.2},uPulseSpeed:{value:1.1},uPulseSharp:{value:5},uGlitch:{value:.02},uGlitchRate:{value:14},uGlitchGain:{value:2.5},uHeadHeat:{value:.7},uHeadLength:{value:.12},uFillCore:{value:2.4},uCloudDepth:{value:.7},uCloudScale:{value:7},uCloudFlow:{value:1.6},uAuraRim:{value:3.2},uAuraBreak:{value:.45},uWarpStrength:{value:.7},uWarpScale:{value:1.2},uWarpSpeed:{value:1.4},uColorWire:{value:new p(.45,.95,1)},uColorHot:{value:new p(1,1,1)},uColorFacet:{value:new p(.05,.35,.7)},uColorFillCore:{value:new p(.75,.95,1)},uColorFillEdge:{value:new p(.12,.45,.95)},uColorAura:{value:new p(.1,.55,1)},uColorGhost:{value:new p(.4,.8,1)}}),vertexShader:dr,fragmentShader:fr});return i.userData.sync=t=>{let n=w.cyber,r=w.global,a=i.uniforms;switch(a.uSeed.value=t.seed,a.uForm.value=t.form,a.uShatter.value=t.shatter,a.uFade.value=t.fade,a.uFormEdge.value=n.formEdge,a.uFormRough.value=n.formRough*r.noiseStrength,a.uFormGlow.value=n.formGlow,a.uSway.value=n.sway,a.uSwayWaves.value=n.swayWaves,a.uSwaySpeed.value=n.swaySpeed*r.animationSpeed,a.uSwayRoot.value=n.swayRoot,a.uSwayPitch.value=n.swayPitch,a.uSwayPitchWaves.value=n.swayPitchWaves,a.uShatterSpread.value=n.shatterSpread,a.uShatterSpin.value=n.shatterSpin,a.uShatterStagger.value=n.shatterStagger,a.uGhostLag.value=n.ghostLag,a.uGhostTimeLag.value=n.ghostTimeLag,a.uGhostInflate.value=n.ghostInflate,a.uGhostFade.value=n.ghostFade,a.uGhostErode.value=n.ghostErode*r.noiseStrength,a.uGhostErodeScale.value=n.ghostErodeScale*r.noiseFrequency,a.uWireWidth.value=n.wireWidth,a.uWireFloor.value=n.wireFloor,a.uWireSolid.value=n.wireSolid,a.uWireGain.value=n.wireGain,a.uWireHalo.value=n.wireHalo,a.uWireHaloGain.value=n.wireHaloGain,a.uFacetFill.value=n.facetFill,a.uFacetRim.value=n.facetRim*r.fresnel,a.uFacetPower.value=n.facetPower,a.uScanDepth.value=n.scanDepth,a.uScanFreq.value=n.scanFreq,a.uScanSpeed.value=n.scanSpeed*r.noiseSpeed,a.uPulse.value=n.pulse,a.uPulseFreq.value=n.pulseFreq,a.uPulseSpeed.value=n.pulseSpeed*r.noiseSpeed,a.uPulseSharp.value=n.pulseSharp,a.uGlitch.value=n.glitch*r.randomness,a.uGlitchRate.value=n.glitchRate,a.uGlitchGain.value=n.glitchGain,a.uHeadHeat.value=n.headHeat,a.uHeadLength.value=n.headLength,a.uFillCore.value=n.fillCore,a.uCloudDepth.value=n.cloudDepth*r.noiseStrength,a.uCloudScale.value=n.cloudScale*r.noiseFrequency,a.uCloudFlow.value=n.cloudFlow*r.noiseSpeed,a.uAuraRim.value=n.auraRim,a.uAuraBreak.value=n.auraBreak,a.uWarpStrength.value=n.warpStrength*r.distortion,a.uWarpScale.value=n.warpScale*r.noiseFrequency,a.uWarpSpeed.value=n.warpSpeed*r.noiseSpeed,a.uColorWire.value.copy(A(n.colorWire)),a.uColorHot.value.copy(A(n.colorHot)),a.uColorFacet.value.copy(A(n.colorFacet)),a.uColorFillCore.value.copy(A(n.colorFillCore)),a.uColorFillEdge.value.copy(A(n.colorFillEdge)),a.uColorAura.value.copy(A(n.colorAura)),a.uColorGhost.value.copy(A(n.colorGhost)),e){case lr.WIRE:a.uInflate.value=0,a.uGain.value=n.wireIntensity,a.uOpacity.value=n.wireOpacity*r.opacity,a.uSoftFade.value=n.softFade;break;case lr.FILL:a.uInflate.value=n.fillInflate,a.uGain.value=n.fillIntensity,a.uOpacity.value=n.fillOpacity*r.opacity,a.uSoftFade.value=n.softFade;break;case lr.AURA:a.uInflate.value=n.auraInflate,a.uGain.value=n.auraIntensity,a.uOpacity.value=n.auraOpacity*r.opacity,a.uSoftFade.value=n.softFade*1.6;break;case lr.WAKE:a.uInflate.value=n.ghostInflate,a.uGain.value=n.ghostIntensity,a.uOpacity.value=n.ghostOpacity*r.opacity,a.uSoftFade.value=n.softFade*2.2;break;default:a.uInflate.value=n.warpInflate,a.uGain.value=1,a.uOpacity.value=1;break}},i}var mr=`
  #define TAU 6.283185307179586
  #define PI  3.141592653589793

  attribute float aStrand;

  uniform float uTime;
  uniform vec3  uHead;      // the nose, in world space
  uniform vec3  uDir;       // unit heading
  uniform vec3  uSide;
  uniform vec3  uUp;
  uniform float uSeed;
  uniform float uStrands;
  uniform float uSpan;      // metres of path the ribbons reach back over
  uniform float uTurns;
  uniform float uSpin;
  uniform float uRadius;
  uniform float uSwell;
  uniform float uWidth;
  uniform float uWidthTip;
  uniform float uWander;
  uniform float uWanderScale;
  uniform float uWanderSpeed;
  uniform float uFade;

  varying float vT;
  varying float vV;
  varying float vStrand;
  varying float vViewZ;

  ${N}

  /* Where strand 'phase' sits at t — 0 at the nose, 1 at the far tail. */
  vec3 pathAt(float t, float phase, float radius, float pitch) {
    vec3 axis = uHead - uDir * (t * uSpan);

    // Opens behind the head, closes to a point at the end. uSwell slides the
    // fattest part of the ribbon up and down the path.
    float profile = sin(pow(clamp(t, 0.0, 1.0), max(uSwell, 0.05)) * PI);
    float r = radius * profile;

    float angle = phase + t * pitch * TAU - uTime * uSpin * TAU;
    axis += (uSide * cos(angle) + uUp * sin(angle)) * r;

    // ... and a slow push off the axis, so the helix breathes.
    float w = uWander * profile;
    axis += uSide * snoise(vec3(t * uWanderScale, uTime * uWanderSpeed, phase)) * w;
    axis += uUp * snoise(vec3(t * uWanderScale + 19.7, uTime * uWanderSpeed, phase + 4.3)) * w;
    return axis;
  }

  void main() {
    float strand = aStrand;
    float roll = hash11(strand * 7.13 + uSeed);
    float roll2 = hash11(strand * 3.71 + uSeed + 11.3);

    // Evenly spaced around the axis, then jittered — evenly spaced alone makes
    // the strands read as one rotating cage.
    float phase = (strand / max(uStrands, 1.0)) * TAU + roll * 1.7 + uSeed;
    float radius = uRadius * (0.7 + roll * 0.65);
    float pitch = uTurns * (0.75 + roll2 * 0.6) * (roll2 > 0.5 ? 1.0 : -1.0);

    float t = clamp(position.x, 0.0, 1.0);
    const float H = 0.012;
    vec3 p0 = pathAt(t, phase, radius, pitch);
    vec3 p1 = pathAt(min(t + H, 1.0), phase, radius, pitch);
    vec3 tangent = normalize(p1 - p0 + 1e-6);

    vec3 toEye = normalize(cameraPosition - p0);
    vec3 side = cross(tangent, toEye);
    if (dot(side, side) < 1e-8) side = uSide;
    side = normalize(side);

    // Tapered at both ends: a ribbon that stops dead reads as a cut strip.
    float taper = smoothstep(0.0, 0.06, t) * (1.0 - smoothstep(0.72, 1.0, t));
    float halfWidth = uWidth * mix(1.0, uWidthTip, t) * taper * uFade * (0.7 + roll * 0.6);

    vec3 world = p0 + side * (position.y * halfWidth);

    vT = t;
    vV = position.y;
    vStrand = strand;
    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,hr=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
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

  ${N}
  ${P}

  void main() {
    /* across the ribbon: a soft body with a hard thread down the middle */
    float across = 1.0 - abs(vV);
    float body = pow(clamp(across, 0.0, 1.0), max(uSharp, 0.05));
    float core = pow(clamp(across, 0.0, 1.0), max(uCore, 1.0));

    /* charge running up the ribbon toward the head */
    float phase = fract(vT * uPulseFreq + uTime * uPulseSpeed + vStrand * 0.37);
    float pulse = pow(1.0 - abs(phase * 2.0 - 1.0), 6.0) * uPulse;

    /* the strand is data, not a wire — let it stutter */
    float flicker = snoise01(vec3(vT * uFlickerScale, uTime * uFlickerSpeed, vStrand * 5.1 + uSeed));
    flicker = mix(1.0, flicker, uFlicker);

    float energy = (body * (1.0 + pulse) + core * 1.6) * flicker;
    // The far end goes to nothing: the ribbon dissolves into the wake instead of
    // ending on a line.
    energy *= 1.0 - smoothstep(0.55, 1.0, vT);

    vec3 color = mix(uColorBody, uColorTail, smoothstep(0.15, 0.8, vT));
    color = mix(color, uColorCore, clamp(core + pulse * 0.7, 0.0, 1.0));
    color *= energy * uIntensity * uShaderIntensity;

    float alpha = clamp(energy, 0.0, 1.0) * uOpacity * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    // Rolled off hard, for the same reason the body is: a ribbon that clips is a
    // white noodle, and the one thing these have to stay is *neon*.
    color /= 1.0 + color * 0.18;
    gl_FragColor = vec4(color, alpha);
  }
`;function gr(){let e=new f({name:`NeonTrail`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uHead:{value:new h},uDir:{value:new h(0,0,1)},uSide:{value:new h(1,0,0)},uUp:{value:new h(0,1,0)},uSeed:{value:0},uStrands:{value:5},uSpan:{value:6},uTurns:{value:1.6},uSpin:{value:.4},uRadius:{value:.75},uSwell:{value:.55},uWidth:{value:.09},uWidthTip:{value:.35},uWander:{value:.18},uWanderScale:{value:2.2},uWanderSpeed:{value:.9},uFade:{value:1},uSharp:{value:2.4},uCore:{value:14},uPulse:{value:1.2},uPulseFreq:{value:2.4},uPulseSpeed:{value:1.4},uFlicker:{value:.35},uFlickerScale:{value:7},uFlickerSpeed:{value:2.4},uIntensity:{value:3.4},uOpacity:{value:1},uSoftFade:{value:.4},uColorCore:{value:new p(1,1,1)},uColorBody:{value:new p(.45,.95,1)},uColorTail:{value:new p(.1,.4,1)}}),vertexShader:mr,fragmentShader:hr});return e.userData.sync=t=>{let n=w.cyber,r=w.global,i=e.uniforms;i.uHead.value.copy(t.head),i.uDir.value.copy(t.dir),i.uSide.value.copy(t.side),i.uUp.value.copy(t.up),i.uSeed.value=t.seed,i.uStrands.value=t.strands,i.uSpan.value=t.span,i.uFade.value=t.fade,i.uTurns.value=n.trailTurns,i.uSpin.value=n.trailSpin*r.animationSpeed,i.uRadius.value=n.trailRadius,i.uSwell.value=n.trailSwell,i.uWidth.value=n.trailWidth,i.uWidthTip.value=n.trailWidthTip,i.uWander.value=n.trailWander*r.noiseStrength,i.uWanderScale.value=n.trailWanderScale*r.noiseFrequency,i.uWanderSpeed.value=n.trailWanderSpeed*r.noiseSpeed,i.uSharp.value=n.trailSharp,i.uCore.value=n.trailCore,i.uPulse.value=n.trailPulse,i.uPulseFreq.value=n.trailPulseFreq,i.uPulseSpeed.value=n.trailPulseSpeed*r.noiseSpeed,i.uFlicker.value=n.trailFlicker*r.randomness,i.uFlickerScale.value=n.trailFlickerScale*r.noiseFrequency,i.uFlickerSpeed.value=n.trailFlickerSpeed*r.noiseSpeed,i.uIntensity.value=n.trailIntensity,i.uOpacity.value=n.trailOpacity*r.opacity,i.uSoftFade.value=n.trailSoftFade,i.uColorCore.value.copy(A(n.colorTrailCore)),i.uColorBody.value.copy(A(n.colorTrail)),i.uColorTail.value.copy(A(n.colorTrailTail))},e}var _r=`
  uniform float uSpan;    // metres the board covers along the cast
  uniform float uWidth;   // metres across

  varying vec2 vCast;     // (metres from the caster, metres off the axis)
  varying vec3 vWorld;

  void main() {
    vCast = vec2(uv.x * uSpan, (uv.y - 0.5) * uWidth);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,vr=`
  #define TAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uFront;      // metres the nose has travelled
  uniform float uImpact;     // metres to the impact point
  uniform float uSpan;
  uniform float uWidth;
  uniform float uFade;

  uniform float uCell;
  uniform float uDensity;
  uniform float uJitter;
  uniform float uTrace;
  uniform float uPad;
  uniform float uVia;

  uniform float uLead;       // metres of pre-charge ahead of the nose
  uniform float uDecay;      // 1/metres the glow dies behind it
  uniform float uBase;       // how visible an unlit trace is
  uniform float uGlow;

  uniform float uBlip;
  uniform float uBlipFreq;
  uniform float uBlipSpeed;

  uniform float uUnder;      // the pool of light under the body
  uniform float uUnderLong;
  uniform float uUnderWide;

  uniform float uBlast;      // metres — the impact ring's radius
  uniform float uBlastWidth;
  uniform float uBlastGain;

  uniform float uIntensity;
  uniform float uOpacity;
  uniform vec3  uColorTrace;
  uniform vec3  uColorLive;
  uniform vec3  uColorHot;
  uniform vec3  uColorUnder;

  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec2 vCast;
  varying vec3 vWorld;

  ${N}
  ${P}

  float segmentDist(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    return length(pa - ba * h);
  }

  /* Is there a trace across the edge this cell shares with its d neighbour? */
  float wired(vec2 id, vec2 d, float density) {
    vec2 key = id + max(d, vec2(0.0));
    float tag = abs(d.x) > 0.5 ? 0.0 : 1.0;
    return step(1.0 - density, hash13(vec3(key, tag + uSeed)));
  }

  /** And where it crosses, in the cell's own -0.5..0.5 frame. */
  vec2 gate(vec2 id, vec2 d, float jitter) {
    vec2 key = id + max(d, vec2(0.0));
    float tag = abs(d.x) > 0.5 ? 0.0 : 1.0;
    float slide = (hash13(vec3(key + 17.3, tag + uSeed + 3.0)) - 0.5) * jitter;
    return d * 0.5 + vec2(-d.y, d.x) * slide;
  }

  void route(vec2 id, vec2 f, vec2 node, vec2 d, inout float dist, inout float links) {
    if (wired(id, d, uDensity) < 0.5) return;
    dist = min(dist, segmentDist(f, node, gate(id, d, uJitter)));
    links += 1.0;
  }

  void main() {
    vec2 p = vCast;

    /* ---- how long ago the nose went over this point ---- */
    float behind = uFront - p.x;
    // Ignition at the front, a pre-charge reaching a little way ahead of it, and
    // an exponential cool-down behind.
    float charge = smoothstep(-max(uLead, 0.01), 0.0, behind);
    float live = charge * exp(-max(behind, 0.0) * uDecay);

    /* ---- the board ---- */
    vec2 g = p / max(uCell, 0.05);
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    vec2 node = (hash21(dot(id, vec2(31.7, 57.1)) + uSeed) - 0.5) * uJitter;

    float dist = 1e9;
    float links = 0.0;
    route(id, f, node, vec2( 1.0, 0.0), dist, links);
    route(id, f, node, vec2(-1.0, 0.0), dist, links);
    route(id, f, node, vec2( 0.0, 1.0), dist, links);
    route(id, f, node, vec2( 0.0,-1.0), dist, links);

    // Distances are in cell units; the pixel footprint is in metres.
    float cell = max(uCell, 0.05);
    float footprint = max(fwidth(p.x), fwidth(p.y)) / cell;
    float detail = 1.0 - smoothstep(0.05, 0.4, footprint * cell);

    float traceW = max(uTrace / cell, footprint * 0.85);
    float trace = 1.0 - smoothstep(traceW - footprint, traceW + footprint, dist);
    // Widening to survive the footprint would otherwise *brighten* the far half
    // of the board; scale it back by however much we had to widen it.
    trace *= min(1.0, (uTrace / cell) / max(traceW, 1e-5));
    if (links < 0.5) trace = 0.0;

    /* ---- pads on the junctions, vias on the dead ends ---- */
    float nodeDist = length(f - node);
    float padR = uPad / cell;
    float pad = (1.0 - smoothstep(traceW - footprint, traceW + footprint, abs(nodeDist - padR)))
              * step(2.5, links) * detail;
    float via = (1.0 - smoothstep(uVia / cell, uVia / cell + footprint * 1.5, nodeDist))
              * step(links, 1.5) * step(0.5, links) * detail;

    /* ---- the pool of light the body drags over the floor ---- */
    vec2 q = vec2((p.x - uFront + uUnderLong * 0.45) / max(uUnderLong, 0.05),
                  p.y / max(uUnderWide, 0.05));
    float under = exp(-dot(q, q) * 2.2) * uUnder;

    float board = trace + pad * 0.9 + via * 1.2;
    // Nothing here and nothing under it: most of a 26 m board is empty floor.
    if (board < 0.002 && under < 0.002) discard;

    /* ---- blips running the traces toward the nose ---- */
    float blipPhase = fract(p.x * uBlipFreq - uTime * uBlipSpeed + hash13(vec3(id, 5.0)) * 3.0);
    float blip = pow(1.0 - abs(blipPhase * 2.0 - 1.0), 22.0) * uBlip * trace * live * detail;

    /* ---- the shock ring the impact sends back through the board ---- */
    float ringDist = abs(distance(p, vec2(uImpact, 0.0)) - uBlast);
    float ringW = max(uBlastWidth, footprint * cell * 1.5);
    float ring = (1.0 - smoothstep(0.0, ringW, ringDist)) * uBlastGain;

    /* ---- put it together ---- */
    float energy = board * (uBase + live * uGlow + ring) + blip;
    vec3 color = mix(uColorTrace, uColorLive, clamp(live + ring, 0.0, 1.0));
    color = mix(color, uColorHot, clamp(blip + ring * 0.6 + charge * (1.0 - smoothstep(0.0, 0.6, behind)), 0.0, 1.0));
    color *= energy;
    color += uColorUnder * under;

    float alpha = clamp(energy + under, 0.0, 1.0);
    // Feathered at the sides, so the board has no border.
    alpha *= 1.0 - smoothstep(0.55, 1.0, abs(p.y) / max(uWidth * 0.5, 0.01));
    alpha *= smoothstep(0.0, 0.6, p.x) * (1.0 - smoothstep(uSpan - 0.8, uSpan, p.x));
    alpha *= uFade * uOpacity;
    if (alpha < 0.004) discard;

    color *= uIntensity * uShaderIntensity * uGlobalGlow;
    color /= 1.0 + color * 0.1;
    gl_FragColor = vec4(color, alpha);
  }
`;function yr(){let e=new f({name:`CircuitField`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1,uniforms:I({uSeed:{value:0},uFront:{value:0},uImpact:{value:10},uSpan:{value:20},uWidth:{value:6},uFade:{value:1},uCell:{value:.85},uDensity:{value:.55},uJitter:{value:.42},uTrace:{value:.028},uPad:{value:.13},uVia:{value:.05},uLead:{value:1.6},uDecay:{value:.14},uBase:{value:.05},uGlow:{value:1.5},uBlip:{value:2.5},uBlipFreq:{value:.5},uBlipSpeed:{value:3.5},uUnder:{value:.5},uUnderLong:{value:3.5},uUnderWide:{value:1.1},uBlast:{value:0},uBlastWidth:{value:.35},uBlastGain:{value:0},uIntensity:{value:2.2},uOpacity:{value:1},uColorTrace:{value:new p(.06,.3,.5)},uColorLive:{value:new p(.3,.9,1)},uColorHot:{value:new p(.9,1,1)},uColorUnder:{value:new p(.15,.55,1)}}),vertexShader:_r,fragmentShader:vr});return e.userData.sync=t=>{let n=w.cyber,r=w.global,i=e.uniforms;i.uSeed.value=t.seed,i.uFront.value=t.front,i.uImpact.value=t.impact,i.uSpan.value=t.span,i.uWidth.value=t.width,i.uFade.value=t.fade,i.uBlast.value=t.blast,i.uBlastGain.value=t.blastGain*n.runeBlastGain,i.uCell.value=n.runeCell,i.uDensity.value=n.runeDensity,i.uJitter.value=n.runeJitter,i.uTrace.value=n.runeTrace,i.uPad.value=n.runePad,i.uVia.value=n.runeVia,i.uLead.value=n.runeLead,i.uDecay.value=n.runeDecay,i.uBase.value=n.runeBase,i.uGlow.value=n.runeGlow,i.uBlip.value=n.runeBlip,i.uBlipFreq.value=n.runeBlipFreq,i.uBlipSpeed.value=n.runeBlipSpeed*r.noiseSpeed,i.uUnder.value=n.runeUnder,i.uUnderLong.value=n.runeUnderLong,i.uUnderWide.value=n.runeUnderWide,i.uBlastWidth.value=n.runeBlastWidth,i.uIntensity.value=n.runeIntensity,i.uOpacity.value=n.runeOpacity*r.opacity,i.uColorTrace.value.copy(A(n.colorRune)),i.uColorLive.value.copy(A(n.colorRuneLive)),i.uColorHot.value.copy(A(n.colorRuneHot)),i.uColorUnder.value.copy(A(n.colorRuneUnder))},e}var br=8,xr=8,Sr=110,Cr=4,wr=Math.PI*2,G={},Tr=new h,Er=new h,Dr=new h,Or=new h,kr=new h,Ar=new h,jr=new h(0,1,0),Mr=new r,Nr=class extends je{constructor(e){super(`cyber`,e)}createShaders(){let e=this.ctx.models?.serpent;if(!e)throw Error(`[CyberSerpent] the serpent geometry is missing — see App#load`);this.model=e,this.body=new _,this.body.name=`CyberSerpent:body`,this.group.add(this.body);let t=[[lr.WAKE,e.ghostGeometry,j.VFX,11],[lr.AURA,e.geometry,j.VFX,12],[lr.FILL,e.geometry,j.VFX,13],[lr.WIRE,e.geometry,j.VFX,15],[lr.WARP,e.geometry,j.DISTORTION,0]];this.bodyMaterials=[];for(let[e,n,r,i]of t){let t=pr(e),a=new s(n,t);a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.layers.set(r),a.renderOrder=i,this.body.add(a),this.bodyMaterials.push(t)}this.trailGeometry=at(Sr,xr),this.trailMaterial=gr(),this.trailMesh=new s(this.trailGeometry,this.trailMaterial),this.trailMesh.frustumCulled=!1,this.trailMesh.matrixAutoUpdate=!1,this.trailMesh.layers.set(j.VFX),this.trailMesh.renderOrder=14,this.group.add(this.trailMesh),this.fieldGeometry=new C(1,1).rotateX(-Math.PI/2),this.fieldMaterial=yr(),this.fieldMesh=new s(this.fieldGeometry,this.fieldMaterial),this.fieldMesh.frustumCulled=!1,this.fieldMesh.layers.set(j.VFX),this.fieldMesh.renderOrder=7,this.group.add(this.fieldMesh),this._seed=0,this._ghostCount=1,this._trailCount=1,this._sparkedTo=0,this._blastTime=-1,this._bodyState={form:0,shatter:0,fade:1,seed:0},this._trailState={head:new h,dir:new h(0,0,1),side:new h(1,0,0),up:new h(0,1,0),span:1,strands:1,fade:1,seed:0},this._fieldState={span:1,width:1,front:0,impact:1,blast:0,blastGain:0,fade:1,seed:0}}createParticles(){let e=this.ctx.particles;this.motes=e.get(`cyber.motes`,{capacity:4200,shape:L.SOFT,additive:!0,curl:!0,softFade:.35}),this.motes.uniforms.uDrag.value=1.35,this.motes.uniforms.uEndSize.value=.05,this.motes.uniforms.uSizeIn.value=.02,this.motes.uniforms.uFadeIn.value=.05,this.motes.uniforms.uFadeOut.value=.4,this.sparks=e.get(`cyber.sparks`,{capacity:4e3,shape:L.STREAK,additive:!0,stretch:!0,softFade:.25}),this.sparks.uniforms.uDrag.value=1.6,this.sparks.uniforms.uEndSize.value=.15,this.sparks.uniforms.uSizeIn.value=.02,this.sparks.uniforms.uFadeIn.value=.03,this.sparks.uniforms.uFadeOut.value=.45,this.wake=e.get(`cyber.wake`,{capacity:2400,shape:L.SMOKE,additive:!1,curl:!0,softFade:1.2}),this.wake.uniforms.uDrag.value=1.9,this.wake.uniforms.uEndSize.value=3.4,this.wake.uniforms.uSizeIn.value=.14,this.wake.uniforms.uFadeIn.value=.2,this.wake.uniforms.uFadeOut.value=.32,this.moteEmitter=new R,this.sparkEmitter=new R,this.wakeEmitter=new R}get instanceCount(){return 5+this._ghostCount+this._trailCount}get impactDuration(){return Math.max(.05,w.cyber.shatterTime)}get fadeDuration(){return Math.max(.05,w.cyber.fadeTime)}lightShimmer(){let e=w.cyber,t=.72+.28*(Math.floor(this.age*e.lightPulseSpeed)*.618%1);return 1-e.lightPulse*(1-t)}_headPoint(e){let t=w.cyber;this.pointAt(this.u,e);let n=k.outCubic(T(this.u*this.length/Math.max(.1,t.riseDistance)));return e.y=E(t.launchHeight,t.flightHeight,n),e.y+=Math.sin(this.age*t.bobSpeed*wr)*t.bob*n,e}_bodyPoint(e,t){let n=w.cyber,r=w.global,i=n.bodyLength,a=F.uTime.value,o=n.sway*E(n.swayRoot,1,e)*i,s=Math.sin((e*n.swayWaves-a*n.swaySpeed*r.animationSpeed)*wr+this._seed*6.1)*o,c=Math.sin((e*n.swayPitchWaves-a*n.swaySpeed*.61*r.animationSpeed)*wr+this._seed*2.7+1.31)*o*n.swayPitch;return this._headPoint(t),t.addScaledVector(this.direction,-e*i).addScaledVector(kr,s).addScaledVector(Ar,c)}_frame(){let e=w.cyber;kr.crossVectors(jr,this.direction).normalize();let t=F.uTime.value,n=-Math.cos(-t*e.swaySpeed*w.global.animationSpeed*wr+this._seed*6.1)*e.bank;n!==0&&kr.applyAxisAngle(this.direction,n),Ar.crossVectors(this.direction,kr).normalize()}get form(){let e=w.cyber;return k.outQuad(T(this.age/Math.max(.01,e.formTime)))}onSpawn(){for(let e of[this.moteEmitter,this.sparkEmitter,this.wakeEmitter])e.reset();this._sparkedTo=0,this._blastTime=-1,this._seed=Math.random()*100,this._frame(),this._syncUniforms(0,0,1),this._castFx()}_castFx(){let e=w.cyber,t=w.global;this._headPoint(Tr),this.ctx.bursts.spawn(gt.AIR,Tr,{radius:e.castBurst*.2,endRadius:e.castBurst*t.explosionIntensity,life:.42,intensity:e.castBurstGlow,opacity:.35,fresnel:1.2,displace:.3,colorA:A(e.colorBurstA),colorB:A(e.colorBurstC)}),this.ctx.decals.spawn(z.SHOCKWAVE,this.origin,{radius:e.castBurst*2*t.explosionIntensity,life:.5,width:.05,intensity:.85,colorA:A(e.colorShockA),colorB:A(e.colorShockB)}),G.position=Tr,G.radius=.2,G.direction=Er.copy(this.direction),G.speed=e.sparkSpeed*1.6,G.speedVariance=.8,G.spread=.75,G.inherit=null,G.anchor=null,G.size=.16,G.sizeVariance=.7,G.life=e.sparkLifetime,G.lifeVariance=.55,G.spin=0,G.tint=null,G.time=F.uTime.value,this.sparks.emit(Math.round(e.castSparks*t.particleCount),G),this.ctx.flash.trigger(A(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.5*t.explosionIntensity}_syncUniforms(e,t,n){let r=w.cyber,i=w.global;this._frame(),this._ghostCount=Math.max(1,Math.min(br,Math.round(r.ghosts))),this.model.ghostGeometry.instanceCount=this._ghostCount;let a=this._bodyState;a.form=this.form,a.shatter=t,a.fade=n,a.seed=this._seed;for(let e of this.bodyMaterials)e.userData.sync(a);this._headPoint(Dr),this.body.position.copy(Dr).addScaledVector(this.direction,-.5*r.bodyLength),Mr.makeBasis(kr,Ar,this.direction),this.body.quaternion.setFromRotationMatrix(Mr),this.body.scale.setScalar(Math.max(.01,r.bodyLength)),this._trailCount=Math.max(1,Math.min(xr,Math.round(r.trails))),this.trailGeometry.instanceCount=this._trailCount;let o=this._trailState;o.head.copy(Dr),o.dir.copy(this.direction),o.side.copy(kr),o.up.copy(Ar),o.span=Math.max(.5,Math.min(r.trailLength,this.front+r.bodyLength*.5)),o.strands=this._trailCount,o.fade=n*(1-t*.9),o.seed=this._seed,this.trailMaterial.userData.sync(o);let s=this.length+r.runeOverrun,c=Math.max(.2,r.runeWidth*2),l=this._fieldState;l.span=s,l.width=c,l.front=Math.min(this.front,this.length),l.impact=this.length,l.blast=this._blastTime<0?0:this._blastTime*r.runeBlastSpeed,l.blastGain=this._blastTime<0?0:Math.max(0,1-this._blastTime/Math.max(.05,r.runeBlastLife)),l.fade=n,l.seed=this._seed,this.fieldMaterial.userData.sync(l),this.fieldMesh.position.set(this.origin.x+this.direction.x*s*.5,r.runeHeight,this.origin.z+this.direction.z*s*.5),this.fieldMesh.rotation.y=Math.atan2(-this.direction.z,this.direction.x),this.fieldMesh.scale.set(s,1,c),this.motes.setGradient(A(r.colorMoteA),A(r.colorMoteB),A(r.colorMoteC),A(r.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,r.moteRise,0),this.motes.uniforms.uSizeScale.value=r.moteSize*i.particleSize*7,this.motes.uniforms.uLifeScale.value=r.moteLifetime*.5*i.particleLifetime,this.motes.uniforms.uSpeedScale.value=i.particleSpeed,this.motes.uniforms.uOpacity.value=i.opacity,this.motes.uniforms.uGlow.value=r.moteGlow*i.glow,this.motes.uniforms.uTurbulence.value=r.moteTurbulence*i.turbulence,this.sparks.setGradient(A(r.colorSparkA),A(r.colorSparkB),A(r.colorSparkC),A(r.colorSparkD)),this.sparks.uniforms.uGravity.value.set(0,r.sparkGravity,0),this.sparks.uniforms.uSizeScale.value=r.sparkSize*i.particleSize*7,this.sparks.uniforms.uLifeScale.value=r.sparkLifetime*.5*i.particleLifetime,this.sparks.uniforms.uSpeedScale.value=i.particleSpeed,this.sparks.uniforms.uOpacity.value=i.opacity,this.sparks.uniforms.uGlow.value=r.sparkGlow*i.glow,this.sparks.uniforms.uStretch.value=r.sparkStretch,this.sparks.uniforms.uTurbulence.value=.25*i.turbulence,this.wake.setGradient(A(r.colorWakeA),A(r.colorWakeB),A(r.colorWakeC),A(r.colorWakeD)),this.wake.uniforms.uGravity.value.set(0,r.wakeRise,0),this.wake.uniforms.uSizeScale.value=r.wakeSize*i.particleSize,this.wake.uniforms.uLifeScale.value=r.wakeLifetime*.5*i.particleLifetime,this.wake.uniforms.uSpeedScale.value=r.wakeSpeed*i.particleSpeed,this.wake.uniforms.uOpacity.value=r.wakeOpacity*i.opacity,this.wake.uniforms.uTurbulence.value=r.wakeTurbulence*i.turbulence}_bodyFx(e,t){let n=w.cyber,r=w.global,i=F.uTime.value,a=this.model.radius*n.bodyLength,o=Math.max(.05,this.form),s=Math.round(this.moteEmitter.tick(e,n.moteRate*t)*r.particleCount);if(s>0){G.speed=n.moteSpeed,G.speedVariance=.85,G.spread=.9,G.inherit=null,G.anchor=null,G.size=.07,G.sizeVariance=.7,G.life=n.moteLifetime,G.lifeVariance=.5,G.spin=0,G.tint=null,G.time=i;let e=Math.ceil(s/Cr);for(;s>0;){let t=Math.random()*o;this._bodyPoint(t,Tr),G.position=Tr,G.radius=a*1.4,G.direction=Er.copy(this.direction).multiplyScalar(-n.moteDrift).addScaledVector(Ar,.35).normalize(),this.motes.emit(Math.min(e,s),G),s-=e}}let c=Math.round(this.sparkEmitter.tick(e,n.sparkRate*t)*r.particleCount);c>0&&(this._bodyPoint(D(0,.2),Tr),G.position=Tr,G.radius=a*1.1,G.direction=Er.copy(this.direction).multiplyScalar(-.85).addScaledVector(kr,D(-1,1)).addScaledVector(Ar,D(-.3,.9)).normalize(),G.speed=n.sparkSpeed,G.speedVariance=.85,G.spread=.5,G.size=.13,G.sizeVariance=.75,G.life=n.sparkLifetime,G.lifeVariance=.6,G.spin=0,G.time=i,this.sparks.emit(c,G));let l=Math.round(this.wakeEmitter.tick(e,n.wakeRate*t)*r.particleCount);l>0&&(this._bodyPoint(o*D(.55,1),Or),G.position=Or,G.radius=a*2.6,G.direction=Er.copy(this.direction).multiplyScalar(-.6).addScaledVector(kr,D(-1,1)*.6).setY(.35).normalize(),G.speed=n.wakeSpeed,G.speedVariance=.7,G.spread=.6,G.size=.7,G.sizeVariance=.5,G.life=n.wakeLifetime,G.lifeVariance=.45,G.spin=.35,G.time=i,this.wake.emit(l,G))}_groundFx(){let e=w.cyber,t=w.global,n=1/Math.max(.05,e.groundSparkRate);for(;this.front-this._sparkedTo>=n;){this._sparkedTo+=n;let r=T(this._sparkedTo/this.length);this.pointAt(r,Tr);let i=e.runeWidth*.5;Tr.x+=kr.x*D(-i,i),Tr.z+=kr.z*D(-i,i),Tr.y=.03,G.position=Tr,G.radius=.08,G.direction=Er.copy(this.direction).multiplyScalar(-.4).setY(1).normalize(),G.speed=e.sparkSpeed*.55,G.speedVariance=.8,G.spread=.5,G.inherit=null,G.anchor=null,G.size=.09,G.sizeVariance=.7,G.life=e.sparkLifetime*.7,G.lifeVariance=.5,G.spin=0,G.tint=null,G.time=F.uTime.value,this.sparks.emit(Math.round(e.groundSparks*t.particleCount),G)}}onTravel(e){let t=w.cyber,n=w.global;this._syncUniforms(e,0,1),this._headPoint(this.position),this._bodyFx(e,1),this._groundFx(),this.ctx.shake.rumble(t.rumble*n.cameraShake,e)}onImpact(){let e=w.cyber,t=w.global,n=F.uTime.value;this._blastTime=0,this._headPoint(Dr),this.pointAt(1,Or),this.ctx.bursts.spawn(gt.STORM,Dr,{radius:e.burstSize*.18,endRadius:e.burstSize*t.explosionIntensity,life:.55,intensity:e.burstIntensity,opacity:.42,fresnel:1.4,displace:.5,squash:.92,colorA:A(e.colorBurstA),colorB:A(e.colorBurstB),colorC:A(e.colorBurstC)}),this.ctx.decals.spawn(z.SHOCKWAVE,Or,{radius:e.shockRadius*t.explosionIntensity,life:.6,width:.045,intensity:1,colorA:A(e.colorShockA),colorB:A(e.colorShockB)}),this.ctx.decals.spawn(z.ARC,Or,{radius:e.arcRadius*t.explosionIntensity,life:e.arcLife,width:.08,intensity:e.arcIntensity,colorA:A(e.colorArcA),colorB:A(e.colorArcB),height:.018}),G.position=Dr,G.radius=.3,G.direction=Er.copy(this.direction).multiplyScalar(.25).setY(.5).normalize(),G.speed=e.sparkSpeed*2.6,G.speedVariance=.9,G.spread=1,G.inherit=null,G.anchor=null,G.size=.2,G.sizeVariance=.8,G.life=e.sparkLifetime*1.7,G.lifeVariance=.65,G.spin=0,G.tint=null,G.time=n,this.sparks.emit(Math.round(e.burstSparks*t.particleCount),G),G.speed=e.moteSpeed*2.2,G.size=.1,G.life=e.moteLifetime*1.4,this.motes.emit(Math.round(e.burstMotes*t.particleCount),G),G.position=Or,G.radius=.6,G.direction=Er.set(0,1,0),G.speed=e.wakeSpeed*2.4,G.spread=1,G.size=1.2,G.life=e.wakeLifetime*1.2,G.spin=.5,this.wake.emit(Math.round(60*t.particleCount),G),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),26),this.ctx.flash.trigger(A(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.3*t.explosionIntensity}onFade(e,t){let n=w.cyber;this._blastTime>=0&&(this._blastTime+=e);let r=T(t),i=1;t>1&&(i=1-k.inQuad(T(t-1))),this._syncUniforms(e,r,i),this._headPoint(this.position),this._bodyFx(e,Math.max(0,1-r*1.8)*i),t<=1&&this.ctx.shake.rumble(n.burnShake*w.global.cameraShake,e)}onDestroy(){this._ghostCount=1,this._trailCount=1,this._blastTime=-1,this.model.ghostGeometry.instanceCount=1,this.trailGeometry.instanceCount=1;for(let e of this.bodyMaterials)e.uniforms.uFade.value=0,e.uniforms.uShatter.value=0,e.uniforms.uForm.value=0;this.trailMaterial.uniforms.uFade.value=0,this.fieldMaterial.uniforms.uFade.value=0}dispose(){for(let e of this.bodyMaterials)e.dispose();this.trailGeometry.dispose(),this.trailMaterial.dispose(),this.fieldGeometry.dispose(),this.fieldMaterial.dispose(),super.dispose()}};function Pr(e){let t=new oe({color:16777215,roughness:.12,metalness:0,flatShading:!0,transparent:!0,side:2,depthWrite:!0}),n={uTime:F.uTime,uColorDeep:{value:new p},uColorBody:{value:new p},uColorRim:{value:new p},uColorVenom:{value:new p},uColorTip:{value:new p},uDensity:{value:1.3},uFresnel:{value:2.1},uFresnelPower:{value:2.6},uDispersion:{value:.55},uFacetSharp:{value:.72},uCleave:{value:.7},uCleaveScale:{value:7.5},uVenom:{value:1.5},uVenomScale:{value:3.4},uVenomFlow:{value:.55},uVenomBase:{value:.65},uVenomSharp:{value:3},uTipFrost:{value:.5},uTipStart:{value:.55},uGlint:{value:1.2},uGlintScale:{value:30},uGlintSpeed:{value:.6},uGlow:{value:1},uEdgeGlow:{value:1.2},uBirthGlow:{value:3},uCore:{value:new h},uCoreGlow:{value:1.2},uCoreRadius:{value:3.2},uColorCore:{value:new p}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
         uniform vec3  uColorVenom;
         uniform vec3  uColorTip;
         uniform float uDensity;
         uniform float uFresnel;
         uniform float uFresnelPower;
         uniform float uDispersion;
         uniform float uFacetSharp;
         uniform float uCleave;
         uniform float uCleaveScale;
         uniform float uVenom;
         uniform float uVenomScale;
         uniform float uVenomFlow;
         uniform float uVenomBase;
         uniform float uVenomSharp;
         uniform float uTipFrost;
         uniform float uTipStart;
         uniform float uGlint;
         uniform float uGlintScale;
         uniform float uGlintSpeed;
         uniform float uGlow;
         uniform float uEdgeGlow;
         uniform float uBirthGlow;
         uniform vec3  uCore;
         uniform float uCoreGlow;
         uniform float uCoreRadius;
         uniform vec3  uColorCore;
         varying vec3  vGemLocal;
         varying vec3  vGemWorld;
         varying float vGemSeed;
         varying float vGemBirth;
         varying float vGemFlow;
         ${N}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           vec3  N   = normalize(normal);
           float ndv = clamp(dot(N, normalize(vViewPosition)), 0.0, 1.0);

           // Head-on you look down the long axis of the gem; at a grazing angle
           // you are only clipping its edge.
           float thickness = clamp(ndv * uDensity, 0.0, 1.0);
           float rim = pow(1.0 - ndv, uFresnelPower);
           float fres = rim * uFresnel;

           // Height up this crystal's own axis, 0 at the floor, 1 at the tip.
           float up = clamp(vGemLocal.y, 0.0, 1.0);

           /* --- the flaws the venom runs in ------------------------------ */
           // World space, so a cluster looks cut from one block.
           vec3  cp     = vGemWorld * uCleaveScale + vGemSeed * 41.0;
           float cleave = smoothstep(0.52, 0.97, ridged(cp, 4));

           /* --- the venom itself ----------------------------------------- */
           // Local space and drifting *up* the crystal: the fluid belongs to
           // this gem and climbs it, rather than the gem sliding through a
           // fixed world-space field as the field is rebuilt each frame.
           vec3 vp = vGemLocal * vec3(uVenomScale * 2.2, uVenomScale, uVenomScale * 2.2);
           vp.y -= uTime * uVenomFlow + vGemFlow * 6.0;
           float fluid = ridged(vp + vGemSeed * 17.0, 4);
           fluid = pow(clamp(fluid, 0.0, 1.0), uVenomSharp);
           // Pooled at the base, thinning toward the tip — venom has weight.
           fluid *= mix(1.0, uVenomBase, up);
           // It gathers in the cleavage planes, because that is where a real
           // inclusion sits: in the flaw, not in the clear body.
           fluid = clamp(fluid * (0.55 + 1.1 * cleave), 0.0, 1.0);

           /* --- body colour ---------------------------------------------- */
           vec3 body = mix(uColorBody, uColorDeep, thickness);
           body = mix(body, uColorRim, cleave * uCleave * 0.35);

           // The milky band the reference crystals have in their last third.
           float frost = smoothstep(uTipStart, 1.0, up) *
                         (0.55 + 0.45 * fbm3(vGemLocal * 11.0 + vGemSeed * 5.0));
           body = mix(body, uColorTip, clamp(frost, 0.0, 1.0) * uTipFrost);

           // Lift the facets that point at the camera so the silhouette reads as
           // a bundle of planes rather than one smooth mass.
           body *= mix(1.0, 0.5 + 0.95 * ndv, uFacetSharp);

           diffuseColor.rgb *= body;

           /* --- dispersion ------------------------------------------------ */
           // The same rim term at three exponents. Red survives longest, blue
           // falls off first, so the silhouette splits warm on one side and
           // green-cyan on the other, the way a faceted stone actually breaks
           // white light.
           vec3 spread = vec3(
             pow(1.0 - ndv, uFresnelPower * (1.0 - 0.30 * uDispersion)),
             rim,
             pow(1.0 - ndv, uFresnelPower * (1.0 + 0.38 * uDispersion))
           );

           /* --- pinpoint glints on the facets ----------------------------- */
           float sp = snoise(vGemWorld * uGlintScale +
                             vec3(0.0, uTime * uGlintSpeed, 0.0) + vGemSeed * 23.0);
           sp = pow(clamp(sp, 0.0, 1.0), 16.0) * smoothstep(0.0, 0.7, fres + 0.25);

           /* --- the core's light ------------------------------------------ */
           // Falls off with distance from the glow ball and is strongest on the
           // facets turned toward it, so the cluster is lit by its own middle.
           vec3  toCore = uCore - vGemWorld;
           float reach  = 1.0 - smoothstep(0.0, max(uCoreRadius, 0.05), length(toCore));
           float facing = clamp(dot(N, normalize(toCore + 1e-4)), 0.0, 1.0);
           float coreLit = reach * reach * (0.35 + 0.65 * facing);

           /* --- everything that emits ------------------------------------- */
           vec3 glow = uColorRim * spread * uEdgeGlow;
           glow += uColorVenom * fluid * uVenom;
           glow += uColorRim * sp * uGlint * 1.4;
           glow += uColorCore * coreLit * uCoreGlow;
           glow += uColorVenom * vGemBirth * uBirthGlow;
           glow *= uGlow;

           // Soft ceiling. Every term above peaks at a grazing angle, so they
           // stack: without this a facet on the silhouette sums past 10 and the
           // gem reads as a white blob wearing the bloom pass — which is exactly
           // what the first build did, and no amount of palette work fixes it,
           // because a blown-out channel has no hue left to correct. A Reinhard
           // rolloff leaves anything under ~1 alone and asymptotes at 1/0.42 =
           // 2.4, low enough that the amethyst survives the light inside it.
           glow /= 1.0 + glow * 0.42;

           totalEmissiveRadiance += glow;

           // Denser through the body, thinner at the edges, and near-solid
           // wherever the venom has pooled — fluid is the one thing in here you
           // cannot see through. The floor matters: at 0.58 the gems were sheer
           // enough that the core behind them showed through and every crystal
           // took its colour, which is how a field of amethyst comes out green.
           diffuseColor.a = clamp(
             diffuseColor.a * (0.8 + 0.3 * fres) + fluid * 0.28 + frost * 0.14,
             0.0, 1.0
           );
         }`)}),t.userData.uniforms=n,t.userData.sync=()=>{let e=w.venom,r=w.global;n.uColorDeep.value.copy(A(e.colorDeep)),n.uColorBody.value.copy(A(e.colorGem)),n.uColorRim.value.copy(A(e.colorGemRim)),n.uColorVenom.value.copy(A(e.colorVenom)),n.uColorTip.value.copy(A(e.colorGemTip)),n.uColorCore.value.copy(A(e.colorCore)),n.uDensity.value=e.depthTint,n.uFresnel.value=e.fresnel*r.fresnel,n.uFresnelPower.value=e.fresnelPower,n.uDispersion.value=e.dispersion,n.uFacetSharp.value=e.facetSharp,n.uCleave.value=e.cleave*r.shaderIntensity,n.uCleaveScale.value=e.cleaveScale*r.noiseFrequency,n.uVenom.value=e.venomGlow*r.shaderIntensity,n.uVenomScale.value=e.venomScale*r.noiseFrequency,n.uVenomFlow.value=e.venomFlow*r.noiseSpeed,n.uVenomBase.value=e.venomBase,n.uVenomSharp.value=e.venomSharp,n.uTipFrost.value=e.tipFrost,n.uTipStart.value=e.tipStart,n.uGlint.value=e.glint*r.shaderIntensity,n.uGlintScale.value=e.glintScale,n.uGlintSpeed.value=e.glintSpeed*r.noiseSpeed,n.uGlow.value=e.gemGlow*r.glow,n.uEdgeGlow.value=e.edgeGlow,n.uBirthGlow.value=e.birthGlow,n.uCoreGlow.value=e.coreBleed,n.uCoreRadius.value=e.coreBleedRadius,t.opacity=e.gemOpacity*r.opacity,t.envMapIntensity=e.envIntensity,t.roughness=e.gemRoughness},t.userData.sync(),t}var Fr=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uDisplace;
  uniform float uNoiseScale;
  uniform float uFlow;

  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying vec3  vNormalL;
  varying float vViewZ;

  ${N}

  void main() {
    vNormalL = normalize(normal);

    // Billow: several octaves pushed along the normal and drifting upward, so
    // the ball boils rather than pulsing as a sphere.
    vec3 np = vNormalL * uNoiseScale + vec3(uSeed * 19.0) - vec3(0.0, uTime * uFlow, 0.0);
    float n = fbm4(np) * 0.65 + ridged(np * 1.7, 4) * 0.35;

    vec3 pos = position + normal * n * uDisplace;

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = cameraPosition - world.xyz;

    vec4 mv = viewMatrix * world;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Ir=`
  precision highp float;

  uniform float uTime;
  uniform float uSeed;
  uniform float uCore;
  uniform float uBreak;
  uniform float uBreakScale;
  uniform float uBreakSpeed;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform float uFade;
  uniform float uSoftFade;
  uniform float uFlicker;
  uniform float uFlickerSpeed;
  uniform vec3  uColorCore;
  uniform vec3  uColorMid;
  uniform vec3  uColorEdge;

  uniform vec2      uResolution;
  uniform sampler2D uSceneDepth;
  uniform float     uCameraNear;
  uniform float     uCameraFar;
  uniform float     uGlobalGlow;

  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying vec3  vNormalL;
  varying float vViewZ;

  ${N}
  ${P}

  void main() {
    // BackSide: the interpolated normal points away from us, so the dot comes
    // back negative. Its magnitude is still the chord term we want.
    float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));

    // Not a rim: the *centre* is where you look through the most gas.
    float density = pow(clamp(ndv, 0.0, 1.0), uCore);

    // Break it up so it is a cloud of light rather than a rendered sphere.
    vec3 bp = vNormalL * uBreakScale + vec3(uSeed * 11.0);
    bp.y -= uTime * uBreakSpeed;
    float n = fbm3(bp) * 0.5 + 0.5;
    density *= mix(1.0, n * 1.5, clamp(uBreak, 0.0, 1.0));

    // Two beats at once, so the pulse never settles into a metronome.
    float flick = 1.0 + uFlicker * (
      sin(uTime * uFlickerSpeed) * 0.6 +
      sin(uTime * uFlickerSpeed * 2.7 + uSeed * 4.0) * 0.4
    );

    // White-hot through the middle, acid green through the body, violet where
    // it thins out into the smoke.
    float t = 1.0 - clamp(density, 0.0, 1.0);
    vec3 color = mix(uColorCore, uColorMid, smoothstep(0.0, 0.45, t));
    color = mix(color, uColorEdge, smoothstep(0.4, 1.0, t));

    float alpha = clamp(density, 0.0, 1.0) * uOpacity * uFade;
    if (alpha < 0.004) discard;

    // Fade where the ball intersects the gems standing in it, or the shell's
    // silhouette cuts a hard ellipse across them.
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uIntensity * flick * uGlobalGlow;

    gl_FragColor = vec4(color, alpha);
  }
`;function Lr(e=`kernel`){let t=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:1,toneMapped:!1,uniforms:I({uSeed:{value:Math.random()*10},uDisplace:{value:.22},uNoiseScale:{value:2.4},uFlow:{value:.5},uCore:{value:2.2},uBreak:{value:.5},uBreakScale:{value:3},uBreakSpeed:{value:.7},uIntensity:{value:3},uOpacity:{value:1},uFade:{value:1},uSoftFade:{value:.5},uFlicker:{value:.12},uFlickerSpeed:{value:6},uColorCore:{value:new p(1,1,1)},uColorMid:{value:new p(.5,1,.2)},uColorEdge:{value:new p(.5,.25,.9)}}),vertexShader:Fr,fragmentShader:Ir}),n=e===`halo`;return t.userData.sync=e=>{let r=w.venom,i=w.global,a=t.uniforms;a.uFade.value=e,a.uDisplace.value=(n?r.haloBillow:r.coreBillow)*i.noiseStrength,a.uNoiseScale.value=(n?r.haloBillowScale:r.coreBillowScale)*i.noiseFrequency,a.uFlow.value=r.coreFlow*i.noiseSpeed,a.uCore.value=n?r.haloFalloff:r.coreFalloff,a.uBreak.value=(n?r.haloBreak:r.coreBreak)*i.shaderIntensity,a.uBreakScale.value=r.coreBreakScale*i.noiseFrequency,a.uBreakSpeed.value=r.coreBreakSpeed*i.noiseSpeed,a.uIntensity.value=(n?r.haloIntensity:r.coreIntensity)*i.glow,a.uOpacity.value=(n?r.haloOpacity:r.coreOpacity)*i.opacity,a.uSoftFade.value=r.coreSoftFade,a.uFlicker.value=n?r.coreFlicker*.4:r.coreFlicker,a.uFlickerSpeed.value=r.coreFlickerSpeed*i.animationSpeed,a.uColorCore.value.copy(A(n?r.colorHaloCore:r.colorCore)),a.uColorMid.value.copy(A(n?r.colorHaloMid:r.colorCoreMid)),a.uColorEdge.value.copy(A(n?r.colorHaloEdge:r.colorCoreEdge))},t}var Rr=2.399963229728653,zr=Math.PI*2;function Br(e,t,n,r,i){let a=r-t,o=i-n,s=(t+r)*.5,c=(n+i)*.5,l=[];for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length],i=(n[0]-s)*a+(n[1]-c)*o,u=(r[0]-s)*a+(r[1]-c)*o,d=i<=0,f=u<=0;if(d&&l.push(n),d!==f){let e=i/(i-u);l.push([n[0]+(r[0]-n[0])*e,n[1]+(r[1]-n[1])*e])}}return l}function Vr({seed:e=3,cells:t=56,rim:n=44,depth:r=.085,bias:i=.44,jitter:a=.55,ragged:o=.22}={}){let s=Math.max(3,Math.round(t)),c=[];for(let t=0;t<n;t++){let r=t/n*zr,i=Math.sin(r*3+e)*.5+Math.sin(r*7-e*2.3)*.28,a=1-o*(.35+.65*O(e*3.7+t*1.31))+i*o*.35;c.push([Math.cos(r)*a,Math.sin(r)*a])}let l=[];for(let t=0;t<s;t++){let n=((t+.5)/s)**+i,r=(O(e*5.1+t*2.7)-.5)*a*.9,o=(O(e*9.3+t*4.1)-.5)*a*(zr/Math.sqrt(s)),c=Math.min(.98,Math.max(0,n*(1+r/Math.sqrt(s)))),u=t*Rr+o;l.push([Math.cos(u)*c,Math.sin(u)*c])}let u=[],d=[],f=[],p=[],m=[],h=0;for(let t=0;t<s;t++){let n=c;for(let e=0;e<s&&!(e!==t&&(n=Br(n,l[t][0],l[t][1],l[e][0],l[e][1]),n.length<3));e++);if(n.length<3)continue;let i=0,a=0;for(let e of n)i+=e[0],a+=e[1];i/=n.length,a/=n.length;let o=h++,g=O(e*13.7+o*3.9),_=O(e*17.1+o*7.3),v=O(e*23.9+o*5.1),y=r*(.55+.75*v),b=(e,t,n,r,s)=>{u.push(e,t,n),d.push(i,a,o),f.push(g,_,v),p.push(r),m.push(s)};for(let e=0;e<n.length;e++){let t=n[e],r=n[(e+1)%n.length];b(i,0,a,1,0),b(r[0],0,r[1],0,0),b(t[0],0,t[1],0,0)}for(let e=0;e<n.length;e++){let t=n[e],r=n[(e+1)%n.length];b(t[0],0,t[1],0,0),b(r[0],0,r[1],0,0),b(t[0],-y,t[1],0,1),b(r[0],0,r[1],0,0),b(r[0],-y,r[1],0,1),b(t[0],-y,t[1],0,1)}}let g=new se;return g.setAttribute(`position`,new ie(u,3)),g.setAttribute(`aCell`,new ie(d,3)),g.setAttribute(`aRand`,new ie(f,3)),g.setAttribute(`aEdge`,new ie(p,1)),g.setAttribute(`aWall`,new ie(m,1)),g.computeVertexNormals(),g.userData.cells=h,g}function Hr(e){let t=new oe({color:16777215,roughness:.88,metalness:0,flatShading:!0,side:2}),n={uTime:F.uTime,uGrown:{value:0},uGap:{value:.06},uHeave:{value:.07},uTilt:{value:.35},uSink:{value:0},uDepth:{value:.085},uSeamGlow:{value:2.2},uSeamReach:{value:.12},uGrain:{value:.6},uGrainScale:{value:7},uSpeck:{value:.35},uLipLight:{value:.4},uFade:{value:1},uColorStone:{value:new p(.55,.54,.52)},uColorStoneDark:{value:new p(.22,.21,.21)},uColorSeam:{value:new p(.5,1,.2)},uColorStain:{value:new p(.35,.55,.15)}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
         attribute vec3  aCell;
         attribute vec3  aRand;
         attribute float aEdge;
         attribute float aWall;

         uniform float uGrown;
         uniform float uGap;
         uniform float uHeave;
         uniform float uTilt;
         uniform float uSink;
         uniform float uDepth;

         varying vec3  vStoneWorld;
         varying vec3  vStoneRand;
         varying float vStoneEdge;
         varying float vStoneWall;
         varying float vStoneDepth;
         varying float vStoneOpen;

         
    #define SHATTER_TAU 6.283185307179586

    void shatterFrame(out vec3 axis, out float ang, out float lift, out float open) {
      vec2  c      = aCell.xy;
      float radial = length(c);

      // The fracture front, in unit radius. A slab is still whole until the
      // front has passed its centroid, and takes a moment to let go after.
      open = smoothstep(radial - 0.26, radial + 0.05, uGrown);

      // Hardest in the middle, where the surge came through; the lip barely
      // moves, which is what keeps the plate reading as attached to the floor.
      float profile = 1.0 - smoothstep(0.1, 1.0, radial);

      float yaw = aRand.z * SHATTER_TAU;
      axis = vec3(cos(yaw), 0.0, sin(yaw));
      ang  = uTilt * (aRand.y * 2.0 - 1.0) * open * profile;
      lift = uHeave * (0.2 + 0.8 * aRand.x) * open * profile;
    }

    vec3 shatterRotate(vec3 v, vec3 axis, float ang) {
      float s = sin(ang);
      float c = cos(ang);
      return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
    }
  `).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
         {
           vec3 axis; float ang; float lift; float open;
           shatterFrame(axis, ang, lift, open);
           objectNormal = shatterRotate(objectNormal, axis, ang);
         }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         {
           vec3 axis; float ang; float lift; float open;
           shatterFrame(axis, ang, lift, open);

           vec2  c     = aCell.xy;
           // Shrink toward the slab's own centroid: the seams open, and the
           // mosaic still obviously came from one plate.
           vec2  local = (transformed.xz - c) * (1.0 - uGap * (0.5 + 0.95 * aRand.x));

           vec3 v = vec3(local.x, transformed.y, local.y);
           v = shatterRotate(v, axis, ang);

           transformed = vec3(c.x + v.x, v.y + lift - uSink * (uDepth * 4.0 + 0.35), c.y + v.z);

           vStoneEdge  = aEdge;
           vStoneWall  = aWall;
           vStoneRand  = aRand;
           vStoneOpen  = open;
           // 0 at the surface, 1 at the bottom of the exposed wall.
           vStoneDepth = clamp(-position.y / max(uDepth, 1e-4), 0.0, 1.0);
           vStoneWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
         }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         uniform float uTime;
         uniform float uSeamGlow;
         uniform float uSeamReach;
         uniform float uGrain;
         uniform float uGrainScale;
         uniform float uSpeck;
         uniform float uLipLight;
         uniform float uFade;
         uniform vec3  uColorStone;
         uniform vec3  uColorStoneDark;
         uniform vec3  uColorSeam;
         uniform vec3  uColorStain;

         varying vec3  vStoneWorld;
         varying vec3  vStoneRand;
         varying float vStoneEdge;
         varying float vStoneWall;
         varying float vStoneDepth;
         varying float vStoneOpen;

         ${N}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
         roughnessFactor = mix(roughnessFactor, min(1.0, roughnessFactor + 0.12), vStoneWall);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           // At a grazing angle one pixel covers tens of centimetres of floor,
           // and every fine term resolves to a random value in its neighbour —
           // which aliases into a bolt of white speckle lying across the plate.
           // Fade the fine detail as the pixel outgrows it; the mip chain a
           // texture would have had.
           float footprint = max(fwidth(vStoneWorld.x), fwidth(vStoneWorld.z));
           float detail    = 1.0 - smoothstep(0.02, 0.13, footprint);

           float grain = fbm3(vStoneWorld * uGrainScale + vStoneRand.x * 31.0);
           float speck = snoise(vStoneWorld * uGrainScale * 5.0) * 0.5 + 0.5;

           vec3 stone = mix(uColorStone, uColorStoneDark, smoothstep(0.3, 0.72, grain) * uGrain);
           // Slab-to-slab value variation. Without it the plate reads as one
           // rock with lines drawn on it rather than as separate pieces.
           stone *= 0.82 + 0.36 * vStoneRand.y;
           stone *= 1.0 + (speck - 0.5) * uSpeck * detail;

           // The exposed wall is the inside of the stone: unweathered, and in
           // deep shade at the bottom of the crack.
           stone = mix(stone, stone * 1.14, vStoneWall * uLipLight);
           stone *= mix(1.0, 0.28, vStoneWall * vStoneDepth);

           // Venom that has run down into the break and stained the rock.
           float stain = smoothstep(0.35, 1.0, vStoneDepth) * vStoneWall;
           stain += (1.0 - smoothstep(0.0, uSeamReach, vStoneEdge)) * (1.0 - vStoneWall) * 0.55;
           stone = mix(stone, uColorStain, clamp(stain, 0.0, 1.0) * 0.5);

           diffuseColor.rgb *= stone;

           /* --- the light coming up out of the crack --------------------- */
           // Brightest at the bottom of the wall, where the source is, and
           // spilling a little way over the lip onto the top face.
           float wall = vStoneWall * pow(vStoneDepth, 0.7);
           float lip  = (1.0 - vStoneWall) * (1.0 - smoothstep(0.0, uSeamReach, vStoneEdge));

           // The seam breathes rather than sitting at a fixed value: fluid is
           // moving down there.
           float breathe = 0.72 + 0.28 * sin(uTime * 3.1 + vStoneRand.z * 21.0);

           vec3 glow = uColorSeam * (wall * 1.0 + lip * 0.55) * uSeamGlow * breathe;
           glow *= vStoneOpen * uFade;
           glow /= 1.0 + glow * 0.3;

           totalEmissiveRadiance += glow;
         }`)}),t.userData.uniforms=n,t.userData.sync=e=>{let t=w.venom,r=w.global;n.uGrown.value=e.grown,n.uSink.value=e.sink,n.uFade.value=e.fade,n.uDepth.value=t.slabDepth,n.uGap.value=t.slabGap,n.uHeave.value=t.slabHeave,n.uTilt.value=t.slabTilt,n.uSeamGlow.value=t.seamGlow*r.glow*r.shaderIntensity,n.uSeamReach.value=t.seamReach,n.uGrain.value=t.stoneGrain,n.uGrainScale.value=t.stoneGrainScale*r.noiseFrequency,n.uSpeck.value=t.stoneSpeck,n.uLipLight.value=t.stoneLip,n.uColorStone.value.copy(A(t.colorStone)),n.uColorStoneDark.value.copy(A(t.colorStoneDark)),n.uColorSeam.value.copy(A(t.colorSeam)),n.uColorStain.value.copy(A(t.colorStain))},t}var Ur=class{constructor(e){this.material=Hr(e),this._shapeKey=``,this.mesh=new s(this._buildGeometry(),this.material),this.mesh.layers.set(j.WORLD),this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.visible=!1,this.age=0,this.radius=1,this.active=!1,this._state={grown:0,sink:0,fade:1}}_buildGeometry(){let e=w.venom;return Vr({seed:3+Math.random()*40,cells:e.slabCount,depth:e.slabDepth,bias:e.slabBias,ragged:e.slabRagged})}_syncGeometry(){let e=w.venom,t=`${Math.round(e.slabCount)}|${e.slabDepth.toFixed(3)}|${e.slabBias.toFixed(3)}|${e.slabRagged.toFixed(3)}`;if(t===this._shapeKey)return;this._shapeKey=t;let n=this.mesh.geometry;this.mesh.geometry=this._buildGeometry(),n.dispose()}spawn(e,t){this.age=0,this.radius=Math.max(.2,t),this.active=!0,this._syncGeometry(),this.mesh.position.set(e.x,.012,e.z),this.mesh.rotation.y=Math.random()*Math.PI*2,this.mesh.scale.setScalar(this.radius),this.mesh.visible=!0,this._state.grown=0,this._state.sink=0,this._state.fade=1,this.material.userData.sync(this._state)}update(e,t=0,n=1){if(!this.active)return;this.age+=e,this._syncGeometry();let r=w.venom.slabGrowth;this._state.grown=T(this.age*r/this.radius),this._state.sink=k.inCubic(T(t)),this._state.fade=T(n),this.material.userData.sync(this._state)}hide(){this.active=!1,this.mesh.visible=!1}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},Wr=336,Gr=4,Kr=Math.ceil(Wr/Gr),qr=Math.PI*2,Jr=Object.freeze({SPEAR:0,BLADE:1,SHARD:2}),K={},Yr=new h,Xr=new h,Zr=new h,Qr=new h,$r=new h,ei=new h(0,1,0),ti=new _,ni=new le,ri=new le,ii=class extends je{constructor(e){super(`venom`,e)}createShaders(){let e=this.ctx.environment;this.material=Pr(e),this._shapeKey=``,this.meshes=[],this.birthAttributes=[];for(let e=0;e<Gr;e++){let t=this._buildGeometry(e),n=new S(new Float32Array(Kr),1),r=new S(new Float32Array(Kr),1),i=new S(new Float32Array(Kr),1);for(let e=0;e<Kr;e++)n.array[e]=Math.random()*10,i.array[e]=Math.random();t.setAttribute(`aSeed`,n),t.setAttribute(`aBirth`,r),t.setAttribute(`aFlow`,i);let a=new v(t,this.material,Kr);a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a.count=0,a.layers.set(j.WORLD),a.renderOrder=2,this.group.add(a),this.meshes.push(a),this.birthAttributes.push(r)}this.plate=new Ur(e),this.group.add(this.plate.mesh),this.coreGeometry=new g(1,4),this.kernelMaterial=Lr(`kernel`),this.haloMaterial=Lr(`halo`),this.kernel=new s(this.coreGeometry,this.kernelMaterial),this.halo=new s(this.coreGeometry,this.haloMaterial);for(let e of[this.halo,this.kernel])e.layers.set(j.VFX),e.frustumCulled=!1,e.visible=!1,this.group.add(e);this.halo.renderOrder=12,this.kernel.renderOrder=13,this.corePoint=new h,this._coreFade=0,this.records=[];for(let e=0;e<Wr;e++)this.records.push({burst:!1,tier:Jr.BLADE,along:0,lateral:0,scatter:0,angle:0,radial:0,heightJitter:0,radiusJitter:0,leanJitter:0,yaw:0,stagger:0,eruptTime:-1,breached:!1,shattered:!1});this._activeCount=0,this._burstStart=Wr}_buildGeometry(e){let t=w.venom;return $e({seed:4.1+e*17.3,sides:t.facets,taper:t.taper,roughness:t.gemRough,bend:t.bend})}_syncGeometry(){let e=w.venom,t=`${Math.round(e.facets)}|${e.taper.toFixed(3)}|${e.gemRough.toFixed(3)}|${e.bend.toFixed(3)}`;if(t!==this._shapeKey){this._shapeKey=t;for(let e=0;e<Gr;e++){let t=this.meshes[e],n=t.geometry,r=this._buildGeometry(e);for(let e of[`aSeed`,`aBirth`,`aFlow`])r.setAttribute(e,n.getAttribute(e));t.geometry=r,n.dispose()}}}createParticles(){let e=this.ctx.particles;this.gas=e.get(`venom.gas`,{capacity:4200,shape:L.SMOKE,additive:!1,curl:!0,softFade:1.3}),this.gas.uniforms.uDrag.value=2.1,this.gas.uniforms.uEndSize.value=3.8,this.gas.uniforms.uSizeIn.value=.09,this.gas.uniforms.uFadeIn.value=.12,this.gas.uniforms.uFadeOut.value=.28,this.drops=e.get(`venom.drops`,{capacity:2600,shape:L.DROPLET,additive:!1,lit:!0,softFade:.2}),this.drops.uniforms.uDrag.value=.12,this.drops.uniforms.uEndSize.value=.9,this.drops.uniforms.uFadeIn.value=.02,this.drops.uniforms.uFadeOut.value=.82,this.motes=e.get(`venom.motes`,{capacity:3e3,shape:L.SOFT,additive:!0,curl:!0,softFade:.4}),this.motes.uniforms.uDrag.value=1.2,this.motes.uniforms.uEndSize.value=.15,this.motes.uniforms.uSizeIn.value=.05,this.motes.uniforms.uFadeIn.value=.05,this.motes.uniforms.uFadeOut.value=.34,this.gasEmitter=new R,this.moteEmitter=new R,this.dripEmitter=new R,this.crackEmitter=new R}get instanceCount(){return this._activeCount}get impactDuration(){return Math.max(.2,w.venom.lifetime*w.global.lifetime)}get fadeDuration(){let e=w.venom;return Math.max(.2,e.shatterDelay+e.sinkTime)}lightShimmer(){return 1-w.venom.lightWaver*(.5-.5*Math.sin(this.age*5.1)*Math.sin(this.age*1.9))}onSpawn(){let e=w.venom;this.gasEmitter.reset(),this.moteEmitter.reset(),this.dripEmitter.reset(),this.crackEmitter.reset(),this._crackDistance=0,this._coreFade=0,this.plate.hide(),this.kernel.visible=!1,this.halo.visible=!1,this.corePoint.copy(this.origin).setY(.4);let t=Math.min(Wr,Math.max(1,Math.round(e.gemCount*e.density))),n=Math.round(t*T(e.burstShare));this._activeCount=t,this._burstStart=t-n;for(let n=0;n<t;n++){let t=this.records[n],r=n>=this._burstStart;if(t.burst=r,t.eruptTime=-1,t.breached=!1,t.shattered=!1,t.yaw=Math.random()*qr,t.stagger=Math.random(),t.heightJitter=D(-1,1),t.radiusJitter=D(-1,1),t.leanJitter=D(-1,1),t.scatter=D(-1,1),r){t.angle=Math.random()*qr,t.along=1;let n=Math.random();n<e.spearShare?(t.tier=Jr.SPEAR,t.radial=D(.04,.42)):n<e.spearShare+e.shardShare?(t.tier=Jr.SHARD,t.radial=E(.45,1,Math.sqrt(Math.random()))):(t.tier=Jr.BLADE,t.radial=Math.sqrt(Math.random())*.88)}else t.tier=Math.random()<e.rubble?Jr.SHARD:Jr.BLADE,t.along=((n+Math.random())/Math.max(1,this._burstStart))**+e.frontBias,t.lateral=D(-1,1)}for(let e=t;e<Wr;e++)this.records[e].eruptTime=-1;for(let e=0;e<Gr;e++)this.meshes[e].count=0;let r=w.global;this.pointAt(0,Yr).setY(1.1),this.ctx.decals.spawn(z.CRACK,this.origin,{radius:e.widthNear*2.2,life:e.crackLife*.6,width:.35,intensity:.5,colorA:A(e.colorCrackA),colorB:A(e.colorCrackB)}),K.position=Yr,K.radius=.3,K.direction=Zr.copy(this.direction).setY(.55).normalize(),K.speed=e.gasSpeed*1.4,K.speedVariance=.7,K.spread=.8,K.inherit=null,K.anchor=null,K.size=.7,K.sizeVariance=.5,K.life=e.gasLifetime*.6,K.lifeVariance=.4,K.spin=.5,K.tint=null,K.time=F.uTime.value,this.gas.emit(Math.round(26*r.particleCount),K)}_halfWidth(e,t){return E(t.widthNear,t.width,T(e)**+t.widthCurve)}_lateralNorm(e,t){let n=e.lateral;return Math.sign(n)*Math.abs(n)**+t.clumping+e.scatter*t.scatter}_gemPosition(e,t,n){if(e.burst){let r=t.burstRadius*e.radial;return this.pointAt(1,n),n.x+=Math.cos(e.angle)*r,n.z+=Math.sin(e.angle)*r,n}return this.pointAt(e.along,n),n.addScaledVector(this.side,this._lateralNorm(e,t)*this._halfWidth(e.along,t))}_gemHeight(e,t,n){let r;return e.burst?(r=t.burstHeight*E(1,1-T(t.crown),e.radial**1.3),e.tier===Jr.SPEAR?r*=t.spearScale:e.tier===Jr.SHARD&&(r*=t.shardScale)):(r=E(t.heightNear,t.height,T(e.along)**+t.heightCurve),r*=1+(t.peak-1)*Oe(1-t.peakWidth,1,e.along),r*=E(1,1-T(t.crown),T(Math.abs(this._lateralNorm(e,t)))**1.4),e.tier===Jr.SHARD&&(r*=t.shardScale)),r*=1+e.heightJitter*t.heightJitter*n.randomness,Math.max(.02,r)}_gemRadius(e,t,n){let r=t.radius;return e.burst?(r*=E(1.15,.7,e.radial),e.tier===Jr.SPEAR?r*=t.spearSlim:e.tier===Jr.SHARD&&(r*=1.5)):(r*=E(.7,1.1,T(e.along)**.6),e.tier===Jr.SHARD&&(r*=1.45)),Math.max(.01,r*(1+e.radiusJitter*t.radiusJitter*n.randomness))}_gemLean(e,t){if(e.burst){Qr.set(Math.cos(e.angle),0,Math.sin(e.angle));let n=e.tier===Jr.SPEAR?e.radial*.55:e.radial;return t.burstLean*n**+t.burstLeanCurve}let n=this._lateralNorm(e,t);return Qr.copy(this.direction).multiplyScalar(.7).addScaledVector(this.side,n*.9),Qr.lengthSq()<1e-6&&Qr.copy(this.direction),Qr.normalize(),t.lean*(.3+.7*e.along)}_triggerUpTo(e,t){let n=w.venom;for(let r=0;r<this._activeCount;r++){let i=this.records[r];if(i.eruptTime>=0||i.burst&&!t||!i.burst&&i.along>e)continue;let a=i.stagger*n.riseStagger;i.burst&&(a+=i.radial*n.burstStagger),i.eruptTime=this.age+a}}_emergence(e,t){if(e.eruptTime<0)return-1;let n=this.age-e.eruptTime;if(n<0)return-1;let r=Math.max(.02,t.riseTime),i=1+t.riseOvershoot;if(n<=r)return k.outQuint(n/r)*i;let a=T((n-r)/Math.max(.05,t.settle));return i-t.riseOvershoot*k.inQuad(a)}_updateGems(e,t){let n=w.venom,r=w.global,i=Math.max(.02,n.birthFade),a=[0,0,0,0];for(let e=0;e<this._activeCount;e++){let o=this.records[e],s=e%Gr,c=e/Gr|0,l=this._emergence(o,n);if(l<0){ti.position.set(0,-999,0),ti.quaternion.identity(),ti.scale.setScalar(1e-4),ti.updateMatrix(),this.meshes[s].setMatrixAt(c,ti.matrix),this.birthAttributes[s].array[c]=0,a[s]=Math.max(a[s],c+1);continue}let u=this._gemHeight(o,n,r),d=this._gemRadius(o,n,r),f=this._gemLean(o,n)*(1+o.leanJitter*n.leanJitter*r.randomness);!o.breached&&l>.22&&(o.breached=!0,this._breachFx(o,n,r,d)),$r.crossVectors(ei,Qr),$r.lengthSq()<1e-8&&$r.set(1,0,0),$r.normalize(),ri.setFromAxisAngle($r,f),ni.setFromAxisAngle(ei,o.yaw*n.twist),ri.multiply(ni);let p=Math.min(1,l);if(this._gemPosition(o,n,ti.position),ti.position.y=(l-1)*u*.85,t>0){let e=k.inCubic(t);ti.position.y-=e*(u+d+.5)}ti.quaternion.copy(ri),ti.scale.set(d,u,d).multiplyScalar(E(.84,1,p)),ti.updateMatrix(),this.meshes[s].setMatrixAt(c,ti.matrix),this.birthAttributes[s].array[c]=T(1-(this.age-o.eruptTime)/i),a[s]=Math.max(a[s],c+1)}for(let e=0;e<Gr;e++)this.meshes[e].count=a[e],this.meshes[e].instanceMatrix.needsUpdate=!0,this.birthAttributes[e].needsUpdate=!0}_gemTip(e,t,n,r){let i=this._gemHeight(e,t,n);this._gemPosition(e,t,r);let a=this._gemLean(e,t);return r.y+=Math.cos(a)*i,r.addScaledVector(Qr,Math.sin(a)*i),r}_syncUniforms(){let e=w.venom,t=w.global;this._syncGeometry();let n=this.material.userData.uniforms;n.uCore.value.copy(this.corePoint),this.material.userData.sync(),n.uCoreGlow.value=e.coreBleed*E(.35,1,T(this._coreFade))*t.glow,n.uCoreRadius.value=e.coreBleedRadius,this.gas.setGradient(A(e.colorGasA),A(e.colorGasB),A(e.colorGasC),A(e.colorGasD)),this.gas.uniforms.uGravity.value.set(0,e.gasRise,0),this.gas.uniforms.uSizeScale.value=e.gasSize*t.particleSize,this.gas.uniforms.uLifeScale.value=e.gasLifetime*.5*t.particleLifetime,this.gas.uniforms.uSpeedScale.value=e.gasSpeed*t.particleSpeed,this.gas.uniforms.uOpacity.value=e.gasOpacity*t.opacity,this.gas.uniforms.uTurbulence.value=e.gasTurbulence*t.turbulence,this.gas.uniforms.uEndSize.value=e.gasSpread,this.drops.setGradient(A(e.colorDropA),A(e.colorDropB),A(e.colorDropC),A(e.colorDropD)),this.drops.uniforms.uGravity.value.set(0,e.dropGravity,0),this.drops.uniforms.uSizeScale.value=e.dropSize*t.particleSize*7,this.drops.uniforms.uLifeScale.value=t.particleLifetime,this.drops.uniforms.uSpeedScale.value=t.particleSpeed,this.drops.uniforms.uOpacity.value=t.opacity,this.drops.uniforms.uGlow.value=e.dropGlow*t.glow,this.motes.setGradient(A(e.colorMoteA),A(e.colorMoteB),A(e.colorMoteC),A(e.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,e.moteRise,0),this.motes.uniforms.uSizeScale.value=e.moteSize*t.particleSize*7,this.motes.uniforms.uLifeScale.value=e.moteLifetime*.5*t.particleLifetime,this.motes.uniforms.uSpeedScale.value=t.particleSpeed,this.motes.uniforms.uOpacity.value=t.opacity,this.motes.uniforms.uGlow.value=e.moteGlow*t.glow,this.motes.uniforms.uTurbulence.value=e.moteTurbulence*t.turbulence}_updateCore(e){let t=w.venom;if(this._coreFade=Math.max(0,e),this._coreFade<=.001){this.kernel.visible=!1,this.halo.visible=!1;return}this.kernel.visible=!0,this.halo.visible=!0;let n=E(t.coreSwell,1,k.outQuint(T(this._coreFade)));this.kernel.position.copy(this.corePoint),this.halo.position.copy(this.corePoint),this.kernel.scale.setScalar(t.coreSize*n),this.halo.scale.setScalar(t.coreSize*t.haloScale*n),this.kernelMaterial.userData.sync(this._coreFade),this.haloMaterial.userData.sync(this._coreFade)}_breachFx(e,t,n,r){let i=F.uTime.value;this._gemPosition(e,t,Yr).setY(.06),K.position=Yr,K.radius=r*.9,K.direction=Zr.copy(Qr).multiplyScalar(.45).setY(1).normalize(),K.speed=t.dropSpeed,K.speedVariance=.75,K.spread=.8,K.inherit=null,K.anchor=null,K.size=.07,K.sizeVariance=.8,K.life=t.dropLifetime,K.lifeVariance=.5,K.spin=0,K.tint=null,K.time=i,this.drops.emit(Math.round(t.breachDrops*n.particleCount),K),Math.random()<t.breachGasChance&&(K.speed=t.gasSpeed*.8,K.spread=1,K.size=.55,K.sizeVariance=.5,K.life=t.gasLifetime*.7,K.spin=.4,this.gas.emit(Math.round(3*n.particleCount),K))}_frontFx(e){let t=w.venom,n=w.global,r=F.uTime.value,i=this._halfWidth(this.u,t),a=Math.round(this.gasEmitter.tick(e,t.gasRate)*n.particleCount);a>0&&(K.position=Yr.copy(this.position).setY(.16),K.radius=i*.95,K.direction=Zr.set(0,1,0),K.speed=t.gasSpeed,K.speedVariance=.7,K.spread=1,K.inherit=null,K.anchor=null,K.size=.85,K.sizeVariance=.5,K.life=t.gasLifetime,K.lifeVariance=.4,K.spin=.4,K.tint=null,K.time=r,this.gas.emit(a,K));let o=Math.round(this.moteEmitter.tick(e,t.moteRate)*n.particleCount);o>0&&(K.position=Yr.copy(this.position).setY(.45),K.radius=i,K.direction=Zr.set(0,1,0),K.speed=t.moteSpeed,K.speedVariance=.8,K.spread=.85,K.size=.08,K.sizeVariance=.6,K.life=t.moteLifetime,K.lifeVariance=.5,K.spin=0,K.time=r,this.motes.emit(o,K));let s=1/Math.max(.05,t.crackRate);for(;this.front-this._crackDistance>=s;){this._crackDistance+=s;let e=T(this._crackDistance/this.length),n=this._halfWidth(e,t);this.pointAt(e,Yr),Yr.x+=this.side.x*D(-.6,.6)*n,Yr.z+=this.side.z*D(-.6,.6)*n,this.ctx.decals.spawn(z.CRACK,Yr,{radius:n*t.crackSpread*D(.6,1.2),life:t.crackLife,width:t.crackWidth,intensity:t.crackIntensity,colorA:A(t.colorCrackA),colorB:A(t.colorCrackB)})}}onTravel(e){let t=w.venom;this.corePoint.copy(this.position).setY(t.coreHeight*.35),this._syncUniforms(),this._triggerUpTo(this.u,!1),this._updateGems(e,0),this._frontFx(e),this._updateCore(0),this.ctx.shake.rumble(t.rumble*w.global.cameraShake,e)}onImpact(){let e=w.venom,t=w.global,n=F.uTime.value;this._triggerUpTo(1,!0),this.pointAt(1,Yr),this.corePoint.copy(Yr).setY(e.coreHeight),this.plate.spawn(Yr,e.plateRadius*t.explosionIntensity);for(let t=0;t<4;t++){let t=Math.random()*qr,n=e.plateRadius*D(.8,1.25);Xr.copy(Yr),Xr.x+=Math.cos(t)*n,Xr.z+=Math.sin(t)*n,this.ctx.decals.spawn(z.CRACK,Xr,{radius:e.plateRadius*D(.22,.4),life:e.crackLife*1.2,width:e.crackWidth,intensity:e.crackIntensity*.9,colorA:A(e.colorCrackA),colorB:A(e.colorCrackB)})}Xr.copy(Yr).setY(.3),this.ctx.bursts.spawn(gt.STORM,Xr,{radius:e.burstSize*.25,endRadius:e.burstSize*t.explosionIntensity,life:.7,intensity:e.burstIntensity,opacity:.42,displace:.5,squash:.22,colorA:A(e.colorBurstA),colorB:A(e.colorBurstB),colorC:A(e.colorBurstC)}),this.ctx.decals.spawn(z.SHOCKWAVE,Yr,{radius:e.shockRadius*t.explosionIntensity,life:.7,width:.06,intensity:.95,colorA:A(e.colorShockA),colorB:A(e.colorShockB)}),K.position=Xr.copy(Yr).setY(.35),K.radius=e.burstRadius*.7,K.direction=Zr.set(0,1,0),K.speed=e.dropSpeed*2.1,K.speedVariance=.8,K.spread=.95,K.inherit=null,K.anchor=null,K.size=.11,K.sizeVariance=.9,K.life=e.dropLifetime*1.5,K.lifeVariance=.55,K.spin=0,K.tint=null,K.time=n,this.drops.emit(Math.round(e.burstDrops*t.particleCount),K),K.speed=e.gasSpeed*2.2,K.spread=1,K.size=1.5,K.sizeVariance=.5,K.life=e.gasLifetime*1.6,K.spin=.5,this.gas.emit(Math.round(e.burstGas*t.particleCount),K),K.speed=e.moteSpeed*1.7,K.spread=.85,K.size=.09,K.sizeVariance=.6,K.life=e.moteLifetime*1.3,K.spin=0,this.motes.emit(Math.round(e.burstMotes*t.particleCount),K),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),18),this.ctx.flash.trigger(A(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.5*t.explosionIntensity}onFade(e,t){let n=w.venom,r=w.global;this.pointAt(1,Yr),this.corePoint.copy(Yr).setY(n.coreHeight);let i=0,a=1;if(this.phase===M.FADE)i=T((this.fadeTime-n.shatterDelay)/Math.max(.05,n.sinkTime)),a=1-k.inQuad(T(this.fadeTime/this.fadeDuration));else{let e=T(this.impactTime/Math.max(.02,n.coreFlare));a=k.outQuint(T(this.impactTime/.12))*(1+n.coreFlarePunch*(1-e)*(1-e)),a*=E(1,n.coreHold,k.inQuad(t))}this._updateCore(a),this._syncUniforms(),this._updateGems(e,i),this.plate.update(e,i,1-T((i-.3)/.7)),this.phase===M.FADE&&this._shatterFx(n,r),i<.55&&this._standingFx(e,n,r,1-i/.55)}_shatterFx(e,t){let n=F.uTime.value;for(let r=0;r<this._activeCount;r++){let i=this.records[r];i.shattered||i.eruptTime<0||this.fadeTime<e.shatterDelay*(.35+.65*i.stagger)||(i.shattered=!0,this._gemTip(i,e,t,Yr),!(Yr.y<.05)&&(K.position=Yr,K.radius=.1,K.direction=Zr.copy(Qr).setY(.75).normalize(),K.speed=e.dropSpeed*.8,K.speedVariance=.8,K.spread=.9,K.inherit=null,K.anchor=null,K.size=.06,K.sizeVariance=.8,K.life=e.dropLifetime,K.lifeVariance=.5,K.spin=0,K.tint=null,K.time=n,this.drops.emit(Math.round(e.shatterDrops*t.particleCount),K),K.speed=e.moteSpeed*.9,K.size=.07,K.life=e.moteLifetime*.8,this.motes.emit(Math.round(e.shatterMotes*t.particleCount),K)))}}_standingFx(e,t,n,r){let i=F.uTime.value,a=Math.round(this.gasEmitter.tick(e,t.gasRate*t.standingGas*r)*n.particleCount);a>0&&(this.pointAt(1,Yr).setY(.12),K.position=Yr,K.radius=t.burstRadius*1.1,K.direction=Zr.set(0,1,0),K.speed=t.gasSpeed*.5,K.speedVariance=.8,K.spread=1,K.inherit=null,K.anchor=null,K.size=1.1,K.sizeVariance=.5,K.life=t.gasLifetime*1.2,K.lifeVariance=.4,K.spin=.35,K.tint=null,K.time=i,this.gas.emit(a,K));let o=Math.round(this.moteEmitter.tick(e,t.moteRate*.35*r)*n.particleCount);o>0&&(this.pointAt(D(.3,1),Yr).setY(.4),K.position=Yr,K.radius=t.burstRadius*.9,K.direction=Zr.set(0,1,0),K.speed=t.moteSpeed*.6,K.speedVariance=.8,K.spread=.9,K.size=.07,K.sizeVariance=.6,K.life=t.moteLifetime,K.lifeVariance=.5,K.spin=0,K.time=i,this.motes.emit(o,K));let s=Math.round(this.dripEmitter.tick(e,t.dripRate*r)*n.particleCount);for(let e=0;e<s;e++){let e=this.records[Math.random()*this._activeCount|0];!e||e.eruptTime<0||(this._gemTip(e,t,n,Yr),!(Yr.y<.25)&&(K.position=Yr,K.radius=.04,K.direction=Zr.set(0,-1,0),K.speed=.25,K.speedVariance=.6,K.spread=.12,K.inherit=null,K.anchor=null,K.size=.075,K.sizeVariance=.45,K.life=t.dropLifetime*1.2,K.lifeVariance=.35,K.spin=0,K.tint=null,K.time=i,this.drops.emit(1,K)))}}onDestroy(){this._activeCount=0;for(let e=0;e<Gr;e++)this.meshes[e].count=0;this.plate.hide(),this.kernel.visible=!1,this.halo.visible=!1,this._coreFade=0}dispose(){for(let e of this.meshes)e.geometry.dispose(),e.dispose();this.material.dispose(),this.plate.dispose(),this.coreGeometry.dispose(),this.kernelMaterial.dispose(),this.haloMaterial.dispose(),super.dispose()}},ai={map:`./textures/cathedral/color.jpg`,normalMap:`./textures/cathedral/normal.jpg`,roughnessMap:`./textures/cathedral/roughness.jpg`,aoMap:`./textures/cathedral/ao.jpg`},oi=2.6,si=null;function ci(){if(si)return si;let e=new i,t={amount:0,loaded:0},n={};for(let[r,i]of Object.entries(ai)){let a=e.load(i,()=>{t.loaded++,t.loaded>=4&&(t.amount=1)});a.wrapS=ee,a.wrapT=ee,a.anisotropy=8,r===`map`&&(a.colorSpace=d),n[r]=a}return si={...n,state:t},si}var li=`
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
`;function ui(){let e=ci();return{uTime:F.uTime,uAlbedoMap:{value:e.map},uNormalMap:{value:e.normalMap},uRoughMap:{value:e.roughnessMap},uAOMap:{value:e.aoMap},uTexAmount:{value:0},uTexScale:{value:1/oi},uNormalScale:{value:1.35},uStoneRough:{value:1},uStoneFloor:{value:.34},uStoneAO:{value:1},uDustCoat:{value:0},uDustSharp:{value:1.6},uDustScale:{value:1.4},uColorStone:{value:new p(.62,.6,.57)},uColorStoneDeep:{value:new p(.24,.23,.22)},uColorDust:{value:new p(.78,.74,.68)},uColorGrade:{value:new p(.78,.77,.74)},uDesat:{value:.35},uGrade:{value:.4}}}function di(e,t,n){let r=ci().state.amount*T(t.texAmount);e.uTexAmount.value+=(r-e.uTexAmount.value)*.25,e.uTexScale.value=1/Math.max(.05,t.texScale),e.uNormalScale.value=t.normalScale,e.uStoneRough.value=t.stoneRough,e.uStoneFloor.value=t.stoneRoughFloor,e.uStoneAO.value=t.stoneAO,e.uDustSharp.value=t.dustCoatSharp,e.uDustScale.value=t.dustCoatScale*n.noiseFrequency,e.uColorStone.value.copy(A(t.colorStone)),e.uColorStoneDeep.value.copy(A(t.colorStoneDeep)),e.uColorDust.value.copy(A(t.colorDustCoat)),e.uColorGrade.value.copy(A(t.colorStoneGrade)),e.uDesat.value=t.stoneDesat,e.uGrade.value=t.stoneGrade}function fi(e){let t=new oe({color:16777215,roughness:.95,metalness:0,envMapIntensity:1,side:2}),n={...ui(),uBreakPale:{value:.45},uDamp:{value:.55},uDampHeight:{value:.22},uGrime:{value:.5},uColorDamp:{value:new p(.16,.15,.15)}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
           attribute float aFace;
           attribute float aUp;
           attribute float aSeed;

           varying vec3  vRiftWorld;
           varying vec3  vRiftNormal;
           varying float vRiftFace;
           varying float vRiftUp;
           varying float vRiftSeed;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
           {
             vec3 on = objectNormal;
             #ifdef USE_INSTANCING
               mat3 im = mat3(instanceMatrix);
               on /= vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2]));
               on = im * on;
             #endif
             vRiftNormal = normalize(mat3(modelMatrix) * on);
           }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
           {
             vec4 wp = vec4(transformed, 1.0);
             #ifdef USE_INSTANCING
               wp = instanceMatrix * wp;
             #endif
             vRiftWorld = (modelMatrix * wp).xyz;
             vRiftFace = aFace;
             vRiftUp = aUp;
             vRiftSeed = aSeed;
           }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           varying vec3  vRiftWorld;
           varying vec3  vRiftNormal;
           varying float vRiftFace;
           varying float vRiftUp;
           varying float vRiftSeed;

           uniform float uBreakPale;
           uniform float uDamp;
           uniform float uDampHeight;
           uniform float uGrime;
           uniform vec3  uColorDamp;

           ${N}
           ${li}`).replace(`#include <map_fragment>`,`#include <map_fragment>
           {
             vec3 wn = normalize(vRiftNormal);
             Stone st = sampleStone(vRiftWorld, wn, vRiftSeed);

             // Slab-to-slab value variation. Without it a cluster reads as one
             // rock that happens to be in pieces.
             st.albedo *= 0.78 + 0.44 * fract(vRiftSeed * 0.618 + 0.31);

             /* --- the faces that did not exist a second ago --------------- */
             // Unweathered stone is paler, flatter in colour and rougher; the
             // grime that darkens a exposed face has not reached it.
             float fresh = vRiftFace;
             vec3 pale = mix(st.albedo, vec3(dot(st.albedo, vec3(0.33))), 0.45) * 1.35;
             st.albedo = mix(st.albedo, pale, fresh * uBreakPale);
             st.rough = mix(st.rough, min(1.0, st.rough + 0.14), fresh);

             // ...and the weathering on the faces that did, which is a slow
             // vertical streaking rather than a wash.
             float streak = fbm3(vec3(vRiftWorld.xz * 2.6, vRiftWorld.y * 0.6)) * 0.5 + 0.5;
             st.albedo *= mix(1.0, 0.72 + 0.4 * streak, (1.0 - fresh) * uGrime);

             /* --- the root, which was under the floor -------------------- */
             float damp = 1.0 - smoothstep(0.0, max(0.02, uDampHeight), vRiftUp);
             st.albedo = mix(st.albedo, uColorDamp, damp * uDamp);
             st.rough = mix(st.rough, st.rough * 0.78, damp * uDamp);
             st.ao *= mix(1.0, 0.55, damp);

             /* --- and the cloud coming back down on all of it ------------ */
             applyDust(st, dustCoverage(vRiftWorld, wn));

             diffuseColor.rgb *= st.albedo;
             gStoneAO = mix(1.0, st.ao, uStoneAO);
             gStoneNormal = st.normal;
             gRoughness = st.rough;
           }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
           roughnessFactor = clamp(gRoughness * uStoneRough, uStoneFloor, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
           normal = normalize((viewMatrix * vec4(gStoneNormal, 0.0)).xyz) * faceDirection;`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
           reflectedLight.indirectDiffuse *= gStoneAO;
           reflectedLight.indirectSpecular *= mix(1.0, gStoneAO, 0.6);`)},`rift-monolith`),t.userData.uniforms=n,t.userData.sync=e=>{let r=w.quake,i=w.global;di(n,r,i),n.uDustCoat.value=T(e)*r.dustCoat,n.uBreakPale.value=r.breakPale,n.uDamp.value=r.damp,n.uDampHeight.value=r.dampHeight,n.uGrime.value=r.grime,n.uColorDamp.value.copy(A(r.colorDamp)),t.envMapIntensity=r.envIntensity},t}function pi(e){let t=new oe({color:16777215,roughness:.95,metalness:0,side:2}),n={...ui(),uDarken:{value:.45}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
           attribute float aSeed;
           varying vec3  vChipWorld;
           varying vec3  vChipNormal;
           varying float vChipSeed;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
           {
             vec3 on = objectNormal;
             #ifdef USE_INSTANCING
               mat3 im = mat3(instanceMatrix);
               on /= vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2]));
               on = im * on;
             #endif
             vChipNormal = normalize(mat3(modelMatrix) * on);
           }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
           {
             vec4 wp = vec4(transformed, 1.0);
             #ifdef USE_INSTANCING
               wp = instanceMatrix * wp;
             #endif
             vChipWorld = (modelMatrix * wp).xyz;
             vChipSeed = aSeed;
           }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           varying vec3  vChipWorld;
           varying vec3  vChipNormal;
           varying float vChipSeed;
           uniform float uDarken;

           ${N}
           ${li}`).replace(`#include <map_fragment>`,`#include <map_fragment>
           {
             vec3 wn = normalize(vChipNormal);
             Stone st = sampleStone(vChipWorld, wn, vChipSeed);
             // A block torn out of the ground is mostly fresh fracture, so the
             // per-chunk spread is wide: some are pale, some are almost black.
             st.albedo *= mix(0.45, 1.25, fract(vChipSeed * 0.618 + 0.11));
             st.albedo *= 1.0 - uDarken;
             diffuseColor.rgb *= st.albedo;
             gStoneAO = mix(1.0, st.ao, uStoneAO);
             gStoneNormal = st.normal;
             gRoughness = st.rough;
           }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
           roughnessFactor = clamp(gRoughness * uStoneRough, uStoneFloor, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
           normal = normalize((viewMatrix * vec4(gStoneNormal, 0.0)).xyz) * faceDirection;`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
           reflectedLight.indirectDiffuse *= gStoneAO;`)},`rift-debris`),t.userData.uniforms=n,t.userData.sync=()=>{let e=w.quake;di(n,e,w.global),n.uDarken.value=e.shrapnelDarken,n.uTexScale.value=1/Math.max(.05,e.texScale*e.shrapnelTexScale),n.uDustCoat.value=0},t}function mi(e){let t=new oe({color:16777215,roughness:.95,metalness:0,side:2}),n={...ui(),uGrown:{value:0},uGap:{value:.05},uHeave:{value:.07},uTilt:{value:.4},uSink:{value:0},uDepth:{value:.09},uWallDark:{value:.75},uSeamDust:{value:.5},uColorDamp:{value:new p(.13,.12,.12)}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
           attribute vec3  aCell;
           attribute vec3  aRand;
           attribute float aEdge;
           attribute float aWall;

           uniform float uGrown;
           uniform float uGap;
           uniform float uHeave;
           uniform float uTilt;
           uniform float uSink;
           uniform float uDepth;

           varying vec3  vRiftWorld;
           varying vec3  vRiftNormal;
           varying vec3  vRiftRand;
           varying float vRiftEdge;
           varying float vRiftWall;
           varying float vRiftDepth;
           varying float vRiftOpen;

           
    #define RIFT_TAU 6.283185307179586

    void riftFrame(out vec3 axis, out float ang, out float lift, out float open) {
      vec2  c      = aCell.xy;
      float radial = length(c);

      // A slab is whole until the front has passed its centroid, and takes a
      // moment to let go after it has.
      open = smoothstep(radial - 0.28, radial + 0.04, uGrown);

      // Hardest in the middle, where the slabs came up; the lip barely moves,
      // which is what keeps the plate attached to the floor around it.
      float profile = 1.0 - smoothstep(0.08, 1.0, radial);

      float yaw = aRand.z * RIFT_TAU;
      axis = vec3(cos(yaw), 0.0, sin(yaw));
      ang  = uTilt * (aRand.y * 2.0 - 1.0) * open * profile;
      lift = uHeave * (0.15 + 0.85 * aRand.x) * open * profile;
    }

    vec3 riftRotate(vec3 v, vec3 axis, float ang) {
      float s = sin(ang);
      float c = cos(ang);
      return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
    }
  `).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
           {
             vec3 axis; float ang; float lift; float open;
             riftFrame(axis, ang, lift, open);
             objectNormal = riftRotate(objectNormal, axis, ang);
             vRiftNormal = normalize(mat3(modelMatrix) * objectNormal);
           }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
           {
             vec3 axis; float ang; float lift; float open;
             riftFrame(axis, ang, lift, open);

             vec2 c = aCell.xy;
             // Shrink toward the slab's own centroid: the seams open and the
             // mosaic still obviously came from one plate.
             vec2 local = (transformed.xz - c) * (1.0 - uGap * (0.5 + 0.95 * aRand.x));

             vec3 v = vec3(local.x, transformed.y, local.y);
             v = riftRotate(v, axis, ang);

             transformed = vec3(c.x + v.x, v.y + lift - uSink * (uDepth * 4.0 + 0.4), c.y + v.z);

             vRiftEdge  = aEdge;
             vRiftWall  = aWall;
             vRiftRand  = aRand;
             vRiftOpen  = open;
             // 0 at the surface, 1 at the bottom of the exposed wall.
             vRiftDepth = clamp(-position.y / max(uDepth, 1e-4), 0.0, 1.0);
             vRiftWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
           }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           varying vec3  vRiftWorld;
           varying vec3  vRiftNormal;
           varying vec3  vRiftRand;
           varying float vRiftEdge;
           varying float vRiftWall;
           varying float vRiftDepth;
           varying float vRiftOpen;

           uniform float uWallDark;
           uniform float uSeamDust;
           uniform vec3  uColorDamp;

           ${N}
           ${li}`).replace(`#include <map_fragment>`,`#include <map_fragment>
           {
             vec3 wn = normalize(vRiftNormal);
             Stone st = sampleStone(vRiftWorld, wn, vRiftRand.x * 7.0);

             // Slab-to-slab variation, as on the monoliths.
             st.albedo *= 0.82 + 0.36 * vRiftRand.y;

             // The exposed wall is the inside of the stone: unweathered near the
             // lip, and in deep shade at the bottom of the crack. That gradient
             // is the entire reason a heaved plate reads as having depth.
             st.albedo = mix(st.albedo, st.albedo * 1.18, vRiftWall * 0.6);
             float shade = vRiftWall * pow(vRiftDepth, 0.65) * uWallDark;
             st.albedo = mix(st.albedo, uColorDamp, shade);
             st.ao *= 1.0 - shade * 0.8;
             st.rough = mix(st.rough, min(1.0, st.rough + 0.1), vRiftWall);

             // Powdered stone drifted along the seams and over the lips.
             float seam = (1.0 - smoothstep(0.0, 0.18, vRiftEdge)) * (1.0 - vRiftWall);
             st.albedo = mix(st.albedo, uColorDust, seam * uSeamDust * 0.5);

             applyDust(st, dustCoverage(vRiftWorld, wn));

             diffuseColor.rgb *= st.albedo;
             gStoneAO = mix(1.0, st.ao, uStoneAO);
             gStoneNormal = st.normal;
             gRoughness = st.rough;
           }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
           roughnessFactor = clamp(gRoughness * uStoneRough, uStoneFloor, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
           normal = normalize((viewMatrix * vec4(gStoneNormal, 0.0)).xyz) * faceDirection;`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
           reflectedLight.indirectDiffuse *= gStoneAO;
           reflectedLight.indirectSpecular *= mix(1.0, gStoneAO, 0.6);`)},`rift-crater`),t.userData.uniforms=n,t.userData.sync=(e,t)=>{let r=w.quake,i=w.global;di(n,r,i),n.uDustCoat.value=T(t)*r.dustCoat,n.uGrown.value=e.grown,n.uSink.value=e.sink,n.uDepth.value=r.plateDepth,n.uGap.value=r.plateGap,n.uHeave.value=r.plateHeave,n.uTilt.value=r.plateTilt,n.uWallDark.value=r.plateWallDark,n.uSeamDust.value=r.plateSeamDust,n.uColorDamp.value.copy(A(r.colorDamp))},t}var hi=Math.PI*2,gi=[0,.18,.46,.74,1];function _i({seed:e=1,sides:t=5,taper:n=.74,flatten:r=.58,chip:i=.24,shear:a=.32,bevel:o=.14,lean:s=.12}={}){let c=Math.max(3,Math.round(t)),l=Math.max(.12,r),u=[],d=[];for(let t=0;t<c;t++){let n=(O(e*3.13+t*7.7)-.5)*(hi/c)*.7*i*2.4;u.push(t/c*hi+n),d.push(.5*(1+(O(e*8.9+t*4.3)-.5)*i*1.1))}let f=O(e*2.71)*hi,p=Math.cos(f),m=Math.sin(f),h=O(e*1.93)*hi,g=Math.cos(h)*s,_=Math.sin(h)*s,v=(e,t)=>1-a*(.5+(e*p+t*m)),y=(t,r)=>{let a=1-(1-n)*r**.85,o=1+(O(e*11.1+t*3.9)-.5)*i*.5*r,s=d[t]*a*o;return[Math.cos(u[t])*s*l+g*r*r,Math.sin(u[t])*s]},b=[],x=[],S=[],C=(e,t,n,r,i)=>{b.push(e,t,n),x.push(r),S.push(i)},ee=o*.75;for(let e=0;e<gi.length-1;e++){let t=gi[e],n=gi[e+1],r=e===gi.length-2;for(let e=0;e<c;e++){let i=(e+1)%c,a=y(e,t),o=y(i,t),s=y(e,n),l=y(i,n),u=t,d=t,f=r?v(s[0],s[1])-ee:n,p=r?v(l[0],l[1])-ee:n;C(a[0],u,a[1],0,t),C(o[0],d,o[1],0,t),C(s[0],f,s[1],0,n),C(o[0],d,o[1],0,t),C(l[0],p,l[1],0,n),C(s[0],f,s[1],0,n)}}let te=[],ne=[];for(let e=0;e<c;e++){let t=y(e,1),n=[t[0]*(1-o),t[1]*(1-o)];te.push([t[0],v(t[0],t[1])-ee,t[1]]),ne.push([n[0],v(n[0],n[1]),n[1]])}for(let e=0;e<c;e++){let t=(e+1)%c;C(te[e][0],te[e][1],te[e][2],.55,1),C(te[t][0],te[t][1],te[t][2],.55,1),C(ne[e][0],ne[e][1],ne[e][2],.55,1),C(te[t][0],te[t][1],te[t][2],.55,1),C(ne[t][0],ne[t][1],ne[t][2],.55,1),C(ne[e][0],ne[e][1],ne[e][2],.55,1)}let re=[g,v(g,_)-o*.18,_];for(let e=0;e<c;e++){let t=(e+1)%c;C(re[0],re[1],re[2],1,1),C(ne[e][0],ne[e][1],ne[e][2],1,1),C(ne[t][0],ne[t][1],ne[t][2],1,1)}for(let e=0;e<c;e++){let t=(e+1)%c,n=y(e,0),r=y(t,0);C(0,0,0,1,0),C(r[0],0,r[1],1,0),C(n[0],0,n[1],1,0)}let ae=new se;return ae.setAttribute(`position`,new ie(b,3)),ae.setAttribute(`aFace`,new ie(x,1)),ae.setAttribute(`aUp`,new ie(S,1)),ae.computeVertexNormals(),ae.computeBoundingSphere(),ae}function vi(e=1){return it({seed:e*7.3+11,detail:1,lumpiness:.22,noiseScale:1.8,roughness:.09,cuts:9,cutDepth:.44,craters:0})}function yi(e,t){let n=e/4;return{seed:3.7+e*23.9,sides:Math.round(E(4,t.sides,n)),taper:E(t.taper,Math.min(.98,t.taper+.18),n),flatten:E(t.flatten,Math.min(1,t.flatten+.55),n),chip:t.chip*E(.75,1.35,n),shear:t.shear*E(1.25,.6,n),bevel:t.bevel,lean:t.stoneBend*E(1.1,.5,n)}}var bi=class{constructor(e){this.material=mi(e),this._shapeKey=``,this.mesh=new s(this._buildGeometry(),this.material),this.mesh.layers.set(j.WORLD),this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.visible=!1,this.age=0,this.radius=1,this.active=!1,this._state={grown:0,sink:0}}_buildGeometry(){let e=w.quake;return Vr({seed:7+Math.random()*40,cells:e.plateCells,depth:e.plateDepth,bias:e.plateBias,ragged:e.plateRagged})}_syncGeometry(){let e=w.quake,t=`${Math.round(e.plateCells)}|${e.plateDepth.toFixed(3)}|${e.plateBias.toFixed(3)}|${e.plateRagged.toFixed(3)}`;if(t===this._shapeKey)return;this._shapeKey=t;let n=this.mesh.geometry;this.mesh.geometry=this._buildGeometry(),n.dispose()}spawn(e,t){this.age=0,this.radius=Math.max(.2,t),this.active=!0,this._syncGeometry(),this.mesh.position.set(e.x,.014,e.z),this.mesh.rotation.y=Math.random()*Math.PI*2,this.mesh.scale.setScalar(this.radius),this.mesh.visible=!0,this._state.grown=0,this._state.sink=0,this.material.userData.sync(this._state,0)}update(e,t=0,n=0){if(!this.active)return;this.age+=e,this._syncGeometry();let r=w.quake.plateGrowth;this._state.grown=T(this.age*r/this.radius),this._state.sink=k.inCubic(T(t)),this.material.userData.sync(this._state,n)}hide(){this.active=!1,this.mesh.visible=!1}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},xi=1100,Si=12,Ci=Math.PI*2,wi=.04,Ti=`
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
  varying float vJit;
  varying vec3  vWorld;

  void main() {
    // A branch survives while its rank sits under the density fraction; the
    // main arms are rank 0, so they can never be culled.
    float sel = step(aRank, uBranchFrac);
    // ... and is pinched to a point wherever the length slider currently ends.
    float taper = pow(clamp(1.0 - aWalk / (aMaxWalk * uLenFrac + 1e-4), 0.0, 1.0), 0.7);

    vAcross = aAcross;
    vDist = aDist;
    vTaper = taper;
    vSel = sel;
    vJit = aJit;

    // The network is baked in a unit disc; the reach is a live slider. The lip
    // is drawn by the same ribbon as the crack, so the quad is widened well
    // past the opening itself and the fragment stage decides where the dark
    // stops and the dust starts.
    vec3 centre = vec3(position.x * uRadius, position.y, position.z * uRadius);
    vec3 pos = centre + aSide * (uWidth * 0.5 * aAcross * aJit * taper * sel);

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Ei=`
  uniform float uTime;
  uniform float uGrown;
  uniform float uOpen;      // how far across the ribbon the crack itself reaches
  uniform float uLip;       // strength of the dust rim
  uniform float uDepth;     // how black the bottom of the crack goes
  uniform float uFade;
  uniform float uBreak;     // how hard the noise eats into both edges
  uniform float uBreakScale;
  uniform vec3  uColorCrack;
  uniform vec3  uColorLip;

  varying float vAcross;
  varying float vDist;
  varying float vTaper;
  varying float vSel;
  varying float vJit;
  varying vec3  vWorld;

  ${N}

  void main() {
    // The crack is only open behind the racing front.
    float openness = smoothstep(0.0, 0.06, uGrown - vDist);
    if (openness <= 0.001 || vSel < 0.5) discard;

    // At a grazing angle one pixel covers tens of centimetres of floor, and
    // every fine term resolves to a random value in its neighbour — which
    // aliases into a band of speckle lying across the far half of the scar.
    // Fade the fine detail as the pixel outgrows it: the mip chain a texture
    // would have had. See AcidPoolMaterial for the same treatment.
    float footprint = max(fwidth(vWorld.x), fwidth(vWorld.z));
    float detail = 1.0 - smoothstep(0.02, 0.13, footprint);

    float a = abs(vAcross);

    // A real crack does not have parallel sides. The opening wanders along its
    // own length, and the wander is what stops the ribbon reading as a stroke.
    float wobble = snoise(vec3(vWorld.xz * uBreakScale, 3.1)) * 0.5 + 0.5;
    float open = uOpen * mix(0.55, 1.25, wobble) * vTaper;

    // 1 inside the opening, 0 outside it.
    float inside = 1.0 - smoothstep(open * 0.72, open, a);
    // The dust thrown out along both edges, brightest right beside the opening.
    float lip = (1.0 - smoothstep(open, open + (1.0 - open) * 0.85, a)) * (1.0 - inside);

    // Darkest in the middle of the opening, where the sky reaches least.
    float bottom = 1.0 - smoothstep(0.0, open * 0.9, a);
    vec3 color = mix(uColorLip, uColorCrack, inside);
    color *= mix(1.0, 1.0 - uDepth, bottom * bottom);

    float alpha = inside + lip * uLip * (0.35 + 0.65 * detail);
    // Break both edges up so neither is a clean line.
    float bite = snoise(vec3(vWorld.xz * uBreakScale * 3.0, 7.7)) * 0.5 + 0.5;
    alpha *= 1.0 - uBreak * detail * bite * smoothstep(open * 0.5, 1.0, a);

    alpha *= openness * uFade * vJit;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`,Di=class{constructor(){let e=xi*2;this.positions=new Float32Array(e*3),this.sides=new Float32Array(e*3),this.across=new Float32Array(e),this.dists=new Float32Array(e),this.jitters=new Float32Array(e),this.walks=new Float32Array(e),this.maxWalks=new Float32Array(e),this.ranks=new Float32Array(e),this.indices=new Uint32Array(xi*6);for(let t=0;t<e;t++)this.across[t]=t%2==0?-1:1;this.geometry=new se;let t=(e,t)=>new b(e,t).setUsage(ue);this.geometry.setAttribute(`position`,t(this.positions,3)),this.geometry.setAttribute(`aSide`,t(this.sides,3)),this.geometry.setAttribute(`aAcross`,t(this.across,1)),this.geometry.setAttribute(`aDist`,t(this.dists,1)),this.geometry.setAttribute(`aJit`,t(this.jitters,1)),this.geometry.setAttribute(`aWalk`,t(this.walks,1)),this.geometry.setAttribute(`aMaxWalk`,t(this.maxWalks,1)),this.geometry.setAttribute(`aRank`,t(this.ranks,1)),this.geometry.setIndex(new b(this.indices,1)),this.geometry.setDrawRange(0,0),this.geometry.boundingSphere=new l(new h,1e4),this.material=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:I({uRadius:{value:5},uWidth:{value:.5},uBranchFrac:{value:.8},uLenFrac:{value:.85},uGrown:{value:0},uOpen:{value:.34},uLip:{value:.7},uDepth:{value:.8},uFade:{value:1},uBreak:{value:.45},uBreakScale:{value:1.6},uColorCrack:{value:new p(.06,.055,.05)},uColorLip:{value:new p(.66,.63,.58)}}),vertexShader:Ti,fragmentShader:Ei}),this.mesh=new s(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.layers.set(j.VFX),this.mesh.renderOrder=6,this.mesh.visible=!1,this.age=0,this.life=1,this.radius=5,this.active=!1,this.grown=0}_generate(e,t,n){let r=0,i=0,a=(e,t,n,i,a,o,s,c,l)=>{if(r>=xi)return!1;let u=r*2;for(let r=0;r<2;r++){let d=u+r;this.positions[d*3+0]=e,this.positions[d*3+1]=0,this.positions[d*3+2]=t,this.sides[d*3+0]=n,this.sides[d*3+1]=0,this.sides[d*3+2]=i,this.dists[d]=a,this.jitters[d]=o,this.walks[d]=s,this.maxWalks[d]=c,this.ranks[d]=l}return r++,!0},o=(e,n,o,s,c,l,u)=>{let d=[],f=e,p=n,m=o,h=1,g=D(-t,t),_=r;for(let e=0;e<=s;e+=wi){h=De(h+D(-.16,.16),.55,1.4);let t=T(l+e),n=T((s-e)/.3)**.6,r=h*u*(c>0?.6:n);if(!a(f,p,Math.cos(m+Math.PI/2),Math.sin(m+Math.PI/2),t,r,c>0?e:0,c>0?s:1,c))break;d.push({x:f,z:p,angle:m,dist:t}),f+=Math.cos(m)*wi,p+=Math.sin(m)*wi,m+=g*wi+D(-.4,.4)*wi,m=E(m,o,.06)}for(let e=_;e<r-1;e++){let t=e*2;this.indices[i*6+0]=t,this.indices[i*6+1]=t+1,this.indices[i*6+2]=t+2,this.indices[i*6+3]=t+1,this.indices[i*6+4]=t+3,this.indices[i*6+5]=t+2,i++}return d},s=Math.atan2(n.z,n.x),c=Math.random()*Ci,l=[];for(let t=0;t<e;t++){let n=c+t/e*Ci+D(-.5,.5),r=t%2==0?.45:.12,i=E(n,s+(t%4<2?.55:-.55),r),a=D(.55,1),u=D(.06,.18);l.push(o(Math.cos(i)*u,Math.sin(i)*u,i,a,0,u,1))}for(let e=0;e<Si;e++){let t=l[Math.floor(Math.random()*l.length)];if(!t||t.length<4)continue;let n=t[Math.floor(D(1,t.length-1))],r=Math.random()<.5?1:-1,i=n.angle+r*D(.55,1.25);o(n.x,n.z,i,D(.16,.44),(e+1)/Si,n.dist,.75)}this.geometry.setDrawRange(0,i*6);for(let e of[`position`,`aSide`,`aAcross`,`aDist`,`aJit`,`aWalk`,`aMaxWalk`,`aRank`])this.geometry.attributes[e].needsUpdate=!0;this.geometry.index.needsUpdate=!0}spawn(e,t,n){let r=w.quake;this.age=0,this.grown=0,this.life=Math.max(.2,r.fissureLife),this.radius=Math.max(.3,n),this.active=!0,this.mesh.position.set(e.x,.016,e.z),this._generate(Math.max(2,Math.round(r.fissureArms)),r.fissureWander,t),this.mesh.visible=!0,this.sync()}sync(){let e=w.quake,t=w.global,n=this.material.uniforms,r=T(this.age/this.life);n.uRadius.value=this.radius,n.uWidth.value=e.fissureWidth,n.uBranchFrac.value=T(e.fissureBranches),n.uLenFrac.value=T(e.fissureBranchLength),n.uGrown.value=this.grown,n.uOpen.value=T(e.fissureOpen),n.uLip.value=e.fissureLip,n.uDepth.value=T(e.fissureDepth),n.uBreak.value=T(e.fissureBreak),n.uBreakScale.value=e.fissureBreakScale*t.noiseFrequency,n.uFade.value=1-k.inQuad(T((r-.72)/.28)),n.uColorCrack.value.copy(A(e.colorFissure)),n.uColorLip.value.copy(A(e.colorFissureLip))}update(e){if(!this.active)return!1;let t=w.quake;return this.age+=e,this.grown=T(this.age*t.fissureGrowth/this.radius),this.sync(),this.age>=this.life?(this.hide(),!1):!0}hide(){this.active=!1,this.mesh.visible=!1}dispose(){this.geometry.dispose(),this.material.dispose()}},Oi=`
  uniform float uRadius;

  varying vec2  vLocal;    // metres from the centre, on the floor
  varying vec3  vWorld;

  void main() {
    // RingGeometry is authored in the XY plane; the mesh is laid flat, so the
    // local frame is (x, z) once it is on the floor.
    vec3 scaled = vec3(position.xy * uRadius, 0.0);
    vLocal = scaled.xy;
    vec4 world = modelMatrix * vec4(scaled, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ki=`
  uniform float uTime;
  uniform float uFront;      // where the wavefront is, metres
  uniform float uThickness;  // depth of the wave packet, metres
  uniform float uStrength;
  uniform float uRipples;    // bands inside the packet
  uniform float uChop;       // how far the front is broken up
  uniform float uChopScale;
  uniform float uShaderIntensity;

  varying vec2 vLocal;
  varying vec3 vWorld;

  ${N}

  void main() {
    float r = length(vLocal);
    if (r < 0.001) discard;

    // The front is not a perfect circle: a blast rolls faster where the ground
    // gave way and slower where it did not.
    float chop = snoise(vec3(normalize(vLocal) * uChopScale, uTime * 0.35)) * uChop;
    float d = r - (uFront + chop);

    // A wave packet: bands, windowed so they exist only near the front.
    float window = exp(-(d * d) / max(0.02, uThickness * uThickness));
    if (window < 0.004) discard;
    float bands = sin(d * uRipples - uTime * 6.0);

    // The outward direction in world space, rotated into view space and read as
    // a screen direction. This is what makes the warp stretch away from the
    // impact rather than shimmer in place.
    vec3 outward = normalize(vec3(vLocal.x, 0.0, vLocal.y));
    vec2 screenDir = (viewMatrix * vec4(outward, 0.0)).xy;
    float len = length(screenDir);
    screenDir = len > 1e-4 ? screenDir / len : vec2(0.0, 1.0);

    float strength = uStrength * uShaderIntensity * window;
    vec2 offset = screenDir * bands;

    gl_FragColor = vec4(offset * 0.5 + 0.5, strength, window);
  }
`,Ai=`
  uniform float uWidth;
  uniform float uHeight;

  varying vec2 vUv;
  varying vec3 vLocal;

  void main() {
    vUv = uv;
    // Camera-facing: the quad's own basis is discarded and its corners are laid
    // out in view space around the object's origin.
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * vec2(uWidth, uHeight);
    // Kept in the *object's* frame for the noise, so the churn is welded to the
    // blast and does not slide when the camera moves.
    vLocal = vec3(position.x * uWidth, position.y * uHeight, 0.0);
    gl_Position = projectionMatrix * mv;
  }
`,ji=`
  uniform float uTime;
  uniform float uStrength;
  uniform float uScale;
  uniform float uSpeed;
  uniform float uSeed;
  uniform float uShaderIntensity;

  varying vec2 vUv;
  varying vec3 vLocal;

  ${N}

  void main() {
    // Displaced air climbs: the field scrolls up, and is stretched vertically so
    // the structures are columns rather than blobs.
    vec3 np = vec3(vLocal.xy * uScale, vLocal.y * uScale * 0.4 - uTime * uSpeed + uSeed);
    float nx = snoise(np);
    float ny = snoise(np + vec3(19.3, 7.7, 31.1));

    vec2 c = (vUv - 0.5) * 2.0;
    // Strongest just off the floor, thinning with height, feathered at the
    // sides so the warp never shows a border.
    float mask = (1.0 - smoothstep(0.15, 1.0, abs(c.x)))
               * (1.0 - smoothstep(0.0, 1.0, pow(clamp(vUv.y, 0.0, 1.0), 0.8)));
    mask *= smoothstep(0.0, 0.06, vUv.y);

    float strength = uStrength * uShaderIntensity * mask;
    if (strength < 0.002) discard;

    gl_FragColor = vec4(vec2(nx, ny) * 0.5 + 0.5, strength, mask);
  }
`,Mi=class{constructor(){this.group=new te,this.group.name=`KineticWarp`,this.ringMaterial=new f({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:I({uRadius:{value:6},uFront:{value:0},uThickness:{value:.9},uStrength:{value:1},uRipples:{value:7},uChop:{value:.35},uChopScale:{value:2.4}}),vertexShader:Oi,fragmentShader:ki}),this.ringGeometry=new m(0,1,96,1),this.ring=new s(this.ringGeometry,this.ringMaterial),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.35,this.columnMaterial=new f({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:I({uWidth:{value:6},uHeight:{value:5},uStrength:{value:1},uScale:{value:1.6},uSpeed:{value:2.2},uSeed:{value:0}}),vertexShader:Ai,fragmentShader:ji}),this.columnGeometry=new C(1,1).translate(0,.5,0),this.column=new s(this.columnGeometry,this.columnMaterial);for(let e of[this.ring,this.column])e.layers.set(j.DISTORTION),e.frustumCulled=!1,e.visible=!1,this.group.add(e);this.centre=new h,this.age=0,this.life=1,this.active=!1}spawn(e){let t=w.quake;this.centre.copy(e),this.age=0,this.life=Math.max(.15,t.warpLife),this.active=!0,this.group.position.set(e.x,0,e.z),this.columnMaterial.uniforms.uSeed.value=Math.random()*40,this.ring.visible=!0,this.column.visible=!0,this.update(0)}update(e){if(!this.active)return!1;let t=w.quake,n=w.global;this.age+=e;let r=T(this.age/this.life);if(r>=1)return this.hide(),!1;let i=this.ringMaterial.uniforms,a=t.warpRadius*n.explosionIntensity;i.uRadius.value=a,i.uFront.value=a*k.outQuint(r),i.uThickness.value=t.warpThickness,i.uRipples.value=t.warpRipples,i.uChop.value=t.warpChop,i.uChopScale.value=t.warpChopScale,i.uStrength.value=t.warpStrength*n.distortion*(1-r)*(1-r);let o=this.columnMaterial.uniforms;return o.uWidth.value=t.warpColumnWidth*n.explosionIntensity,o.uHeight.value=t.warpColumnHeight*n.explosionIntensity,o.uScale.value=t.warpScale*n.noiseFrequency,o.uSpeed.value=t.warpSpeed*n.noiseSpeed,o.uStrength.value=t.warpColumn*n.distortion*k.outQuad(T(this.age/.12))*(1-k.inQuad(r)),!0}hide(){this.active=!1,this.ring.visible=!1,this.column.visible=!1}dispose(){this.ringGeometry.dispose(),this.ringMaterial.dispose(),this.columnGeometry.dispose(),this.columnMaterial.dispose(),this.group.parent?.remove(this.group)}},Ni=280,Pi=5,Fi=Ni,Ii=96,Li=3,Ri=Math.ceil(Ii/Li),zi=Math.PI*2,Bi=Object.freeze({MONOLITH:0,SLAB:1,BLOCK:2}),q={},J=new h,Vi=new h,Hi=new h,Ui=new h,Wi=new h,Gi=new h(0,1,0),Ki=new _,qi=new le,Ji=new le,Yi=new le,Xi=class extends je{constructor(e){super(`quake`,e)}createShaders(){let e=this.ctx.environment;this.material=fi(e),this._shapeKey=``,this.meshes=[],this.seedAttributes=[];for(let e=0;e<Pi;e++){let t=this._buildGeometry(e),n=new S(new Float32Array(Fi),1);for(let e=0;e<Fi;e++)n.array[e]=Math.random()*40;t.setAttribute(`aSeed`,n);let r=new v(t,this.material,Fi);r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,r.layers.set(j.WORLD),this.group.add(r),this.meshes.push(r),this.seedAttributes.push(n)}this.debrisMaterial=pi(e),this.debrisMeshes=[];for(let e=0;e<Li;e++){let t=vi(2.3+e*5.9),n=new S(new Float32Array(Ri),1);for(let e=0;e<Ri;e++)n.array[e]=Math.random()*40;t.setAttribute(`aSeed`,n);let r=new v(t,this.debrisMaterial,Ri);r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,r.layers.set(j.WORLD),this.group.add(r),this.debrisMeshes.push(r)}this.crater=new bi(e),this.group.add(this.crater.mesh),this.fissures=new Di,this.group.add(this.fissures.mesh),this.warp=new Mi,this.group.add(this.warp.group),this.records=[];for(let e=0;e<Ni;e++)this.records.push({blast:!1,tier:Bi.SLAB,along:0,lateral:0,scatter:0,angle:0,radial:0,heightJitter:0,radiusJitter:0,leanJitter:0,bearingJitter:0,yaw:0,variant:0,slot:0,stagger:0,eruptTime:-1,breached:!1});this.chunks=[];for(let e=0;e<Ii;e++)this.chunks.push({live:!1,resting:!1,age:0,position:new h,velocity:new h,orientation:new le,spinAxis:new h(0,1,0),spinRate:0,size:1});this._activeCount=0,this._blastStart=Ni,this._liveChunks=0,this._dustCoat=0}_buildGeometry(e){return _i(yi(e,w.quake))}_syncGeometry(){let e=w.quake,t=`${Math.round(e.sides)}|${e.taper.toFixed(3)}|${e.flatten.toFixed(3)}|${e.chip.toFixed(3)}|${e.shear.toFixed(3)}|${e.bevel.toFixed(3)}|${e.stoneBend.toFixed(3)}`;if(t!==this._shapeKey){this._shapeKey=t;for(let e=0;e<Pi;e++){let t=this.meshes[e],n=t.geometry,r=this._buildGeometry(e);r.setAttribute(`aSeed`,n.getAttribute(`aSeed`)),t.geometry=r,n.dispose()}}}createParticles(){let e=this.ctx.particles;this.dust=e.get(`quake.dust`,{capacity:5200,shape:L.SMOKE,additive:!1,curl:!0,lit:!0,softFade:1.6}),this.dust.uniforms.uDrag.value=1.6,this.dust.uniforms.uSizeIn.value=.06,this.dust.uniforms.uFadeIn.value=.07,this.dust.uniforms.uFadeOut.value=.42,this.grit=e.get(`quake.grit`,{capacity:3e3,shape:L.CHIP,additive:!1,lit:!0,softFade:.2}),this.grit.uniforms.uDrag.value=.06,this.grit.uniforms.uEndSize.value=.85,this.grit.uniforms.uFadeIn.value=.02,this.grit.uniforms.uFadeOut.value=.86,this.motes=e.get(`quake.motes`,{capacity:2600,shape:L.SOFT,additive:!0,curl:!0,softFade:.5}),this.motes.uniforms.uDrag.value=1.5,this.motes.uniforms.uEndSize.value=.5,this.motes.uniforms.uSizeIn.value=.1,this.motes.uniforms.uFadeIn.value=.14,this.motes.uniforms.uFadeOut.value=.4,this.dustEmitter=new R,this.ringEmitter=new R,this.gritEmitter=new R,this.moteEmitter=new R,this.trickleEmitter=new R}get instanceCount(){return this._activeCount+this._liveChunks}get impactDuration(){return Math.max(.2,w.quake.lifetime*w.global.lifetime)}get fadeDuration(){let e=w.quake;return Math.max(.2,e.sinkDelay+e.sinkTime)}lightShimmer(){return 1-w.quake.lightSettle*T(this.age*.35)+.03*Math.sin(this.age*2.7)}onSpawn(){let e=w.quake,t=w.global;this.dustEmitter.reset(),this.ringEmitter.reset(),this.gritEmitter.reset(),this.moteEmitter.reset(),this.trickleEmitter.reset(),this._scarDistance=0,this._dustCoat=0,this._liveChunks=0,this.crater.hide(),this.fissures.hide(),this.warp.hide();for(let e of this.chunks)e.live=!1;let n=Math.min(Ni,Math.max(1,Math.round(e.stoneCount*e.density))),r=Math.round(n*T(e.blastShare));this._activeCount=n,this._blastStart=n-r;for(let t=0;t<n;t++){let n=this.records[t],r=t>=this._blastStart;if(n.blast=r,n.eruptTime=-1,n.slot=0,n.breached=!1,n.yaw=Math.random()*zi,n.stagger=Math.random(),n.heightJitter=D(-1,1),n.radiusJitter=D(-1,1),n.leanJitter=D(-1,1),n.bearingJitter=D(-1,1),n.scatter=D(-1,1),r){n.angle=Math.random()*zi,n.along=1;let t=Math.random();t<e.monolithShare?(n.tier=Bi.MONOLITH,n.radial=D(.05,.5),n.variant=Math.random()<.7?0:1):t<e.monolithShare+e.blockShare?(n.tier=Bi.BLOCK,n.radial=E(.5,1.15,Math.sqrt(Math.random())),n.variant=3+(Math.random()*2|0)):(n.tier=Bi.SLAB,n.radial=Math.sqrt(Math.random())*.95,n.variant=1+(Math.random()*3|0))}else n.tier=Math.random()<e.rubble?Bi.BLOCK:Bi.SLAB,n.variant=n.tier===Bi.BLOCK?3+(Math.random()*2|0):Math.random()*3|0,n.along=((t+Math.random())/Math.max(1,this._blastStart))**+e.frontBias,n.lateral=D(-1,1)}let i=[0,0,0,0,0];for(let e=0;e<n;e++){let t=this.records[e],n=t.variant%Pi;t.slot=i[n]++}for(let e=n;e<Ni;e++)this.records[e].eruptTime=-1;for(let e=0;e<Pi;e++)this.meshes[e].count=0;for(let e=0;e<Li;e++)this.debrisMeshes[e].count=0;this.ctx.decals.spawn(z.DUSTRING,this.origin,{radius:e.widthNear*3,life:e.scarLife*.4,width:.4,intensity:.5,colorA:A(e.colorDustCoat),colorB:A(e.colorScarA)}),this.pointAt(0,J).setY(.2),q.position=J,q.radius=.45,q.direction=Hi.copy(this.direction).setY(.4).normalize(),q.speed=e.dustSpeed*1.3,q.speedVariance=.7,q.spread=.9,q.inherit=null,q.anchor=null,q.size=.8,q.sizeVariance=.5,q.life=e.dustLifetime*.55,q.lifeVariance=.4,q.spin=.4,q.tint=null,q.time=F.uTime.value,this.dust.emit(Math.round(22*t.particleCount),q)}_halfWidth(e,t){return E(t.widthNear,t.width,T(e)**+t.widthCurve)}_lateralNorm(e,t){let n=e.lateral;return Math.sign(n)*Math.abs(n)**+t.clumping+e.scatter*t.scatter}_stonePosition(e,t,n){if(e.blast){let r=t.blastRadius*e.radial;return this.pointAt(1,n),n.x+=Math.cos(e.angle)*r,n.z+=Math.sin(e.angle)*r,n}return this.pointAt(e.along,n),n.addScaledVector(this.side,this._lateralNorm(e,t)*this._halfWidth(e.along,t))}_stoneHeight(e,t,n){let r;return e.blast?(r=t.blastHeight*E(1,1-T(t.crown),e.radial**1.25),e.tier===Bi.MONOLITH?r*=t.monolithScale:e.tier===Bi.BLOCK&&(r*=t.blockScale)):(r=E(t.heightNear,t.height,T(e.along)**+t.heightCurve),r*=1+(t.peak-1)*Oe(1-t.peakWidth,1,e.along),r*=E(1,1-T(t.crown),T(Math.abs(this._lateralNorm(e,t)))**1.4),e.tier===Bi.BLOCK&&(r*=t.blockScale)),r*=1+e.heightJitter*t.heightJitter*n.randomness,Math.max(.02,r)}_stoneRadius(e,t,n){let r=t.radius;return e.blast?(r*=E(1.2,.72,e.radial),e.tier===Bi.MONOLITH?r*=t.monolithGirth:e.tier===Bi.BLOCK&&(r*=1.55)):(r*=E(.7,1.15,T(e.along)**.6),e.tier===Bi.BLOCK&&(r*=1.5)),Math.max(.01,r*(1+e.radiusJitter*t.radiusJitter*n.randomness))}_stoneLean(e,t){if(e.blast){let n=e.angle+e.bearingJitter*t.blastLeanScatter;Ui.set(Math.cos(n),0,Math.sin(n));let r=e.tier===Bi.MONOLITH?e.radial*.5:e.radial;return t.blastLean*T(r)**+t.blastLeanCurve}let n=this._lateralNorm(e,t);return Ui.copy(this.direction).multiplyScalar(-.55).addScaledVector(this.side,n*1),Ui.lengthSq()<1e-6&&Ui.copy(this.side),Ui.normalize(),t.lean*(.35+.65*e.along)}_triggerUpTo(e,t){let n=w.quake;for(let r=0;r<this._activeCount;r++){let i=this.records[r];if(i.eruptTime>=0||i.blast&&!t||!i.blast&&i.along>e)continue;let a=i.stagger*n.riseStagger;i.blast&&(a+=i.radial*n.blastStagger),i.eruptTime=this.age+a}}_emergence(e,t){if(e.eruptTime<0)return-1;let n=this.age-e.eruptTime;if(n<0)return-1;let r=Math.max(.02,t.riseTime),i=1+t.riseOvershoot;if(n<=r)return k.outQuint(n/r)*i;let a=T((n-r)/Math.max(.05,t.settle));return i-t.riseOvershoot*k.inQuad(a)}_updateStones(e,t){let n=w.quake,r=w.global,i=[0,0,0,0,0];for(let e=0;e<this._activeCount;e++){let a=this.records[e],o=a.variant%Pi,s=a.slot,c=this._emergence(a,n);if(c<0){Ki.position.set(0,-999,0),Ki.quaternion.identity(),Ki.scale.setScalar(1e-4),Ki.updateMatrix(),this.meshes[o].setMatrixAt(s,Ki.matrix),i[o]=Math.max(i[o],s+1);continue}let l=this._stoneHeight(a,n,r),u=this._stoneRadius(a,n,r),d=this._stoneLean(a,n)*(1+a.leanJitter*n.leanJitter*r.randomness);!a.breached&&c>.16&&(a.breached=!0,this._breachFx(a,n,r,u,l)),Wi.crossVectors(Gi,Ui),Wi.lengthSq()<1e-8&&Wi.set(1,0,0),Wi.normalize(),Ji.setFromAxisAngle(Wi,d),qi.setFromAxisAngle(Gi,a.yaw*n.twist),Ji.multiply(qi);let f=Math.min(1,c);if(this._stonePosition(a,n,Ki.position),Ki.position.y=(c-1)*l*.92,t>0){let e=k.inCubic(t);Ki.position.y-=e*(l+u+.6)}Ki.quaternion.copy(Ji),Ki.scale.set(u,l,u).multiplyScalar(E(.9,1,f)),Ki.updateMatrix(),this.meshes[o].setMatrixAt(s,Ki.matrix),i[o]=Math.max(i[o],s+1)}for(let e=0;e<Pi;e++)this.meshes[e].count=i[e],this.meshes[e].instanceMatrix.needsUpdate=!0}_launchShrapnel(e,t,n,r){let i=w.quake,a=w.global,o=0;for(let s=0;s<this.chunks.length&&o<e;s++){let e=this.chunks[s];if(e.live&&!e.resting)continue;let c=Math.random()*zi,l=n*Math.sqrt(Math.random());e.position.set(t.x+Math.cos(c)*l,t.y+D(.1,.6),t.z+Math.sin(c)*l);let u=E(i.shrapnelLift,1.6,Math.random()*Math.random()),d=i.shrapnelSpeed*r*D(.55,1.35)*a.particleSpeed;e.velocity.set(Math.cos(c),0,Math.sin(c)).multiplyScalar(D(.35,1)*i.shrapnelSpread).setY(u).normalize().multiplyScalar(d),e.orientation.setFromAxisAngle(Wi.set(D(-1,1),D(-1,1),D(-1,1)).normalize(),Math.random()*zi),e.spinAxis.set(D(-1,1),D(-1,1),D(-1,1)).normalize(),e.spinRate=D(-1,1)*i.shrapnelSpin,e.size=D(1-i.shrapnelSizeJitter,1+i.shrapnelSizeJitter),e.age=0,e.live=!0,e.resting=!1,o++}}_updateShrapnel(e,t){let n=w.quake,r=w.global,i=n.shrapnelGravity,a=[0,0,0],o=0;for(let s=0;s<this.chunks.length;s++){let c=this.chunks[s],l=s%Li,u=s/Li|0;if(!c.live){Ki.position.set(0,-999,0),Ki.quaternion.identity(),Ki.scale.setScalar(1e-4),Ki.updateMatrix(),this.debrisMeshes[l].setMatrixAt(u,Ki.matrix),a[l]=Math.max(a[l],u+1);continue}c.age+=e,o++;let d=n.shrapnelSize*c.size*r.particleSize;if(!c.resting&&e>0){if(c.velocity.y+=i*e,c.position.addScaledVector(c.velocity,e),c.position.y<=d*.55&&(c.position.y=d*.55,c.velocity.y<0)){let e=-c.velocity.y;c.velocity.y=e*n.shrapnelBounce,c.velocity.x*=n.shrapnelFriction,c.velocity.z*=n.shrapnelFriction,c.spinRate*=.55,e>n.shrapnelPuffSpeed&&this._impactPuff(c,n,r,e),c.velocity.lengthSq()<.55&&(c.resting=!0,c.velocity.set(0,0,0),c.spinRate=0)}c.spinRate!==0&&(Yi.setFromAxisAngle(c.spinAxis,c.spinRate*e),c.orientation.premultiply(Yi))}Ki.position.copy(c.position),t>0&&(Ki.position.y-=k.inCubic(t)*(d*3+.5)),Ki.quaternion.copy(c.orientation),Ki.scale.setScalar(d),Ki.updateMatrix(),this.debrisMeshes[l].setMatrixAt(u,Ki.matrix),a[l]=Math.max(a[l],u+1)}this._liveChunks=o;for(let e=0;e<Li;e++)this.debrisMeshes[e].count=a[e],this.debrisMeshes[e].instanceMatrix.needsUpdate=!0}_impactPuff(e,t,n,r){q.position=J.copy(e.position).setY(.05),q.radius=.1,q.direction=Hi.set(D(-.5,.5),1,D(-.5,.5)).normalize(),q.speed=.5+r*.08,q.speedVariance=.6,q.spread=.9,q.inherit=null,q.anchor=null,q.size=.32,q.sizeVariance=.5,q.life=t.dustLifetime*.35,q.lifeVariance=.4,q.spin=.5,q.tint=null,q.time=F.uTime.value,this.dust.emit(Math.round(2*n.particleCount),q)}_syncUniforms(){let e=w.quake,t=w.global;this._syncGeometry(),this.material.userData.sync(this._dustCoat),this.debrisMaterial.userData.sync(),this.dust.setGradient(A(e.colorDustA),A(e.colorDustB),A(e.colorDustC),A(e.colorDustD)),this.dust.uniforms.uGravity.value.set(0,e.dustRise,0),this.dust.uniforms.uSizeScale.value=e.dustSize*t.particleSize,this.dust.uniforms.uLifeScale.value=e.dustLifetime*.5*t.particleLifetime,this.dust.uniforms.uSpeedScale.value=e.dustSpeed*t.particleSpeed,this.dust.uniforms.uOpacity.value=e.dustOpacity*t.opacity,this.dust.uniforms.uTurbulence.value=e.dustTurbulence*t.turbulence,this.dust.uniforms.uEndSize.value=e.dustSpread,this.dust.uniforms.uDrag.value=e.dustDrag,this.grit.setGradient(A(e.colorGritA),A(e.colorGritB),A(e.colorGritC),A(e.colorGritD)),this.grit.uniforms.uGravity.value.set(0,e.gritGravity,0),this.grit.uniforms.uSizeScale.value=e.gritSize*t.particleSize*7,this.grit.uniforms.uLifeScale.value=t.particleLifetime,this.grit.uniforms.uSpeedScale.value=t.particleSpeed,this.grit.uniforms.uOpacity.value=t.opacity,this.grit.uniforms.uGlow.value=1,this.motes.setGradient(A(e.colorMoteA),A(e.colorMoteB),A(e.colorMoteC),A(e.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,e.moteFall,0),this.motes.uniforms.uSizeScale.value=e.moteSize*t.particleSize*7,this.motes.uniforms.uLifeScale.value=e.moteLifetime*.5*t.particleLifetime,this.motes.uniforms.uSpeedScale.value=t.particleSpeed,this.motes.uniforms.uOpacity.value=e.moteOpacity*t.opacity,this.motes.uniforms.uGlow.value=e.moteGlow*t.glow,this.motes.uniforms.uTurbulence.value=e.moteTurbulence*t.turbulence}_breachFx(e,t,n,r,i){let a=F.uTime.value;this._stonePosition(e,t,J).setY(.05),q.position=J,q.radius=r*1.15,q.direction=Hi.copy(Ui).setY(.32).normalize(),q.speed=t.dustSpeed*E(.7,1.5,T(i/Math.max(.1,t.blastHeight))),q.speedVariance=.75,q.spread=.95,q.inherit=null,q.anchor=null,q.size=.5+r*1.6,q.sizeVariance=.55,q.life=t.dustLifetime*.8,q.lifeVariance=.45,q.spin=.45,q.tint=null,q.time=a,this.dust.emit(Math.round(t.breachDust*n.particleCount),q),q.direction=Hi.copy(Ui).multiplyScalar(.5).setY(1).normalize(),q.speed=t.gritSpeed,q.spread=.8,q.size=.06,q.sizeVariance=.8,q.life=t.gritLifetime,q.spin=0,this.grit.emit(Math.round(t.breachGrit*n.particleCount),q),r>t.radius*.85&&Math.random()<.4&&this.ctx.decals.spawn(z.DUSTRING,J,{radius:r*4.5,life:t.scarLife*.5,width:.5,intensity:.45,colorA:A(t.colorDustCoat),colorB:A(t.colorScarA)})}_frontFx(e){let t=w.quake,n=w.global,r=F.uTime.value,i=this._halfWidth(this.u,t),a=Math.round(this.dustEmitter.tick(e,t.dustRate)*n.particleCount);a>0&&(q.position=J.copy(this.position).setY(.12),q.radius=i,q.direction=Hi.copy(this.direction).multiplyScalar(-.5).setY(1).normalize(),q.speed=t.dustSpeed,q.speedVariance=.7,q.spread=.95,q.inherit=null,q.anchor=null,q.size=.9,q.sizeVariance=.5,q.life=t.dustLifetime,q.lifeVariance=.4,q.spin=.4,q.tint=null,q.time=r,this.dust.emit(a,q));let o=Math.round(this.gritEmitter.tick(e,t.gritRate)*n.particleCount);o>0&&(q.position=J.copy(this.position).setY(.25),q.radius=i*.8,q.direction=Hi.copy(this.direction).multiplyScalar(.35).setY(1).normalize(),q.speed=t.gritSpeed,q.speedVariance=.8,q.spread=.75,q.size=.07,q.sizeVariance=.7,q.life=t.gritLifetime,q.lifeVariance=.5,q.spin=0,q.time=r,this.grit.emit(o,q));let s=1/Math.max(.05,t.scarRate);for(;this.front-this._scarDistance>=s;){this._scarDistance+=s;let e=T(this._scarDistance/this.length),n=this._halfWidth(e,t);this.pointAt(e,J),J.x+=this.side.x*D(-.7,.7)*n,J.z+=this.side.z*D(-.7,.7)*n,this.ctx.decals.spawn(z.DUSTRING,J,{radius:n*t.scarSpread*D(.6,1.2),life:t.scarLife,width:t.scarWidth,intensity:t.scarIntensity,colorA:A(t.colorScarA),colorB:A(t.colorScarB)})}}_rollFx(e,t){let n=w.quake,r=w.global,i=F.uTime.value,a=Math.max(1,Math.round(n.ringJets)),o=Math.round(this.ringEmitter.tick(e,n.ringRate)*r.particleCount/a);if(o<=0)return;let s=n.ringRadius*r.explosionIntensity*k.outCubic(t),c=E(1,.35,t);this.pointAt(1,Vi);for(let e=0;e<a;e++){let r=e/a*zi+zi/a*Math.random(),l=Math.cos(r),u=Math.sin(r),d=s*D(.82,1.12);J.set(Vi.x+l*d,D(.05,.5)*c,Vi.z+u*d),q.position=J,q.radius=n.ringThickness,q.direction=Hi.set(l,n.ringLift,u).normalize(),q.speed=n.ringSpeed*E(1,.35,t),q.speedVariance=.55,q.spread=.42,q.inherit=null,q.anchor=null,q.size=n.ringSize*E(.75,1.5,t),q.sizeVariance=.45,q.life=n.dustLifetime*1.25,q.lifeVariance=.4,q.spin=.35,q.tint=null,q.time=i,this.dust.emit(o,q)}}onTravel(e){let t=w.quake;this._syncUniforms(),this._triggerUpTo(this.u,!1),this._updateStones(e,0),this._updateShrapnel(e,0),this._frontFx(e),this.ctx.shake.rumble(t.rumble*w.global.cameraShake,e)}onImpact(){let e=w.quake,t=w.global,n=F.uTime.value;this._triggerUpTo(1,!0),this.pointAt(1,J),this.crater.spawn(J,e.craterRadius*t.explosionIntensity),this.fissures.spawn(J,this.direction,e.fissureRadius*t.explosionIntensity),this.warp.spawn(J),this._launchShrapnel(Math.round(e.shrapnelCount),J,e.blastRadius*.45,1),q.position=Vi.copy(J).setY(.4),q.radius=e.blastRadius*.6,q.direction=Hi.set(0,1,0),q.speed=e.gritSpeed*2.4,q.speedVariance=.85,q.spread=.9,q.inherit=null,q.anchor=null,q.size=.1,q.sizeVariance=.9,q.life=e.gritLifetime*1.6,q.lifeVariance=.55,q.spin=0,q.tint=null,q.time=n,this.grit.emit(Math.round(e.blastGrit*t.particleCount),q),q.position=Vi.copy(J).setY(.5),q.radius=e.blastRadius*.75,q.direction=Hi.set(0,1,0),q.speed=e.plumeSpeed,q.speedVariance=.65,q.spread=.62,q.size=e.ringSize*1.5,q.sizeVariance=.5,q.life=e.dustLifetime*1.7,q.lifeVariance=.45,q.spin=.5,this.dust.emit(Math.round(e.plumeDust*t.particleCount),q),q.position=Vi.copy(J).setY(1),q.radius=e.blastRadius*1.3,q.speed=e.plumeSpeed*.5,q.spread=.95,q.size=.18,q.sizeVariance=.7,q.life=e.moteLifetime,q.spin=0,this.motes.emit(Math.round(e.blastMotes*t.particleCount),q),this.ctx.decals.spawn(z.DUSTRING,J,{radius:e.ringRadius*t.explosionIntensity*.8,life:e.scarLife*.8,width:.55,intensity:.32,colorA:A(e.colorScarA),colorB:A(e.colorDustCoat)}),this.ctx.decals.spawn(z.SHOCKWAVE,J,{radius:e.shockRadius*t.explosionIntensity,life:.55,width:.05,intensity:.5,colorA:A(e.colorShockA),colorB:A(e.colorShockB)}),this.ctx.shake.add(e.impactShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),15),this.ctx.flash.trigger(A(e.colorFlash),e.impactFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.2*t.explosionIntensity}onFade(e,t){let n=w.quake,r=w.global,i=0;this.phase===M.FADE&&(i=T((this.fadeTime-n.sinkDelay)/Math.max(.05,n.sinkTime)));let a=this.impactTime+(this.phase===M.FADE?this.fadeTime:0);this._dustCoat=T((a-n.coatDelay)/Math.max(.05,n.coatTime)),this._syncUniforms(),this._updateStones(e,i),this._updateShrapnel(e,i),this.crater.update(e,i,this._dustCoat*n.plateCoat),this.fissures.update(e),this.warp.update(e);let o=T(this.impactTime/Math.max(.05,n.ringTime));this.phase===M.IMPACT&&o<1&&this._rollFx(e,o),i<.6&&this._settleFx(e,n,r,1-i/.6,t)}_settleFx(e,t,n,r,i){let a=F.uTime.value,o=Math.round(this.dustEmitter.tick(e,t.dustRate*t.settleDust*r)*n.particleCount);o>0&&(this.pointAt(1,J).setY(.1),q.position=J,q.radius=t.blastRadius*1.25,q.direction=Hi.set(0,1,0),q.speed=t.dustSpeed*.35,q.speedVariance=.8,q.spread=1,q.inherit=null,q.anchor=null,q.size=t.ringSize*1.1,q.sizeVariance=.5,q.life=t.dustLifetime*1.3,q.lifeVariance=.4,q.spin=.3,q.tint=null,q.time=a,this.dust.emit(o,q));let s=Math.round(this.moteEmitter.tick(e,t.moteRate*r)*n.particleCount);s>0&&(this.pointAt(D(.35,1),J).setY(1.1),q.position=J,q.radius=t.blastRadius,q.direction=Hi.set(0,1,0),q.speed=.35,q.speedVariance=.8,q.spread=1,q.size=.14,q.sizeVariance=.7,q.life=t.moteLifetime,q.lifeVariance=.5,q.spin=0,q.time=a,this.motes.emit(s,q));let c=Math.round(this.trickleEmitter.tick(e,t.trickleRate*r)*n.particleCount);for(let e=0;e<c;e++){let e=this.records[Math.random()*this._activeCount|0];!e||e.eruptTime<0||(this._stoneTip(e,t,n,J),!(J.y<.4)&&(q.position=J,q.radius=this._stoneRadius(e,t,n)*.8,q.direction=Hi.set(0,-1,0),q.speed=.4,q.speedVariance=.5,q.spread=.1,q.inherit=null,q.anchor=null,q.size=.05,q.sizeVariance=.5,q.life=t.gritLifetime*.8,q.lifeVariance=.35,q.spin=0,q.tint=null,q.time=a,this.grit.emit(1,q),Math.random()<.35*(1-i*.5)&&(q.direction=Hi.set(D(-.4,.4),-.6,D(-.4,.4)).normalize(),q.speed=.3,q.size=.35,q.life=t.dustLifetime*.5,q.spin=.3,this.dust.emit(1,q))))}}_stoneTip(e,t,n,r){let i=this._stoneHeight(e,t,n);this._stonePosition(e,t,r);let a=this._stoneLean(e,t);return r.y+=Math.cos(a)*i,r.addScaledVector(Ui,Math.sin(a)*i),r}onDestroy(){this._activeCount=0,this._liveChunks=0;for(let e=0;e<Pi;e++)this.meshes[e].count=0;for(let e=0;e<Li;e++)this.debrisMeshes[e].count=0;for(let e of this.chunks)e.live=!1;this.crater.hide(),this.fissures.hide(),this.warp.hide()}dispose(){for(let e of this.meshes)e.geometry.dispose(),e.dispose();for(let e of this.debrisMeshes)e.geometry.dispose(),e.dispose();this.material.dispose(),this.debrisMaterial.dispose(),this.crater.dispose(),this.fissures.dispose(),this.warp.dispose(),super.dispose()}},Zi=`
  varying vec2 vUv;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vViewDir = cameraPosition - world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Qi=`
  #define MAX_RINGS 8

  /**
   * How far a point is wound around the throat.
   *
   * The angle rises toward the middle rather than being constant, which is what
   * makes this a vortex: a constant angle turns the pool as one rigid plate and
   * nothing shears.
   */
  float windAngle(float rad, float radius, float spin) {
    float rn = clamp(rad / max(radius, 1e-3), 0.0, 1.0);
    return spin * (0.35 + 0.65 / (0.25 + rn));
  }

  /**
   * One brush ripple, accumulated over every ring in flight.
   *
   * Returns the ink laid down by the stroke in x, the white lifted along its
   * leading edge in y, and in z the height it stands off the surface — which is
   * what the normal and the refraction are both read off.
   */
  vec3 brushRings(
    float rad, vec2 dir, float radius, float clock, float count,
    float reach, float width, float taper, float bristle, float bristleScale,
    float wobble, float wobbleScale, float seed
  ) {
    vec3 acc = vec3(0.0);
    float n = max(1.0, count);

    for (int i = 0; i < MAX_RINGS; i++) {
      if (float(i) >= n) break;
      float id = float(i);

      // Evenly spaced in phase, so the rings leave at a steady interval however
      // many of them are in flight.
      float ph = fract(clock - id / n);
      float rr = ph * radius * reach;

      // The stroke wanders off true. A ring drawn on a perfect circle is a
      // compass mark; this is a brush being dragged around one.
      float wob = snoise(vec3(dir * wobbleScale, id * 3.7 + seed)) * wobble * radius;
      float target = rr + wob;

      // Loaded at the start, dry at the end.
      float w = max(0.01, width * (1.0 - taper * ph));
      float d = rad - target;
      float band = smoothstep(w, 0.0, abs(d));

      // Dry brush: the bristles skip off the tooth of the paper, and the skips
      // travel with the ring rather than sitting still on the floor.
      float skip = snoise01(vec3(dir * bristleScale, id * 9.1 + seed - ph * 2.0));
      float loaded = 1.0 - bristle * smoothstep(0.34, 0.86, skip);

      // Lifting: a stroke thins as the brush leaves the paper. Linear rather
      // than squared, because a ring has to survive the whole way out onto the
      // paper — the concentric strokes lying *outside* the water are half of
      // what the reference sheet is about, and a squared falloff kills every
      // one of them before it clears the pool.
      float alive = 1.0 - ph;

      acc.x += band * loaded * alive;
      // The white sits on the *outside* lip — the water the ring is pushing.
      acc.y += smoothstep(w * 0.75, 0.0, abs(d - w * 0.6)) * alive * loaded;
      acc.z += band * alive;
    }

    return acc;
  }
`,$i=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uSpread;       // metres the wash has soaked out to
  uniform float uOpen;         // 0..1, how full the water is
  uniform float uThroat;       // 0..1, how far the vortex has opened
  uniform float uSpin;         // accumulated vortex rotation, radians
  uniform float uRingClock;    // accumulated ring travel, in reaches
  uniform float uSwell;
  uniform float uDry;          // 0..1, how far it has dried to a stain
  uniform float uFade;
  uniform float uOpacity;
  uniform float uSeed;

  uniform float uWashRadius;
  uniform float uWashOpacity;
  uniform float uWashBleed;
  uniform float uWashDeckle;
  uniform float uWashDeckleScale;
  uniform float uWashTooth;
  uniform float uWashToothScale;
  uniform float uWashFibre;
  uniform float uWashFibreScale;
  uniform float uWashDry;

  uniform float uInkRadius;
  uniform float uInkOpacity;
  uniform float uInkFeather;
  uniform float uInkTendril;
  uniform float uInkTendrilScale;
  uniform float uInkEdge;
  uniform float uInkEdgeWidth;
  uniform float uGranulation;
  uniform float uGranulationScale;
  uniform float uInkSwirl;
  uniform float uInkVeil;
  uniform float uInkVeilScale;
  uniform float uInkVeilSharp;

  uniform float uWaterOpacity;
  uniform float uWaterDepth;
  uniform float uRipple;
  uniform float uRippleScale;
  uniform float uRippleSpeed;
  uniform float uChop;
  uniform float uChopScale;
  uniform float uSheen;
  uniform float uGloss;
  uniform float uCaustic;
  uniform float uCausticScale;
  uniform float uCausticSpeed;
  uniform float uRimFoam;
  uniform float uRimFoamWidth;

  uniform float uThroatSize;
  uniform float uThroatDepth;
  uniform float uThroatLip;

  uniform float uRings;
  uniform float uRingReach;
  uniform float uRingWidth;
  uniform float uRingTaper;
  uniform float uRingInk;
  uniform float uRingFoam;
  uniform float uRingBristle;
  uniform float uRingBristleScale;
  uniform float uRingWobble;
  uniform float uRingWobbleScale;

  uniform float uSplatter;
  uniform float uSplatterScale;
  uniform float uSplatterSize;
  uniform float uSplatterTail;
  uniform float uSplatterSpread;

  uniform vec3 uColorPaper;
  uniform vec3 uColorPaperShade;
  uniform vec3 uColorInk;
  uniform vec3 uColorInkWash;
  uniform vec3 uColorWater;
  uniform vec3 uColorWaterDeep;
  uniform vec3 uColorFoam;
  uniform vec3 uColorRim;

  uniform vec3  uLightDir;
  uniform float uGlobalGlow;

  varying vec2 vUv;
  varying vec3 vViewDir;

  ${N}
  ${P}
  ${Qi}

  /**
   * Ink thrown clear of the stroke and dried where it landed.
   *
   * A jittered grid, but every fleck is drawn *out along its own bearing* from
   * the middle of the tide and carries a satellite dot ahead of it — which is
   * what a drop of ink off a moving brush actually leaves. Round dots on a grid
   * read as a particle system that stopped, whatever their spacing.
   */
  float splatterField(vec2 p, float scale, float chance, float size, float tail, float seed) {
    vec2 g = p * scale;
    vec2 n = floor(g);
    vec2 f = fract(g);

    float mark = 0.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 o = vec2(float(i), float(j));
        float cell = dot(n + o, vec2(51.7, 97.3)) + seed;
        float id = hash11(cell);
        if (id > chance) continue;

        vec2 jitter = hash21(cell * 1.73);
        vec2 c = o + jitter - f;

        // The bearing this fleck flew out on, taken from where it actually is.
        vec2 world = (n + o + jitter) / max(scale, 1e-3);
        vec2 bearing = normalize(world + vec2(1e-4, 1e-4));

        // Into the fleck's own frame, then squashed along it: a teardrop.
        vec2 q = vec2(dot(c, bearing), dot(c, vec2(-bearing.y, bearing.x)));
        float stretch = 1.0 + tail * hash11(cell * 3.11);
        // Only the trailing half is drawn out — a drop lands blunt and trails
        // behind, it is not a symmetric lozenge.
        q.x /= q.x < 0.0 ? stretch : 1.0;

        float r = size * (0.30 + hash11(cell * 5.37) * 0.70);
        mark = max(mark, smoothstep(r, r * 0.25, length(q)));

        // The satellite thrown off the front of the landing.
        vec2 s = c - bearing * r * (1.4 + hash11(cell * 7.13));
        mark = max(mark, smoothstep(r * 0.34, 0.0, length(s)) * 0.85);
      }
    }

    return mark;
  }

  void main() {
    // Metres from the centre of the tide. Everything below is in metres.
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float rad = length(p);
    vec2 dir = rad > 1e-4 ? p / rad : vec2(1.0, 0.0);

    /* ---- the sheet, and how far past it anything is drawn ---- */
    // Torn rather than cut. Two frequencies: a slow one for the shape the sheet
    // was torn into, a fast one for the ragged fibres along that tear. One
    // frequency alone leaves a wobbly circle, and a wobbly circle on a floor is
    // still a circle.
    float deckle = fbm3(vec3(dir * uWashDeckleScale, uSeed)) * 0.5 + 0.5;
    deckle = deckle * 0.72 + (snoise(vec3(dir * uWashDeckleScale * 4.3, uSeed * 2.7)) * 0.5 + 0.5) * 0.28;
    float washOuter = uRadius * uWashRadius * (1.0 - uWashDeckle * 0.5 + deckle * uWashDeckle);
    float outer = max(washOuter + uWashBleed, washOuter * uSplatterSpread);

    float aa = fwidth(rad) + 0.01;
    if (rad > outer + aa * 6.0) discard;

    /* ---- how much detail this pixel can actually resolve ---- */
    // Metres of floor one pixel covers. At the far rim, where the floor is
    // nearly edge-on, that is tens of centimetres — and every high-frequency
    // term here (the tooth, the granulation, the caustics, a specular lobe off
    // a derivative normal) then samples a different part of its field in each
    // neighbouring pixel and sparkles into a band of speckle lying across the
    // pool. Fading them as the footprint outgrows their features is what a mip
    // chain does for a texture.
    float footprint = max(fwidth(p.x), fwidth(p.y));
    float detail = 1.0 - smoothstep(0.02, 0.13, footprint);

    // Nothing exists ahead of the soak: the whole painting is revealed by the
    // ink spreading outward, not by an opacity ramp.
    float soak = smoothstep(uSpread + 0.4, uSpread - 0.7, rad);

    /* ---- the paper ---- */
    float tooth = fbm3(vec3(p * uWashToothScale, uSeed * 3.0)) * 0.5 + 0.5;
    // Fibres are long: the sampling frequency is anisotropic on purpose, so
    // they lie in the sheet rather than reading as more noise.
    float fibre = snoise01(vec3(p.x * uWashFibreScale * 0.22, p.y * uWashFibreScale * 3.4, uSeed * 13.0));
    float paper = smoothstep(washOuter + uWashBleed, washOuter - uWashBleed, rad);
    paper *= mix(1.0, tooth * 1.35, uWashTooth * detail);
    paper *= soak * mix(1.0, uWashDry, uDry);

    /* ---- the ink ---- */
    // Dendritic: pigment wicks along the wet fibres, so the boundary grows
    // fingers rather than staying on its own radius. Both octaves are fbm and
    // both are slow — a single high-frequency sine on the bearing gives a bay
    // and a headland at a fixed angular period, which draws a ring of identical
    // teeth around the puddle instead of a stain that spread.
    float lobes = fbm3(vec3(dir * uInkTendrilScale, uSeed * 7.0 + uTime * 0.015));
    float wick = fbm3(vec3(dir * uInkTendrilScale * 2.3, uSeed * 2.3 - uTime * 0.03));
    float inkOuter = uRadius * uInkRadius * (1.0 + (lobes * 0.4 + wick * 0.22) * uInkTendril);

    float ink = smoothstep(inkOuter + uInkFeather, inkOuter - uInkFeather, rad);
    // The stranded rim. Pigment is carried to the drying edge and left there,
    // which is why a watercolour wash is darkest at its outline — and why one
    // without it looks airbrushed.
    float rim = smoothstep(inkOuter - uInkEdgeWidth, inkOuter - uInkEdgeWidth * 0.25, rad) * ink;
    // Granulation: the pigment settling into the tooth of the paper.
    float grain = fbm3(vec3(p * uGranulationScale, uSeed * 11.0)) * 0.5 + 0.5;
    float inkMask = ink * mix(1.0, 0.45 + grain * 0.85, uGranulation * detail);
    inkMask = clamp(inkMask + rim * uInkEdge, 0.0, 1.0) * soak;

    /* ---- the splatter ---- */
    float splat = splatterField(p, uSplatterScale, uSplatter, uSplatterSize, uSplatterTail, uSeed * 17.0);
    // Thrown clear: none of it lands inside the puddle it came out of.
    splat *= smoothstep(uRadius * 0.8, uRadius * 1.1, rad);
    splat *= smoothstep(outer, outer * 0.65, rad) * soak;

    /* ---- the water, wound around the throat ---- */
    float turn = windAngle(rad, uRadius, uSpin);
    vec2 sp = rot2(turn) * p;

    float waterOuter = uRadius * (0.99 + lobes * 0.05);
    float water = smoothstep(waterOuter, waterOuter - 0.4, rad) * uOpen * (1.0 - uDry);

    // Ink suspended in it, sheared into strands by that same rotation — but
    // wound *harder* than the surface is. Pigment sits below the skin of the
    // water where the vortex is tighter, so the veil turning at exactly the
    // speed of the waves above it is the one thing that would flatten the pool
    // back into a single rotating plate.
    vec2 ip = rot2(turn * uInkSwirl) * p;
    float strand = 1.0 - abs(snoise(vec3(ip * uInkVeilScale, uSeed * 5.0 - uTime * 0.06)));
    float veil = pow(clamp(strand, 0.0, 1.0), max(0.05, uInkVeilSharp)) * uInkVeil * water;

    /* ---- the brush ripples ---- */
    vec3 rings = brushRings(
      rad, dir, uRadius, uRingClock, uRings, uRingReach,
      uRingWidth, uRingTaper, uRingBristle, uRingBristleScale,
      uRingWobble, uRingWobbleScale, uSeed
    );
    rings *= soak;

    /* ---- the surface ---- */
    // Waves are sampled in the wound frame so they spiral with the vortex; the
    // chop is not, so the surface still has motion of its own at the rim where
    // the winding is weakest.
    float wave = snoise(vec3(sp * uRippleScale, uTime * uRippleSpeed + uSeed));
    float chop = snoise(vec3(p * uChopScale, uTime * uRippleSpeed * 1.7 + uSeed * 3.0));
    // Only the *chop* is faded out with the pixel footprint. It is the term
    // whose features are smaller than a pixel at the far rim, so it is the term
    // that sparkles; the metre-scale waves and the ripple rings are resolvable
    // at any angle the camera can reach. Fading the whole height field instead
    // takes the specular with it, and a pool with no highlight at a grazing
    // angle — which is the angle this game is played at — stops reading as
    // water at all.
    float height = (wave + chop * uChop * detail) * uRipple * (1.0 + uSwell * 0.5)
                 + rings.z * uRipple * 2.2;

    // The gradient is taken in *world* space — screen derivatives of p invert
    // the pixel footprint — so the highlight is right however the camera lies.
    vec2 dpx = dFdx(p);
    vec2 dpy = dFdy(p);
    float det = dpx.x * dpy.y - dpx.y * dpy.x;
    vec2 grad = vec2(0.0);
    if (abs(det) > 1e-9) {
      float hx = dFdx(height);
      float hy = dFdy(height);
      grad = vec2(hx * dpy.y - hy * dpx.y, -hx * dpy.x + hy * dpx.x) / det;
    }
    vec3 N = normalize(vec3(-grad.x, 1.0, -grad.y));
    vec3 L = normalize(uLightDir);
    vec3 V = normalize(vViewDir);
    vec3 H = normalize(L + V);

    // One Blinn lobe. Everything else on this stage is rough; the tight
    // highlight is the cheapest thing that says *water* and the first thing
    // whose absence says *decal*.
    // Not faded by the footprint: the lobe rides the metre-scale waves, which
    // resolve at every angle. Its high-frequency partner was already removed
    // from the height field above.
    float spec = pow(clamp(dot(N, H), 0.0, 1.0), mix(12.0, 140.0, uGloss)) * uSheen * water;
    float sheen = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 4.0) * uSheen * 0.4 * water;

    // Caustics: the interference you get off a shallow disturbed surface.
    vec2 cp = sp * uCausticScale;
    float c1 = snoise(vec3(cp, uTime * uCausticSpeed + uSeed));
    float c2 = snoise(vec3(cp * 1.47 + 13.0, -uTime * uCausticSpeed * 0.8 + uSeed));
    float caustic = pow(clamp(1.0 - abs(c1 + c2) * 0.9, 0.0, 1.0), 6.0) * uCaustic * water * detail;

    // Foam gathered against the wall of the crown, broken up so it is a line of
    // bubbles rather than a stroke of white.
    float foamBand = smoothstep(uRimFoamWidth, 0.0, abs(rad - waterOuter));
    float foamBreak = snoise01(vec3(dir * 7.3, uTime * 0.5 + uSeed)) * 0.7 + 0.3;
    float foam = foamBand * foamBreak * uRimFoam * water;

    /* ---- the throat ---- */
    float throatR = max(0.02, uRadius * uThroatSize * uThroat);
    float throat = smoothstep(throatR, throatR * 0.3, rad) * uThroatDepth * uThroat;
    float lip = smoothstep(uThroatLip, 0.0, abs(rad - throatR)) * uThroat * water;

    /* ---- put the painting together ---- */
    vec3 paperColor = mix(uColorPaperShade, uColorPaper, 0.4 + tooth * 0.6);
    paperColor = mix(paperColor, uColorPaperShade, fibre * uWashFibre);

    vec3 color = paperColor;
    float alpha = paper * uWashOpacity;

    // Ink on the sheet.
    float pigment = clamp(inkMask * uInkOpacity + splat, 0.0, 1.0);
    color = mix(color, uColorInk, pigment);
    alpha = max(alpha, pigment);

    // Water over the ink — but the ink is *in* it, not under it. Two terms:
    // the pigment lying on the paper still darkens the water standing on top of
    // it, and the veil is suspended within it. Composite the water as an opaque
    // layer over the puddle and the ability stops being about ink at all, which
    // is exactly what it did on the first look-dev pass.
    float depth = smoothstep(waterOuter, 0.0, rad);
    vec3 waterColor = mix(uColorWater, uColorWaterDeep, pow(depth, max(0.05, uWaterDepth)));
    waterColor = mix(waterColor, uColorInk, clamp(pigment * 0.9 + veil, 0.0, 1.0));
    float wet = water * uWaterOpacity;
    color = mix(color, waterColor, wet);
    alpha = max(alpha, wet);

    // The hole in the middle of it.
    color = mix(color, uColorInk * 0.12, throat);
    alpha = max(alpha, throat * uWaterOpacity);

    // The stroke goes on last, because it is the mark that was drawn.
    float stroke = clamp(rings.x * uRingInk, 0.0, 1.0);
    color = mix(color, uColorInk, stroke);
    alpha = max(alpha, stroke);

    // Only the wet terms bloom. Multiplying the whole surface by the global
    // glow would blow the paper out to flat white the moment the slider moves.
    //
    // All of them are held *off the pigment*: a specular lobe running across a
    // black wash turns it grey, and grey ink is the one failure this pass
    // cannot come back from. The highlight belongs to the water between the
    // strands, not to the strands.
    // The white lifted by a stroke only exists where there is water to lift —
    // out on the dry paper a ripple is a black mark and nothing else.
    float ringFoam = rings.y * uRingFoam * water;

    float clear = 1.0 - clamp(pigment * 0.75 + veil * 0.85, 0.0, 1.0);
    vec3 emissive = uColorFoam * (foam + ringFoam + caustic * 0.8 * clear)
                  + mix(uColorRim, uColorFoam, 0.55) * (spec + sheen) * clear
                  + uColorRim * lip * 0.5;
    color += emissive * uGlobalGlow;
    alpha = max(alpha, clamp(foam + ringFoam + spec * 0.5 * clear, 0.0, 1.0));

    alpha = clamp(alpha, 0.0, 1.0) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color, alpha);
  }
`;function ea(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:I({uQuadSize:{value:16},uRadius:{value:5},uSpread:{value:0},uOpen:{value:0},uThroat:{value:0},uSpin:{value:0},uRingClock:{value:0},uSwell:{value:0},uDry:{value:0},uFade:{value:1},uOpacity:{value:1},uSeed:{value:0},uWashRadius:{value:1.42},uWashOpacity:{value:.82},uWashBleed:{value:.55},uWashDeckle:{value:.34},uWashDeckleScale:{value:2.1},uWashTooth:{value:.42},uWashToothScale:{value:5.5},uWashFibre:{value:.3},uWashFibreScale:{value:1.8},uWashDry:{value:.55},uInkRadius:{value:1},uInkOpacity:{value:.95},uInkFeather:{value:.28},uInkTendril:{value:.4},uInkTendrilScale:{value:3.4},uInkEdge:{value:.85},uInkEdgeWidth:{value:.5},uGranulation:{value:.55},uGranulationScale:{value:6.5},uInkSwirl:{value:1.6},uInkVeil:{value:.85},uInkVeilScale:{value:.85},uInkVeilSharp:{value:2.2},uWaterOpacity:{value:.72},uWaterDepth:{value:1.35},uRipple:{value:.055},uRippleScale:{value:1.15},uRippleSpeed:{value:.9},uChop:{value:.4},uChopScale:{value:4.5},uSheen:{value:.85},uGloss:{value:.66},uCaustic:{value:.55},uCausticScale:{value:2.4},uCausticSpeed:{value:.55},uRimFoam:{value:.75},uRimFoamWidth:{value:.4},uThroatSize:{value:.3},uThroatDepth:{value:.9},uThroatLip:{value:.16},uRings:{value:5},uRingReach:{value:1.5},uRingWidth:{value:.2},uRingTaper:{value:.65},uRingInk:{value:1},uRingFoam:{value:.55},uRingBristle:{value:.7},uRingBristleScale:{value:9},uRingWobble:{value:.09},uRingWobbleScale:{value:2.4},uSplatter:{value:.4},uSplatterScale:{value:.95},uSplatterSize:{value:.5},uSplatterTail:{value:2.2},uSplatterSpread:{value:1.1},uColorPaper:{value:new p(.91,.89,.85)},uColorPaperShade:{value:new p(.66,.64,.59)},uColorInk:{value:new p(.02,.03,.04)},uColorInkWash:{value:new p(.13,.2,.23)},uColorWater:{value:new p(.11,.37,.41)},uColorWaterDeep:{value:new p(.03,.13,.16)},uColorFoam:{value:new p(.9,.96,.94)},uColorRim:{value:new p(.56,.85,.82)}}),vertexShader:Zi,fragmentShader:$i});return e.userData.sync=t=>{let n=w.ink,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uSpread.value=t.spread,i.uOpen.value=t.open,i.uThroat.value=t.throat,i.uSpin.value=t.spin,i.uRingClock.value=t.ringClock,i.uSwell.value=t.swell*n.swellDepth,i.uDry.value=t.dry,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uWashRadius.value=n.washRadius,i.uWashOpacity.value=n.washOpacity,i.uWashBleed.value=n.washBleed,i.uWashDeckle.value=n.washDeckle*r.noiseStrength,i.uWashDeckleScale.value=n.washDeckleScale*r.noiseFrequency,i.uWashTooth.value=n.washTooth,i.uWashToothScale.value=n.washToothScale*r.noiseFrequency,i.uWashFibre.value=n.washFibre,i.uWashFibreScale.value=n.washFibreScale*r.noiseFrequency,i.uWashDry.value=n.washDry,i.uInkRadius.value=n.inkRadius,i.uInkOpacity.value=n.inkOpacity,i.uInkFeather.value=n.inkFeather,i.uInkTendril.value=n.inkTendril*r.noiseStrength,i.uInkTendrilScale.value=n.inkTendrilScale*r.noiseFrequency,i.uInkEdge.value=n.inkEdge,i.uInkEdgeWidth.value=n.inkEdgeWidth,i.uGranulation.value=n.granulation,i.uGranulationScale.value=n.granulationScale*r.noiseFrequency,i.uInkSwirl.value=n.inkSwirl,i.uInkVeil.value=n.inkVeil*r.shaderIntensity,i.uInkVeilScale.value=n.inkVeilScale*r.noiseFrequency,i.uInkVeilSharp.value=n.inkVeilSharp,i.uWaterOpacity.value=n.waterOpacity*r.opacity,i.uWaterDepth.value=n.waterDepth,i.uRipple.value=n.ripple*r.noiseStrength,i.uRippleScale.value=n.rippleScale*r.noiseFrequency,i.uRippleSpeed.value=n.rippleSpeed*r.noiseSpeed,i.uChop.value=n.chop,i.uChopScale.value=n.chopScale*r.noiseFrequency,i.uSheen.value=n.sheen*r.shaderIntensity,i.uGloss.value=n.gloss,i.uCaustic.value=n.caustic*r.shaderIntensity,i.uCausticScale.value=n.causticScale*r.noiseFrequency,i.uCausticSpeed.value=n.causticSpeed*r.noiseSpeed,i.uRimFoam.value=n.rimFoam,i.uRimFoamWidth.value=n.rimFoamWidth,i.uThroatSize.value=n.throatSize,i.uThroatDepth.value=n.throatDepth,i.uThroatLip.value=n.throatLip,i.uRings.value=Math.round(n.rings),i.uRingReach.value=n.ringReach,i.uRingWidth.value=n.ringWidth,i.uRingTaper.value=n.ringTaper,i.uRingInk.value=n.ringInk,i.uRingFoam.value=n.ringFoam,i.uRingBristle.value=n.ringBristle,i.uRingBristleScale.value=n.ringBristleScale*r.noiseFrequency,i.uRingWobble.value=n.ringWobble*r.noiseStrength,i.uRingWobbleScale.value=n.ringWobbleScale*r.noiseFrequency,i.uSplatter.value=n.splatter,i.uSplatterScale.value=n.splatterScale*r.noiseFrequency,i.uSplatterSize.value=n.splatterSize,i.uSplatterTail.value=n.splatterTail,i.uSplatterSpread.value=n.splatterSpread,i.uOpacity.value=n.poolOpacity*r.opacity,i.uColorPaper.value.copy(A(n.colorPaper)),i.uColorPaperShade.value.copy(A(n.colorPaperShade)),i.uColorInk.value.copy(A(n.colorInk)),i.uColorInkWash.value.copy(A(n.colorInkWash)),i.uColorWater.value.copy(A(n.colorWater)),i.uColorWaterDeep.value.copy(A(n.colorWaterDeep)),i.uColorFoam.value.copy(A(n.colorFoam)),i.uColorRim.value.copy(A(n.colorRim))},e}var ta=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uOpen;
  uniform float uSpin;
  uniform float uRingClock;
  uniform float uRings;
  uniform float uRingReach;
  uniform float uRingWidth;
  uniform float uRingTaper;
  uniform float uRingBristle;
  uniform float uRingBristleScale;
  uniform float uRingWobble;
  uniform float uRingWobbleScale;
  uniform float uRippleAmount;
  uniform float uScale;
  uniform float uSpeed;
  uniform float uStrength;
  uniform float uSeed;
  uniform float uShaderIntensity;

  varying vec2 vUv;

  ${N}
  ${Qi}

  void main() {
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float rad = length(p);
    vec2 dir = rad > 1e-4 ? p / rad : vec2(1.0, 0.0);

    // Feathered at the boundary: a warp with an edge on it draws the outline of
    // its own proxy across the frame.
    float mask = smoothstep(uRadius * 1.06, uRadius * 0.82, rad) * uOpen;
    if (mask < 0.004) discard;

    float turn = windAngle(rad, uRadius, uSpin);
    vec2 sp = rot2(turn) * p;

    // The chop bends the frame everywhere; the rings bend it where they are.
    float nx = snoise(vec3(sp * uScale, uTime * uSpeed + uSeed));
    float ny = snoise(vec3(sp * uScale + vec2(23.1, 7.9), uTime * uSpeed + uSeed + 5.0));

    vec3 rings = brushRings(
      rad, dir, uRadius, uRingClock, uRings, uRingReach,
      uRingWidth, uRingTaper, uRingBristle, uRingBristleScale,
      uRingWobble, uRingWobbleScale, uSeed
    );
    // A ring is a ridge, so it pushes the frame *outward* along the bearing —
    // which is the one direction a symmetric noise could never give it.
    vec2 ridge = dir * rings.z * uRippleAmount;

    vec2 offset = clamp(vec2(nx, ny) * 0.65 + ridge, vec2(-1.0), vec2(1.0));
    float strength = uStrength * uShaderIntensity * mask;

    gl_FragColor = vec4(offset * 0.5 + 0.5, strength, mask);
  }
`,na=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function ra(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:I({uQuadSize:{value:12},uRadius:{value:5},uOpen:{value:0},uSpin:{value:0},uRingClock:{value:0},uRings:{value:5},uRingReach:{value:1.5},uRingWidth:{value:.2},uRingTaper:{value:.65},uRingBristle:{value:.7},uRingBristleScale:{value:9},uRingWobble:{value:.09},uRingWobbleScale:{value:2.4},uRippleAmount:{value:.85},uScale:{value:1.6},uSpeed:{value:.7},uStrength:{value:1},uSeed:{value:0}}),vertexShader:na,fragmentShader:ta});return e.userData.sync=t=>{let n=w.ink,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uOpen.value=t.open,i.uSpin.value=t.spin,i.uRingClock.value=t.ringClock,i.uSeed.value=t.seed,i.uRings.value=Math.round(n.rings),i.uRingReach.value=n.ringReach,i.uRingWidth.value=n.ringWidth,i.uRingTaper.value=n.ringTaper,i.uRingBristle.value=n.ringBristle,i.uRingBristleScale.value=n.ringBristleScale*r.noiseFrequency,i.uRingWobble.value=n.ringWobble*r.noiseStrength,i.uRingWobbleScale.value=n.ringWobbleScale*r.noiseFrequency,i.uRippleAmount.value=n.warpRipple,i.uScale.value=n.warpScale*r.noiseFrequency,i.uSpeed.value=n.warpSpeed*r.noiseSpeed,i.uStrength.value=t.strength*n.warpStrength*r.distortion},e}var ia=`
  #define TAU 6.28318530718

  /**
   * The bearing of a lathe vertex, and its height parameter.
   *
   * Taken off the ring position rather than off the UV, so the shape does not
   * depend on how three happens to seam the cylinder.
   */
  float bearingOf(vec3 p) {
    return atan(p.z, p.x);
  }

  /**
   * The jet's radius at height v.
   *
   * The two smoothsteps overlap on purpose: a profile built from hard segments
   * creases at the joins, and a crease down a column of water reads as a lathe.
   */
  float jetProfile(float v, float foot, float neck, float head) {
    float r = mix(foot, neck, smoothstep(0.0, 0.42, v));
    return mix(r, head, smoothstep(0.58, 1.0, v));
  }
`,aa=`
  uniform float uTime;
  uniform float uRadius;
  uniform float uHeight;
  uniform float uRise;
  uniform float uFall;
  uniform float uFingers;
  uniform float uFingerDepth;
  uniform float uFlare;
  uniform float uCurl;
  uniform float uLean;
  uniform float uWobble;
  uniform float uWobbleScale;
  uniform float uSpin;
  uniform float uSwell;
  uniform float uSeed;

  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vUp;
  varying float vBearing;
  varying float vFinger;
  varying float vViewZ;

  ${N}
  ${ia}

  void main() {
    float a = bearingOf(position);
    float v = uv.y;

    // The wall wanders off true. Sampled on the *bearing* rather than on world
    // position, so the wander belongs to the crown and turns with it.
    vec2 ring = vec2(cos(a), sin(a));
    float wander = snoise(vec3(ring * uWobbleScale, uSeed));

    // The scallops — and they are *ridged noise*, not a cosine.
    //
    // Two look-dev passes were spent trying to beat a sawtooth out of a
    // sinusoid by pushing its phase and its amplitude around, and neither
    // worked: a periodic function gives peaks of one width at one spacing, and
    // at 29 of them around a circle the rim reads as a saw blade whatever is
    // done to their heights. Ridged noise has crests wherever the field crosses
    // zero, so their spacing, width and height all vary on their own — which is
    // what a crown of water actually looks like. uFingers still sets roughly
    // how many: the 0.16 is 1/(2 pi), so the count means what it says.
    float n1 = snoise(vec3(ring * uFingers * 0.16, uSeed + uTime * uSpin));
    float n2 = snoise(vec3(ring * uFingers * 0.41, uSeed * 3.0 - uTime * uSpin * 0.7));
    float finger = 1.0 - abs(n1 * 0.68 + n2 * 0.32 + wander * 0.12);
    // Raised to a power, not thresholded: this wants a low continuous wall with
    // narrow spikes standing out of it, and a smoothstep would flatten every
    // peak to one height and every trough to one floor.
    finger = pow(clamp(finger, 0.0, 1.0), 2.4);

    // How tall this finger stands. The swell lifts the whole rim, so the crown
    // heaves with the same envelope that is turning the vortex under it.
    float h = uHeight * mix(1.0 - uFingerDepth, 1.0, finger) * uRise * (1.0 + uSwell * 0.18);

    // The radius, and its slope — the slope is what gives the wall its normal.
    float base = uRadius * (1.0 + uWobble * wander);
    float lean = uFlare + uLean * uFall;
    float r = base * (1.0 + lean * v) - uCurl * base * v * v;
    float dr = base * lean - 2.0 * uCurl * base * v;

    vec3 world = vec3(ring.x * r, h * v, ring.y * r);

    // Cross the two surface tangents. For a plumb wall this is the outward
    // ring normal; for a flaring one it tips down, which is what puts the key
    // light on the outside of the crown and not on its lip.
    vec3 nrm = normalize(vec3(ring.x * h, -dr, ring.y * h) + vec3(0.0, 1e-4, 0.0));

    vec4 worldPos = modelMatrix * vec4(world, 1.0);
    vec4 viewPos = viewMatrix * worldPos;

    vUv = uv;
    vUp = v;
    vBearing = a;
    vFinger = finger;
    vNormalW = normalize(mat3(modelMatrix) * nrm);
    vViewDir = cameraPosition - worldPos.xyz;
    vViewZ = -viewPos.z;

    gl_Position = projectionMatrix * viewPos;
  }
`,oa=`
  uniform float uTime;
  uniform float uTear;
  uniform float uTearScale;
  uniform float uFoam;
  uniform float uFresnel;
  uniform float uStreak;
  uniform float uStreakScale;
  uniform float uInk;
  uniform float uSwell;
  uniform float uRise;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uSoftFade;
  uniform float uSeed;
  uniform vec3  uColorWater;
  uniform vec3  uColorDeep;
  uniform vec3  uColorFoam;
  uniform vec3  uColorInk;
  uniform vec3  uColorRim;

  uniform vec3  uLightDir;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vUp;
  varying float vBearing;
  varying float vFinger;
  varying float vViewZ;

  ${N}
  ${P}

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    vec3 L = normalize(uLightDir);

    // Sampled on the bearing and the height, so the structure is welded to the
    // wall instead of swimming across it as the crown turns. Two octaves: the
    // coarse one decides which sheets of water are still joined, the fine one
    // shreds their edges. One octave tears the wall into smooth-edged holes,
    // which reads as a stencil.
    vec2 ring = vec2(cos(vBearing), sin(vBearing));
    float sheet = snoise01(vec3(ring * uTearScale, vUp * uTearScale * 0.6 - uTime * 0.35 + uSeed));
    sheet = sheet * 0.68
          + snoise01(vec3(ring * uTearScale * 3.1, vUp * uTearScale * 1.8 - uTime * 0.9 + uSeed)) * 0.32;

    /* ---- the crest is torn, not cut ---- */
    // The threshold climbs with height: solid through the body of the wall,
    // ragged at the tips, gone above them. This is the whole difference between
    // standing water and a cylinder.
    float tearAt = smoothstep(0.35, 1.05, vUp) * (0.55 + uTear * 0.55) - 0.05;
    float body = smoothstep(tearAt, tearAt + 0.28, sheet);
    if (body < 0.01) discard;

    // The bright rim along every torn edge.
    //
    // This is the single term that turns the wall from a cut-out into water. A
    // sheet of water is nearly invisible through its middle and *bright at its
    // boundary*, where the surface curves through the view direction — so the
    // edge of every hole the tear opens has to be lit, not just the outline of
    // the mesh. Without it the crown is a filled shape whose silhouette happens
    // to be ragged, which is exactly how it read on the first pass.
    float edge = clamp(body - smoothstep(tearAt + 0.07, tearAt + 0.36, sheet), 0.0, 1.0);

    /* ---- ink running down the inside ---- */
    // Vertical, because it is being carried down by the water, and stretched:
    // the sampling frequency around the wall is far higher than up it.
    float streak = snoise01(vec3(ring * uStreakScale, vUp * 0.7 - uTime * 0.5 + uSeed * 3.0));
    streak = pow(streak, 1.6) * uStreak;
    // Heaviest at the foot, where the ink actually is.
    streak *= 1.0 - smoothstep(0.15, 0.9, vUp);

    /* ---- the foam on the crest ---- */
    // Only the last of the wall, and broken by the same noise that is tearing
    // it. Carried further down, the whole upper half of every finger goes white
    // and the crown reads as a ring of paper triangles — which is precisely
    // what it did before this threshold was moved.
    float crest = smoothstep(0.72, 1.0, vUp) * (0.25 + vFinger * 0.75);
    float foam = crest * uFoam * smoothstep(0.35, 0.9, sheet);

    /* ---- shading ---- */
    float lambert = clamp(dot(N, L), 0.0, 1.0);
    // A scale, not a power: the rim gain is what draws the silhouette of a wall
    // this dark, and raising a power here only ever makes it thinner.
    float rim = fresnelTerm(V, N, 2.2, uFresnel);
    vec3 H = normalize(L + V);
    float spec = pow(clamp(dot(N, H), 0.0, 1.0), 60.0) * 0.8;

    // Thin at the tips, deep at the foot — water gets its form from thickness.
    vec3 color = mix(uColorDeep, uColorWater, 0.2 + vUp * 0.6);
    color = mix(color, uColorInk, clamp(streak * uInk, 0.0, 1.0));
    color *= mix(0.5, 1.15, lambert);
    color += uColorRim * rim * 0.5;
    color = mix(color, uColorFoam, clamp(foam + edge * 0.65, 0.0, 1.0));
    color += uColorFoam * spec * (0.2 + foam);

    // Weighted onto the edges rather than onto the sheet. A wall of water is
    // nearly invisible face-on and bright where it is torn; give the body a
    // high flat alpha and it becomes a painted cylinder.
    float alpha = body * (0.14 + rim * 0.4 + foam * 0.7 + edge * 0.85) * uRise;
    // Faded into the pool at its foot. The wall is dark near the floor, so the
    // near side of the crown otherwise draws a hard black scalloped band across
    // the water in front of it — a row of teeth, which is what the second
    // look-dev pass showed. Water rises *out* of a surface; it does not sit on
    // one with an edge.
    alpha *= smoothstep(0.0, 0.16, vUp);
    alpha *= uFade * uOpacity;

    // Softened where it meets anything solid, so the wall does not slice a body
    // standing against it.
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.006) discard;

    color *= uGlow * uGlobalGlow * (1.0 + uSwell * 0.2);
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;function sa(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:I({uRadius:{value:5},uHeight:{value:2},uRise:{value:0},uFall:{value:0},uFingers:{value:17},uFingerDepth:{value:.62},uFlare:{value:.16},uCurl:{value:.1},uLean:{value:.34},uWobble:{value:.06},uWobbleScale:{value:2.8},uSpin:{value:.1},uTear:{value:.55},uTearScale:{value:3.2},uFoam:{value:1.2},uFresnel:{value:1.35},uStreak:{value:.7},uStreakScale:{value:5.5},uInk:{value:.55},uSwell:{value:0},uFade:{value:1},uOpacity:{value:1},uGlow:{value:1},uSoftFade:{value:.5},uSeed:{value:0},uColorWater:{value:new p(.11,.37,.41)},uColorDeep:{value:new p(.03,.13,.16)},uColorFoam:{value:new p(.9,.96,.94)},uColorInk:{value:new p(.02,.03,.04)},uColorRim:{value:new p(.56,.85,.82)}}),vertexShader:aa,fragmentShader:oa});return e.userData.sync=t=>{let n=w.ink,r=w.global,i=e.uniforms;i.uRadius.value=t.radius,i.uHeight.value=t.height,i.uRise.value=t.rise,i.uFall.value=t.fall,i.uSwell.value=t.swell*n.swellDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uFingers.value=Math.round(n.crownFingers),i.uFingerDepth.value=n.crownFingerDepth,i.uFlare.value=n.crownFlare,i.uCurl.value=n.crownCurl,i.uLean.value=n.crownLean,i.uWobble.value=n.crownWobble*r.noiseStrength,i.uWobbleScale.value=n.crownWobbleScale*r.noiseFrequency,i.uSpin.value=n.crownSpin,i.uTear.value=n.crownTear,i.uTearScale.value=n.crownTearScale*r.noiseFrequency,i.uFoam.value=n.crownFoam,i.uFresnel.value=n.crownFresnel*r.fresnel,i.uStreak.value=n.crownStreak,i.uStreakScale.value=n.crownStreakScale*r.noiseFrequency,i.uInk.value=n.crownInk,i.uOpacity.value=n.crownOpacity*r.opacity,i.uGlow.value=n.crownGlow*r.glow,i.uSoftFade.value=n.crownSoftFade,i.uColorWater.value.copy(A(n.colorWater)),i.uColorDeep.value.copy(A(n.colorWaterDeep)),i.uColorFoam.value.copy(A(n.colorFoam)),i.uColorInk.value.copy(A(n.colorInk)),i.uColorRim.value.copy(A(n.colorRim))},e}var ca=`
  uniform float uTime;
  uniform float uRadius;
  uniform float uHeight;
  uniform float uRise;
  uniform float uFoot;
  uniform float uNeck;
  uniform float uHead;
  uniform float uWobble;
  uniform float uWobbleScale;
  uniform float uSpin;
  uniform float uSwell;
  uniform float uSeed;

  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vUp;
  varying float vBearing;
  varying float vViewZ;

  ${N}
  ${ia}

  void main() {
    float a = bearingOf(position);
    float v = uv.y;

    // The jet turns as it climbs — the same rotation the vortex under it is
    // running, which is what marries the two.
    float turn = uTime * uSpin * TAU * (0.35 + v);
    vec2 ring = vec2(cos(a + turn), sin(a + turn));

    // Wide foot, pinched neck, swollen head.
    float profile = jetProfile(v, uFoot, uNeck, uHead);
    float r = uRadius * profile * (1.0 + uSwell * 0.12);

    // Off plumb: the whole column leans and wanders, more the higher it gets.
    float t = uTime * 0.6 + uSeed;
    vec2 wander = vec2(
      snoise(vec3(v * uWobbleScale, t, uSeed)),
      snoise(vec3(v * uWobbleScale, t, uSeed + 31.7))
    ) * uWobble * uRadius * v * v;

    float y = uHeight * v * uRise;
    vec3 world = vec3(ring.x * r + wander.x, y, ring.y * r + wander.y);

    // dr/dv, for the same reason the crown needs it. Taken as a difference
    // rather than differentiated by hand: the profile is two overlapping
    // smoothsteps, and the closed form for that is longer than it is useful.
    float e = 0.02;
    float dr = uRadius
      * (jetProfile(v + e, uFoot, uNeck, uHead) - jetProfile(v - e, uFoot, uNeck, uHead))
      / (2.0 * e);
    vec3 nrm = normalize(vec3(ring.x * max(uHeight * uRise, 0.05), -dr, ring.y * max(uHeight * uRise, 0.05)));

    vec4 worldPos = modelMatrix * vec4(world, 1.0);
    vec4 viewPos = viewMatrix * worldPos;

    vUv = uv;
    vUp = v;
    vBearing = a;
    vNormalW = normalize(mat3(modelMatrix) * nrm);
    vViewDir = cameraPosition - worldPos.xyz;
    vViewZ = -viewPos.z;

    gl_Position = projectionMatrix * viewPos;
  }
`,la=`
  uniform float uTime;
  uniform float uTear;
  uniform float uInk;
  uniform float uFoam;
  uniform float uFresnel;
  uniform float uRise;
  uniform float uSwell;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uSoftFade;
  uniform float uSeed;
  uniform vec3  uColorWater;
  uniform vec3  uColorDeep;
  uniform vec3  uColorFoam;
  uniform vec3  uColorInk;
  uniform vec3  uColorRim;

  uniform vec3  uLightDir;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vUp;
  varying float vBearing;
  varying float vViewZ;

  ${N}
  ${P}

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    vec3 L = normalize(uLightDir);

    // Two octaves, and the vertical frequency is the high one. Sampled coarsely
    // up the jet, every ring of the lathe lands in the same slice of the field
    // and the column stripes into visible hoops — which is what it did on the
    // first look-dev pass, and reads as a wireframe cone.
    // Sampled as a genuine 3D field: the bearing carries the two coordinates
    // that vary *around* the jet and the height only the third. Driving the
    // height at a much higher frequency than the bearing makes every point at a
    // given altitude land in the same slice of the noise, and the column stripes
    // into pale hoops — a coil spring rather than a jet of ink.
    vec2 ring = vec2(cos(vBearing), sin(vBearing));
    float sheet = snoise01(vec3(ring * 3.2, vUp * 3.0 - uTime * 1.1 + uSeed)) * 0.62
                + snoise01(vec3(ring * 7.4, vUp * 6.2 - uTime * 2.0 + uSeed * 3.0)) * 0.38;

    // Torn over its whole length, not only at the top: the head comes apart
    // into droplets while the foot stays nearly solid, but even the foot has
    // sheets peeling off it. A jet that is a closed surface with a clean cap
    // reads as a vase — and one that is uniformly opaque reads as a hole cut in
    // the world, which is what the close look-dev pass showed.
    float tearAt = mix(0.06, 0.92, smoothstep(0.12, 1.0, vUp)) * (0.5 + uTear * 0.5) - 0.02;
    float body = smoothstep(tearAt, tearAt + 0.3, sheet);
    if (body < 0.01) discard;

    // The bright rim along every torn edge — the same term that turns the crown
    // from a cut-out into water.
    float edge = clamp(body - smoothstep(tearAt + 0.08, tearAt + 0.38, sheet), 0.0, 1.0);

    float lambert = clamp(dot(N, L), 0.0, 1.0);
    float rim = fresnelTerm(V, N, 2.0, uFresnel);
    vec3 H = normalize(L + V);
    float spec = pow(clamp(dot(N, H), 0.0, 1.0), 48.0);

    // This is ink being thrown, so the jet is dark — but *black* is not a
    // colour a surface can be lit in. The pigment is carried by the same noise
    // that is tearing the sheets, so the wall has grain and a lit side instead
    // of being one silhouette.
    vec3 color = mix(uColorDeep, uColorInk, clamp(uInk * (0.4 + sheet * 0.75), 0.0, 1.0));
    color = mix(color, uColorWater, smoothstep(0.45, 1.0, vUp) * 0.45);
    color *= mix(0.35, 1.3, lambert);
    color += uColorRim * rim * 0.6;

    float foam = smoothstep(0.7, 1.0, vUp) * smoothstep(0.4, 0.9, sheet) * uFoam;
    color = mix(color, uColorFoam, clamp(foam * 0.7 + edge * 0.5, 0.0, 1.0));
    color += uColorFoam * spec * 0.35;

    // Denser than the crown — it is a mass of pigment rather than a sheet — but
    // still weighted onto its edges.
    float alpha = body * (0.42 + rim * 0.3 + edge * 0.7 + foam * 0.5) * uRise * uFade * uOpacity;

    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.006) discard;

    color *= uGlow * uGlobalGlow * (1.0 + uSwell * 0.15);
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;function ua(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,toneMapped:!1,uniforms:I({uRadius:{value:5},uHeight:{value:3.6},uRise:{value:0},uFoot:{value:.42},uNeck:{value:.15},uHead:{value:.3},uWobble:{value:.14},uWobbleScale:{value:2.2},uSpin:{value:.35},uTear:{value:.62},uInk:{value:.9},uFoam:{value:.85},uFresnel:{value:1.5},uSwell:{value:0},uFade:{value:1},uOpacity:{value:1},uGlow:{value:1},uSoftFade:{value:.5},uSeed:{value:0},uColorWater:{value:new p(.11,.37,.41)},uColorDeep:{value:new p(.03,.13,.16)},uColorFoam:{value:new p(.9,.96,.94)},uColorInk:{value:new p(.02,.03,.04)},uColorRim:{value:new p(.56,.85,.82)}}),vertexShader:ca,fragmentShader:la});return e.userData.sync=t=>{let n=w.ink,r=w.global,i=e.uniforms;i.uRadius.value=t.radius,i.uHeight.value=t.height,i.uRise.value=t.rise,i.uSwell.value=t.swell*n.swellDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uFoot.value=n.columnFoot,i.uNeck.value=n.columnNeck,i.uHead.value=n.columnHead,i.uWobble.value=n.columnWobble*r.noiseStrength,i.uWobbleScale.value=n.columnWobbleScale*r.noiseFrequency,i.uSpin.value=n.columnSpin,i.uTear.value=n.columnTear,i.uInk.value=n.columnInk,i.uFoam.value=n.columnFoam,i.uFresnel.value=n.columnFresnel*r.fresnel,i.uOpacity.value=n.columnOpacity*r.opacity,i.uGlow.value=n.crownGlow*r.glow,i.uSoftFade.value=n.crownSoftFade,i.uColorWater.value.copy(A(n.colorWater)),i.uColorDeep.value.copy(A(n.colorWaterDeep)),i.uColorFoam.value.copy(A(n.colorFoam)),i.uColorInk.value.copy(A(n.colorInk)),i.uColorRim.value.copy(A(n.colorRim))},e}var da=8,fa=[],pa=`
  varying vec3 vWorld;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ma=`
  uniform float uTime;
  uniform vec3  uCentre;      // world, at the base of the column
  uniform float uRadius;
  uniform float uHeight;
  uniform float uSteps;
  uniform float uDensity;
  uniform float uAbsorb;
  uniform float uScale;
  uniform float uDetail;
  uniform float uFilament;
  uniform float uThreshold;
  uniform float uRise;
  uniform float uStretch;
  uniform float uTwist;
  uniform float uSpin;
  uniform float uWind;
  uniform float uFunnel;
  uniform float uEdge;
  uniform float uFlare;
  uniform float uSkirt;
  uniform float uFalloff;
  uniform float uLobe;
  uniform float uTear;
  uniform float uLight;
  uniform float uShadow;
  uniform float uShadowStep;
  uniform float uAmbient;
  uniform float uSaturate;
  uniform float uSwell;
  uniform float uDrain;
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorDeep;
  uniform vec3  uColorBody;
  uniform vec3  uColorEdge;
  uniform vec3  uColorLight;

  uniform vec3  uLightDir;
  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying vec3 vWorld;

  ${N}
  ${P}

  #define MAX_STEPS 64
  #define MAX_CLEAR ${da}
  #define TAU 6.28318530718

  /** The bodies the tide has hold of: world centre in xyz, metres in w. */
  uniform int   uClearCount;
  uniform vec4  uClears[MAX_CLEAR];
  uniform float uClear;      // how far the ink stands back, 0..1
  uniform float uClearFade;  // metres it closes over, behind the body

  /**
   * Where the ray is inside the funnel, and how far up it is.
   *
   * Two masks, not one: a wall that opens with height, and a *hole* up the
   * middle that closes with it. The hole is the throat the pool has opened on
   * the floor, carried up into the volume — without it the ink fills the axis
   * and the vortex has no eye.
   */
  float shellProfile(vec3 q, out float h, out float rn) {
    h = clamp(q.y / max(uHeight, 1e-3), 0.0, 1.0);
    float rr = uRadius * (1.0 + uFlare * h);

    // The wall is not turned on a lathe: its radius wanders with bearing and
    // height. Without this the volume is a can of ink however good the noise
    // inside it is, which is the one thing that gives a march away.
    vec2 dir = normalize(q.xz + vec2(1e-5));
    float lobe = snoise(vec3(dir * 1.7, q.y * 0.35 - uTime * uRise * 0.4 + uSeed));
    rr *= 1.0 + lobe * uLobe * (0.25 + 0.75 * h);

    rn = length(q.xz) / max(rr, 1e-3);

    float wall = smoothstep(1.0 + uSkirt * (1.0 - h), uEdge, rn);
    // The eye of the vortex. Widest at the floor, closed over by the crown.
    float hole = uFunnel * (1.0 - h * 0.85);
    float eye = smoothstep(hole * 0.35, hole, rn);

    return wall * eye * pow(1.0 - h, uFalloff);
  }

  /** Three octaves, wound around the axis. The shape of the ink. */
  float inkNoise(vec3 q, float h, float rn) {
    // Differential rotation: the turn rises toward the axis, which is what a
    // vortex does. A constant turn is a spin, and a spun cylinder of noise
    // looks exactly like one.
    float turn = uTwist * h + uTime * uSpin * TAU + uWind / (0.25 + rn);
    vec2 xz = rot2(turn) * q.xz;

    // A low stretch squashes the sampling axis, elongating features along it:
    // the difference between strands hanging and a cloud sitting.
    vec3 np = vec3(xz * uScale, q.y * uScale * uStretch - uTime * uRise + uSeed);
    float n = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      n += a * snoise(np);
      np = np * 2.07 + vec3(13.1, 7.7, 21.3);
      a *= 0.5;
    }
    n = n * 0.5 + 0.5;

    // Ridged detail: ink in water is filament and void, never a uniform haze.
    float fil = 1.0 - abs(snoise(vec3(xz, q.y * 0.55) * uScale * uDetail + uSeed * 3.0));
    return mix(n, fil, uFilament);
  }

  /** Density at a world point. Empty space costs one profile evaluation. */
  float density(vec3 p) {
    vec3 q = p - uCentre;
    float h, rn;
    float shell = shellProfile(q, h, rn);
    if (shell <= 0.002) return 0.0;

    float n = inkNoise(q, h, rn);
    // Carved rather than faded: below the threshold there is simply no pigment,
    // and the threshold climbs, so the top tears into separate strands while
    // the body at the surface stays solid.
    float d = smoothstep(uThreshold + uTear * h, 1.0, n) * shell;
    // The swell pushes the whole volume, hardest at its feet; the drain pulls
    // it back down into the throat rather than fading it out on the spot.
    return d * uDensity * (1.0 + uSwell * (1.2 - h)) * (1.0 - uDrain * h);
  }

  /** One cheap octave, for the shadow tap only. */
  float densityCoarse(vec3 p) {
    vec3 q = p - uCentre;
    float h, rn;
    float shell = shellProfile(q, h, rn);
    if (shell <= 0.002) return 0.0;
    float turn = uTwist * h + uTime * uSpin * TAU + uWind / (0.25 + rn);
    vec2 xz = rot2(turn) * q.xz;
    float n = snoise(vec3(xz * uScale, q.y * uScale * uStretch - uTime * uRise + uSeed)) * 0.5 + 0.5;
    return smoothstep(uThreshold + uTear * h, 1.0, n) * shell * uDensity;
  }

  /**
   * The ray's entry and exit distance through the column.
   * Handles the camera being inside it, and a ray running parallel to the axis.
   */
  bool cylinderSpan(vec3 ro, vec3 rd, out float t0, out float t1) {
    vec2 oc = ro.xz - uCentre.xz;
    float rMax = uRadius * (1.0 + max(uFlare, 0.0) + max(uSkirt, 0.0) + max(uLobe, 0.0));
    float a = dot(rd.xz, rd.xz);
    float b = dot(oc, rd.xz);
    float c = dot(oc, oc) - rMax * rMax;

    float tn = -1e9;
    float tf = 1e9;

    if (a < 1e-7) {
      if (c > 0.0) return false;          // parallel to the axis and outside
    } else {
      float disc = b * b - a * c;
      if (disc < 0.0) return false;
      float s = sqrt(disc);
      tn = (-b - s) / a;
      tf = (-b + s) / a;
    }

    float yb = uCentre.y;
    float yt = uCentre.y + uHeight;
    if (abs(rd.y) < 1e-7) {
      if (ro.y < yb || ro.y > yt) return false;
    } else {
      float k0 = (yb - ro.y) / rd.y;
      float k1 = (yt - ro.y) / rd.y;
      tn = max(tn, min(k0, k1));
      tf = min(tf, max(k0, k1));
    }

    t0 = max(tn, 0.0);
    t1 = tf;
    return t1 > t0;
  }

  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorld - cameraPosition);

    float t0, t1;
    if (!cylinderSpan(ro, rd, t0, t1)) discard;

    /* ---- stop the march at the opaque scene ---- */
    // Third row of the view matrix is the camera's basis Z in world space; the
    // depth buffer is a *view* depth, so it has to be divided by the cosine
    // between the ray and that axis to become a distance along this ray.
    vec3 camFwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    float packed = unpackRGBAToDepth(texture2D(uSceneDepth, screenUV));
    float sceneViewZ = perspectiveDepthToViewZ(packed, uCameraNear, uCameraFar);
    float sceneT = (-sceneViewZ) / max(dot(rd, camFwd), 1e-4);
    t1 = min(t1, sceneT);
    if (t1 <= t0) discard;

    /* ---- and stand it back from whatever the tide is holding ---- */
    // Solved once per ray rather than per sample: which held body this ray
    // passes through, how far along it is, and how squarely — none of that
    // moves as the march advances, so the loop below pays one smoothstep.
    // openTo is the distance the ink has to be out of the way to, and openBy
    // how completely; a feathered footprint rather than a hard disc,
    // because a hard-edged hole in a volume reads as a hole and nothing else.
    float openTo = 0.0;
    float openBy = 0.0;
    for (int i = 0; i < MAX_CLEAR; i++) {
      if (i >= uClearCount) break;
      vec3 toBody = uClears[i].xyz - ro;
      float along = dot(toBody, rd);
      if (along <= 0.0) continue;
      float miss = length(toBody - rd * along);
      float inside = 1.0 - smoothstep(uClears[i].w * 0.45, uClears[i].w * 1.25, miss);
      if (inside <= 0.0) continue;
      openTo = max(openTo, along);
      openBy = max(openBy, inside);
    }
    openBy *= uClear;

    float steps = clamp(uSteps, 4.0, float(MAX_STEPS));
    float dt = (t1 - t0) / steps;
    // Jittered start. Without it the march bands into visible shells, and that
    // banding is the single most obvious tell that a volume is stepped.
    float jitter = hash13(vec3(gl_FragCoord.xy, uTime * 60.0));
    float t = t0 + dt * jitter;

    vec3 acc = vec3(0.0);
    float trans = 1.0;

    for (int i = 0; i < MAX_STEPS; i++) {
      if (float(i) >= steps || trans < 0.012) break;

      vec3 p = ro + rd * t;
      float d = density(p);
      // Only the ink in front of the body is moved. Behind it the volume is
      // untouched, so the corpse is seen *through* a parting in the pigment
      // rather than in a tube cut out of it.
      if (openBy > 0.0) {
        d *= 1.0 - openBy * (1.0 - smoothstep(openTo - uClearFade, openTo, t));
      }

      if (d > 0.002) {
        // Daylight comes down *through* the water, so one tap toward the sun is
        // the right approximation here — and it is the term that gives a strand
        // a lit side and a shadow side instead of a flat silhouette.
        float above = densityCoarse(p + uLightDir * uShadowStep);
        vec3 sun = uColorLight * exp(-uShadow * above) * uLight;

        // Thin ink is a teal wash, thick ink is black. That gradient is the
        // whole of the form: without it the volume is one silhouette.
        vec3 body = mix(uColorEdge, uColorDeep, clamp(d * uSaturate, 0.0, 1.0));
        body = mix(body, uColorBody, 0.5);

        float a = 1.0 - exp(-d * uAbsorb * dt);
        acc += body * (sun + uAmbient) * a * trans;
        trans *= 1.0 - a;
      }

      t += dt;
    }

    float alpha = (1.0 - trans) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    acc *= uGlobalGlow;
    // Premultiplied: acc is already an integral weighted by its own alpha, so
    // the material is flagged premultipliedAlpha and no divide is needed. It is
    // also what lets near-black ink darken the frame instead of tinting it.
    gl_FragColor = vec4(acc, alpha);
  }
`;function ha(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,premultipliedAlpha:!0,side:1,toneMapped:!1,uniforms:I({uCentre:{value:new h},uRadius:{value:5},uHeight:{value:3.2},uSteps:{value:24},uDensity:{value:2.6},uAbsorb:{value:1.75},uScale:{value:.62},uDetail:{value:2.2},uFilament:{value:.62},uThreshold:{value:.55},uRise:{value:.35},uStretch:{value:.55},uTwist:{value:2.4},uSpin:{value:.14},uWind:{value:1.6},uFunnel:{value:.55},uEdge:{value:.5},uFlare:{value:.3},uSkirt:{value:.12},uFalloff:{value:1.35},uLobe:{value:.3},uTear:{value:.3},uLight:{value:.85},uShadow:{value:2.6},uShadowStep:{value:.8},uAmbient:{value:.08},uSaturate:{value:2.4},uSwell:{value:0},uDrain:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uClearCount:{value:0},uClears:{value:Array.from({length:da},()=>new ne)},uClear:{value:.85},uClearFade:{value:1.1},uColorDeep:{value:new p(.016,.027,.04)},uColorBody:{value:new p(.07,.21,.24)},uColorEdge:{value:new p(.31,.56,.57)},uColorLight:{value:new p(.75,.9,.88)}}),vertexShader:pa,fragmentShader:ma});return e.userData.sync=t=>{let n=w.ink,r=w.global,i=e.uniforms;i.uCentre.value.copy(t.centre),i.uRadius.value=t.radius,i.uHeight.value=t.height,i.uSwell.value=t.swell*n.swellDepth,i.uDrain.value=t.drain,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uSteps.value=Math.round(n.wispSteps),i.uDensity.value=n.wispDensity*r.shaderIntensity,i.uAbsorb.value=n.wispAbsorb,i.uScale.value=n.wispScale*r.noiseFrequency,i.uDetail.value=n.wispDetail,i.uFilament.value=n.wispFilament,i.uThreshold.value=n.wispThreshold,i.uRise.value=n.wispRise*r.noiseSpeed,i.uStretch.value=n.wispStretch,i.uTwist.value=n.wispTwist*r.turbulence,i.uSpin.value=n.wispSpin,i.uWind.value=n.wispWind*r.turbulence,i.uFunnel.value=n.wispFunnel,i.uEdge.value=n.wispEdge,i.uFlare.value=n.wispFlare,i.uSkirt.value=n.wispSkirt,i.uFalloff.value=n.wispFalloff,i.uLobe.value=n.wispLobe*r.noiseStrength,i.uTear.value=n.wispTear,i.uLight.value=n.wispLight,i.uShadow.value=n.wispShadow,i.uShadowStep.value=n.wispShadowStep,i.uAmbient.value=n.wispAmbient,i.uSaturate.value=n.wispSaturate,i.uOpacity.value=n.wispOpacity*r.opacity;let a=t.clears??fa,o=Math.min(a.length,da);for(let e=0;e<o;e++)i.uClears.value[e].copy(a[e]);i.uClearCount.value=o,i.uClear.value=o>0?n.wispClear:0,i.uClearFade.value=Math.max(.05,n.wispClearFade),i.uColorDeep.value.copy(A(n.colorWispDeep)),i.uColorBody.value.copy(A(n.colorWispBody)),i.uColorEdge.value.copy(A(n.colorWispEdge)),i.uColorLight.value.copy(A(n.colorWispLight))},e}var ga=Math.PI*2,_a=192,va=22,ya=72,ba=28,xa=48,Sa=1/Math.cos(Math.PI/xa),Ca=16,wa=8,Ta=.6,Ea=14,Da=5,Y={},Oa=new h,ka=new h,Aa=new h,ja=new h;function Ma(e){return T((Math.sin(e)+Math.sin(e*1.6180339887+1.7)*.8)/1.8*.5+.5)}var Na=class extends je{constructor(e){super(`ink`,e)}get handlesOwnHits(){return!0}createShaders(){this.poolGeometry=new C(1,1,1,1).rotateX(-Math.PI/2),this.poolMaterial=ea(),this.pool=new s(this.poolGeometry,this.poolMaterial),this.pool.name=`InkPool`,this.pool.layers.set(j.VFX),this.pool.renderOrder=5,this.pool.frustumCulled=!1,this.pool.visible=!1,this.group.add(this.pool),this.warpGeometry=new C(1,1,1,1).rotateX(-Math.PI/2),this.warpMaterial=ra(),this.warp=new s(this.warpGeometry,this.warpMaterial),this.warp.name=`InkRefraction`,this.warp.layers.set(j.DISTORTION),this.warp.frustumCulled=!1,this.warp.visible=!1,this.group.add(this.warp),this.crownGeometry=new t(1,1,1,_a,va,!0).translate(0,.5,0),this.crownMaterial=sa(),this.crown=new s(this.crownGeometry,this.crownMaterial),this.crown.name=`InkCrown`,this.crown.layers.set(j.VFX),this.crown.renderOrder=11,this.crown.frustumCulled=!1,this.crown.visible=!1,this.group.add(this.crown),this.columnGeometry=new t(1,1,1,ya,ba,!0).translate(0,.5,0),this.columnMaterial=ua(),this.column=new s(this.columnGeometry,this.columnMaterial),this.column.name=`InkColumn`,this.column.layers.set(j.VFX),this.column.renderOrder=12,this.column.frustumCulled=!1,this.column.visible=!1,this.group.add(this.column),this.volumeGeometry=new t(1,1,1,xa,1,!1).translate(0,.5,0),this.volumeMaterial=ha(),this.volume=new s(this.volumeGeometry,this.volumeMaterial),this.volume.name=`InkVolume`,this.volume.layers.set(j.VFX),this.volume.renderOrder=10,this.volume.frustumCulled=!1,this.volume.visible=!1,this.group.add(this.volume),this._seed=0,this._bloomTime=0,this._markDistance=0,this._swellPhase=0,this._swellRaw=0,this._swell=0,this._spin=0,this._ringClock=0,this._grips=[];for(let e=0;e<Ca;e++)this._grips.push({dummy:null,time:0,reach:0,under:!1,depth:0});this._gripCount=0,this._clears=[];for(let e=0;e<wa;e++)this._clears.push(new ne);this._clearCount=0,this._found=[],this._force={impulse:0,lift:0,spin:0},this._flow={cx:0,cz:0,sx:0,sy:0,sz:0,radius:1,core:1,flow:0,wx:0,wz:0,swirl:0,spin:0,slip:0,ride:0,buoy:0,rise:0,lift:0,sink:0},this._field=(e,t,n,r)=>this._sampleFlow(e,t,n,r),this._poolState={radius:1,quadSize:1,spread:0,open:0,throat:0,spin:0,ringClock:0,swell:0,dry:0,fade:1,seed:0},this._warpState={radius:1,quadSize:1,open:0,spin:0,ringClock:0,strength:0,seed:0},this._crownState={radius:1,height:1,rise:0,fall:0,swell:0,fade:1,seed:0},this._columnState={radius:1,height:1,rise:0,swell:0,fade:1,seed:0},this._volumeState={centre:new h,radius:1,height:1,swell:0,drain:0,fade:1,seed:0,clears:[]}}createParticles(){let e=this.ctx.particles;this.droplets=e.get(`ink.droplets`,{capacity:3e3,shape:L.DROPLET,additive:!1,stretch:!0,softFade:.25}),this.droplets.uniforms.uDrag.value=.35,this.droplets.uniforms.uEndSize.value=.55,this.droplets.uniforms.uSizeIn.value=.04,this.droplets.uniforms.uFadeIn.value=.05,this.droplets.uniforms.uFadeOut.value=.65,this.spray=e.get(`ink.spray`,{capacity:3e3,shape:L.SOFT,additive:!1,curl:!0,softFade:.35}),this.spray.uniforms.uDrag.value=1.5,this.spray.uniforms.uEndSize.value=.45,this.spray.uniforms.uSizeIn.value=.06,this.spray.uniforms.uFadeIn.value=.08,this.spray.uniforms.uFadeOut.value=.35,this.flecks=e.get(`ink.flecks`,{capacity:2400,shape:L.DROPLET,additive:!1,curl:!0,stretch:!0,softFade:.2}),this.flecks.uniforms.uDrag.value=.8,this.flecks.uniforms.uEndSize.value=.7,this.flecks.uniforms.uSizeIn.value=.05,this.flecks.uniforms.uFadeIn.value=.05,this.flecks.uniforms.uFadeOut.value=.55,this.haze=e.get(`ink.haze`,{capacity:1800,shape:L.SMOKE,additive:!1,curl:!0,softFade:1}),this.haze.uniforms.uDrag.value=1.9,this.haze.uniforms.uEndSize.value=2.6,this.haze.uniforms.uSizeIn.value=.16,this.haze.uniforms.uFadeIn.value=.22,this.haze.uniforms.uFadeOut.value=.3,this.dropletEmitter=new R,this.sprayEmitter=new R,this.fleckEmitter=new R,this.hazeEmitter=new R,this.trailEmitter=new R}get impactDuration(){return Math.max(.05,w.ink.lifetime*w.global.lifetime)}get fadeDuration(){return Math.max(.05,w.ink.fadeTime)}lightShimmer(){let e=w.ink;return 1-e.lightSwell*.5+e.lightSwell*this._swell*1.3}get radius(){return Math.max(.05,w.ink.zoneRadius)}_handPoint(e){let t=w.ink;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_centrePoint(e){return this.pointAt(1,e).setY(0)}_frontPoint(e){let t=this.phase===M.TRAVEL?this.u:1;return this.pointAt(t,e).setY(.08)}_soakAmount(){let e=w.ink,t=Math.max(.01,e.floodTime);return this.radius*e.washRadius*e.splatterSpread*k.outQuint(T(this._bloomTime/(t*.85)))}_openAmount(){let e=w.ink;return k.outCubic(T(this._bloomTime/Math.max(.01,e.floodTime)))}_throatAmount(){let e=w.ink;return k.inOutCubic(T((this._bloomTime-e.drainTime)/Math.max(.05,e.drainTime*.8)))}_crownRise(){let e=w.ink;return k.outCubic(T(this._bloomTime/Math.max(.02,e.crownRise)))}_crownFall(){let e=w.ink;return k.inOutQuad(T((this._bloomTime-e.crownRise)/Math.max(.05,e.crownFall)))}get crownHeight(){let e=w.ink;return Math.max(.02,e.crownHeight*this._crownRise()*(1-this._crownFall()*.62))}_columnRise(){let e=w.ink;return k.outQuad(T(this._bloomTime/Math.max(.02,e.columnRise)))*(1-k.inCubic(T((this._bloomTime-e.columnRise-e.columnHold)/Math.max(.05,e.columnFall))))}onSpawn(){this.dropletEmitter.reset(),this.sprayEmitter.reset(),this.fleckEmitter.reset(),this.hazeEmitter.reset(),this.trailEmitter.reset(),this._markDistance=0,this._bloomTime=0,this._swellPhase=Math.random()*40,this._swellRaw=0,this._swell=0,this._spin=0,this._ringClock=0,this._clearCount=0,this._releaseGrips(),this._seed=Math.random()*100,this._sync(1,0),this._muzzleFx()}_sync(e,t){let n=w.ink,r=this.phase===M.TRAVEL;this._centrePoint(Aa);let i=Aa.x,a=Aa.z,o=this.radius,s=this._swell*T(e),c=r?0:this._openAmount()*(1-t),l=r?0:this._throatAmount()*(1-t),u=this._poolState;u.radius=o,u.quadSize=(o*n.washRadius*Math.max(1,n.splatterSpread)+1.4)*2,u.spread=r?0:this._soakAmount(),u.open=c,u.throat=l,u.spin=this._spin,u.ringClock=this._ringClock,u.swell=s,u.dry=t,u.fade=r?0:Math.max(e,1-k.inQuad(t)*.75),u.seed=this._seed,this.poolMaterial.userData.sync(u),this.pool.visible=!r,this.pool.position.set(i,n.poolHeight,a),this.pool.scale.set(u.quadSize,1,u.quadSize);let d=this._warpState;d.radius=o,d.quadSize=o*2.4,d.open=c,d.spin=this._spin,d.ringClock=this._ringClock,d.strength=r?0:e,d.seed=this._seed,this.warpMaterial.userData.sync(d),this.warp.visible=!r&&c>.001,this.warp.position.set(i,n.poolHeight+.004,a),this.warp.scale.set(d.quadSize,1,d.quadSize);let f=this._crownState;f.radius=o,f.height=n.crownHeight,f.rise=r?0:this._crownRise()*(1-this._crownFall()*.62)*(1-t),f.fall=r?0:this._crownFall(),f.swell=s,f.fade=e,f.seed=this._seed,this.crownMaterial.userData.sync(f),this.crown.visible=!r&&f.rise>.002,this.crown.position.set(i,0,a);let p=this._columnState;p.radius=o,p.height=n.columnHeight,p.rise=r?0:this._columnRise()*(1-t),p.swell=s,p.fade=e,p.seed=this._seed,this.columnMaterial.userData.sync(p),this.column.visible=!r&&p.rise>.004,this.column.position.set(i,0,a);let m=this._volumeState;m.centre.set(i,0,a),m.radius=o,m.height=Math.max(.05,n.wispHeight*(.35+c*.65)),m.swell=s,m.drain=k.inQuad(t),m.fade=e,m.seed=this._seed,m.clears.length=this._clearCount;for(let e=0;e<this._clearCount;e++)m.clears[e]=this._clears[e];this.volumeMaterial.userData.sync(m);let h=o*(1+Math.max(0,n.wispFlare)+Math.max(0,n.wispSkirt)+Math.max(0,n.wispLobe))*Sa;this.volume.visible=!r&&c>.01,this.volume.position.set(i,0,a),this.volume.scale.set(h,m.height,h),this.droplets.setGradient(A(n.colorDropletA),A(n.colorDropletB),A(n.colorDropletC),A(n.colorDropletD)),this.spray.setGradient(A(n.colorSprayA),A(n.colorSprayB),A(n.colorSprayC),A(n.colorSprayD)),this.flecks.setGradient(A(n.colorFleckA),A(n.colorFleckB),A(n.colorFleckC),A(n.colorFleckD)),this.haze.setGradient(A(n.colorHazeA),A(n.colorHazeB),A(n.colorHazeC),A(n.colorHazeD))}_gripOf(e){for(let t=0;t<this._gripCount;t++)if(this._grips[t].dummy===e)return this._grips[t];return null}_dropGrip(e){let t=this._gripCount-1,n=this._grips[e];n.dummy?.release(),this._grips[e]=this._grips[t],this._grips[t]=n,n.dummy=null,n.time=0,n.reach=0,n.under=!1,n.depth=0,this._gripCount=t}_releaseGrips(){for(let e=0;e<this._gripCount;e++)this._grips[e].dummy?.release(),this._grips[e].dummy=null,this._grips[e].time=0,this._grips[e].reach=0,this._grips[e].under=!1,this._grips[e].depth=0;this._gripCount=0}_capture(){let e=this.ctx.dummies;if(!e?.findBodies)return;let t=w.ink.grip;this._centrePoint(Aa);let n=e.findBodies(Aa.x,Aa.z,this.radius,this._found);this._force.impulse=t.impulse,this._force.lift=t.lift,this._force.spin=t.spin;for(let e of n){if(this._gripCount>=Ca)break;if(this._gripOf(e))continue;if(e.alive){let t=e.position;if(ja.set(Aa.x-t.x,0,Aa.z-t.z),ja.lengthSq()<1e-6?ja.copy(this.direction):ja.normalize(),!e.kill(ja.x,ja.z,this._force))continue}else{let t=e.bodyPoint(ka);if(!t||t.y<-.2)continue}let t=this._grips[this._gripCount++];t.dummy=e,t.time=0;let n=e.bodyPoint(ka)??e.position;t.reach=Math.hypot(n.x-Aa.x,n.z-Aa.z),t.under=!1,t.depth=0}}_sampleFlow(e,t,n,r){let i=this._flow,a=i.cx-e,o=i.cz-n,s=Math.max(.001,Math.hypot(a,o)),c=a/s,l=o/s,u=T(s/i.radius),d=i.swirl*(s<i.core?s/i.core:(i.core/s)**+Ta),f=Math.min(Ea,d*d/s*i.slip),p=i.flow*(.25+u*.9)+f,m=(n-i.sz)*i.spin,h=-(e-i.sx)*i.spin,g=(i.ride-i.sy)*i.buoy;g=Math.min(i.rise,Math.max(-i.rise,g)),r.set(c*p-l*d+m+i.wx,g*i.lift-i.sink,l*p+c*d+h+i.wz)}_drag(e,t,n){if(e<=0)return;let r=w.ink,i=r.grip,a=this.radius;this._centrePoint(Aa);let o=T(i.grab*e);this._clearCount=0;let s=this._flow;s.cx=Aa.x,s.cz=Aa.z,s.radius=a,s.core=Math.max(.3,a*r.throatSize),s.buoy=i.buoy,s.rise=i.rise;for(let c=this._gripCount-1;c>=0;c--){let l=this._grips[c],u=l.dummy;if(!u||u.finished){this._dropGrip(c);continue}let d=u.bodyPoint(ka);if(!d){this._dropGrip(c);continue}l.time+=e;let f=Aa.x-d.x,p=Aa.z-d.z,m=Math.max(.001,Math.hypot(f,p)),h=T(m/a),g=k.outCubic(T(l.time/Math.max(.05,i.windUp)))*t,_=Math.max(.2,i.spiral),v=k.inOutCubic(T((l.time-i.windUp)/_)),y=l.reach*(1-v),b=i.winch*Math.max(0,m-y)*g;s.wx=f/m*b,s.wz=p/m*b;let x=T((s.core*.55-m)/Math.max(.15,s.core*.45)),S=T((l.time-i.hold-_)/.8),C=n*T((l.time-i.hold)/.9)*Math.max(x,S);s.sx=d.x,s.sy=d.y,s.sz=d.z,s.flow=i.flow*g,s.swirl=i.swirl*g,s.spin=i.tumble*ga*(.35+(1-h)*.85)*g,s.ride=i.float*(1+(1-h)*i.crest)*(.7+this._swell*.6)+r.poolHeight,s.lift=(1-C)*g,s.sink=i.sink*C;let ee=Math.max(g,C);if(s.slip=1/Math.max(.5,i.grab*ee),u.carry(this._field,o*ee,o*Math.max(g*.85,C),ee),this._clearCount<wa){let e=r.wispClearSize*g*T((d.y+.7)/.7);e>.05&&this._clears[this._clearCount++].set(d.x,d.y,d.z,e)}l.depth=Math.max(l.depth,i.wade*g),C>.01&&(l.depth=Math.min(i.depth,l.depth+i.sink*C*e)),l.depth>.001&&u.sink(l.depth),!l.under&&C>.02&&d.y<.08&&(l.under=!0,this._swallowFx(d)),d.y<-i.depth*.7&&this._dropGrip(c)}}_muzzleFx(){let e=w.ink,t=w.global,n=F.uTime.value;this._handPoint(Oa),Y.position=Oa,Y.radius=.14,Y.direction=ja.copy(this.direction),Y.speed=e.fleckSpeed*2.2,Y.speedVariance=.8,Y.spread=.6,Y.inherit=null,Y.anchor=null,Y.size=e.fleckSize,Y.sizeVariance=.7,Y.life=e.fleckLifetime*.6,Y.lifeVariance=.5,Y.spin=0,Y.tint=null,Y.time=n,this.flecks.emit(Math.round(26*t.particleCount),Y),Y.speed=e.spraySpeed*1.6,Y.size=e.spraySize,Y.life=e.sprayLifetime*.55,this.spray.emit(Math.round(18*t.particleCount),Y)}_strokeFx(e){let t=w.ink;w.global;let n=F.uTime.value;this._frontPoint(Oa);let r=this.trailEmitter.tick(e,t.trailInk*this.config.speed*.02);if(r>0){Y.position=Oa,Y.radius=.3,Y.direction=ja.copy(this.direction).multiplyScalar(.35).setY(1).normalize(),Y.speed=t.fleckSpeed*.8,Y.speedVariance=.85,Y.spread=.75,Y.inherit=null,Y.anchor=null,Y.size=t.fleckSize*.8,Y.sizeVariance=.8,Y.life=t.fleckLifetime*.7,Y.lifeVariance=.6,Y.spin=0,Y.tint=null,Y.time=n,this.flecks.emit(r,Y),Y.speed=t.spraySpeed*.7,Y.size=t.spraySize*.8,Y.life=t.sprayLifetime*.5;let e=t.trailSpray/Math.max(.001,t.trailInk);this.spray.emit(Math.max(1,Math.round(r*e)),Y)}let i=this.u*this.length;i-this._markDistance<.9||(this._markDistance=i,Oa.y=0,this.ctx.decals.spawn(z.FOAM,Oa,{radius:D(.5,.9),life:2.4,intensity:.5,width:.1,colorA:A(t.colorInkWash),colorB:A(t.colorStain),height:.012}))}_tideFx(e,t){if(t<=.001)return;let n=w.ink,r=w.global,i=F.uTime.value,a=this.radius,o=1+this._swell*n.swellDepth;this._centrePoint(Aa);let s=Aa.x,c=Aa.z,l=this.crownHeight,u=this.dropletEmitter.tick(e,n.dropletRate*t*o*r.particleCount);if(u>0){let e=Math.max(1,Math.ceil(u/Da));Y.radius=.22,Y.speedVariance=.75,Y.spread=.4,Y.inherit=null,Y.anchor=null,Y.size=n.dropletSize,Y.sizeVariance=.7,Y.life=n.dropletLifetime,Y.lifeVariance=.5,Y.spin=0,Y.tint=null,Y.time=i;for(let t=0;t<u;t+=e){let r=Math.random()*ga,i=Math.cos(r),d=Math.sin(r);Oa.set(s+i*a,l*D(.65,1.05),c+d*a),Y.position=Oa,Y.direction=ja.set(i*.55,1,d*.55).normalize(),Y.speed=n.dropletSpeed*o,this.droplets.emit(Math.min(e,u-t),Y)}}let d=this.sprayEmitter.tick(e,n.sprayRate*t*o*r.particleCount);if(d>0){let e=Math.random()*ga;Oa.set(s+Math.cos(e)*a*.98,l*.95,c+Math.sin(e)*a*.98),Y.position=Oa,Y.radius=a*.28,Y.direction=ja.set(0,1,0),Y.speed=n.spraySpeed,Y.speedVariance=.8,Y.spread=.85,Y.size=n.spraySize,Y.sizeVariance=.7,Y.life=n.sprayLifetime,Y.lifeVariance=.5,Y.time=i,this.spray.emit(d,Y)}let f=this.fleckEmitter.tick(e,n.fleckRate*t*o*r.particleCount);if(f>0){let e=Math.random()*ga,t=a*D(.2,.7);Oa.set(s+Math.cos(e)*t,D(.05,.5),c+Math.sin(e)*t),Y.position=Oa,Y.radius=.3,Y.direction=ja.set(-Math.sin(e)*.9,.8,Math.cos(e)*.9).normalize(),Y.speed=n.fleckSpeed,Y.speedVariance=.8,Y.spread=.55,Y.size=n.fleckSize,Y.sizeVariance=.8,Y.life=n.fleckLifetime,Y.lifeVariance=.55,Y.time=i,this.flecks.emit(f,Y)}let p=this.hazeEmitter.tick(e,n.hazeRate*t*r.particleCount);if(p>0){let e=Math.random()*ga,t=a*D(.35,1);Oa.set(s+Math.cos(e)*t,.12,c+Math.sin(e)*t),Y.position=Oa,Y.radius=a*.2,Y.direction=ja.set(-Math.sin(e)*.6,.35,Math.cos(e)*.6).normalize(),Y.speed=n.hazeSpeed,Y.speedVariance=.7,Y.spread=.8,Y.size=n.hazeSize,Y.sizeVariance=.5,Y.life=n.hazeLifetime,Y.lifeVariance=.4,Y.spin=.3,Y.time=i,this.haze.emit(p,Y),Y.spin=0}}_surgeFx(e){let t=w.ink,n=w.global,r=F.uTime.value,i=this.radius;this._centrePoint(Aa);let a=Math.round(t.tideSpray*e*n.particleCount);a>0&&(Y.position=Oa.set(Aa.x,this.crownHeight*.8,Aa.z),Y.radius=i*.9,Y.direction=ja.set(0,1,0),Y.speed=t.spraySpeed*1.7,Y.speedVariance=.8,Y.spread=.7,Y.inherit=null,Y.anchor=null,Y.size=t.spraySize*1.2,Y.sizeVariance=.7,Y.life=t.sprayLifetime*1.2,Y.lifeVariance=.5,Y.spin=0,Y.tint=null,Y.time=r,this.spray.emit(a,Y)),t.tideRipple>.001&&this.ctx.decals.spawn(z.RIPPLE,Aa,{radius:i*1.15,life:.9,width:.05,intensity:t.tideRipple*e,colorA:A(t.colorShockA),colorB:A(t.colorShockB),height:t.poolHeight+.008}),this.ctx.shake.add(t.tideShake*e*n.explosionIntensity,2.8,20),this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.18*e)}_swallowFx(e){let t=w.ink,n=w.global,r=t.grip,i=F.uTime.value;Oa.set(e.x,.05,e.z),Y.position=Oa,Y.radius=.4,Y.direction=ja.set(0,1,0),Y.speed=t.dropletSpeed*1.5,Y.speedVariance=.85,Y.spread=.75,Y.inherit=null,Y.anchor=null,Y.size=t.dropletSize*1.2,Y.sizeVariance=.8,Y.life=t.dropletLifetime,Y.lifeVariance=.5,Y.spin=0,Y.tint=null,Y.time=i,this.droplets.emit(Math.round(r.splashDroplets*n.particleCount),Y),Y.radius=.5,Y.speed=t.spraySpeed*1.3,Y.spread=.9,Y.size=t.spraySize,Y.life=t.sprayLifetime,this.spray.emit(Math.round(r.splashSpray*n.particleCount),Y),Y.radius=.35,Y.speed=t.fleckSpeed*.9,Y.size=t.fleckSize,Y.life=t.fleckLifetime*.8,this.flecks.emit(Math.round(r.splashDroplets*.5*n.particleCount),Y),r.splashFoam>.001&&this.ctx.decals.spawn(z.RIPPLE,Oa,{radius:1.5,life:1.1,width:.06,intensity:r.splashFoam,colorA:A(t.colorShockA),colorB:A(t.colorShockB),height:t.poolHeight+.01}),this.ctx.shake.add(r.splashShake*n.explosionIntensity*n.cameraShake,3.4,22),this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.25)}_advanceSwell(e,t,n){let r=w.ink;this._swellPhase+=e*Math.max(0,r.swellRate);let i=Ma(this._swellPhase)**+Math.max(.05,r.swellSharp);this._swellRaw<r.tideThreshold&&i>=r.tideThreshold&&n<.8&&e>0&&this._surgeFx(t),this._swellRaw=i,this._swell=i*(1-n*.7)}_advanceClocks(e,t){let n=w.ink,r=w.global;this._spin+=n.throatSpin*(.3+t*.7)*(1+this._swell*.3)*r.noiseSpeed*e,this._ringClock+=n.ringSpeed/Math.max(.1,n.ringReach)*r.noiseSpeed*e}onTravel(e){this._sync(1,0),this._frontPoint(this.position),this.position.y+=.28,this._strokeFx(e),this.ctx.shake.rumble(w.ink.rumble*w.global.cameraShake,e)}onImpact(){let e=w.ink,t=w.global,n=F.uTime.value;this._bloomTime=0;let r=this._centrePoint(Aa);this.ctx.bursts.spawn(gt.WATER,r,{radius:e.burstSize*.25,endRadius:e.burstSize*t.explosionIntensity,life:.45,intensity:e.burstIntensity,opacity:.4,fresnel:2.2,displace:.5,squash:.5,colorA:A(e.colorBurstA),colorB:A(e.colorBurstB),colorC:A(e.colorBurstC)}),this.ctx.decals.spawn(z.SHOCKWAVE,r,{radius:e.shockRadius*t.explosionIntensity,life:.8,width:.05,intensity:1,colorA:A(e.colorShockA),colorB:A(e.colorShockB)}),this.ctx.decals.spawn(z.FOAM,r,{radius:e.stainRadius,life:e.stainLife,intensity:e.stainIntensity,colorA:A(e.colorInkWash),colorB:A(e.colorStain),height:.014}),Y.position=r,Y.radius=this.radius*.75,Y.direction=ja.set(0,1,0),Y.speed=e.dropletSpeed*2.4,Y.speedVariance=.9,Y.spread=.8,Y.inherit=null,Y.anchor=null,Y.size=e.dropletSize*1.3,Y.sizeVariance=.8,Y.life=e.dropletLifetime*1.2,Y.lifeVariance=.55,Y.spin=0,Y.tint=null,Y.time=n,this.droplets.emit(Math.round(150*t.particleCount),Y),Y.radius=this.radius*.5,Y.speed=e.fleckSpeed*2.6,Y.spread=.95,Y.size=e.fleckSize*1.2,Y.life=e.fleckLifetime*1.3,this.flecks.emit(Math.round(120*t.particleCount),Y),Y.radius=this.radius*.85,Y.speed=e.spraySpeed*2,Y.spread=.9,Y.size=e.spraySize*1.3,Y.life=e.sprayLifetime*1.3,this.spray.emit(Math.round(110*t.particleCount),Y),Y.radius=this.radius*.7,Y.speed=e.hazeSpeed*3.2,Y.spread=1,Y.size=e.hazeSize*1.2,Y.life=e.hazeLifetime*1.1,Y.spin=.35,this.haze.emit(Math.round(44*t.particleCount),Y),Y.spin=0,this.ctx.shake.add(e.floodShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),18),this.ctx.flash.trigger(A(e.colorFlash),e.floodFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.1*t.explosionIntensity,this._capture()}onFade(e,t){let n=w.ink;this._bloomTime+=e;let r=t<=1?0:T(t-1),i=1-k.inQuad(r),a=this._throatAmount()*(1-r);this._advanceSwell(e,i,r),this._advanceClocks(e,a),this._sync(i,r),r<.5&&this._capture(),this._drag(e,this._openAmount()*(1-r),a),this._centrePoint(this.position),this.position.y=Math.max(.2,this.crownHeight*T(n.lightHeight)),this._tideFx(e,i*(t<=1?1:.35)),this.ctx.shake.rumble(n.holdShake*i*w.global.cameraShake,e)}onDestroy(){this._releaseGrips(),this.pool.visible=!1,this.warp.visible=!1,this.crown.visible=!1,this.column.visible=!1,this.volume.visible=!1,this.poolMaterial.uniforms.uFade.value=0,this.crownMaterial.uniforms.uFade.value=0,this.columnMaterial.uniforms.uFade.value=0,this.volumeMaterial.uniforms.uFade.value=0}dispose(){this.poolGeometry.dispose(),this.warpGeometry.dispose(),this.crownGeometry.dispose(),this.columnGeometry.dispose(),this.volumeGeometry.dispose(),this.poolMaterial.dispose(),this.warpMaterial.dispose(),this.crownMaterial.dispose(),this.columnMaterial.dispose(),this.volumeMaterial.dispose(),super.dispose()}},Pa=`
  uniform float uSize;      // half-width of the quad, metres
  uniform float uNudge;     // metres toward the camera — see below
  uniform float uHorizon;   // radius of the shadow, metres

  varying vec2  vLocal;     // -1..1 across the quad
  varying float vScreenR;   // that radius as a fraction of the screen's width

  void main() {
    // PlaneGeometry(1, 1) spans -0.5..0.5, so this is the unit square doubled.
    vLocal = position.xy * 2.0;

    // How big the hole actually is on screen, right now. The lens needs this
    // because its deflection has to be a fraction of the hole's *apparent*
    // size rather than a fixed slice of the frame: expressed in screen widths
    // it is invisible from across the arena and folds the image into concentric
    // mirrored rings when the camera walks up to it, which is not a subtle
    // failure — it looks like a target painted over the shot.
    vec4 centre = projectionMatrix * (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0));
    vec4 offset = projectionMatrix * (modelViewMatrix * vec4(uHorizon, 0.0, 0.0, 1.0));
    // NDC x spans two units across the frame, so the halving puts this in
    // fractions of the screen's width — the same units the post pass adds in.
    vScreenR = abs(offset.x / max(abs(offset.w), 1e-4) - centre.x / max(abs(centre.w), 1e-4)) * 0.5;

    // Camera facing: the quad's own basis is thrown away and its corners are
    // laid out in view space around the object's origin. Its local x and y are
    // therefore screen x and y, which is what lets the fragment stage read
    // vLocal as a screen direction.
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * (uSize * 2.0);
    // Pulled forward to the *near surface* of the sphere it stands for, rather
    // than left at its centre. View space looks down -Z, so this is +Z. It is
    // the more correct depth — the shadow is a silhouette, and a silhouette is
    // at the limb, not at the middle — and it is what makes a body being drawn
    // into the hole actually go *behind* it instead of z-fighting through the
    // one surface in the frame that has to stay solid black.
    mv.z += uNudge;
    gl_Position = projectionMatrix * mv;
  }
`,Fa=`
  uniform float uTime;
  uniform float uSize;          // half-width of the quad, metres
  uniform float uHorizon;       // radius of the shadow, metres
  uniform float uRingWidth;     // thickness of the photon ring, in horizon radii
  uniform float uRingGlow;
  uniform float uBeam;          // how hard one side of the ring is beamed
  uniform float uBeamPhase;     // which side, radians
  uniform float uHalo;          // brightness of the lensed accretion light
  uniform float uHaloFalloff;
  uniform float uWind;          // differential winding of the halo filaments
  uniform float uSpin;          // revolutions/second the whole thing turns
  uniform float uFilament;      // how far the halo is torn into strands
  uniform float uFilamentScale;
  uniform float uChurn;         // the flare envelope, 0..1
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorPhoton;
  uniform vec3  uColorHalo;
  uniform vec3  uColorCool;
  uniform float uGlobalGlow;

  varying vec2 vLocal;

  ${N}

  #define TAU 6.28318530718

  void main() {
    float len = length(vLocal);
    if (len > 1.0) discard;

    // Everything below is measured in horizon radii, so every threshold in here
    // is a shape rather than a distance and the whole disc rescales for free.
    float scale = uSize / max(uHorizon, 1e-3);
    float r = len * scale;
    float ang = atan(vLocal.y, vLocal.x);

    // One pixel, in those same units. Every band in here is floored at it, or
    // the ring aliases into a dashed circle the moment the camera pulls back.
    float px = max(fwidth(r), 1e-4);

    /* ---- the shadow ---------------------------------------------------- */
    float shadow = 1.0 - smoothstep(1.0 - px, 1.0 + px, r);

    /* ---- which side is coming toward us -------------------------------- */
    // Relativistic beaming, near enough: the approaching limb is brighter, the
    // receding one dimmer. The cheapest detail there is that says this is
    // turning rather than sitting there.
    float toward = cos(ang - uBeamPhase);
    float beam = 1.0 + uBeam * toward;

    /* ---- the photon ring ----------------------------------------------- */
    // Sat right on the shadow's edge and floored at a pixel. Energy is kept as
    // the band widens (the uRingWidth / width term), so pulling the camera back
    // dims the ring rather than turning it into a fat bright donut.
    float width = max(uRingWidth, px * 1.1);
    float d = (r - 1.0 - width * 0.65) / width;
    float ring = exp(-d * d * 2.2) * (uRingWidth / width);
    // A second, much fainter ring outside it: light that went round twice. It
    // is nearly subliminal, and it is what stops the first ring reading as a
    // drawn outline.
    float d2 = (r - 1.0 - width * 3.4) / (width * 1.6);
    ring += exp(-d2 * d2 * 2.0) * 0.16 * (uRingWidth / width);

    /* ---- the lensed halo ------------------------------------------------ */
    // Wound at a differential rate: the strands nearest the hole overtake the
    // ones outside them, which is what an orbit does and what a spinning
    // texture does not.
    float turn = uTime * uSpin * TAU + uWind / (0.25 + r * 0.85);
    vec2 wound = rot2(turn) * vLocal;
    float strands = ridged(vec3(wound * uFilamentScale, uTime * 0.25 + uSeed), 4);
    strands = mix(1.0, smoothstep(0.25, 0.95, strands), uFilament);

    // Falls off outward from the ring, and is cut dead inside the shadow —
    // there is nothing in there to be lit.
    float halo = exp(-(r - 1.0) * uHaloFalloff) * smoothstep(1.0 - px, 1.0 + px * 2.0, r);
    halo *= strands;

    /* ---- put it together ------------------------------------------------ */
    float flare = 1.0 + uChurn * 0.55;
    vec3 color = uColorPhoton * ring * uRingGlow * beam * flare;
    // The halo cools with distance: hot gold at the ring, violet out at the
    // reach — the palette of the reference sheet, read radially.
    vec3 haloTint = mix(uColorHalo, uColorCool, smoothstep(1.0, scale * 0.75, r));
    color += haloTint * halo * uHalo * beam * flare;
    color *= uGlobalGlow * uFade;

    // The disc is opaque; outside it the glow carries its own coverage, so it
    // adds to the frame instead of veiling it.
    float glow = ring * uRingGlow + halo * uHalo;
    float alpha = clamp(shadow + glow * 0.3 * uFade, 0.0, 1.0) * uOpacity;
    if (alpha < 0.002) discard;

    // Premultiplied: inside the shadow the colour is zero and the alpha is one,
    // so the frame behind it is replaced by *nothing*. Straight alpha would
    // leave a dark grey disc, and a grey black hole is not a black hole.
    gl_FragColor = vec4(color * (1.0 - shadow), alpha);
  }
`;function Ia(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,premultipliedAlpha:!0,side:2,toneMapped:!1,uniforms:I({uSize:{value:3},uNudge:{value:0},uHorizon:{value:1},uRingWidth:{value:.05},uRingGlow:{value:6},uBeam:{value:.6},uBeamPhase:{value:0},uHalo:{value:1.4},uHaloFalloff:{value:1.9},uWind:{value:2.6},uSpin:{value:.35},uFilament:{value:.72},uFilamentScale:{value:2.6},uChurn:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uColorPhoton:{value:new p(1,.9,.66)},uColorHalo:{value:new p(.85,.6,1)},uColorCool:{value:new p(.3,.18,.6)}}),vertexShader:Pa,fragmentShader:Fa});return e.userData.sync=t=>{let n=w.astral,r=w.global,i=e.uniforms;i.uSize.value=t.size,i.uNudge.value=t.horizon,i.uHorizon.value=t.horizon,i.uBeamPhase.value=t.beamPhase,i.uChurn.value=t.churn,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uRingWidth.value=n.ringWidth,i.uRingGlow.value=n.ringGlow*r.glow,i.uBeam.value=n.ringBeam,i.uHalo.value=n.haloGlow*r.shaderIntensity,i.uHaloFalloff.value=n.haloFalloff,i.uWind.value=n.haloWind*r.turbulence,i.uSpin.value=n.haloSpin*r.noiseSpeed,i.uFilament.value=n.haloFilament,i.uFilamentScale.value=n.haloFilamentScale*r.noiseFrequency,i.uOpacity.value=r.opacity,i.uColorPhoton.value.copy(A(n.colorPhoton)),i.uColorHalo.value.copy(A(n.colorHalo)),i.uColorCool.value.copy(A(n.colorHaloCool))},e}var La=`
  uniform float uSize;      // half-width of the quad, metres
  uniform float uHorizon;   // radius of the shadow, metres
  uniform float uBend;      // deflection at the photon ring, x the hole's own radius
  uniform float uDrag;      // how much of it is tangential — frame dragging
  uniform float uPhase;     // which way that drag is going, radians
  uniform float uStrength;
  uniform vec2  uResolution;

  varying vec2  vLocal;
  varying float vScreenR;

  void main() {
    float len = length(vLocal);
    if (len > 1.0) discard;

    float scale = uSize / max(uHorizon, 1e-3);
    float r = len * scale;

    // Newtonian light deflection, near enough for one frame: the bend goes as
    // 1/r^2 in these units, and is held at its ring value inside, because a ray
    // that gets that close does not come back and there is nothing to warp.
    // Measured against the hole's own apparent radius, so the warp is the same
    // *shape* from ten metres and from thirty — see the vertex stage.
    float bend = uBend * vScreenR / max(r * r, 1.0);
    // Off inside the shadow — the disc there is opaque black, and warping it
    // would only chew its edge.
    bend *= smoothstep(0.92, 1.25, r);
    // ... and off at the quad's border, or the proxy prints its own outline.
    float mask = 1.0 - smoothstep(0.55, 1.0, len);
    if (mask < 0.004) discard;

    vec2 dir = vLocal / max(len, 1e-4);
    // Frame dragging: space near a turning hole is wound round with it, so the
    // warp is not purely radial. Small, and the reason the distortion reads as
    // belonging to something that rotates.
    vec2 tang = vec2(-dir.y, dir.x) * uDrag * cos(uPhase);
    vec2 offset = normalize(-dir + tang);

    // The post pass adds this to a *UV*, and UV space is not square. Scaling x
    // by the inverse aspect is what makes the deflection an equal number of
    // pixels on both axes — without it the lens is an ellipse on a wide window.
    float aspect = max(uResolution.x, 1.0) / max(uResolution.y, 1.0);
    offset.x /= aspect;

    gl_FragColor = vec4(offset * 0.5 + 0.5, bend * uStrength, mask);
  }
`;function Ra(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:I({uSize:{value:6},uNudge:{value:0},uHorizon:{value:1},uBend:{value:5},uDrag:{value:.35},uPhase:{value:0},uStrength:{value:1}}),vertexShader:Pa,fragmentShader:La});return e.userData.sync=t=>{let n=w.astral,r=w.global,i=e.uniforms;i.uSize.value=t.size,i.uNudge.value=0,i.uHorizon.value=t.horizon,i.uPhase.value=t.phase,i.uBend.value=n.lensBend/Math.max(w.post.distortion,1e-4)*r.distortion,i.uDrag.value=n.lensDrag,i.uStrength.value=t.strength},e}var za=`
  varying vec3 vWorld;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Ba=`
  uniform float uTime;
  uniform vec3  uCentre;       // world, the middle of the hole
  uniform float uRadius;       // how far the gas reaches, metres
  uniform float uHole;         // the shadow's radius, metres — what eats the gas
  uniform float uSteps;
  uniform float uDensity;
  uniform float uAbsorb;
  uniform float uEmissive;
  uniform float uScale;
  uniform float uDetail;
  uniform float uFilament;
  uniform float uThreshold;
  uniform float uCavity;       // the clear eye around the hole, x radius
  uniform float uEdge;         // where the outer wall starts to soften
  uniform float uFlatten;      // <1 squashes the cloud into a disc
  uniform float uArms;
  uniform float uArmSharp;
  uniform float uArmWeight;
  uniform float uWind;         // differential winding — the spiral
  uniform float uTwist;        // extra turn with height
  uniform float uSpin;         // revolutions/second of the whole field
  uniform float uRise;
  uniform float uSpikes;
  uniform float uSpikeSharp;
  uniform float uSpikeReach;
  uniform float uSpikeGlow;
  uniform float uHeatFalloff;
  uniform float uBeam;         // doppler beaming
  uniform float uChurn;        // the flare envelope, 0..1
  uniform float uDrain;        // 0..1, the cloud being pulled into the hole
  uniform float uSeed;
  uniform float uFade;
  uniform float uOpacity;
  uniform vec3  uColorEdge;
  uniform vec3  uColorBody;
  uniform vec3  uColorHot;
  uniform vec3  uColorCore;

  uniform vec2  uResolution;
  uniform sampler2D uSceneDepth;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying vec3 vWorld;

  ${N}
  ${P}

  #define MAX_STEPS 72
  #define TAU 6.28318530718
  // The proxy is a polyhedron and the field can wander a little past uRadius, so
  // the analytic bound is generous. Cheap: empty span costs one profile test.
  #define REACH_MARGIN 1.14

  /**
   * Where this point sits in the cloud.
   *
   * rn — distance from the middle in *oblate* units, 1 at the outer wall
   * bearing — its angle in the frame the gas is turning in, which is what makes
   *   a plain angular ripple come out as a spiral
   * up — how far off the disc plane it is, 0..1
   */
  float shellProfile(vec3 q, out float rn, out float bearing, out float up) {
    float squash = max(uFlatten, 0.05);
    vec3 qf = vec3(q.x, q.y / squash, q.z);
    rn = length(qf) / max(uRadius, 1e-3);
    // The *true* distance as well, because the eye below has to be a sphere
    // even though the envelope is a disc.
    float sphereN = length(q) / max(uRadius, 1e-3);
    up = clamp(abs(q.y) / max(uRadius * squash, 1e-3), 0.0, 1.0);

    // Draining pulls the outer wall in toward the eye rather than fading the
    // cloud where it hangs: the gas goes *down the hole*, it does not evaporate.
    float outer = mix(1.0, uCavity * 1.3, uDrain);
    float wall = 1.0 - smoothstep(outer * uEdge, outer, rn);
    // The eye, and it is the one part of this shape that is a **sphere** rather
    // than a disc. Two things force that, and both of them are about the one
    // surface in the frame that has to stay solid black.
    //
    // Measured in the oblate metric, the void is squashed to uFlatten of its
    // width — so directly above and below the hole the gas comes in to within
    // half a metre of it, and every ray that grazes the top or the bottom of the
    // shadow picks some of it up. The march stops at the sphere, so that gas can
    // only ever be drawn *in front of* the shadow, and it is doppler-beamed like
    // all the rest of it, so it lights one side and leaves the other black. What
    // that draws is a bright vertical bar straight down the middle of the hole,
    // which reads as a rendering fault rather than as anything physical.
    //
    // The inner edge is also floored strictly outside the shadow whatever the
    // editor is set to, and the ramp out of it is *long*, because a short one
    // draws a hard circle around the hole and the whole thing reads as a target
    // painted on the sky.
    float holeN = uHole / max(uRadius, 1e-3);
    float inner = max(uCavity * 0.55, holeN * 1.25);
    float eye = smoothstep(inner, max(uCavity * 1.15, inner + 0.06), sphereN);

    // The shear that makes the arms spiral. Note the constant under uWind: it
    // is what stops the winding rate blowing up toward the middle. Drop it and
    // the arms wrap several times inside the inner third of the cloud, which
    // resolves on screen as *concentric rings* — a vinyl record, not a galaxy.
    float turn = uTime * uSpin * TAU + uWind / (0.45 + rn * 1.2)
               + uTwist * (q.y / max(uRadius, 1e-3));
    bearing = atan(q.z, q.x) - turn;

    return wall * eye;
  }

  /** Density, heat and orbital direction at a world point. */
  void sampleGas(vec3 p, out float d, out float heat, out vec3 orbit) {
    d = 0.0;
    heat = 0.0;
    orbit = vec3(0.0, 0.0, 1.0);

    vec3 q = p - uCentre;
    float rn, bearing, up;
    float shell = shellProfile(q, rn, bearing, up);
    if (shell <= 0.002) return;

    // How far this parcel is from the rotation axis, 0 on it.
    //
    // **Every angular term below is singular there** — the bearing, the arms,
    // the spears and the orbital direction are all built on atan(q.z, q.x),
    // which is undefined on the axis and swings through a full turn in the
    // millimetres either side of it. Left alone, all three alias into a
    // dead-straight bright column standing on the hole, which is the single
    // most artificial thing this ability can draw: it is exactly vertical, it
    // is exactly centred, and it cuts through the one surface in the frame
    // that has to stay solid black. Every one of them is faded out here
    // instead, and each fade is also simply true — a parcel on the axis is not
    // in an arm, is not on a ray, and is not going round anything.
    float axis = smoothstep(0.0, 0.22, length(q.xz) / max(uRadius, 1e-3));

    // The sampling frame turns with the gas, so the structure is carried round
    // rather than the cloud sliding through a field pinned to the world. It has
    // to be the *same* turn the arms were measured in, twist included, or the
    // clouds and the arms wind at different rates and neither reads.
    float turn = uTime * uSpin * TAU + uWind / (0.45 + rn * 1.2)
               + uTwist * (q.y / max(uRadius, 1e-3));
    vec2 xz = rot2(turn) * q.xz;

    vec3 np = vec3(xz * uScale, q.y * uScale * 1.35 - uTime * uRise + uSeed);
    float cloud = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 3; i++) {
      cloud += amp * snoise(np);
      np = np * 2.11 + vec3(17.3, 5.9, 23.7);
      amp *= 0.5;
    }
    cloud = cloud * 0.5 + 0.5;

    // Ridged detail. Gas thrown out of something is filament and void, never a
    // uniform haze, and this is the octave that carries the violence.
    float fil = 1.0 - abs(snoise(vec3(xz, q.y * 0.7) * uScale * uDetail + uSeed * 3.0));
    float n = mix(cloud, fil, uFilament);

    // The arms, gating the density. Evaluated in the rotating frame, so the
    // radial shear in that frame bends them into spirals.
    //
    // Toward the axis the gate is faded to the value it *averages*, not to 1.
    // Fading it to 1 is the obvious thing and it is wrong: the gate is at most
    // 1, so an axis exempted from it sits permanently at the arms' peak while
    // everything around it oscillates — which draws a pale column standing on
    // the hole. Fading to the mean makes the axis unremarkable, which is the
    // whole point of a fade whose only job is to remove a singularity.
    float armGate = pow(0.5 + 0.5 * cos(bearing * uArms), uArmSharp);
    float armMean = 1.0 / (1.0 + uArmSharp);
    float arms = mix(armMean, armGate, axis);
    n *= mix(1.0, arms, uArmWeight);

    // Carved rather than faded: below the threshold there is simply no gas.
    float carved = smoothstep(uThreshold, 1.0, n);

    /* ---- the golden spears ---- */
    // Measured on the *unwound* bearing, and that is the whole trick. The arms
    // above are wound by a rate that varies with radius, which is what curls
    // them into spirals; a spear that followed the same frame would curl with
    // them and stop being a spear. Turned slowly and rigidly instead, these
    // stay straight, and straight is what makes them read as ejecta seen
    // end-on rather than as more swirl.
    float raw = atan(q.z, q.x) - uTime * uSpin * TAU * 0.35 + uSeed;
    float ray = pow(abs(cos(raw * uSpikes * 0.5)), uSpikeSharp);
    ray *= 1.0 - smoothstep(uSpikeReach * 0.25, uSpikeReach, rn);
    // Strongest in the disc plane, because they are thrown along the equator.
    ray *= (1.0 - up * 0.8) * axis;

    // The spears are *gas*, not a tint on it: they thicken the cloud where they
    // run, which is what stops them reading as a lens flare pasted over it.
    d = (carved + ray * uSpikeGlow * 0.8) * shell * uDensity * (1.0 + uChurn * 0.5);

    /* ---- how hot it is ---- */
    // Radius sets the ceiling; *density* decides how much of it this parcel
    // gets. The density term is the important half: without it every wisp near
    // the middle is gold and the whole cloud comes out as one cream disc. With
    // it the gold lives in the dense cores and the thin gas stays violet, which
    // is the reference sheet's entire colour structure.
    float radial = pow(1.0 - clamp(rn, 0.0, 1.0), uHeatFalloff);
    heat = radial * (0.18 + 0.82 * clamp(carved * 1.6, 0.0, 1.0));
    heat = clamp(heat + ray * uSpikeGlow, 0.0, 2.0);

    // Which way this parcel is travelling: a circular orbit about the vertical.
    //
    // Faded out around the axis on a much wider radius than everything else,
    // and for a different reason. The others are singular *at* the axis; this
    // one **flips sign across** it, and most of the light on any ray comes from
    // the dense gas nearest the hole — so the flip happens over the angular
    // width of that small region and the beaming draws a hard vertical edge
    // splitting the blast in half rather than the soft left-bright/right-dim
    // gradient it is supposed to. Confining it to the thin outer gas, where the
    // two limbs are genuinely separated on screen, gives the read without the
    // seam.
    float beamFade = smoothstep(0.15, 0.62, length(q.xz) / max(uRadius, 1e-3));
    orbit = normalize(vec3(-q.z, 0.0, q.x) + vec3(1e-5)) * beamFade;
  }

  /**
   * The ray's entry and exit through a sphere. Returns false when it misses, and
   * is correct with the camera inside.
   */
  bool sphereSpan(vec3 ro, vec3 rd, vec3 ce, float rad, out float t0, out float t1) {
    vec3 oc = ro - ce;
    float b = dot(oc, rd);
    float c = dot(oc, oc) - rad * rad;
    float disc = b * b - c;
    if (disc < 0.0) return false;
    float s = sqrt(disc);
    t0 = -b - s;
    t1 = -b + s;
    return t1 > 0.0;
  }

  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorld - cameraPosition);

    float ta, tb;
    if (!sphereSpan(ro, rd, uCentre, uRadius * REACH_MARGIN, ta, tb)) discard;
    float t0 = max(ta, 0.0);
    float t1 = tb;

    /* ---- the hole eats whatever is behind it ---- */
    // Analytic rather than a depth test, because the horizon is a transparent
    // billboard with no depth of its own. Stopping the march at the shadow is
    // what makes gas pass in *front* of the hole and vanish behind it.
    float h0, h1;
    if (sphereSpan(ro, rd, uCentre, uHole, h0, h1)) {
      if (h0 <= 0.0) discard;   // the camera is inside the horizon
      t1 = min(t1, h0);
    }

    /* ---- and the opaque scene clips it like anything else ---- */
    // Third row of the view matrix is the camera's basis Z in world space; the
    // prepass stores a *view* depth, so it has to be divided by the cosine
    // between the ray and that axis to become a distance along this ray.
    vec3 camFwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    float packed = unpackRGBAToDepth(texture2D(uSceneDepth, screenUV));
    float sceneViewZ = perspectiveDepthToViewZ(packed, uCameraNear, uCameraFar);
    float sceneT = (-sceneViewZ) / max(dot(rd, camFwd), 1e-4);
    t1 = min(t1, sceneT);
    if (t1 <= t0) discard;

    float steps = clamp(uSteps, 6.0, float(MAX_STEPS));
    float dt = (t1 - t0) / steps;
    // Jittered start. Without it the march bands into visible shells, and that
    // banding is the single most obvious tell that a volume is stepped.
    float jitter = hash13(vec3(gl_FragCoord.xy, uTime * 60.0));
    float t = t0 + dt * jitter;

    vec3 acc = vec3(0.0);
    float trans = 1.0;

    for (int i = 0; i < MAX_STEPS; i++) {
      if (float(i) >= steps || trans < 0.012) break;

      vec3 p = ro + rd * t;
      float d, heat;
      vec3 orbit;
      sampleGas(p, d, heat, orbit);

      if (d > 0.002) {
        // Doppler beaming: the limb sweeping toward the camera is brighter than
        // the limb sweeping away. It is the term that says *fast*.
        float beam = 1.0 + uBeam * dot(orbit, -rd);

        vec3 col = mix(uColorEdge, uColorBody, smoothstep(0.0, 0.30, heat));
        col = mix(col, uColorHot, smoothstep(0.38, 0.88, heat));
        // White is reserved for the very hottest cores. Widen this and the
        // middle of the blast blows out into a cream disc with no hue left in
        // it to correct.
        col = mix(col, uColorCore, smoothstep(1.0, 1.75, heat));

        // The floor matters as much as the peak: at a lower one the coldest gas
        // contributes almost nothing but still carries its alpha, so the outer
        // cloud stops being violet and becomes a ring of black smoke around the
        // blast — occlusion with no light in it.
        float emit = uEmissive * (0.32 + heat * heat * 2.4) * max(beam, 0.05);

        float a = 1.0 - exp(-d * uAbsorb * dt);
        acc += col * emit * a * trans;
        trans *= 1.0 - a;
      }

      t += dt;
    }

    float alpha = (1.0 - trans) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    acc *= uGlobalGlow * uFade;
    // Premultiplied: acc is already weighted by its own alpha, so thick gas
    // occludes the stage while thin gas adds to it. A purely additive volume
    // could never veil the character standing in the blast.
    gl_FragColor = vec4(acc, alpha);
  }
`;function Va(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,premultipliedAlpha:!0,side:1,toneMapped:!1,uniforms:I({uCentre:{value:new h},uRadius:{value:7},uHole:{value:1},uSteps:{value:34},uDensity:{value:3.4},uAbsorb:{value:1.1},uEmissive:{value:1.6},uScale:{value:.4},uDetail:{value:2.4},uFilament:{value:.6},uThreshold:{value:.46},uCavity:{value:.22},uEdge:{value:.55},uFlatten:{value:.6},uArms:{value:3},uArmSharp:{value:1.6},uArmWeight:{value:.7},uWind:{value:2.2},uTwist:{value:1.4},uSpin:{value:.22},uRise:{value:.4},uSpikes:{value:9},uSpikeSharp:{value:7},uSpikeReach:{value:.9},uSpikeGlow:{value:.85},uHeatFalloff:{value:2.2},uBeam:{value:.45},uChurn:{value:0},uDrain:{value:0},uSeed:{value:0},uFade:{value:1},uOpacity:{value:1},uColorEdge:{value:new p(.16,.08,.34)},uColorBody:{value:new p(.55,.26,.92)},uColorHot:{value:new p(1,.68,.24)},uColorCore:{value:new p(1,.96,.82)}}),vertexShader:za,fragmentShader:Ba});return e.userData.sync=t=>{let n=w.astral,r=w.global,i=e.uniforms;i.uCentre.value.copy(t.centre),i.uRadius.value=t.radius,i.uHole.value=t.hole,i.uCavity.value=t.cavity,i.uChurn.value=t.churn,i.uDrain.value=t.drain,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uSteps.value=Math.round(n.nebulaSteps),i.uDensity.value=n.nebulaDensity*r.shaderIntensity,i.uAbsorb.value=n.nebulaAbsorb,i.uEmissive.value=n.nebulaGlow*.75*r.glow,i.uScale.value=n.nebulaScale*r.noiseFrequency,i.uDetail.value=n.nebulaDetail,i.uFilament.value=n.nebulaFilament,i.uThreshold.value=n.nebulaThreshold,i.uEdge.value=n.nebulaEdge,i.uFlatten.value=n.nebulaFlatten,i.uArms.value=Math.round(n.nebulaArms),i.uArmSharp.value=n.nebulaArmSharp,i.uArmWeight.value=n.nebulaArmWeight,i.uWind.value=n.nebulaWind*r.turbulence,i.uTwist.value=n.nebulaTwist*r.turbulence,i.uSpin.value=n.nebulaSpin*r.noiseSpeed,i.uRise.value=n.nebulaRise*r.noiseSpeed,i.uSpikes.value=Math.round(n.nebulaSpikes),i.uSpikeSharp.value=n.nebulaSpikeSharp,i.uSpikeReach.value=n.nebulaSpikeReach,i.uSpikeGlow.value=n.nebulaSpikeGlow*.79,i.uHeatFalloff.value=n.nebulaHeatFalloff,i.uBeam.value=n.nebulaBeam,i.uOpacity.value=n.nebulaOpacity*r.opacity,i.uColorEdge.value.copy(A(n.colorNebulaEdge)),i.uColorBody.value.copy(A(n.colorNebulaBody)),i.uColorHot.value.copy(A(n.colorNebulaHot)),i.uColorCore.value.copy(A(n.colorNebulaCore))},e}var Ha=`
  uniform float uReach;    // radius of the outermost vertex, metres
  uniform float uFront;    // where the wavefront is, metres
  uniform float uWidth;    // depth of the wave packet, metres
  uniform float uLift;     // how far the crest stands off the floor, metres

  varying vec2  vLocal;    // metres from the centre, on the floor
  varying float vPacket;   // how far up the crest this vertex is, 0..1

  void main() {
    // RingGeometry is authored in the XY plane and the mesh is laid flat, so
    // the local frame is (x, z) once it is on the floor and local +Z is up.
    vec2 plane = position.xy * uReach;
    float r = length(plane);

    float d = r - uFront;
    float w = max(uWidth, 0.05);
    float packet = exp(-(d * d) / (w * w));

    vLocal = plane;
    vPacket = packet;

    vec3 scaled = vec3(plane, packet * uLift);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(scaled, 1.0);
  }
`,Ua=`
  uniform float uTime;
  uniform float uFront;
  uniform float uWidth;
  uniform float uWobble;      // how far the front wanders off a circle, metres
  uniform float uWobbleScale;
  uniform float uSpokes;      // filaments streaming through the band
  uniform float uSpokeSharp;
  uniform float uSpokeDrift;  // how fast they slide round it
  uniform float uEdge;        // brightness of the hot leading line
  uniform float uTrail;       // the wash left behind the wave
  uniform float uGrain;
  uniform float uGrainScale;
  uniform float uGlow;
  uniform float uFade;
  uniform float uOpacity;
  uniform float uSeed;
  uniform vec3  uColorHot;
  uniform vec3  uColorBody;
  uniform vec3  uColorCool;
  uniform float uShaderIntensity;
  uniform float uGlobalGlow;

  varying vec2  vLocal;
  varying float vPacket;

  ${N}
  ${P}

  void main() {
    float r = length(vLocal);
    if (r < 0.001) discard;

    vec2 dir = vLocal / r;
    float ang = atan(dir.y, dir.x);

    // How much floor one pixel covers here. Everything fine is faded out as it
    // outgrows its own features, and the band is floored at it.
    float footprint = max(fwidth(vLocal.x), fwidth(vLocal.y));
    float detail = 1.0 - smoothstep(0.02, 0.16, footprint);

    // A blast wave rolls faster over some ground than others.
    float wobble = snoise(vec3(dir * uWobbleScale, uSeed)) * uWobble;
    float d = r - (uFront + wobble * detail);

    float want = max(uWidth, 0.05);
    float w = max(want, footprint * 1.5);
    float window = exp(-(d * d) / (w * w));
    // Energy kept as the band is widened for the far arc, rather than a thin
    // line quietly turning into a fat pale one.
    window *= want / w;
    if (window < 0.004) discard;

    /* ---- the filaments streaming through the packet ---- */
    // Two noises, and it takes both. The phase one slides the teeth around,
    // but a phase shift of a couple of radians is a tenth of a period when
    // there are thirty of them, so on its own it leaves the ring visibly
    // regular — a cog stamped on the floor. The gain one kills some filaments
    // outright and doubles others, which is what actually breaks the rhythm: a
    // real front is torn where the ground gave way and smooth where it did not.
    float drift = uTime * uSpokeDrift + uSeed * 4.0;
    float spokeNoise = snoise(vec3(dir * 3.4, uTime * 0.6 + uSeed)) * 1.8;
    float spokeGain = 0.2 + 1.5 * snoise01(vec3(dir * 6.5, uSeed * 3.0));
    float spokes = pow(0.5 + 0.5 * cos(ang * uSpokes + drift + spokeNoise), uSpokeSharp);
    spokes = mix(1.0, 0.25 + spokes * spokeGain * 1.6, detail);

    /* ---- the hot line at the very front ---- */
    float lead = exp(-pow((d - w * 0.4) / (w * 0.32), 2.0)) * uEdge * detail;

    /* ---- and the wash it leaves behind ---- */
    // Decaying, and it has to be: a smoothstep here saturates and then *stays*
    // saturated all the way to the middle, which covers the whole footprint in
    // a flat violet film — and from a low camera that film reads as a
    // translucent dome standing over the arena. An exponential dies behind the
    // front instead, which is what a wake does.
    float behind = d < 0.0 ? uTrail * exp(d / max(uWidth * 2.5, 0.05)) : 0.0;
    float grain = snoise01(vec3(vLocal * uGrainScale, uSeed * 7.0));
    behind *= mix(1.0, 0.4 + grain * 1.2, uGrain * detail);

    float body = window * spokes;
    float energy = body + lead + behind;
    if (energy < 0.003) discard;

    // Hot on the crest, violet through the body, indigo in the wash: a wave
    // that cools as it passes, which is the read that says it carried energy.
    vec3 color = mix(uColorCool, uColorBody, clamp(body * 1.6, 0.0, 1.0));
    // Only the leading line goes white. The crest carries a hint of it so the
    // lifted curtain reads as hotter than the wake, but push that term and the
    // whole lip blows out into a bright cog stamped on the floor.
    color = mix(color, uColorHot, clamp(lead + vPacket * 0.12, 0.0, 1.0));
    color *= uGlow * uShaderIntensity * uGlobalGlow * uFade;

    float alpha = clamp(energy * 0.9, 0.0, 1.0) * uFade * uOpacity;
    if (alpha < 0.004) discard;

    // Premultiplied, so the ring adds light to the stone rather than painting a
    // flat wash over it — the floor's own grain has to stay visible through it.
    gl_FragColor = vec4(color * energy, alpha);
  }
`;function Wa(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:1,premultipliedAlpha:!0,side:2,toneMapped:!1,uniforms:I({uReach:{value:12},uFront:{value:0},uWidth:{value:.9},uLift:{value:.45},uWobble:{value:.5},uWobbleScale:{value:2.6},uSpokes:{value:26},uSpokeSharp:{value:2.4},uSpokeDrift:{value:.8},uEdge:{value:1.3},uTrail:{value:.22},uGrain:{value:.6},uGrainScale:{value:1.6},uGlow:{value:2.2},uFade:{value:1},uOpacity:{value:1},uSeed:{value:0},uColorHot:{value:new p(1,.93,.78)},uColorBody:{value:new p(.68,.36,1)},uColorCool:{value:new p(.18,.08,.4)}}),vertexShader:Ha,fragmentShader:Ua});return e.userData.sync=t=>{let n=w.astral,r=w.global,i=e.uniforms;i.uReach.value=t.reach,i.uFront.value=t.front,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uWidth.value=n.shockWidth,i.uLift.value=n.shockLift,i.uWobble.value=n.shockWobble*r.noiseStrength,i.uWobbleScale.value=n.shockWobbleScale*r.noiseFrequency,i.uSpokes.value=Math.round(n.shockSpokes),i.uSpokeSharp.value=n.shockSpokeSharp,i.uSpokeDrift.value=n.shockSpokeDrift*r.noiseSpeed,i.uEdge.value=n.shockEdge,i.uTrail.value=n.shockTrail,i.uGrain.value=n.shockGrain,i.uGrainScale.value=n.shockGrainScale*r.noiseFrequency,i.uGlow.value=n.shockGlow*r.glow,i.uOpacity.value=n.shockOpacity*r.opacity,i.uColorHot.value.copy(A(n.colorShockHot)),i.uColorBody.value.copy(A(n.colorShockBody)),i.uColorCool.value.copy(A(n.colorShockCool))},e}var Ga=`
  uniform float uReach;

  varying vec2 vLocal;

  void main() {
    vec2 plane = position.xy * uReach;
    vLocal = plane;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(plane, 0.0, 1.0);
  }
`,Ka=`
  uniform float uTime;
  uniform float uFront;
  uniform float uWidth;
  uniform float uRipples;
  uniform float uStrength;
  uniform float uChop;
  uniform float uChopScale;
  uniform float uShaderIntensity;

  varying vec2 vLocal;

  ${N}

  void main() {
    float r = length(vLocal);
    if (r < 0.001) discard;

    vec2 dir = vLocal / r;
    float chop = snoise(vec3(dir * uChopScale, uTime * 0.35)) * uChop;
    float d = r - (uFront + chop);

    float window = exp(-(d * d) / max(0.02, uWidth * uWidth));
    if (window < 0.004) discard;
    float bands = sin(d * uRipples - uTime * 7.0);

    // The outward direction in world space, rotated into view space and read as
    // a screen direction: this is what makes the warp stretch *away* from the
    // blast instead of shimmering in place. The z is negated because the mesh
    // is laid flat by a -90 degree turn about X, which sends local +Y to world
    // -Z — get that sign wrong and half the ring shoves the frame inward.
    vec3 outward = normalize(vec3(vLocal.x, 0.0, -vLocal.y));
    vec2 screenDir = (viewMatrix * vec4(outward, 0.0)).xy;
    float len = length(screenDir);
    screenDir = len > 1e-4 ? screenDir / len : vec2(0.0, 1.0);

    gl_FragColor = vec4(screenDir * bands * 0.5 + 0.5, uStrength * uShaderIntensity * window, window);
  }
`;function qa(){let e=new f({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:I({uReach:{value:12},uFront:{value:0},uWidth:{value:1.1},uRipples:{value:6},uStrength:{value:1},uChop:{value:.4},uChopScale:{value:2.6}}),vertexShader:Ga,fragmentShader:Ka});return e.userData.sync=t=>{let n=w.astral,r=w.global,i=e.uniforms;i.uReach.value=t.reach,i.uFront.value=t.front,i.uWidth.value=n.warpWidth,i.uRipples.value=n.warpRipples,i.uChop.value=n.warpChop*r.noiseStrength,i.uChopScale.value=n.warpChopScale*r.noiseFrequency,i.uStrength.value=t.strength*n.warpStrength*r.distortion},e}function Ja(e){let t=new oe({color:16777215,roughness:.34,metalness:.2,flatShading:!0,side:2}),n={uTime:F.uTime,uColorBody:{value:new p},uColorFacet:{value:new p},uColorRim:{value:new p},uColorVein:{value:new p},uColorHot:{value:new p},uFresnel:{value:1.6},uFresnelPower:{value:2.4},uVein:{value:1.4},uVeinScale:{value:6.5},uVeinSharp:{value:3.2},uGlint:{value:1.1},uGlintScale:{value:26},uHeatGlow:{value:4.5},uGlow:{value:1},uCore:{value:new h},uCoreGlow:{value:1.4},uCoreRadius:{value:6},uColorCore:{value:new p}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
         attribute float aSeed;
         attribute float aHeat;
         varying vec3  vShardLocal;
         varying vec3  vShardWorld;
         varying float vShardSeed;
         varying float vShardHeat;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         vShardLocal = transformed;
         vShardSeed = aSeed;
         vShardHeat = aHeat;
         #ifdef USE_INSTANCING
           vShardWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
         #else
           vShardWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
         #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         uniform float uTime;
         uniform vec3  uColorBody;
         uniform vec3  uColorFacet;
         uniform vec3  uColorRim;
         uniform vec3  uColorVein;
         uniform vec3  uColorHot;
         uniform float uFresnel;
         uniform float uFresnelPower;
         uniform float uVein;
         uniform float uVeinScale;
         uniform float uVeinSharp;
         uniform float uGlint;
         uniform float uGlintScale;
         uniform float uHeatGlow;
         uniform float uGlow;
         uniform vec3  uCore;
         uniform float uCoreGlow;
         uniform float uCoreRadius;
         uniform vec3  uColorCore;
         varying vec3  vShardLocal;
         varying vec3  vShardWorld;
         varying float vShardSeed;
         varying float vShardHeat;
         ${N}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           vec3  N   = normalize(normal);
           float ndv = clamp(dot(N, normalize(vViewPosition)), 0.0, 1.0);
           float rim = pow(1.0 - ndv, uFresnelPower);
           float heat = clamp(vShardHeat, 0.0, 1.0);

           /* --- the body ------------------------------------------------- */
           // Facets turned toward the camera are lifted a little so the shape
           // reads as a bundle of planes rather than one black mass.
           vec3 body = mix(uColorBody, uColorFacet, ndv * 0.75);
           diffuseColor.rgb *= body;

           /* --- the flaws the void runs in -------------------------------- */
           // Local space, so the veins belong to this shard and turn with it
           // instead of it sliding through a field pinned to the world.
           vec3  vp    = vShardLocal * uVeinScale + vShardSeed * 31.0;
           float vein  = pow(clamp(ridged(vp, 4), 0.0, 1.0), uVeinSharp);
           // Nothing until the shard is deep enough in the well to be strained.
           float strain = smoothstep(0.05, 0.75, heat);

           /* --- pinpoint glints on the facets ----------------------------- */
           float sp = snoise(vShardWorld * uGlintScale + vShardSeed * 19.0);
           sp = pow(clamp(sp, 0.0, 1.0), 16.0) * smoothstep(0.0, 0.6, rim + 0.2);

           /* --- lit by the thing that is eating it ------------------------ */
           vec3  toCore = uCore - vShardWorld;
           float reach  = 1.0 - smoothstep(0.0, max(uCoreRadius, 0.05), length(toCore));
           float facing = clamp(dot(N, normalize(toCore + 1e-4)), 0.0, 1.0);
           float coreLit = reach * reach * (0.3 + 0.7 * facing);

           /* --- everything that emits -------------------------------------- */
           vec3 glow = uColorRim * rim * uFresnel;
           glow += uColorVein * vein * strain * uVein;
           glow += uColorRim * sp * uGlint;
           glow += uColorCore * coreLit * uCoreGlow;
           // The last beat before it is swallowed: the flaws stop being flaws
           // and the whole shard goes incandescent.
           glow += uColorHot * pow(heat, 3.0) * uHeatGlow;
           glow *= uGlow;

           // Soft ceiling. Every term above peaks at a grazing angle and they
           // stack; without a rolloff a facet on the silhouette sums past ten
           // and the shard is a white blob wearing the bloom pass.
           glow /= 1.0 + glow * 0.3;

           totalEmissiveRadiance += glow;
         }`)}),t.userData.uniforms=n,t.userData.sync=()=>{let e=w.astral,r=w.global;n.uColorBody.value.copy(A(e.colorShardBody)),n.uColorFacet.value.copy(A(e.colorShardFacet)),n.uColorRim.value.copy(A(e.colorShardRim)),n.uColorVein.value.copy(A(e.colorShardVein)),n.uColorHot.value.copy(A(e.colorShardHot)),n.uColorCore.value.copy(A(e.colorPhoton)),n.uFresnel.value=e.shardFresnel*r.fresnel,n.uFresnelPower.value=e.shardFresnelPower,n.uVein.value=e.shardVein*r.shaderIntensity,n.uVeinScale.value=e.shardVeinScale*r.noiseFrequency,n.uVeinSharp.value=e.shardVeinSharp,n.uGlint.value=e.shardGlint*r.shaderIntensity,n.uGlintScale.value=e.shardGlintScale,n.uHeatGlow.value=e.shardHeatGlow,n.uCoreGlow.value=e.shardCoreBleed,n.uCoreRadius.value=e.shardCoreRadius,n.uGlow.value=r.glow,t.roughness=e.shardRoughness,t.metalness=e.shardMetalness,t.envMapIntensity=e.shardEnvIntensity},t.userData.sync(),t}var Ya=Math.PI*2,Xa=168,Za=48,Qa=40,$a=28,eo=2,to=28,no=8,ro=.55,io=4,X={},ao=new h,oo=new h,Z=new h,so=new h,co=new _;function lo(e){return T((Math.sin(e)+Math.sin(e*1.6180339887+2.4)*.9)/1.9*.5+.5)}var uo=class extends je{constructor(e){super(`astral`,e)}get handlesOwnHits(){return!0}get instanceCount(){let e=0;for(let t of this.shardMeshes)e+=t.count;return e}createShaders(){let e=this.ctx.environment;this.horizonGeometry=new C(1,1),this.horizonMaterial=Ia(),this.horizon=new s(this.horizonGeometry,this.horizonMaterial),this.horizon.name=`VoidHorizon`,this.horizon.layers.set(j.VFX),this.horizon.renderOrder=11,this.horizon.frustumCulled=!1,this.horizon.visible=!1,this.group.add(this.horizon),this.lensGeometry=new C(1,1),this.lensMaterial=Ra(),this.lens=new s(this.lensGeometry,this.lensMaterial),this.lens.name=`VoidLens`,this.lens.layers.set(j.DISTORTION),this.lens.frustumCulled=!1,this.lens.visible=!1,this.group.add(this.lens),this.nebulaGeometry=new u(1,Qa,$a),this.nebulaMaterial=Va(),this.nebula=new s(this.nebulaGeometry,this.nebulaMaterial),this.nebula.name=`AstralNebula`,this.nebula.layers.set(j.VFX),this.nebula.renderOrder=12,this.nebula.frustumCulled=!1,this.nebula.visible=!1,this.group.add(this.nebula),this.ringGeometry=new m(0,1,Xa,Za),this.ringMaterial=Wa(),this.ring=new s(this.ringGeometry,this.ringMaterial),this.ring.name=`CosmicShock`,this.ring.rotation.x=-Math.PI/2,this.ring.layers.set(j.VFX),this.ring.renderOrder=6,this.ring.frustumCulled=!1,this.ring.visible=!1,this.group.add(this.ring),this.warpMaterial=qa(),this.warp=new s(this.ringGeometry,this.warpMaterial),this.warp.name=`CosmicShockWarp`,this.warp.rotation.x=-Math.PI/2,this.warp.layers.set(j.DISTORTION),this.warp.frustumCulled=!1,this.warp.visible=!1,this.group.add(this.warp),this.shardMaterial=Ja(e),this.shardMeshes=[],this.shardHeat=[];for(let e=0;e<eo;e++){let t=e===0?$e({seed:3.1+e,sides:5,taper:.06,roughness:.55,bend:.3}):et(11+e,6);t.translate(0,-.5,0);let n=new S(new Float32Array(to),1),r=new S(new Float32Array(to),1);for(let e=0;e<to;e++)n.array[e]=Math.random()*10;t.setAttribute(`aSeed`,n),t.setAttribute(`aHeat`,r);let i=new v(t,this.shardMaterial,to);i.castShadow=!0,i.receiveShadow=!1,i.frustumCulled=!1,i.count=0,i.layers.set(j.WORLD),i.renderOrder=2,this.group.add(i),this.shardMeshes.push(i),this.shardHeat.push(r)}this.shards=[];for(let e=0;e<eo*to;e++)this.shards.push({bearing:0,lift:0,reach:1,delay:0,life:1,size:1,aspect:1,sense:1,tumbleX:0,tumbleY:0,tumbleZ:0,phase:0});this._seed=0,this._bloomTime=0,this._blasted=!1,this._closed=!1,this._shrink=1,this._markDistance=0,this._churnPhase=0,this._churnRaw=0,this._churn=0,this._beamPhase=0,this._shockFront=0,this._grips=[];for(let e=0;e<no;e++)this._grips.push({dummy:null,time:0,eaten:0,marked:!1});this._gripCount=0,this._found=[],this._force={impulse:0,lift:0,spin:0},this._flow={cx:0,cy:0,cz:0,sx:0,sy:0,sz:0,core:1,well:1,pull:0,swirl:0,wx:0,wy:0,wz:0},this._field=(e,t,n,r)=>this._sampleFlow(e,t,n,r),this._horizonState={size:1,horizon:1,beamPhase:0,churn:0,fade:1,seed:0},this._lensState={size:1,horizon:1,phase:0,strength:0},this._nebulaState={centre:new h,radius:1,hole:1,cavity:.2,churn:0,drain:0,fade:1,seed:0},this._ringState={reach:1,front:0,fade:1,seed:0},this._warpState={reach:1,front:0,strength:0}}createParticles(){let e=this.ctx.particles;this.stardust=e.get(`astral.stardust`,{capacity:5e3,shape:L.SOFT,additive:!0,swirl:!0,softFade:.3}),this.stardust.uniforms.uDrag.value=.4,this.stardust.uniforms.uEndSize.value=.15,this.stardust.uniforms.uSizeIn.value=.05,this.stardust.uniforms.uFadeIn.value=.08,this.stardust.uniforms.uFadeOut.value=.45,this.stardust.uniforms.uGravity.value.set(0,0,0),this.embers=e.get(`astral.embers`,{capacity:3e3,shape:L.STREAK,additive:!0,stretch:!0,softFade:.25}),this.embers.uniforms.uDrag.value=1.1,this.embers.uniforms.uGravity.value.set(0,-1.2,0),this.embers.uniforms.uEndSize.value=.25,this.embers.uniforms.uSizeIn.value=.03,this.embers.uniforms.uFadeIn.value=.03,this.embers.uniforms.uFadeOut.value=.4,this.embers.uniforms.uStretch.value=.4,this.chips=e.get(`astral.chips`,{capacity:2200,shape:L.CHIP,additive:!1,lit:!0,stretch:!0,softFade:.2}),this.chips.uniforms.uDrag.value=.5,this.chips.uniforms.uGravity.value.set(0,-7.5,0),this.chips.uniforms.uEndSize.value=.75,this.chips.uniforms.uSizeIn.value=.04,this.chips.uniforms.uFadeIn.value=.03,this.chips.uniforms.uFadeOut.value=.65,this.dust=e.get(`astral.dust`,{capacity:2400,shape:L.SMOKE,additive:!1,curl:!0,softFade:1}),this.dust.uniforms.uDrag.value=1.7,this.dust.uniforms.uGravity.value.set(0,-.6,0),this.dust.uniforms.uEndSize.value=3.2,this.dust.uniforms.uSizeIn.value=.14,this.dust.uniforms.uFadeIn.value=.2,this.dust.uniforms.uFadeOut.value=.3,this.starEmitter=new R,this.emberEmitter=new R,this.chipEmitter=new R,this.dustEmitter=new R,this.trailEmitter=new R}get impactDuration(){return Math.max(.05,w.astral.lifetime*w.global.lifetime)}get fadeDuration(){return Math.max(.05,w.astral.fadeTime)}lightShimmer(){let e=w.astral;return 1-e.lightPulse*.5+e.lightPulse*this._churn*1.5}get radius(){return Math.max(.05,w.astral.zoneRadius)}_handPoint(e){let t=w.astral;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_corePoint(e){let t=w.astral;return this.phase===M.TRAVEL?(this.pointAt(this.u,e),e.y=E(t.handHeight,t.coreHeight,k.outQuad(this.u)),e):(this.pointAt(1,e),e.y=t.coreHeight,e)}_horizonRadius(){let e=w.astral;if(this.phase===M.TRAVEL)return Math.max(.01,e.coreRadius*e.seedSize);let t=this._bloomTime,n=k.outQuad(T(t/Math.max(.02,e.coreSwell))),r=k.inCubic(T((t-e.coreSwell)/Math.max(.03,e.corePinch))),i=E(e.seedSize,e.coreBloom,n);return Math.max(.01,e.coreRadius*E(i,1,r)*this._shrink)}_blastAmount(){let e=w.astral;return this.phase===M.TRAVEL?0:k.outQuint(T((this._bloomTime-e.coreSwell)/Math.max(.05,e.burstTime)))}get pullRadius(){return Math.max(.5,this.radius*w.astral.grip.reach)}onSpawn(){this.starEmitter.reset(),this.emberEmitter.reset(),this.chipEmitter.reset(),this.dustEmitter.reset(),this.trailEmitter.reset(),this._markDistance=0,this._bloomTime=0,this._blasted=!1,this._closed=!1,this._shockFront=0,this._shrink=1,this._churnPhase=Math.random()*40,this._churnRaw=0,this._churn=0,this._beamPhase=Math.random()*Ya,this._releaseGrips(),this._rollShards(),this._seed=Math.random()*100,this._sync(1,0),this._muzzleFx()}_rollShards(){for(let e of this.shards){e.bearing=Math.random()*Ya;let t=Math.random()*2-1;e.lift=t*t*t,e.reach=D(.55,1),e.delay=Math.random()*Math.random(),e.life=D(.65,1),e.size=D(.55,1),e.aspect=D(.22,.7),e.sense=Math.random()<.82?1:-1,e.tumbleX=D(-1,1),e.tumbleY=D(-1,1),e.tumbleZ=D(-1,1),e.phase=Math.random()*Ya}}_sync(e,t){let n=w.astral,r=w.global,i=this.phase===M.TRAVEL;this._corePoint(Z);let a=this._horizonRadius(),o=this._blastAmount(),s=this._churn*T(e),c=this._horizonState;c.size=a*n.haloReach,c.horizon=a,c.beamPhase=this._beamPhase,c.churn=s,c.fade=e,c.seed=this._seed,this.horizonMaterial.userData.sync(c),this.horizon.visible=a>.005,this.horizon.position.copy(Z);let l=this._lensState;l.size=a*n.lensReach,l.horizon=a,l.phase=this._beamPhase,l.strength=e,this.lensMaterial.userData.sync(l),this.lens.visible=this.horizon.visible,this.lens.position.copy(Z);let u=this._nebulaState,d=Math.max(.2,n.nebulaRadius*o*(1-t*.3));u.centre.copy(Z),u.radius=d,u.hole=a,u.cavity=T(a*n.nebulaCavity/d),u.churn=s,u.drain=k.inQuad(t),u.fade=e,u.seed=this._seed,this.nebulaMaterial.userData.sync(u),this.nebula.visible=!i&&o>.004,this.nebula.position.copy(Z),this.nebula.scale.setScalar(d*1.18);let f=Math.max(.5,n.shockRadius*r.explosionIntensity),p=T(this._shockFront/f),m=(1-p)*(1-p)*e,h=this._ringState;h.reach=f,h.front=this._shockFront,h.fade=m,h.seed=this._seed,this.ringMaterial.userData.sync(h),this.ring.visible=!i&&this._blasted&&m>.004,this.ring.position.set(Z.x,n.shockHeight,Z.z);let g=this._warpState;g.reach=f,g.front=this._shockFront,g.strength=m,this.warpMaterial.userData.sync(g),this.warp.visible=this.ring.visible,this.warp.position.set(Z.x,n.shockHeight+.35,Z.z),this.shardMaterial.userData.sync(),this.shardMaterial.userData.uniforms.uCore.value.copy(Z),this.stardust.setGradient(A(n.colorStarA),A(n.colorStarB),A(n.colorStarC),A(n.colorStarD)),this.embers.setGradient(A(n.colorEmberA),A(n.colorEmberB),A(n.colorEmberC),A(n.colorEmberD)),this.chips.setGradient(A(n.colorChipA),A(n.colorChipB),A(n.colorChipC),A(n.colorChipD)),this.dust.setGradient(A(n.colorDustA),A(n.colorDustB),A(n.colorDustC),A(n.colorDustD)),this.stardust.uniforms.uSwirl.value=n.starSwirl*r.noiseSpeed,this.stardust.uniforms.uSwirlExpand.value=-T(n.starInfall)}_updateShards(e){let t=w.astral,n=w.global,r=Math.max(.05,t.shardSpread),i=this._horizonRadius();this._corePoint(Z);let a=[0,0];for(let o=0;o<this.shards.length;o++){let s=this.shards[o],c=o%eo,l=o/eo|0,u=s.delay*t.shardStagger,d=Math.max(.15,s.life*t.shardLife),f=(this._bloomTime-t.coreSwell-u)/d;if(f<0||f>=1||e<=.01){co.position.set(0,-999,0),co.quaternion.identity(),co.scale.setScalar(1e-4),co.updateMatrix(),this.shardMeshes[c].setMatrixAt(l,co.matrix),this.shardHeat[c].array[l]=0,a[c]=Math.max(a[c],l+1);continue}let p=this.radius*r*s.reach,m=k.outQuint(T(f/.2)),h=(1-f)**(2/3),g=Math.max(i*.35,p*m*h),_=t.shardOrbit*s.sense*Math.max(p,.3)**-.5*-Math.log(Math.max(1-f,.02)),v=s.bearing+_;co.position.set(Z.x+Math.cos(v)*g,Z.y+s.lift*p*t.shardLoft*m*h,Z.z+Math.sin(v)*g);let y=t.shardTumble*(1+(1-h)*3.5)*n.noiseSpeed,b=s.phase+this._bloomTime*y;co.rotation.set(s.tumbleX*b,s.tumbleY*b*1.31,s.tumbleZ*b*.77);let x=1-k.inQuad(T((f-t.shardCrush)/Math.max(.02,1-t.shardCrush))),S=t.shardSize*s.size*n.randomness*x*e;co.scale.set(S*s.aspect,S,S*s.aspect*.85),co.updateMatrix(),this.shardMeshes[c].setMatrixAt(l,co.matrix),this.shardHeat[c].array[l]=T(1-(g-i)/Math.max(.5,p*.7)),a[c]=Math.max(a[c],l+1)}for(let e=0;e<eo;e++)this.shardMeshes[e].count=a[e],this.shardMeshes[e].instanceMatrix.needsUpdate=!0,this.shardHeat[e].needsUpdate=!0}_gripOf(e){for(let t=0;t<this._gripCount;t++)if(this._grips[t].dummy===e)return this._grips[t];return null}_dropGrip(e){let t=this._gripCount-1,n=this._grips[e];this._grips[e]=this._grips[t],this._grips[t]=n,n.dummy?.release(),n.dummy=null,n.time=0,n.eaten=0,n.marked=!1,this._gripCount=t}_releaseGrips(){for(let e=0;e<this._gripCount;e++)this._grips[e].dummy?.release(),this._grips[e].dummy=null,this._grips[e].time=0,this._grips[e].eaten=0,this._grips[e].marked=!1;this._gripCount=0}_capture(){let e=this.ctx.dummies;if(!e?.findBodies)return;let t=w.astral.grip;this._corePoint(Z);let n=e.findBodies(Z.x,Z.z,this.pullRadius,this._found);this._force.impulse=t.impulse,this._force.lift=t.lift,this._force.spin=t.spin;for(let e of n){if(this._gripCount>=no)break;if(this._gripOf(e))continue;if(e.alive){let t=e.position;if(so.set(Z.x-t.x,0,Z.z-t.z),so.lengthSq()<1e-6?so.copy(this.direction):so.normalize(),!e.kill(so.x,so.z,this._force))continue}else if(!e.bodyPoint(oo))continue;let t=this._grips[this._gripCount++];t.dummy=e,t.time=0,t.eaten=0,t.marked=!1}}_sampleFlow(e,t,n,r){let i=this._flow,a=i.cx-e,o=i.cy-t,s=i.cz-n,c=Math.max(.001,Math.sqrt(a*a+o*o+s*s)),l=Math.max(.35,i.core),u=Math.max(.5,i.well),d=i.pull*u*u/(c*c+u*u),f=e-i.cx,p=n-i.cz,m=Math.max(.001,Math.hypot(f,p)),h=i.swirl*(m<l?m/l:(l/m)**+ro),g=e-i.sx,_=t-i.sy,v=n-i.sz,y=i.wy*v-i.wz*_,b=i.wz*g-i.wx*v,x=i.wx*_-i.wy*g;r.set(a/c*d-p/m*h+y,o/c*d+b,s/c*d+f/m*h+x)}_drag(e,t){if(e<=0||t<=.001)return;let n=w.astral.grip,r=this.pullRadius,i=this._horizonRadius();this._corePoint(Z);let a=T(n.grab*e),o=this._flow;o.cx=Z.x,o.cy=Z.y,o.cz=Z.z,o.core=i,o.well=Math.max(.5,this.radius*n.well);for(let s=this._gripCount-1;s>=0;s--){let c=this._grips[s],l=c.dummy;if(!l||l.finished){this._dropGrip(s);continue}let u=l.bodyPoint(oo);if(!u){this._dropGrip(s);continue}c.time+=e;let d=Z.x-u.x,f=Z.y-u.y,p=Z.z-u.z,m=Math.max(.001,Math.sqrt(d*d+f*f+p*p)),h=1-T(m/r),g=k.outCubic(T(c.time/Math.max(.05,n.windUp)))*t;o.sx=u.x,o.sy=u.y,o.sz=u.z,o.pull=n.pull*g,o.swirl=n.swirl*g;let _=Ya*g*(.4+h*1.6),v=-(u.z-Z.z),y=u.x-Z.x,b=Math.max(.001,Math.hypot(v,y));o.wx=v/b*n.cartwheel*_,o.wy=n.tumble*_,o.wz=y/b*n.cartwheel*_;let x=T(n.buoy*g*(.35+h*.9));l.carry(this._field,a*g,a*g,x);let S=Math.max(.3,i*n.swallow),C=T((S-m)/Math.max(.25,S*.8)),ee=T((c.time-n.windUp-n.spiral)/1.2),te=Math.max(C,ee)*t;te>.001&&(c.eaten=Math.min(1,c.eaten+te*n.devour*e),l.consume(c.eaten),!c.marked&&c.eaten>.04&&(c.marked=!0,this._swallowFx(u))),c.eaten>=1&&(this._consumedFx(u),this._dropGrip(s))}}_muzzleFx(){let e=w.astral,t=w.global,n=F.uTime.value;this._handPoint(ao),X.position=ao,X.radius=.5,X.direction=so.copy(this.direction),X.speed=e.emberSpeed*.5,X.speedVariance=.9,X.spread=1,X.inherit=null,X.anchor=ao,X.size=e.starSize,X.sizeVariance=.7,X.life=e.starLifetime*.4,X.lifeVariance=.5,X.spin=0,X.tint=null,X.time=n,this.stardust.emit(Math.round(70*t.particleCount),X),X.anchor=null,X.radius=.16,X.speed=e.emberSpeed*1.4,X.size=e.emberSize,X.life=e.emberLifetime*.5,this.embers.emit(Math.round(24*t.particleCount),X)}_travelFx(e){let t=w.astral;w.global;let n=F.uTime.value;this._corePoint(ao);let r=this.trailEmitter.tick(e,t.trailStars*this.config.speed*.02);r>0&&(X.position=ao,X.radius=.34,X.direction=so.copy(this.direction).multiplyScalar(-.65).setY(.35).normalize(),X.speed=t.emberSpeed*.6,X.speedVariance=.85,X.spread=.7,X.inherit=null,X.anchor=null,X.size=t.starSize*.85,X.sizeVariance=.8,X.life=t.starLifetime*.45,X.lifeVariance=.6,X.spin=0,X.tint=null,X.time=n,this.stardust.emit(r,X),X.size=t.emberSize*.8,X.speed=t.emberSpeed*.9,X.life=t.emberLifetime*.35,this.embers.emit(Math.max(1,Math.round(r*.4)),X));let i=this.u*this.length;i-this._markDistance<1.4||(this._markDistance=i,ao.y=0,this.ctx.decals.spawn(z.DUSTRING,ao,{radius:D(.5,.85),life:1.8,intensity:.35,colorA:A(t.colorScorch),colorB:A(t.colorNebulaEdge),height:.014}))}_blastFx(){let e=w.astral,t=w.global,n=F.uTime.value;this._corePoint(Z);let r=this.radius;this.ctx.decals.spawn(z.SHOCKWAVE,Z,{radius:e.shockRadius*t.explosionIntensity*.85,life:.85,width:.05,intensity:1,colorA:A(e.colorShockHot),colorB:A(e.colorShockBody)}),this.ctx.decals.spawn(z.SCORCH,Z,{radius:e.scorchRadius,life:e.scorchLife,intensity:e.scorchIntensity,colorA:A(e.colorScorch),colorB:A(e.colorScorchEmber),height:.012}),this.ctx.decals.spawn(z.DUSTRING,Z,{radius:e.scorchRadius*1.35,life:3.4,intensity:.5,colorA:A(e.colorDustB),colorB:A(e.colorDustC),height:.016}),X.radius=.35,X.speedVariance=.85,X.spread=1,X.inherit=null,X.anchor=null,X.sizeVariance=.8,X.lifeVariance=.55,X.spin=0,X.tint=null,X.time=n;let i=Math.round(e.blastEmbers*t.particleCount),a=Math.max(1,Math.ceil(i/io));for(let n=0;n<i;n+=a){let r=Math.random()*Ya;X.position=Z,X.direction=so.set(Math.cos(r),D(-.35,.35),Math.sin(r)).normalize(),X.speed=e.emberSpeed*3.4*t.explosionIntensity,X.size=e.emberSize*1.35,X.life=e.emberLifetime*1.3,this.embers.emit(Math.min(a,i-n),X)}X.position=ao.set(Z.x,.1,Z.z),X.radius=r*.4,X.direction=so.set(0,1,0),X.speed=e.chipSpeed*t.explosionIntensity,X.spread=.85,X.size=e.chipSize*1.3,X.life=e.chipLifetime*1.2,this.chips.emit(Math.round(e.blastChips*t.particleCount),X),X.radius=r*.7,X.speed=e.dustSpeed*2.4,X.spread=1,X.size=e.dustSize*1.2,X.life=e.dustLifetime*1.15,X.spin=.35,this.dust.emit(Math.round(e.blastDust*t.particleCount),X),X.spin=0,this._emitStars(Math.round(e.blastStars*t.particleCount),1),this.ctx.shake.add(e.blastShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),20),this.ctx.flash.trigger(A(e.colorFlash),e.blastFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.3*t.explosionIntensity}_emitStars(e,t){if(e<=0)return;let n=w.astral,r=F.uTime.value;this._corePoint(Z);let i=this.radius*n.starShell*t;X.anchor=Z,X.radius=i*.22,X.direction=so.set(0,1,0),X.speed=0,X.speedVariance=0,X.spread=0,X.inherit=null,X.size=n.starSize,X.sizeVariance=.85,X.life=n.starLifetime,X.lifeVariance=.4,X.spin=0,X.tint=null,X.time=r;let a=Math.max(1,Math.ceil(e/6));for(let t=0;t<e;t+=a){let r=Math.random()*Ya,o=i*D(.55,1);ao.set(Z.x+Math.cos(r)*o,Z.y+D(-1,1)*i*n.starLoft,Z.z+Math.sin(r)*o),X.position=ao,this.stardust.emit(Math.min(a,e-t),X)}X.anchor=null}_holdFx(e,t){if(t<=.001)return;let n=w.astral,r=w.global,i=F.uTime.value,a=1+this._churn*n.churnDepth;this._corePoint(Z);let o=this.starEmitter.tick(e,n.starRate*t*a*r.particleCount);this._emitStars(o,1);let s=this.emberEmitter.tick(e,n.emberRate*t*a*r.particleCount);if(s>0){let e=Math.random()*Ya,t=this.radius*n.starShell*D(.25,.7);ao.set(Z.x+Math.cos(e)*t,Z.y+D(-.4,.4)*t,Z.z+Math.sin(e)*t),X.position=ao,X.radius=.25,X.direction=so.set(-Math.sin(e)*.95,D(-.2,.5),Math.cos(e)*.95).normalize(),X.speed=n.emberSpeed*a,X.speedVariance=.8,X.spread=.5,X.inherit=null,X.anchor=null,X.size=n.emberSize,X.sizeVariance=.75,X.life=n.emberLifetime,X.lifeVariance=.5,X.spin=0,X.tint=null,X.time=i,this.embers.emit(s,X)}let c=this._shockFront,l=Math.max(.5,n.shockRadius*r.explosionIntensity);if(c>.2&&c<l){let t=1-T(c/l),a=this.dustEmitter.tick(e,n.dustRate*t*r.particleCount);if(a>0){let e=Math.random()*Ya;ao.set(Z.x+Math.cos(e)*c,.15,Z.z+Math.sin(e)*c),X.position=ao,X.radius=n.shockWidth*1.6,X.direction=so.set(Math.cos(e)*.65,1,Math.sin(e)*.65).normalize(),X.speed=n.dustSpeed,X.speedVariance=.7,X.spread=.75,X.inherit=null,X.anchor=null,X.size=n.dustSize,X.sizeVariance=.6,X.life=n.dustLifetime,X.lifeVariance=.45,X.spin=.3,X.tint=null,X.time=i,this.dust.emit(a,X),X.spin=0}let o=this.chipEmitter.tick(e,n.chipRate*t*r.particleCount);if(o>0){let e=Math.random()*Ya;ao.set(Z.x+Math.cos(e)*c,.1,Z.z+Math.sin(e)*c),X.position=ao,X.radius=n.shockWidth,X.direction=so.set(Math.cos(e)*.5,1,Math.sin(e)*.5).normalize(),X.speed=n.chipSpeed*.7,X.speedVariance=.8,X.spread=.6,X.size=n.chipSize,X.sizeVariance=.7,X.life=n.chipLifetime,X.lifeVariance=.5,X.time=i,this.chips.emit(o,X)}}}_flareFx(e){let t=w.astral,n=w.global,r=F.uTime.value;this._corePoint(Z);let i=Math.round(t.flareEmbers*e*n.particleCount);if(i>0){let e=Math.random()*Ya;X.position=Z,X.radius=this._horizonRadius()*1.4,X.direction=so.set(Math.cos(e),D(-.25,.25),Math.sin(e)).normalize(),X.speed=t.emberSpeed*2.2,X.speedVariance=.85,X.spread=.45,X.inherit=null,X.anchor=null,X.size=t.emberSize*1.2,X.sizeVariance=.8,X.life=t.emberLifetime*1.1,X.lifeVariance=.5,X.spin=0,X.tint=null,X.time=r,this.embers.emit(i,X)}this._emitStars(Math.round(t.flareStars*e*n.particleCount),1.15),this.ctx.shake.add(t.flareShake*e*n.explosionIntensity,3,22),this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.22*e)}_swallowFx(e){let t=w.astral,n=w.global,r=t.grip,i=F.uTime.value;ao.copy(e),X.position=ao,X.radius=.4,X.direction=so.set(0,1,0),X.speed=t.emberSpeed*1.5,X.speedVariance=.85,X.spread=1,X.inherit=null,X.anchor=null,X.size=t.emberSize*1.1,X.sizeVariance=.8,X.life=t.emberLifetime*.9,X.lifeVariance=.5,X.spin=0,X.tint=null,X.time=i,this.embers.emit(Math.round(r.swallowEmbers*n.particleCount),X),this._corePoint(Z),X.anchor=Z,X.radius=.45,X.speed=0,X.speedVariance=0,X.spread=0,X.size=t.starSize*1.1,X.life=t.starLifetime*.8,this.stardust.emit(Math.round(r.swallowStars*n.particleCount),X),X.anchor=null,this.ctx.shake.add(r.swallowShake*n.explosionIntensity*n.cameraShake,3.4,24),this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.3)}_consumedFx(e){let t=w.astral,n=w.global,r=F.uTime.value;this._corePoint(Z),X.position=ao.copy(e),X.anchor=Z,X.radius=.3,X.direction=so.set(0,1,0),X.speed=0,X.speedVariance=0,X.spread=0,X.inherit=null,X.size=t.starSize*1.3,X.sizeVariance=.7,X.life=t.starLifetime*.6,X.lifeVariance=.4,X.spin=0,X.tint=null,X.time=r,this.stardust.emit(Math.round(t.grip.swallowStars*.8*n.particleCount),X),X.anchor=null,this.ctx.flash.trigger(A(t.colorFlash),t.blastFlash*.35*n.explosionIntensity),this.ctx.shake.add(t.grip.swallowShake*1.6*n.explosionIntensity*n.cameraShake,3,20),this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.55),this._flareFx(1.15)}_advanceChurn(e,t,n){let r=w.astral;this._churnPhase+=e*Math.max(0,r.churnRate);let i=lo(this._churnPhase)**+Math.max(.05,r.churnSharp);this._churnRaw<r.flareThreshold&&i>=r.flareThreshold&&n<.7&&e>0&&this._flareFx(t),this._churnRaw=i,this._churn=i*(1-n*.7)}_advanceClocks(e){let t=w.astral,n=w.global;this._beamPhase+=t.ringSpin*Ya*(1+this._churn*.35)*n.noiseSpeed*e,this._blasted&&(this._shockFront+=t.shockSpeed*n.explosionIntensity*e)}onTravel(e){this._advanceClocks(e),this._sync(1,0),this._corePoint(this.position),this._travelFx(e),this.ctx.shake.rumble(w.astral.rumble*w.global.cameraShake,e)}onImpact(){let e=w.astral,t=w.global,n=F.uTime.value;this._bloomTime=0,this._blasted=!1,this._shockFront=0,this._corePoint(Z),X.position=Z,X.radius=this.radius*.95,X.direction=so.set(0,1,0),X.speed=0,X.speedVariance=0,X.spread=0,X.inherit=null,X.anchor=Z,X.size=e.starSize*1.2,X.sizeVariance=.8,X.life=Math.max(.12,e.coreSwell+e.corePinch),X.lifeVariance=.25,X.spin=0,X.tint=null,X.time=n,this.stardust.emit(Math.round(e.implodeStars*t.particleCount),X),X.anchor=null,this.ctx.shake.add(e.implodeShake*t.explosionIntensity*t.cameraShake,4.5,16),this.lightBoost=e.lightIntensity*.35*t.explosionIntensity}onFade(e,t){let n=w.astral;this._bloomTime+=e;let r=t<=1?0:T(t-1),i=1-k.inQuad(r);this._shrink=1-k.inCubic(r),!this._blasted&&this._bloomTime>=n.coreSwell+n.corePinch*.55&&(this._blasted=!0,this._blastFx()),this._advanceChurn(e,i,r),this._advanceClocks(e),this._sync(i,r),this._updateShards(i),this._blasted&&r<.6&&this._capture(),this._drag(e,this._blasted?i:0),this._corePoint(this.position),this._holdFx(e,i*(t<=1?1:.4)),this.ctx.shake.rumble(n.holdShake*i*w.global.cameraShake,e),r>.985&&!this._closed&&(this._closed=!0,this.ctx.flash.trigger(A(n.colorCollapseFlash),n.collapseFlash),this.ctx.shake.add(n.collapseShake*w.global.explosionIntensity*w.global.cameraShake,5,26))}onDestroy(){this._releaseGrips(),this._closed=!1,this._shrink=1,this.horizon.visible=!1,this.lens.visible=!1,this.nebula.visible=!1,this.ring.visible=!1,this.warp.visible=!1;for(let e of this.shardMeshes)e.count=0;this.horizonMaterial.uniforms.uFade.value=0,this.nebulaMaterial.uniforms.uFade.value=0,this.ringMaterial.uniforms.uFade.value=0}dispose(){this.horizonGeometry.dispose(),this.lensGeometry.dispose(),this.nebulaGeometry.dispose(),this.ringGeometry.dispose();for(let e of this.shardMeshes)e.geometry.dispose();this.horizonMaterial.dispose(),this.lensMaterial.dispose(),this.nebulaMaterial.dispose(),this.ringMaterial.dispose(),this.warpMaterial.dispose(),this.shardMaterial.dispose(),super.dispose()}},fo=new l(new h,1e4);function po(e,t,n){let r=new Float32Array(e*t*3),i=0;for(let a=0;a<e;a++)for(let e=0;e<t;e++){let[t,o]=n(a,e);r[i++]=t,r[i++]=o,r[i++]=0}let a=(e-1)*(t-1),o=new Uint16Array(a*6),s=0;for(let n=0;n<e-1;n++)for(let e=0;e<t-1;e++){let r=n*t+e,i=r+t;o[s++]=r,o[s++]=i,o[s++]=r+1,o[s++]=i,o[s++]=i+1,o[s++]=r+1}return{positions:r,indices:o}}function mo(e,t){let n=new ce;return n.setAttribute(`position`,new b(e.positions,3)),n.setIndex(new b(e.indices,1)),n.instanceCount=t,n.boundingSphere=fo,n}function ho(e,t,n,r,i=0){let a=new Float32Array(n*r);i!==0&&a.fill(i);let o=new S(a,r);return o.setUsage(ue),e.setAttribute(t,o),o}function go({blades:e=56,nodes:t=20,sides:n=8}={}){let r=Math.max(2,Math.round(t)),i=Math.max(3,Math.round(n)),a=i+1,o=Math.max(1,Math.round(e)),s=mo(po(r,a,(e,t)=>[e/(r-1),t/i]),o);return ho(s,`aDir`,o,3),ho(s,`aShape`,o,4),s}function _o({shots:e=8,nodes:t=20,sides:n=8}={}){let r=Math.max(2,Math.round(t)),i=Math.max(3,Math.round(n)),a=i+1,o=Math.max(1,Math.round(e)),s=mo(po(r,a,(e,t)=>[e/(r-1),t/i]),o);return ho(s,`aFrom`,o,3),ho(s,`aTo`,o,3),ho(s,`aState`,o,4),s}function vo({wisps:e=28,nodes:t=40,across:n=3}={}){let r=Math.max(2,Math.round(t)),i=Math.max(2,Math.round(n)),a=Math.max(1,Math.round(e)),o=mo(po(r,i,(e,t)=>[e/(r-1),t/(i-1)*2-1]),a),s=new Float32Array(a);for(let e=0;e<a;e++)s[e]=e;return o.setAttribute(`aWisp`,new S(s,1)),o}function yo(){return{uTime:F.uTime,uCentre:{value:new h},uScale:{value:1},uSeed:{value:0},uCharge:{value:0},uFade:{value:1},uCollapse:{value:0},uPulse:{value:0},uWaist:{value:.24},uRootPower:{value:.62},uTipPower:{value:.85},uWidth:{value:.115},uThick:{value:.42},uEdge:{value:.75},uBow:{value:.045},uTwist:{value:.35},uColorBody:{value:new p},uColorFacet:{value:new p},uColorBodyDeep:{value:new p},uColorFacetDeep:{value:new p},uColorEdge:{value:new p},uColorVein:{value:new p},uColorHot:{value:new p},uColorHeart:{value:new p},uEdgeGlow:{value:2.6},uEdgePower:{value:5},uRim:{value:1.1},uRimPower:{value:2.6},uTipGlow:{value:1.4},uTipStart:{value:.55},uVein:{value:.9},uVeinScale:{value:5.5},uVeinBands:{value:3},uVeinSharp:{value:3.4},uHeartBleed:{value:1.5},uHeartReach:{value:2.4},uChargeGain:{value:1.8},uBurnGlow:{value:4},uGlow:{value:1}}}function bo(e){let t=w.cascade,n=w.global;e.uWaist.value=t.bladeWaist,e.uRootPower.value=t.bladeRootPower,e.uTipPower.value=t.bladeTipPower,e.uWidth.value=t.bladeWidth,e.uThick.value=t.bladeThick,e.uEdge.value=t.bladeEdge,e.uBow.value=t.bladeBow,e.uTwist.value=t.bladeTwist,e.uColorBody.value.copy(A(t.colorBladeBody)),e.uColorFacet.value.copy(A(t.colorBladeFacet)),e.uColorBodyDeep.value.copy(A(t.colorBladeBodyDeep)),e.uColorFacetDeep.value.copy(A(t.colorBladeFacetDeep)),e.uColorEdge.value.copy(A(t.colorBladeEdge)),e.uColorVein.value.copy(A(t.colorBladeVein)),e.uColorHot.value.copy(A(t.colorBladeHot)),e.uColorHeart.value.copy(A(t.colorHeart)),e.uEdgeGlow.value=t.bladeEdgeGlow*n.shaderIntensity,e.uEdgePower.value=t.bladeEdgePower,e.uRim.value=t.bladeRim*n.fresnel,e.uRimPower.value=t.bladeRimPower,e.uTipGlow.value=t.bladeTipGlow*n.shaderIntensity,e.uTipStart.value=t.bladeTipStart,e.uVein.value=t.bladeVein*n.shaderIntensity,e.uVeinScale.value=t.bladeVeinScale*n.noiseFrequency,e.uVeinBands.value=t.bladeVeinBands,e.uVeinSharp.value=t.bladeVeinSharp,e.uHeartBleed.value=t.bladeHeartBleed,e.uHeartReach.value=t.bladeHeartReach,e.uChargeGain.value=t.bladeChargeGain,e.uBurnGlow.value=t.bladeBurnGlow*n.shaderIntensity,e.uGlow.value=t.bladeGlow*n.glow}var xo=`
#ifndef CASCADE_BLADE_SHAPE
#define CASCADE_BLADE_SHAPE

#define CTAU 6.283185307179586
#define CPI  3.141592653589793

uniform float uWaist;
uniform float uRootPower;
uniform float uTipPower;
uniform float uWidth;
uniform float uThick;
uniform float uEdge;
uniform float uBow;
uniform float uTwist;

/**
 * Half-width at t, as a fraction of the blade's length.
 *
 * Two powers meeting at the waist: a fast swell off the root and a long draw
 * out to the point. Both ends reach exactly zero, so the blade closes on a
 * genuine point at either end rather than on a flat cap the camera can catch.
 */
float bladeWidth(float t) {
  float waist = clamp(uWaist, 0.02, 0.95);
  float rise = pow(clamp(t / waist, 0.0, 1.0), max(uRootPower, 0.05));
  float fall = pow(clamp((1.0 - t) / (1.0 - waist), 0.0, 1.0), max(uTipPower, 0.05));
  return rise * fall;
}

/**
 * The cross-section, in the (n1, n2) plane of the blade's own frame.
 *
 * A lens, not a circle. The thickness is pinched to nothing at the two angles
 * where the width is greatest, so what comes out has a sharp edge down each
 * side and a spine ridge along each face — and a view straight down the edge
 * shows a line rather than a tube.
 */
vec2 bladeSection(float a) {
  float ang = a * CTAU;
  float x = cos(ang);
  float y = sin(ang);
  float pinch = pow(1.0 - abs(x), max(uEdge, 0.05));
  return vec2(x, y * clamp(uThick, 0.02, 4.0) * pinch);
}

/** A stable pair of axes across the heading, rolled by the blade's own dice. */
void bladeFrame(vec3 axis, float roll, out vec3 n1, out vec3 n2) {
  vec3 guide = abs(axis.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 e1 = normalize(cross(axis, guide));
  vec3 e2 = cross(axis, e1);
  float cr = cos(roll);
  float sr = sin(roll);
  n1 = e1 * cr + e2 * sr;
  n2 = e2 * cr - e1 * sr;
}

/**
 * One vertex of a blade rooted at root, pointing along axis, len metres long.
 *
 * The twist is applied to the section frame only and the bow to the spine only,
 * so a blade can wind about itself without its curve winding with it.
 */
vec3 bladeVertex(vec3 root, vec3 axis, float roll, float len, float t, float a, out vec3 nrm) {
  vec3 b1, b2;
  bladeFrame(axis, roll, b1, b2);

  float tw = t * uTwist;
  float ct = cos(tw);
  float st = sin(tw);
  vec3 n1 = b1 * ct + b2 * st;
  vec3 n2 = b2 * ct - b1 * st;

  vec3 spine = root + axis * (t * len) + b1 * (sin(t * CPI) * uBow * len);
  float w = bladeWidth(t) * uWidth * len;

  vec2 s0 = bladeSection(a);
  vec2 s1 = bladeSection(a + 0.008);
  vec2 tangent = s1 - s0;
  vec2 flatN = normalize(vec2(tangent.y, -tangent.x) + 1e-6);
  nrm = normalize(n1 * flatN.x + n2 * flatN.y);

  return spine + (n1 * s0.x + n2 * s0.y) * w;
}

#endif
`,So=`
  uniform float uTime;
  uniform vec3  uCentre;
  uniform float uCharge;
  uniform float uFade;
  uniform float uCollapse;
  uniform float uPulse;

  uniform vec3  uColorBody;
  uniform vec3  uColorFacet;
  uniform vec3  uColorBodyDeep;
  uniform vec3  uColorFacetDeep;
  uniform vec3  uColorEdge;
  uniform vec3  uColorVein;
  uniform vec3  uColorHot;
  uniform vec3  uColorHeart;

  uniform float uEdgeGlow;
  uniform float uEdgePower;
  uniform float uRim;
  uniform float uRimPower;
  uniform float uTipGlow;
  uniform float uTipStart;
  uniform float uVein;
  uniform float uVeinScale;
  uniform float uVeinBands;
  uniform float uVeinSharp;
  uniform float uHeartBleed;
  uniform float uHeartReach;
  uniform float uChargeGain;
  uniform float uBurnGlow;
  uniform float uGlow;

  varying vec3  vBladeWorld;
  varying float vBladeT;
  varying float vBladeA;
  varying float vBladeSeed;
  varying float vBladeTone;
  varying float vBladeHeat;

  /**
   * Everything a blade emits, from the resolved face normal.
   *
   * Written once and called from both materials. The body colour comes back in
   * tint (a multiplier on the albedo) and the return value is what goes into
   * the emissive — so the two passes cannot drift apart, however differently
   * they are placed.
   *
   * @param burn 0..1 nothing, → 1 on the line the blade is being eaten back to
   */
  vec3 bladeGlow(vec3 N, float burn, out vec3 tint) {
    float ndv = clamp(dot(N, normalize(vViewPosition)), 0.0, 1.0);
    float rim = pow(1.0 - ndv, max(uRimPower, 0.05));

    /* --- the body: two stones dealt across the crown ------------------ */
    vec3 body  = mix(uColorBody,  uColorBodyDeep,  vBladeTone);
    vec3 facet = mix(uColorFacet, uColorFacetDeep, vBladeTone);
    tint = mix(body, facet, ndv * 0.85);

    /* --- the two sharp edges ------------------------------------------ */
    // The section's width axis is where the blade closes to a line, so the
    // edge term is the same cosine the geometry was built on. It is what draws
    // the silhouette against a dark stage, and the reason the crown reads as
    // cut glass rather than as a pile of cones.
    float edge = pow(abs(cos(vBladeA * CTAU)), max(uEdgePower, 0.5));
    edge *= smoothstep(0.02, 0.2, vBladeT);

    /* --- the flaws the mark runs in ----------------------------------- */
    // Blade-local, so the veins belong to this blade and turn with it rather
    // than sliding through a field pinned to the world.
    vec3 vp = vec3(vBladeT * uVeinScale, vBladeA * uVeinBands, vBladeSeed * 13.0);
    float vein = pow(clamp(ridged(vp, 4), 0.0, 1.0), max(uVeinSharp, 0.2));
    vein *= smoothstep(0.05, 0.4, vBladeT);

    /* --- lit by the heart it grew out of ------------------------------ */
    // N arrives in view space (three resolves it there), so the direction to
    // the heart is taken into view space too rather than dotted across two
    // frames — the difference is a highlight that tracks the camera instead of
    // the burst, and it is visible the moment the rig orbits.
    vec3 toHeart = uCentre - vBladeWorld;
    float reach = 1.0 - smoothstep(0.0, max(uHeartReach, 0.05), length(toHeart));
    vec3 heartView = (viewMatrix * vec4(toHeart, 0.0)).xyz;
    float facing = clamp(dot(N, normalize(heartView + 1e-4)), 0.0, 1.0);
    float heart = reach * reach * (0.25 + 0.75 * facing);

    /* --- the point ---------------------------------------------------- */
    float tip = smoothstep(clamp(uTipStart, 0.0, 0.98), 1.0, vBladeT);

    float wound = 1.0 + uCharge * uChargeGain + uPulse * 0.35 + vBladeHeat;

    vec3 glow = uColorEdge * edge * uEdgeGlow;
    glow += uColorEdge * rim * uRim;
    glow += uColorVein * vein * uVein;
    glow += uColorHeart * heart * uHeartBleed;
    glow += uColorHot * tip * uTipGlow;
    glow *= wound;
    glow += uColorHot * burn * uBurnGlow;
    glow *= uGlow * uFade;

    // Soft ceiling, and it has to be a hard one. Every term above peaks
    // somewhere on the silhouette and they stack: unrolled, a facet turned
    // edge-on sums past ten, the blade goes white, and the whole burst is a
    // star-shaped hole in the frame wearing the bloom pass. What the reference
    // sheet actually shows is a *dark* blade with a lit edge, so the ceiling is
    // set where a blade can still take the sun on its facets and only the edge
    // is allowed to run away.
    return glow / (1.0 + glow * 1.6);
  }
`,Co=`
  attribute vec3 aDir;
  attribute vec4 aShape;

  uniform vec3  uCentre;
  uniform float uInner;
  uniform float uPulse;
  uniform float uSwell;
  uniform float uCollapse;

  varying vec3  vBladeWorld;
  varying float vBladeT;
  varying float vBladeA;
  varying float vBladeSeed;
  varying float vBladeTone;
  varying float vBladeHeat;
  varying float vBladeLive;

  vec3 gPosition;
  vec3 gNormal;

  void cascadeVertex() {
    float len   = aShape.x;
    float roll  = aShape.y;
    float live  = clamp(aShape.z, 0.0, 1.0);
    float tone  = aShape.w;

    vec3 axis = normalize(aDir + vec3(0.0, 1e-5, 0.0));

    // A blade extends out of the heart rather than fading in, and it keeps
    // every one of its samples while it does — the whole buffer compresses into
    // however much of it has grown.
    float reach = len * live;
    // The seat breathes, so the crown opens and closes on the mark's pulse
    // instead of hanging at a fixed radius.
    float seat = uInner * (1.0 + uPulse * uSwell) * mix(1.0, 0.55, clamp(uCollapse, 0.0, 1.0));
    vec3 root = uCentre + axis * seat;

    float t = position.x;
    gPosition = bladeVertex(root, axis, roll, reach, t, position.y, gNormal);

    vBladeWorld = gPosition;
    vBladeT = t;
    vBladeA = position.y;
    vBladeSeed = fract(roll * 0.15915494 + tone * 3.7);
    vBladeTone = tone;
    vBladeHeat = 0.0;
    vBladeLive = live;
  }
`,wo=`
  varying float vBladeLive;
`,To=`
  float cascadeCrownCull(float t, float collapse, out float burn) {
    float line = 1.0 - clamp(collapse, 0.0, 1.0) * 1.06;
    burn = (1.0 - smoothstep(0.0, 0.09, line - t)) * step(0.001, collapse);
    return line - t;
  }
`;function Eo(e,t){let n={uInner:{value:.28},uSwell:{value:.12}},r={...t,...n},i=new oe({name:`CascadeCrown`,color:16777215,roughness:.24,metalness:.15,flatShading:!0,side:2});return e.registerShadowCasterWithPatch(i,e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${xo}\n${Co}`).replace(`#include <beginnormal_vertex>`,`cascadeVertex();
vec3 objectNormal = gNormal;`).replace(`#include <begin_vertex>`,`vec3 transformed = gPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${N}\n#define CTAU 6.283185307179586\n${So}\n${wo}\n${To}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
         if (vBladeLive < 0.004) discard;
         float cascadeBurn;
         if (cascadeCrownCull(vBladeT, uCollapse, cascadeBurn) < 0.0) discard;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           vec3 tint;
           vec3 glow = bladeGlow(normalize(normal), cascadeBurn, tint);
           diffuseColor.rgb *= tint;
           totalEmissiveRadiance += glow;
         }`)}),i.userData.uniforms=r,i.userData.depth=jo(r,Co,xo,{name:`crown`,fragmentDecl:`
      uniform float uCollapse;
      varying float vBladeT;
      varying float vBladeLive;
      ${To}
    `,cull:`if (vBladeLive < 0.004) discard;
           float cascadeBurn;
           if (cascadeCrownCull(vBladeT, uCollapse, cascadeBurn) < 0.0) discard;`}),i.userData.sync=()=>{let e=w.cascade;n.uInner.value=Math.max(.01,e.crownInner*Math.max(.01,e.crownScale)),n.uSwell.value=e.crownSwell,i.roughness=e.bladeRoughness,i.metalness=e.bladeMetalness,i.envMapIntensity=e.bladeEnv},i.userData.sync(),i}var Do=`
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute vec4 aState;

  uniform float uStrike;
  uniform float uHold;
  uniform float uOverrun;
  uniform float uCurve;
  uniform float uLoft;
  uniform float uLength;
  uniform float uSmear;
  uniform float uSpinRate;
  uniform float uHeat;
  uniform float uFlare;

  varying vec3  vBladeWorld;
  varying float vBladeT;
  varying float vBladeA;
  varying float vBladeSeed;
  varying float vBladeTone;
  varying float vBladeHeat;
  varying float vBladeLive;
  varying float vBladeSpend;

  vec3 gPosition;
  vec3 gNormal;

  vec3 volleyPath(vec3 a, vec3 b, vec3 ctrl, float q) {
    float m = 1.0 - q;
    return m * m * a + 2.0 * m * q * ctrl + q * q * b;
  }

  void cascadeVertex() {
    float life  = aState.x;
    float seed  = aState.y;
    float curve = aState.z;
    float live  = aState.w;

    vec3 delta = aTo - aFrom;
    float span = max(length(delta), 0.05);
    vec3 dir = delta / span;
    vec3 side = normalize(cross(dir, vec3(0.0, 1.0, 0.0)) + vec3(1e-4, 0.0, 0.0));
    vec3 lift = cross(side, dir);
    vec3 ctrl = mix(aFrom, aTo, 0.5) + side * (curve * uCurve * span) + lift * (uLoft * span);

    // Arrival: eased so it *lands* rather than stopping dead, and the frame it
    // reaches 1.0 is the frame the ability parts the body (see _stepVolley).
    float q = clamp(life / max(uStrike, 1e-3), 0.0, 1.0);
    q = 1.0 - pow(1.0 - q, 2.4);

    vec3 here = volleyPath(aFrom, aTo, ctrl, q);
    vec3 ahead = volleyPath(aFrom, aTo, ctrl, min(q + 0.02, 1.0));
    vec3 behind = volleyPath(aFrom, aTo, ctrl, max(q - 0.02, 0.0));
    vec3 axis = normalize(ahead - behind + dir * 1e-4);

    // ... and out the other side. The overrun is what makes it a cut rather
    // than an impalement, and it is why the two halves are already parting by
    // the time the blade is clear of them.
    float past = clamp((life - uStrike) / max(1.0 - uStrike, 1e-3), 0.0, 1.0);
    here += axis * (past * uOverrun);

    // Longer while it is fast: a smear the geometry does itself, so it survives
    // a paused frame where a post-process motion blur would not.
    float len = uLength * (1.0 + uSmear * (1.0 - clamp(life / max(uStrike, 1e-3), 0.0, 1.0)));
    float spend = clamp((life - uHold) / max(1.0 - uHold, 1e-3), 0.0, 1.0);
    len *= mix(1.0, 0.72, spend);

    float roll = seed * 17.0 + life * uSpinRate * CTAU;
    // Rooted *behind* the path point, so the point of the blade is the thing
    // that arrives and the body is cut on the frame it does.
    vec3 root = here - axis * len;

    float t = position.x;
    gPosition = bladeVertex(root, axis, roll, len * live, t, position.y, gNormal);

    vBladeWorld = gPosition;
    vBladeT = t;
    vBladeA = position.y;
    vBladeSeed = seed;
    vBladeTone = fract(seed * 2.7);
    // Hot the whole way and incandescent for the two frames it is going
    // through something.
    vBladeHeat = uHeat + uFlare * exp(-pow((life - uStrike) / 0.07, 2.0));
    vBladeLive = live;
    vBladeSpend = spend;
  }
`,Oo=`
  varying float vBladeLive;
  varying float vBladeSpend;
`,ko=`
  float cascadeVolleyCull(float t, float spend, out float burn) {
    burn = (1.0 - smoothstep(0.0, 0.12, t - spend)) * step(0.001, spend);
    return t - spend;
  }
`;function Ao(e,t){let n={uStrike:{value:.34},uHold:{value:.5},uOverrun:{value:2.2},uCurve:{value:.22},uLoft:{value:.06},uLength:{value:1.1},uSmear:{value:.55},uSpinRate:{value:1.6},uHeat:{value:.9},uFlare:{value:2.6}},r={...t,...n},i=new oe({name:`CascadeVolley`,color:16777215,roughness:.2,metalness:.1,flatShading:!0,side:2});return e.registerShadowCasterWithPatch(i,e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${xo}\n${Do}`).replace(`#include <beginnormal_vertex>`,`cascadeVertex();
vec3 objectNormal = gNormal;`).replace(`#include <begin_vertex>`,`vec3 transformed = gPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${N}\n#define CTAU 6.283185307179586\n${So}\n${Oo}\n${ko}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
         if (vBladeLive < 0.5) discard;
         float cascadeBurn;
         if (cascadeVolleyCull(vBladeT, vBladeSpend, cascadeBurn) < 0.0) discard;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           vec3 tint;
           vec3 glow = bladeGlow(normalize(normal), cascadeBurn, tint);
           diffuseColor.rgb *= tint;
           totalEmissiveRadiance += glow;
         }`)}),i.userData.uniforms=r,i.userData.depth=jo(r,Do,xo,{name:`volley`,fragmentDecl:`
      varying float vBladeT;
      varying float vBladeLive;
      varying float vBladeSpend;
      ${ko}
    `,cull:`if (vBladeLive < 0.5) discard;
           float cascadeBurn;
           if (cascadeVolleyCull(vBladeT, vBladeSpend, cascadeBurn) < 0.0) discard;`}),i.userData.sync=()=>{let e=w.cascade,t=w.global;n.uStrike.value=e.throwStrike,n.uHold.value=e.throwHold,n.uOverrun.value=e.throwOverrun,n.uCurve.value=e.throwCurve,n.uLoft.value=e.throwLoft,n.uLength.value=e.throwLength,n.uSmear.value=e.throwSmear,n.uSpinRate.value=e.throwSpin,n.uHeat.value=e.throwHeat*t.shaderIntensity,n.uFlare.value=e.throwFlare*t.shaderIntensity,i.roughness=e.bladeRoughness*.8,i.metalness=e.bladeMetalness,i.envMapIntensity=e.bladeEnv},i.userData.sync(),i}function jo(e,t,r,{name:i,fragmentDecl:a=``,cull:s=``}={}){let c=new o({depthPacking:n});return vn(c,n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\n${r}\n${t}`).replace(`#include <begin_vertex>`,`cascadeVertex();
vec3 transformed = gPosition;`),s&&(n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\n${a}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>\n${s}`))},`cascade-depth:${i}`),c}var Mo=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uBoil;
  uniform float uBoilScale;
  uniform float uCharge;

  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vViewZ;
  varying float vDisp;

  ${N}

  void main() {
    vec3 n = normalize(normal);
    // The silhouette churns rather than sitting still: a sphere with a clean
    // outline at this size reads as a bead, and what the panel wants is
    // something with pressure in it.
    float d = snoise(n * uBoilScale + vec3(0.0, uTime * 0.7, uSeed * 5.0));
    vec3 here = position * (1.0 + d * uBoil * (1.0 + uCharge * 0.6));

    vec4 world = modelMatrix * vec4(here, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * n);
    vViewDir = normalize(cameraPosition - world.xyz);
    vDisp = d;

    vec4 mv = viewMatrix * world;
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,No=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uCharge;
  uniform float uFade;
  uniform float uPulse;
  uniform float uFill;
  uniform float uRim;
  uniform float uRimPower;
  uniform float uFilament;
  uniform float uFilamentScale;
  uniform float uFilamentSpeed;
  uniform float uIntensity;
  uniform float uChargeGain;
  uniform float uSoftFade;
  uniform vec3  uColorCore;
  uniform vec3  uColorMid;
  uniform vec3  uColorEdge;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying vec3  vNormalW;
  varying vec3  vViewDir;
  varying float vViewZ;
  varying float vDisp;

  ${N}
  ${P}

  void main() {
    float ndv = clamp(dot(normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0);
    // Weighted toward the axis: the path a view ray takes through a shell is
    // longest looking straight at the middle, so that is where the white goes.
    float core = pow(ndv, max(uFill, 0.05));
    float rim = pow(1.0 - ndv, max(uRimPower, 0.05)) * uRim;

    vec3 fp = vNormalW * uFilamentScale + vec3(0.0, uTime * uFilamentSpeed, uSeed * 9.0);
    float threads = pow(clamp(ridged(fp, 4), 0.0, 1.0), 3.0) * uFilament;

    float wound = 1.0 + uCharge * uChargeGain + uPulse * 0.3;
    float energy = (core + rim + threads) * wound;

    vec3 color = mix(uColorEdge, uColorMid, clamp(core * 1.4, 0.0, 1.0));
    color = mix(color, uColorCore, clamp(pow(core, 2.2) + uCharge * 0.4, 0.0, 1.0));
    color *= energy * uIntensity * uFade;

    float alpha = clamp(energy * 0.85, 0.0, 1.0) * uFade;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    color /= 1.0 + color * 0.1;
    gl_FragColor = vec4(color, alpha);
  }
`;function Po(e){let t=new f({name:`CascadeHeart`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uSeed:e.uSeed,uCharge:e.uCharge,uFade:e.uFade,uPulse:e.uPulse,uBoil:{value:.14},uBoilScale:{value:2.4},uFill:{value:1.6},uRim:{value:.9},uRimPower:{value:2.2},uFilament:{value:1},uFilamentScale:{value:4.2},uFilamentSpeed:{value:.6},uIntensity:{value:1.5},uChargeGain:{value:2.6},uSoftFade:{value:.4},uColorCore:{value:new p},uColorMid:{value:new p},uColorEdge:{value:new p}}),vertexShader:Mo,fragmentShader:No});return t.userData.sync=()=>{let e=w.cascade,n=w.global,r=t.uniforms;r.uBoil.value=e.heartBoil*n.noiseStrength,r.uBoilScale.value=e.heartBoilScale*n.noiseFrequency,r.uFill.value=e.heartFill,r.uRim.value=e.heartRim*n.fresnel,r.uRimPower.value=e.heartRimPower,r.uFilament.value=e.heartFilament*n.shaderIntensity,r.uFilamentScale.value=e.heartFilamentScale*n.noiseFrequency,r.uFilamentSpeed.value=e.heartFilamentSpeed*n.noiseSpeed,r.uIntensity.value=e.heartIntensity*n.shaderIntensity*n.glow,r.uChargeGain.value=e.heartChargeGain,r.uSoftFade.value=e.heartSoftFade,r.uColorCore.value.copy(A(e.colorHeartCore)),r.uColorMid.value.copy(A(e.colorHeart)),r.uColorEdge.value.copy(A(e.colorHeartEdge))},t}var Fo=`
  uniform float uSize;
  varying vec2 vUv;

  void main() {
    vUv = position.xy;
    // Billboarded in view space: the quad's own orientation is thrown away and
    // the corners are offset in the camera's plane, so the halo faces the lens
    // from any angle without the ability having to aim it.
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * uSize;
    gl_Position = projectionMatrix * mv;
  }
`,Io=`
  uniform float uTime;
  uniform float uSeed;
  uniform float uCharge;
  uniform float uFade;
  uniform float uPulse;
  uniform float uGlow;
  uniform float uFalloff;
  uniform float uRays;
  uniform float uRayCount;
  uniform float uRaySharp;
  uniform float uRaySpin;
  uniform float uRingSeat;
  uniform float uRingWidth;
  uniform vec3  uColorInner;
  uniform vec3  uColorOuter;
  uniform float uGlobalGlow;

  varying vec2 vUv;

  ${N}

  #define HTAU 6.283185307179586

  void main() {
    float r = length(vUv) * 2.0;
    if (r > 1.0) discard;

    float body = pow(clamp(1.0 - r, 0.0, 1.0), max(uFalloff, 0.05));

    // Spokes combed out of the burst. Not evenly bright: a hash per spoke keeps
    // the fan from reading as a machined gear.
    float ang = atan(vUv.y, vUv.x) / HTAU + uTime * uRaySpin;
    float cell = ang * max(uRayCount, 1.0);
    float spoke = abs(fract(cell) - 0.5) * 2.0;
    spoke = pow(clamp(1.0 - spoke, 0.0, 1.0), max(uRaySharp, 0.5));
    spoke *= 0.55 + 0.45 * hash11(floor(cell) + uSeed * 3.0);
    spoke *= smoothstep(1.0, 0.25, r) * smoothstep(0.0, 0.16, r) * uRays;

    float ring = 1.0 - smoothstep(0.0, max(uRingWidth, 1e-3), abs(r - clamp(uRingSeat, 0.05, 0.98)));

    float energy = (body + spoke + ring * 0.7) * (1.0 + uCharge * 1.1 + uPulse * 0.4);
    vec3 color = mix(uColorOuter, uColorInner, clamp(body * 1.6 + spoke, 0.0, 1.0));
    color *= energy * uGlow * uFade;

    float alpha = clamp(energy, 0.0, 1.0) * uFade;
    if (alpha < 0.004) discard;

    color *= uGlobalGlow;
    color /= 1.0 + color * 0.14;
    gl_FragColor = vec4(color, alpha);
  }
`;function Lo(e){let t=new f({name:`CascadeHalo`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uSeed:e.uSeed,uCharge:e.uCharge,uFade:e.uFade,uPulse:e.uPulse,uSize:{value:2},uGlow:{value:.5},uFalloff:{value:2.6},uRays:{value:.3},uRayCount:{value:16},uRaySharp:{value:6},uRaySpin:{value:.02},uRingSeat:{value:.62},uRingWidth:{value:.05},uColorInner:{value:new p},uColorOuter:{value:new p}}),vertexShader:Fo,fragmentShader:Io});return t.userData.sync=e=>{let n=w.cascade,r=w.global,i=t.uniforms;i.uSize.value=e,i.uGlow.value=n.haloGlow*r.glow,i.uFalloff.value=n.haloFalloff,i.uRays.value=n.haloRays*r.shaderIntensity,i.uRayCount.value=Math.max(1,Math.round(n.haloRayCount)),i.uRaySharp.value=n.haloRaySharp,i.uRaySpin.value=n.haloRaySpin,i.uRingSeat.value=n.haloRingSeat,i.uRingWidth.value=n.haloRingWidth,i.uColorInner.value.copy(A(n.colorHaloInner)),i.uColorOuter.value.copy(A(n.colorHaloOuter))},t}var Ro=`
  varying vec2  vUv;
  varying float vViewZ;

  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,zo=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uGrown;
  uniform float uFront;
  uniform float uFade;
  uniform float uSeed;
  uniform float uPulse;
  uniform float uFlare;
  uniform float uOpacity;
  uniform float uGlow;

  uniform float uLineWidth;
  uniform float uLineGlow;

  uniform float uStarPoints;
  uniform float uStarOuter;
  uniform float uStarSharp;
  uniform float uStarSpin;
  uniform float uStarInnerScale;
  uniform float uStarInnerGain;

  uniform float uDiamond;
  uniform float uDiamondSeat;
  uniform float uDiamondAspect;
  uniform float uDiamondSpin;

  uniform float uSpear;
  uniform float uSpearFrom;
  uniform float uSpearTo;
  uniform float uSpearWidth;

  uniform float uHooks;
  uniform float uHookCount;
  uniform float uHookSeat;
  uniform float uHookSweep;
  uniform float uHookWidth;
  uniform float uHookSpin;

  uniform float uRibs;
  uniform float uRibCount;
  uniform float uRibLength;
  uniform float uRibWidth;

  uniform float uTicks;
  uniform float uTickCount;
  uniform float uTickSeat;
  uniform float uTickLength;

  uniform float uHub;
  uniform float uHubRing;
  uniform float uHubDot;

  uniform float uWash;
  uniform float uWashFalloff;
  uniform float uGrain;
  uniform float uGrainScale;

  uniform vec3  uColorLine;
  uniform vec3  uColorCore;
  uniform vec3  uColorDeep;
  uniform vec3  uColorWash;
  uniform vec3  uColorFront;

  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vViewZ;

  ${N}
  ${P}

  #define MTAU 6.283185307179586
  #define MPI  3.141592653589793

  /**
   * A line of live width, antialiased and energy conserving.
   *
   * The width is floored at the pixel footprint and the brightness scaled back
   * by however far it had to open — so a rib the camera is looking along gets
   * wider and dimmer instead of breaking into a dotted line. This is the single
   * most important function in the file.
   */
  float stroke(float d, float w, float aa) {
    float ww = max(w, aa);
    return (1.0 - smoothstep(0.0, ww, abs(d))) * (w / ww);
  }

  /** The inside of a field, antialiased. */
  float solid(float d, float aa) {
    return 1.0 - smoothstep(-aa, aa, d);
  }

  /**
   * Distance to a segment whose half-width runs from wa at a to wb at b.
   *
   * Most of the mark is this: with wb at zero it is a spearhead, with both ends
   * equal it is a rib, and at a tenth of the size it is a tick.
   */
  float taper(vec2 p, vec2 a, vec2 b, float wa, float wb) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    return length(pa - ba * h) - mix(wa, wb, h);
  }

  /**
   * Distance to a circular arc of radius ra swept from -half to +half about
   * the +x axis, with the stroke tapering along its own sweep.
   *
   * The curls in the middle of the reference mark are barbed: thick where they
   * leave the hub and closing to a point where they end. A constant-width arc
   * reads as a washer.
   */
  float hook(vec2 p, float ra, float sweep, float wa, float wb) {
    float ang = atan(p.y, p.x);
    float k = clamp(ang / max(sweep, 1e-4), -1.0, 1.0);
    if (abs(ang) <= sweep) {
      float w = mix(wa, wb, (k * 0.5 + 0.5));
      return abs(length(p) - ra) - w;
    }
    // Past either end, the distance to the cap that closes it.
    float e = sign(ang) * sweep;
    vec2 tip = vec2(cos(e), sin(e)) * ra;
    return length(p - tip) - (sign(ang) > 0.0 ? wb : wa);
  }

  /**
   * Exact SDF of an n-pointed star (after iq).
   *
   * The sharp argument runs from 2 to the point count, and it is the wrong way
   * round from what the name suggests: **2 is the regular polygon** and the
   * point count is the sharpest star. At 4 points, values around 3.2 give the
   * long concave barbs the reference sheet is built on; 2 gives a square, which
   * is what a mis-set value looks like.
   */
  float starSDF(vec2 p, float radius, float points, float sharp) {
    float n = max(points, 2.0);
    float m = clamp(sharp, 2.0, n);
    float an = MPI / n;
    float en = MPI / m;
    vec2 acs = vec2(cos(an), sin(an));
    vec2 ecs = vec2(cos(en), sin(en));

    float bn = mod(atan(p.x, p.y), 2.0 * an) - an;
    vec2 q = length(p) * vec2(cos(bn), abs(sin(bn)));
    q -= radius * acs;
    q += ecs * clamp(-dot(q, ecs), 0.0, radius * acs.y / ecs.y);
    return length(q) * sign(q.x);
  }

  float ndot(vec2 a, vec2 b) { return a.x * b.x - a.y * b.y; }

  /** Exact SDF of a rhombus with half-diagonals b (after iq). */
  float rhombusSDF(vec2 p, vec2 b) {
    vec2 q = abs(p);
    float h = clamp(ndot(b - 2.0 * q, b) / max(dot(b, b), 1e-6), -1.0, 1.0);
    float d = length(q - 0.5 * b * vec2(1.0 - h, 1.0 + h));
    return d * sign(q.x * b.y + q.y * b.x - b.x * b.y);
  }

  void main() {
    // Metres from the centre. Everything below is in metres.
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float r = length(p);

    float aa = fwidth(r) + 1e-4;
    // How much floor one pixel covers. Fine detail is faded out as it outgrows
    // its own features, which is what a mip chain does for a texture.
    float footprint = max(fwidth(p.x), fwidth(p.y));
    float detail = 1.0 - smoothstep(0.02, 0.15, footprint);

    float reach = uRadius * uStarOuter;
    if (r > reach + 0.6) discard;

    // The mark is cut *outward*, so nothing exists past the front.
    float open = 1.0 - smoothstep(uGrown - 0.28, uGrown + 0.1, r);
    if (open < 0.002) discard;

    float beat = 1.0 + uPulse + uFlare * 1.6;
    float width = uLineWidth * (1.0 + uFlare * 0.35);

    float lines = 0.0;
    float cores = 0.0;

    /* ---- the star, and the smaller one inside it ---- */
    float spin = uTime * uStarSpin * MTAU;
    vec2 ps = rot2(spin) * p;
    float star = starSDF(ps, uRadius * uStarOuter, uStarPoints, uStarSharp);
    lines += stroke(star, width, aa) * uLineGlow;

    vec2 pi = rot2(-spin * 1.7 + MPI / max(uStarPoints, 2.0)) * p;
    float inner = starSDF(pi, uRadius * uStarOuter * uStarInnerScale, uStarPoints, uStarSharp + 0.5);
    lines += stroke(inner, width * 0.8, aa) * uLineGlow * uStarInnerGain;

    /* ---- the diamond that frames them ---- */
    vec2 pd = rot2(uTime * uDiamondSpin * MTAU + MPI * 0.25) * p;
    float seat = uRadius * uDiamondSeat;
    float diamond = rhombusSDF(pd, vec2(seat, seat * uDiamondAspect));
    lines += stroke(diamond, width * 1.25, aa) * uLineGlow * uDiamond;

    /* ---- the ribs combed down each edge of it ---- */
    if (uRibs > 0.001 && detail > 0.01) {
      // Walked around the rhombus in its own frame: each rib is a short taper
      // struck inward from a point on the edge, so they fan with the shape
      // instead of radiating from the middle.
      float ribs = max(floor(uRibCount), 1.0);
      vec2 q = abs(pd);
      float edge = q.x / max(seat, 1e-4) + q.y / max(seat * uDiamondAspect, 1e-4);
      float along = q.x / max(seat, 1e-4);
      float cell = fract(along * ribs);
      float bar = 1.0 - smoothstep(uRibWidth * 0.5, uRibWidth, abs(cell - 0.5) * 2.0);
      float band = 1.0 - smoothstep(0.0, uRibLength, abs(edge - 1.0));
      lines += bar * band * uRibs * detail;
    }

    /* ---- the spearheads on the star's points ---- */
    if (uSpear > 0.001) {
      float points = max(floor(uStarPoints), 2.0);
      float sector = MTAU / points;
      // Folded the way starSDF folds — atan(x, y), so the first point is on +Y.
      // Measured from +X instead and the barbs come out on the star's *waists*,
      // which reads as a compass rose rather than as a barbed mark.
      float ang = atan(ps.x, ps.y);
      float local = mod(ang + sector * 0.5, sector) - sector * 0.5;
      vec2 pf = vec2(sin(local), cos(local)) * length(ps);
      float d = taper(
        pf,
        vec2(0.0, uRadius * uSpearFrom),
        vec2(0.0, uRadius * uSpearTo),
        uRadius * uSpearWidth,
        0.0
      );
      // Ramped along its own length rather than filled flat: a solid wedge on
      // the floor reads as a paper cutout, and the gradient is what makes it a
      // barb driven outward.
      float along = clamp((length(ps) / max(uRadius, 0.05) - uSpearFrom) /
                          max(uSpearTo - uSpearFrom, 1e-3), 0.0, 1.0);
      float head = solid(d, aa) * mix(0.35, 1.0, along);
      lines += head * uSpear;
      cores += head * uSpear * along * 0.35;
    }

    /* ---- the knot of hooks in the middle ---- */
    if (uHooks > 0.001) {
      float count = max(floor(uHookCount), 1.0);
      float sector = MTAU / count;
      float turn = uTime * uHookSpin * MTAU;
      float ang = atan(p.y, p.x) - turn;
      float local = mod(ang + sector * 0.5, sector) - sector * 0.5;
      vec2 ph = vec2(cos(local), sin(local)) * r;
      float d = hook(
        ph,
        uRadius * uHookSeat,
        uHookSweep,
        uRadius * uHookWidth,
        uRadius * uHookWidth * 0.06
      );
      float curl = solid(d, aa);
      lines += curl * uHooks;
      cores += curl * uHooks * 0.28;
    }

    /* ---- ticks around the rim ---- */
    if (uTicks > 0.001 && detail > 0.01) {
      float count = max(floor(uTickCount), 1.0);
      float sector = MTAU / count;
      float ang = atan(p.x, p.y) + uTime * uStarSpin * MTAU * 0.5;
      float local = mod(ang + sector * 0.5, sector) - sector * 0.5;
      vec2 pt = vec2(cos(local), sin(local)) * r;
      float d = taper(
        pt,
        vec2(uRadius * uTickSeat, 0.0),
        vec2(uRadius * (uTickSeat + uTickLength), 0.0),
        width * 1.1,
        0.0
      );
      lines += solid(d, aa) * uTicks * detail;
    }

    /* ---- the hub ---- */
    float hub = stroke(r - uRadius * uHubRing, width * 1.1, aa) * uLineGlow;
    hub += solid(r - uRadius * uHubDot, aa) * 1.4;
    lines += hub * uHub;
    cores += solid(r - uRadius * uHubDot, aa) * uHub;

    /* ---- the wash inside it all ---- */
    // Bounded by the star rather than by a circle, so the fill has the mark's
    // own shape and the barbs read as solid rather than as outlines with a disc
    // behind them.
    float body = solid(star, aa * 2.0);
    float wash = body * pow(clamp(1.0 - r / max(reach, 0.05), 0.0, 1.0), max(uWashFalloff, 0.05));
    float grain = (snoise01(vec3(p * uGrainScale, uSeed * 3.0 + uTime * 0.12)) - 0.5) * uGrain;
    wash *= 1.0 + grain * detail;
    wash *= uWash;

    /* ---- the front racing out to the boundary ---- */
    float front = (1.0 - smoothstep(0.0, 0.4, abs(r - uGrown))) * uFront;

    /* ---- put it together ---- */
    vec3 color = mix(uColorLine, uColorCore, clamp(lines * 0.16 + cores * 0.5, 0.0, 1.0)) * lines * beat;
    color += uColorDeep * body * clamp(1.0 - lines, 0.0, 1.0) * uWash * 0.35;
    color += uColorWash * wash * beat;
    color += uColorFront * front * 2.4;

    float alpha = clamp(lines * 0.9 + wash + front, 0.0, 1.0);
    alpha *= open * uFade * uOpacity;
    if (alpha < 0.004) discard;

    color *= uGlow * uGlobalGlow;
    // The soft ceiling every additive pass in this project ends on: the terms
    // above are independent and stack, and a spearhead sitting on the diamond
    // sitting in the wash sums past ten without it.
    color /= 1.0 + color * 0.16;

    gl_FragColor = vec4(color, alpha);
  }
`;function Bo(){let e=new f({name:`CascadeMark`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uQuadSize:{value:12},uRadius:{value:4},uGrown:{value:0},uFront:{value:0},uFade:{value:1},uSeed:{value:0},uPulse:{value:0},uFlare:{value:0},uOpacity:{value:1},uGlow:{value:1},uLineWidth:{value:.034},uLineGlow:{value:1.7},uStarPoints:{value:4},uStarOuter:{value:1},uStarSharp:{value:2.25},uStarSpin:{value:.011},uStarInnerScale:{value:.62},uStarInnerGain:{value:.75},uDiamond:{value:1},uDiamondSeat:{value:.8},uDiamondAspect:{value:1},uDiamondSpin:{value:-.008},uSpear:{value:1},uSpearFrom:{value:.5},uSpearTo:{value:1.05},uSpearWidth:{value:.075},uHooks:{value:1},uHookCount:{value:4},uHookSeat:{value:.3},uHookSweep:{value:1.25},uHookWidth:{value:.05},uHookSpin:{value:.02},uRibs:{value:.55},uRibCount:{value:9},uRibLength:{value:.16},uRibWidth:{value:.22},uTicks:{value:.6},uTickCount:{value:32},uTickSeat:{value:.86},uTickLength:{value:.07},uHub:{value:1},uHubRing:{value:.15},uHubDot:{value:.05},uWash:{value:.3},uWashFalloff:{value:1.6},uGrain:{value:.45},uGrainScale:{value:2.4},uColorLine:{value:new p},uColorCore:{value:new p},uColorDeep:{value:new p},uColorWash:{value:new p},uColorFront:{value:new p}}),vertexShader:Ro,fragmentShader:zo});return e.userData.sync=t=>{let n=w.cascade,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uGrown.value=t.grown,i.uFront.value=t.front,i.uPulse.value=t.pulse*n.pulseDepth,i.uFlare.value=t.flare,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uLineWidth.value=n.markLineWidth,i.uLineGlow.value=n.markLineGlow*r.shaderIntensity,i.uStarPoints.value=Math.max(2,Math.round(n.markPoints)),i.uStarOuter.value=n.markStarOuter,i.uStarSharp.value=n.markStarSharp,i.uStarSpin.value=n.markStarSpin,i.uStarInnerScale.value=n.markInnerScale,i.uStarInnerGain.value=n.markInnerGain,i.uDiamond.value=n.markDiamond*r.shaderIntensity,i.uDiamondSeat.value=n.markDiamondSeat,i.uDiamondAspect.value=n.markDiamondAspect,i.uDiamondSpin.value=n.markDiamondSpin,i.uSpear.value=n.markSpear*r.shaderIntensity,i.uSpearFrom.value=n.markSpearFrom,i.uSpearTo.value=n.markSpearTo,i.uSpearWidth.value=n.markSpearWidth,i.uHooks.value=n.markHooks*r.shaderIntensity,i.uHookCount.value=Math.max(1,Math.round(n.markHookCount)),i.uHookSeat.value=n.markHookSeat,i.uHookSweep.value=n.markHookSweep,i.uHookWidth.value=n.markHookWidth,i.uHookSpin.value=n.markHookSpin,i.uRibs.value=n.markRibs*r.shaderIntensity,i.uRibCount.value=Math.max(1,Math.round(n.markRibCount)),i.uRibLength.value=n.markRibLength,i.uRibWidth.value=n.markRibWidth,i.uTicks.value=n.markTicks*r.shaderIntensity,i.uTickCount.value=Math.max(1,Math.round(n.markTickCount)),i.uTickSeat.value=n.markTickSeat,i.uTickLength.value=n.markTickLength,i.uHub.value=n.markHub*r.shaderIntensity,i.uHubRing.value=n.markHubRing,i.uHubDot.value=n.markHubDot,i.uWash.value=n.markWash,i.uWashFalloff.value=n.markWashFalloff,i.uGrain.value=n.markGrain*r.noiseStrength,i.uGrainScale.value=n.markGrainScale*r.noiseFrequency,i.uOpacity.value=n.markOpacity*r.opacity,i.uGlow.value=n.markGlow*r.glow,i.uColorLine.value.copy(A(n.colorMarkLine)),i.uColorCore.value.copy(A(n.colorMarkCore)),i.uColorDeep.value.copy(A(n.colorMarkDeep)),i.uColorWash.value.copy(A(n.colorMarkWash)),i.uColorFront.value.copy(A(n.colorFront))},e}var Vo=`
  varying vec2  vUv;
  varying float vViewZ;

  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Ho=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uGrown;
  uniform float uFade;
  uniform float uSeed;
  uniform float uPulse;
  uniform float uFlare;
  uniform float uOpacity;
  uniform float uGlow;

  uniform float uPool;
  uniform float uPoolFalloff;
  uniform float uLip;
  uniform float uLipSeat;
  uniform float uLipWidth;
  uniform float uSpill;
  uniform float uSpillReach;
  uniform float uSpillFalloff;
  uniform float uWobble;
  uniform float uWobbleLobes;
  uniform float uWobbleSpeed;
  uniform float uGrain;
  uniform float uGrainScale;
  uniform float uSweep;
  uniform float uSweepSpeed;
  uniform float uSweepWidth;

  uniform vec3  uColorCore;
  uniform vec3  uColorPool;
  uniform vec3  uColorRim;

  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vViewZ;

  ${N}
  ${P}

  #define GTAU 6.283185307179586

  /** A band of live width, antialiased and energy conserving. */
  float band(float d, float w, float aa) {
    float ww = max(w, aa);
    return (1.0 - smoothstep(0.0, ww, abs(d))) * (w / ww);
  }

  void main() {
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float r = length(p);
    float ang = atan(p.y, p.x);

    float aa = fwidth(r) + 1e-4;
    float footprint = max(fwidth(p.x), fwidth(p.y));
    float detail = 1.0 - smoothstep(0.02, 0.16, footprint);

    float outer = uRadius * uSpillReach;
    if (r > outer + 0.4) discard;

    float open = 1.0 - smoothstep(uGrown - 0.5, uGrown + 0.2, r);
    if (open < 0.002) discard;

    // The boundary is never quite a circle. Damped by the footprint, or the
    // wobble that reads as life up close reads as a serrated edge far away.
    float wobble = sin(ang * uWobbleLobes + uTime * uWobbleSpeed + uSeed * 5.0) * uWobble * detail;
    float edge = uRadius * (1.0 + wobble);

    float beat = 1.0 + uPulse + uFlare * 2.0;

    /* ---- the pool ---- */
    float pool = pow(clamp(1.0 - r / max(edge, 0.05), 0.0, 1.0), max(uPoolFalloff, 0.05)) * uPool;

    /* ---- the lip just inside the boundary ---- */
    float lip = band(r - edge * uLipSeat, uLipWidth, aa) * uLip;

    /* ---- the spill past it ---- */
    float spill = pow(clamp(1.0 - r / max(outer, 0.05), 0.0, 1.0), max(uSpillFalloff, 0.05)) * uSpill;

    /* ---- a read head turning round the pool ---- */
    // Slow, wide and faint: it is what keeps a static disc from looking like a
    // decal, and it is the only moving thing in this layer.
    float head = fract(ang / GTAU - uTime * uSweepSpeed);
    head = 1.0 - smoothstep(0.0, max(uSweepWidth, 1e-3), min(head, 1.0 - head));
    float sweep = head * uSweep * pool;

    float grain = (snoise01(vec3(p * uGrainScale, uSeed * 2.0 + uTime * 0.2)) - 0.5) * uGrain;
    pool *= 1.0 + grain * detail;

    float energy = pool + lip + spill + sweep;
    vec3 color = mix(uColorPool, uColorCore, clamp(pool * 1.6 + sweep, 0.0, 1.0)) * (pool + sweep);
    color += uColorRim * lip;
    color += uColorPool * spill;
    color *= beat;

    float alpha = clamp(energy, 0.0, 1.0) * open * uFade * uOpacity;
    if (alpha < 0.004) discard;

    color *= uGlow * uGlobalGlow;
    color /= 1.0 + color * 0.18;

    gl_FragColor = vec4(color, alpha);
  }
`;function Uo(){let e=new f({name:`CascadeGlow`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uQuadSize:{value:12},uRadius:{value:4},uGrown:{value:0},uFade:{value:1},uSeed:{value:0},uPulse:{value:0},uFlare:{value:0},uOpacity:{value:1},uGlow:{value:1},uPool:{value:.85},uPoolFalloff:{value:1.7},uLip:{value:1.1},uLipSeat:{value:.9},uLipWidth:{value:.16},uSpill:{value:.22},uSpillReach:{value:1.45},uSpillFalloff:{value:2.6},uWobble:{value:.02},uWobbleLobes:{value:5},uWobbleSpeed:{value:.5},uGrain:{value:.3},uGrainScale:{value:1.6},uSweep:{value:.5},uSweepSpeed:{value:.09},uSweepWidth:{value:.18},uColorCore:{value:new p},uColorPool:{value:new p},uColorRim:{value:new p}}),vertexShader:Vo,fragmentShader:Ho});return e.userData.sync=t=>{let n=w.cascade,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uGrown.value=t.grown,i.uPulse.value=t.pulse*n.pulseDepth,i.uFlare.value=t.flare,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uPool.value=n.glowPool,i.uPoolFalloff.value=n.glowPoolFalloff,i.uLip.value=n.glowLip*r.shaderIntensity,i.uLipSeat.value=n.glowLipSeat,i.uLipWidth.value=n.glowLipWidth,i.uSpill.value=n.glowSpill,i.uSpillReach.value=n.glowSpillReach,i.uSpillFalloff.value=n.glowSpillFalloff,i.uWobble.value=n.glowWobble*r.noiseStrength,i.uWobbleLobes.value=n.glowWobbleLobes,i.uWobbleSpeed.value=n.glowWobbleSpeed*r.noiseSpeed,i.uGrain.value=n.glowGrain*r.noiseStrength,i.uGrainScale.value=n.glowGrainScale*r.noiseFrequency,i.uSweep.value=n.glowSweep,i.uSweepSpeed.value=n.glowSweepSpeed,i.uSweepWidth.value=n.glowSweepWidth,i.uOpacity.value=n.glowOpacity*r.opacity,i.uGlow.value=n.glowGlow*r.glow,i.uColorCore.value.copy(A(n.colorGlowCore)),i.uColorPool.value.copy(A(n.colorGlowPool)),i.uColorRim.value.copy(A(n.colorGlowRim))},e}var Wo=`
  #define WTAU 6.283185307179586
  #define WPI  3.141592653589793

  attribute float aWisp;

  uniform float uTime;
  uniform vec3  uCentre;
  uniform float uCount;
  uniform float uSeed;
  uniform float uRadius;
  uniform float uSeat;
  uniform float uSeatJitter;
  uniform float uSpread;
  uniform float uHeight;
  uniform float uHeightJitter;
  uniform float uRise;
  uniform float uLength;
  uniform float uWander;
  uniform float uWanderScale;
  uniform float uWanderSpeed;
  uniform float uSwirl;
  uniform float uDraw;
  uniform float uDrawAt;
  uniform float uWidth;
  uniform float uWidthBias;
  uniform float uGrow;

  varying float vClimb;
  varying float vAcross;
  varying float vAlong;
  varying float vSeed;
  varying float vViewZ;

  ${N}

  /**
   * The spine, as a function of how far up the climb it is.
   *
   * Every argument is per-wisp dice; nothing is stored. Called three times per
   * vertex so the tangent can be taken by finite difference — a wisp that
   * billboards about a straight vertical instead of its own curve twists
   * visibly wherever the S is steepest.
   */
  vec3 wispSpine(float c, float bearing, float seat, float height, float dice) {
    float k = clamp(c, 0.0, 1.0);

    // Drawn in toward the axis over the top stretch of the climb: this is the
    // term that ties the layer to the crown.
    float pull = smoothstep(clamp(uDrawAt, 0.0, 0.98), 1.0, k);
    float radius = seat * mix(1.0, clamp(uDraw, 0.0, 1.0), pull);
    float turn = bearing + k * uSwirl;

    vec3 here = uCentre + vec3(cos(turn), 0.0, sin(turn)) * radius;
    here.y += k * height;

    // Two octaves of wander, the second at a third of the amplitude and three
    // times the rate — one sine is a wave, two are a wisp.
    float t = uTime * uWanderSpeed;
    float amp = uWander * smoothstep(0.0, 0.25, k);
    here.x += snoise(vec3(k * uWanderScale, t, dice * 11.0)) * amp;
    here.z += snoise(vec3(k * uWanderScale + 19.7, t, dice * 11.0 + 3.3)) * amp;
    here.x += snoise(vec3(k * uWanderScale * 3.0, t * 1.7, dice * 5.0)) * amp * 0.33;
    here.z += snoise(vec3(k * uWanderScale * 3.0 + 7.1, t * 1.7, dice * 5.0 + 2.1)) * amp * 0.33;

    return here;
  }

  void main() {
    float id = aWisp;
    float d0 = hash11(id * 1.37 + uSeed * 0.7);
    float d1 = hash11(id * 2.71 + uSeed * 1.9);
    float d2 = hash11(id * 3.93 + uSeed * 2.7);

    float count = max(uCount, 1.0);
    float bearing = (id + (d0 - 0.5) * uSpread) / count * WTAU + uSeed;
    float seat = uRadius * uSeat * mix(1.0 - uSeatJitter, 1.0, d1);
    float height = uHeight * mix(1.0 - uHeightJitter, 1.0 + uHeightJitter, d2) * max(uGrow, 0.0);

    // One loop per wisp, offset by its own dice so the layer never pulses. The
    // window runs from below the floor to past the top, and the ends are faded
    // in the fragment stage rather than clipped here.
    float span = 1.0 + uLength;
    float base = fract(uTime * uRise + d0) * span - uLength;
    float climb = base + position.x * uLength;

    vec3 here = wispSpine(climb, bearing, seat, height, d0);
    vec3 ahead = wispSpine(climb + 0.02, bearing, seat, height, d0);
    vec3 behind = wispSpine(climb - 0.02, bearing, seat, height, d0);
    vec3 tangent = normalize(ahead - behind + vec3(0.0, 1e-4, 0.0));

    vec3 view = normalize(cameraPosition - here);
    vec3 across = cross(tangent, view);
    float len = length(across);
    // Dead on the spine, and the ribbon has no plane to open in. Fall back to
    // anything perpendicular rather than collapsing to a line.
    across = len > 1e-4 ? across / len : normalize(cross(tangent, vec3(1.0, 0.0, 0.0)));

    // Widest low and closing as it climbs — smoke opens as it rises, but a
    // wisp is what is left of it, and what is left thins.
    float k = clamp(climb, 0.0, 1.0);
    float profile = pow(1.0 - k, max(uWidthBias, 0.05)) * sin(clamp(k, 0.0, 1.0) * WPI * 0.85 + 0.25);
    float w = uWidth * height * max(profile, 0.0);

    vec3 world = here + across * (position.y * w);

    vClimb = climb;
    vAcross = position.y;
    vAlong = position.x;
    vSeed = d0;

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Go=`
  uniform float uTime;
  uniform float uFade;
  uniform float uPulse;
  uniform float uCharge;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uIntensity;
  uniform float uSoftEdge;
  uniform float uErode;
  uniform float uErodeScale;
  uniform float uErodeSpeed;
  uniform float uHeadFade;
  uniform float uTailFade;
  uniform float uSoftFade;
  uniform vec3  uColorRoot;
  uniform vec3  uColorBody;
  uniform vec3  uColorTip;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying float vClimb;
  varying float vAcross;
  varying float vAlong;
  varying float vSeed;
  varying float vViewZ;

  ${N}
  ${P}

  void main() {
    // Outside its own climb the wisp does not exist — this is what the ends of
    // the loop look like, and it costs one smoothstep rather than a branch.
    float live = smoothstep(0.0, uTailFade, vClimb) * (1.0 - smoothstep(1.0 - uHeadFade, 1.0, vClimb));
    if (live < 0.004) discard;

    // Across the ribbon: soft on both sides, and never a hard edge — this layer
    // has no silhouette, it is the one thing in the ability that is only light.
    float across = pow(clamp(1.0 - abs(vAcross), 0.0, 1.0), max(uSoftEdge, 0.05));

    // Eaten along its length, in its own space, so the break-up travels with it
    // rather than the wisp sliding through a field.
    float erode = snoise01(vec3(vAlong * uErodeScale, vClimb * uErodeScale * 0.5 - uTime * uErodeSpeed, vSeed * 23.0));
    erode = mix(1.0, erode, clamp(uErode, 0.0, 1.0));

    float energy = across * erode * live * (1.0 + uPulse * 0.5 + uCharge * 0.6);

    vec3 color = mix(uColorRoot, uColorBody, smoothstep(0.0, 0.4, vClimb));
    color = mix(color, uColorTip, smoothstep(0.35, 1.0, vClimb));
    color *= energy * uIntensity * uFade;

    float alpha = clamp(energy, 0.0, 1.0) * uFade * uOpacity;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    color /= 1.0 + color * 0.12;
    gl_FragColor = vec4(color, alpha);
  }
`;function Ko(){let e=new f({name:`CascadeWisp`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uCentre:{value:new h},uCount:{value:12},uSeed:{value:0},uRadius:{value:4},uSeat:{value:.62},uSeatJitter:{value:.45},uSpread:{value:.8},uHeight:{value:4.2},uHeightJitter:{value:.3},uRise:{value:.16},uLength:{value:.62},uWander:{value:.55},uWanderScale:{value:1.7},uWanderSpeed:{value:.35},uSwirl:{value:.9},uDraw:{value:.22},uDrawAt:{value:.45},uWidth:{value:.09},uWidthBias:{value:.5},uGrow:{value:0},uFade:{value:1},uPulse:{value:0},uCharge:{value:0},uOpacity:{value:1},uGlow:{value:1},uIntensity:{value:1.3},uSoftEdge:{value:1.5},uErode:{value:.55},uErodeScale:{value:3.4},uErodeSpeed:{value:.5},uHeadFade:{value:.45},uTailFade:{value:.12},uSoftFade:{value:.5},uColorRoot:{value:new p},uColorBody:{value:new p},uColorTip:{value:new p}}),vertexShader:Wo,fragmentShader:Go});return e.userData.sync=t=>{let n=w.cascade,r=w.global,i=e.uniforms;i.uCentre.value.copy(t.centre),i.uRadius.value=t.radius,i.uCount.value=Math.max(1,t.count),i.uGrow.value=t.grow,i.uPulse.value=t.pulse*n.pulseDepth,i.uCharge.value=t.charge,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uSeat.value=n.wispSeat,i.uSeatJitter.value=n.wispSeatJitter*r.randomness,i.uSpread.value=n.wispSpread*r.randomness,i.uHeight.value=n.wispHeight,i.uHeightJitter.value=n.wispHeightJitter*r.randomness,i.uRise.value=n.wispRise*r.animationSpeed,i.uLength.value=n.wispLength,i.uWander.value=n.wispWander*r.noiseStrength,i.uWanderScale.value=n.wispWanderScale*r.noiseFrequency,i.uWanderSpeed.value=n.wispWanderSpeed*r.noiseSpeed,i.uSwirl.value=n.wispSwirl,i.uDraw.value=n.wispDraw,i.uDrawAt.value=n.wispDrawAt,i.uWidth.value=n.wispWidth,i.uWidthBias.value=n.wispWidthBias,i.uIntensity.value=n.wispIntensity*r.shaderIntensity,i.uSoftEdge.value=n.wispSoftEdge,i.uErode.value=n.wispErode*r.noiseStrength,i.uErodeScale.value=n.wispErodeScale*r.noiseFrequency,i.uErodeSpeed.value=n.wispErodeSpeed*r.noiseSpeed,i.uHeadFade.value=n.wispHeadFade,i.uTailFade.value=n.wispTailFade,i.uSoftFade.value=n.wispSoftFade,i.uOpacity.value=n.wispOpacity*r.opacity,i.uGlow.value=n.wispGlow*r.glow,i.uColorRoot.value.copy(A(n.colorWispRoot)),i.uColorBody.value.copy(A(n.colorWispBody)),i.uColorTip.value.copy(A(n.colorWispTip))},e}var qo=Math.PI*2,Jo=Math.PI*(3-Math.sqrt(5)),Yo=56,Xo=8,Zo=28,Qo=16,$o=4,Q={},es=new h,ts=new h,ns=new h,rs=new h,is=new h,as=new h,os=new h;function ss(e){let t=T((Math.sin(e)+Math.sin(e*1.5+2.31)*.62)/1.62*.5+.5);return t*t*(3-2*t)*t}var cs=class extends je{constructor(e){super(`cascade`,e)}get handlesOwnHits(){return!0}createShaders(){let e=this.ctx.environment;this._blades=yo(),this.glowGeometry=new C(1,1,1,1).rotateX(-Math.PI/2),this.glowMaterial=Uo(),this.glow=this._ground(this.glowGeometry,this.glowMaterial,`CascadeGlow`,5),this.markGeometry=new C(1,1,1,1).rotateX(-Math.PI/2),this.markMaterial=Bo(),this.mark=this._ground(this.markGeometry,this.markMaterial,`CascadeMark`,7),this.wispGeometry=vo({wisps:Zo,nodes:40,across:3}),this.wispMaterial=Ko(),this.wisps=new s(this.wispGeometry,this.wispMaterial),this.wisps.name=`CascadeWisps`,this.wisps.layers.set(j.VFX),this.wisps.renderOrder=11,this.wisps.frustumCulled=!1,this.wisps.matrixAutoUpdate=!1,this.wisps.visible=!1,this.group.add(this.wisps),this.crownGeometry=go({blades:Yo,nodes:20,sides:8}),this.crownMaterial=Eo(e,this._blades),this.crown=this._solid(this.crownGeometry,this.crownMaterial,`CascadeCrown`),this._crownDir=this.crownGeometry.attributes.aDir,this._crownShape=this.crownGeometry.attributes.aShape,this.volleyGeometry=_o({shots:Xo,nodes:20,sides:8}),this.volleyMaterial=Ao(e,this._blades),this.volley=this._solid(this.volleyGeometry,this.volleyMaterial,`CascadeVolley`),this._volleyFrom=this.volleyGeometry.attributes.aFrom,this._volleyTo=this.volleyGeometry.attributes.aTo,this._volleyState=this.volleyGeometry.attributes.aState,this.heartGeometry=new g(1,4),this.heartMaterial=Po(this._blades),this.heart=new s(this.heartGeometry,this.heartMaterial),this.heart.name=`CascadeHeart`,this.heart.layers.set(j.VFX),this.heart.renderOrder=16,this.heart.frustumCulled=!1,this.heart.visible=!1,this.group.add(this.heart),this.haloGeometry=new C(1,1,1,1),this.haloMaterial=Lo(this._blades),this.halo=new s(this.haloGeometry,this.haloMaterial),this.halo.name=`CascadeHalo`,this.halo.layers.set(j.VFX),this.halo.renderOrder=10,this.halo.frustumCulled=!1,this.halo.visible=!1,this.group.add(this.halo),this._shots=[];for(let e=0;e<Xo;e++)this._shots.push({index:e,age:0,life:1,pending:null,lethal:!1,blade:-1,dirX:0,dirZ:1,curve:0});this._queued=[];for(let e=0;e<Qo;e++)this._queued.push({active:!1,timer:0,dummy:null,lethal:!1});this._present=new Float32Array(Yo),this._regrow=new Float32Array(Yo),this._seed=0,this._markTime=0,this._markDistance=0,this._pulsePhase=0,this._pulse=0,this._charge=0,this._flare=0,this._fireTimer=0,this._chargeTimer=0,this._mark=null,this._targets=[],this._curveSide=1,this._crownAt=new h,this._groundState={radius:1,quadSize:1,grown:0,front:0,pulse:0,flare:0,fade:1,seed:0},this._wispState={centre:new h,radius:1,count:1,grow:0,pulse:0,charge:0,fade:1,seed:0}}_ground(e,t,n,r){let i=new s(e,t);return i.name=n,i.layers.set(j.VFX),i.renderOrder=r,i.frustumCulled=!1,i.visible=!1,this.group.add(i),i}_solid(e,t,n){let r=new s(e,t);return r.name=n,r.customDepthMaterial=t.userData.depth,r.castShadow=!0,r.receiveShadow=!0,r.layers.set(j.SHAPED),r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.visible=!1,this.group.add(r),r}createParticles(){let e=this.ctx.particles;this.motes=e.get(`cascade.motes`,{capacity:4e3,shape:L.SOFT,additive:!0,curl:!0,softFade:.35}),this.motes.uniforms.uDrag.value=1.2,this.motes.uniforms.uEndSize.value=.14,this.motes.uniforms.uSizeIn.value=.05,this.motes.uniforms.uFadeIn.value=.06,this.motes.uniforms.uFadeOut.value=.45,this.sparks=e.get(`cascade.sparks`,{capacity:3600,shape:L.STREAK,additive:!0,softFade:.25}),this.sparks.uniforms.uDrag.value=2.4,this.sparks.uniforms.uEndSize.value=.25,this.sparks.uniforms.uSizeIn.value=.02,this.sparks.uniforms.uFadeIn.value=.02,this.sparks.uniforms.uFadeOut.value=.35,this.chips=e.get(`cascade.chips`,{capacity:1600,shape:L.CHIP,additive:!1,lit:!0,softFade:.25}),this.chips.uniforms.uDrag.value=1.1,this.chips.uniforms.uEndSize.value=.7,this.chips.uniforms.uSizeIn.value=.04,this.chips.uniforms.uFadeIn.value=.05,this.chips.uniforms.uFadeOut.value=.4,this.mist=e.get(`cascade.mist`,{capacity:2200,shape:L.SMOKE,additive:!1,curl:!0,softFade:1.1}),this.mist.uniforms.uDrag.value=2,this.mist.uniforms.uEndSize.value=2.9,this.mist.uniforms.uSizeIn.value=.15,this.mist.uniforms.uFadeIn.value=.22,this.mist.uniforms.uFadeOut.value=.32,this.moteEmitter=new R,this.sparkEmitter=new R,this.mistEmitter=new R}get impactDuration(){return Math.max(.05,w.cascade.lifetime*w.global.lifetime)}get fadeDuration(){return Math.max(.05,w.cascade.fadeTime)}lightShimmer(){let e=w.cascade;return 1-e.lightPulse*.5+e.lightPulse*this._pulse+this._charge*.3+this._flare}get instanceCount(){return this.crownGeometry.instanceCount+this.volleyGeometry.instanceCount+this.wispGeometry.instanceCount}get radius(){return Math.max(.05,w.cascade.zoneRadius)}_handPoint(e){let t=w.cascade;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_centrePoint(e){return this.pointAt(1,e).setY(0)}_frontPoint(e){let t=this.phase===M.TRAVEL?this.u:1;return this.pointAt(t,e).setY(.12)}_crownPoint(e){let t=w.cascade;return this._centrePoint(e),e.y=t.crownHeight-t.crownRise*(1-this._crownLift())+Math.sin(F.uTime.value*t.crownBobSpeed*qo)*t.crownBob*this._crownLift(),e}_glowGrown(){let e=w.cascade;return this.radius*e.glowSpillReach*k.outQuint(T(this._markTime/Math.max(.01,e.glowTime)))}_markGrown(){let e=w.cascade;return this.radius*k.outQuint(T(this._markTime/Math.max(.01,e.markTime)))}_wispGrow(){let e=w.cascade;return k.outCubic(T((this._markTime-e.wispDelay)/Math.max(.01,e.wispTime)))}_crownLift(){let e=w.cascade;return k.outCubic(T((this._markTime-e.crownDelay*.6)/Math.max(.01,e.crownTime*1.3)))}_crownGrow(){let e=w.cascade;return k.outCubic(T((this._markTime-e.crownDelay)/Math.max(.01,e.crownTime)))}get _armed(){let e=w.cascade;return e.throwEnabled?this._markTime>=e.crownDelay+e.crownTime+e.fireDelay:!1}get _bladeCount(){let e=w.cascade,t=Math.max(0,Math.round(e.crownSpears))+Math.max(0,Math.round(e.crownBlades))+Math.max(0,Math.round(e.crownShards));return Math.min(Yo,Math.max(1,t))}_stride(e){let t=Math.max(1,Math.round(e*.618));for(let n=0;n<e;n++){let n=t,r=e;for(;r;){let e=n%r;n=r,r=e}if(n===1)return t;t=t%e+1}return 1}_dealCrown(e,t,n){let r=w.cascade,i=w.global,a=this._bladeCount,o=this._crownDir.array,s=this._crownShape.array,c=Math.max(0,Math.round(r.crownSpears)),l=Math.max(0,Math.round(r.crownBlades)),u=Math.max(.01,r.crownScale),d=r.crownJitter*i.randomness,f=Math.max(.05,r.crownFlatten),p=T(r.crownStagger),m=this._stride(a),h=F.uTime.value,g=h*r.crownSpin*qo+this._seed,_=r.crownTilt*Math.sin(h*r.crownTiltSpeed*qo+this._seed),v=Math.cos(g),y=Math.sin(g),b=Math.cos(_),x=Math.sin(_);Math.max(0,r.crownRegrowDelay);let S=1/Math.max(.02,r.crownRegrow);for(let h=0;h<a;h++){let g=h*m%a,_=1-2*((g+.5)/a),C=Math.sqrt(Math.max(0,1-_*_)),ee=g*Jo+this._seed,te=C*Math.cos(ee),ne=C*Math.sin(ee);_*=f,te+=(O(h*1.7+this._seed)-.5)*d,_+=(O(h*2.3+this._seed)-.5)*d,ne+=(O(h*3.1+this._seed)-.5)*d;let re=_*b-ne*x,ie=_*x+ne*b,ae=te*v+ie*y,oe=-te*y+ie*v,se=1/Math.max(1e-4,Math.hypot(ae,re,oe)),ce=h*3;o[ce]=ae*se,o[ce+1]=re*se,o[ce+2]=oe*se;let le=O(h*4.7+this._seed*1.3),ue=(h<c?r.spearLength:h<c+l?r.bladeLength:r.shardLength)*u*(1+(le-.5)*2*r.crownLengthJitter*i.randomness);this._regrow[h]>0?this._regrow[h]=Math.max(0,this._regrow[h]-e):this._present[h]<1&&(this._present[h]=T(this._present[h]+S*e));let de=p*O(h*5.9+this._seed*2.1),fe=T((t-de)/Math.max(.05,1-de)),pe=Math.max(0,k.outBack(fe)),me=T((n-de*.4)/Math.max(.15,1-de*.4)),he=pe*this._present[h]*(1-k.inQuad(me)),ge=h*4;s[ge]=ue,s[ge+1]=O(h*6.3+this._seed*3.7)*qo,s[ge+2]=he,s[ge+3]=O(h*7.1+this._seed*4.3)<r.crownViolet?.65+.35*O(h*8.9+this._seed):.3*O(h*9.7+this._seed)}this.crownGeometry.instanceCount=a,this._crownDir.needsUpdate=!0,this._crownShape.needsUpdate=!0}_bladeTip(e,t){let n=w.cascade,r=this._crownDir.array,i=this._crownShape.array,a=e*3,o=Math.max(.01,n.crownInner*Math.max(.01,n.crownScale))+i[e*4]*i[e*4+2];return t.set(this._crownAt.x+r[a]*o,this._crownAt.y+r[a+1]*o,this._crownAt.z+r[a+2]*o)}_pickBlade(e,t){let n=this._crownDir.array,r=this._crownShape.array,i=this.crownGeometry.instanceCount,a=-1,o=-2;for(let s=0;s<i;s++){if(this._present[s]<.72||r[s*4+2]<.5)continue;let i=s*3,c=n[i]*e+n[i+2]*t;c>o&&(o=c,a=s)}return a}onSpawn(){this.moteEmitter.reset(),this.sparkEmitter.reset(),this.mistEmitter.reset(),this._markDistance=0,this._markTime=0,this._charge=0,this._flare=0,this._fireTimer=Math.max(0,w.cascade.throwInterval),this._chargeTimer=0,this._mark=null,this._targets.length=0,this._curveSide=1,this._pulsePhase=Math.random()*40,this._pulse=0,this._seed=Math.random()*100,this._present.fill(1),this._regrow.fill(0);for(let e of this._shots)this._retireShot(e);for(let e of this._queued)e.active=!1;this.volley.visible=!1,this._crownPoint(this._crownAt),this._sync(1,0),this._muzzleFx()}_sync(e,t){let n=w.cascade,r=w.global,i=this.phase===M.TRAVEL;this._centrePoint(ts);let a=this.radius,o=this._pulse*T(e),s=this._flare,c=this._groundState;c.radius=a,c.quadSize=a*n.glowSpillReach*2+1.6,c.grown=i?0:this._glowGrown(),c.front=0,c.pulse=o,c.flare=s,c.fade=i?0:e,c.seed=this._seed,this.glowMaterial.userData.sync(c),this.glow.visible=!i,this.glow.position.set(ts.x,n.glowHeight,ts.z),this.glow.scale.set(c.quadSize,1,c.quadSize),c.quadSize=a*n.markStarOuter*2+1.4,c.grown=i?0:this._markGrown(),c.front=i?0:1-T(this._markTime/Math.max(.01,n.markTime)),this.markMaterial.userData.sync(c),this.mark.visible=!i,this.mark.position.set(ts.x,n.markHeight,ts.z),this.mark.scale.set(c.quadSize,1,c.quadSize);let l=i?0:this._wispGrow()*(1-T(t)),u=this._wispState;u.centre.copy(ts),u.radius=a,u.count=Math.min(Zo,Math.max(1,Math.round(n.wisps))),u.grow=l,u.pulse=o,u.charge=this._charge,u.fade=e,u.seed=this._seed,this.wispMaterial.userData.sync(u),this.wispGeometry.instanceCount=u.count,this.wisps.visible=!i&&l>.002;let d=i?0:this._crownLift(),f=Math.max(.01,n.crownScale),p=this._blades;p.uCentre.value.copy(this._crownAt),p.uScale.value=f,p.uSeed.value=this._seed,p.uCharge.value=this._charge,p.uFade.value=e,p.uCollapse.value=T((t-.45)/.55),p.uPulse.value=o,bo(p),this.crownMaterial.userData.sync(),this.volleyMaterial.userData.sync(),this.crown.visible=!i&&d>.002;let m=Math.max(.02,n.heartSize*f)*(1+this._charge*n.heartSwell);this.heart.visible=this.crown.visible,this.heart.position.copy(this._crownAt),this.heart.scale.setScalar(m),this.heartMaterial.userData.sync();let h=Math.max(.05,n.haloSize*f);this.haloMaterial.userData.sync(h),this.halo.visible=this.crown.visible,this.halo.position.copy(this._crownAt),this.motes.setGradient(A(n.colorMoteA),A(n.colorMoteB),A(n.colorMoteC),A(n.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,n.moteRise,0),this.motes.uniforms.uSizeScale.value=n.moteSize*r.particleSize*7,this.motes.uniforms.uLifeScale.value=n.moteLifetime*.5*r.particleLifetime,this.motes.uniforms.uSpeedScale.value=r.particleSpeed,this.motes.uniforms.uOpacity.value=r.opacity,this.motes.uniforms.uGlow.value=1.6*r.glow,this.motes.uniforms.uTurbulence.value=n.moteTurbulence*r.turbulence,this.sparks.setGradient(A(n.colorSparkA),A(n.colorSparkB),A(n.colorSparkC),A(n.colorSparkD)),this.sparks.uniforms.uGravity.value.set(0,n.sparkGravity,0),this.sparks.uniforms.uSizeScale.value=n.sparkSize*r.particleSize*7,this.sparks.uniforms.uLifeScale.value=n.sparkLifetime*.5*r.particleLifetime,this.sparks.uniforms.uSpeedScale.value=r.particleSpeed,this.sparks.uniforms.uOpacity.value=r.opacity,this.sparks.uniforms.uGlow.value=2*r.glow,this.chips.setGradient(A(n.colorChipA),A(n.colorChipB),A(n.colorChipC),A(n.colorChipD)),this.chips.uniforms.uGravity.value.set(0,n.chipGravity,0),this.chips.uniforms.uSizeScale.value=n.chipSize*r.particleSize*7,this.chips.uniforms.uLifeScale.value=n.chipLifetime*.5*r.particleLifetime,this.chips.uniforms.uSpeedScale.value=r.particleSpeed,this.chips.uniforms.uOpacity.value=r.opacity,this.mist.setGradient(A(n.colorMistA),A(n.colorMistB),A(n.colorMistC),A(n.colorMistD)),this.mist.uniforms.uGravity.value.set(0,n.mistRise,0),this.mist.uniforms.uSizeScale.value=n.mistSize*r.particleSize,this.mist.uniforms.uLifeScale.value=n.mistLifetime*.5*r.particleLifetime,this.mist.uniforms.uSpeedScale.value=n.mistSpeed*r.particleSpeed,this.mist.uniforms.uOpacity.value=n.mistOpacity*r.opacity,this.mist.uniforms.uTurbulence.value=.45*r.turbulence}_retireShot(e){e.age=0,e.pending=null,e.lethal=!1,e.blade=-1,this._volleyState.array[e.index*4+3]=0}_freeShot(){for(let e of this._shots)if(this._volleyState.array[e.index*4+3]<.5)return e;return null}_pathPoint(e,t,n){let r=w.cascade,i=this._volleyFrom.array,a=this._volleyTo.array,o=e.index*3,s=i[o],c=i[o+1],l=i[o+2],u=a[o],d=a[o+1],f=a[o+2],p=u-s,m=d-c,h=f-l,g=Math.max(.05,Math.hypot(p,m,h)),_=p/g,v=m/g,y=h/g,b=-y,x=_,S=Math.max(1e-4,Math.hypot(b,x));b/=S,x/=S;let C=-x*v,ee=x*_-b*y,te=b*v,ne=e.curve*r.throwCurve*g,re=r.throwLoft*g,ie=(s+u)*.5+b*ne+C*re,ae=(c+d)*.5+ee*re,oe=(l+f)*.5+x*ne+te*re,se=1-t;return n.set(se*se*s+2*se*t*ie+t*t*u,se*se*c+2*se*t*ae+t*t*d,se*se*l+2*se*t*oe+t*t*f)}_pathReach(e){return 1-(1-T(e/Math.max(.001,w.cascade.throwStrike)))**2.4}_aim(e,t){let n=w.cascade;if(!this._armed||t<.5){this._mark=null,this._chargeTimer=0,this._charge=Math.max(0,this._charge-e*3.2);return}if(this._fireTimer+=e,this._mark&&!this._mark.alive&&(this._mark=null,this._chargeTimer=0),!this._mark){if(this._fireTimer<Math.max(.02,n.throwInterval)){this._charge=Math.max(0,this._charge-e*2.4);return}let t=this.ctx.dummies?.findTargets?.(this._crownAt.x,this._crownAt.z,n.throwRange,this._targets);if(this._mark=t&&t.length?t[0]:null,this._chargeTimer=0,!this._mark){this._charge=Math.max(0,this._charge-e*2.4);return}}this._chargeTimer+=e;let r=Math.max(.01,n.throwWarmup);if(this._charge=T(this._chargeTimer/r),this._chargeTimer<r)return;let i=Math.max(1,Math.round(n.throwTargets));if(this._queueFlurry(this._mark),i>1){let e=1;for(let t=0;t<this._targets.length&&e<i;t++){let n=this._targets[t];n!==this._mark&&n.alive&&(this._queueFlurry(n),e++)}}this._mark=null,this._chargeTimer=0,this._fireTimer=0}_queueFlurry(e){let t=w.cascade,n=Math.max(1,Math.round(t.throwBlades)),r=Math.max(0,t.throwStagger);for(let t=0;t<n;t++){let i=null;for(let e of this._queued)if(!e.active){i=e;break}if(!i)return;i.active=!0,i.timer=t*r,i.dummy=e,i.lethal=t===n-1}}_stepQueue(e){for(let t of this._queued)t.active&&(t.timer-=e,!(t.timer>0)&&(t.active=!1,t.dummy&&t.dummy.alive&&this._throwBlade(t.dummy,t.lethal),t.dummy=null))}_throwBlade(e,t){let n=w.cascade,r=w.global,i=this._freeShot();if(!i)return;as.set(e.position.x,w.dummies.height*T(n.throwAim),e.position.z);let a=as.x-this._crownAt.x,o=as.z-this._crownAt.z,s=Math.hypot(a,o);s>1e-4?(a/=s,o/=s):(a=this.direction.x,o=this.direction.z);let c=this._pickBlade(a,o);if(c<0){this._fireTimer=Math.max(0,n.throwInterval-.25);return}this._bladeTip(c,is);let l=i.index*3;this._volleyFrom.array[l]=is.x,this._volleyFrom.array[l+1]=is.y,this._volleyFrom.array[l+2]=is.z,this._volleyTo.array[l]=as.x,this._volleyTo.array[l+1]=as.y,this._volleyTo.array[l+2]=as.z,this._curveSide=-this._curveSide,i.curve=this._curveSide*D(.55,1),i.age=0,i.life=Math.max(.05,n.throwLife),i.pending=e,i.lethal=t,i.blade=c,i.dirX=a,i.dirZ=o;let u=i.index*4;this._volleyState.array[u]=0,this._volleyState.array[u+1]=Math.random()*10,this._volleyState.array[u+2]=i.curve,this._volleyState.array[u+3]=1,this._present[c]=0,this._regrow[c]=n.crownRegrowDelay,this._charge=1,this._flare=Math.max(this._flare,1),this.lightBoost=Math.max(this.lightBoost,n.lightIntensity*.3*r.explosionIntensity),this.ctx.shake.add(n.throwShake*r.explosionIntensity*r.cameraShake,4.5,26),this.ctx.flash.trigger(A(n.colorFlash),n.throwFlash*r.explosionIntensity),this._launchFx(is,a,o)}_stepVolley(e){let t=w.cascade,n=this._volleyState.array,r=0;for(let i of this._shots){let a=i.index*4;if(n[a+3]<.5)continue;r++,i.age+=e;let o=T(i.age/i.life);if(n[a]=o,i.pending&&o>=t.throwStrike){let e=i.pending;i.pending=null,this._pathPoint(i,1,es),i.lethal?e.alive&&e.kill(i.dirX,i.dirZ,t.cutHit,!0)&&this._cutFx(es,i.dirX,i.dirZ):this._grazeFx(es,i.dirX,i.dirZ)}o<1?this._trailFx(i,o,e):this._retireShot(i)}this._volleyFrom.needsUpdate=!0,this._volleyTo.needsUpdate=!0,this._volleyState.needsUpdate=!0,this.volleyGeometry.instanceCount=Xo,this.volley.visible=r>0}_muzzleFx(){let e=w.cascade,t=w.global;this._handPoint(es),Q.position=es,Q.radius=.16,Q.direction=rs.copy(this.direction),Q.speed=e.moteSpeed*3.6,Q.speedVariance=.8,Q.spread=.6,Q.inherit=null,Q.anchor=null,Q.size=.1,Q.sizeVariance=.7,Q.life=e.moteLifetime*.6,Q.lifeVariance=.5,Q.spin=0,Q.tint=null,Q.time=F.uTime.value,this.motes.emit(Math.round(e.castMotes*t.particleCount),Q),this.ctx.flash.trigger(A(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.4*t.explosionIntensity}_launchFx(e,t,n){let r=w.cascade,i=w.global,a=F.uTime.value;Q.position=e,Q.radius=.12,Q.direction=rs.set(t,.15,n).normalize(),Q.speed=r.sparkSpeed*1.5,Q.speedVariance=.8,Q.spread=.55,Q.inherit=null,Q.anchor=null,Q.size=.08,Q.sizeVariance=.7,Q.life=r.sparkLifetime*.6,Q.lifeVariance=.5,Q.spin=0,Q.tint=null,Q.time=a,this.sparks.emit(Math.round(r.launchSparks*i.particleCount),Q),Q.direction=rs.set(t,.5,n).normalize(),Q.speed=r.chipSpeed,Q.spread=.8,Q.size=.09,Q.life=r.chipLifetime*.7,Q.spin=r.chipSpin,this.chips.emit(Math.round(r.launchChips*i.particleCount),Q)}_trailFx(e,t,n){let r=w.cascade,i=w.global;if(n<=0)return;let a=Math.round(this.sparkEmitter.tick(n,r.trailRate)*i.particleCount);if(a<=0)return;let o=this._pathReach(t),s=this._pathReach(T((e.age-n)/e.life)),c=F.uTime.value;Q.radius=r.throwLength*.18,Q.direction=rs.set(0,1,0),Q.speed=r.sparkSpeed*.35,Q.speedVariance=.9,Q.spread=1,Q.inherit=null,Q.anchor=null,Q.size=.07,Q.sizeVariance=.7,Q.life=r.sparkLifetime*.45,Q.lifeVariance=.5,Q.spin=0,Q.tint=null,Q.time=c;let l=Math.max(1,Math.ceil(a/$o)),u=a;for(;u>0;)this._pathPoint(e,E(s,o,Math.random()),es),Q.position=es,this.sparks.emit(Math.min(l,u),Q),u-=l}_grazeFx(e,t,n){let r=w.cascade,i=w.global;Q.position=es.copy(e),Q.radius=.14,Q.direction=rs.set(t,.45,n).normalize(),Q.speed=r.cutSpeed*.6,Q.speedVariance=.9,Q.spread=.9,Q.inherit=null,Q.anchor=null,Q.size=.08,Q.sizeVariance=.8,Q.life=r.sparkLifetime*.5,Q.lifeVariance=.5,Q.spin=0,Q.tint=null,Q.time=F.uTime.value,this.sparks.emit(Math.round(r.grazeSparks*i.particleCount),Q),this.lightBoost=Math.max(this.lightBoost,r.lightIntensity*.1*i.explosionIntensity)}_cutFx(e,t,n){let r=w.cascade,i=w.global,a=F.uTime.value;es.copy(e),os.set(-n,.35,t).normalize(),Q.position=es,Q.radius=.16,Q.direction=os,Q.speed=r.cutSpeed,Q.speedVariance=.85,Q.spread=.45,Q.inherit=null,Q.anchor=null,Q.size=.09,Q.sizeVariance=.8,Q.life=r.sparkLifetime*.8,Q.lifeVariance=.5,Q.spin=0,Q.tint=null,Q.time=a,this.sparks.emit(Math.round(r.cutSparks*.5*i.particleCount),Q),Q.direction=os.set(n,.35,-t).normalize(),this.sparks.emit(Math.round(r.cutSparks*.5*i.particleCount),Q),Q.direction=rs.set(t,.6,n).normalize(),Q.speed=r.cutSpeed*.55,Q.spread=.9,Q.size=.1,Q.life=r.moteLifetime*.7,this.motes.emit(Math.round(r.cutMotes*i.particleCount),Q),Q.speed=r.chipSpeed*1.2,Q.size=.11,Q.life=r.chipLifetime,Q.spin=r.chipSpin,this.chips.emit(Math.round(r.cutChips*i.particleCount),Q),this.ctx.shake.add(r.cutShake*i.explosionIntensity*i.cameraShake,5,24),this.ctx.flash.trigger(A(r.colorFlash),r.cutFlash*i.explosionIntensity),this.lightBoost=Math.max(this.lightBoost,r.lightIntensity*.5*i.explosionIntensity)}_creepFx(e){let t=w.cascade,n=w.global,r=F.uTime.value,i=Math.round(this.moteEmitter.tick(e,t.creepRate)*n.particleCount);if(i>0){Q.direction=rs.copy(this.direction).multiplyScalar(.25).setY(1).normalize(),Q.speed=t.moteSpeed*1.4,Q.speedVariance=.8,Q.spread=.9,Q.inherit=null,Q.anchor=null,Q.size=.085,Q.sizeVariance=.7,Q.life=t.moteLifetime*.55,Q.lifeVariance=.5,Q.spin=0,Q.tint=null,Q.time=r;let e=i,n=Math.ceil(i/Math.min(i,$o));for(;e>0;)this.pointAt(D(.15,1)*this.u,es).setY(.08),Q.position=es,Q.radius=.24,this.motes.emit(Math.min(n,e),Q),e-=n}let a=1/Math.max(.05,t.stainRate);for(;this.front-this._markDistance>=a;){this._markDistance+=a;let e=T(this._markDistance/this.length);this.pointAt(e,es),es.x+=this.side.x*D(-.4,.4),es.z+=this.side.z*D(-.4,.4),this.ctx.decals.spawn(z.SCORCH,es,{radius:t.stainRadius*D(.6,1.1),life:t.stainLife*.6,intensity:t.stainIntensity*.8,colorA:A(t.colorStain),colorB:A(t.colorStainEdge),height:.024})}}_auraFx(e,t){let n=w.cascade,r=w.global,i=F.uTime.value;if(t<=.01||e<=0)return;this._centrePoint(ts);let a=this.radius,o=Math.round(this.moteEmitter.tick(e,n.moteRate*t*(.6+.4*this._pulse))*r.particleCount);if(o>0){Q.direction=rs.set(0,1,0),Q.speed=n.moteSpeed,Q.speedVariance=.85,Q.spread=.5,Q.inherit=null,Q.anchor=null,Q.size=n.moteSize,Q.sizeVariance=.8,Q.life=n.moteLifetime,Q.lifeVariance=.5,Q.spin=0,Q.tint=null,Q.time=i;let e=o,t=Math.ceil(o/Math.min(o,$o));for(;e>0;){let r=Math.random()*qo,i=a*Math.sqrt(Math.random())*n.moteSeat;es.set(ts.x+Math.cos(r)*i,D(.04,.5),ts.z+Math.sin(r)*i),Q.position=es,Q.radius=.12,this.motes.emit(Math.min(t,e),Q),e-=t}}let s=Math.round(this.mistEmitter.tick(e,n.mistRate*t)*r.particleCount);if(s>0){let e=Math.random()*qo;es.set(ts.x+Math.cos(e)*a*n.mistSeat,D(.05,.55),ts.z+Math.sin(e)*a*n.mistSeat),Q.position=es,Q.radius=a*.24,Q.direction=rs.set(0,1,0),Q.speed=n.mistSpeed,Q.speedVariance=.8,Q.spread=.9,Q.size=n.mistSize,Q.sizeVariance=.6,Q.life=n.mistLifetime,Q.lifeVariance=.4,Q.spin=.3,this.mist.emit(s,Q)}}onTravel(e){this._sync(1,0),this._frontPoint(this.position),this.position.y+=.3,this._creepFx(e),this.ctx.shake.rumble(w.cascade.rumble*w.global.cameraShake,e)}onImpact(){let e=w.cascade,t=w.global,n=F.uTime.value;this._markTime=0;let r=this._centrePoint(ts);this.ctx.decals.spawn(z.SHOCKWAVE,r,{radius:this.radius*1.3*t.explosionIntensity,life:.8,width:.05,intensity:.9,colorA:A(e.colorGlowRim),colorB:A(e.colorMarkCore)}),this.ctx.decals.spawn(z.SCORCH,r,{radius:this.radius*.95,life:e.stainLife,intensity:e.stainIntensity,colorA:A(e.colorStain),colorB:A(e.colorStainEdge),height:.01}),Q.position=r,Q.radius=this.radius*.55,Q.direction=rs.set(0,1,0),Q.speed=e.moteSpeed*3.2,Q.speedVariance=.9,Q.spread=.9,Q.inherit=null,Q.anchor=null,Q.size=.11,Q.sizeVariance=.85,Q.life=e.moteLifetime*1.3,Q.lifeVariance=.6,Q.spin=0,Q.tint=null,Q.time=n,this.motes.emit(Math.round(e.landMotes*t.particleCount),Q),Q.radius=this.radius*.5,Q.speed=e.sparkSpeed*1.4,Q.spread=.8,Q.size=.08,Q.life=e.sparkLifetime,this.sparks.emit(Math.round(e.landSparks*t.particleCount),Q),Q.radius=this.radius*.75,Q.speed=e.mistSpeed*3.4,Q.spread=1,Q.size=1.3,Q.life=e.mistLifetime*1.1,Q.spin=.35,this.mist.emit(Math.round(e.landMist*t.particleCount),Q),this.ctx.shake.add(e.landShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),18),this.ctx.flash.trigger(A(e.colorCastFlash),e.landFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.1*t.explosionIntensity,this._flare=1}onFade(e,t){let n=w.cascade,r=w.global,i=this._markTime;this._markTime+=e;let a=t<=1?0:T(t-1),o=1-k.inQuad(a);this._pulsePhase+=e*Math.max(0,n.pulseRate),this._pulse=ss(this._pulsePhase)*(1-a*.6),this._flare=Math.max(0,this._flare-this._flare*7*e-.4*e),this._crownPoint(this._crownAt),this._dealCrown(e,this._crownGrow(),a);let s=n.crownDelay+n.crownTime;i<s&&this._markTime>=s&&e>0&&this._crownFx(),this._aim(e,o),this._stepQueue(e),this._stepVolley(e),this._sync(o,a),this._centrePoint(this.position),this.position.y=E(.35,this._crownAt.y,T(n.lightHeight)*this._crownLift()),this._auraFx(e,o*(t<=1?1:.35)),this.ctx.shake.rumble(n.holdShake*o*r.cameraShake,e)}_crownFx(){let e=w.cascade,t=w.global,n=F.uTime.value;ns.copy(this._crownAt),Q.position=ns,Q.radius=e.crownScale*.8,Q.direction=rs.set(0,1,0),Q.speed=e.sparkSpeed*1.6,Q.speedVariance=.9,Q.spread=1,Q.inherit=null,Q.anchor=null,Q.size=.08,Q.sizeVariance=.8,Q.life=e.sparkLifetime,Q.lifeVariance=.5,Q.spin=0,Q.tint=null,Q.time=n,this.sparks.emit(Math.round(e.crownSparks*t.particleCount),Q),Q.speed=e.moteSpeed*2.2,Q.size=.1,Q.life=e.moteLifetime*1.2,this.motes.emit(Math.round(e.crownMotes*t.particleCount),Q),Q.speed=e.chipSpeed*.9,Q.size=.1,Q.life=e.chipLifetime,Q.spin=e.chipSpin,this.chips.emit(Math.round(e.crownChips*t.particleCount),Q),this.ctx.shake.add(e.crownShake*t.explosionIntensity*t.cameraShake,2.8,20),this.ctx.flash.trigger(A(e.colorFlash),e.crownFlash*t.explosionIntensity),this.lightBoost=Math.max(this.lightBoost,e.lightIntensity*.8*t.explosionIntensity),this._flare=1}onDestroy(){for(let e of this._shots)this._retireShot(e);for(let e of this._queued)e.active=!1,e.dummy=null;this._volleyState.needsUpdate=!0,this._mark=null,this._targets.length=0,this.glow.visible=!1,this.mark.visible=!1,this.wisps.visible=!1,this.crown.visible=!1,this.volley.visible=!1,this.heart.visible=!1,this.halo.visible=!1,this.glowMaterial.uniforms.uFade.value=0,this.markMaterial.uniforms.uFade.value=0,this.wispMaterial.uniforms.uGrow.value=0,this._blades.uFade.value=0}dispose(){this.glowGeometry.dispose(),this.markGeometry.dispose(),this.wispGeometry.dispose(),this.crownGeometry.dispose(),this.volleyGeometry.dispose(),this.heartGeometry.dispose(),this.haloGeometry.dispose(),this.glowMaterial.dispose(),this.markMaterial.dispose(),this.wispMaterial.dispose(),this.crownMaterial.userData.depth.dispose(),this.crownMaterial.dispose(),this.volleyMaterial.userData.depth.dispose(),this.volleyMaterial.dispose(),this.heartMaterial.dispose(),this.haloMaterial.dispose(),super.dispose()}},ls=new l(new h,1e4),us=Math.PI*2;function ds(e,t,n){let r=new Float32Array(e*t*3),i=0;for(let a=0;a<e;a++)for(let e=0;e<t;e++){let[t,o]=n(a,e);r[i++]=t,r[i++]=o,r[i++]=0}let a=(e-1)*(t-1),o=new Uint32Array(a*6),s=0;for(let n=0;n<e-1;n++)for(let e=0;e<t-1;e++){let r=n*t+e,i=r+t;o[s++]=r,o[s++]=i,o[s++]=r+1,o[s++]=i,o[s++]=i+1,o[s++]=r+1}return{positions:r,indices:o}}function fs(e,t){let n=new ce;return n.setAttribute(`position`,new b(e.positions,3)),n.setIndex(new b(e.indices,1)),n.instanceCount=t,n.boundingSphere=ls,n}function ps({tendrils:e=30,nodes:t=76,across:n=3}={}){let r=Math.max(2,Math.round(t)),i=Math.max(2,Math.round(n)),a=Math.max(1,Math.round(e)),o=fs(ds(r,i,(e,t)=>[e/(r-1),t/(i-1)*2-1]),a),s=new Float32Array(a);for(let e=0;e<a;e++)s[e]=e;return o.setAttribute(`aTendril`,new S(s,1)),o}function ms({nodes:e=72,sides:t=56}={}){let n=Math.max(2,Math.round(e)),r=Math.max(3,Math.round(t)),i=ds(n,r+1,(e,t)=>[e/(n-1),t/r]),a=new se;return a.setAttribute(`position`,new b(i.positions,3)),a.setIndex(new b(i.indices,1)),a.boundingSphere=ls,a}function hs({seed:e=3,sides:t=6,rows:n=13,width:r=.055,waist:i=.38,sharp:a=.85,jitter:o=.3}={}){let s=Math.max(3,Math.round(t)),c=Math.max(4,Math.round(n)),l=new Float32Array(s);for(let t=0;t<s;t++)l[t]=1+(O(e*7.31+t*2.17)-.5)*2*o;let u=(O(e*3.7)-.5)*.12,d=(O(e*5.9+1.3)-.5)*.12,f=(c-2)*s+2,p=new Float32Array(f*3),m=0,h=e=>{let t=e<=i?e/Math.max(1e-4,i):(1-e)/Math.max(1e-4,1-i),n=e<=i?a:a*1.9;return Math.max(0,t)**+n};p[m++]=u*-.5,p[m++]=-.5,p[m++]=d*-.5;for(let t=1;t<c-1;t++){let n=t/(c-1),i=n-.5,a=r*h(n),o=n*.55+e;for(let e=0;e<s;e++){let t=e/s*us+o,n=a*l[e];p[m++]=Math.cos(t)*n+u*i,p[m++]=i,p[m++]=Math.sin(t)*n+d*i}}p[m++]=u*.5,p[m++]=.5,p[m++]=d*.5;let g=c-3,_=new Uint16Array((s*2+g*s*2)*3),v=0,y=e=>1+(e-1)*s,x=f-1;for(let e=0;e<s;e++)_[v++]=0,_[v++]=y(1)+(e+1)%s,_[v++]=y(1)+e;for(let e=1;e<c-2;e++){let t=y(e),n=y(e+1);for(let e=0;e<s;e++){let r=(e+1)%s;_[v++]=t+e,_[v++]=t+r,_[v++]=n+e,_[v++]=t+r,_[v++]=n+r,_[v++]=n+e}}let S=y(c-2);for(let e=0;e<s;e++)_[v++]=x,_[v++]=S+e,_[v++]=S+(e+1)%s;let C=new se;return C.setAttribute(`position`,new b(p,3)),C.setIndex(new b(_,1)),C.computeVertexNormals(),C.computeBoundingSphere(),C}var gs=`
  varying vec2  vUv;
  varying float vViewZ;

  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,_s=`
  uniform float uTime;
  uniform float uQuadSize;
  uniform float uRadius;
  uniform float uGrown;
  uniform float uFront;
  uniform float uFade;
  uniform float uSeed;
  uniform float uPulse;
  uniform float uFlare;
  uniform float uShatter;
  uniform float uOpacity;
  uniform float uGlow;

  uniform float uLineWidth;
  uniform float uLineGlow;

  uniform float uStar;
  uniform float uStarPoints;
  uniform float uStarOuter;
  uniform float uStarSharp;
  uniform float uStarSpin;
  uniform float uStarFill;
  uniform float uStarInner;
  uniform float uStarInnerScale;

  uniform float uRings;
  uniform float uRingCount;
  uniform float uRingInner;
  uniform float uRingSpread;
  uniform float uRingWobble;
  uniform float uRingWobbleLobes;

  uniform float uGlyphs;
  uniform float uGlyphCount;
  uniform float uGlyphSeat;
  uniform float uGlyphSize;
  uniform float uGlyphSpin;

  uniform float uTicks;
  uniform float uTickCount;
  uniform float uTickSeat;
  uniform float uTickLength;
  uniform float uTickSpin;

  uniform float uCracks;
  uniform float uCrackCount;
  uniform float uCrackSeat;
  uniform float uCrackWander;
  uniform float uCrackWidth;

  uniform float uWash;
  uniform float uWashFalloff;
  uniform float uGrain;
  uniform float uGrainScale;

  uniform vec3  uColorLine;
  uniform vec3  uColorCore;
  uniform vec3  uColorDeep;
  uniform vec3  uColorWash;
  uniform vec3  uColorFront;

  uniform float uGlobalGlow;

  varying vec2  vUv;
  varying float vViewZ;

  ${N}
  ${P}

  #define STAU 6.283185307179586
  #define SPI  3.141592653589793

  /**
   * Any field, stroked as a line of constant apparent width.
   *
   * The field does not have to be a distance — it only has to cross zero on the
   * boundary. Its gradient is measured with fwidth, which converts the value
   * into a distance in pixels, so a polar star and an exact circle come out with
   * the same weight of line. The width is floored at one pixel and the
   * brightness scaled back by however far it had to open, which is what keeps a
   * ring seen edge-on from resolving into speckle.
   *
   * @param f      the field, zero on the line
   * @param metres how thick the line should be, in world metres
   * @param mpp    metres one pixel covers on the floor here
   */
  float lineAA(float f, float metres, float mpp) {
    float g = max(fwidth(f), 1e-7);
    float px = abs(f) / g;
    float want = metres / max(mpp, 1e-7);
    float w = max(want, 1.0);
    return (1.0 - smoothstep(0.0, w, px)) * (want / w);
  }

  /** The inside of any field, antialiased against its own gradient. */
  float solidAA(float f) {
    float g = max(fwidth(f), 1e-7);
    return 1.0 - smoothstep(-g, g, f);
  }

  /**
   * The four-pointed star, as a polar field.
   *
   * The boundary radius is the outer reach scaled by a raised cosine, so the
   * sides between two points are **concave** — which is the whole difference
   * between the reference sheet's sigil and a compass rose. Sharpness above 1
   * draws the points out into needles; at 1 it is a rounded clover, and at 0 it
   * is a circle.
   */
  float sparkleField(vec2 p, float outer, float points, float sharp) {
    float a = atan(p.y, p.x);
    float lobe = pow(abs(cos(a * points * 0.5)), max(sharp, 0.05));
    return length(p) - outer * lobe;
  }

  /** Distance to a segment whose half-width runs from wa at a to wb at b. */
  float taper(vec2 p, vec2 a, vec2 b, float wa, float wb) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    return length(pa - ba * h) - mix(wa, wb, h);
  }

  float ndot(vec2 a, vec2 b) { return a.x * b.x - a.y * b.y; }

  /** Exact SDF of a rhombus with half-diagonals b (after iq). */
  float rhombusSDF(vec2 p, vec2 b) {
    vec2 q = abs(p);
    float h = clamp(ndot(b - 2.0 * q, b) / max(dot(b, b), 1e-6), -1.0, 1.0);
    float d = length(q - 0.5 * b * vec2(1.0 - h, 1.0 + h));
    return d * sign(q.x * b.y + q.y * b.x - b.x * b.y);
  }

  void main() {
    // Metres from the centre. Everything below is in metres.
    vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uQuadSize;
    float r = length(p);
    float ang = atan(p.y, p.x);

    // How much floor one pixel covers. Fine detail is faded out as it outgrows
    // its own features, which is what a mip chain does for a texture.
    float mpp = max(fwidth(p.x), fwidth(p.y)) + 1e-6;
    float detail = 1.0 - smoothstep(0.02, 0.16, mpp);

    // Everything the sigil can reach: the star's points, the outermost ring of
    // the nest, and the cracks once the rend has opened them. The margin is
    // generous on purpose — a discard that clips a ring leaves a hard circular
    // cut across the floor that reads as a rendering fault, not as a mark.
    float reach = uRadius * max(max(uStarOuter, uRingInner + uRingSpread),
                                uCrackSeat * step(0.002, uShatter)) + 1.2;
    if (r > reach) discard;

    // The sigil is cut *outward* from the middle, so nothing exists past the
    // front while it is still writing itself on.
    float open = 1.0 - smoothstep(uGrown - 0.3, uGrown + 0.12, r);
    if (open < 0.002) discard;

    float beat = 1.0 + uPulse + uFlare * 1.7;
    float width = uLineWidth * (1.0 + uFlare * 0.4 + uShatter * 0.5);

    float lines = 0.0;
    float cores = 0.0;

    /* ---- the four-pointed star ---- */
    float spin = uTime * uStarSpin * STAU;
    vec2 ps = rot2(spin) * p;
    float star = sparkleField(ps, uRadius * uStarOuter, uStarPoints, uStarSharp);
    float starLine = lineAA(star, width * 1.15, mpp);
    lines += starLine * uLineGlow * uStar;

    // A second star inside it, turned the other way and half the size. It is
    // what stops the middle of the sigil being empty at the moment the pillar
    // is not yet standing in it.
    vec2 pi = rot2(-spin * 1.6 + SPI / max(uStarPoints, 1.0)) * p;
    float inner = sparkleField(pi, uRadius * uStarOuter * uStarInnerScale, uStarPoints, uStarSharp * 1.2);
    lines += lineAA(inner, width * 0.85, mpp) * uLineGlow * uStarInner;

    // The wash the star holds. Bounded by the star itself rather than by a
    // circle, so the fill has the sigil's own shape and the points read as
    // solid rather than as outlines with a disc behind them.
    float body = solidAA(star);
    cores += body * uStarFill * pow(clamp(1.0 - r / max(uRadius * uStarOuter, 0.05), 0.0, 1.0), 1.4);

    /* ---- the nest of concentric rings ---- */
    // Panel four is these, and the reason they are dealt in a loop rather than
    // struck as a fixed few is that the detonation *spreads* them: uShatter
    // pushes the outer ones outward and thickens them, so the same field reads
    // as a lock-on sigil before the rend and as a blast floor after it.
    if (uRings > 0.001) {
      float count = max(floor(uRingCount), 1.0);
      float wobble = uRingWobble * uRadius * sin(ang * max(floor(uRingWobbleLobes), 1.0) + uTime * 0.6 + uSeed);
      for (float i = 0.0; i < 8.0; i += 1.0) {
        if (i >= count) break;
        float k = count <= 1.0 ? 0.0 : i / (count - 1.0);
        // Squared spacing: the rings crowd toward the middle, which is what
        // makes the nest read as something radiating rather than as a target.
        float seat = uRadius * (uRingInner + uRingSpread * k * k) * (1.0 + uShatter * 0.12 * k);
        float thin = width * mix(1.5, 0.6, k) * (1.0 + uShatter * 0.6);
        float ringLine = lineAA(r - seat + wobble, thin, mpp);
        // The innermost ring is the brightest, and every one outside it is
        // paid for out of the same budget.
        lines += ringLine * uLineGlow * uRings * mix(1.0, 0.42, k);
        cores += ringLine * uRings * mix(0.5, 0.1, k);
      }
    }

    /* ---- the glyphs seated on the diagonals ---- */
    if (uGlyphs > 0.001 && detail > 0.01) {
      float count = max(floor(uGlyphCount), 1.0);
      float sector = STAU / count;
      float turn = uTime * uGlyphSpin * STAU + SPI / count;
      float local = mod(ang - turn + sector * 0.5, sector) - sector * 0.5;
      // Folded into one sector and pushed back out along +X, so a single
      // rhombus is drawn count times without a loop.
      vec2 pg = vec2(cos(local), sin(local)) * r - vec2(uRadius * uGlyphSeat, 0.0);
      float size = uRadius * uGlyphSize;
      float glyph = rhombusSDF(pg, vec2(size, size * 0.42));
      float shell = lineAA(glyph, width, mpp);
      float fill = solidAA(glyph + size * 0.42);
      lines += shell * uLineGlow * uGlyphs * detail;
      cores += fill * uGlyphs * 0.9 * detail;
    }

    /* ---- runic ticks around the rim ---- */
    if (uTicks > 0.001 && detail > 0.01) {
      float count = max(floor(uTickCount), 1.0);
      float sector = STAU / count;
      float turn = uTime * uTickSpin * STAU;
      float local = mod(ang - turn + sector * 0.5, sector) - sector * 0.5;
      vec2 pt = vec2(cos(local), sin(local)) * r;
      // Alternating lengths, so the band reads as writing rather than as a
      // comb. The long ones land every fourth tick.
      float which = floor(mod((ang - turn) / sector + 0.5, 4.0));
      float len = uTickLength * (which < 0.5 ? 1.0 : 0.45);
      float d = taper(
        pt,
        vec2(uRadius * uTickSeat, 0.0),
        vec2(uRadius * (uTickSeat + len), 0.0),
        width * 1.2,
        width * 0.35
      );
      lines += solidAA(d) * uTicks * detail;
    }

    /* ---- the ground splitting under it ---- */
    // Only after the rend. Cut as radial tapers whose bearing wanders with
    // angle, so they fork off the middle instead of radiating like a wheel.
    if (uCracks > 0.001 && uShatter > 0.002) {
      float count = max(floor(uCrackCount), 1.0);
      float sector = STAU / count;
      float wander = snoise(vec3(cos(ang) * 1.4, sin(ang) * 1.4, uSeed)) * uCrackWander;
      float local = mod(ang + wander + sector * 0.5, sector) - sector * 0.5;
      // Distance from this crack's centreline, widening outward so the split
      // is a wedge rather than a hairline.
      float across = abs(sin(local)) * r;
      float seat = uRadius * uCrackSeat;
      float rn = r / max(seat, 0.05);
      float along = smoothstep(0.0, 0.3, rn) * (1.0 - smoothstep(0.4, 1.0, rn));
      float open2 = uCrackWidth * uRadius * (0.25 + 0.75 * along);

      // **Shaded across its own width, not filled.** A flat top with a short
      // ramp on it is a slab, and every additive term here goes through a soft
      // ceiling that crushes the top of its range — so a slab loses its ramp in
      // the clip and the arm comes out as a hard-edged white blade lying on the
      // floor, which reads as an unsmoothed polygon rather than as light. A
      // squared linear falloff has no flat part at all: a ridge down the
      // centreline, and zero value *and* zero slope at the edge, so the arm has
      // a round section and no silhouette of its own to alias against.
      float t = clamp(across / max(open2, 1e-4), 0.0, 1.0);
      float profile = (1.0 - t) * (1.0 - t);
      // ... and faded out where an arm has outgrown a pixel, or its far end
      // resolves into speckle at the grazing angles this mark is mostly seen at.
      float split = profile * along * clamp(open2 / max(mpp, 1e-6), 0.0, 1.0);
      // Eaten by noise so no two arms are the same length.
      split *= 0.55 + 0.45 * snoise01(vec3(p * 1.1, uSeed * 3.0));
      lines += split * 1.5 * uCracks * uShatter;
      // The hot middle is squared again, so the white stays on the ridge instead
      // of flooding the whole width and taking the falloff with it.
      cores += split * split * uCracks * uShatter * 0.5;
    }

    /* ---- the wash inside it all ---- */
    float wash = pow(clamp(1.0 - r / max(uRadius * 1.05, 0.05), 0.0, 1.0), max(uWashFalloff, 0.05));
    float grain = (snoise01(vec3(p * uGrainScale, uSeed * 3.0 + uTime * 0.14)) - 0.5) * uGrain;
    wash *= 1.0 + grain * detail;
    wash *= uWash * (1.0 + uShatter * 1.6);

    /* ---- the front racing out to the boundary ---- */
    float front = (1.0 - smoothstep(0.0, 0.45, abs(r - uGrown))) * uFront;

    /* ---- put it together ---- */
    vec3 color = mix(uColorLine, uColorCore, clamp(lines * 0.14 + cores * 0.6, 0.0, 1.0)) * lines * beat;
    color += uColorCore * cores * beat * 1.35;
    color += uColorDeep * body * clamp(1.0 - lines, 0.0, 1.0) * uWash * 0.4;
    color += uColorWash * wash * beat;
    color += uColorFront * front * 2.6;

    float alpha = clamp(lines * 0.9 + cores * 0.8 + wash + front, 0.0, 1.0);
    alpha *= open * uFade * uOpacity;
    if (alpha < 0.004) discard;

    color *= uGlow * uGlobalGlow;
    // The soft ceiling every additive pass in this project ends on: the terms
    // above are independent and stack, and a glyph sitting on a ring sitting in
    // the wash sums past ten without it.
    color /= 1.0 + color * 0.15;

    gl_FragColor = vec4(color, alpha);
  }
`;function vs(){let e=new f({name:`RendSigil`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uQuadSize:{value:14},uRadius:{value:5},uGrown:{value:0},uFront:{value:0},uFade:{value:1},uSeed:{value:0},uPulse:{value:0},uFlare:{value:0},uShatter:{value:0},uOpacity:{value:1},uGlow:{value:1},uLineWidth:{value:.03},uLineGlow:{value:1.8},uStar:{value:1},uStarPoints:{value:4},uStarOuter:{value:.98},uStarSharp:{value:2.6},uStarSpin:{value:.01},uStarFill:{value:.22},uStarInner:{value:.7},uStarInnerScale:{value:.44},uRings:{value:1},uRingCount:{value:5},uRingInner:{value:.26},uRingSpread:{value:.92},uRingWobble:{value:.012},uRingWobbleLobes:{value:7},uGlyphs:{value:1},uGlyphCount:{value:4},uGlyphSeat:{value:.66},uGlyphSize:{value:.1},uGlyphSpin:{value:-.014},uTicks:{value:.75},uTickCount:{value:48},uTickSeat:{value:1.02},uTickLength:{value:.09},uTickSpin:{value:.006},uCracks:{value:1},uCrackCount:{value:9},uCrackSeat:{value:1.5},uCrackWander:{value:.35},uCrackWidth:{value:.07},uWash:{value:.26},uWashFalloff:{value:1.7},uGrain:{value:.4},uGrainScale:{value:2.2},uColorLine:{value:new p},uColorCore:{value:new p},uColorDeep:{value:new p},uColorWash:{value:new p},uColorFront:{value:new p}}),vertexShader:gs,fragmentShader:_s});return e.userData.sync=t=>{let n=w.rend,r=w.global,i=e.uniforms;i.uQuadSize.value=t.quadSize,i.uRadius.value=t.radius,i.uGrown.value=t.grown,i.uFront.value=t.front,i.uPulse.value=t.pulse*n.pulseDepth,i.uFlare.value=t.flare,i.uShatter.value=t.shatter,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uLineWidth.value=n.sigilLineWidth,i.uLineGlow.value=n.sigilLineGlow*r.shaderIntensity,i.uStar.value=n.sigilStar*r.shaderIntensity,i.uStarPoints.value=Math.max(1,Math.round(n.sigilStarPoints)),i.uStarOuter.value=n.sigilStarOuter,i.uStarSharp.value=n.sigilStarSharp,i.uStarSpin.value=n.sigilStarSpin,i.uStarFill.value=n.sigilStarFill,i.uStarInner.value=n.sigilStarInner,i.uStarInnerScale.value=n.sigilStarInnerScale,i.uRings.value=n.sigilRings*r.shaderIntensity,i.uRingCount.value=Math.max(1,Math.round(n.sigilRingCount)),i.uRingInner.value=n.sigilRingInner,i.uRingSpread.value=n.sigilRingSpread,i.uRingWobble.value=n.sigilRingWobble*r.noiseStrength,i.uRingWobbleLobes.value=Math.max(1,Math.round(n.sigilRingWobbleLobes)),i.uGlyphs.value=n.sigilGlyphs*r.shaderIntensity,i.uGlyphCount.value=Math.max(1,Math.round(n.sigilGlyphCount)),i.uGlyphSeat.value=n.sigilGlyphSeat,i.uGlyphSize.value=n.sigilGlyphSize,i.uGlyphSpin.value=n.sigilGlyphSpin,i.uTicks.value=n.sigilTicks*r.shaderIntensity,i.uTickCount.value=Math.max(1,Math.round(n.sigilTickCount)),i.uTickSeat.value=n.sigilTickSeat,i.uTickLength.value=n.sigilTickLength,i.uTickSpin.value=n.sigilTickSpin,i.uCracks.value=n.sigilCracks*r.shaderIntensity,i.uCrackCount.value=Math.max(1,Math.round(n.sigilCrackCount)),i.uCrackSeat.value=n.sigilCrackSeat,i.uCrackWander.value=n.sigilCrackWander*r.noiseStrength,i.uCrackWidth.value=n.sigilCrackWidth,i.uWash.value=n.sigilWash,i.uWashFalloff.value=n.sigilWashFalloff,i.uGrain.value=n.sigilGrain*r.noiseStrength,i.uGrainScale.value=n.sigilGrainScale*r.noiseFrequency,i.uOpacity.value=n.sigilOpacity*r.opacity,i.uGlow.value=n.sigilGlow*r.glow,i.uColorLine.value.copy(A(n.colorSigilLine)),i.uColorCore.value.copy(A(n.colorSigilCore)),i.uColorDeep.value.copy(A(n.colorSigilDeep)),i.uColorWash.value.copy(A(n.colorSigilWash)),i.uColorFront.value.copy(A(n.colorFront))},e}var ys=`
  #define TTAU 6.283185307179586
  #define TPI  3.141592653589793

  attribute float aTendril;

  uniform float uTime;
  uniform vec3  uCentre;
  uniform float uCount;
  uniform float uSeed;
  uniform float uRadius;
  uniform float uSeat;
  uniform float uSeatJitter;
  uniform float uSpread;
  uniform float uHeight;
  uniform float uHeightJitter;
  uniform float uRise;
  uniform float uLength;
  uniform float uWind;
  uniform float uShear;
  uniform float uWander;
  uniform float uWanderScale;
  uniform float uWanderSpeed;
  uniform float uFlare;
  uniform float uDraw;
  uniform float uDrawAt;
  uniform float uWidth;
  uniform float uWidthBias;
  uniform float uGrow;
  uniform float uSense;

  varying float vClimb;
  varying float vAcross;
  varying float vAlong;
  varying float vSeed;
  varying float vTone;
  varying float vViewZ;

  ${N}

  /**
   * The spine, as a function of how far up the climb it is.
   *
   * Every argument is per-tendril dice; nothing is stored anywhere. The radius
   * is a flare rather than a constant — wide where it leaves the floor, closing
   * as it climbs and then drawn hard onto the axis at the top — because a
   * cylinder of ribbons reads as a cage and a cone of them reads as something
   * being drawn in.
   */
  vec3 tendrilSpine(float c, float bearing, float seat, float height, float turn, float dice) {
    float k = clamp(c, 0.0, 1.0);

    // The flare: the seat is widest at the floor and narrows with the climb.
    float taper = mix(1.0, uFlare, k);
    // ... and over the last stretch it is pulled onto the axis outright.
    float pull = smoothstep(clamp(uDrawAt, 0.0, 0.98), 1.0, k);
    float radius = seat * taper * mix(1.0, clamp(uDraw, 0.0, 1.0), pull);

    // Winding, wound harder the deeper in the strand is seated. Squared in k so
    // the turn accelerates with the climb rather than running at a constant
    // rate, which is what a thing being sucked upward actually does.
    float angle = bearing + turn * (k + k * k) * 0.5;

    vec3 here = uCentre + vec3(cos(angle), 0.0, sin(angle)) * radius;
    here.y += k * height;

    // Two octaves of wander, the second at a third of the amplitude and three
    // times the rate — one sine is a wave, two are a tendril.
    float t = uTime * uWanderSpeed;
    float amp = uWander * smoothstep(0.0, 0.18, k) * (0.35 + 0.65 * k);
    here.x += snoise(vec3(k * uWanderScale, t, dice * 11.0)) * amp;
    here.z += snoise(vec3(k * uWanderScale + 19.7, t, dice * 11.0 + 3.3)) * amp;
    here.x += snoise(vec3(k * uWanderScale * 3.0, t * 1.7, dice * 5.0)) * amp * 0.33;
    here.z += snoise(vec3(k * uWanderScale * 3.0 + 7.1, t * 1.7, dice * 5.0 + 2.1)) * amp * 0.33;

    return here;
  }

  void main() {
    float id = aTendril;
    float d0 = hash11(id * 1.37 + uSeed * 0.7);
    float d1 = hash11(id * 2.71 + uSeed * 1.9);
    float d2 = hash11(id * 3.93 + uSeed * 2.7);
    float d3 = hash11(id * 5.11 + uSeed * 3.3);

    float count = max(uCount, 1.0);
    float bearing = (id + (d0 - 0.5) * uSpread) / count * TTAU + uSeed;
    float seat = uRadius * uSeat * mix(1.0 - uSeatJitter, 1.0, d1);
    float height = uHeight * mix(1.0 - uHeightJitter, 1.0 + uHeightJitter, d2) * max(uGrow, 0.0);

    // Differential winding: a strand seated near the axis laps one out at the
    // boundary. This is the term that braids the layer.
    float depth = 1.0 - clamp((seat / max(uRadius * uSeat, 1e-3) - (1.0 - uSeatJitter)) /
                              max(uSeatJitter, 1e-3), 0.0, 1.0);
    float turn = TTAU * uWind * mix(1.0, 1.0 + uShear, depth);
    // Half of them wind the other way, which is the difference between a braid
    // and a bundle of parallel wires.
    turn *= mix(-1.0, 1.0, step(uSense, d3));

    // One loop per tendril, offset by its own dice so the layer never pulses.
    // The window runs from below the floor to past the top; the ends are faded
    // in the fragment stage rather than clipped here.
    float span = 1.0 + uLength;
    float base = fract(uTime * uRise + d0) * span - uLength;
    float climb = base + position.x * uLength;

    vec3 here   = tendrilSpine(climb,        bearing, seat, height, turn, d0);
    vec3 ahead  = tendrilSpine(climb + 0.015, bearing, seat, height, turn, d0);
    vec3 behind = tendrilSpine(climb - 0.015, bearing, seat, height, turn, d0);
    vec3 tangent = normalize(ahead - behind + vec3(0.0, 1e-4, 0.0));

    vec3 view = normalize(cameraPosition - here);
    vec3 across = cross(tangent, view);
    float len = length(across);
    // Dead on the spine, and the ribbon has no plane to open in. Fall back to
    // anything perpendicular rather than collapsing to a line.
    across = len > 1e-4 ? across / len : normalize(cross(tangent, vec3(1.0, 0.0, 0.0)));

    // Widest low and closing as it climbs, with a sine so both ends come to a
    // point: a ribbon with a square end reads as cut, and nothing here is cut.
    float k = clamp(climb, 0.0, 1.0);
    float profile = pow(1.0 - k, max(uWidthBias, 0.05)) * sin(k * TPI * 0.9 + 0.2);
    float w = uWidth * max(height, 0.05) * max(profile, 0.0) * mix(0.7, 1.3, d1);

    vec3 world = here + across * (position.y * w);

    vClimb = climb;
    vAcross = position.y;
    vAlong = position.x;
    vSeed = d0;
    // Two populations, dealt rather than grouped: the sheet's tendrils are gold
    // and blue-white braided together, and grouping them would put a warm half
    // and a cold half on opposite sides of the column.
    vTone = step(0.5, fract(d3 * 7.3 + d1 * 3.1));

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,bs=`
  uniform float uTime;
  uniform float uFade;
  uniform float uPulse;
  uniform float uCharge;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uIntensity;
  uniform float uSoftEdge;
  uniform float uErode;
  uniform float uErodeScale;
  uniform float uErodeSpeed;
  uniform float uHead;
  uniform float uHeadWidth;
  uniform float uHeadRate;
  uniform float uHeadFade;
  uniform float uTailFade;
  uniform float uSoftFade;
  uniform vec3  uColorRoot;
  uniform vec3  uColorWarm;
  uniform vec3  uColorCold;
  uniform vec3  uColorTip;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying float vClimb;
  varying float vAcross;
  varying float vAlong;
  varying float vSeed;
  varying float vTone;
  varying float vViewZ;

  ${N}
  ${P}

  void main() {
    // Outside its own climb the tendril does not exist — this is what the ends
    // of the loop look like, and it costs one smoothstep rather than a branch.
    float live = smoothstep(0.0, uTailFade, vClimb) * (1.0 - smoothstep(1.0 - uHeadFade, 1.0, vClimb));
    if (live < 0.004) discard;

    // Across the ribbon: soft on both sides with a hot filament down the middle,
    // which is what gives a flat strip the read of a round strand.
    float a = clamp(1.0 - abs(vAcross), 0.0, 1.0);
    float across = pow(a, max(uSoftEdge, 0.05));
    float spine = pow(a, max(uSoftEdge, 0.05) * 5.0);

    // Eaten along its length, in its own space, so the break-up travels with the
    // ribbon rather than the ribbon sliding through a field.
    float erode = snoise01(vec3(vAlong * uErodeScale, vClimb * uErodeScale * 0.5 - uTime * uErodeSpeed, vSeed * 23.0));
    erode = mix(1.0, erode, clamp(uErode, 0.0, 1.0));

    // The head: a bright band running up the strand on its own clock. Each
    // tendril gets its own phase out of its own dice, so the layer never
    // strobes as one.
    float at = fract(uTime * uHeadRate + vSeed * 13.7);
    float head = exp(-pow((vClimb - at) / max(uHeadWidth, 0.01), 2.0)) * uHead;

    float energy = across * erode * live * (1.0 + uPulse * 0.5 + uCharge * 0.8);

    vec3 tone = mix(uColorWarm, uColorCold, vTone);
    vec3 color = mix(uColorRoot, tone, smoothstep(0.0, 0.35, vClimb));
    color = mix(color, uColorTip, smoothstep(0.45, 1.0, vClimb));
    color *= energy * uIntensity * uFade;
    // The filament and the head are always the near-white the sheet runs its
    // hottest strands at, whichever population the ribbon belongs to.
    color += uColorTip * (spine * 0.7 + head * 1.6) * erode * live * uIntensity * uFade;

    float alpha = clamp(energy + head * 0.6, 0.0, 1.0) * uFade * uOpacity;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    color /= 1.0 + color * 0.12;
    gl_FragColor = vec4(color, alpha);
  }
`;function xs(){let e=new f({name:`RendTendril`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uCentre:{value:new h},uCount:{value:20},uSeed:{value:0},uRadius:{value:5},uSeat:{value:.85},uSeatJitter:{value:.5},uSpread:{value:.9},uHeight:{value:14},uHeightJitter:{value:.35},uRise:{value:.2},uLength:{value:.75},uWind:{value:1.7},uShear:{value:.9},uWander:{value:.5},uWanderScale:{value:1.6},uWanderSpeed:{value:.4},uFlare:{value:.35},uDraw:{value:.16},uDrawAt:{value:.62},uWidth:{value:.028},uWidthBias:{value:.45},uGrow:{value:0},uSense:{value:.35},uFade:{value:1},uPulse:{value:0},uCharge:{value:0},uOpacity:{value:1},uGlow:{value:1},uIntensity:{value:1.5},uSoftEdge:{value:1.4},uErode:{value:.45},uErodeScale:{value:3.2},uErodeSpeed:{value:.6},uHead:{value:.9},uHeadWidth:{value:.11},uHeadRate:{value:.55},uHeadFade:{value:.4},uTailFade:{value:.12},uSoftFade:{value:.5},uColorRoot:{value:new p},uColorWarm:{value:new p},uColorCold:{value:new p},uColorTip:{value:new p}}),vertexShader:ys,fragmentShader:bs});return e.userData.sync=t=>{let n=w.rend,r=w.global,i=e.uniforms;i.uCentre.value.copy(t.centre),i.uRadius.value=t.radius,i.uCount.value=Math.max(1,t.count),i.uHeight.value=t.height,i.uGrow.value=t.grow,i.uPulse.value=t.pulse*n.pulseDepth,i.uCharge.value=t.charge,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uSeat.value=n.tendrilSeat,i.uSeatJitter.value=n.tendrilSeatJitter*r.randomness,i.uSpread.value=n.tendrilSpread*r.randomness,i.uHeightJitter.value=n.tendrilHeightJitter*r.randomness,i.uRise.value=n.tendrilRise*r.animationSpeed,i.uLength.value=n.tendrilLength,i.uWind.value=n.tendrilWind,i.uShear.value=n.tendrilShear,i.uWander.value=n.tendrilWander*r.noiseStrength,i.uWanderScale.value=n.tendrilWanderScale*r.noiseFrequency,i.uWanderSpeed.value=n.tendrilWanderSpeed*r.noiseSpeed,i.uFlare.value=n.tendrilFlare,i.uDraw.value=n.tendrilDraw,i.uDrawAt.value=n.tendrilDrawAt,i.uWidth.value=n.tendrilWidth,i.uWidthBias.value=n.tendrilWidthBias,i.uSense.value=n.tendrilCounter,i.uIntensity.value=n.tendrilIntensity*r.shaderIntensity,i.uSoftEdge.value=n.tendrilSoftEdge,i.uErode.value=n.tendrilErode*r.noiseStrength,i.uErodeScale.value=n.tendrilErodeScale*r.noiseFrequency,i.uErodeSpeed.value=n.tendrilErodeSpeed*r.noiseSpeed,i.uHead.value=n.tendrilHead*r.shaderIntensity,i.uHeadWidth.value=n.tendrilHeadWidth,i.uHeadRate.value=n.tendrilHeadRate*r.animationSpeed,i.uHeadFade.value=n.tendrilHeadFade,i.uTailFade.value=n.tendrilTailFade,i.uSoftFade.value=n.tendrilSoftFade,i.uOpacity.value=n.tendrilOpacity*r.opacity,i.uGlow.value=n.tendrilGlow*r.glow,i.uColorRoot.value.copy(A(n.colorTendrilRoot)),i.uColorWarm.value.copy(A(n.colorTendrilWarm)),i.uColorCold.value.copy(A(n.colorTendrilCold)),i.uColorTip.value.copy(A(n.colorTendrilTip))},e}function Ss(e){let t=new oe({color:16777215,roughness:.22,metalness:.1,flatShading:!0,side:2}),n={uTime:F.uTime,uColorBody:{value:new p},uColorFacet:{value:new p},uColorWarm:{value:new p},uColorCold:{value:new p},uColorVein:{value:new p},uColorHot:{value:new p},uFresnel:{value:1.8},uFresnelPower:{value:2.2},uVein:{value:1.6},uVeinScale:{value:5},uVeinSharp:{value:2.6},uSpine:{value:1.4},uSpinePower:{value:2.2},uGlint:{value:1.2},uGlintScale:{value:22},uHeatGlow:{value:6},uGlow:{value:1},uBeam:{value:new h},uBeamGlow:{value:1.6},uBeamRadius:{value:8},uColorBeam:{value:new p}};return e.registerShadowCasterWithPatch(t,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
         attribute float aSeed;
         attribute float aHeat;
         attribute float aTone;
         varying vec3  vShardLocal;
         varying vec3  vShardWorld;
         varying float vShardSeed;
         varying float vShardHeat;
         varying float vShardTone;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
         vShardLocal = transformed;
         vShardSeed = aSeed;
         vShardHeat = aHeat;
         vShardTone = aTone;
         #ifdef USE_INSTANCING
           vShardWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
         #else
           vShardWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
         #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         uniform float uTime;
         uniform vec3  uColorBody;
         uniform vec3  uColorFacet;
         uniform vec3  uColorWarm;
         uniform vec3  uColorCold;
         uniform vec3  uColorVein;
         uniform vec3  uColorHot;
         uniform float uFresnel;
         uniform float uFresnelPower;
         uniform float uVein;
         uniform float uVeinScale;
         uniform float uVeinSharp;
         uniform float uSpine;
         uniform float uSpinePower;
         uniform float uGlint;
         uniform float uGlintScale;
         uniform float uHeatGlow;
         uniform float uGlow;
         uniform vec3  uBeam;
         uniform float uBeamGlow;
         uniform float uBeamRadius;
         uniform vec3  uColorBeam;
         varying vec3  vShardLocal;
         varying vec3  vShardWorld;
         varying float vShardSeed;
         varying float vShardHeat;
         varying float vShardTone;
         ${N}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         {
           vec3  N   = normalize(normal);
           float ndv = clamp(dot(N, normalize(vViewPosition)), 0.0, 1.0);
           float rim = pow(1.0 - ndv, uFresnelPower);
           float heat = clamp(vShardHeat, 0.0, 1.0);
           vec3  tone = mix(uColorWarm, uColorCold, clamp(vShardTone, 0.0, 1.0));

           /* --- the body ------------------------------------------------- */
           vec3 body = mix(uColorBody, uColorFacet, ndv * 0.8);
           diffuseColor.rgb *= body;

           /* --- the flaws it is lit through ------------------------------ */
           // Local space, so the veins belong to this shard and turn with it.
           vec3  vp   = vShardLocal * uVeinScale + vShardSeed * 31.0;
           float vein = pow(clamp(ridged(vp, 4), 0.0, 1.0), uVeinSharp);

           /* --- and the spine down its length ----------------------------- */
           // The geometry is a spindle a unit long on its own +Y, so the
           // distance off that axis is the two other components. Hot on the
           // axis and dark at the facets, which is what makes a sliver read as
           // a blade of light rather than as a splinter of glass.
           float off = length(vShardLocal.xz) / 0.06;
           float spine = pow(clamp(1.0 - off, 0.0, 1.0), uSpinePower) * uSpine;

           /* --- pinpoint glints on the facets ----------------------------- */
           float sp = snoise(vShardWorld * uGlintScale + vShardSeed * 19.0);
           sp = pow(clamp(sp, 0.0, 1.0), 16.0) * smoothstep(0.0, 0.6, rim + 0.2);

           /* --- lit by the column ----------------------------------------- */
           // Measured to the column's *axis* rather than to a point on it: the
           // beam is thirty metres tall, and a point light at its foot would
           // leave everything hanging beside its head unlit.
           vec2  toAxis = uBeam.xz - vShardWorld.xz;
           float reach  = 1.0 - smoothstep(0.0, max(uBeamRadius, 0.05), length(toAxis));
           vec3  toBeam = normalize(vec3(toAxis.x, 0.0, toAxis.y) + 1e-4);
           float facing = clamp(dot(N, toBeam), 0.0, 1.0);
           float beamLit = reach * reach * (0.35 + 0.65 * facing);

           /* --- everything that emits -------------------------------------- */
           vec3 glow = tone * rim * uFresnel;
           glow += uColorVein * vein * uVein * (0.35 + 0.65 * heat);
           glow += tone * spine;
           glow += uColorHot * sp * uGlint;
           glow += uColorBeam * beamLit * uBeamGlow;
           // The last beat before it goes in: the flaws stop being flaws and
           // the whole sliver goes incandescent.
           glow += uColorHot * pow(heat, 2.6) * uHeatGlow;
           glow *= uGlow;

           // Soft ceiling. Every term above peaks at a grazing angle and they
           // stack; without a rolloff a facet on the silhouette sums past ten
           // and the shard is a white blob wearing the bloom pass.
           glow /= 1.0 + glow * 0.28;

           totalEmissiveRadiance += glow;
         }`)}),t.userData.uniforms=n,t.userData.sync=()=>{let e=w.rend,r=w.global;n.uColorBody.value.copy(A(e.colorShardBody)),n.uColorFacet.value.copy(A(e.colorShardFacet)),n.uColorWarm.value.copy(A(e.colorShardWarm)),n.uColorCold.value.copy(A(e.colorShardCold)),n.uColorVein.value.copy(A(e.colorShardVein)),n.uColorHot.value.copy(A(e.colorShardHot)),n.uColorBeam.value.copy(A(e.colorPillarBody)),n.uFresnel.value=e.shardFresnel*r.fresnel,n.uFresnelPower.value=e.shardFresnelPower,n.uVein.value=e.shardVein*r.shaderIntensity,n.uVeinScale.value=e.shardVeinScale*r.noiseFrequency,n.uVeinSharp.value=e.shardVeinSharp,n.uSpine.value=e.shardSpine*r.shaderIntensity,n.uSpinePower.value=e.shardSpinePower,n.uGlint.value=e.shardGlint*r.shaderIntensity,n.uGlintScale.value=e.shardGlintScale,n.uHeatGlow.value=e.shardHeatGlow,n.uBeamGlow.value=e.shardBeamBleed,n.uBeamRadius.value=e.shardBeamRadius,n.uGlow.value=r.glow,t.roughness=e.shardRoughness,t.metalness=e.shardMetalness,t.envMapIntensity=e.shardEnvIntensity},t.userData.sync(),t}var Cs=`
  #define PTAU 6.283185307179586

  uniform float uTime;
  uniform vec3  uCentre;
  uniform float uRadius;
  uniform float uHeight;
  uniform float uSkirt;
  uniform float uSkirtPower;
  uniform float uTopFlare;
  uniform float uFlarePower;
  uniform float uWobble;
  uniform float uWobbleScale;
  uniform float uWobbleSpeed;
  uniform float uSpin;

  varying float vClimb;
  varying float vAround;
  varying vec3  vNormalW;
  varying vec3  vWorld;
  varying float vViewZ;

  ${N}

  void main() {
    float t = position.x;             // 0 at the floor, 1 at the top of the shaft
    float a = position.y;             // 0..1 once around

    float angle = a * PTAU + uTime * uSpin * PTAU;

    // The profile: a wide skirt where it meets the stone, closing hard into the
    // shaft, then opening slowly with height. The skirt is not decoration — it
    // is what makes the column look like it is *standing on* the mark rather
    // than passing through the floor.
    float skirt = uSkirt * pow(1.0 - t, max(uSkirtPower, 0.05));
    float shaft = mix(1.0, uTopFlare, pow(t, max(uFlarePower, 0.05)));
    float wobble = snoise(vec3(cos(angle) * uWobbleScale, sin(angle) * uWobbleScale,
                               t * uWobbleScale * 2.0 - uTime * uWobbleSpeed)) * uWobble;
    float radius = max(0.02, uRadius * (shaft + skirt + wobble));

    vec3 world = uCentre + vec3(cos(angle), 0.0, sin(angle)) * radius;
    world.y += t * uHeight;

    vClimb = t;
    vAround = a;
    vWorld = world;
    // Radial, which is the surface normal of a cylinder everywhere but the
    // skirt — and the skirt is short enough that the error never shows.
    vNormalW = vec3(cos(angle), 0.0, sin(angle));

    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ws=`
  #define PTAU 6.283185307179586
  #define PPI  3.141592653589793

  uniform float uTime;
  uniform float uGrown;
  uniform float uFront;
  uniform float uFade;
  uniform float uSeed;
  uniform float uCharge;
  uniform float uPulse;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uIntensity;

  uniform float uBodyPower;
  uniform float uCorePower;
  uniform float uCore;
  uniform float uRim;
  uniform float uRimPower;

  uniform float uFlutes;
  uniform float uFluteSharp;
  uniform float uFluteDepth;
  uniform float uFluteDrift;

  uniform float uStreamScale;
  uniform float uStreamSpeed;

  uniform float uHeadFade;
  uniform float uFootGlow;
  uniform float uFootReach;
  uniform float uSoftFade;

  uniform vec3  uColorCore;
  uniform vec3  uColorBody;
  uniform vec3  uColorEdge;
  uniform vec3  uColorCool;

  uniform sampler2D uSceneDepth;
  uniform vec2  uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGlobalGlow;

  varying float vClimb;
  varying float vAround;
  varying vec3  vNormalW;
  varying vec3  vWorld;
  varying float vViewZ;

  ${N}
  ${P}

  void main() {
    // The beam races up out of the mark. Nothing above the front exists yet.
    float live = 1.0 - smoothstep(uGrown - 0.04, uGrown + 0.02, vClimb);
    if (live < 0.003) discard;

    vec3 V = normalize(cameraPosition - vWorld);
    float ndv = abs(dot(normalize(vNormalW), V));

    // How much beam this ray crossed. A power of |N.V|, not of 1 - |N.V|: the
    // chord through a cylinder is longest through the middle of the silhouette.
    float body = pow(ndv, max(uBodyPower, 0.02));
    // ... and the white-hot filament down the axis, which is the same term run
    // much harder.
    float core = pow(ndv, max(uCorePower, 0.02)) * uCore;
    // The caustic boundary. Small, and only here so the shaft has an edge.
    float rim = pow(1.0 - ndv, max(uRimPower, 0.05)) * uRim;

    // Flutes running up the barrel: the light is not smooth, it is combed into
    // vertical channels that drift slowly around it.
    float flute = pow(abs(sin((vAround + uTime * uFluteDrift) * PPI * max(uFlutes, 1.0))),
                      max(uFluteSharp, 0.05));
    // Streams pouring up through them, in the barrel's own cylindrical space so
    // they travel with it rather than the shaft sliding through a field.
    float stream = fbm3(vec3(vAround * uStreamScale * 6.0,
                             vClimb * uStreamScale * 3.0 - uTime * uStreamSpeed,
                             uSeed));
    stream = smoothstep(0.25, 0.85, stream);

    // Deliberately not named after the built-in sampler function: shadowing it
    // compiles as JS and dies at first draw as a reserved-word error, with the
    // material silently rendering nothing.
    float combed = mix(1.0, mix(flute, 1.0, 0.35) * (0.45 + 0.75 * stream), clamp(uFluteDepth, 0.0, 1.0));

    // Top: the beam does not end, it loses itself. Bottom: it piles up on the
    // stone, which is where the ability is actually happening.
    float top = 1.0 - smoothstep(1.0 - uHeadFade, 1.0, vClimb);
    float foot = 1.0 + uFootGlow * exp(-vClimb / max(uFootReach, 0.01));
    // The hot leading edge while it is still climbing.
    float front = exp(-pow((vClimb - uGrown) / 0.055, 2.0)) * uFront;

    float beat = 1.0 + uPulse * 0.5 + uCharge * 0.7;
    float energy = (0.54 * body * combed + 0.81 * core) * live * top * foot * beat;

    // Cool at the extreme rim and warm through the body — the sheet's column is
    // gold in its mass with blue-white light escaping off its edges.
    vec3 color = mix(uColorBody, uColorCore, clamp(core * 1.4 + front, 0.0, 1.0));
    color = mix(color, uColorEdge, smoothstep(0.35, 1.0, vClimb) * 0.45);
    color *= energy;
    color += uColorCool * rim * live * top * beat;
    color += uColorCore * front * 2.2 * live;
    color *= uIntensity * uFade;

    float alpha = clamp(energy * 0.58 + rim * 0.5 + front, 0.0, 1.0) * uFade * uOpacity;
    vec2 screenUV = gl_FragCoord.xy / uResolution;
    alpha *= softFade(uSceneDepth, screenUV, vViewZ, uCameraNear, uCameraFar, uSoftFade);
    if (alpha < 0.003) discard;

    color *= uGlow * uGlobalGlow;
    color /= 1.0 + 0.45 * max(color.r, max(color.g, color.b));
    gl_FragColor = vec4(color, alpha);
  }
`;function Ts(){let e=new f({name:`RendPillar`,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uCentre:{value:new h},uRadius:{value:1.6},uHeight:{value:30},uSkirt:{value:1.1},uSkirtPower:{value:4.5},uTopFlare:{value:1.25},uFlarePower:{value:1.6},uWobble:{value:.08},uWobbleScale:{value:1.1},uWobbleSpeed:{value:1.2},uSpin:{value:.05},uGrown:{value:0},uFront:{value:0},uFade:{value:1},uSeed:{value:0},uCharge:{value:0},uPulse:{value:0},uOpacity:{value:1},uGlow:{value:1},uIntensity:{value:2.4},uBodyPower:{value:.85},uCorePower:{value:7},uCore:{value:1.5},uRim:{value:.5},uRimPower:{value:2.2},uFlutes:{value:22},uFluteSharp:{value:.55},uFluteDepth:{value:.6},uFluteDrift:{value:.035},uStreamScale:{value:1},uStreamSpeed:{value:1.6},uHeadFade:{value:.42},uFootGlow:{value:1.6},uFootReach:{value:.12},uSoftFade:{value:.6},uColorCore:{value:new p},uColorBody:{value:new p},uColorEdge:{value:new p},uColorCool:{value:new p}}),vertexShader:Cs,fragmentShader:ws});return e.userData.sync=t=>{let n=w.rend,r=w.global,i=e.uniforms;i.uCentre.value.copy(t.centre),i.uRadius.value=t.radius,i.uHeight.value=t.height,i.uGrown.value=t.grown,i.uFront.value=t.front,i.uCharge.value=t.charge,i.uPulse.value=t.pulse*n.pulseDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uSkirt.value=n.pillarSkirt,i.uSkirtPower.value=n.pillarSkirtPower,i.uTopFlare.value=n.pillarTopFlare,i.uFlarePower.value=n.pillarFlarePower,i.uWobble.value=n.pillarWobble*r.noiseStrength,i.uWobbleScale.value=n.pillarWobbleScale*r.noiseFrequency,i.uWobbleSpeed.value=n.pillarWobbleSpeed*r.noiseSpeed,i.uSpin.value=n.pillarSpin*r.animationSpeed,i.uBodyPower.value=n.pillarBodyPower,i.uCorePower.value=n.pillarCorePower,i.uCore.value=n.pillarCore,i.uRim.value=n.pillarRim*r.fresnel,i.uRimPower.value=n.pillarRimPower,i.uFlutes.value=Math.max(1,Math.round(n.pillarFlutes)),i.uFluteSharp.value=n.pillarFluteSharp,i.uFluteDepth.value=n.pillarFluteDepth,i.uFluteDrift.value=n.pillarFluteDrift*r.animationSpeed,i.uStreamScale.value=n.pillarStreamScale*r.noiseFrequency,i.uStreamSpeed.value=n.pillarStreamSpeed*r.noiseSpeed,i.uHeadFade.value=n.pillarHeadFade,i.uFootGlow.value=n.pillarFootGlow,i.uFootReach.value=n.pillarFootReach,i.uSoftFade.value=n.pillarSoftFade,i.uIntensity.value=n.pillarIntensity*r.shaderIntensity,i.uOpacity.value=n.pillarOpacity*r.opacity,i.uGlow.value=n.pillarGlow*r.glow,i.uColorCore.value.copy(A(n.colorPillarCore)),i.uColorBody.value.copy(A(n.colorPillarBody)),i.uColorEdge.value.copy(A(n.colorPillarEdge)),i.uColorCool.value.copy(A(n.colorPillarCool))},e}var Es=`
  uniform vec3  uCentre;
  uniform float uSize;

  varying vec2 vLocal;

  void main() {
    // Billboarded off the camera basis in world space — viewMatrix's rows are
    // the camera axes, and its columns are what GLSL indexes, hence the
    // transposed reads. Kept upright in screen space on purpose: the sheet's
    // star has a long vertical axis and a shorter horizontal one, and a star
    // that rolls with the camera loses that read immediately.
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up    = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);

    vLocal = position.xy * 2.0;
    vec3 world = uCentre + (right * position.x + up * position.y) * uSize * 2.0;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`,Ds=`
  #define STAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uFade;
  uniform float uCharge;
  uniform float uPulse;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uIntensity;

  uniform float uVertical;
  uniform float uVerticalSharp;
  uniform float uHorizontal;
  uniform float uHorizontalSharp;
  uniform float uDiagonal;
  uniform float uDiagonalSharp;
  uniform float uReach;
  uniform float uFalloff;
  uniform float uHalo;
  uniform float uCore;
  uniform float uCoreGain;

  uniform float uNeedles;
  uniform float uNeedleCount;
  uniform float uNeedleSharp;
  uniform float uNeedleReach;
  uniform float uNeedleSpin;

  uniform float uRing;
  uniform float uRingSeat;
  uniform float uRingWidth;

  uniform float uFlicker;
  uniform float uFlickerRate;

  uniform vec3  uColorCore;
  uniform vec3  uColorBody;
  uniform vec3  uColorEdge;
  uniform vec3  uColorCool;

  uniform float uGlobalGlow;

  varying vec2 vLocal;

  ${N}

  void main() {
    vec2 p = vLocal;
    float d = length(p);
    if (d > 1.35) discard;

    float inv = 1.0 / max(d, 1e-4);
    float c = p.x * inv;
    float s = p.y * inv;

    /* ---- the reach along each family of points ---- */
    // Three raised cosines summed. Each one is concave sided by construction,
    // which is what the sheet's star is and what a polygonal star is not.
    float reach = uVertical   * pow(abs(s), max(uVerticalSharp, 0.05))
                + uHorizontal * pow(abs(c), max(uHorizontalSharp, 0.05))
                + uDiagonal   * pow(abs(2.0 * s * c), max(uDiagonalSharp, 0.05));

    // The fine spray between them: many short needles, eaten by noise so they
    // are not a comb, and turning slowly against the star itself.
    float ang = atan(p.y, p.x) + uTime * uNeedleSpin * STAU;
    float needle = pow(abs(sin(ang * max(uNeedleCount, 1.0) * 0.5)), max(uNeedleSharp, 0.05));
    needle *= 0.35 + 0.65 * snoise01(vec3(cos(ang) * 3.0, sin(ang) * 3.0, uSeed + uTime * 0.25));
    reach += needle * uNeedles * uNeedleReach;

    float flicker = 1.0 + uFlicker * (snoise(vec3(uSeed, uTime * uFlickerRate, 0.0)));
    float beat = (1.0 + uPulse * 0.6 + uCharge * 0.9) * flicker;

    /* ---- the points themselves ---- */
    // A hard boundary with a soft interior, not a bare exponential. This is the
    // whole difference between a star and a sunburst: exp(-d/reach) never
    // reaches zero, so the concave sides between the points never resolve into a
    // silhouette and every bearing ends up carrying some light. Clamping to a
    // real edge at the reach and shading the inside with a power gives the
    // sheet's four points their shape back.
    // The beat is deliberately *not* in here. It belongs on the brightness, and
    // a star whose reach breathes is a star that grows past the quad it is drawn
    // on: the points get squared off against the plane's edge, and the bloom
    // that never falls to zero paints the whole quad as a visible grey box.
    float span = max(reach * uReach, 1e-4);
    float rays = pow(clamp(1.0 - d / span, 0.0, 1.0), max(uFalloff, 0.05));
    /* ---- the soft bloom the points sit in ---- */
    float halo = exp(-d / max(span * 0.35, 1e-4)) * uHalo;
    // ... and an unconditional window, so nothing at all survives to the edge of
    // the plane whatever the settings are dragged to.
    float window = 1.0 - smoothstep(0.85, 1.2, d);
    /* ---- and the hot round core they leave ---- */
    float core = exp(-(d * d) / max(uCore * uCore, 1e-6)) * uCoreGain;

    /* ---- the thin circle struck through it ---- */
    float f = d - uRingSeat;
    float g = max(fwidth(f), 1e-7);
    float ring = (1.0 - smoothstep(0.0, max(uRingWidth, g), abs(f))) * uRing;

    float energy = (rays + halo + core + ring) * beat * window;
    if (energy < 0.004) discard;

    // Warm through the body, near-white in the core, and a cold fringe out at
    // the extreme tips — the one place the sheet's gold turns blue.
    vec3 color = mix(uColorBody, uColorCore, clamp(core + rays * 0.35, 0.0, 1.0));
    color = mix(color, uColorEdge, smoothstep(0.12, 0.5, d));
    color = mix(color, uColorCool, smoothstep(0.45, 0.95, d) * 0.7);
    color *= energy * uIntensity * uFade;

    float alpha = clamp(energy, 0.0, 1.0) * uFade * uOpacity;
    color *= uGlow * uGlobalGlow;
    color /= 1.0 + 0.46 * max(color.r, max(color.g, color.b));
    gl_FragColor = vec4(color, alpha);
  }
`;function Os(){let e=new f({name:`RendStar`,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2,toneMapped:!1,uniforms:I({uCentre:{value:new h},uSize:{value:4},uSeed:{value:0},uFade:{value:1},uCharge:{value:0},uPulse:{value:0},uOpacity:{value:1},uGlow:{value:1},uIntensity:{value:2.2},uVertical:{value:1},uVerticalSharp:{value:5.5},uHorizontal:{value:.62},uHorizontalSharp:{value:6.5},uDiagonal:{value:.2},uDiagonalSharp:{value:7},uReach:{value:.95},uFalloff:{value:2},uHalo:{value:.5},uCore:{value:.075},uCoreGain:{value:1.6},uNeedles:{value:.28},uNeedleCount:{value:34},uNeedleSharp:{value:9},uNeedleReach:{value:.35},uNeedleSpin:{value:.015},uRing:{value:.55},uRingSeat:{value:.36},uRingWidth:{value:.012},uFlicker:{value:.12},uFlickerRate:{value:2.6},uColorCore:{value:new p},uColorBody:{value:new p},uColorEdge:{value:new p},uColorCool:{value:new p}}),vertexShader:Es,fragmentShader:Ds});return e.userData.sync=t=>{let n=w.rend,r=w.global,i=e.uniforms;i.uCentre.value.copy(t.centre),i.uSize.value=t.size,i.uCharge.value=t.charge,i.uPulse.value=t.pulse*n.pulseDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uVertical.value=n.starVertical,i.uVerticalSharp.value=n.starVerticalSharp,i.uHorizontal.value=n.starHorizontal,i.uHorizontalSharp.value=n.starHorizontalSharp,i.uDiagonal.value=n.starDiagonal,i.uDiagonalSharp.value=n.starDiagonalSharp,i.uReach.value=n.starReach,i.uFalloff.value=n.starFalloff,i.uHalo.value=n.starHalo,i.uCore.value=n.starCore,i.uCoreGain.value=n.starCoreGain,i.uNeedles.value=n.starNeedles*r.shaderIntensity,i.uNeedleCount.value=Math.max(1,Math.round(n.starNeedleCount)),i.uNeedleSharp.value=n.starNeedleSharp,i.uNeedleReach.value=n.starNeedleReach,i.uNeedleSpin.value=n.starNeedleSpin*r.animationSpeed,i.uRing.value=n.starRing*r.shaderIntensity,i.uRingSeat.value=n.starRingSeat,i.uRingWidth.value=n.starRingWidth,i.uFlicker.value=n.starFlicker*r.randomness,i.uFlickerRate.value=n.starFlickerRate,i.uIntensity.value=n.starIntensity*r.shaderIntensity,i.uOpacity.value=n.starOpacity*r.opacity,i.uGlow.value=n.starGlow*r.glow,i.uColorCore.value.copy(A(n.colorStarCore)),i.uColorBody.value.copy(A(n.colorStarBody)),i.uColorEdge.value.copy(A(n.colorStarEdge)),i.uColorCool.value.copy(A(n.colorStarCool))},e}var ks=`
  uniform float uOuter;

  varying vec2  vLocal;
  varying float vViewZ;

  void main() {
    // The annulus arrives as a unit ring; the ability tilts and turns the mesh,
    // so everything below works in the ring's own plane and never has to know
    // which way it is leaning.
    vLocal = position.xy * uOuter;
    vec4 mv = modelViewMatrix * vec4(position.xy * uOuter, 0.0, 1.0);
    vViewZ = mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,As=`
  #define HTAU 6.283185307179586

  uniform float uTime;
  uniform float uSeed;
  uniform float uFade;
  uniform float uCharge;
  uniform float uPulse;
  uniform float uOpacity;
  uniform float uGlow;
  uniform float uIntensity;

  uniform float uSeat;
  uniform float uBand;
  uniform float uRails;
  uniform float uRailWidth;

  uniform float uDashes;
  uniform float uDashCount;
  uniform float uDashDuty;
  uniform float uDashDrift;

  uniform float uGlyphs;
  uniform float uGlyphCount;
  uniform float uGlyphSize;

  uniform float uSweep;
  uniform float uSweepSharp;
  uniform float uSweepRate;

  uniform float uGrain;
  uniform float uGrainScale;
  uniform float uOpen;

  uniform vec3  uColorCore;
  uniform vec3  uColorBody;
  uniform vec3  uColorCool;

  uniform float uGlobalGlow;

  varying vec2  vLocal;
  varying float vViewZ;

  ${N}

  /** Any field, stroked as a line of constant apparent width. See RendSigilMaterial. */
  float lineAA(float f, float w) {
    float g = max(fwidth(f), 1e-7);
    float px = abs(f) / g;
    float want = w / g;
    float ww = max(want, 1.0);
    return (1.0 - smoothstep(0.0, ww, px)) * (want / ww);
  }

  void main() {
    float r = length(vLocal);
    float a = atan(vLocal.y, vLocal.x);

    // Across the band: a soft profile with a hot line down its middle.
    float d = r - uSeat;
    float across = 1.0 - smoothstep(0.0, max(uBand, 1e-4), abs(d));
    if (across < 0.003) discard;
    float body = pow(across, 1.6);

    // The two rails that fence it. These are what makes a ring read as machined
    // rather than as a smear of light at this radius.
    float rails = (lineAA(abs(d) - uBand * 0.86, uRailWidth)) * uRails;

    // Dashes cut around it, drifting slowly.
    float turn = a / HTAU + uTime * uDashDrift;
    float cell = fract(turn * max(floor(uDashCount), 1.0));
    float dash = smoothstep(0.0, 0.08, cell) * (1.0 - smoothstep(clamp(uDashDuty, 0.02, 0.98), clamp(uDashDuty, 0.02, 0.98) + 0.08, cell));
    float dashed = mix(1.0, dash, clamp(uDashes, 0.0, 1.0));

    // Glyph beads seated on the band at a lower count — the sheet's rings carry
    // a handful of bright nodes, not an even necklace.
    float gcell = fract(turn * max(floor(uGlyphCount), 1.0) * 0.5);
    float bead = 1.0 - smoothstep(0.0, max(uGlyphSize, 1e-3), min(gcell, 1.0 - gcell));
    bead *= (1.0 - smoothstep(0.0, uBand * 0.9, abs(d))) * uGlyphs;

    // The lit limb. One side of the ring is brighter than the other and that
    // side travels, which is what says the thing is turning at speed.
    float sweep = pow(max(0.0, cos(a - uTime * uSweepRate * HTAU)), max(uSweepSharp, 0.05)) * uSweep;

    float grain = 1.0 + (snoise01(vec3(cos(a) * uGrainScale, sin(a) * uGrainScale, uTime * 0.3 + uSeed)) - 0.5) * uGrain;

    // The ring writes itself on from one bearing outward, so it snaps into
    // existence as an arc rather than appearing whole.
    float written = smoothstep(0.0, 0.14, uOpen - fract((a + 3.14159265) / HTAU));
    written = max(written, step(0.999, uOpen));

    float beat = 1.0 + uPulse * 0.5 + uCharge * 0.8;
    float energy = (body * dashed * (1.0 + sweep) + rails + bead * 1.5) * grain * written * beat;
    if (energy < 0.004) discard;

    vec3 color = mix(uColorBody, uColorCore, clamp(rails + bead + sweep * 0.4, 0.0, 1.0));
    color = mix(color, uColorCool, smoothstep(0.6, 1.0, 1.0 - across) * 0.5);
    color *= energy * uIntensity * uFade;

    float alpha = clamp(energy, 0.0, 1.0) * uFade * uOpacity;
    color *= uGlow * uGlobalGlow;
    color /= 1.0 + color * 0.2;
    gl_FragColor = vec4(color, alpha);
  }
`;function js(){let e=new f({name:`RendHalo`,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2,toneMapped:!1,uniforms:I({uOuter:{value:5},uSeed:{value:0},uFade:{value:1},uCharge:{value:0},uPulse:{value:0},uOpacity:{value:1},uGlow:{value:1},uIntensity:{value:2},uSeat:{value:4.2},uBand:{value:.34},uRails:{value:1.2},uRailWidth:{value:.03},uDashes:{value:.45},uDashCount:{value:40},uDashDuty:{value:.62},uDashDrift:{value:.03},uGlyphs:{value:.9},uGlyphCount:{value:8},uGlyphSize:{value:.03},uSweep:{value:1.1},uSweepSharp:{value:2.4},uSweepRate:{value:.22},uGrain:{value:.35},uGrainScale:{value:3},uOpen:{value:1},uColorCore:{value:new p},uColorBody:{value:new p},uColorCool:{value:new p}}),vertexShader:ks,fragmentShader:As});return e.userData.sync=t=>{let n=w.rend,r=w.global,i=e.uniforms;i.uOuter.value=t.outer,i.uSeat.value=t.seat,i.uBand.value=t.band,i.uOpen.value=t.open,i.uCharge.value=t.charge,i.uPulse.value=t.pulse*n.pulseDepth,i.uFade.value=t.fade,i.uSeed.value=t.seed,i.uRails.value=n.haloRails*r.shaderIntensity,i.uRailWidth.value=n.haloRailWidth,i.uDashes.value=n.haloDashes,i.uDashCount.value=Math.max(1,Math.round(n.haloDashCount)),i.uDashDuty.value=n.haloDashDuty,i.uDashDrift.value=n.haloDashDrift*r.animationSpeed,i.uGlyphs.value=n.haloGlyphs*r.shaderIntensity,i.uGlyphCount.value=Math.max(1,Math.round(n.haloGlyphCount)),i.uGlyphSize.value=n.haloGlyphSize,i.uSweep.value=n.haloSweep,i.uSweepSharp.value=n.haloSweepSharp,i.uSweepRate.value=n.haloSweepRate*r.animationSpeed,i.uGrain.value=n.haloGrain*r.noiseStrength,i.uGrainScale.value=n.haloGrainScale*r.noiseFrequency,i.uIntensity.value=n.haloIntensity*r.shaderIntensity,i.uOpacity.value=n.haloOpacity*r.opacity,i.uGlow.value=n.haloGlow*r.glow,i.uColorCore.value.copy(A(n.colorHaloCore)),i.uColorBody.value.copy(A(n.colorHaloBody)),i.uColorCool.value.copy(A(n.colorHaloCool))},e}var Ms=`
  #define WTAU 6.283185307179586

  uniform vec3  uCentre;
  uniform float uRadius;
  uniform float uHeight;

  varying float vClimb;
  varying vec3  vNormalW;
  varying vec3  vWorld;

  void main() {
    float t = position.x;
    float a = position.y;
    float angle = a * WTAU;

    vec3 world = uCentre + vec3(cos(angle), 0.0, sin(angle)) * uRadius;
    world.y += t * uHeight;

    vClimb = t;
    vWorld = world;
    vNormalW = vec3(cos(angle), 0.0, sin(angle));

    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`,Ns=`
  uniform float uTime;
  uniform float uStrength;
  uniform float uGrown;
  uniform float uRipples;
  uniform float uSpeed;
  uniform float uChop;
  uniform float uChopScale;
  uniform float uShaderIntensity;

  varying float vClimb;
  varying vec3  vNormalW;
  varying vec3  vWorld;

  ${N}

  void main() {
    float live = 1.0 - smoothstep(uGrown - 0.05, uGrown + 0.02, vClimb);
    // Strongest at the foot, where the column is actually pushing on the air,
    // and gone long before the top — a shaft that bends the frame evenly over
    // thirty metres reads as a lens, not as heat.
    float window = live * pow(1.0 - vClimb, 1.7);
    if (window < 0.004) discard;

    vec3 V = normalize(cameraPosition - vWorld);
    float ndv = abs(dot(normalize(vNormalW), V));
    // Only the limb displaces: through the middle of the shaft the offset is
    // toward the camera, which is not a screen direction at all.
    //
    // The second factor is what keeps this from being visible as geometry. A
    // bare (1 - N.V) peaks at *exactly* the silhouette, which is also where the
    // proxy's own hard edge is — so the frame gets its largest displacement
    // along a line where it also stops being displaced at all, and the shaft
    // prints two grey slabs with chromatic fringes down their edges. Rolling the
    // strength off to nothing at the boundary puts the peak just inside it.
    float limb = pow(1.0 - ndv, 1.6) * smoothstep(0.0, 0.25, ndv);

    float chop = snoise(vec3(vNormalW.xz * uChopScale, vClimb * 3.0 - uTime * 0.6)) * uChop;
    float bands = sin(vClimb * uRipples * 6.28318 - uTime * uSpeed + chop);

    vec2 screenDir = (viewMatrix * vec4(vNormalW, 0.0)).xy;
    float len = length(screenDir);
    screenDir = len > 1e-4 ? screenDir / len : vec2(0.0, 1.0);

    float mask = window * limb;
    gl_FragColor = vec4(screenDir * bands * 0.5 + 0.5, uStrength * uShaderIntensity * mask, mask);
  }
`;function Ps(){let e=new f({name:`RendWarp`,transparent:!0,depthWrite:!1,depthTest:!1,blending:1,side:2,toneMapped:!1,uniforms:I({uCentre:{value:new h},uRadius:{value:2.2},uHeight:{value:30},uGrown:{value:0},uStrength:{value:1},uRipples:{value:3.5},uSpeed:{value:5},uChop:{value:.5},uChopScale:{value:2.2}}),vertexShader:Ms,fragmentShader:Ns});return e.userData.sync=t=>{let n=w.rend,r=w.global,i=e.uniforms;i.uCentre.value.copy(t.centre),i.uRadius.value=t.radius,i.uHeight.value=t.height,i.uGrown.value=t.grown,i.uRipples.value=n.warpRipples,i.uSpeed.value=n.warpSpeed,i.uChop.value=n.warpChop*r.noiseStrength,i.uChopScale.value=n.warpChopScale*r.noiseFrequency,i.uStrength.value=t.strength*n.warpStrength*r.distortion},e}var Fs=Math.PI*2,Is=40,Ls=2,Rs=30,zs=8,Bs=4,$={},Vs=new h,Hs=new h,Us=new h,Ws=new h,Gs=new h,Ks=new _,qs=new le,Js=new h(0,1,0);function Ys(e){let t=T((Math.sin(e)+Math.sin(e*1.5+.9)*.55)/1.55*.5+.5),n=t*t*(3-2*t);return Math.sqrt(n)}var Xs={ward:Rt,acid:un,growth:cr,cyber:Nr,venom:ii,quake:Xi,ink:Na,astral:uo,cascade:cs,rend:class e extends je{constructor(e){super(`rend`,e)}get handlesOwnHits(){return!0}get instanceCount(){let e=this.tendrilGeometry.instanceCount;for(let t of this.shardMeshes)e+=t.count;return e}createShaders(){let e=this.ctx.environment;this.sigilGeometry=new C(1,1,1,1).rotateX(-Math.PI/2),this.sigilMaterial=vs(),this.sigil=new s(this.sigilGeometry,this.sigilMaterial),this.sigil.name=`RendSigil`,this.sigil.layers.set(j.VFX),this.sigil.renderOrder=6,this.sigil.frustumCulled=!1,this.sigil.visible=!1,this.group.add(this.sigil),this.tendrilGeometry=ps({tendrils:Is,nodes:80,across:3}),this.tendrilMaterial=xs(),this.tendrils=new s(this.tendrilGeometry,this.tendrilMaterial),this.tendrils.name=`RendTendrils`,this.tendrils.layers.set(j.VFX),this.tendrils.renderOrder=12,this.tendrils.frustumCulled=!1,this.tendrils.matrixAutoUpdate=!1,this.tendrils.visible=!1,this.group.add(this.tendrils),this.shardMaterial=Ss(e),this.shardMeshes=[],this.shardHeat=[],this.shardSeed=[],this.shardTone=[];for(let e=0;e<Ls;e++){let t=hs(e===0?{seed:3.1,sides:6,width:.055,waist:.36,sharp:.8}:{seed:11.7,sides:5,width:.042,waist:.44,sharp:.95}),n=new S(new Float32Array(Rs),1),r=new S(new Float32Array(Rs),1),i=new S(new Float32Array(Rs),1);t.setAttribute(`aSeed`,n),t.setAttribute(`aHeat`,r),t.setAttribute(`aTone`,i),this.shardSeed.push(n),this.shardTone.push(i);let a=new v(t,this.shardMaterial,Rs);a.name=`RendShards${e}`,a.castShadow=!0,a.receiveShadow=!1,a.frustumCulled=!1,a.count=0,a.layers.set(j.WORLD),a.renderOrder=2,this.group.add(a),this.shardMeshes.push(a),this.shardHeat.push(r)}this.shards=[];for(let e=0;e<Ls*Rs;e++)this.shards.push({bearing:0,orbitBearing:0,seat:1,loft:1,arrive:0,travel:1,curve:0,stagger:0,rise:1,size:1,tumbleX:0,tumbleY:0,tumbleZ:0,phase:0,dice:0,tone:0,struck:!1});this.pillarGeometry=ms({nodes:80,sides:60}),this.pillarMaterial=Ts(),this.pillar=new s(this.pillarGeometry,this.pillarMaterial),this.pillar.name=`RendPillar`,this.pillar.layers.set(j.VFX),this.pillar.renderOrder=14,this.pillar.frustumCulled=!1,this.pillar.matrixAutoUpdate=!1,this.pillar.visible=!1,this.group.add(this.pillar),this.warpMaterial=Ps(),this.warp=new s(this.pillarGeometry,this.warpMaterial),this.warp.name=`RendWarp`,this.warp.layers.set(j.DISTORTION),this.warp.frustumCulled=!1,this.warp.matrixAutoUpdate=!1,this.warp.visible=!1,this.group.add(this.warp),this.starGeometry=new C(1,1,1,1),this.starMaterial=Os(),this.star=new s(this.starGeometry,this.starMaterial),this.star.name=`RendStar`,this.star.layers.set(j.VFX),this.star.renderOrder=20,this.star.frustumCulled=!1,this.star.matrixAutoUpdate=!1,this.star.visible=!1,this.group.add(this.star),this.seedStarMaterial=Os(),this.seedStar=new s(this.starGeometry,this.seedStarMaterial),this.seedStar.name=`RendSeedStar`,this.seedStar.layers.set(j.VFX),this.seedStar.renderOrder=19,this.seedStar.frustumCulled=!1,this.seedStar.matrixAutoUpdate=!1,this.seedStar.visible=!1,this.group.add(this.seedStar),this.haloGeometry=new m(.72,1,168,1),this.halos=[],this.haloMaterials=[];for(let e=0;e<2;e++){let t=js(),n=new s(this.haloGeometry,t);n.name=`RendHalo${e}`,n.layers.set(j.VFX),n.renderOrder=18,n.frustumCulled=!1,n.rotation.order=`YXZ`,n.visible=!1,this.group.add(n),this.halos.push(n),this.haloMaterials.push(t)}this._seed=0,this._markTime=0,this._markDistance=0,this._pulsePhase=0,this._pulse=0,this._flare=0,this._rent=!1,this._charge=0,this._marks=[];for(let e=0;e<zs;e++)this._marks.push({dummy:null,time:0,eaten:0,emit:0,felled:!1,gone:!1});this._markCount=0,this._found=[],this._force={impulse:0,lift:0,spin:0},this._hold={press:0},this._field=(e,t,n,r)=>this._sampleHold(e,t,n,r),this._sigilState={radius:1,quadSize:1,grown:0,front:0,pulse:0,flare:0,shatter:0,fade:1,seed:0},this._tendrilState={centre:new h,radius:1,height:1,count:1,grow:0,pulse:0,charge:0,fade:1,seed:0},this._pillarState={centre:new h,radius:1,height:1,grown:0,front:0,charge:0,pulse:0,fade:1,seed:0},this._starState={centre:new h,size:1,charge:0,pulse:0,fade:1,seed:0},this._seedState={centre:new h,size:1,charge:0,pulse:0,fade:1,seed:0},this._haloState={outer:1,seat:1,band:1,open:1,charge:0,pulse:0,fade:1,seed:0},this._warpState={centre:new h,radius:1,height:1,grown:0,strength:0}}createParticles(){let e=this.ctx.particles;this.motes=e.get(`rend.motes`,{capacity:5e3,shape:L.SOFT,additive:!0,curl:!0,softFade:.35}),this.motes.uniforms.uDrag.value=1.1,this.motes.uniforms.uEndSize.value=.12,this.motes.uniforms.uSizeIn.value=.05,this.motes.uniforms.uFadeIn.value=.06,this.motes.uniforms.uFadeOut.value=.45,this.sparks=e.get(`rend.sparks`,{capacity:4200,shape:L.STREAK,additive:!0,stretch:!0,softFade:.25}),this.sparks.uniforms.uDrag.value=2.2,this.sparks.uniforms.uEndSize.value=.24,this.sparks.uniforms.uSizeIn.value=.02,this.sparks.uniforms.uFadeIn.value=.02,this.sparks.uniforms.uFadeOut.value=.35,this.sparks.uniforms.uStretch.value=.45,this.chips=e.get(`rend.chips`,{capacity:2200,shape:L.CHIP,additive:!1,lit:!0,stretch:!0,softFade:.25}),this.chips.uniforms.uDrag.value=.6,this.chips.uniforms.uEndSize.value=.7,this.chips.uniforms.uSizeIn.value=.04,this.chips.uniforms.uFadeIn.value=.04,this.chips.uniforms.uFadeOut.value=.55,this.dust=e.get(`rend.dust`,{capacity:2600,shape:L.SMOKE,additive:!1,curl:!0,softFade:1}),this.dust.uniforms.uDrag.value=1.8,this.dust.uniforms.uEndSize.value=3,this.dust.uniforms.uSizeIn.value=.14,this.dust.uniforms.uFadeIn.value=.2,this.dust.uniforms.uFadeOut.value=.32,this.moteEmitter=new R,this.sparkEmitter=new R,this.dustEmitter=new R,this.trailEmitter=new R}get impactDuration(){return Math.max(.05,w.rend.lifetime*w.global.lifetime)}get fadeDuration(){return Math.max(.05,w.rend.fadeTime)}lightShimmer(){let e=w.rend;return 1-e.lightPulse*.5+e.lightPulse*this._pulse+this._charge*.35+this._flare}get radius(){return Math.max(.05,w.rend.zoneRadius)}_handPoint(e){let t=w.rend;return e.copy(this.origin).addScaledVector(this.direction,t.handForward).addScaledVector(this.side,t.handSide),e.y=t.handHeight,e}_centrePoint(e){return this.pointAt(1,e).setY(0)}_frontPoint(e){let t=w.rend;return this.phase===M.TRAVEL?(this.pointAt(this.u,e),e.y=E(t.handHeight,t.seedHeight,k.outQuad(this.u)),e):(this.pointAt(1,e),e.y=t.seedHeight,e)}get _rendAt(){let e=w.rend;return Math.max(.05,e.sigilTime+e.chargeTime)}_sigilGrown(){let e=w.rend,t=k.outQuint(T(this._markTime/Math.max(.01,e.sigilTime)));return this.radius*e.sigilStarOuter*t*(1+this._rendAmount()*.28)}_tendrilGrow(){let e=w.rend;return k.outCubic(T((this._markTime-e.tendrilDelay)/Math.max(.01,e.tendrilTime)))}_tendrilHeight(){let e=w.rend,t=this._pillarHeight(),n=E(t*e.tendrilCharge,t*e.tendrilReach,this._rendAmount());return Math.max(.5,n)}_rendAmount(){let e=w.rend;return this.phase===M.TRAVEL?0:k.outQuint(T((this._markTime-this._rendAt)/Math.max(.03,e.rendTime)))}_pillarGrown(){let e=w.rend;return this.phase===M.TRAVEL?0:T((this._markTime-this._rendAt)/Math.max(.02,e.pillarRise))}_pillarHeight(){return Math.max(1,w.rend.pillarHeight)}_pillarRadius(){let e=w.rend;return Math.max(.05,this.radius*e.pillarRadius)}_starPoint(e){let t=w.rend;return this._centrePoint(e),e.y=this._pillarHeight()*t.starSeat+Math.sin(F.uTime.value*t.starBobSpeed*Fs+this._seed)*t.starBob,e}onSpawn(){w.rend,this.moteEmitter.reset(),this.sparkEmitter.reset(),this.dustEmitter.reset(),this.trailEmitter.reset(),this._markTime=0,this._markDistance=0,this._flare=0,this._charge=0,this._rent=!1,this._pulsePhase=Math.random()*40,this._pulse=0,this._seed=Math.random()*100;for(let e=0;e<this._markCount;e++)this._marks[e].dummy=null;this._markCount=0,this._found.length=0,this._rollShards(),this.sigil.visible=!1,this.tendrils.visible=!1,this.pillar.visible=!1,this.warp.visible=!1,this.star.visible=!1;for(let e of this.halos)e.visible=!1;for(let e of this.shardMeshes)e.count=0;this._sync(1,0),this._muzzleFx()}_rollShards(){let e=this.shards.length;for(let t=0;t<e;t++){let e=this.shards[t];e.bearing=t*2.399963+D(-.35,.35)+this._seed,e.orbitBearing=Math.random()*Fs,e.seat=D(.35,1),e.loft=D(.12,1),e.arrive=Math.random()**2.2,e.travel=D(.75,1.25),e.curve=D(-1,1),e.stagger=Math.random()**1.6,e.rise=D(.55,1.4),e.size=D(.6,1.45),e.tumbleX=D(-1,1),e.tumbleY=D(-1,1),e.tumbleZ=D(-1,1),e.phase=Math.random()*Fs,e.dice=Math.random()*10,e.tone=+(O(t*3.7+this._seed)<.32),e.struck=!1}}_sync(e,t){let n=w.rend,r=w.global,i=this.phase===M.TRAVEL;this._centrePoint(Us);let a=this.radius,o=this._pulse*T(e),s=this._rendAmount(),c=this._sigilState;c.radius=a,c.quadSize=a*n.sigilStarOuter*2.6+1.6,c.grown=i?0:this._sigilGrown(),c.front=i?0:1-T(this._markTime/Math.max(.01,n.sigilTime)),c.pulse=o,c.flare=this._flare,c.shatter=s*e,c.fade=i?0:e,c.seed=this._seed,this.sigilMaterial.userData.sync(c),this.sigil.visible=!i,this.sigil.position.set(Us.x,n.sigilHeight,Us.z),this.sigil.scale.set(c.quadSize,1,c.quadSize);let l=i?0:this._tendrilGrow()*(1-T(t)*.85),u=this._tendrilState;u.centre.copy(Us),u.radius=a,u.height=this._tendrilHeight(),u.count=Math.min(Is,Math.max(1,Math.round(n.tendrils))),u.grow=l,u.pulse=o,u.charge=this._charge,u.fade=e,u.seed=this._seed,this.tendrilMaterial.userData.sync(u),this.tendrilGeometry.instanceCount=u.count,this.tendrils.visible=!i&&l>.002;let d=this._pillarGrown(),f=!i&&s>.002&&d>.002,p=this._pillarHeight(),m=this._pillarRadius()*E(.35,1,s)*(1-k.inQuad(T(t))*.92),h=this._pillarState;h.centre.copy(Us),h.radius=m,h.height=p,h.grown=d,h.front=(1-T(d))*s,h.charge=this._charge,h.pulse=o,h.fade=e*s,h.seed=this._seed,this.pillarMaterial.userData.sync(h),this.pillar.visible=f;let g=this._warpState;g.centre.copy(Us),g.radius=m*n.warpReach,g.height=p,g.grown=d,g.strength=s*e,this.warpMaterial.userData.sync(g),this.warp.visible=f;let _=k.outBack(T((this._markTime-this._rendAt-n.starDelay)/Math.max(.02,n.starTime))),v=this._starState;this._starPoint(v.centre),v.size=Math.max(.01,a*n.starSize)*Math.max(0,_)*(1-T(t)),v.charge=this._charge,v.pulse=o,v.fade=e,v.seed=this._seed,this.starMaterial.userData.sync(v),this.star.visible=f&&v.size>.01;let y=this._seedState;this._frontPoint(Vs);let b=Math.max(.01,a*n.seedStarSize)*(i?k.outQuad(T(this.age/.14)):1)*(1-T(s*2.2));y.centre.copy(Vs),y.size=b,y.charge=this._charge,y.pulse=o,y.fade=e,y.seed=this._seed+7.3,this.seedStarMaterial.userData.sync(y),this.seedStar.visible=b>.01;let x=this._haloState;for(let r=0;r<this.halos.length;r++){let i=r===0?1:-1,s=r===0?1:n.haloSecond,c=T((this._markTime-this._rendAt-n.haloDelay-r*n.haloStagger)/Math.max(.02,n.haloTime)),l=Math.max(.05,a*n.haloRadius*s)*(1-T(t)*.7);x.outer=l,x.seat=l*n.haloSeat,x.band=l*n.haloBand,x.open=c,x.charge=this._charge,x.pulse=o,x.fade=e,x.seed=this._seed+r*11.7,this.haloMaterials[r].userData.sync(x);let u=this.halos[r];u.visible=f&&c>.002,u.position.set(v.centre.x,v.centre.y+(r===0?n.haloLift:-n.haloLift)*a,v.centre.z),u.rotation.set(-Math.PI/2+i*n.haloTilt,F.uTime.value*n.haloSpin*Fs*i+this._seed,0)}this.shardMaterial.userData.sync(),this.shardMaterial.userData.uniforms.uBeam.value.set(Us.x,v.centre.y*.5,Us.z),this.motes.setGradient(A(n.colorMoteA),A(n.colorMoteB),A(n.colorMoteC),A(n.colorMoteD)),this.motes.uniforms.uGravity.value.set(0,n.moteRise,0),this.motes.uniforms.uSizeScale.value=n.moteSize*r.particleSize*7,this.motes.uniforms.uLifeScale.value=n.moteLifetime*.5*r.particleLifetime,this.motes.uniforms.uSpeedScale.value=r.particleSpeed,this.motes.uniforms.uOpacity.value=r.opacity,this.motes.uniforms.uGlow.value=1.8*r.glow,this.motes.uniforms.uTurbulence.value=n.moteTurbulence*r.turbulence,this.sparks.setGradient(A(n.colorSparkA),A(n.colorSparkB),A(n.colorSparkC),A(n.colorSparkD)),this.sparks.uniforms.uGravity.value.set(0,n.sparkGravity,0),this.sparks.uniforms.uSizeScale.value=n.sparkSize*r.particleSize*7,this.sparks.uniforms.uLifeScale.value=n.sparkLifetime*.5*r.particleLifetime,this.sparks.uniforms.uSpeedScale.value=r.particleSpeed,this.sparks.uniforms.uOpacity.value=r.opacity,this.sparks.uniforms.uGlow.value=2.2*r.glow,this.chips.setGradient(A(n.colorChipA),A(n.colorChipB),A(n.colorChipC),A(n.colorChipD)),this.chips.uniforms.uGravity.value.set(0,n.chipGravity,0),this.chips.uniforms.uSizeScale.value=n.chipSize*r.particleSize*7,this.chips.uniforms.uLifeScale.value=n.chipLifetime*.5*r.particleLifetime,this.chips.uniforms.uSpeedScale.value=r.particleSpeed,this.chips.uniforms.uOpacity.value=r.opacity,this.dust.setGradient(A(n.colorDustA),A(n.colorDustB),A(n.colorDustC),A(n.colorDustD)),this.dust.uniforms.uGravity.value.set(0,n.dustRise,0),this.dust.uniforms.uSizeScale.value=n.dustSize*r.particleSize,this.dust.uniforms.uLifeScale.value=n.dustLifetime*.5*r.particleLifetime,this.dust.uniforms.uSpeedScale.value=n.dustSpeed*r.particleSpeed,this.dust.uniforms.uOpacity.value=n.dustOpacity*r.opacity,this.dust.uniforms.uTurbulence.value=.5*r.turbulence}_updateShards(e,t){let n=w.rend,r=w.global;this._centrePoint(Us);let i=this.radius,a=this._rendAt,o=this._markTime,s=Math.max(.05,n.chargeTime),c=this._pillarHeight(),l=T(n.shardDensity*r.particleCount),u=Math.max(.01,n.shardSize),d=0;for(let r=0;r<Ls;r++){let f=this.shardMeshes[r],p=this.shardHeat[r],m=this.shardSeed[r],h=this.shardTone[r],g=0;for(let _=0;_<Rs;_++){let v=this.shards[r*Rs+_];if((_+.5)/Rs>l)continue;let y=0,b=0,x=0;if(o<a){let t=a-s*v.arrive,r=Math.max(.12,n.shardFlight*v.travel),l=(o-(t-r))/r;if(l<0||l>1)continue;let f=k.inQuad(T(l)),p=E(i*n.shardReach,i*.06,f),m=E(n.shardLoft*v.loft*c*.35,n.seedHeight,f),h=v.bearing+v.curve*n.shardCurve*(1-f);Hs.set(Us.x+Math.cos(h)*p,m,Us.z+Math.sin(h)*p),Ws.set(Us.x-Hs.x,n.seedHeight-Hs.y,Us.z-Hs.z),Ws.lengthSq()<1e-6&&Ws.set(0,-1,0),Ws.normalize(),y=1,b=u*v.size*E(.45,1,T(l*3)),x=k.inQuad(T((l-.45)/.55)),Ks.position.copy(Hs),Ks.quaternion.setFromUnitVectors(Js,Ws),qs.setFromAxisAngle(Js,v.phase+o*n.shardRoll*Fs),Ks.quaternion.multiply(qs),Ks.scale.set(b*n.shardGirth,b,b*n.shardGirth),this._trailFx(e,Hs,Ws,l),!v.struck&&l>.985&&(v.struck=!0,d++)}else{let e=o-a-v.stagger*Math.max(0,n.shardScatter);if(e<0)continue;let t=k.outCubic(T(e/Math.max(.05,n.shardSettle))),r=i*n.shardOrbit*(.35+.65*v.seat),s=E(i*.12,r,t),l=E(.4,c*n.shardCeiling*v.loft,t)+e*n.shardDrift*v.rise,d=n.shardSpin*(.5+.9*(1-v.seat)),f=v.orbitBearing+e*d;Hs.set(Us.x+Math.cos(f)*s,l,Us.z+Math.sin(f)*s),y=1,b=u*v.size*n.shardDebris,x=.1+.3*this._pulse,Ks.position.copy(Hs),Gs.set(v.tumbleX,v.tumbleY,v.tumbleZ),Gs.lengthSq()<1e-6&&Gs.set(0,1,0),Gs.normalize(),Ks.quaternion.setFromAxisAngle(Gs,v.phase+e*n.shardTumble*Fs),Ks.scale.set(b*n.shardGirth,b,b*n.shardGirth)}y<=0||(Ks.updateMatrix(),f.setMatrixAt(g,Ks.matrix),p.array[g]=x*t,m.array[g]=v.dice,h.array[g]=v.tone,g++)}f.count=g,g>0&&(f.instanceMatrix.needsUpdate=!0,p.needsUpdate=!0,m.needsUpdate=!0,h.needsUpdate=!0)}d>0&&this._strikeFx(d)}_trailFx(e,t,n,r){let i=w.rend,a=w.global;if(e<=0)return;let o=Math.round(this.trailEmitter.tick(e,i.trailRate*(.25+r*r*1.75))*a.particleCount);o<=0||($.position=t,$.radius=.06,$.direction=Vs.copy(n).multiplyScalar(-1),$.speed=i.sparkSpeed*.5,$.speedVariance=.9,$.spread=.25,$.inherit=null,$.anchor=null,$.size=i.sparkSize*.8,$.sizeVariance=.7,$.life=i.sparkLifetime*.4,$.lifeVariance=.5,$.spin=0,$.tint=null,$.time=F.uTime.value,this.sparks.emit(o,$))}_capture(){let e=this.ctx.dummies;if(!e?.findBodies)return;let t=w.rend;this._centrePoint(Us);let n=e.findBodies(Us.x,Us.z,this.radius*t.judge.reach,this._found);for(let e of n){if(this._markCount>=zs)break;let t=!1;for(let n=0;n<this._markCount;n++)if(this._marks[n].dummy===e){t=!0;break}if(t||e.finished)continue;let n=this._marks[this._markCount++];n.dummy=e,n.time=0,n.eaten=0,n.emit=0,n.felled=!e.alive,n.gone=!1}}_dropMark(e){let t=this._marks[e];t.dummy?.release?.(),t.dummy=null,this._marks[e]=this._marks[this._markCount-1],this._marks[this._markCount-1]=t,this._markCount--}_sampleHold(e,t,n,r){r.set(0,-this._hold.press,0)}_judge(e,t){if(e<=0||this._markCount===0)return;let n=w.rend.judge;this._centrePoint(Us),this._force.impulse=n.impulse,this._force.lift=n.lift,this._force.spin=n.spin,this._hold.press=n.press;let r=T(n.grab*e),i=T(n.grabY*e);for(let a=this._markCount-1;a>=0;a--){let o=this._marks[a],s=o.dummy;if(!s||s.finished){this._dropMark(a);continue}if(o.time+=e,t<=.001){this._markedFx(e,o,s);continue}if(!o.felled){if(s.alive&&!s.kill(this.direction.x,this.direction.z,this._force))continue;o.felled=!0,o.time=0,this._condemnFx(s)}s.carry(this._field,r,i,0);let c=O(s.position.x*3.1+s.position.z*7.7+this._seed)*n.stagger;o.time<c||(o.eaten=Math.min(1,o.eaten+n.devour*t*e),s.consume(o.eaten),this._burningFx(e,o,s,o.eaten),o.eaten>=1&&!o.gone&&(o.gone=!0,this._takenFx(s),this._dropMark(a)))}}_muzzleFx(){let e=w.rend,t=w.global;this._handPoint(Vs),$.position=Vs,$.radius=.4,$.direction=Ws.copy(this.direction),$.speed=e.moteSpeed*2.2,$.speedVariance=.85,$.spread=.8,$.inherit=null,$.anchor=Vs,$.size=e.moteSize,$.sizeVariance=.7,$.life=e.moteLifetime*.5,$.lifeVariance=.5,$.spin=0,$.tint=null,$.time=F.uTime.value,this.motes.emit(Math.round(e.castMotes*t.particleCount),$),$.anchor=null,this.ctx.flash.trigger(A(e.colorCastFlash),e.castFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.3*t.explosionIntensity}_travelFx(e){let t=w.rend,n=w.global,r=F.uTime.value;this._frontPoint(Vs);let i=Math.round(this.moteEmitter.tick(e,t.trailMotes*this.config.speed*.02)*n.particleCount);i>0&&($.position=Vs,$.radius=.22,$.direction=Ws.copy(this.direction).multiplyScalar(-.6).setY(.5).normalize(),$.speed=t.moteSpeed*.9,$.speedVariance=.85,$.spread=.75,$.inherit=null,$.anchor=null,$.size=t.moteSize*.9,$.sizeVariance=.8,$.life=t.moteLifetime*.45,$.lifeVariance=.6,$.spin=0,$.tint=null,$.time=r,this.motes.emit(i,$),$.size=t.sparkSize*.8,$.speed=t.sparkSpeed*.6,$.life=t.sparkLifetime*.3,this.sparks.emit(Math.max(1,Math.round(i*.45)),$));let a=this.u*this.length;a-this._markDistance<1.6||(this._markDistance=a,Vs.y=0,this.ctx.decals.spawn(z.DUSTRING,Vs,{radius:D(.45,.8),life:1.6,intensity:.3,colorA:A(t.colorSigilLine),colorB:A(t.colorSigilDeep),height:.014}))}_markFx(){let e=w.rend,t=w.global,n=F.uTime.value,r=this._centrePoint(Us);this.ctx.decals.spawn(z.SHOCKWAVE,r,{radius:this.radius*1.25*t.explosionIntensity,life:.7,width:.05,intensity:.9,colorA:A(e.colorSigilCore),colorB:A(e.colorSigilLine)}),this.ctx.decals.spawn(z.SCORCH,r,{radius:this.radius*.9,life:e.gildLife,intensity:e.gildIntensity,colorA:A(e.colorGild),colorB:A(e.colorGildEdge),height:.008}),$.position=r,$.radius=this.radius*.55,$.direction=Ws.set(0,1,0),$.speed=e.moteSpeed*2.6,$.speedVariance=.9,$.spread=.85,$.inherit=null,$.anchor=null,$.size=e.moteSize*1.1,$.sizeVariance=.85,$.life=e.moteLifetime*1.2,$.lifeVariance=.6,$.spin=0,$.tint=null,$.time=n,this.motes.emit(Math.round(e.markMotes*t.particleCount),$),this.ctx.shake.add(e.markShake*t.explosionIntensity*t.cameraShake,4.5,18),this.ctx.flash.trigger(A(e.colorCastFlash),e.markFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*.5*t.explosionIntensity,this._flare=1}_strikeFx(e){let t=w.rend,n=w.global,r=F.uTime.value;this._centrePoint(Us),$.position=Vs.set(Us.x,t.seedHeight*.4,Us.z),$.radius=this.radius*.22,$.direction=Ws.set(0,1,0),$.speed=t.sparkSpeed*1.7,$.speedVariance=.9,$.spread=1,$.inherit=null,$.anchor=null,$.size=t.sparkSize,$.sizeVariance=.8,$.life=t.sparkLifetime*.8,$.lifeVariance=.5,$.spin=0,$.tint=null,$.time=r,this.sparks.emit(Math.round(t.strikeSparks*e*n.particleCount),$),$.speed=t.chipSpeed,$.spread=.85,$.size=t.chipSize,$.life=t.chipLifetime*.8,$.spin=t.chipSpin,this.chips.emit(Math.round(t.strikeChips*e*n.particleCount),$),$.spin=0,this.ctx.shake.add(Math.min(t.strikeShake*e,t.strikeShake*3)*n.explosionIntensity*n.cameraShake,6,26),this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.14*e*n.explosionIntensity),this._flare=Math.max(this._flare,Math.min(1,.3*e)),this._charge=T(this._charge+.055*e)}_rendFx(){let e=w.rend,t=w.global,n=F.uTime.value,r=this._centrePoint(Us),i=this.radius;this.ctx.decals.spawn(z.SHOCKWAVE,r,{radius:e.shockRadius*t.explosionIntensity,life:.9,width:.045,intensity:1.1,colorA:A(e.colorSigilCore),colorB:A(e.colorSigilLine)}),this.ctx.decals.spawn(z.DUSTRING,r,{radius:i*1.5,life:3.2,intensity:.45,colorA:A(e.colorDustB),colorB:A(e.colorDustC),height:.016}),$.position=Vs.set(r.x,.15,r.z),$.radius=i*e.pillarRadius*1.1,$.direction=Ws.set(0,1,0),$.speed=e.sparkSpeed*4.5*t.explosionIntensity,$.speedVariance=.6,$.spread=.14,$.inherit=null,$.anchor=null,$.size=e.sparkSize*1.3,$.sizeVariance=.8,$.life=e.sparkLifetime*2.2,$.lifeVariance=.5,$.spin=0,$.tint=null,$.time=n,this.sparks.emit(Math.round(e.rendSparks*t.particleCount),$),$.radius=i*.4,$.direction=Ws.set(0,.28,0),$.speed=e.moteSpeed*5.5*t.explosionIntensity,$.spread=1,$.size=e.moteSize*1.2,$.life=e.moteLifetime*1.4,this.motes.emit(Math.round(e.rendMotes*t.particleCount),$),$.position=Vs.set(r.x,.1,r.z),$.radius=i*.55,$.direction=Ws.set(0,1,0),$.speed=e.chipSpeed*1.6*t.explosionIntensity,$.spread=.7,$.size=e.chipSize*1.3,$.life=e.chipLifetime*1.3,$.spin=e.chipSpin,this.chips.emit(Math.round(e.rendChips*t.particleCount),$),$.spin=0,$.radius=i*.85,$.speed=e.dustSpeed*3.2,$.spread=1,$.size=e.dustSize*1.25,$.life=e.dustLifetime*1.2,$.spin=.32,this.dust.emit(Math.round(e.rendDust*t.particleCount),$),$.spin=0,this.ctx.shake.add(e.rendShake*t.explosionIntensity*t.cameraShake,1/Math.max(.1,e.shakeDuration),22),this.ctx.flash.trigger(A(e.colorFlash),e.rendFlash*t.explosionIntensity),this.lightBoost=e.lightIntensity*1.6*t.explosionIntensity,this._flare=1,this._charge=1}_holdFx(e,t){let n=w.rend,r=w.global,i=F.uTime.value;if(t<=.01||e<=0)return;this._centrePoint(Us);let a=this.radius,o=.6+.4*this._pulse,s=this._rendAmount(),c=Math.round(this.moteEmitter.tick(e,n.moteRate*t*o*(.4+.6*s))*r.particleCount);if(c>0){$.direction=Ws.set(0,1,0),$.speed=n.moteSpeed,$.speedVariance=.85,$.spread=.35,$.inherit=null,$.anchor=null,$.size=n.moteSize,$.sizeVariance=.8,$.life=n.moteLifetime,$.lifeVariance=.5,$.spin=0,$.tint=null,$.time=i;let e=c,t=Math.ceil(c/Math.min(c,Bs));for(;e>0;){let r=Math.random()*Fs,i=a*Math.sqrt(Math.random())*n.moteSeat;Vs.set(Us.x+Math.cos(r)*i,D(.04,.6),Us.z+Math.sin(r)*i),$.position=Vs,$.radius=.12,this.motes.emit(Math.min(t,e),$),e-=t}}if(s<.05)return;let l=Math.round(this.sparkEmitter.tick(e,n.pillarSparks*t*o)*r.particleCount);if(l>0){let e=Math.random()*Fs,t=this._pillarRadius()*D(.55,1.05);$.position=Vs.set(Us.x+Math.cos(e)*t,D(.1,1.4),Us.z+Math.sin(e)*t),$.radius=.2,$.direction=Ws.set(0,1,0),$.speed=n.sparkSpeed*3.2,$.speedVariance=.5,$.spread=.1,$.inherit=null,$.anchor=null,$.size=n.sparkSize,$.sizeVariance=.75,$.life=n.sparkLifetime*1.8,$.lifeVariance=.4,$.spin=0,$.tint=null,$.time=i,this.sparks.emit(l,$)}let u=Math.round(this.dustEmitter.tick(e,n.dustRate*t)*r.particleCount);if(u>0){let e=Math.random()*Fs;$.position=Vs.set(Us.x+Math.cos(e)*a*n.dustSeat,D(.05,.6),Us.z+Math.sin(e)*a*n.dustSeat),$.radius=a*.22,$.direction=Ws.set(0,1,0),$.speed=n.dustSpeed,$.speedVariance=.8,$.spread=.9,$.size=n.dustSize,$.sizeVariance=.6,$.life=n.dustLifetime,$.lifeVariance=.4,$.spin=.28,this.dust.emit(u,$),$.spin=0}}static _owed(e,t,n){e.emit+=Math.max(0,n)*t;let r=Math.floor(e.emit);return e.emit-=r,r}_markedFx(t,n,r){let i=w.rend,a=w.global;if(t<=0)return;let o=Math.round(e._owed(n,t,i.judge.markMotes)*a.particleCount);if(o<=0)return;let s=r.alive?r.position:r.bodyPoint(Hs)??r.position;$.position=Vs.set(s.x,.05,s.z),$.radius=.42,$.direction=Ws.set(0,1,0),$.speed=i.moteSpeed*.8,$.speedVariance=.7,$.spread=.2,$.inherit=null,$.anchor=null,$.size=i.moteSize*.8,$.sizeVariance=.7,$.life=i.moteLifetime*.8,$.lifeVariance=.4,$.spin=0,$.tint=null,$.time=F.uTime.value,this.motes.emit(o,$)}_condemnFx(e){let t=w.rend,n=w.global,r=e.bodyPoint(Hs)??e.position;$.position=Vs.set(r.x,.9,r.z),$.radius=.4,$.direction=Ws.set(0,1,0),$.speed=t.sparkSpeed*.9,$.speedVariance=.9,$.spread=.9,$.inherit=null,$.anchor=null,$.size=t.sparkSize*.9,$.sizeVariance=.8,$.life=t.sparkLifetime*.7,$.lifeVariance=.5,$.spin=0,$.tint=null,$.time=F.uTime.value,this.sparks.emit(Math.round(t.judge.condemnSparks*n.particleCount),$),this.ctx.decals.spawn(z.SHOCKWAVE,Vs.set(r.x,0,r.z),{radius:t.judge.condemnRing,life:.6,width:.06,intensity:.8,colorA:A(t.colorSigilCore),colorB:A(t.colorSigilLine)})}_burningFx(t,n,r,i){let a=w.rend,o=w.global;if(t<=0)return;let s=r.bodyPoint(Hs);if(!s)return;let c=Math.sin(T(i)*Math.PI),l=Math.round(e._owed(n,t,a.judge.burnMotes*c)*o.particleCount);l<=0||($.position=s,$.radius=.45,$.direction=Ws.set(0,1,0),$.speed=a.moteSpeed*1.5,$.speedVariance=.8,$.spread=.4,$.inherit=null,$.anchor=null,$.size=a.moteSize*.95,$.sizeVariance=.8,$.life=a.moteLifetime*1.1,$.lifeVariance=.5,$.spin=0,$.tint=null,$.time=F.uTime.value,this.motes.emit(l,$))}_takenFx(e){let t=w.rend,n=w.global,r=e.bodyPoint(Hs)??e.position;Vs.copy(r),$.position=Vs,$.radius=.3,$.direction=Ws.set(0,1,0),$.speed=t.moteSpeed*3.4,$.speedVariance=.85,$.spread=.55,$.inherit=null,$.anchor=null,$.size=t.moteSize*1.1,$.sizeVariance=.8,$.life=t.moteLifetime*1.5,$.lifeVariance=.5,$.spin=0,$.tint=null,$.time=F.uTime.value,this.motes.emit(Math.round(t.judge.takenMotes*n.particleCount),$),this.ctx.shake.add(t.judge.takenShake*n.explosionIntensity*n.cameraShake,5.5,22),this.lightBoost=Math.max(this.lightBoost,t.lightIntensity*.45*n.explosionIntensity),this._flare=Math.max(this._flare,.85)}onTravel(e){this._pulsePhase+=e*Math.max(0,w.rend.pulseRate),this._pulse=Ys(this._pulsePhase),this._sync(1,0),this._frontPoint(this.position),this._travelFx(e),this.ctx.shake.rumble(w.rend.rumble*w.global.cameraShake,e)}onImpact(){this._markTime=0,this._markFx(),this._capture()}onFade(e,t){let n=w.rend,r=w.global,i=this._markTime;this._markTime+=e;let a=t<=1?0:T(t-1),o=1-k.inQuad(a);this._pulsePhase+=e*Math.max(0,n.pulseRate),this._pulse=Ys(this._pulsePhase)*(1-a*.5),this._flare=Math.max(0,this._flare-this._flare*6.5*e-.35*e);let s=this._rendAt;!this._rent&&this._markTime>=s&&i<s&&e>0&&(this._rent=!0,this._rendFx());let c=this._rendAmount();this._capture(),this._updateShards(e,o),this._judge(e,c*o),this._sync(o,a),this._centrePoint(this.position),this.position.y=E(.5,this._pillarHeight()*n.lightHeight,c*this._pillarGrown()),this._holdFx(e,o*(t<=1?1:.4)),this.ctx.shake.rumble(n.holdShake*c*o*r.cameraShake,e)}onDestroy(){for(let e=this._markCount-1;e>=0;e--)this._dropMark(e);this._markCount=0,this._found.length=0,this.sigil.visible=!1,this.tendrils.visible=!1,this.pillar.visible=!1,this.warp.visible=!1,this.star.visible=!1,this.seedStar.visible=!1;for(let e of this.halos)e.visible=!1;for(let e of this.shardMeshes)e.count=0;this.sigilMaterial.uniforms.uFade.value=0,this.tendrilMaterial.uniforms.uGrow.value=0,this.pillarMaterial.uniforms.uFade.value=0,this.starMaterial.uniforms.uFade.value=0,this.seedStarMaterial.uniforms.uFade.value=0;for(let e of this.haloMaterials)e.uniforms.uFade.value=0}dispose(){this.sigilGeometry.dispose(),this.tendrilGeometry.dispose(),this.pillarGeometry.dispose(),this.starGeometry.dispose(),this.haloGeometry.dispose();for(let e of this.shardMeshes)e.geometry.dispose(),e.dispose();this.sigilMaterial.dispose(),this.tendrilMaterial.dispose(),this.pillarMaterial.dispose(),this.warpMaterial.dispose(),this.starMaterial.dispose(),this.seedStarMaterial.dispose(),this.shardMaterial.dispose();for(let e of this.haloMaterials)e.dispose();super.dispose()}}},Zs=4,Qs=class{constructor(e){this.ctx=e,this.active=[],this.selected=ye[0],this.pools=new Map;for(let[e,t]of Object.entries(Xs))this.pools.set(e,new ft(()=>{let e=new t(this.ctx);return this.ctx.scene.add(e.group),e.group.visible=!1,e}))}select(e){Xs[e]&&(this.selected=e)}get elements(){return ye.filter(e=>Xs[e])}prewarm(e){let t=this.pools.get(e);if(!t)return null;let n=t.acquire();return t.release(n),n}cast(e,t,n,r=this.selected){if(!Xs[r])return null;if(this.active.length>=Zs){let e=this.active.shift();e.destroy(),this.pools.get(e.element).release(e)}let i=this.pools.get(r).acquire();return i.spawn(e,t,n),this.active.push(i),i}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.update(e),n.isFinished&&(this.active.splice(t,1),n.destroy(),this.pools.get(n.element).release(n))}}clear(){for(let e of this.active)e.destroy(),this.pools.get(e.element).release(e);this.active.length=0}get focus(){for(let e=this.active.length-1;e>=0;e--)if(this.active[e].isActive)return this.active[e];return null}dispose(){this.clear();for(let e of this.pools.values())e.dispose(e=>e.dispose());this.pools.clear()}},$s=class{constructor(){this._listeners=new Map}on(e,t){return this._listeners.has(e)||this._listeners.set(e,new Set),this._listeners.get(e).add(t),()=>this.off(e,t)}off(e,t){this._listeners.get(e)?.delete(t)}emit(e,...t){let n=this._listeners.get(e);if(n)for(let e of n)e(...t)}clear(){this._listeners.clear()}},ec=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,tc=`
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

  ${N}
  ${P}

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
`,nc=class{constructor(){this.geometry=new C(1,1,1,1).rotateX(-Math.PI/2).translate(0,0,.5),this.material=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uQuadLength:{value:10},uQuadWidth:{value:6},uQuadBack:{value:1},uLength:{value:8},uStart:{value:.9},uShaftWidth:{value:.42},uHeadLength:{value:2.6},uHeadWidth:{value:1.35},uRound:{value:.12},uEdge:{value:.09},uEdgeGlow:{value:2.6},uSoftness:{value:.06},uFill:{value:.3},uFillFalloff:{value:1.1},uStripes:{value:.55},uStripeSharp:{value:.62},uStripeDepth:{value:.55},uScrollSpeed:{value:2.4},uPulse:{value:.28},uPulseSpeed:{value:2.2},uNoise:{value:.45},uNoiseScale:{value:1.6},uNoiseSpeed:{value:.35},uCrystals:{value:.55},uCrystalScale:{value:2.4},uBaseRing:{value:.62},uBaseRingWidth:{value:.06},uTipGlyph:{value:.9},uTipGlyphSize:{value:1.15},uTipSpin:{value:.45},uRangeArc:{value:.55},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new p(.92,.98,1)},uColorEdge:{value:new p(.24,.7,1)},uColorInvalid:{value:new p(1,.41,.36)}}),vertexShader:ec,fragmentShader:tc}),this.mesh=new s(this.geometry,this.material),this.mesh.name=`AimIndicator`,this.mesh.layers.set(j.VFX),this.mesh.renderOrder=5,this.mesh.frustumCulled=!1,this.mesh.visible=!1}get object3D(){return this.mesh}update(e,t,n,r,i){let a=w.aim,o=this.material.uniforms,s=Math.max(a.baseRing,.2)+.4,c=n+Math.max(a.tipGlyphSize,.3)+.5,l=Math.max(a.headWidth,a.shaftWidth,a.baseRing,a.tipGlyphSize)+a.edge+a.round+.5,u=s+c,d=l*2;o.uQuadLength.value=u,o.uQuadWidth.value=d,o.uQuadBack.value=s,o.uLength.value=n,o.uStart.value=a.startOffset,o.uShaftWidth.value=a.shaftWidth,o.uHeadLength.value=a.headLength,o.uHeadWidth.value=a.headWidth,o.uRound.value=a.round,o.uEdge.value=a.edge,o.uEdgeGlow.value=a.edgeGlow,o.uSoftness.value=a.softness,o.uFill.value=a.fill,o.uFillFalloff.value=a.fillFalloff,o.uStripes.value=a.stripes,o.uStripeSharp.value=a.stripeSharp,o.uStripeDepth.value=a.stripeDepth,o.uScrollSpeed.value=a.scrollSpeed,o.uPulse.value=a.pulse,o.uPulseSpeed.value=a.pulseSpeed,o.uNoise.value=a.noise,o.uNoiseScale.value=a.noiseScale,o.uNoiseSpeed.value=a.noiseSpeed,o.uCrystals.value=a.crystals,o.uCrystalScale.value=a.crystalScale,o.uBaseRing.value=a.baseRing,o.uBaseRingWidth.value=a.baseRingWidth,o.uTipGlyph.value=a.tipGlyph,o.uTipGlyphSize.value=a.tipGlyphSize,o.uTipSpin.value=a.tipSpin,o.uRangeArc.value=a.rangeArc,o.uReveal.value=r,o.uInvalid.value=+!i,o.uOpacity.value=a.opacity*w.global.opacity,o.uColorCore.value.copy(A(a.colorCore)),o.uColorEdge.value.copy(A(a.colorEdge)),o.uColorInvalid.value.copy(A(a.colorInvalid)),this.mesh.position.set(e.x-Math.sin(t)*s,a.height,e.z-Math.cos(t)*s),this.mesh.rotation.set(0,t,0),this.mesh.scale.set(d,1,u)}setVisible(e){this.mesh.visible=e}dispose(){this.geometry.dispose(),this.material.dispose()}},rc=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ic=`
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

  ${N}
  ${P}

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
`,ac=`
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
`,oc=`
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
`,sc=class{constructor(){this.group=new te,this.group.name=`ZoneIndicator`,this.group.matrixAutoUpdate=!1,this.discGeometry=new C(1,1,1,1).rotateX(-Math.PI/2),this.discMaterial=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uQuadSize:{value:12},uRadius:{value:4.4},uBoundary:{value:.34},uBias:{value:.35},uBoundaryGlow:{value:2.4},uLiner:{value:.05},uSoftness:{value:.05},uFill:{value:.18},uFillFalloff:{value:1.5},uRings:{value:2},uRingWidth:{value:.05},uRingSpeed:{value:.35},uCrawl:{value:.6},uCrawlScale:{value:1.3},uCrawlSpeed:{value:.45},uNoise:{value:.4},uNoiseScale:{value:1.2},uTicks:{value:24},uTickLength:{value:.42},uTickWidth:{value:.2},uTickSpin:{value:.06},uSweep:{value:.55},uSweepSpeed:{value:.4},uCore:{value:.85},uCoreSize:{value:.4},uCrosshair:{value:.5},uCrosshairLength:{value:1.1},uPulse:{value:.22},uPulseSpeed:{value:2},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new p(.92,.97,1)},uColorEdge:{value:new p(.49,.42,1)},uColorInvalid:{value:new p(1,.41,.36)}}),vertexShader:rc,fragmentShader:ic}),this.disc=new s(this.discGeometry,this.discMaterial),this.disc.name=`ZoneFootprint`,this.disc.layers.set(j.VFX),this.disc.renderOrder=5,this.disc.frustumCulled=!1,this.reachGeometry=at(w.zone.reachSegments+1,1),this.reachMaterial=new f({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,toneMapped:!1,uniforms:I({uCentre:{value:new h},uRadius:{value:20},uWidth:{value:.05},uSpin:{value:.03},uDashes:{value:64},uDashGap:{value:.42},uLead:{value:0},uLeadStrength:{value:.9},uIntensity:{value:.7},uReveal:{value:0},uInvalid:{value:0},uOpacity:{value:1},uColorCore:{value:new p(.92,.97,1)},uColorEdge:{value:new p(.49,.42,1)},uColorInvalid:{value:new p(1,.41,.36)}}),vertexShader:ac,fragmentShader:oc}),this.reach=new s(this.reachGeometry,this.reachMaterial),this.reach.name=`ZoneReachRing`,this.reach.layers.set(j.VFX),this.reach.renderOrder=5,this.reach.frustumCulled=!1,this.group.add(this.disc,this.reach),this.group.visible=!1}get object3D(){return this.group}update(e,t,n,r,i,a,o){let s=w.zone,c=s.opacity*w.global.opacity,l=+!o,u=T(a),d=Math.sin(Math.PI*u**1.7),f=r*k.outCubic(u)*(1+(s.snap-1)*d),p=(r*Math.max(1,s.snap)+s.boundary+.6)*2,m=this.discMaterial.uniforms;m.uQuadSize.value=p,m.uRadius.value=Math.max(.05,f),m.uBoundary.value=s.boundary,m.uBias.value=s.boundaryBias,m.uBoundaryGlow.value=s.boundaryGlow,m.uLiner.value=s.liner,m.uSoftness.value=s.softness,m.uFill.value=s.fill,m.uFillFalloff.value=s.fillFalloff,m.uRings.value=s.rings,m.uRingWidth.value=s.ringWidth,m.uRingSpeed.value=s.ringSpeed,m.uCrawl.value=s.crawl,m.uCrawlScale.value=s.crawlScale,m.uCrawlSpeed.value=s.crawlSpeed,m.uNoise.value=s.noise,m.uNoiseScale.value=s.noiseScale,m.uTicks.value=Math.max(0,Math.round(s.ticks)),m.uTickLength.value=s.tickLength,m.uTickWidth.value=s.tickWidth,m.uTickSpin.value=s.tickSpin,m.uSweep.value=s.sweep,m.uSweepSpeed.value=s.sweepSpeed,m.uCore.value=s.core,m.uCoreSize.value=s.coreSize,m.uCrosshair.value=s.crosshair,m.uCrosshairLength.value=s.crosshairLength,m.uPulse.value=s.pulse,m.uPulseSpeed.value=s.pulseSpeed,m.uReveal.value=u,m.uInvalid.value=l,m.uOpacity.value=c,m.uColorCore.value.copy(A(s.colorCore)),m.uColorEdge.value.copy(A(s.colorEdge)),m.uColorInvalid.value.copy(A(s.colorInvalid)),this.disc.position.set(e.x+Math.sin(t)*n,s.height,e.z+Math.cos(t)*n),this.disc.rotation.set(0,t,0),this.disc.scale.set(p,1,p);let h=this.reachMaterial.uniforms;h.uCentre.value.set(e.x,s.height,e.z),h.uRadius.value=Math.max(.2,i),h.uWidth.value=s.reachWidth,h.uSpin.value=s.reachSpin,h.uDashes.value=Math.max(0,Math.round(s.reachDashes)),h.uDashGap.value=s.reachDashGap,h.uLead.value=(t/(Math.PI*2)%1+1)%1,h.uLeadStrength.value=s.reachLead,h.uIntensity.value=s.reach,h.uReveal.value=u,h.uInvalid.value=l,h.uOpacity.value=c,h.uColorCore.value.copy(A(s.colorCore)),h.uColorEdge.value.copy(A(s.colorEdge)),h.uColorInvalid.value.copy(A(s.colorInvalid)),this.reach.visible=s.reach>.001}setVisible(e){this.group.visible=e}dispose(){this.discGeometry.dispose(),this.discMaterial.dispose(),this.reachGeometry.dispose(),this.reachMaterial.dispose()}},cc=new re(new h(0,1,0),0),lc=class extends $s{constructor(e){super(),this.camera=e,this.raycaster=new x,this.raycaster.far=500,this.indicator=new nc,this.zone=new sc,this.group=new te,this.group.name=`AimIndicators`,this.group.add(this.indicator.object3D,this.zone.object3D),this.element=ye[0],this.armed=!1,this.reveal=0,this.origin=new h,this.direction=new h(0,0,1),this.distance=0,this.yaw=0,this.valid=!0,this._pointer=new y,this._hasPointer=!1,this._hit=new h,this._flat=new h}get object3D(){return this.group}get config(){return w[this.element]??w[ye[0]]}get shape(){return xe(this.element)}get zoneRadius(){return Math.max(.05,this.config.zoneRadius??1)}setElement(e){w[e]&&(this.element=e)}get isArmed(){return this.armed}get facing(){return this.yaw}setOrigin(e){this.origin.set(e.x,0,e.z)}arm(){this.armed||(this.armed=!0,this.emit(`arm`))}cancel(){this.armed&&(this.armed=!1,this.emit(`cancel`))}toggle(){this.armed?this.cancel():this.arm()}point(e){this._pointer.copy(e),this._hasPointer=!0}confirm(){return this.armed?this.valid?(this.armed=!1,this.emit(`cast`,this.origin,this.direction,this.distance),!0):(this.emit(`reject`),!1):!1}_resolve(){let e=this.config;if(this._hasPointer&&(this.raycaster.setFromCamera(this._pointer,this.camera),this.raycaster.ray.intersectPlane(cc,this._hit)&&(this._flat.copy(this._hit).sub(this.origin),this._flat.y=0,this._flat.lengthSq()>1e-6))){let t=this._flat.length();this.direction.copy(this._flat).multiplyScalar(1/t),this.yaw=Math.atan2(this.direction.x,this.direction.z),this.valid=t>=e.minRange,this.distance=a.clamp(t,Math.max(.2,e.minRange),Math.max(.4,e.range));return}this.valid=!1,this.distance=a.clamp(this.distance,Math.max(.2,e.minRange),Math.max(.4,e.range))}update(e){this._resolve();let t=this.shape===ve.ZONE,n=Math.max(.01,t?w.zone.reveal:w.aim.reveal),r=+!!this.armed,i=e/n;this.reveal=a.clamp(this.reveal+a.clamp(r-this.reveal,-i,i),0,1);let o=this.reveal>.001;this.indicator.setVisible(o&&!t),this.zone.setVisible(o&&t),o&&(t?this.zone.update(this.origin,this.yaw,this.distance,this.zoneRadius,this.config.range,this.reveal,this.valid):this.indicator.update(this.origin,this.yaw,this.distance,this.reveal,this.valid))}dispose(){this.indicator.dispose(),this.zone.dispose(),this.clear()}},uc=e=>`<svg class="glyph-svg" viewBox="0 0 100 100" aria-hidden="true" fill="none"
     stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,dc={ward:uc(`
  <ellipse cx="50" cy="28" rx="33" ry="11"/>
  <ellipse cx="50" cy="74" rx="33" ry="11"/>
  <path d="M17 28C12 43 12 59 17 74"/>
  <path d="M83 28C88 43 88 59 83 74"/>
  <path d="M36 72L44 41L53 48L57 72"/>
  <path d="M67 60V42M58 51H76"/>
`),acid:uc(`
  <ellipse cx="50" cy="78" rx="36" ry="12"/>
  <path d="M27 72C22 57 32 50 28 38C25 29 33 23 30 12"/>
  <path d="M73 72C78 57 68 50 72 38C75 29 67 23 70 12"/>
  <path d="M50 68C47 55 55 48 50 36"/>
  <circle cx="41" cy="50" r="5.4"/>
  <circle cx="61" cy="36" r="3.8"/>
  <circle cx="49" cy="23" r="2.6"/>
`),growth:uc(`
  <ellipse cx="50" cy="84" rx="32" ry="9"/>
  <path d="M22 82C16 67 28 59 24 46"/>
  <path d="M78 82C84 67 72 59 76 46"/>
  <path d="M37 85C35 74 43 68 41 58"/>
  <path d="M63 85C65 74 57 68 59 58"/>
  <g>
    <path d="M50 44C44 35 44 25 50 18C56 25 56 35 50 44Z"/>
    <path d="M50 44C44 35 44 25 50 18C56 25 56 35 50 44Z" transform="rotate(60 50 44)"/>
    <path d="M50 44C44 35 44 25 50 18C56 25 56 35 50 44Z" transform="rotate(120 50 44)"/>
    <path d="M50 44C44 35 44 25 50 18C56 25 56 35 50 44Z" transform="rotate(180 50 44)"/>
    <path d="M50 44C44 35 44 25 50 18C56 25 56 35 50 44Z" transform="rotate(240 50 44)"/>
    <path d="M50 44C44 35 44 25 50 18C56 25 56 35 50 44Z" transform="rotate(300 50 44)"/>
  </g>
  <circle cx="50" cy="44" r="6"/>
`),cyber:uc(`
  <path d="M18 80C34 80 28 58 46 56C64 54 58 32 74 28"/>
  <path d="M74 28L86 18L94 30L82 40Z"/>
  <path d="M18 80H10V66"/>
  <path d="M94 30H98"/>
  <path d="M6 96H34M46 96H92"/>
  <circle cx="10" cy="61" r="4"/>
  <circle cx="40" cy="96" r="5"/>
  <circle cx="46" cy="56" r="4.5"/>
  <path d="M88 26L91 29"/>
`),venom:uc(`
  <path d="M50 8L57 46L50 58L43 46Z"/>
  <path d="M24 22L44 50L42 62L31 55Z"/>
  <path d="M76 22L56 50L58 62L69 55Z"/>
  <path d="M8 46L36 62L37 71L24 68Z"/>
  <path d="M92 46L64 62L63 71L76 68Z"/>
  <path d="M12 84H36M46 84H58M68 84H90"/>
  <path d="M50 62C56 70 59 74 59 78A9 9 0 0 1 41 78C41 74 44 70 50 62Z"/>
`),quake:uc(`
  <path d="M44 82L38 26L54 18L60 80Z"/>
  <path d="M26 84L14 44L25 39L37 83Z"/>
  <path d="M66 83L74 34L86 40L78 84Z"/>
  <path d="M6 88H30M38 88H58M66 88H94"/>
  <path d="M32 88L28 96M62 88L67 96"/>
  <path d="M13 22L21 17L18 27Z"/>
  <path d="M85 15L93 20L86 26Z"/>
`),ink:uc(`
  <path d="M74 26C60 14 36 16 26 30C15 45 21 66 38 73C53 79 70 73 74 60C77 49 70 40 59 39C50 38 43 45 44 53C45 60 52 64 58 61"/>
  <circle cx="55" cy="52" r="5"/>
  <path d="M14 74C24 88 44 94 60 90"/>
  <path d="M86 44C90 58 87 73 79 84"/>
  <path d="M55 12C60 20 63 25 63 29A8 8 0 0 1 47 29C47 25 50 20 55 12Z"/>
`),astral:uc(`
  <circle cx="50" cy="50" r="11" fill="currentColor" stroke="none"/>
  <circle cx="50" cy="50" r="15.5"/>
  <path d="M18 34C31 22 66 21 81 32"/>
  <path d="M20 68C33 79 68 78 82 66"/>
  <path d="M72 50H94M6 50H28"/>
  <path d="M69 41L88 33M69 59L88 67"/>
  <path d="M31 41L12 33M31 59L12 67"/>
`),cascade:uc(`
  <path d="M50 5L60.5 39.5L95 50L60.5 60.5L50 95L39.5 60.5L5 50L39.5 39.5Z"/>
  <path d="M50 26L74 50L50 74L26 50Z"/>
  <circle cx="50" cy="50" r="5" fill="currentColor" stroke="none"/>
  <path d="M62 42C68 50 61 58 53 57"/>
  <path d="M38 58C32 50 39 42 47 43"/>
  <path d="M67 33L79 21M33 33L21 21M67 67L79 79M33 67L21 79"/>
`),rend:uc(`
  <path d="M50 6Q53.5 34 69 44Q53.5 54 50 82Q46.5 54 31 44Q46.5 34 50 6Z"/>
  <circle cx="50" cy="44" r="4.5" fill="currentColor" stroke="none"/>
  <ellipse cx="50" cy="44" rx="33" ry="8.5" transform="rotate(-13 50 44)"/>
  <ellipse cx="50" cy="44" rx="24" ry="6.5" transform="rotate(15 50 44)"/>
  <path d="M50 82V93"/>
  <path d="M27 93H73"/>
`)},fc=`frost-sandbox.presets.v1`,pc=`frost-sandbox.lastPreset`,mc=class{constructor(){this.presets=this._read()}_read(){try{let e=localStorage.getItem(fc);return e?JSON.parse(e):{}}catch(e){return console.warn(`[PresetManager] could not read presets`,e),{}}}_write(){try{localStorage.setItem(fc,JSON.stringify(this.presets))}catch(e){console.warn(`[PresetManager] could not persist presets`,e)}}get names(){return Object.keys(this.presets).sort()}has(e){return Object.prototype.hasOwnProperty.call(this.presets,e)}save(e){return e?(this.presets[e]=Ee(),this._write(),localStorage.setItem(pc,e),!0):!1}load(e){let t=this.presets[e];return t?(we(t),localStorage.setItem(pc,e),!0):!1}duplicate(e){if(!this.has(e))return null;let t=`${e} copy`,n=2;for(;this.has(t);)t=`${e} copy ${n++}`;return this.presets[t]=structuredClone(this.presets[e]),this._write(),t}remove(e){return this.has(e)?(delete this.presets[e],this._write(),!0):!1}reset(){we(structuredClone(Ce))}exportJSON(e=null){let t=e&&this.has(e)?this.presets[e]:Ee(),n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${(e??`frost-settings`).replace(/\s+/g,`-`).toLowerCase()}.json`,i.click(),URL.revokeObjectURL(r)}exportAll(){let e=new Blob([JSON.stringify(this.presets,null,2)],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`frost-presets.json`,n.click(),URL.revokeObjectURL(t)}importFromFile(){return new Promise(e=>{let t=document.createElement(`input`);t.type=`file`,t.accept=`application/json,.json`,t.onchange=async()=>{let n=t.files?.[0];if(!n)return e({imported:[],applied:!1});try{let t=JSON.parse(await n.text());if(t&&t.global&&t.ward)we(t),e({imported:[],applied:!0});else{let n=[];for(let[e,r]of Object.entries(t))r&&typeof r==`object`&&(this.presets[e]=r,n.push(e));this._write(),e({imported:n,applied:!1})}}catch(t){console.error(`[PresetManager] import failed`,t),e({imported:[],applied:!1})}},t.click()})}get current(){return w}},hc=class e{constructor(e={}){this.hooks=e,this.presets=new mc,this.gui=new de({title:`VFX Editor`,width:330}),this.gui.domElement.style.setProperty(`--title-height`,`30px`),this._presetState={name:`My preset`,selected:this.presets.names[0]??``},this._buildPresets(),this._buildGlobal(),this._buildAim(),this._buildZone(),this._buildWard(),this._buildAcid(),this._buildGrowth(),this._buildCyber(),this._buildVenom(),this._buildQuake(),this._buildInk(),this._buildAstral(),this._buildCascade(),this._buildRend(),this._buildEnvironment(),this._buildPost(),this._buildCamera(),this._buildCharacter(),this._buildDummies(),this.gui.foldersRecursive().forEach(e=>e.close())}static range(e,t,n,r,i,a,o){return e.add(t,n,r,i,a).name(o??n)}static castAnimation(e,t){return e.add(t,`castAnim`,_e).name(`cast animation`)}static gradient(e,t,n,r){let i=e.addFolder(r);return i.addColor(t,`${n}A`).name(`birth`),i.addColor(t,`${n}B`).name(`early`),i.addColor(t,`${n}C`).name(`late`),i.addColor(t,`${n}D`).name(`death`),i}refresh(){this.gui.controllersRecursive().forEach(e=>e.updateDisplay())}toggle(){this._hidden=!this._hidden,this.gui.show(!this._hidden)}_buildPresets(){let e=this.gui.addFolder(`Presets`),t=this._presetState,n=e.add(t,`selected`,this.presets.names.length?this.presets.names:[``]).name(`preset`),r=()=>{let e=this.presets.names;n=n.options(e.length?e:[``]).name(`preset`),n.setValue(e.includes(t.selected)?t.selected:e[0]??``)};e.add(t,`name`).name(`name`),e.add({save:()=>{this.presets.save(t.name),t.selected=t.name,r(),this.hooks.onToast?.(`Saved preset "${t.name}"`)}},`save`).name(`Save preset`),e.add({load:()=>{this.presets.load(t.selected)&&(this.refresh(),this.hooks.onToast?.(`Loaded "${t.selected}"`))}},`load`).name(`Load preset`),e.add({duplicate:()=>{let e=this.presets.duplicate(t.selected);e&&(t.selected=e,r(),this.hooks.onToast?.(`Duplicated to "${e}"`))}},`duplicate`).name(`Duplicate`),e.add({remove:()=>{this.presets.remove(t.selected)&&(r(),this.hooks.onToast?.(`Preset deleted`))}},`remove`).name(`Delete`),e.add({exportOne:()=>this.presets.exportJSON()},`exportOne`).name(`Export current (JSON)`),e.add({exportAll:()=>this.presets.exportAll()},`exportAll`).name(`Export all presets`),e.add({import:async()=>{let e=await this.presets.importFromFile();r(),this.refresh(),this.hooks.onToast?.(e.applied?`Settings imported`:e.imported.length?`Imported ${e.imported.length} preset(s)`:`Nothing imported`)}},`import`).name(`Import JSON…`),e.add({reset:()=>{this.presets.reset(),this.refresh(),this.hooks.onToast?.(`Reset to defaults`)}},`reset`).name(`Reset to defaults`),this.presetFolder=e}_buildGlobal(){let t=this.gui.addFolder(`Global`),n=w.global,r=e.range;r(t,n,`timeScale`,.02,2,.01,`time scale`),r(t,n,`speed`,.1,4,.01,`cast speed`),r(t,n,`lifetime`,.1,4,.01,`lifetime`),r(t,n,`glow`,0,5,.01,`glow intensity`),r(t,n,`shaderIntensity`,0,2,.01,`shader intensity`),r(t,n,`opacity`,0,2,.01,`opacity`),r(t,n,`noiseFrequency`,.1,4,.01,`noise frequency`),r(t,n,`noiseSpeed`,0,4,.01,`noise speed`),r(t,n,`turbulence`,0,4,.01,`turbulence`),r(t,n,`randomness`,0,2,.01,`randomness`),r(t,n,`fresnel`,0,3,.01,`fresnel strength`),r(t,n,`distortion`,0,3,.01,`heat distortion`);let i=t.addFolder(`Particles`);r(i,n,`particleCount`,0,3,.01,`count`),r(i,n,`particleLifetime`,.1,3,.01,`lifetime`),r(i,n,`particleSpeed`,.1,3,.01,`speed`),r(i,n,`particleSize`,.1,3,.01,`size`),r(i,n,`emissionRate`,0,3,.01,`emission rate`);let a=t.addFolder(`Lighting & impact`);r(a,n,`lightIntensity`,0,4,.01,`light intensity`),r(a,n,`lightRadius`,.1,4,.01,`light radius`),r(a,n,`explosionIntensity`,0,3,.01,`impact intensity`),r(a,n,`cameraShake`,0,3,.01,`camera shake`),r(a,n,`animationSpeed`,0,3,.01,`animation speed`),this.globalFolder=t}_buildAim(){let t=this.gui.addFolder(`➤  Aim indicator`),n=w.aim,r=e.range,i=t.addFolder(`Silhouette (metres)`);r(i,n,`shaftWidth`,.05,2,.01,`shaft half-width`),r(i,n,`headLength`,.2,8,.05,`head length`),r(i,n,`headWidth`,.1,5,.01,`head half-width`),r(i,n,`round`,0,.6,.01,`corner rounding`),r(i,n,`startOffset`,0,5,.05,`gap at the caster`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`Rendering`);r(a,n,`edge`,.01,.5,.005,`outline thickness`),r(a,n,`edgeGlow`,0,8,.05,`outline glow`),r(a,n,`softness`,.005,.5,.005,`edge softness`),r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,4,.05,`fill falloff`),r(a,n,`opacity`,0,2,.01,`opacity`),a.addColor(n,`colorCore`).name(`core colour`),a.addColor(n,`colorEdge`).name(`edge colour`),a.addColor(n,`colorInvalid`).name(`too-close colour`);let o=t.addFolder(`Energy & frost`);r(o,n,`stripes`,0,4,.01,`chevrons / metre`),r(o,n,`stripeSharp`,0,1,.01,`chevron sharpness`),r(o,n,`stripeDepth`,0,1,.01,`chevron depth`),r(o,n,`scrollSpeed`,-10,10,.05,`scroll speed`),r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`),r(o,n,`noise`,0,1.5,.01,`frost noise`),r(o,n,`noiseScale`,.1,8,.05,`noise scale`),r(o,n,`noiseSpeed`,0,3,.01,`noise speed`),r(o,n,`crystals`,0,2,.01,`frost plates`),r(o,n,`crystalScale`,.2,10,.05,`plate scale`);let s=t.addFolder(`Rings & rosette`);r(s,n,`baseRing`,0,3,.01,`base ring radius`),r(s,n,`baseRingWidth`,.005,.4,.005,`base ring width`),r(s,n,`tipGlyph`,0,2,.01,`tip rosette`),r(s,n,`tipGlyphSize`,.1,4,.05,`rosette radius`),r(s,n,`tipSpin`,-3,3,.01,`rosette spin`),r(s,n,`rangeArc`,0,2,.01,`range arc`),r(s,n,`reveal`,.01,1,.005,`sweep-out time`)}_buildZone(){let t=this.gui.addFolder(`◎  Far-cast circle`),n=w.zone,r=e.range,i=t.addFolder(`The boundary (metres)`);r(i,n,`boundary`,.02,2,.01,`band thickness`),r(i,n,`boundaryBias`,0,1,.01,`band bias out/in`),r(i,n,`boundaryGlow`,0,8,.05,`band glow`),r(i,n,`liner`,.005,.4,.005,`inner liner`),r(i,n,`softness`,.005,.4,.005,`edge softness`),r(i,n,`height`,.005,.4,.005,`hover height`);let a=t.addFolder(`The interior`);r(a,n,`fill`,0,1.5,.01,`interior fill`),r(a,n,`fillFalloff`,.1,5,.05,`fill falloff`),r(a,n,`rings`,0,12,.1,`contour rings`),r(a,n,`ringWidth`,.005,.5,.005,`ring width`),r(a,n,`ringSpeed`,-4,4,.01,`ring speed`),r(a,n,`crawl`,0,3,.01,`filaments`),r(a,n,`crawlScale`,.1,8,.05,`filaments / metre`),r(a,n,`crawlSpeed`,-4,4,.01,`filament crawl`),r(a,n,`noise`,0,1.5,.01,`break-up`),r(a,n,`noiseScale`,.1,8,.05,`break-up scale`);let o=t.addFolder(`Ticks, sweep & reticle`);r(o,n,`ticks`,0,96,1,`boundary ticks`),r(o,n,`tickLength`,.05,3,.01,`tick length`),r(o,n,`tickWidth`,.02,.9,.01,`tick duty`),r(o,n,`tickSpin`,-2,2,.005,`tick spin`),r(o,n,`sweep`,0,3,.01,`radar sweep`),r(o,n,`sweepSpeed`,-3,3,.01,`sweep speed`),r(o,n,`core`,0,3,.01,`centre mark`),r(o,n,`coreSize`,.05,3,.01,`centre size`),r(o,n,`crosshair`,0,3,.01,`reticle arms`),r(o,n,`crosshairLength`,.1,6,.05,`arm length`),r(o,n,`pulse`,0,1,.01,`pulse`),r(o,n,`pulseSpeed`,0,8,.05,`pulse speed`);let s=t.addFolder(`The reach ring`);r(s,n,`reach`,0,3,.01,`reach brightness`),r(s,n,`reachWidth`,.005,.5,.005,`reach width`),r(s,n,`reachDashes`,0,200,1,`dashes`),r(s,n,`reachDashGap`,0,.95,.01,`dash gap`),r(s,n,`reachSpin`,-1,1,.005,`dash creep`),r(s,n,`reachLead`,0,3,.01,`lead marker`);let c=t.addFolder(`Rendering`);r(c,n,`opacity`,0,2,.01,`opacity`),r(c,n,`reveal`,.01,1,.005,`snap-out time`),r(c,n,`snap`,1,2,.01,`snap overshoot`),c.addColor(n,`colorCore`).name(`core colour`),c.addColor(n,`colorEdge`).name(`fill colour`),c.addColor(n,`colorInvalid`).name(`too-close colour`)}_buildWard(){let t=this.gui.addFolder(`☣  Volcanic Ward`),n=w.ward,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,.5,14,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,300,1,`surge speed`),r(i,n,`sealTime`,.02,2,.01,`seal time`),r(i,n,`lifetime`,.2,16,.05,`hold time`),r(i,n,`fadeTime`,.05,5,.01,`collapse time`),r(i,n,`cooldown`,0,8,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The heartbeat`);r(a,n,`bpm`,20,200,1,`beats / minute`),r(a,n,`beatDepth`,0,2,.01,`modulation depth`),r(a,n,`beatEmbers`,0,400,1,`embers / beat`),r(a,n,`beatGore`,0,80,1,`droplets / beat`),r(a,n,`beatRing`,0,2,.01,`ring brightness`),r(a,n,`beatFlare`,0,2,.01,`flare relight`),r(a,n,`beatShake`,0,.6,.005,`camera thump`);let o=t.addFolder(`The barrier`);r(o,n,`height`,.5,16,.05,`wall height`),r(o,n,`riseCurve`,.2,4,.01,`rise curve`),r(o,n,`bulge`,-.5,.8,.005,`waist bulge`),r(o,n,`flare`,-.3,.8,.005,`rim flare`),r(o,n,`throb`,0,.4,.005,`throb on a beat`),r(o,n,`density`,0,1.5,.01,`membrane opacity`),r(o,n,`innerDensity`,0,2,.01,`far wall opacity`),r(o,n,`innerGain`,0,3,.01,`far wall gain`),r(o,n,`fresnel`,.2,6,.05,`rim falloff`),r(o,n,`fresnelGain`,0,5,.01,`rim gain`),r(o,n,`rimTop`,0,.5,.005,`hoop at the rim`),r(o,n,`rimBase`,0,.5,.005,`hoop at the floor`),r(o,n,`rimGlow`,0,8,.05,`hoop glow`),r(o,n,`swirl`,-3,3,.01,`shear with height`),r(o,n,`spin`,-2,2,.005,`wall spin`),r(o,n,`crest`,0,6,.01,`closing edge`),r(o,n,`dissolveEdge`,.02,1,.01,`tear width`),r(o,n,`softFade`,.02,3,.01,`soft intersection`),r(o,n,`barrierGlow`,0,6,.01,`glow`),r(o,n,`opacity`,0,2,.01,`opacity`);let s=t.addFolder(`Blood on the wall`);r(s,n,`flowScale`,.05,6,.01,`runs / metre`),r(s,n,`flowStretch`,.02,2,.01,`vertical stretch`),r(s,n,`flowSpeed`,-4,4,.01,`run speed`),r(s,n,`flowSharp`,0,1,.01,`run sharpness`),r(s,n,`flowGain`,0,4,.01,`run gain`),r(s,n,`warp`,0,2,.01,`domain warp`),r(s,n,`cells`,0,2,.01,`membrane cells`),r(s,n,`cellScale`,.1,8,.05,`cells / metre`),r(s,n,`bands`,0,12,.05,`pressure rings`),r(s,n,`bandSpeed`,-4,4,.01,`ring speed`),r(s,n,`bandWidth`,.01,1,.01,`ring softness`),s.addColor(n,`colorMembrane`).name(`membrane`),s.addColor(n,`colorFlow`).name(`blood`),s.addColor(n,`colorRim`).name(`hoops`),s.addColor(n,`colorDeep`).name(`far wall`);let c=t.addFolder(`The rune bands`);r(c,n,`runes`,1,90,1,`glyphs`),r(c,n,`runeSize`,.05,2,.01,`band height`),r(c,n,`runeInset`,-.3,.6,.005,`stand-off`),r(c,n,`runeWeight`,.005,.25,.001,`stroke weight`),r(c,n,`runeStrokes`,0,1,.01,`strokes kept`),r(c,n,`runeSpin`,-1,1,.005,`ring spin`),r(c,n,`runeSweep`,0,3,.01,`read head`),r(c,n,`runeSweepSpeed`,-2,2,.005,`head speed`),r(c,n,`runeSweepWidth`,.01,.5,.005,`head width`),r(c,n,`runeFlicker`,0,1,.01,`glyph stutter`),r(c,n,`runeHalo`,0,2,.01,`halo`),r(c,n,`runeGlow`,0,8,.05,`glow`),r(c,n,`runeBase`,0,2,.01,`band at the floor`),r(c,n,`runeTop`,0,2,.01,`band at the rim`),c.addColor(n,`colorRune`).name(`rune`),c.addColor(n,`colorRuneCore`).name(`rune core`);let l=t.addFolder(`The monoliths`);r(l,n,`monoliths`,0,24,1,`slabs`),r(l,n,`monolithRing`,0,1.2,.005,`seat, × footprint`),r(l,n,`monolithJitter`,0,.8,.005,`radial scatter`),r(l,n,`monolithSpread`,0,2,.01,`bearing scatter`),r(l,n,`monolithHeight`,.2,8,.05,`height`),r(l,n,`monolithHeightJitter`,0,1,.01,`height variance`),r(l,n,`monolithWidth`,.05,3,.01,`width`),r(l,n,`monolithThin`,.05,1.5,.01,`slab flatness`),r(l,n,`monolithLean`,-.8,.8,.005,`outward lean`),r(l,n,`monolithSweep`,.02,2,.01,`sweep time`),r(l,n,`rubble`,0,32,1,`rubble`),r(l,n,`rubbleHeight`,.05,3,.01,`rubble height`),r(l,n,`rubbleRing`,0,1.4,.005,`rubble seat`);let u=t.addFolder(`Obsidian & sub-surface veins`);r(u,n,`veinScale`,.1,8,.05,`vein scale`),r(u,n,`veinWidth`,.005,.4,.001,`vein width`),r(u,n,`veinBranches`,.05,2,.01,`branch detail`),r(u,n,`veinDepth`,0,1.2,.005,`sub-surface depth`),r(u,n,`veinGlow`,0,10,.05,`vein glow`),r(u,n,`veinFlow`,0,1,.01,`melt crawl`),r(u,n,`veinFlowSpeed`,0,5,.01,`crawl speed`),r(u,n,`veinFlash`,0,8,.05,`flash gain`),r(u,n,`flashSpeed`,0,20,.05,`flash climb, m/s`),r(u,n,`flashWidth`,.05,5,.05,`flash width`),r(u,n,`glassRough`,.02,1,.01,`roughness`),r(u,n,`facetTint`,0,1.5,.01,`facet break-up`),r(u,n,`cavity`,0,1,.01,`cavity`),r(u,n,`rimLight`,0,3,.01,`rim heat`),r(u,n,`envIntensity`,0,3,.01,`reflections`),r(u,n,`obsidianGlow`,0,4,.01,`glow`),u.addColor(n,`colorObsidian`).name(`glass`),u.addColor(n,`colorObsidianChar`).name(`char`),u.addColor(n,`colorVein`).name(`vein`),u.addColor(n,`colorVeinCore`).name(`vein core`);let d=t.addFolder(`The floor`);r(d,n,`fieldPlates`,.1,6,.01,`plates / metre`),r(d,n,`fieldRadial`,0,1,.01,`radial shattering`),r(d,n,`fieldWarp`,0,2,.01,`domain warp`),r(d,n,`fieldSeam`,.005,.4,.001,`seam width`),r(d,n,`fieldSeamGlow`,0,10,.05,`seam glow`),r(d,n,`fieldCrust`,0,1,.01,`crust opacity`),r(d,n,`fieldRelief`,0,3,.01,`plate relief`),r(d,n,`fieldHeat`,0,4,.01,`melt heat`),r(d,n,`fieldHeatFalloff`,.1,5,.05,`heat falloff`),r(d,n,`fieldCool`,0,1,.01,`cooling over life`),r(d,n,`fieldFlow`,-3,3,.01,`melt crawl`),r(d,n,`fieldEmber`,0,3,.01,`seam flecks`),r(d,n,`fieldEmberScale`,.5,14,.1,`fleck scale`),r(d,n,`fieldBoundary`,.01,1.5,.005,`boundary band`),r(d,n,`fieldBoundaryGlow`,0,8,.05,`band glow`),r(d,n,`fieldCore`,0,5,.01,`centre pool`),r(d,n,`fieldCoreSize`,.02,1,.005,`pool size`),r(d,n,`fieldRings`,0,10,.05,`pressure rings`),r(d,n,`fieldRingSpeed`,-5,5,.01,`ring speed`),r(d,n,`fieldOpacity`,0,2,.01,`opacity`),r(d,n,`fieldHeight`,.005,.3,.002,`hover height`),d.addColor(n,`colorCrust`).name(`crust`),d.addColor(n,`colorPlate`).name(`plate`),d.addColor(n,`colorMagma`).name(`magma`),d.addColor(n,`colorMagmaHot`).name(`magma core`),d.addColor(n,`colorFieldEdge`).name(`band & pool`);let f=t.addFolder(`The core flare`);r(f,n,`flareSize`,.2,14,.05,`size`),r(f,n,`flareHeight`,0,8,.01,`height off the floor`),r(f,n,`flareBase`,0,3,.01,`standing brightness`),r(f,n,`flareCore`,0,6,.01,`core`),r(f,n,`flareStreak`,0,5,.01,`streak length`),r(f,n,`flareStreakWidth`,.005,.4,.001,`streak width`),r(f,n,`flareSpikes`,2,16,1,`starburst points`),r(f,n,`flareSpikeGain`,0,3,.01,`starburst gain`),r(f,n,`flareSpikeSharp`,2,80,.5,`starburst sharpness`),r(f,n,`flareGhosts`,0,2,.01,`ghosts`),r(f,n,`flareSpin`,-1,1,.005,`spin`),r(f,n,`shockWidth`,.005,.4,.001,`shock ring width`),r(f,n,`shockSpeed`,.2,10,.05,`shock ring speed`),r(f,n,`flareOpacity`,0,2,.01,`opacity`),f.addColor(n,`colorFlareCore`).name(`core`),f.addColor(n,`colorFlareStreak`).name(`streak`),f.addColor(n,`colorFlareGhost`).name(`ghosts`);let p=t.addFolder(`Heat haze`);r(p,n,`hazeStrength`,0,4,.01,`strength`),r(p,n,`hazeScale`,.1,8,.05,`scale`),r(p,n,`hazeSpeed`,0,6,.01,`rise speed`),r(p,n,`hazeHeight`,.1,3,.01,`height, × the wall`),r(p,n,`hazeWidth`,.1,3,.01,`width, × footprint`),r(p,n,`hazeFalloff`,.1,4,.01,`falloff`);let m=t.addFolder(`Embers & ash`);r(m,n,`emberRate`,0,1200,1,`ember rate`),r(m,n,`emberSize`,.005,.5,.005,`ember size`),r(m,n,`emberSpeed`,0,25,.1,`ember speed`),r(m,n,`emberLifetime`,.1,8,.05,`ember lifetime`),r(m,n,`emberRise`,-5,20,.1,`lift`),r(m,n,`emberTurbulence`,0,4,.01,`swirl`),r(m,n,`emberInset`,0,.95,.01,`pick-up inset`),e.gradient(m,n,`colorEmber`,`Ember colour`),r(m,n,`fleckRate`,0,300,1,`fleck rate`),r(m,n,`fleckSize`,.005,.4,.005,`fleck size`),r(m,n,`fleckSpeed`,0,25,.1,`fleck speed`),r(m,n,`fleckLifetime`,.1,6,.05,`fleck lifetime`),r(m,n,`fleckGravity`,-40,5,.1,`fleck gravity`),e.gradient(m,n,`colorFleck`,`Fleck colour`);let h=t.addFolder(`Gore & smoke`);r(h,n,`goreRate`,0,400,1,`gore rate`),r(h,n,`goreSize`,.005,.6,.005,`droplet size`),r(h,n,`goreSpeed`,0,30,.1,`droplet speed`),r(h,n,`goreLifetime`,.1,5,.05,`droplet lifetime`),r(h,n,`goreGravity`,-50,0,.1,`gravity`),r(h,n,`goreOpacity`,0,1.5,.01,`opacity`),e.gradient(h,n,`colorGore`,`Gore colour`),r(h,n,`smokeRate`,0,500,1,`smoke rate`),r(h,n,`smokeSize`,.05,4,.01,`smoke size`),r(h,n,`smokeSpeed`,0,8,.05,`smoke speed`),r(h,n,`smokeLifetime`,.2,8,.05,`smoke lifetime`),r(h,n,`smokeOpacity`,0,1,.005,`smoke opacity`),r(h,n,`smokeRise`,-2,4,.01,`smoke rise`),e.gradient(h,n,`colorSmoke`,`Smoke colour`);let g=t.addFolder(`Marks on the ground`);r(g,n,`scorchRadius`,.05,10,.05,`scorch radius`),r(g,n,`scorchLife`,.5,20,.1,`scorch lifetime`),r(g,n,`scorchIntensity`,0,2,.01,`scorch intensity`),r(g,n,`splatRate`,0,30,.1,`gore marks / sec`),r(g,n,`splatRadius`,.05,4,.05,`mark radius`),r(g,n,`splatLife`,.2,15,.1,`mark lifetime`),r(g,n,`splatIntensity`,0,2,.01,`mark intensity`),r(g,n,`trailRate`,.05,8,.05,`surge marks / metre`),r(g,n,`shockRadius`,.5,25,.1,`seal ring radius`),r(g,n,`ringRate`,0,12,.1,`dust rings / sec`),g.addColor(n,`colorScorch`).name(`scorch`),g.addColor(n,`colorSplat`).name(`gore mark`),g.addColor(n,`colorSplatEdge`).name(`mark edge`),g.addColor(n,`colorShockA`).name(`shockwave ring`),g.addColor(n,`colorShockB`).name(`shockwave crest`);let _=t.addFolder(`Throw, seal & hold`);r(_,n,`handHeight`,0,3,.01,`hand height`),r(_,n,`handForward`,-1,3,.01,`hand forward`),r(_,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(_,n,`muzzleSize`,.05,6,.05,`muzzle size`),r(_,n,`muzzleIntensity`,0,5,.01,`muzzle intensity`),r(_,n,`castFlash`,0,2,.01,`flash on release`),r(_,n,`burstSize`,.2,14,.05,`seal shell size`),r(_,n,`burstIntensity`,0,5,.01,`seal shell intensity`),r(_,n,`sealEmbers`,0,900,1,`seal embers`),r(_,n,`sealGore`,0,600,1,`seal gore`),r(_,n,`sealFlecks`,0,400,1,`seal flecks`),r(_,n,`sealShake`,0,3,.01,`seal shake`),r(_,n,`shakeDuration`,.1,4,.01,`shake duration`),r(_,n,`sealFlash`,0,2,.01,`seal flash`),r(_,n,`holdShake`,0,.5,.005,`hold rumble`),r(_,n,`rumble`,0,.5,.005,`surge rumble`),_.addColor(n,`colorBurstA`).name(`shell inner`),_.addColor(n,`colorBurstB`).name(`shell mid`),_.addColor(n,`colorBurstC`).name(`shell core`),_.addColor(n,`colorCastFlash`).name(`release flash`),_.addColor(n,`colorFlash`).name(`seal flash`);let v=t.addFolder(`Dynamic light`);r(v,n,`lightIntensity`,0,120,.5,`light intensity`),r(v,n,`lightRadius`,.5,50,.1,`light radius`),r(v,n,`lightHeight`,0,1,.01,`height up the wall`),r(v,n,`lightBeat`,0,1,.01,`owned by the beat`),v.addColor(n,`lightColor`).name(`light colour`),this.wardFolder=t}_buildAcid(){let t=this.gui.addFolder(`☣  Caustic Bloom`),n=w.acid,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,.5,14,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,300,1,`corrosion speed`),r(i,n,`bloomTime`,.02,2,.01,`bloom time`),r(i,n,`lifetime`,.2,16,.05,`hold time`),r(i,n,`fadeTime`,.05,5,.01,`go-inert time`),r(i,n,`cooldown`,0,8,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The boil`);r(a,n,`boilRate`,.05,8,.05,`envelope speed`),r(a,n,`boilSharp`,.2,8,.05,`surge sharpness`),r(a,n,`boilDepth`,0,2,.01,`modulation depth`),r(a,n,`boilThreshold`,.05,.98,.01,`vent threshold`),r(a,n,`goutBubbles`,0,300,1,`bubbles / vent`),r(a,n,`goutMotes`,0,500,1,`motes / vent`),r(a,n,`goutLift`,.2,5,.05,`vent lift`),r(a,n,`goutRing`,0,2,.01,`ring brightness`),r(a,n,`goutShake`,0,.6,.005,`camera knock`);let o=t.addFolder(`The acid pool`);r(o,n,`poolPlates`,.1,6,.01,`plates / metre`),r(o,n,`poolCraze`,0,1.5,.01,`fine crazing`),r(o,n,`poolWarp`,0,2,.01,`domain warp`),r(o,n,`poolSeam`,.005,.4,.001,`channel width`),r(o,n,`poolSeamGlow`,0,10,.05,`channel glow`),r(o,n,`poolCrust`,0,1,.01,`crust opacity`),r(o,n,`poolRelief`,0,3,.01,`plate relief`),r(o,n,`poolSheen`,0,4,.01,`wet sheen`),r(o,n,`poolGloss`,0,1,.01,`gloss tightness`),r(o,n,`poolEtch`,0,2,.01,`edge chew`),r(o,n,`poolEtchScale`,.1,8,.05,`chew scale`),r(o,n,`poolPits`,0,1,.01,`plates eaten through`),r(o,n,`poolPitScale`,.1,8,.05,`pits / metre`),r(o,n,`poolBoilRate`,0,4,.01,`surface bubbles`),r(o,n,`poolHeat`,0,4,.01,`acid brightness`),r(o,n,`poolHeatFalloff`,.1,5,.05,`brightness falloff`),r(o,n,`poolSpend`,0,1,.01,`spent over life`),r(o,n,`poolFlow`,-3,3,.01,`channel crawl`),r(o,n,`poolCaustic`,0,3,.01,`caustics`),r(o,n,`poolCausticScale`,.1,8,.05,`caustic scale`),r(o,n,`poolBoundary`,.01,1.5,.005,`boundary band`),r(o,n,`poolBoundaryGlow`,0,8,.05,`band glow`),r(o,n,`poolCore`,0,5,.01,`centre pool`),r(o,n,`poolCoreSize`,.02,1,.005,`pool size`),r(o,n,`poolRings`,0,10,.05,`pressure rings`),r(o,n,`poolRingSpeed`,-5,5,.01,`ring speed`),r(o,n,`poolOpacity`,0,2,.01,`opacity`),r(o,n,`poolHeight`,.005,.3,.002,`hover height`),o.addColor(n,`colorSludge`).name(`sludge`),o.addColor(n,`colorPlate`).name(`plate`),o.addColor(n,`colorAcid`).name(`acid`),o.addColor(n,`colorAcidHot`).name(`acid core`),o.addColor(n,`colorPoolEdge`).name(`band & pool`);let s=t.addFolder(`The toxic mist`);r(s,n,`mistSteps`,6,64,1,`mist steps (cost)`),r(s,n,`mistHeight`,.5,16,.05,`column height`),r(s,n,`riseCurve`,.2,4,.01,`rise curve`),r(s,n,`mistDensity`,0,6,.01,`density`),r(s,n,`mistAbsorb`,.05,6,.01,`absorption`),r(s,n,`mistScale`,.05,2,.005,`features / metre`),r(s,n,`mistDetail`,.2,6,.05,`filament scale`),r(s,n,`mistFilament`,0,1,.01,`filaments vs billows`),r(s,n,`mistThreshold`,0,.9,.01,`carve threshold`),r(s,n,`mistRise`,-3,3,.01,`climb speed`),r(s,n,`mistStretch`,.05,1.5,.01,`vertical stretch`),r(s,n,`mistTwist`,-6,6,.05,`vortex twist`),r(s,n,`mistSpin`,-1,1,.005,`column spin`),r(s,n,`mistEdge`,0,1,.01,`wall softness`),r(s,n,`mistFlare`,-.4,1.5,.01,`chimney flare`),r(s,n,`mistFalloff`,.1,5,.01,`thinning with height`),r(s,n,`mistSkirt`,0,1,.01,`spill past the edge`),r(s,n,`mistLobe`,0,1,.01,`wall wander`),r(s,n,`mistTear`,0,.6,.005,`crown tearing`),r(s,n,`mistGroundGlow`,0,6,.01,`lit from the pool`),r(s,n,`mistGroundFalloff`,.05,3,.01,`that light falloff`),r(s,n,`mistShadow`,0,8,.05,`self-shadow`),r(s,n,`mistShadowStep`,.05,4,.05,`shadow tap, metres`),r(s,n,`mistAmbient`,0,1,.005,`ambient`),r(s,n,`mistSaturate`,0,5,.01,`deepening with density`),r(s,n,`mistOpacity`,0,2,.01,`opacity`),r(s,n,`mistGlow`,0,4,.01,`glow`),s.addColor(n,`colorMistDeep`).name(`thick gas`),s.addColor(n,`colorMistBody`).name(`body`),s.addColor(n,`colorMistEdge`).name(`thin gas`),s.addColor(n,`colorMistLight`).name(`sunlight through`);let c=t.addFolder(`The base ring`);r(c,n,`ringInset`,-1,1.5,.005,`stand-off`),r(c,n,`ringHeight`,.005,.3,.002,`hover height`),r(c,n,`ringWidth`,.005,.5,.001,`core width`),r(c,n,`ringCore`,0,8,.01,`core brightness`),r(c,n,`ringHalo`,0,4,.01,`halo`),r(c,n,`ringHaloWidth`,.02,3,.01,`halo width`),r(c,n,`ringSpill`,0,1.5,.01,`inward spill`),r(c,n,`ringWobble`,0,.25,.001,`radius wander`),r(c,n,`ringWobbleScale`,.2,10,.05,`wander scale`),r(c,n,`ringChevrons`,0,120,1,`chevrons`),r(c,n,`ringChevronDepth`,0,1,.01,`chevron depth`),r(c,n,`ringScroll`,-1,1,.005,`chevron scroll`),r(c,n,`ringSweep`,0,4,.01,`read head`),r(c,n,`ringSweepSpeed`,-2,2,.005,`head speed`),r(c,n,`ringSweepWidth`,.01,.6,.005,`head width`),r(c,n,`ringTicks`,0,24,1,`compass ticks`),r(c,n,`ringOpacity`,0,2,.01,`opacity`),r(c,n,`ringGlow`,0,6,.01,`glow`),r(c,n,`collarHeight`,0,3,.01,`collar height`),r(c,n,`collarGain`,0,5,.01,`collar gain`),r(c,n,`collarFalloff`,.2,6,.01,`collar falloff`),r(c,n,`collarFresnel`,.2,6,.05,`collar rim`),r(c,n,`collarStreaks`,2,90,1,`collar streaks`),r(c,n,`collarStreakDepth`,0,1,.01,`streak depth`),r(c,n,`collarStreakSpeed`,-4,4,.01,`streak speed`),r(c,n,`collarSoftFade`,.02,3,.01,`soft intersection`),r(c,n,`collarOpacity`,0,2,.01,`collar opacity`),c.addColor(n,`colorRing`).name(`ring`),c.addColor(n,`colorRingCore`).name(`ring core`);let l=t.addFolder(`Corrosive shimmer`);r(l,n,`fumeStrength`,0,4,.01,`strength`),r(l,n,`fumeScale`,.1,8,.05,`scale`),r(l,n,`fumeSpeed`,0,6,.01,`rise speed`),r(l,n,`fumeSwirl`,-2,2,.01,`roll with height`),r(l,n,`fumeHeight`,.1,3,.01,`height, × the column`),r(l,n,`fumeWidth`,.1,3,.01,`width, × footprint`),r(l,n,`fumeFalloff`,.1,4,.01,`falloff`);let u=t.addFolder(`Bubbles & motes`);r(u,n,`bubbleRate`,0,300,1,`bubble rate`),r(u,n,`bubbleSize`,.01,1.2,.005,`bubble size`),r(u,n,`bubbleSpeed`,0,15,.05,`bubble speed`),r(u,n,`bubbleLifetime`,.1,8,.05,`bubble lifetime`),r(u,n,`bubbleRise`,-5,12,.05,`buoyancy`),r(u,n,`bubbleTurbulence`,0,3,.01,`wander`),r(u,n,`bubbleGrow`,.5,5,.05,`growth before bursting`),r(u,n,`bubbleInset`,0,.95,.01,`pick-up inset`),r(u,n,`bubbleOpacity`,0,1.5,.01,`bubble opacity`),e.gradient(u,n,`colorBubble`,`Bubble colour`),r(u,n,`moteRate`,0,900,1,`mote rate`),r(u,n,`moteSize`,.005,.4,.005,`mote size`),r(u,n,`moteSpeed`,0,20,.1,`mote speed`),r(u,n,`moteLifetime`,.1,6,.05,`mote lifetime`),r(u,n,`moteRise`,-5,15,.1,`lift`),r(u,n,`moteTurbulence`,0,4,.01,`swirl`),e.gradient(u,n,`colorMote`,`Mote colour`);let d=t.addFolder(`Fog & splatter`);r(d,n,`fogRate`,0,400,1,`fog rate`),r(d,n,`fogSize`,.05,4,.01,`fog size`),r(d,n,`fogSpeed`,0,8,.05,`fog speed`),r(d,n,`fogLifetime`,.2,8,.05,`fog lifetime`),r(d,n,`fogOpacity`,0,1,.005,`fog opacity`),r(d,n,`fogRise`,-2,4,.01,`fog rise`),r(d,n,`fogSpread`,0,3,.01,`outward push`),e.gradient(d,n,`colorFog`,`Fog colour`),r(d,n,`splashRate`,0,200,1,`splatter rate`),r(d,n,`splashSize`,.005,.5,.005,`droplet size`),r(d,n,`splashSpeed`,0,25,.1,`droplet speed`),r(d,n,`splashLifetime`,.1,5,.05,`droplet lifetime`),r(d,n,`splashGravity`,-50,0,.1,`gravity`),r(d,n,`splashOpacity`,0,1.5,.01,`opacity`),e.gradient(d,n,`colorSplash`,`Splatter colour`);let f=t.addFolder(`Marks on the ground`);r(f,n,`etchRadius`,.05,10,.05,`etch radius`),r(f,n,`etchLife`,.5,20,.1,`etch lifetime`),r(f,n,`etchIntensity`,0,2,.01,`etch intensity`),r(f,n,`stainRate`,0,30,.1,`stains / sec`),r(f,n,`stainRadius`,.05,4,.05,`stain radius`),r(f,n,`stainLife`,.2,15,.1,`stain lifetime`),r(f,n,`stainIntensity`,0,2,.01,`stain intensity`),r(f,n,`trailRate`,.05,8,.05,`creep marks / metre`),r(f,n,`shockRadius`,.5,25,.1,`bloom ring radius`),r(f,n,`ringRate`,0,12,.1,`vapour rings / sec`),f.addColor(n,`colorEtch`).name(`etch`),f.addColor(n,`colorStain`).name(`stain`),f.addColor(n,`colorStainEdge`).name(`stain edge`),f.addColor(n,`colorShockA`).name(`shockwave ring`),f.addColor(n,`colorShockB`).name(`shockwave crest`);let p=t.addFolder(`What it dissolves`),m=n.melt;p.add(m,`enabled`).name(`dissolves bodies`),r(p,m,`reach`,.2,3,.01,`eats within, x footprint`),r(p,m,`onset`,0,4,.01,`flesh goes after`),r(p,m,`rate`,.05,6,.01,`body eaten / second`),r(p,m,`boil`,0,1,.01,`owned by the boil`),r(p,m,`stain`,.1,8,.05,`green takes over / second`),r(p,m,`impulse`,0,20,.1,`blow, outward`),r(p,m,`lift`,0,12,.1,`blow, upward`),r(p,m,`spin`,0,4,.01,`blow, torque`),r(p,m.look,`rimEmissive`,0,8,.05,`corroded rim glow`),r(p,m.look,`edgeEmissive`,0,16,.05,`corroded burn glow`),r(p,m.look,`edgeWidth`,.005,.4,.005,`corroded burn width`),p.addColor(m.look,`color`).name(`corroded flesh`),p.addColor(m.look,`rimColor`).name(`corroded rim`),p.addColor(m.look,`edgeColor`).name(`corroded burn`);let h=t.addFolder(`Throw, bloom & hold`);r(h,n,`handHeight`,0,3,.01,`hand height`),r(h,n,`handForward`,-1,3,.01,`hand forward`),r(h,n,`handSide`,-1.5,1.5,.01,`hand lateral`),r(h,n,`muzzleSize`,.05,6,.05,`muzzle size`),r(h,n,`muzzleIntensity`,0,5,.01,`muzzle intensity`),r(h,n,`castFlash`,0,2,.01,`flash on release`),r(h,n,`burstSize`,.2,14,.05,`bloom shell size`),r(h,n,`burstIntensity`,0,5,.01,`bloom shell intensity`),r(h,n,`bloomBubbles`,0,600,1,`bloom bubbles`),r(h,n,`bloomMotes`,0,900,1,`bloom motes`),r(h,n,`bloomSplash`,0,600,1,`bloom splatter`),r(h,n,`bloomShake`,0,3,.01,`bloom shake`),r(h,n,`shakeDuration`,.1,4,.01,`shake duration`),r(h,n,`bloomFlash`,0,2,.01,`bloom flash`),r(h,n,`holdShake`,0,.5,.005,`hold rumble`),r(h,n,`rumble`,0,.5,.005,`creep rumble`),h.addColor(n,`colorBurstA`).name(`shell inner`),h.addColor(n,`colorBurstB`).name(`shell mid`),h.addColor(n,`colorBurstC`).name(`shell core`),h.addColor(n,`colorCastFlash`).name(`release flash`),h.addColor(n,`colorFlash`).name(`bloom flash`);let g=t.addFolder(`Dynamic light`);r(g,n,`lightIntensity`,0,120,.5,`light intensity`),r(g,n,`lightRadius`,.5,50,.1,`light radius`),r(g,n,`lightHeight`,0,1,.01,`height up the column`),r(g,n,`lightBoil`,0,1,.01,`owned by the boil`),g.addColor(n,`lightColor`).name(`light colour`),this.acidFolder=t}_buildGrowth(){let t=this.gui.addFolder(`❦  Arborist’s Growth`),n=w.growth,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,1,12,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,300,1,`seed speed`),r(i,n,`lifetime`,.5,20,.05,`hold time`),r(i,n,`fadeTime`,.1,8,.01,`wither time`),r(i,n,`cooldown`,0,10,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The sequence`);r(a,n,`sigilTime`,.05,2,.01,`sigil opens over`),r(a,n,`vineDelay`,0,2,.01,`tendrils start at`),r(a,n,`vineTime`,.1,4,.01,`tendrils climb over`),r(a,n,`vineStagger`,0,.85,.01,`stem-to-stem lag`),r(a,n,`bloomDelay`,0,4,.01,`bud lifts at`),r(a,n,`bloomTime`,.1,4,.01,`bloom opens over`),r(a,n,`fireDelay`,0,3,.01,`first lance after`),r(a,n,`pulseRate`,.05,6,.01,`breath speed`),r(a,n,`pulseDepth`,0,2,.01,`breath depth`);let o=t.addFolder(`1 · The nature sigil`);r(o,n,`sigilRailWidth`,.005,.2,.001,`rail width (m)`),r(o,n,`sigilRailOuter`,.4,1.4,.005,`outer rail`),r(o,n,`sigilRailInner`,.2,1.2,.005,`inner rail`),r(o,n,`sigilRailHub`,.02,.6,.005,`hub`),r(o,n,`sigilRailGlow`,0,6,.01,`rail glow`),r(o,n,`sigilSpin`,-.2,.2,.001,`ring spin`),r(o,n,`sigilRunes`,6,120,1,`runes`),r(o,n,`sigilRuneBand`,.05,1.2,.005,`band height (m)`),r(o,n,`sigilRuneSeat`,.3,1.3,.005,`band seat`),r(o,n,`sigilRuneWeight`,.01,.2,.001,`stroke weight`),r(o,n,`sigilRuneStrokes`,0,1,.01,`strokes kept`),r(o,n,`sigilRuneSweep`,0,4,.01,`read head`),r(o,n,`sigilRuneSweepSpeed`,-1,1,.005,`head speed`),r(o,n,`sigilRuneSweepWidth`,.01,.5,.005,`head width`),r(o,n,`sigilRuneFlicker`,0,1,.01,`glyph flicker`),r(o,n,`sigilRuneGlow`,0,6,.01,`rune glow`),r(o,n,`sigilTicks`,0,3,.01,`graduations`),r(o,n,`sigilTickCount`,4,240,1,`tick count`),r(o,n,`sigilTickWidth`,.02,1,.01,`tick width`),r(o,n,`sigilTickLength`,.005,.3,.005,`tick length`),r(o,n,`sigilStar`,0,4,.01,`inscribed star`),r(o,n,`sigilStarRadius`,.1,1.2,.005,`star radius`),r(o,n,`sigilStarWidth`,.005,.15,.001,`star width (m)`),r(o,n,`sigilStarSpin`,-.2,.2,.001,`star spin`),r(o,n,`sigilFiligree`,0,3,.01,`vine filigree`),r(o,n,`sigilFiligreeSeat`,.1,1.1,.005,`filigree seat`),r(o,n,`sigilFiligreeAmp`,0,.4,.005,`how far it wanders`),r(o,n,`sigilFiligreeLobes`,2,24,1,`lobes`),r(o,n,`sigilFiligreeWidth`,.004,.1,.001,`filigree width (m)`),r(o,n,`sigilFiligreeSpin`,-.2,.2,.001,`filigree spin`),r(o,n,`sigilPool`,0,2,.01,`inner wash`),r(o,n,`sigilPoolFalloff`,.2,6,.05,`wash falloff`),r(o,n,`sigilGrain`,0,2,.01,`wash grain`),r(o,n,`sigilGrainScale`,.2,10,.05,`grain scale`),r(o,n,`sigilOpacity`,0,2,.01,`opacity`),r(o,n,`sigilGlow`,0,3,.01,`glow`),r(o,n,`sigilHeight`,.005,.2,.002,`hover height`),o.addColor(n,`colorSigil`).name(`lines`),o.addColor(n,`colorSigilCore`).name(`line core`),o.addColor(n,`colorRune`).name(`runes`),o.addColor(n,`colorSigilPool`).name(`inner wash`),o.addColor(n,`colorFront`).name(`growth front`);let s=t.addFolder(`2 · The tendrils`);r(s,n,`vines`,1,18,1,`tendrils (cost)`),r(s,n,`vineSeat`,.1,1.3,.005,`where they are planted`),r(s,n,`vineSpread`,0,3,.01,`bearing scatter`),r(s,n,`vineHeight`,.5,10,.05,`height (m)`),r(s,n,`vineHeightJitter`,0,1.5,.01,`height scatter`),r(s,n,`vineRise`,.2,3,.01,`rise curve`),r(s,n,`vineBelly`,-.5,1.5,.01,`waist bow`),r(s,n,`vineLean`,0,1.5,.01,`tip lean in`),r(s,n,`vineTwist`,-2,2,.01,`turns climbing`),r(s,n,`vineCurlAt`,.1,1,.01,`tip curls from`),r(s,n,`vineCurlTurns`,0,3,.01,`curl turns`),r(s,n,`vineCurlPinch`,.05,1.5,.01,`curl pinch`),r(s,n,`vineCurlLift`,-.3,.6,.005,`curl lift`),r(s,n,`vineWander`,0,2,.01,`wander (m)`),r(s,n,`vineWanderScale`,.2,8,.05,`wander scale`),r(s,n,`vineSway`,0,.5,.005,`live sway (m)`),r(s,n,`vineSwaySpeed`,0,4,.01,`sway speed`),r(s,n,`vineThick`,.01,.4,.002,`stem radius (m)`),r(s,n,`vineTaper`,.02,1,.01,`tip taper`),r(s,n,`vineKnots`,0,1,.01,`knots`),r(s,n,`vineKnotScale`,1,30,.5,`knot scale`);let c=s.addFolder(`The bark`);r(c,n,`barkScale`,.5,20,.1,`grain / metre`),r(c,n,`barkContrast`,.2,4,.01,`grain contrast`),r(c,n,`barkFibre`,0,2,.01,`fibres`),r(c,n,`barkFibreBands`,.5,12,.1,`fibres around`),r(c,n,`barkFibreScale`,2,80,.5,`fibres along`),r(c,n,`barkRoughness`,.05,1,.01,`roughness`),r(c,n,`barkEnv`,0,2,.01,`env (IBL)`),r(c,n,`seamWidth`,.01,.4,.005,`seam width`),r(c,n,`seamBands`,.5,10,.05,`seams around`),r(c,n,`seamScale`,.5,20,.1,`seams along`),r(c,n,`seamFlow`,-2,2,.01,`seam crawl`),r(c,n,`seamGlow`,0,8,.01,`seam glow`),r(c,n,`sapPulse`,0,6,.01,`sap pulse`),r(c,n,`sapSpeed`,0,3,.01,`sap speed`),r(c,n,`sapWidth`,.01,.6,.005,`sap width`),r(c,n,`frontGlow`,0,12,.05,`growing tip`),r(c,n,`frontWidth`,.01,.4,.005,`tip width`),r(c,n,`vineRim`,0,3,.01,`rim light`),r(c,n,`vineRimPower`,.2,8,.05,`rim falloff`),r(c,n,`vineGlow`,0,3,.01,`glow`),r(c,n,`witherRise`,0,1,.01,`wither follows height`),r(c,n,`witherScale`,.2,12,.05,`wither scale`),r(c,n,`witherEdge`,.01,.6,.005,`wither edge`),r(c,n,`witherEdgeGlow`,0,12,.05,`wither edge glow`),c.addColor(n,`colorBark`).name(`bark`),c.addColor(n,`colorBarkLight`).name(`bark light`),c.addColor(n,`colorSeam`).name(`seam`),c.addColor(n,`colorSeamCore`).name(`seam core`),c.addColor(n,`colorWither`).name(`wither ember`);let l=t.addFolder(`3 · The foliage`);r(l,n,`leaves`,0,340,1,`leaves (cost)`),r(l,n,`leafStart`,0,1,.01,`first leaf at`),r(l,n,`leafEnd`,0,1,.01,`last leaf at`),r(l,n,`leafSize`,.05,1.5,.005,`length (m)`),r(l,n,`leafSizeJitter`,0,1.5,.01,`size scatter`),r(l,n,`leafAspect`,.1,1.2,.01,`width / length`),r(l,n,`leafBias`,.2,2,.01,`widest point`),r(l,n,`leafPoint`,.2,2,.01,`how pointed`),r(l,n,`leafPitch`,-1.5,1.5,.01,`stalk pitch`),r(l,n,`leafPitchJitter`,0,3,.01,`pitch scatter`),r(l,n,`leafDroop`,0,1.5,.01,`droop`),r(l,n,`leafCup`,-.6,.6,.01,`cup`),r(l,n,`leafOpen`,.01,.5,.005,`unfurl window`),r(l,n,`leafFlutter`,0,.6,.005,`flutter`),r(l,n,`leafFlutterSpeed`,0,6,.01,`flutter speed`),r(l,n,`leafVeins`,1,20,1,`laterals`),r(l,n,`leafVeinWidth`,.01,.4,.005,`lateral width`),r(l,n,`leafVeinSkew`,0,2,.01,`lateral skew`),r(l,n,`leafRibWidth`,.01,.4,.005,`midrib width`),r(l,n,`leafVeinGlow`,0,6,.01,`vein glow`),r(l,n,`leafTranslucency`,0,4,.01,`light through it`),r(l,n,`leafSheen`,0,2,.01,`cuticle sheen`),r(l,n,`leafMottle`,0,1.5,.01,`mottle`),r(l,n,`leafRoughness`,.05,1,.01,`roughness`),r(l,n,`leafEnv`,0,2,.01,`env (IBL)`),r(l,n,`leafGlow`,0,3,.01,`glow`),l.addColor(n,`colorLeaf`).name(`blade`),l.addColor(n,`colorLeafTip`).name(`tip`),l.addColor(n,`colorLeafDeep`).name(`base`),l.addColor(n,`colorLeafVein`).name(`veins`);let u=t.addFolder(`4 · The arcane bloom`);r(u,n,`bloomHeight`,.5,10,.05,`height (m)`),r(u,n,`bloomRise`,0,4,.05,`rise while opening`),r(u,n,`bloomScale`,.2,4,.01,`size`),r(u,n,`bloomSpin`,-.1,.1,.001,`whorl spin`),r(u,n,`bloomBob`,0,.4,.005,`breathing (m)`),r(u,n,`bloomBobSpeed`,0,3,.01,`breathing speed`),r(u,n,`bloomStand`,0,1,.01,`standing (0 flat)`),r(u,n,`bloomAimPitch`,0,1,.01,`tip onto target`),r(u,n,`bloomTurnRate`,.5,20,.1,`turn rate (rad/s)`);let d=u.addFolder(`The whorls`);r(d,n,`whorlOuter`,1,16,1,`outer petals`),r(d,n,`whorlMid`,1,14,1,`middle petals`),r(d,n,`whorlInner`,1,12,1,`inner petals`),r(d,n,`petalLengthOuter`,.1,2,.01,`outer length`),r(d,n,`petalLengthMid`,.1,2,.01,`middle length`),r(d,n,`petalLengthInner`,.1,2,.01,`inner length`),r(d,n,`petalPitchOuter`,0,2.4,.01,`outer pitch`),r(d,n,`petalPitchMid`,0,2.4,.01,`middle pitch`),r(d,n,`petalPitchInner`,0,2.4,.01,`inner pitch`),r(d,n,`petalCurveOuter`,-1.5,1.5,.01,`outer curve`),r(d,n,`petalCurveMid`,-1.5,1.5,.01,`middle curve`),r(d,n,`petalCurveInner`,-1.5,1.5,.01,`inner curve`),r(d,n,`petalWidthOuter`,.05,1,.01,`outer width`),r(d,n,`petalWidthMid`,.05,1,.01,`middle width`),r(d,n,`petalWidthInner`,.05,1,.01,`inner width`),r(d,n,`petalLiftOuter`,-.5,.5,.005,`outer seat`),r(d,n,`petalLiftMid`,-.5,.5,.005,`middle seat`),r(d,n,`petalLiftInner`,-.5,.5,.005,`inner seat`),r(d,n,`petalRoll`,0,1.6,.01,`whorl offset`),r(d,n,`petalPitchClosed`,0,1,.01,`bud pitch`),r(d,n,`petalBudLength`,.05,1,.01,`bud length`),r(d,n,`petalOpenStagger`,0,.6,.01,`whorl-to-whorl lag`),r(d,n,`petalWidthBias`,.2,2,.01,`widest point`),r(d,n,`petalWidthPoint`,.2,2,.01,`how pointed`),r(d,n,`petalCup`,-.6,.8,.01,`cup`),r(d,n,`petalTwist`,-1,1,.01,`spine twist`),r(d,n,`petalJitter`,0,.6,.01,`angular scatter`);let f=u.addFolder(`The petals`);r(f,n,`petalMargin`,0,.8,.01,`pale margin`),r(f,n,`petalMarginGlow`,0,4,.01,`margin glow`),r(f,n,`petalVeins`,1,20,1,`laterals`),r(f,n,`petalVeinWidth`,.01,.4,.005,`lateral width`),r(f,n,`petalVeinSkew`,0,2,.01,`lateral skew`),r(f,n,`petalRibWidth`,.01,.3,.005,`midrib width`),r(f,n,`petalVeinGlow`,0,6,.01,`vein glow`),r(f,n,`petalTipGlow`,0,4,.01,`tip glow`),r(f,n,`petalChargeGain`,0,6,.01,`tips on charge`),r(f,n,`petalTranslucency`,0,4,.01,`light through it`),r(f,n,`petalRim`,0,3,.01,`rim light`),r(f,n,`petalRimPower`,.2,8,.05,`rim falloff`),r(f,n,`petalShimmer`,0,3,.01,`chrono shimmer`),r(f,n,`petalShimmerScale`,.1,6,.05,`shimmer scale`),r(f,n,`petalShimmerSpeed`,-3,3,.01,`shimmer speed`),r(f,n,`petalRoughness`,.05,1,.01,`roughness`),r(f,n,`petalEnv`,0,2,.01,`env (IBL)`),r(f,n,`petalGlow`,0,3,.01,`glow`),f.addColor(n,`colorPetalOuter`).name(`outer whorl`),f.addColor(n,`colorPetalMid`).name(`middle whorl`),f.addColor(n,`colorPetalInner`).name(`inner whorl`),f.addColor(n,`colorPetalBase`).name(`petal base`),f.addColor(n,`colorPetalMargin`).name(`margin`),f.addColor(n,`colorPetalVein`).name(`veins`);let p=u.addFolder(`The core & halo`);r(p,n,`coreSize`,.05,1.5,.005,`core radius`),r(p,n,`coreSeat`,-.3,1,.01,`seat up the axis`),r(p,n,`coreIntensity`,0,8,.01,`core intensity`),r(p,n,`coreChargeGain`,0,8,.01,`gain on charge`),r(p,n,`coreFill`,.1,6,.05,`axis weighting`),r(p,n,`coreRim`,0,3,.01,`rim`),r(p,n,`coreRimPower`,.2,8,.05,`rim falloff`),r(p,n,`coreBoil`,0,.6,.005,`silhouette boil`),r(p,n,`coreBoilScale`,.2,8,.05,`boil scale`),r(p,n,`coreFilament`,0,4,.01,`filaments`),r(p,n,`coreFilamentScale`,.5,12,.05,`filament scale`),r(p,n,`coreFilamentSpeed`,-3,3,.01,`filament speed`),r(p,n,`coreBudDim`,0,1,.01,`dimmed in the bud`),r(p,n,`coreSoftFade`,.05,2,.01,`soft fade`),r(p,n,`haloSize`,.2,8,.05,`halo radius`),r(p,n,`haloGlow`,0,3,.01,`halo glow`),r(p,n,`haloFalloff`,.2,8,.05,`halo falloff`),r(p,n,`haloRays`,0,3,.01,`rays`),r(p,n,`haloRayCount`,2,48,1,`ray count`),r(p,n,`haloRaySharp`,1,24,.5,`ray sharpness`),r(p,n,`haloRaySpin`,-.3,.3,.002,`ray spin`),r(p,n,`haloRingInner`,.05,1,.005,`inner dial`),r(p,n,`haloRingOuter`,.05,1,.005,`outer dial`),r(p,n,`haloRingWidth`,.002,.08,.001,`dial width`),r(p,n,`haloRingSpin`,-.3,.3,.002,`dial spin`),r(p,n,`haloTicks`,0,1,.01,`dial graduations`),r(p,n,`haloTickCount`,4,180,1,`tick count`),r(p,n,`haloTickWidth`,.05,.95,.01,`tick width`),p.addColor(n,`colorCore`).name(`core`),p.addColor(n,`colorCoreMid`).name(`core mid`),p.addColor(n,`colorCoreEdge`).name(`core edge`),p.addColor(n,`colorHalo`).name(`halo`),p.addColor(n,`colorHaloRing`).name(`dials`);let m=t.addFolder(`5 · Motes, pollen & mist`);r(m,n,`moteRate`,0,400,1,`motes / second`),r(m,n,`moteSize`,.005,.3,.001,`mote size`),r(m,n,`moteLifetime`,.2,8,.05,`mote lifetime`),r(m,n,`moteSpeed`,0,6,.01,`mote speed`),r(m,n,`moteRise`,-3,3,.01,`mote rise`),r(m,n,`moteTurbulence`,0,3,.01,`mote turbulence`),e.gradient(m,n,`colorMote`,`Mote gradient`),r(m,n,`pollenRate`,0,200,1,`pollen / second`),r(m,n,`pollenSize`,.01,.5,.005,`pollen size`),r(m,n,`pollenLifetime`,.2,12,.05,`pollen lifetime`),r(m,n,`pollenSpeed`,0,4,.01,`pollen speed`),r(m,n,`pollenRise`,-2,2,.01,`pollen rise`),e.gradient(m,n,`colorPollen`,`Pollen gradient`),r(m,n,`mistRate`,0,200,1,`mist / second`),r(m,n,`mistSize`,.1,5,.05,`mist size`),r(m,n,`mistLifetime`,.2,12,.05,`mist lifetime`),r(m,n,`mistSpeed`,0,4,.01,`mist speed`),r(m,n,`mistRise`,-2,2,.01,`mist rise`),r(m,n,`mistSpread`,0,2,.01,`mist spread`),r(m,n,`mistOpacity`,0,2,.01,`mist opacity`),e.gradient(m,n,`colorMist`,`Mist gradient`),r(m,n,`driftRate`,0,60,.5,`leaves / second`),r(m,n,`driftSize`,.02,.6,.005,`leaf size`),r(m,n,`driftLifetime`,.2,12,.05,`leaf lifetime`),r(m,n,`driftSpeed`,0,6,.01,`leaf speed`),r(m,n,`driftGravity`,-8,2,.01,`leaf gravity`),r(m,n,`driftSpin`,0,10,.05,`leaf spin`),e.gradient(m,n,`colorDrift`,`Leaf gradient`);let h=t.addFolder(`One-shot bursts`);r(h,n,`seedMotes`,0,200,1,`motes at the hand`),r(h,n,`creepRate`,0,200,1,`motes off the seed`),r(h,n,`trailRate`,.2,12,.05,`marks / metre`),r(h,n,`rootMotes`,0,600,1,`motes as it roots`),r(h,n,`rootLeaves`,0,200,1,`leaves as it roots`),r(h,n,`rootMist`,0,200,1,`mist as it roots`),r(h,n,`bloomMotes`,0,600,1,`motes as it opens`),r(h,n,`bloomPollen`,0,400,1,`pollen as it opens`),r(h,n,`bloomLeaves`,0,200,1,`leaves as it opens`),r(h,n,`witherLeaves`,0,400,1,`leaves as it withers`),r(h,n,`stainRadius`,.1,4,.01,`ground mark radius`),r(h,n,`stainLife`,.2,20,.05,`ground mark life`),r(h,n,`stainIntensity`,0,3,.01,`ground mark glow`),h.addColor(n,`colorStain`).name(`mark`),h.addColor(n,`colorStainEdge`).name(`mark edge`);let g=t.addFolder(`The lance & the cut`);g.add(n,`laserEnabled`).name(`fires at targets`),r(g,n,`laserRange`,1,30,.1,`reach (m)`),r(g,n,`laserInterval`,.05,4,.01,`seconds between shots`),r(g,n,`laserWarmup`,.02,2,.01,`wind-up`),r(g,n,`laserVolley`,1,6,1,`targets per shot`),r(g,n,`laserLife`,.1,2,.01,`lance lifetime`),r(g,n,`laserWidth`,.1,4,.01,`lance width`),r(g,n,`laserAim`,.1,1,.01,`where it lands`),r(g,n,`laserShake`,0,.6,.005,`camera knock`),r(g,n,`laserFlash`,0,1,.01,`flash`),r(g,n.laserHit,`impulse`,0,20,.1,`throw impulse`),r(g,n.laserHit,`lift`,0,20,.1,`throw lift`),r(g,n.laserHit,`spin`,0,5,.05,`throw spin`),r(g,n,`cutLeaves`,0,200,1,`leaves from the wound`),r(g,n,`cutMotes`,0,400,1,`motes from the wound`),r(g,n,`cutSpeed`,0,20,.1,`wound spray speed`),r(g,n,`cutBurst`,0,3,.01,`wound shell size`);let _=g.addFolder(`How it is drawn`);r(_,n,`lanceRadius`,.005,.5,.001,`radius (m)`),r(_,n,`lanceMuzzleRadius`,.005,.6,.001,`muzzle radius`),r(_,n,`lanceRadiusCurve`,.05,4,.01,`radius curve`),r(_,n,`lanceFlare`,0,3,.01,`flare on impact`),r(_,n,`lanceFlareWidth`,.01,.6,.005,`flare width`),r(_,n,`lanceThrob`,0,.8,.005,`throb`),r(_,n,`lanceThrobBands`,.5,20,.1,`throb bands`),r(_,n,`lanceThrobSpeed`,0,10,.05,`throb speed`),r(_,n,`lanceWander`,0,.4,.005,`wander (m)`),r(_,n,`lanceWanderScale`,.5,16,.1,`wander scale`),r(_,n,`lanceWanderSpeed`,0,8,.05,`wander speed`),r(_,n,`lanceStrike`,.02,.6,.005,`time spent arriving`),r(_,n,`lanceHold`,.05,.95,.01,`time before it goes`),r(_,n,`lanceCoreFill`,.2,8,.05,`axis weighting`),r(_,n,`lanceEdgePower`,.2,8,.05,`sheath falloff`),r(_,n,`lanceSheath`,0,3,.01,`sheath`),r(_,n,`lanceCoils`,1,6,1,`helices`),r(_,n,`lanceCoilTurns`,0,24,.1,`helix turns`),r(_,n,`lanceCoilSpeed`,-6,6,.05,`helix speed`),r(_,n,`lanceCoilWidth`,.02,1,.01,`helix width`),r(_,n,`lanceCoilGain`,0,4,.01,`helix glow`),r(_,n,`lanceMotes`,0,4,.01,`motes inside it`),r(_,n,`lanceMoteScale`,1,40,.5,`mote scale`),r(_,n,`lanceMoteSpeed`,0,10,.05,`mote speed`),r(_,n,`lanceHeadGlow`,0,8,.05,`head glow`),r(_,n,`lanceHeadWidth`,.005,.4,.005,`head width`),r(_,n,`lanceIntensity`,0,8,.01,`intensity`),r(_,n,`lanceOpacity`,0,2,.01,`opacity`),r(_,n,`lanceSoftFade`,.05,2,.01,`soft fade`),_.addColor(n,`colorLanceCore`).name(`core`),_.addColor(n,`colorLanceInner`).name(`inner`),_.addColor(n,`colorLanceOuter`).name(`sheath`),_.addColor(n,`colorLanceCoil`).name(`helices`);let v=g.addFolder(`The body it goes through`),y=w.slice;v.add(y,`enabled`).name(`cuts in half`),r(v,y,`height`,.1,.9,.01,`plane height`),r(v,y,`tilt`,-45,45,.5,`plane tilt (deg)`),r(v,y,`separation`,0,.5,.005,`parting gap (m)`),r(v,y,`split`,0,8,.05,`driven apart (m/s)`),r(v,y.upper,`impulse`,0,2,.01,`top: impulse`),r(v,y.upper,`lift`,0,2,.01,`top: lift`),r(v,y.upper,`spin`,0,2,.01,`top: spin`),r(v,y.lower,`impulse`,0,2,.01,`legs: impulse`),r(v,y.lower,`lift`,0,2,.01,`legs: lift`),r(v,y.lower,`spin`,0,2,.01,`legs: spin`),v.add(y.collide,`enabled`).name(`halves are solid`),r(v,y.collide,`radius`,.01,.4,.005,`contact radius`),r(v,y.collide,`bounce`,0,1,.01,`bounce`),r(v,y.collide,`friction`,0,1,.01,`friction`),r(v,y.collide,`maxPush`,.005,.3,.005,`max push / frame`),r(v,y,`interiorEmissive`,0,3,.01,`interior glow`),r(v,y,`edgeEmissive`,0,12,.05,`cut edge glow`),r(v,y,`edgeWidth`,.001,.1,.001,`cut edge width`),v.addColor(y,`interiorColor`).name(`interior`),v.addColor(y,`edgeColor`).name(`cut edge`);let b=t.addFolder(`Impact, camera & light`);r(b,n,`muzzleSize`,.05,4,.01,`hand flash size`),r(b,n,`muzzleIntensity`,0,5,.01,`hand flash glow`),r(b,n,`castFlash`,0,1,.01,`release flash`),r(b,n,`rootBurst`,.1,10,.05,`root shell size`),r(b,n,`rootIntensity`,0,5,.01,`root shell glow`),r(b,n,`rootShake`,0,1,.005,`root shake`),r(b,n,`shakeDuration`,.05,2,.01,`shake decay`),r(b,n,`bloomShake`,0,1,.005,`bloom shake`),r(b,n,`bloomFlash`,0,2,.01,`bloom flash`),r(b,n,`holdShake`,0,.3,.002,`hold rumble`),r(b,n,`rumble`,0,.3,.002,`seed rumble`),b.addColor(n,`colorBurstA`).name(`shell inner`),b.addColor(n,`colorBurstB`).name(`shell mid`),b.addColor(n,`colorBurstC`).name(`shell outer`),b.addColor(n,`colorCastFlash`).name(`release flash`),b.addColor(n,`colorFlash`).name(`bloom flash`);let x=t.addFolder(`Dynamic light`);r(x,n,`lightIntensity`,0,160,.5,`light intensity`),r(x,n,`lightRadius`,.5,60,.1,`light radius`),r(x,n,`lightHeight`,0,1,.01,`height toward the bloom`),r(x,n,`lightPulse`,0,1,.01,`owned by the breath`),x.addColor(n,`lightColor`).name(`light colour`),this.growthFolder=t}_buildCyber(){let t=this.gui.addFolder(`⛓  Cyber Serpent`),n=w.cyber,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`speed`,4,90,.5,`flight speed (m/s)`),r(i,n,`shatterTime`,.1,3,.01,`shatter over`),r(i,n,`fadeTime`,.1,4,.01,`debris fades over`),r(i,n,`cooldown`,0,10,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The flight & the swim`);r(a,n,`bodyLength`,1,12,.05,`body length (m)`),r(a,n,`launchHeight`,.2,3,.01,`launch height (m)`),r(a,n,`flightHeight`,.2,6,.01,`cruise height (m)`),r(a,n,`riseDistance`,.5,20,.1,`settles over (m)`),r(a,n,`bob`,0,1,.005,`ride (m)`),r(a,n,`bobSpeed`,0,4,.01,`ride speed`),r(a,n,`formTime`,.02,2,.01,`body assembles over`),r(a,n,`sway`,0,.4,.001,`tail throw (× body)`),r(a,n,`swayWaves`,.2,5,.01,`waves along the body`),r(a,n,`swaySpeed`,0,6,.01,`strokes/second`),r(a,n,`swayRoot`,0,1,.01,`how much the nose moves`),r(a,n,`swayPitch`,0,2,.01,`vertical wave`),r(a,n,`swayPitchWaves`,.2,5,.01,`its wavelength`),r(a,n,`bank`,0,1.4,.01,`bank into the stroke (rad)`);let o=t.addFolder(`1 · The wireframe`);r(o,n,`wireWidth`,.1,4,.05,`edge width (px)`),r(o,n,`wireFloor`,.2,12,.1,`smallest facet (px)`),r(o,n,`wireSolid`,0,2,.01,`dense facets glow`),r(o,n,`wireGain`,0,6,.01,`edge glow`),r(o,n,`wireHalo`,.2,20,.1,`edge bleed (px)`),r(o,n,`wireHaloGain`,0,4,.01,`bleed glow`),r(o,n,`facetFill`,0,.6,.005,`interior fill`),r(o,n,`facetRim`,0,3,.01,`silhouette rim`),r(o,n,`facetPower`,.5,8,.05,`rim tightness`),r(o,n,`scanDepth`,0,1,.01,`scan lines`),r(o,n,`scanFreq`,2,120,.5,`bands over the body`),r(o,n,`scanSpeed`,-10,10,.05,`band speed`),r(o,n,`pulse`,0,5,.01,`charge along the mesh`),r(o,n,`pulseFreq`,.2,10,.05,`charges over the body`),r(o,n,`pulseSpeed`,-6,6,.05,`charge speed`),r(o,n,`pulseSharp`,1,20,.1,`charge sharpness`),r(o,n,`glitch`,0,.3,.001,`facets misfiring`),r(o,n,`glitchRate`,1,60,.5,`misfires/second`),r(o,n,`glitchGain`,0,8,.05,`misfire glow`),r(o,n,`headHeat`,0,4,.01,`nose heat`),r(o,n,`headLength`,.01,.6,.005,`nose length`),r(o,n,`formEdge`,.005,.4,.005,`assembly edge`),r(o,n,`formRough`,0,.5,.005,`assembly raggedness`),r(o,n,`formGlow`,0,8,.05,`assembly glow`),r(o,n,`wireIntensity`,0,8,.01,`intensity`),r(o,n,`wireOpacity`,0,2,.01,`opacity`),r(o,n,`softFade`,.02,3,.01,`soft fade (m)`),o.addColor(n,`colorWire`).name(`wire`),o.addColor(n,`colorHot`).name(`hot`),o.addColor(n,`colorFacet`).name(`interior`);let s=t.addFolder(`2 · The energy fill`);r(s,n,`fillInflate`,0,.08,.001,`inflate (× body)`),r(s,n,`fillCore`,.2,8,.05,`volume weighting`),r(s,n,`cloudDepth`,0,1,.01,`cloud depth`),r(s,n,`cloudScale`,.5,24,.1,`cloud scale`),r(s,n,`cloudFlow`,-6,6,.05,`cloud flow`),r(s,n,`fillIntensity`,0,6,.01,`intensity`),r(s,n,`fillOpacity`,0,2,.01,`opacity`),s.addColor(n,`colorFillCore`).name(`core`),s.addColor(n,`colorFillEdge`).name(`edge`),r(s,n,`auraInflate`,0,.2,.001,`aura inflate (× body)`),r(s,n,`auraRim`,.5,8,.05,`aura tightness`),r(s,n,`auraBreak`,0,1,.01,`aura break-up`),r(s,n,`auraIntensity`,0,6,.01,`aura intensity`),r(s,n,`auraOpacity`,0,2,.01,`aura opacity`),s.addColor(n,`colorAura`).name(`aura`);let c=t.addFolder(`3 · The ribbons`);r(c,n,`trails`,1,8,1,`strands`),r(c,n,`trailLength`,1,30,.1,`reach back (m)`),r(c,n,`trailTurns`,0,8,.05,`turns over that`),r(c,n,`trailSpin`,-3,3,.01,`roll (turns/s)`),r(c,n,`trailRadius`,.05,4,.01,`orbit radius (m)`),r(c,n,`trailSwell`,.1,3,.01,`where it is fattest`),r(c,n,`trailWidth`,.005,.5,.001,`width (m)`),r(c,n,`trailWidthTip`,0,4,.01,`width at the tail`),r(c,n,`trailSharp`,.2,8,.05,`edge falloff`),r(c,n,`trailCore`,1,40,.5,`core thread`),r(c,n,`trailPulse`,0,5,.01,`charge along it`),r(c,n,`trailPulseFreq`,.2,10,.05,`charges over it`),r(c,n,`trailPulseSpeed`,-6,6,.05,`charge speed`),r(c,n,`trailFlicker`,0,1,.01,`stutter`),r(c,n,`trailFlickerScale`,.5,20,.1,`stutter scale`),r(c,n,`trailFlickerSpeed`,0,8,.05,`stutter speed`),r(c,n,`trailWander`,0,1.5,.01,`wander (m)`),r(c,n,`trailWanderScale`,.2,8,.05,`wander scale`),r(c,n,`trailWanderSpeed`,0,4,.01,`wander speed`),r(c,n,`trailIntensity`,0,8,.01,`intensity`),r(c,n,`trailOpacity`,0,2,.01,`opacity`),r(c,n,`trailSoftFade`,.02,3,.01,`soft fade (m)`),c.addColor(n,`colorTrailCore`).name(`core`),c.addColor(n,`colorTrail`).name(`body`),c.addColor(n,`colorTrailTail`).name(`tail`);let l=t.addFolder(`4 · The wake`);r(l,n,`ghosts`,1,8,1,`lagged copies`),r(l,n,`ghostLag`,0,.8,.005,`spacing (× body)`),r(l,n,`ghostTimeLag`,0,.25,.001,`pose lag (s)`),r(l,n,`ghostInflate`,0,.1,.001,`swell each (× body)`),r(l,n,`ghostFade`,.05,.98,.01,`dimmer each`),r(l,n,`ghostErode`,0,1,.01,`eaten into vapour`),r(l,n,`ghostErodeScale`,.1,6,.05,`vapour scale`),r(l,n,`ghostIntensity`,0,6,.01,`intensity`),r(l,n,`ghostOpacity`,0,2,.01,`opacity`),l.addColor(n,`colorGhost`).name(`ghost`),r(l,n,`wakeRate`,0,200,1,`vapour/second`),r(l,n,`wakeSize`,.05,4,.01,`vapour size`),r(l,n,`wakeLifetime`,.1,6,.05,`vapour lifetime`),r(l,n,`wakeSpeed`,0,8,.05,`vapour speed`),r(l,n,`wakeRise`,-2,3,.01,`vapour rise`),r(l,n,`wakeOpacity`,0,1.5,.01,`vapour opacity`),r(l,n,`wakeTurbulence`,0,3,.01,`vapour turbulence`),e.gradient(l,n,`colorWake`,`vapour gradient`);let u=t.addFolder(`5 · The rune board`);r(u,n,`runeWidth`,.3,12,.05,`half-width (m)`),r(u,n,`runeOverrun`,0,10,.1,`runs past impact (m)`),r(u,n,`runeHeight`,.002,.2,.002,`hover (m)`),r(u,n,`runeCell`,.15,3,.01,`routing grid (m)`),r(u,n,`runeDensity`,.05,1,.01,`trace density`),r(u,n,`runeJitter`,0,.9,.01,`routing jitter`),r(u,n,`runeTrace`,.004,.12,.001,`trace width (m)`),r(u,n,`runePad`,.02,.4,.005,`pad radius (m)`),r(u,n,`runeVia`,.005,.2,.005,`via radius (m)`),r(u,n,`runeLead`,0,8,.05,`pre-charge ahead (m)`),r(u,n,`runeDecay`,.01,1.5,.005,`cools behind (1/m)`),r(u,n,`runeBase`,0,.6,.005,`unlit trace`),r(u,n,`runeGlow`,0,6,.01,`lit glow`),r(u,n,`runeBlip`,0,8,.05,`data blips`),r(u,n,`runeBlipFreq`,.05,3,.01,`blips per metre`),r(u,n,`runeBlipSpeed`,-12,12,.1,`blip speed`),r(u,n,`runeUnder`,0,3,.01,`light pool`),r(u,n,`runeUnderLong`,.2,12,.05,`pool length (m)`),r(u,n,`runeUnderWide`,.2,8,.05,`pool width (m)`),r(u,n,`runeBlastSpeed`,1,60,.5,`shock ring (m/s)`),r(u,n,`runeBlastLife`,.1,4,.05,`shock ring lasts`),r(u,n,`runeBlastWidth`,.05,2,.01,`shock ring width (m)`),r(u,n,`runeBlastGain`,0,8,.05,`shock ring glow`),r(u,n,`runeIntensity`,0,8,.01,`intensity`),r(u,n,`runeOpacity`,0,2,.01,`opacity`),u.addColor(n,`colorRune`).name(`unlit trace`),u.addColor(n,`colorRuneLive`).name(`live trace`),u.addColor(n,`colorRuneHot`).name(`blip`),u.addColor(n,`colorRuneUnder`).name(`light pool`);let d=t.addFolder(`Motes, sparks & the air`);r(d,n,`moteRate`,0,400,1,`motes/second`),r(d,n,`moteSize`,.005,.4,.005,`mote size`),r(d,n,`moteLifetime`,.05,4,.01,`mote lifetime`),r(d,n,`moteSpeed`,0,8,.05,`mote speed`),r(d,n,`moteRise`,-3,3,.01,`mote rise`),r(d,n,`moteDrift`,0,3,.01,`left behind`),r(d,n,`moteTurbulence`,0,3,.01,`mote turbulence`),r(d,n,`moteGlow`,0,4,.01,`mote glow`),e.gradient(d,n,`colorMote`,`mote gradient`),r(d,n,`sparkRate`,0,300,1,`sparks/second`),r(d,n,`sparkSize`,.005,.4,.005,`spark size`),r(d,n,`sparkLifetime`,.05,3,.01,`spark lifetime`),r(d,n,`sparkSpeed`,0,20,.1,`spark speed`),r(d,n,`sparkGravity`,-20,5,.1,`spark gravity`),r(d,n,`sparkStretch`,0,2,.01,`spark stretch`),r(d,n,`sparkGlow`,0,4,.01,`spark glow`),r(d,n,`groundSparkRate`,0,20,.1,`floor bursts per metre`),r(d,n,`groundSparks`,0,40,1,`sparks in each`),e.gradient(d,n,`colorSpark`,`spark gradient`),r(d,n,`warpStrength`,0,3,.01,`air warp`),r(d,n,`warpInflate`,0,.3,.005,`warp shell (× body)`),r(d,n,`warpScale`,.1,6,.05,`warp scale`),r(d,n,`warpSpeed`,0,6,.05,`warp speed`);let f=t.addFolder(`The strike, camera & light`);r(f,n,`shatterSpread`,0,1.5,.005,`fragments thrown (× body)`),r(f,n,`shatterSpin`,0,6,.05,`fragment spin`),r(f,n,`shatterStagger`,0,.95,.01,`tail lets go later`),r(f,n,`burstSize`,.2,12,.05,`shell size`),r(f,n,`burstIntensity`,0,5,.01,`shell glow`),r(f,n,`burstSparks`,0,400,1,`burst sparks`),r(f,n,`burstMotes`,0,400,1,`burst motes`),r(f,n,`shockRadius`,.5,16,.05,`shock ring (m)`),r(f,n,`arcRadius`,.5,16,.05,`arc burn (m)`),r(f,n,`arcIntensity`,0,4,.01,`arc glow`),r(f,n,`arcLife`,.1,6,.05,`arc lasts`),r(f,n,`castBurst`,.1,6,.05,`launch shell`),r(f,n,`castBurstGlow`,0,5,.01,`launch shell glow`),r(f,n,`castSparks`,0,300,1,`launch sparks`),r(f,n,`castFlash`,0,1,.01,`launch flash`),r(f,n,`impactFlash`,0,1,.01,`impact flash`),r(f,n,`impactShake`,0,1,.005,`impact shake`),r(f,n,`shakeDuration`,.05,2,.01,`shake decay`),r(f,n,`rumble`,0,.3,.002,`flight rumble`),r(f,n,`burnShake`,0,.3,.002,`shatter rumble`),f.addColor(n,`colorBurstA`).name(`shell inner`),f.addColor(n,`colorBurstB`).name(`shell mid`),f.addColor(n,`colorBurstC`).name(`shell outer`),f.addColor(n,`colorShockA`).name(`shock inner`),f.addColor(n,`colorShockB`).name(`shock outer`),f.addColor(n,`colorArcA`).name(`arc burn`),f.addColor(n,`colorArcB`).name(`arc glow`),f.addColor(n,`colorCastFlash`).name(`launch flash`),f.addColor(n,`colorFlash`).name(`impact flash`);let p=t.addFolder(`Dynamic light`);r(p,n,`lightIntensity`,0,160,.5,`light intensity`),r(p,n,`lightRadius`,.5,60,.1,`light radius`),r(p,n,`lightPulse`,0,1,.01,`step depth`),r(p,n,`lightPulseSpeed`,1,40,.5,`steps/second`),p.addColor(n,`lightColor`).name(`light colour`),this.cyberFolder=t}_buildVenom(){let t=this.gui.addFolder(`☣  Crystallized Venom Surge`),n=w.venom,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`speed`,4,90,.5,`seam speed (m/s)`),r(i,n,`lifetime`,.2,12,.05,`cluster stands for`),r(i,n,`cooldown`,0,10,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`1 · Crystals`),o=a.addFolder(`The seam`);r(o,n,`widthNear`,.05,6,.01,`half-width at the caster (m)`),r(o,n,`width`,.1,10,.01,`half-width at the end (m)`),r(o,n,`widthCurve`,.2,4,.01,`how late it flares`),r(o,n,`gemCount`,8,336,1,`gems per cast`),r(o,n,`density`,.05,1.5,.01,`density`),r(o,n,`burstShare`,0,.9,.01,`held back for the starburst`),r(o,n,`clumping`,.3,4,.01,`pull toward the centre line`),r(o,n,`scatter`,0,2,.01,`lateral jitter`),r(o,n,`frontBias`,.2,3,.01,`crowd toward the impact`),r(o,n,`heightNear`,.05,4,.01,`height at the caster (m)`),r(o,n,`height`,.1,10,.05,`height at the end (m)`),r(o,n,`heightCurve`,.2,5,.01,`how late it climbs`),r(o,n,`peak`,.5,3,.01,`swell at the impact`),r(o,n,`peakWidth`,.02,1,.01,`how far that swell reaches`),r(o,n,`rubble`,0,1,.01,`fraction that are shards`),r(o,n,`lean`,0,1.4,.01,`lean away from the caster (rad)`);let s=a.addFolder(`The starburst`);r(s,n,`burstRadius`,.2,10,.05,`cluster radius (m)`),r(s,n,`burstHeight`,.2,12,.05,`height at its centre (m)`),r(s,n,`crown`,0,1,.01,`how much shorter the skirt is`),r(s,n,`burstLean`,0,1.6,.01,`rim lean outward (rad)`),r(s,n,`burstLeanCurve`,.2,3,.01,`how early the lean starts`),r(s,n,`spearShare`,0,.6,.01,`fraction that are spears`),r(s,n,`spearScale`,1,4,.05,`spear height`),r(s,n,`spearSlim`,.2,1.5,.01,`spear slenderness`),r(s,n,`shardShare`,0,.8,.01,`fraction that are skirt shards`),r(s,n,`shardScale`,.05,1,.01,`shard height`),r(s,n,`burstStagger`,0,1,.01,`rim lags the middle by`);let c=a.addFolder(`One gem`);r(c,n,`radius`,.02,1.5,.005,`base radius (m)`),r(c,n,`radiusJitter`,0,2,.01,`radius jitter`),r(c,n,`heightJitter`,0,2,.01,`height jitter`),r(c,n,`leanJitter`,0,3,.01,`lean jitter`),r(c,n,`taper`,.01,.6,.005,`tip radius (× base)`),r(c,n,`facets`,3,12,1,`facets`),r(c,n,`gemRough`,0,.8,.005,`facet roughness`),r(c,n,`bend`,0,1.2,.005,`bend to the tip`),r(c,n,`twist`,0,1,.01,`random yaw`);let l=a.addFolder(`The eruption`);r(l,n,`riseTime`,.02,1.2,.005,`rise time`),r(l,n,`riseOvershoot`,0,1,.005,`punch past full height`),r(l,n,`riseStagger`,0,1,.005,`stagger between neighbours`),r(l,n,`settle`,.05,2,.01,`drop back onto seat (s)`),r(l,n,`shatterDelay`,0,3,.01,`wait before they let go`),r(l,n,`sinkTime`,.1,4,.01,`withdraw over`);let u=a.addFolder(`The amethyst`);r(u,n,`gemOpacity`,0,1,.01,`opacity`),r(u,n,`gemRoughness`,0,1,.01,`surface roughness`),r(u,n,`depthTint`,0,4,.01,`thickness tint`),r(u,n,`fresnel`,0,6,.01,`fresnel`),r(u,n,`fresnelPower`,.5,8,.05,`fresnel tightness`),r(u,n,`dispersion`,0,2,.01,`edge dispersion`),r(u,n,`facetSharp`,0,1.5,.01,`facet contrast`),r(u,n,`cleave`,0,2,.01,`internal fracture`),r(u,n,`cleaveScale`,.5,24,.1,`fracture scale`),r(u,n,`venomGlow`,0,6,.01,`venom brightness`),r(u,n,`venomScale`,.2,14,.05,`venom scale`),r(u,n,`venomFlow`,-3,3,.01,`venom drift`),r(u,n,`venomBase`,0,2,.01,`how much survives at the tip`),r(u,n,`venomSharp`,.5,10,.05,`threads vs wash`),r(u,n,`tipFrost`,0,1.5,.01,`frosted tip`),r(u,n,`tipStart`,0,1,.01,`where the frost begins`),r(u,n,`glint`,0,4,.01,`surface glints`),r(u,n,`glintScale`,4,90,.5,`glint scale`),r(u,n,`glintSpeed`,0,4,.01,`glint speed`),r(u,n,`gemGlow`,0,4,.01,`emissive gain`),r(u,n,`edgeGlow`,0,4,.01,`silhouette rim`),r(u,n,`birthGlow`,0,8,.05,`birth flash`),r(u,n,`birthFade`,.02,2,.01,`birth flash lasts`),r(u,n,`envIntensity`,0,3,.01,`probe reflection`),u.addColor(n,`colorDeep`).name(`deep`),u.addColor(n,`colorGem`).name(`body`),u.addColor(n,`colorGemRim`).name(`rim`),u.addColor(n,`colorGemTip`).name(`frosted tip`),u.addColor(n,`colorVenom`).name(`the venom`);let d=t.addFolder(`2 · Gas`);r(d,n,`gasRate`,0,900,5,`puffs/second at the front`),r(d,n,`gasSize`,.05,4,.01,`puff size`),r(d,n,`gasSpread`,.2,10,.05,`how far it billows out`),r(d,n,`gasSpeed`,0,8,.05,`puff speed`),r(d,n,`gasLifetime`,.1,8,.05,`puff lifetime`),r(d,n,`gasOpacity`,0,.6,.002,`opacity`),r(d,n,`gasRise`,-1,3,.01,`rise (m/s)`),r(d,n,`gasTurbulence`,0,3,.01,`turbulence`),r(d,n,`standingGas`,0,2,.01,`rate once it stands`),r(d,n,`breachGasChance`,0,1,.01,`odds a gem puffs`),r(d,n,`burstGas`,0,400,1,`puffs at the impact`),e.gradient(d,n,`colorGas`,`gas gradient`);let f=t.addFolder(`3 · Droplets`);r(f,n,`dropSize`,.005,.4,.005,`bead size`),r(f,n,`dropSpeed`,0,20,.1,`bead speed`),r(f,n,`dropLifetime`,.05,4,.01,`bead lifetime`),r(f,n,`dropGravity`,-30,2,.1,`gravity`),r(f,n,`dropGlow`,0,4,.01,`wet gloss`),r(f,n,`breachDrops`,0,20,1,`flicked by each gem`),r(f,n,`burstDrops`,0,400,1,`the impact fountain`),r(f,n,`shatterDrops`,0,20,1,`thrown as each gem goes`),r(f,n,`dripRate`,0,60,.5,`drips/second off the tips`),e.gradient(f,n,`colorDrop`,`droplet gradient`);let p=f.addFolder(`Airborne glitter`);r(p,n,`moteRate`,0,500,1,`motes/second`),r(p,n,`moteSize`,.005,.3,.005,`mote size`),r(p,n,`moteSpeed`,0,16,.1,`mote speed`),r(p,n,`moteLifetime`,.1,6,.05,`mote lifetime`),r(p,n,`moteRise`,-2,6,.05,`rise (m/s)`),r(p,n,`moteTurbulence`,0,3,.01,`turbulence`),r(p,n,`moteGlow`,0,4,.01,`glow`),r(p,n,`burstMotes`,0,500,1,`motes at the impact`),r(p,n,`shatterMotes`,0,20,1,`motes as each gem goes`),e.gradient(p,n,`colorMote`,`mote gradient`);let m=t.addFolder(`4 · Cracks`);r(m,n,`plateRadius`,.3,12,.05,`plate radius (m)`),r(m,n,`slabCount`,6,140,1,`pieces (re-cuts)`),r(m,n,`slabDepth`,.01,.4,.005,`thickness (× radius, re-cuts)`),r(m,n,`slabBias`,.15,1.2,.01,`finer in the middle (re-cuts)`),r(m,n,`slabRagged`,0,.6,.005,`ragged outline (re-cuts)`),r(m,n,`slabGap`,0,.3,.002,`seam width (× radius)`),r(m,n,`slabHeave`,0,.4,.002,`heave (× radius)`),r(m,n,`slabTilt`,0,1.2,.005,`cant (rad)`),r(m,n,`slabGrowth`,.5,40,.1,`fracture speed (m/s)`),r(m,n,`seamGlow`,0,8,.05,`light out of the seams`),r(m,n,`seamReach`,0,.5,.005,`spill over the lip`),r(m,n,`stoneGrain`,0,2,.01,`grain`),r(m,n,`stoneGrainScale`,.5,30,.1,`grain scale`),r(m,n,`stoneSpeck`,0,1.5,.01,`speckle`),r(m,n,`stoneLip`,0,1.5,.01,`fresh broken faces`),m.addColor(n,`colorStone`).name(`stone`),m.addColor(n,`colorStoneDark`).name(`stone shadow`),m.addColor(n,`colorSeam`).name(`seam light`),m.addColor(n,`colorStain`).name(`venom stain`);let h=m.addFolder(`Marks along the line`);r(h,n,`crackRate`,0,12,.1,`marks per metre`),r(h,n,`crackSpread`,.1,5,.05,`mark radius (× half-width)`),r(h,n,`crackLife`,.2,20,.1,`mark lasts`),r(h,n,`crackWidth`,0,1,.01,`branch width`),r(h,n,`crackIntensity`,0,3,.01,`intensity`),h.addColor(n,`colorCrackA`).name(`burnt stone`),h.addColor(n,`colorCrackB`).name(`mark glow`);let g=t.addFolder(`5 · Glow`);r(g,n,`coreHeight`,0,6,.01,`height off the floor (m)`),r(g,n,`coreSize`,.05,6,.01,`kernel radius (m)`),r(g,n,`coreSwell`,.02,1,.01,`how small it starts`),r(g,n,`coreFalloff`,.2,8,.05,`concentration`),r(g,n,`coreIntensity`,0,10,.05,`kernel intensity`),r(g,n,`coreOpacity`,0,2,.01,`kernel opacity`),r(g,n,`coreBillow`,0,.8,.005,`billow`),r(g,n,`coreBillowScale`,.2,10,.05,`billow scale`),r(g,n,`coreBreak`,0,1,.01,`break-up`),r(g,n,`coreBreakScale`,.2,12,.05,`break-up scale`),r(g,n,`coreBreakSpeed`,-4,4,.05,`break-up drift`),r(g,n,`coreFlow`,-3,3,.01,`billow drift`),r(g,n,`coreFlicker`,0,1,.005,`flicker`),r(g,n,`coreFlickerSpeed`,.5,30,.1,`flicker speed`),r(g,n,`coreSoftFade`,.05,3,.01,`soft fade (m)`),r(g,n,`coreFlare`,.02,2,.01,`arrival flare lasts`),r(g,n,`coreFlarePunch`,0,6,.05,`arrival overshoot`),r(g,n,`coreHold`,0,1.5,.01,`what it settles to`),r(g,n,`coreBleed`,0,5,.01,`how hard it lights the gems`),r(g,n,`coreBleedRadius`,.2,14,.05,`that light carries (m)`),g.addColor(n,`colorCore`).name(`kernel core`),g.addColor(n,`colorCoreMid`).name(`kernel body`),g.addColor(n,`colorCoreEdge`).name(`kernel edge`);let _=g.addFolder(`The halo`);r(_,n,`haloScale`,1,8,.05,`radius (× kernel)`),r(_,n,`haloFalloff`,.2,6,.05,`concentration`),r(_,n,`haloIntensity`,0,6,.01,`intensity`),r(_,n,`haloOpacity`,0,2,.01,`opacity`),r(_,n,`haloBillow`,0,.8,.005,`billow`),r(_,n,`haloBillowScale`,.2,10,.05,`billow scale`),r(_,n,`haloBreak`,0,1,.01,`break-up`),_.addColor(n,`colorHaloCore`).name(`halo core`),_.addColor(n,`colorHaloMid`).name(`halo body`),_.addColor(n,`colorHaloEdge`).name(`halo edge`);let v=t.addFolder(`The strike, camera & light`);r(v,n,`burstSize`,.2,14,.05,`gas shell size`),r(v,n,`burstIntensity`,0,4,.01,`gas shell glow`),r(v,n,`shockRadius`,.5,16,.05,`shock ring (m)`),r(v,n,`impactShake`,0,1,.005,`impact shake`),r(v,n,`shakeDuration`,.05,2,.01,`shake decay`),r(v,n,`rumble`,0,.3,.002,`travel rumble`),r(v,n,`impactFlash`,0,1,.01,`impact flash`),v.addColor(n,`colorBurstA`).name(`shell inner`),v.addColor(n,`colorBurstB`).name(`shell mid`),v.addColor(n,`colorBurstC`).name(`shell outer`),v.addColor(n,`colorShockA`).name(`shock inner`),v.addColor(n,`colorShockB`).name(`shock outer`),v.addColor(n,`colorFlash`).name(`impact flash`);let y=t.addFolder(`Dynamic light`);r(y,n,`lightIntensity`,0,160,.5,`light intensity`),r(y,n,`lightRadius`,.5,60,.1,`light radius`),r(y,n,`lightWaver`,0,1,.01,`waver depth`),y.addColor(n,`lightColor`).name(`light colour`),this.venomFolder=t}_buildQuake(){let t=this.gui.addFolder(`▲  Brutalist Earth Blast`),n=w.quake,r=e.range,i=t.addFolder(`The cast`);r(i,n,`range`,4,60,.1,`max range`),r(i,n,`minRange`,0,12,.1,`min range`),r(i,n,`speed`,4,90,.5,`rupture speed (m/s)`),r(i,n,`lifetime`,.2,14,.05,`cluster stands for`),r(i,n,`cooldown`,0,10,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`1 · Monoliths`),o=a.addFolder(`The rift`);r(o,n,`widthNear`,.05,6,.01,`half-width at the caster (m)`),r(o,n,`width`,.1,10,.01,`half-width at the end (m)`),r(o,n,`widthCurve`,.2,4,.01,`how late it flares`),r(o,n,`stoneCount`,8,280,1,`stones per cast`),r(o,n,`density`,.05,1.5,.01,`density`),r(o,n,`blastShare`,0,.9,.01,`held back for the cluster`),r(o,n,`clumping`,.3,4,.01,`pull toward the centre line`),r(o,n,`scatter`,0,2,.01,`lateral jitter`),r(o,n,`frontBias`,.2,3,.01,`crowd toward the impact`),r(o,n,`heightNear`,.05,4,.01,`height at the caster (m)`),r(o,n,`height`,.1,10,.05,`height at the end (m)`),r(o,n,`heightCurve`,.2,5,.01,`how late it climbs`),r(o,n,`peak`,.5,3,.01,`swell at the impact`),r(o,n,`peakWidth`,.02,1,.01,`how far that swell reaches`),r(o,n,`rubble`,0,1,.01,`fraction that are blocks`),r(o,n,`lean`,0,1.4,.01,`shear back off the front (rad)`);let s=a.addFolder(`The cluster`);r(s,n,`blastRadius`,.2,12,.05,`cluster radius (m)`),r(s,n,`blastHeight`,.2,14,.05,`height at its centre (m)`),r(s,n,`crown`,0,1,.01,`how much shorter the skirt is`),r(s,n,`blastLean`,0,1.6,.01,`rim cant (rad)`),r(s,n,`blastLeanCurve`,.2,3,.01,`how early the cant starts`),r(s,n,`blastLeanScatter`,0,3.2,.01,`cant bearing scatter (rad)`),r(s,n,`blastStagger`,0,1,.005,`rim delay (s)`),r(s,n,`monolithShare`,0,.6,.01,`fraction that are monoliths`),r(s,n,`monolithScale`,1,4,.05,`monolith height`),r(s,n,`monolithGirth`,.4,3,.05,`monolith mass`),r(s,n,`blockShare`,0,.8,.01,`fraction that are skirt blocks`),r(s,n,`blockScale`,.05,1,.01,`block height`);let c=a.addFolder(`One slab`);r(c,n,`radius`,.02,2,.005,`footprint radius (m)`),r(c,n,`radiusJitter`,0,1.5,.01,`radius jitter`),r(c,n,`heightJitter`,0,1.5,.01,`height jitter`),r(c,n,`leanJitter`,0,2,.01,`cant jitter`),r(c,n,`twist`,0,1,.01,`random yaw`),r(c,n,`sides`,4,8,1,`footprint vertices`),r(c,n,`taper`,.2,1,.01,`top width`),r(c,n,`flatten`,.12,1,.01,`wall ↔ column`),r(c,n,`chip`,0,.8,.01,`footprint irregularity`),r(c,n,`shear`,0,.8,.01,`break plane tilt`),r(c,n,`bevel`,0,.4,.005,`break edge chamfer`),r(c,n,`stoneBend`,0,.5,.01,`axis drift`);let l=a.addFolder(`The eruption`);r(l,n,`riseTime`,.02,1.2,.005,`rise time (s)`),r(l,n,`riseOvershoot`,0,1,.01,`punch overshoot`),r(l,n,`riseStagger`,0,1,.005,`neighbour delay (s)`),r(l,n,`settle`,.05,2,.01,`drop back onto seat (s)`),r(l,n,`sinkDelay`,0,4,.02,`delay before it sinks (s)`),r(l,n,`sinkTime`,.05,5,.02,`sink time (s)`);let u=a.addFolder(`The stone surface`);r(u,n,`texScale`,.2,12,.05,`metres per tile`),r(u,n,`texAmount`,0,1,.01,`scan ↔ procedural`),r(u,n,`normalScale`,0,4,.01,`normal strength`),r(u,n,`stoneRough`,0,2,.01,`roughness gain`),r(u,n,`stoneRoughFloor`,0,1,.01,`minimum roughness`),r(u,n,`stoneAO`,0,1,.01,`occlusion`),r(u,n,`envIntensity`,0,3,.01,`env (IBL)`),r(u,n,`stoneDesat`,0,1,.01,`desaturate the scan`),r(u,n,`stoneGrade`,0,1,.01,`grade toward concrete`),u.addColor(n,`colorStoneGrade`).name(`concrete tint`),r(u,n,`breakPale`,0,1.5,.01,`fresh fracture paling`),r(u,n,`grime`,0,1.5,.01,`weathering streaks`),r(u,n,`damp`,0,1.5,.01,`damp root`),r(u,n,`dampHeight`,.01,1,.01,`how far up the root reaches`),r(u,n,`dustCoat`,0,1.5,.01,`settled dust coating`),r(u,n,`dustCoatSharp`,.05,6,.05,`how up-facing it must be`),r(u,n,`dustCoatScale`,.1,8,.05,`coat patchiness`),r(u,n,`coatDelay`,0,3,.01,`delay before it settles (s)`),r(u,n,`coatTime`,.05,8,.05,`time it takes to build (s)`),u.addColor(n,`colorStone`).name(`fallback light`),u.addColor(n,`colorStoneDeep`).name(`fallback dark`),u.addColor(n,`colorDustCoat`).name(`dust coating`),u.addColor(n,`colorDamp`).name(`damp root`);let d=t.addFolder(`2 · Cement dust`);r(d,n,`dustRate`,0,900,1,`rate along the front`),r(d,n,`dustSize`,.05,6,.01,`puff size`),r(d,n,`dustSpread`,.5,12,.05,`growth over its life`),r(d,n,`dustSpeed`,0,12,.05,`speed`),r(d,n,`dustLifetime`,.2,12,.05,`lifetime`),r(d,n,`dustOpacity`,0,.6,.002,`opacity`),r(d,n,`dustRise`,-2,2,.01,`rise (negative = it falls)`),r(d,n,`dustTurbulence`,0,3,.01,`turbulence`),r(d,n,`dustDrag`,0,6,.01,`drag`),r(d,n,`breachDust`,0,30,1,`per stone breaking through`),r(d,n,`settleDust`,0,2,.01,`rate once it stands`),r(d,n,`plumeDust`,0,400,1,`plume burst`),r(d,n,`plumeSpeed`,0,20,.1,`plume speed`),e.gradient(d,n,`colorDust`,`Dust gradient`);let f=d.addFolder(`The rolling ring`);r(f,n,`ringRate`,0,3e3,10,`rate across the ring`),r(f,n,`ringJets`,4,48,1,`emission points`),r(f,n,`ringRadius`,.5,24,.1,`reach (m)`),r(f,n,`ringSpeed`,0,24,.1,`outward speed (m/s)`),r(f,n,`ringLift`,0,1.5,.01,`upward share`),r(f,n,`ringSize`,.1,8,.05,`puff size`),r(f,n,`ringThickness`,.05,4,.05,`band depth (m)`),r(f,n,`ringTime`,.1,3,.02,`how long it rolls (s)`);let p=t.addFolder(`3 · Geometric shrapnel`);r(p,n,`shrapnelCount`,0,96,1,`chunks thrown`),r(p,n,`shrapnelSize`,.02,1.2,.005,`chunk radius (m)`),r(p,n,`shrapnelSizeJitter`,0,.95,.01,`size jitter`),r(p,n,`shrapnelSpeed`,0,40,.1,`launch speed (m/s)`),r(p,n,`shrapnelSpread`,0,3,.01,`outward share`),r(p,n,`shrapnelLift`,0,3,.01,`upward share`),r(p,n,`shrapnelGravity`,-60,0,.5,`gravity`),r(p,n,`shrapnelSpin`,0,30,.1,`tumble (rad/s)`),r(p,n,`shrapnelBounce`,0,.9,.01,`bounce`),r(p,n,`shrapnelFriction`,0,1,.01,`floor friction`),r(p,n,`shrapnelPuffSpeed`,0,20,.1,`puff threshold (m/s)`),r(p,n,`shrapnelDarken`,0,.9,.01,`darken toward silhouette`),r(p,n,`shrapnelTexScale`,.05,2,.01,`grain scale × stone`);let m=p.addFolder(`Grit`);r(m,n,`gritRate`,0,400,1,`rate along the front`),r(m,n,`gritSize`,.005,.4,.005,`chip size`),r(m,n,`gritSpeed`,0,24,.1,`speed`),r(m,n,`gritGravity`,-60,0,.5,`gravity`),r(m,n,`gritLifetime`,.1,6,.05,`lifetime`),r(m,n,`breachGrit`,0,30,1,`per stone breaking through`),r(m,n,`blastGrit`,0,600,1,`thrown at the impact`),r(m,n,`trickleRate`,0,80,.5,`trickle off the faces`),e.gradient(m,n,`colorGrit`,`Grit gradient`);let h=p.addFolder(`Suspended powder`);r(h,n,`moteRate`,0,300,1,`rate`),r(h,n,`moteSize`,.01,.8,.005,`size`),r(h,n,`moteLifetime`,.2,12,.05,`lifetime`),r(h,n,`moteFall`,-2,2,.01,`fall (negative = it settles)`),r(h,n,`moteTurbulence`,0,3,.01,`turbulence`),r(h,n,`moteGlow`,0,3,.01,`glow — keep it low`),r(h,n,`moteOpacity`,0,1,.01,`opacity`),r(h,n,`blastMotes`,0,600,1,`thrown at the impact`),e.gradient(h,n,`colorMote`,`Powder gradient`);let g=t.addFolder(`4 · Fissure scars`),_=g.addFolder(`The crater`);r(_,n,`craterRadius`,.3,14,.05,`crater radius (m)`),r(_,n,`plateCells`,8,140,1,`pieces`),r(_,n,`plateDepth`,.01,.4,.005,`slab thickness × radius`),r(_,n,`plateBias`,.15,1.2,.01,`fineness in the middle`),r(_,n,`plateRagged`,0,.6,.01,`outline raggedness`),r(_,n,`plateGap`,0,.3,.005,`seam opening`),r(_,n,`plateHeave`,0,.4,.005,`heave × radius`),r(_,n,`plateTilt`,0,1.4,.01,`piece cant (rad)`),r(_,n,`plateGrowth`,.5,40,.1,`fracture speed (m/s)`),r(_,n,`plateWallDark`,0,1,.01,`depth of shade in a crack`),r(_,n,`plateSeamDust`,0,1.5,.01,`powder along the seams`),r(_,n,`plateCoat`,0,1.5,.01,`its share of the settled dust`);let v=g.addFolder(`The cracks`);r(v,n,`fissureRadius`,.5,24,.1,`reach (m)`),r(v,n,`fissureLife`,.5,30,.1,`how long they linger (s)`),r(v,n,`fissureArms`,2,14,1,`main arms`),r(v,n,`fissureWander`,0,4,.01,`how hard an arm veers`),r(v,n,`fissureWidth`,.05,3,.01,`ribbon width (m)`),r(v,n,`fissureBranches`,0,1,.01,`branch density`),r(v,n,`fissureBranchLength`,0,1,.01,`branch length`),r(v,n,`fissureOpen`,.02,.9,.01,`opening ÷ ribbon`),r(v,n,`fissureLip`,0,2,.01,`dust rim`),r(v,n,`fissureDepth`,0,1,.01,`darkness in the opening`),r(v,n,`fissureBreak`,0,1,.01,`edge break-up`),r(v,n,`fissureBreakScale`,.2,8,.05,`break-up scale`),r(v,n,`fissureGrowth`,1,60,.5,`growth speed (m/s)`),v.addColor(n,`colorFissure`).name(`the dark`),v.addColor(n,`colorFissureLip`).name(`the dust rim`);let y=g.addFolder(`Marks along the line`);r(y,n,`scarRate`,.1,12,.05,`marks per metre`),r(y,n,`scarSpread`,.2,5,.05,`mark radius × half-width`),r(y,n,`scarLife`,.5,30,.1,`how long they linger (s)`),r(y,n,`scarWidth`,.05,2,.01,`branch width`),r(y,n,`scarIntensity`,0,2,.01,`intensity`),y.addColor(n,`colorScarA`).name(`broken stone`),y.addColor(n,`colorScarB`).name(`mark highlight`);let b=t.addFolder(`5 · Kinetic air`);r(b,n,`warpLife`,.1,5,.05,`how long it lasts (s)`),r(b,n,`warpRadius`,.5,30,.1,`ring reach (m)`),r(b,n,`warpThickness`,.05,4,.05,`wave packet depth (m)`),r(b,n,`warpRipples`,.5,30,.1,`bands inside it`),r(b,n,`warpChop`,0,3,.01,`wavefront break-up (m)`),r(b,n,`warpChopScale`,.2,10,.05,`break-up scale`),r(b,n,`warpStrength`,0,6,.01,`ring strength`),r(b,n,`warpColumn`,0,6,.01,`column strength`),r(b,n,`warpColumnWidth`,.5,20,.1,`column width (m)`),r(b,n,`warpColumnHeight`,.5,20,.1,`column height (m)`),r(b,n,`warpScale`,.1,8,.05,`churn scale`),r(b,n,`warpSpeed`,0,10,.05,`churn speed`);let x=t.addFolder(`The strike, camera & light`);r(x,n,`shockRadius`,.5,20,.05,`shock ring (m)`),r(x,n,`impactShake`,0,1.5,.005,`impact shake`),r(x,n,`shakeDuration`,.05,3,.01,`shake decay`),r(x,n,`rumble`,0,.3,.002,`travel rumble`),r(x,n,`impactFlash`,0,1,.005,`impact flash`),x.addColor(n,`colorShockA`).name(`shock inner`),x.addColor(n,`colorShockB`).name(`shock outer`),x.addColor(n,`colorFlash`).name(`impact flash`);let S=t.addFolder(`Dynamic light`);r(S,n,`lightIntensity`,0,160,.5,`light intensity`),r(S,n,`lightRadius`,.5,60,.1,`light radius`),r(S,n,`lightSettle`,0,1,.01,`how far it falls`),S.addColor(n,`lightColor`).name(`light colour`),this.quakeFolder=t}_buildInk(){let t=this.gui.addFolder(`🖌  Sumi Tide`),n=w.ink,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,.5,14,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,300,1,`stroke speed`),r(i,n,`floodTime`,.05,3,.01,`flood time`),r(i,n,`drainTime`,.05,4,.01,`throat opens after`),r(i,n,`lifetime`,.2,16,.05,`hold time`),r(i,n,`fadeTime`,.05,6,.01,`drain time`),r(i,n,`cooldown`,0,8,.05,`cooldown`),e.castAnimation(i,n);let a=t.addFolder(`The swell`);r(a,n,`swellRate`,.05,6,.05,`envelope speed`),r(a,n,`swellSharp`,.2,6,.05,`surge sharpness`),r(a,n,`swellDepth`,0,2,.01,`modulation depth`),r(a,n,`tideThreshold`,.05,.98,.01,`surge threshold`),r(a,n,`tideRipple`,0,3,.01,`ripple brightness`),r(a,n,`tideSpray`,0,200,1,`spray / surge`),r(a,n,`tideShake`,0,.5,.002,`camera knock`);let o=t.addFolder(`The stroke`);r(o,n,`handHeight`,0,2.5,.01,`hand height`),r(o,n,`handForward`,-1,3,.01,`hand forward`),r(o,n,`handSide`,-1.5,1.5,.01,`hand side`),r(o,n,`trailInk`,0,200,1,`flecks / metre`),r(o,n,`trailSpray`,0,200,1,`spray / metre`);let s=t.addFolder(`The paper wash`);r(s,n,`washRadius`,.5,3,.01,`sheet radius`),r(s,n,`washOpacity`,0,1.5,.01,`opacity`),r(s,n,`washBleed`,.02,3,.01,`edge bleed`),r(s,n,`washDeckle`,0,1,.01,`torn edge`),r(s,n,`washDeckleScale`,.2,8,.05,`tear scale`),r(s,n,`washTooth`,0,1.5,.01,`paper tooth`),r(s,n,`washToothScale`,.5,20,.1,`tooth / metre`),r(s,n,`washFibre`,0,1,.01,`fibres`),r(s,n,`washFibreScale`,.2,8,.05,`fibre scale`),r(s,n,`washDry`,0,1,.01,`survives drying`),s.addColor(n,`colorPaper`).name(`sheet`),s.addColor(n,`colorPaperShade`).name(`sheet, shaded`);let c=t.addFolder(`The ink`);r(c,n,`inkRadius`,.2,2,.01,`puddle radius`),r(c,n,`inkOpacity`,0,1.5,.01,`opacity`),r(c,n,`inkFeather`,.01,1.5,.005,`edge feather`),r(c,n,`inkTendril`,0,1.5,.01,`wicking fingers`),r(c,n,`inkTendrilScale`,.2,12,.05,`finger scale`),r(c,n,`inkEdge`,0,2,.01,`stranded rim`),r(c,n,`inkEdgeWidth`,.02,2,.01,`rim width`),r(c,n,`granulation`,0,1.5,.01,`granulation`),r(c,n,`granulationScale`,.5,20,.1,`granulation scale`),r(c,n,`inkSwirl`,0,5,.01,`veil winding`),r(c,n,`inkVeil`,0,2,.01,`ink in the water`),r(c,n,`inkVeilScale`,.05,4,.01,`veil scale`),r(c,n,`inkVeilSharp`,.2,8,.05,`strand sharpness`),c.addColor(n,`colorInk`).name(`pigment`),c.addColor(n,`colorInkWash`).name(`thinned ink`);let l=t.addFolder(`The water`);r(l,n,`waterOpacity`,0,1.5,.01,`opacity`),r(l,n,`waterDepth`,.1,4,.01,`darkening with depth`),r(l,n,`ripple`,0,.4,.001,`wave amplitude`),r(l,n,`rippleScale`,.05,6,.01,`waves / metre`),r(l,n,`rippleSpeed`,-4,4,.01,`wave speed`),r(l,n,`chop`,0,2,.01,`chop`),r(l,n,`chopScale`,.5,16,.05,`chop scale`),r(l,n,`sheen`,0,4,.01,`specular`),r(l,n,`gloss`,0,1,.01,`gloss tightness`),r(l,n,`caustic`,0,3,.01,`caustics`),r(l,n,`causticScale`,.1,8,.05,`caustic scale`),r(l,n,`causticSpeed`,-3,3,.01,`caustic speed`),r(l,n,`rimFoam`,0,3,.01,`foam at the wall`),r(l,n,`rimFoamWidth`,.02,2,.01,`foam width`),r(l,n,`poolHeight`,.005,.3,.002,`hover height`),r(l,n,`poolOpacity`,0,2,.01,`floor opacity`),l.addColor(n,`colorWater`).name(`water`),l.addColor(n,`colorWaterDeep`).name(`deep water`),l.addColor(n,`colorFoam`).name(`foam`),l.addColor(n,`colorRim`).name(`rim light`);let u=t.addFolder(`The throat`);r(u,n,`throatSize`,.02,1,.005,`throat radius`),r(u,n,`throatDepth`,0,1.5,.01,`how black`),r(u,n,`throatLip`,.01,1,.005,`lip width`),r(u,n,`throatSpin`,-6,6,.01,`vortex speed`);let d=t.addFolder(`The brush ripples`);r(d,n,`rings`,0,8,1,`rings in flight`),r(d,n,`ringSpeed`,0,3,.01,`radii / second`),r(d,n,`ringWidth`,.01,1,.005,`stroke width`),r(d,n,`ringTaper`,0,1,.01,`taper`),r(d,n,`ringInk`,0,2,.01,`ink`),r(d,n,`ringFoam`,0,2,.01,`leading white`),r(d,n,`ringBristle`,0,1,.01,`dry-brush skips`),r(d,n,`ringBristleScale`,.5,30,.1,`skip scale`),r(d,n,`ringWobble`,0,.5,.005,`radius wander`),r(d,n,`ringWobbleScale`,.2,10,.05,`wander scale`),r(d,n,`ringReach`,.2,4,.01,`how far they run`);let f=t.addFolder(`The splatter`);r(f,n,`splatter`,0,1,.01,`fleck density`),r(f,n,`splatterScale`,.1,6,.01,`cells / metre`),r(f,n,`splatterSize`,.05,1.5,.01,`fleck size`),r(f,n,`splatterTail`,0,8,.05,`teardrop tail`),r(f,n,`splatterSpread`,.5,3,.01,`how far thrown`);let p=t.addFolder(`The crown`);r(p,n,`crownHeight`,.1,8,.05,`wall height`),r(p,n,`crownRise`,.02,2,.01,`rise time`),r(p,n,`crownFall`,.05,6,.01,`fall-back time`),r(p,n,`crownFingers`,3,60,1,`scallops`),r(p,n,`crownFingerDepth`,0,1,.01,`scallop depth`),r(p,n,`crownFlare`,-.5,1.5,.01,`outward lean`),r(p,n,`crownCurl`,-.5,1,.01,`crest curl`),r(p,n,`crownLean`,0,2,.01,`lean as it falls`),r(p,n,`crownWobble`,0,.5,.005,`radius wander`),r(p,n,`crownWobbleScale`,.2,10,.05,`wander scale`),r(p,n,`crownSpin`,-2,2,.005,`scallop travel`),r(p,n,`crownTear`,0,1.5,.01,`crest tearing`),r(p,n,`crownTearScale`,.2,12,.05,`tear scale`),r(p,n,`crownFoam`,0,4,.01,`crest foam`),r(p,n,`crownFresnel`,0,4,.01,`rim light (scale)`),r(p,n,`crownStreak`,0,2,.01,`ink streaks`),r(p,n,`crownStreakScale`,.5,20,.1,`streak scale`),r(p,n,`crownInk`,0,1.5,.01,`how stained`),r(p,n,`crownOpacity`,0,2,.01,`opacity`),r(p,n,`crownGlow`,0,4,.01,`glow`),r(p,n,`crownSoftFade`,.02,3,.01,`soft fade, metres`);let m=t.addFolder(`The column`);r(m,n,`columnHeight`,.2,12,.05,`jet height`),r(m,n,`columnRise`,.02,2,.01,`rise time`),r(m,n,`columnHold`,0,4,.01,`hold time`),r(m,n,`columnFall`,.05,5,.01,`fall time`),r(m,n,`columnFoot`,.02,1.5,.01,`radius at the foot`),r(m,n,`columnNeck`,.01,1,.005,`radius at the neck`),r(m,n,`columnHead`,.01,1.5,.005,`radius at the head`),r(m,n,`columnWobble`,0,1,.005,`off plumb`),r(m,n,`columnWobbleScale`,.2,10,.05,`wander scale`),r(m,n,`columnSpin`,-3,3,.01,`twist as it climbs`),r(m,n,`columnTear`,0,1.5,.01,`head tearing`),r(m,n,`columnInk`,0,1,.01,`how black`),r(m,n,`columnFoam`,0,3,.01,`foam`),r(m,n,`columnFresnel`,0,4,.01,`rim light (scale)`),r(m,n,`columnOpacity`,0,2,.01,`opacity`);let h=t.addFolder(`The suspended ink`);r(h,n,`wispSteps`,6,64,1,`march steps (cost)`),r(h,n,`wispHeight`,.2,12,.05,`how high it hangs`),r(h,n,`wispDensity`,0,6,.01,`density`),r(h,n,`wispAbsorb`,.05,6,.01,`absorption`),r(h,n,`wispScale`,.05,3,.005,`features / metre`),r(h,n,`wispDetail`,.2,6,.05,`filament scale`),r(h,n,`wispFilament`,0,1,.01,`strands vs clouds`),r(h,n,`wispThreshold`,0,.9,.01,`carve threshold`),r(h,n,`wispRise`,-3,3,.01,`climb speed`),r(h,n,`wispStretch`,.05,2,.01,`vertical stretch`),r(h,n,`wispTwist`,-8,8,.05,`twist over height`),r(h,n,`wispSpin`,-1,1,.005,`whole-volume spin`),r(h,n,`wispWind`,0,6,.05,`vortex near the axis`),r(h,n,`wispFunnel`,0,1,.01,`hollow middle`),r(h,n,`wispEdge`,0,1,.01,`wall softness`),r(h,n,`wispFlare`,-.4,1.5,.01,`opening with height`),r(h,n,`wispSkirt`,0,1,.01,`spill past the edge`),r(h,n,`wispFalloff`,.1,5,.01,`thinning upward`),r(h,n,`wispLobe`,0,1,.01,`wall wander`),r(h,n,`wispTear`,0,.6,.005,`top tearing`),r(h,n,`wispLight`,0,3,.01,`daylight through`),r(h,n,`wispShadow`,0,8,.05,`self-shadow`),r(h,n,`wispShadowStep`,.05,4,.05,`shadow tap, metres`),r(h,n,`wispAmbient`,0,1,.005,`ambient`),r(h,n,`wispSaturate`,0,5,.01,`deepening with density`),r(h,n,`wispOpacity`,0,2,.01,`opacity`),r(h,n,`wispClear`,0,1,.01,`parts for held bodies`),r(h,n,`wispClearSize`,.2,3,.01,`parting width, metres`),r(h,n,`wispClearFade`,.1,4,.05,`parting closes over`),h.addColor(n,`colorWispDeep`).name(`thick ink`),h.addColor(n,`colorWispBody`).name(`body`),h.addColor(n,`colorWispEdge`).name(`thin ink`),h.addColor(n,`colorWispLight`).name(`daylight through`);let g=t.addFolder(`Surface refraction`);r(g,n,`warpStrength`,0,4,.01,`strength`),r(g,n,`warpRipple`,0,3,.01,`from the rings`),r(g,n,`warpScale`,.1,8,.05,`chop scale`),r(g,n,`warpSpeed`,-3,3,.01,`chop speed`);let _=t.addFolder(`The swallow`),v=n.grip;r(_,v,`flow`,0,20,.1,`inward current, m/s`),r(_,v,`swirl`,0,20,.1,`tangential current, m/s`),r(_,v,`tumble`,0,4,.01,`body spin, rev/s`),r(_,v,`sink`,0,20,.1,`downward current, m/s`),r(_,v,`grab`,.1,12,.05,`how fast it takes hold`),r(_,v,`winch`,0,12,.05,`held to the spiral how hard`),r(_,v,`windUp`,.05,3,.01,`takes hold over`),r(_,v,`wade`,0,2,.01,`floor drops by`),r(_,v,`float`,0,2,.01,`carried at height`),r(_,v,`crest`,0,2,.01,`higher at the axis, x`),r(_,v,`buoy`,0,12,.05,`held there how hard`),r(_,v,`rise`,.1,8,.05,`fastest it is lifted`),r(_,v,`hold`,0,3,.01,`turns on the surface for`),r(_,v,`spiral`,.2,8,.05,`winds in over`),r(_,v,`depth`,.5,12,.1,`how deep they go`),r(_,v,`impulse`,0,20,.1,`blow, inward`),r(_,v,`lift`,0,12,.1,`blow, upward`),r(_,v,`spin`,0,4,.01,`blow, torque`),r(_,v,`splashDroplets`,0,200,1,`splash droplets`),r(_,v,`splashSpray`,0,200,1,`splash spray`),r(_,v,`splashFoam`,0,3,.01,`splash ring`),r(_,v,`splashShake`,0,.5,.002,`splash knock`);let y=t.addFolder(`Particles`);r(y,n,`dropletRate`,0,400,1,`droplets / second`),r(y,n,`dropletSpeed`,0,14,.05,`droplet speed`),r(y,n,`dropletLifetime`,.05,6,.05,`droplet life`),r(y,n,`dropletSize`,.01,.6,.005,`droplet size`),r(y,n,`sprayRate`,0,400,1,`spray / second`),r(y,n,`spraySpeed`,0,12,.05,`spray speed`),r(y,n,`sprayLifetime`,.05,6,.05,`spray life`),r(y,n,`spraySize`,.01,.8,.005,`spray size`),r(y,n,`fleckRate`,0,400,1,`flecks / second`),r(y,n,`fleckSpeed`,0,12,.05,`fleck speed`),r(y,n,`fleckLifetime`,.05,6,.05,`fleck life`),r(y,n,`fleckSize`,.01,.6,.005,`fleck size`),r(y,n,`hazeRate`,0,200,1,`haze / second`),r(y,n,`hazeSpeed`,0,8,.05,`haze speed`),r(y,n,`hazeLifetime`,.05,8,.05,`haze life`),r(y,n,`hazeSize`,.05,4,.01,`haze size`),e.gradient(y,n,`colorDroplet`,`Droplet gradient`),e.gradient(y,n,`colorSpray`,`Spray gradient`),e.gradient(y,n,`colorFleck`,`Fleck gradient`),e.gradient(y,n,`colorHaze`,`Haze gradient`);let b=t.addFolder(`The flood`);r(b,n,`burstSize`,.1,12,.05,`spray dome`),r(b,n,`burstIntensity`,0,4,.01,`dome brightness`),r(b,n,`shockRadius`,.5,25,.1,`shock ring`),r(b,n,`stainRadius`,.5,16,.1,`stain radius`),r(b,n,`stainLife`,.5,20,.1,`stain life`),r(b,n,`stainIntensity`,0,3,.01,`stain strength`),r(b,n,`floodShake`,0,2,.005,`flood shake`),r(b,n,`shakeDuration`,.05,3,.01,`shake decay`),r(b,n,`floodFlash`,0,1,.005,`flood flash`),r(b,n,`rumble`,0,.3,.002,`travel rumble`),r(b,n,`holdShake`,0,.3,.002,`hold rumble`),b.addColor(n,`colorShockA`).name(`shock inner`),b.addColor(n,`colorShockB`).name(`shock outer`),b.addColor(n,`colorStain`).name(`stain`),b.addColor(n,`colorFlash`).name(`flood flash`),b.addColor(n,`colorBurstA`).name(`dome core`),b.addColor(n,`colorBurstB`).name(`dome body`),b.addColor(n,`colorBurstC`).name(`dome edge`);let x=t.addFolder(`Dynamic light`);r(x,n,`lightIntensity`,0,160,.5,`light intensity`),r(x,n,`lightRadius`,.5,60,.1,`light radius`),r(x,n,`lightHeight`,0,2,.01,`height in the crown`),r(x,n,`lightSwell`,0,2,.01,`swell owns`),x.addColor(n,`lightColor`).name(`light colour`),this.inkFolder=t}_buildAstral(){let t=this.gui.addFolder(`🕳  Astral Void Blast`),n=w.astral,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,.5,14,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,300,1,`seed speed`),r(i,n,`lifetime`,.2,16,.05,`hold time`),r(i,n,`fadeTime`,.05,6,.01,`collapse time`),r(i,n,`cooldown`,0,8,.05,`cooldown`),r(i,n,`handHeight`,0,2.5,.01,`hand height`),r(i,n,`handForward`,-1,3,.01,`hand forward`),r(i,n,`handSide`,-2,2,.01,`hand side`),r(i,n,`trailStars`,0,200,1,`trail stars / metre`),e.castAnimation(i,n);let a=t.addFolder(`1 · The singularity`);r(a,n,`coreRadius`,.05,4,.01,`shadow radius`),r(a,n,`coreHeight`,0,8,.05,`height off the floor`),r(a,n,`seedSize`,.02,1,.01,`seed size, x radius`),r(a,n,`coreSwell`,.02,2,.01,`inflates over (s)`),r(a,n,`coreBloom`,1,5,.01,`inflates to, x radius`),r(a,n,`corePinch`,.02,1.5,.01,`collapse takes (s)`),r(a,n,`burstTime`,.05,3,.01,`nebula opens over (s)`),r(a,n,`haloReach`,1.5,20,.1,`halo reach, x horizon`),r(a,n,`ringWidth`,.005,.4,.002,`photon ring width`),r(a,n,`ringGlow`,0,30,.1,`photon ring glow`),r(a,n,`ringBeam`,0,1.5,.01,`beamed side`),r(a,n,`ringSpin`,-3,3,.01,`beam travel, rev/s`),r(a,n,`haloGlow`,0,6,.01,`halo glow`),r(a,n,`haloFalloff`,.2,8,.05,`halo falloff`),r(a,n,`haloWind`,0,10,.05,`halo winding`),r(a,n,`haloSpin`,-3,3,.01,`halo spin, rev/s`),r(a,n,`haloFilament`,0,1,.01,`torn into strands`),r(a,n,`haloFilamentScale`,.2,10,.05,`strand scale`),a.addColor(n,`colorPhoton`).name(`photon ring`),a.addColor(n,`colorHalo`).name(`halo, near`),a.addColor(n,`colorHaloCool`).name(`halo, far`);let o=t.addFolder(`2 · The lens`);r(o,n,`lensReach`,2,40,.1,`reach, x horizon`),r(o,n,`lensBend`,0,2,.01,`deflection, x radius`),r(o,n,`lensDrag`,0,1.5,.01,`frame dragging`);let s=t.addFolder(`3 · The nebula`);r(s,n,`nebulaRadius`,.5,24,.1,`reach, metres`),r(s,n,`nebulaCavity`,.5,5,.01,`eye, x horizon`),r(s,n,`nebulaSteps`,6,72,1,`march steps`),r(s,n,`nebulaDensity`,0,12,.05,`density`),r(s,n,`nebulaAbsorb`,0,6,.01,`opacity along the ray`),r(s,n,`nebulaGlow`,0,8,.01,`emission`),r(s,n,`nebulaScale`,.05,2,.01,`features / metre`),r(s,n,`nebulaDetail`,.5,8,.05,`filament scale`),r(s,n,`nebulaFilament`,0,1,.01,`strands vs clouds`),r(s,n,`nebulaThreshold`,.05,.95,.01,`carve threshold`),r(s,n,`nebulaEdge`,.05,1,.01,`outer softness`),r(s,n,`nebulaFlatten`,.1,1.5,.01,`disc vs ball`),r(s,n,`nebulaArms`,1,9,1,`spiral arms`),r(s,n,`nebulaArmSharp`,.2,6,.05,`arm sharpness`),r(s,n,`nebulaArmWeight`,0,1,.01,`arm weight`),r(s,n,`nebulaWind`,0,10,.05,`differential winding`),r(s,n,`nebulaTwist`,-6,6,.05,`twist with height`),r(s,n,`nebulaSpin`,-3,3,.01,`field spin, rev/s`),r(s,n,`nebulaRise`,-3,3,.01,`field climb`),r(s,n,`nebulaSpikes`,0,24,1,`golden spears`),r(s,n,`nebulaSpikeSharp`,1,24,.5,`spear sharpness`),r(s,n,`nebulaSpikeReach`,.1,2,.01,`spear reach`),r(s,n,`nebulaSpikeGlow`,0,3,.01,`spear glow`),r(s,n,`nebulaHeatFalloff`,.2,8,.05,`gold to violet`),r(s,n,`nebulaBeam`,0,2,.01,`doppler beaming`),r(s,n,`nebulaOpacity`,0,2,.01,`opacity`),s.addColor(n,`colorNebulaEdge`).name(`thin gas`),s.addColor(n,`colorNebulaBody`).name(`body`),s.addColor(n,`colorNebulaHot`).name(`hot`),s.addColor(n,`colorNebulaCore`).name(`the throat`);let c=t.addFolder(`4 · The void-shards`);r(c,n,`shardSize`,.05,2,.01,`size, metres`),r(c,n,`shardSpread`,.2,4,.01,`thrown to, x footprint`),r(c,n,`shardStagger`,0,8,.05,`arrivals spread over (s)`),r(c,n,`shardLife`,.2,8,.05,`one fall takes (s)`),r(c,n,`shardOrbit`,0,4,.01,`infall winding`),r(c,n,`shardLoft`,0,2,.01,`out of the plane`),r(c,n,`shardTumble`,0,8,.05,`tumble, rev/s`),r(c,n,`shardCrush`,.2,.99,.01,`crushed after`),r(c,n,`shardFresnel`,0,6,.01,`rim`),r(c,n,`shardFresnelPower`,.5,8,.05,`rim tightness`),r(c,n,`shardVein`,0,6,.01,`veins`),r(c,n,`shardVeinScale`,.5,20,.1,`vein scale`),r(c,n,`shardVeinSharp`,.5,8,.05,`vein sharpness`),r(c,n,`shardGlint`,0,4,.01,`facet glint`),r(c,n,`shardGlintScale`,2,80,.5,`glint scale`),r(c,n,`shardHeatGlow`,0,16,.1,`white-out`),r(c,n,`shardCoreBleed`,0,6,.01,`lit by the hole`),r(c,n,`shardCoreRadius`,.5,20,.1,`... how far, metres`),r(c,n,`shardRoughness`,0,1,.01,`roughness`),r(c,n,`shardMetalness`,0,1,.01,`metalness`),r(c,n,`shardEnvIntensity`,0,3,.01,`reflections`),c.addColor(n,`colorShardBody`).name(`body`),c.addColor(n,`colorShardFacet`).name(`lit facet`),c.addColor(n,`colorShardRim`).name(`rim`),c.addColor(n,`colorShardVein`).name(`veins`),c.addColor(n,`colorShardHot`).name(`white-out`);let l=t.addFolder(`5 · The shockwave`);r(l,n,`shockRadius`,1,40,.1,`reach, metres`),r(l,n,`shockSpeed`,1,60,.5,`speed, m/s`),r(l,n,`shockHeight`,0,.3,.002,`hover, metres`),r(l,n,`shockWidth`,.05,5,.01,`packet depth, metres`),r(l,n,`shockLift`,0,3,.01,`crest lift, metres`),r(l,n,`shockWobble`,0,3,.01,`front wander, metres`),r(l,n,`shockWobbleScale`,.2,10,.05,`wander scale`),r(l,n,`shockSpokes`,0,80,1,`filaments`),r(l,n,`shockSpokeSharp`,.2,8,.05,`filament sharpness`),r(l,n,`shockSpokeDrift`,-4,4,.01,`filament drift`),r(l,n,`shockEdge`,0,4,.01,`leading line`),r(l,n,`shockTrail`,0,2,.01,`wash behind`),r(l,n,`shockGrain`,0,2,.01,`grain`),r(l,n,`shockGrainScale`,.1,8,.05,`grain scale`),r(l,n,`shockGlow`,0,8,.01,`glow`),r(l,n,`shockOpacity`,0,2,.01,`opacity`),l.addColor(n,`colorShockHot`).name(`crest`),l.addColor(n,`colorShockBody`).name(`body`),l.addColor(n,`colorShockCool`).name(`wash`),r(l,n,`warpStrength`,0,6,.01,`air displacement`),r(l,n,`warpWidth`,.05,5,.01,`pressure depth`),r(l,n,`warpRipples`,.5,20,.1,`pressure bands`),r(l,n,`warpChop`,0,2,.01,`pressure break-up`),r(l,n,`warpChopScale`,.2,10,.05,`break-up scale`);let u=t.addFolder(`The flare`);r(u,n,`churnRate`,.05,8,.05,`envelope speed`),r(u,n,`churnSharp`,.2,8,.05,`flare sharpness`),r(u,n,`churnDepth`,0,2,.01,`modulation depth`),r(u,n,`flareThreshold`,.05,.98,.01,`flare threshold`),r(u,n,`flareEmbers`,0,300,1,`gold / flare`),r(u,n,`flareStars`,0,300,1,`stars / flare`),r(u,n,`flareShake`,0,.5,.002,`camera knock`);let d=t.addFolder(`The swallow`),f=n.grip;r(d,f,`reach`,.5,5,.01,`fishes within, x footprint`),r(d,f,`well`,.1,3,.01,`half-strength at, x footprint`),r(d,f,`pull`,0,30,.1,`inward pull, m/s`),r(d,f,`swirl`,0,30,.1,`tangential, m/s`),r(d,f,`tumble`,0,4,.01,`body spin, rev/s`),r(d,f,`cartwheel`,0,2,.01,`end-over-end`),r(d,f,`windUp`,.05,3,.01,`takes hold over`),r(d,f,`buoy`,0,2,.01,`weight carried`),r(d,f,`grab`,.1,12,.05,`how fast it takes hold`),r(d,f,`spiral`,0,8,.05,`given to wind in for`),r(d,f,`swallow`,.5,8,.05,`the mouth, x horizon`),r(d,f,`devour`,.1,8,.05,`consumed at, bodies/s`),r(d,f,`impulse`,0,20,.1,`blow, inward`),r(d,f,`lift`,0,12,.1,`blow, upward`),r(d,f,`spin`,0,4,.01,`blow, torque`),r(d,f,`swallowEmbers`,0,300,1,`gold / body`),r(d,f,`swallowStars`,0,300,1,`stars / body`),r(d,f,`swallowShake`,0,.5,.002,`swallow knock`);let p=t.addFolder(`Particles`);r(p,n,`starRate`,0,900,5,`stars / second`),r(p,n,`starSize`,.01,.5,.005,`star size`),r(p,n,`starLifetime`,.1,6,.05,`star life`),r(p,n,`starShell`,.2,3,.01,`born at, x footprint`),r(p,n,`starLoft`,0,2,.01,`out of the plane`),r(p,n,`starSwirl`,-12,12,.05,`orbit, rad/s`),r(p,n,`starInfall`,0,1,.01,`how far the orbit collapses`),r(p,n,`emberRate`,0,400,1,`gold / second`),r(p,n,`emberSpeed`,0,20,.05,`gold speed`),r(p,n,`emberLifetime`,.05,6,.05,`gold life`),r(p,n,`emberSize`,.01,.6,.005,`gold size`),r(p,n,`chipRate`,0,200,1,`stone / second`),r(p,n,`chipSpeed`,0,20,.05,`stone speed`),r(p,n,`chipLifetime`,.05,6,.05,`stone life`),r(p,n,`chipSize`,.01,.6,.005,`stone size`),r(p,n,`dustRate`,0,200,1,`dust / second`),r(p,n,`dustSpeed`,0,12,.05,`dust speed`),r(p,n,`dustLifetime`,.05,8,.05,`dust life`),r(p,n,`dustSize`,.05,5,.01,`dust size`),e.gradient(p,n,`colorStar`,`Star gradient`),e.gradient(p,n,`colorEmber`,`Gold gradient`),e.gradient(p,n,`colorChip`,`Stone gradient`),e.gradient(p,n,`colorDust`,`Dust gradient`);let m=t.addFolder(`The collapse`);r(m,n,`implodeStars`,0,800,5,`inrush stars`),r(m,n,`implodeShake`,0,1,.005,`arrival knock`),r(m,n,`blastEmbers`,0,800,5,`blast gold`),r(m,n,`blastChips`,0,600,5,`blast stone`),r(m,n,`blastDust`,0,400,5,`blast dust`),r(m,n,`blastStars`,0,1500,10,`blast stars`),r(m,n,`blastShake`,0,3,.005,`blast shake`),r(m,n,`shakeDuration`,.05,3,.01,`shake decay`),r(m,n,`blastFlash`,0,1,.005,`blast flash`),r(m,n,`scorchRadius`,.5,16,.1,`scorch radius`),r(m,n,`scorchLife`,.5,20,.1,`scorch life`),r(m,n,`scorchIntensity`,0,3,.01,`scorch strength`),r(m,n,`rumble`,0,.3,.002,`travel rumble`),r(m,n,`holdShake`,0,.3,.002,`hold rumble`),r(m,n,`collapseFlash`,0,2,.01,`closing flash`),r(m,n,`collapseShake`,0,2,.005,`closing shake`),m.addColor(n,`colorScorch`).name(`scorch`),m.addColor(n,`colorScorchEmber`).name(`scorch ember`),m.addColor(n,`colorFlash`).name(`blast flash`),m.addColor(n,`colorCollapseFlash`).name(`closing flash`);let h=t.addFolder(`Dynamic light`);r(h,n,`lightIntensity`,0,160,.5,`light intensity`),r(h,n,`lightRadius`,.5,60,.1,`light radius`),r(h,n,`lightPulse`,0,2,.01,`flare owns`),h.addColor(n,`lightColor`).name(`light colour`),this.astralFolder=t}_buildCascade(){let t=this.gui.addFolder(`✦  Baleful Cascade`),n=w.cascade,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,.5,12,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,200,1,`shard speed`),r(i,n,`lifetime`,.5,20,.05,`stands for (s)`),r(i,n,`fadeTime`,.05,6,.01,`closes over (s)`),r(i,n,`cooldown`,0,8,.05,`cooldown`),r(i,n,`handHeight`,0,2.5,.01,`hand height`),r(i,n,`handForward`,-1,3,.01,`hand forward`),r(i,n,`handSide`,-2,2,.01,`hand side`),e.castAnimation(i,n);let a=t.addFolder(`The order it happens in`);r(a,n,`glowTime`,.02,2,.01,`glow opens over (s)`),r(a,n,`markTime`,.02,3,.01,`mark cuts on over (s)`),r(a,n,`wispDelay`,0,3,.01,`wisps start at (s)`),r(a,n,`wispTime`,.05,4,.01,`wisps rise over (s)`),r(a,n,`crownDelay`,0,4,.01,`burst starts at (s)`),r(a,n,`crownTime`,.05,4,.01,`burst forms over (s)`),r(a,n,`fireDelay`,0,3,.01,`then waits (s)`),r(a,n,`pulseRate`,0,6,.01,`bank rate`),r(a,n,`pulseDepth`,0,1.5,.01,`bank depth`);let o=t.addFolder(`4 · The ground glow`);r(o,n,`glowPool`,0,3,.01,`pool`),r(o,n,`glowPoolFalloff`,.1,6,.01,`pool falloff`),r(o,n,`glowLip`,0,4,.01,`lip`),r(o,n,`glowLipSeat`,.2,1.2,.01,`lip seat, x footprint`),r(o,n,`glowLipWidth`,.01,1,.005,`lip width (m)`),r(o,n,`glowSpill`,0,2,.01,`spill past it`),r(o,n,`glowSpillReach`,1,3,.01,`spill reach, x footprint`),r(o,n,`glowSpillFalloff`,.2,8,.05,`spill falloff`),r(o,n,`glowWobble`,0,.2,.002,`boundary wander`),r(o,n,`glowWobbleLobes`,1,16,1,`wander lobes`),r(o,n,`glowWobbleSpeed`,0,4,.01,`wander speed`),r(o,n,`glowSweep`,0,3,.01,`read head`),r(o,n,`glowSweepSpeed`,-1,1,.005,`head speed, rev/s`),r(o,n,`glowSweepWidth`,.01,.6,.005,`head width`),r(o,n,`glowGrain`,0,2,.01,`grain`),r(o,n,`glowGrainScale`,.1,8,.05,`grain scale`),r(o,n,`glowHeight`,0,.2,.001,`height off floor`),r(o,n,`glowOpacity`,0,2,.01,`opacity`),r(o,n,`glowGlow`,0,4,.01,`glow`),o.addColor(n,`colorGlowCore`).name(`core`),o.addColor(n,`colorGlowPool`).name(`pool`),o.addColor(n,`colorGlowRim`).name(`lip`);let s=t.addFolder(`1 · The decal mark`);r(s,n,`markLineWidth`,.004,.2,.002,`stroke width (m)`),r(s,n,`markLineGlow`,0,6,.01,`stroke glow`),r(s,n,`markPoints`,3,10,1,`star points`),r(s,n,`markStarSharp`,2,8,.01,`barb sharpness (2 = polygon)`),r(s,n,`markStarOuter`,.4,1.4,.01,`star reach, x footprint`),r(s,n,`markStarSpin`,-.2,.2,.001,`star spin, rev/s`),r(s,n,`markInnerScale`,.1,1,.01,`inner star, x outer`),r(s,n,`markInnerGain`,0,2,.01,`inner star weight`),r(s,n,`markDiamond`,0,3,.01,`diamond`),r(s,n,`markDiamondSeat`,.2,1.2,.01,`diamond, x footprint`),r(s,n,`markDiamondAspect`,.3,2,.01,`diamond aspect`),r(s,n,`markDiamondSpin`,-.2,.2,.001,`diamond spin, rev/s`),r(s,n,`markSpear`,0,3,.01,`spearheads`),r(s,n,`markSpearFrom`,.1,1.2,.01,`spear root, x footprint`),r(s,n,`markSpearTo`,.2,1.4,.01,`spear point, x footprint`),r(s,n,`markSpearWidth`,.005,.3,.005,`spear width`),r(s,n,`markHooks`,0,3,.01,`hooks`),r(s,n,`markHookCount`,1,12,1,`hook count`),r(s,n,`markHookSeat`,.05,.8,.01,`hook radius, x footprint`),r(s,n,`markHookSweep`,.1,3,.01,`hook sweep (rad)`),r(s,n,`markHookWidth`,.005,.2,.002,`hook width`),r(s,n,`markHookSpin`,-.2,.2,.001,`hook spin, rev/s`),r(s,n,`markRibs`,0,2,.01,`edge combs`),r(s,n,`markRibCount`,1,30,1,`combs per edge`),r(s,n,`markRibLength`,.02,.6,.01,`comb length`),r(s,n,`markRibWidth`,.02,.8,.01,`comb width`),r(s,n,`markTicks`,0,2,.01,`rim ticks`),r(s,n,`markTickCount`,4,120,1,`tick count`),r(s,n,`markTickSeat`,.3,1.2,.01,`tick seat, x footprint`),r(s,n,`markTickLength`,.01,.3,.005,`tick length`),r(s,n,`markHub`,0,3,.01,`hub`),r(s,n,`markHubRing`,.02,.5,.005,`hub ring, x footprint`),r(s,n,`markHubDot`,.005,.3,.005,`hub dot, x footprint`),r(s,n,`markWash`,0,2,.01,`fill inside the star`),r(s,n,`markWashFalloff`,.1,6,.05,`fill falloff`),r(s,n,`markGrain`,0,2,.01,`grain`),r(s,n,`markGrainScale`,.1,8,.05,`grain scale`),r(s,n,`markHeight`,0,.2,.001,`height off floor`),r(s,n,`markOpacity`,0,2,.01,`opacity`),r(s,n,`markGlow`,0,4,.01,`glow`),s.addColor(n,`colorMarkLine`).name(`line`),s.addColor(n,`colorMarkCore`).name(`line core`),s.addColor(n,`colorMarkDeep`).name(`deep fill`),s.addColor(n,`colorMarkWash`).name(`wash`),s.addColor(n,`colorFront`).name(`cutting edge`);let c=t.addFolder(`2 · The rising wisps`);r(c,n,`wisps`,0,28,1,`wisps`),r(c,n,`wispSeat`,.05,1.4,.01,`foot, x footprint`),r(c,n,`wispSeatJitter`,0,1,.01,`foot scatter`),r(c,n,`wispSpread`,0,3,.01,`bearing scatter`),r(c,n,`wispHeight`,.5,14,.05,`climb (m)`),r(c,n,`wispHeightJitter`,0,1,.01,`climb scatter`),r(c,n,`wispRise`,.01,1.5,.005,`climbs / second`),r(c,n,`wispLength`,.05,1.5,.01,`ribbon length`),r(c,n,`wispWander`,0,3,.01,`wander (m)`),r(c,n,`wispWanderScale`,.1,8,.05,`wander scale`),r(c,n,`wispWanderSpeed`,0,3,.01,`wander speed`),r(c,n,`wispSwirl`,-4,4,.01,`turn while climbing`),r(c,n,`wispDraw`,0,1.5,.01,`drawn into the burst`),r(c,n,`wispDrawAt`,0,.98,.01,`... starting at`),r(c,n,`wispWidth`,.005,.4,.005,`width, x climb`),r(c,n,`wispWidthBias`,.05,3,.01,`how fast it thins`),r(c,n,`wispIntensity`,0,4,.01,`intensity`),r(c,n,`wispSoftEdge`,.1,5,.05,`edge softness`),r(c,n,`wispErode`,0,1,.01,`break-up`),r(c,n,`wispErodeScale`,.2,10,.05,`break-up scale`),r(c,n,`wispErodeSpeed`,0,4,.01,`break-up speed`),r(c,n,`wispTailFade`,.01,.6,.01,`fade in over`),r(c,n,`wispHeadFade`,.01,.9,.01,`fade out over`),r(c,n,`wispSoftFade`,0,3,.01,`soft fade (m)`),r(c,n,`wispOpacity`,0,2,.01,`opacity`),r(c,n,`wispGlow`,0,4,.01,`glow`),c.addColor(n,`colorWispRoot`).name(`root`),c.addColor(n,`colorWispBody`).name(`body`),c.addColor(n,`colorWispTip`).name(`tip`);let l=t.addFolder(`3 · The core mesh burst`);r(l,n,`crownScale`,.2,5,.01,`burst size`),r(l,n,`crownHeight`,.5,10,.05,`hangs at (m)`),r(l,n,`crownRise`,0,4,.01,`climbs while forming (m)`),r(l,n,`crownBob`,0,.5,.005,`breathes (m)`),r(l,n,`crownBobSpeed`,0,3,.01,`breath speed`),r(l,n,`crownSpin`,-1,1,.005,`spin, rev/s`),r(l,n,`crownTilt`,0,1.5,.01,`nod (rad)`),r(l,n,`crownTiltSpeed`,0,1,.005,`nod speed, rev/s`),r(l,n,`crownSpears`,0,24,1,`long spears`),r(l,n,`crownBlades`,0,32,1,`blades`),r(l,n,`crownShards`,0,32,1,`short shards`),r(l,n,`spearLength`,.1,4,.01,`spear length, x size`),r(l,n,`bladeLength`,.1,3,.01,`blade length, x size`),r(l,n,`shardLength`,.05,2,.01,`shard length, x size`),r(l,n,`crownLengthJitter`,0,1,.01,`length scatter`),r(l,n,`crownFlatten`,.05,1.5,.01,`squashed toward the plane`),r(l,n,`crownJitter`,0,1,.01,`heading scatter`),r(l,n,`crownInner`,0,1,.005,`root seat, x size`),r(l,n,`crownStagger`,0,.95,.01,`assembly stagger`),r(l,n,`crownSwell`,0,1,.01,`bank opens the crown`),r(l,n,`crownViolet`,0,1,.01,`violet share`),r(l,n,`crownRegrow`,.05,6,.05,`a blade grows back in (s)`),r(l,n,`crownRegrowDelay`,0,4,.01,`... after waiting (s)`);let u=l.addFolder(`The blade itself`);r(u,n,`bladeWaist`,.02,.95,.01,`widest at`),r(u,n,`bladeRootPower`,.05,3,.01,`swell off the root`),r(u,n,`bladeTipPower`,.05,4,.01,`draw to the point`),r(u,n,`bladeWidth`,.01,.5,.005,`half-width, x length`),r(u,n,`bladeThick`,.02,2,.01,`thickness, x width`),r(u,n,`bladeEdge`,.05,3,.01,`edge pinch`),r(u,n,`bladeBow`,0,.4,.005,`bow, x length`),r(u,n,`bladeTwist`,-3,3,.01,`twist (rad)`),r(u,n,`bladeEdgeGlow`,0,8,.01,`edge glow`),r(u,n,`bladeEdgePower`,.5,16,.1,`edge tightness`),r(u,n,`bladeRim`,0,4,.01,`rim`),r(u,n,`bladeRimPower`,.1,8,.05,`rim power`),r(u,n,`bladeTipGlow`,0,6,.01,`point glow`),r(u,n,`bladeTipStart`,0,.98,.01,`point starts at`),r(u,n,`bladeVein`,0,4,.01,`flaws`),r(u,n,`bladeVeinScale`,.2,20,.1,`flaw scale`),r(u,n,`bladeVeinBands`,.2,12,.1,`flaws around it`),r(u,n,`bladeVeinSharp`,.2,8,.05,`flaw sharpness`),r(u,n,`bladeHeartBleed`,0,6,.01,`lit by the heart`),r(u,n,`bladeHeartReach`,.1,8,.05,`... within (m)`),r(u,n,`bladeChargeGain`,0,6,.01,`charge gain`),r(u,n,`bladeBurnGlow`,0,12,.05,`burn edge`),r(u,n,`bladeRoughness`,.02,1,.01,`roughness`),r(u,n,`bladeMetalness`,0,1,.01,`metalness`),r(u,n,`bladeEnv`,0,3,.01,`env (IBL)`),r(u,n,`bladeGlow`,0,4,.01,`glow`),u.addColor(n,`colorBladeBody`).name(`teal body`),u.addColor(n,`colorBladeFacet`).name(`teal facet`),u.addColor(n,`colorBladeBodyDeep`).name(`violet body`),u.addColor(n,`colorBladeFacetDeep`).name(`violet facet`),u.addColor(n,`colorBladeEdge`).name(`edges`),u.addColor(n,`colorBladeVein`).name(`flaws`),u.addColor(n,`colorBladeHot`).name(`point`);let d=l.addFolder(`The heart and its halo`);r(d,n,`heartSize`,.02,1.5,.01,`radius, x size`),r(d,n,`heartSwell`,0,2,.01,`swell at full charge`),r(d,n,`heartBoil`,0,1,.005,`silhouette churn`),r(d,n,`heartBoilScale`,.2,8,.05,`churn scale`),r(d,n,`heartFill`,.05,6,.01,`weighted to the axis`),r(d,n,`heartRim`,0,4,.01,`rim`),r(d,n,`heartRimPower`,.1,8,.05,`rim power`),r(d,n,`heartFilament`,0,4,.01,`threads`),r(d,n,`heartFilamentScale`,.2,12,.05,`thread scale`),r(d,n,`heartFilamentSpeed`,0,4,.01,`thread speed`),r(d,n,`heartIntensity`,0,6,.01,`intensity`),r(d,n,`heartChargeGain`,0,8,.01,`charge gain`),r(d,n,`heartSoftFade`,0,3,.01,`soft fade (m)`),r(d,n,`haloSize`,.1,8,.05,`halo radius, x size`),r(d,n,`haloGlow`,0,4,.01,`halo glow`),r(d,n,`haloFalloff`,.2,8,.05,`halo falloff`),r(d,n,`haloRays`,0,3,.01,`spokes`),r(d,n,`haloRayCount`,1,48,1,`spoke count`),r(d,n,`haloRaySharp`,.5,24,.5,`spoke sharpness`),r(d,n,`haloRaySpin`,-1,1,.005,`spoke spin, rev/s`),r(d,n,`haloRingSeat`,.05,.98,.01,`ring seat`),r(d,n,`haloRingWidth`,.005,.4,.005,`ring width`),d.addColor(n,`colorHeartCore`).name(`heart core`),d.addColor(n,`colorHeart`).name(`heart`),d.addColor(n,`colorHeartEdge`).name(`heart edge`),d.addColor(n,`colorHaloInner`).name(`halo inner`),d.addColor(n,`colorHaloOuter`).name(`halo outer`);let f=t.addFolder(`What it throws`);f.add(n,`throwEnabled`).name(`throws blades`),r(f,n,`throwRange`,1,40,.1,`reach (m)`),r(f,n,`throwInterval`,.05,5,.01,`between flurries (s)`),r(f,n,`throwWarmup`,.01,3,.01,`winds up for (s)`),r(f,n,`throwTargets`,1,6,1,`bodies per flurry`),r(f,n,`throwBlades`,1,6,1,`blades per body`),r(f,n,`throwStagger`,0,.6,.005,`between blades (s)`),r(f,n,`throwAim`,0,1,.01,`where up the body`),r(f,n,`throwLife`,.05,3,.01,`on screen for (s)`),r(f,n,`throwStrike`,.02,.95,.01,`arrives at`),r(f,n,`throwHold`,.05,1,.01,`starts to go at`),r(f,n,`throwLength`,.1,4,.01,`blade length (m)`),r(f,n,`throwSmear`,0,3,.01,`speed smear`),r(f,n,`throwSpin`,0,8,.05,`spin, rev/life`),r(f,n,`throwCurve`,0,1,.01,`bow off the line`),r(f,n,`throwLoft`,-.5,.5,.005,`lift off the line`),r(f,n,`throwOverrun`,0,8,.05,`carries on past (m)`),r(f,n,`throwHeat`,0,4,.01,`runs hotter by`),r(f,n,`throwFlare`,0,8,.05,`flare as it lands`),r(f,n,`throwShake`,0,1,.005,`throw shake`),r(f,n,`throwFlash`,0,1,.005,`throw flash`);let p=f.addFolder(`The cut`);r(p,n.cutHit,`impulse`,0,20,.1,`impulse`),r(p,n.cutHit,`lift`,0,20,.1,`lift`),r(p,n.cutHit,`spin`,0,10,.05,`spin`),r(p,n,`cutSparks`,0,400,1,`sparks`),r(p,n,`cutMotes`,0,300,1,`motes`),r(p,n,`cutChips`,0,150,1,`chips`),r(p,n,`cutSpeed`,0,20,.1,`spray speed`),r(p,n,`cutShake`,0,1,.005,`shake`),r(p,n,`cutFlash`,0,1,.005,`flash`),r(p,n,`grazeSparks`,0,200,1,`sparks off a graze`),r(p,n,`launchSparks`,0,200,1,`sparks off the launch`),r(p,n,`launchChips`,0,60,1,`chips off the launch`),r(p,n,`trailRate`,0,600,5,`trail sparks / s`);let m=t.addFolder(`5 · Motes, sparks, chips and mist`);r(m,n,`moteRate`,0,400,1,`motes / s`),r(m,n,`moteSize`,.005,.4,.005,`mote size`),r(m,n,`moteLifetime`,.1,8,.05,`mote life`),r(m,n,`moteSpeed`,0,8,.05,`mote speed`),r(m,n,`moteRise`,-4,4,.05,`mote rise`),r(m,n,`moteTurbulence`,0,3,.01,`mote turbulence`),r(m,n,`moteSeat`,0,1.5,.01,`lifted out to`),e.gradient(m,n,`colorMote`,`mote gradient`),r(m,n,`sparkSize`,.005,.4,.005,`spark size`),r(m,n,`sparkLifetime`,.05,4,.05,`spark life`),r(m,n,`sparkSpeed`,0,30,.1,`spark speed`),r(m,n,`sparkGravity`,-20,5,.1,`spark gravity`),e.gradient(m,n,`colorSpark`,`spark gradient`),r(m,n,`chipSize`,.005,.4,.005,`chip size`),r(m,n,`chipLifetime`,.1,8,.05,`chip life`),r(m,n,`chipSpeed`,0,20,.1,`chip speed`),r(m,n,`chipGravity`,-30,5,.1,`chip gravity`),r(m,n,`chipSpin`,0,20,.1,`chip spin`),e.gradient(m,n,`colorChip`,`chip gradient`),r(m,n,`mistRate`,0,60,.5,`mist / s`),r(m,n,`mistSize`,.05,4,.05,`mist size`),r(m,n,`mistLifetime`,.2,10,.05,`mist life`),r(m,n,`mistSpeed`,0,6,.05,`mist speed`),r(m,n,`mistRise`,-2,3,.01,`mist rise`),r(m,n,`mistSeat`,0,1.5,.01,`mist seat`),r(m,n,`mistOpacity`,0,1,.01,`mist opacity`),e.gradient(m,n,`colorMist`,`mist gradient`);let h=t.addFolder(`Impact, camera and light`);r(h,n,`castMotes`,0,200,1,`motes off the hand`),r(h,n,`creepRate`,0,200,1,`motes off the shard / s`),r(h,n,`stainRate`,.1,10,.1,`ground marks / m`),r(h,n,`landMotes`,0,600,1,`motes on landing`),r(h,n,`landSparks`,0,400,1,`sparks on landing`),r(h,n,`landMist`,0,120,1,`mist on landing`),r(h,n,`landShake`,0,2,.005,`landing shake`),r(h,n,`landFlash`,0,1,.005,`landing flash`),r(h,n,`shakeDuration`,.05,3,.01,`shake decay (s)`),r(h,n,`crownMotes`,0,600,1,`motes as it forms`),r(h,n,`crownSparks`,0,600,1,`sparks as it forms`),r(h,n,`crownChips`,0,200,1,`chips as it forms`),r(h,n,`crownShake`,0,1,.005,`forming shake`),r(h,n,`crownFlash`,0,1,.005,`forming flash`),r(h,n,`castFlash`,0,1,.005,`cast flash`),r(h,n,`holdShake`,0,.4,.001,`standing rumble`),r(h,n,`rumble`,0,.4,.001,`travel rumble`),r(h,n,`stainRadius`,.05,4,.05,`stain radius`),r(h,n,`stainLife`,.1,20,.1,`stain life`),r(h,n,`stainIntensity`,0,3,.01,`stain intensity`),h.addColor(n,`colorStain`).name(`stain`),h.addColor(n,`colorStainEdge`).name(`stain edge`),h.addColor(n,`colorCastFlash`).name(`cast flash colour`),h.addColor(n,`colorFlash`).name(`flash colour`);let g=t.addFolder(`Dynamic light`);r(g,n,`lightIntensity`,0,80,.5,`light intensity`),r(g,n,`lightRadius`,.5,40,.1,`light radius`),r(g,n,`lightHeight`,0,1,.01,`height in the burst`),r(g,n,`lightPulse`,0,2,.01,`bank owns`),g.addColor(n,`lightColor`).name(`light colour`),this.cascadeFolder=t}_buildRend(){let t=this.gui.addFolder(`✧  Celestial Rend`),n=w.rend,r=e.range,i=t.addFolder(`The cast`);r(i,n,`zoneRadius`,.5,14,.05,`footprint radius`),r(i,n,`range`,2,50,.1,`max range`),r(i,n,`minRange`,0,10,.1,`min range`),r(i,n,`speed`,5,200,1,`mote speed`),r(i,n,`lifetime`,.5,20,.05,`stands for (s)`),r(i,n,`fadeTime`,.05,6,.01,`closes over (s)`),r(i,n,`cooldown`,0,12,.05,`cooldown`),r(i,n,`handHeight`,0,2.5,.01,`hand height`),r(i,n,`handForward`,-1,3,.01,`hand forward`),r(i,n,`handSide`,-2,2,.01,`hand side`),r(i,n,`trailMotes`,0,200,1,`trail motes / m`),r(i,n,`seedStarSize`,0,1.5,.01,`seed star, x footprint`),r(i,n,`seedHeight`,.2,8,.05,`seed height (m)`),e.castAnimation(i,n);let a=t.addFolder(`The order it happens in`);r(a,n,`sigilTime`,.02,3,.01,`mark writes on over (s)`),r(a,n,`tendrilDelay`,0,3,.01,`tendrils start at (s)`),r(a,n,`tendrilTime`,.05,4,.01,`tendrils rise over (s)`),r(a,n,`chargeTime`,.1,6,.01,`shards come in over (s)`),r(a,n,`rendTime`,.05,3,.01,`the rend takes (s)`),r(a,n,`pillarRise`,.02,3,.01,`beam climbs in (s)`),r(a,n,`pulseRate`,0,6,.01,`toll rate`),r(a,n,`pulseDepth`,0,1.5,.01,`toll depth`);let o=t.addFolder(`1 · The celestial mark`);r(o,n,`sigilHeight`,.001,.2,.001,`hover (m)`),r(o,n,`sigilLineWidth`,.004,.2,.002,`stroke width (m)`),r(o,n,`sigilLineGlow`,0,6,.05,`stroke glow`),r(o,n,`sigilOpacity`,0,2,.01,`opacity`),r(o,n,`sigilGlow`,0,4,.01,`glow`);let s=o.addFolder(`The star`);r(s,n,`sigilStar`,0,3,.01,`star`),r(s,n,`sigilStarPoints`,2,12,1,`points`),r(s,n,`sigilStarOuter`,.2,2,.01,`reach, x footprint`),r(s,n,`sigilStarSharp`,.2,8,.05,`point sharpness`),r(s,n,`sigilStarSpin`,-.2,.2,.001,`spin (rev/s)`),r(s,n,`sigilStarFill`,0,2,.01,`fill`),r(s,n,`sigilStarInner`,0,3,.01,`inner star`),r(s,n,`sigilStarInnerScale`,.05,1,.01,`inner scale`);let c=o.addFolder(`The ring nest`);r(c,n,`sigilRings`,0,3,.01,`rings`),r(c,n,`sigilRingCount`,1,8,1,`how many`),r(c,n,`sigilRingInner`,.02,1.5,.01,`innermost, x footprint`),r(c,n,`sigilRingSpread`,0,1.5,.01,`spread past it`),r(c,n,`sigilRingWobble`,0,.12,.002,`boundary wander`),r(c,n,`sigilRingWobbleLobes`,1,16,1,`wander lobes`);let l=o.addFolder(`Glyphs, ticks & cracks`);r(l,n,`sigilGlyphs`,0,3,.01,`glyphs`),r(l,n,`sigilGlyphCount`,1,16,1,`how many`),r(l,n,`sigilGlyphSeat`,.05,1.5,.01,`seat, x footprint`),r(l,n,`sigilGlyphSize`,.01,.5,.005,`size, x footprint`),r(l,n,`sigilGlyphSpin`,-.2,.2,.001,`spin (rev/s)`),r(l,n,`sigilTicks`,0,3,.01,`ticks`),r(l,n,`sigilTickCount`,4,120,1,`how many`),r(l,n,`sigilTickSeat`,.2,2,.01,`seat, x footprint`),r(l,n,`sigilTickLength`,.01,.5,.005,`length, x footprint`),r(l,n,`sigilTickSpin`,-.2,.2,.001,`spin (rev/s)`),r(l,n,`sigilCracks`,0,3,.01,`cracks (after the rend)`),r(l,n,`sigilCrackCount`,1,24,1,`how many`),r(l,n,`sigilCrackSeat`,.2,2.5,.01,`reach, x footprint`),r(l,n,`sigilCrackWander`,0,1.5,.01,`fork off radius`),r(l,n,`sigilCrackWidth`,.005,.4,.005,`width, x footprint`);let u=o.addFolder(`Wash & colour`);r(u,n,`sigilWash`,0,2,.01,`wash`),r(u,n,`sigilWashFalloff`,.05,6,.05,`wash falloff`),r(u,n,`sigilGrain`,0,2,.01,`grain`),r(u,n,`sigilGrainScale`,.1,8,.05,`grain scale`),u.addColor(n,`colorSigilLine`).name(`line`),u.addColor(n,`colorSigilCore`).name(`core`),u.addColor(n,`colorSigilDeep`).name(`deep`),u.addColor(n,`colorSigilWash`).name(`wash`),u.addColor(n,`colorFront`).name(`writing edge`);let d=t.addFolder(`2 · The astral tendrils`);r(d,n,`tendrils`,1,40,1,`how many`),r(d,n,`tendrilSeat`,.05,2,.01,`seat, x footprint`),r(d,n,`tendrilSeatJitter`,0,1,.01,`seat jitter`),r(d,n,`tendrilSpread`,0,3,.01,`bearing jitter`),r(d,n,`tendrilReach`,.1,1.5,.01,`climb, x column height`),r(d,n,`tendrilCharge`,.02,1.5,.01,`... before the rend`),r(d,n,`tendrilHeightJitter`,0,1,.01,`height jitter`),r(d,n,`tendrilRise`,0,1.5,.005,`loops / second`),r(d,n,`tendrilLength`,.05,2,.01,`span of one ribbon`),r(d,n,`tendrilWind`,0,6,.05,`turns over the climb`),r(d,n,`tendrilShear`,0,4,.01,`differential winding`),r(d,n,`tendrilCounter`,0,1,.01,`fraction winding back`),r(d,n,`tendrilFlare`,.02,2,.01,`seat closes to`),r(d,n,`tendrilDraw`,0,1,.01,`drawn onto the axis`),r(d,n,`tendrilDrawAt`,0,.98,.01,`... starting at`),r(d,n,`tendrilWander`,0,3,.01,`wander (m)`),r(d,n,`tendrilWanderScale`,.1,6,.05,`wander scale`),r(d,n,`tendrilWanderSpeed`,0,3,.01,`wander speed`),r(d,n,`tendrilWidth`,.002,.2,.001,`width, x height`),r(d,n,`tendrilWidthBias`,.05,3,.01,`thins with climb`),r(d,n,`tendrilHead`,0,3,.01,`the head band`),r(d,n,`tendrilHeadWidth`,.01,.5,.005,`head width`),r(d,n,`tendrilHeadRate`,0,3,.01,`head speed`),r(d,n,`tendrilIntensity`,0,6,.05,`intensity`),r(d,n,`tendrilSoftEdge`,.05,5,.05,`edge softness`),r(d,n,`tendrilErode`,0,1,.01,`erosion`),r(d,n,`tendrilErodeScale`,.1,10,.05,`erosion scale`),r(d,n,`tendrilErodeSpeed`,0,4,.01,`erosion speed`),r(d,n,`tendrilHeadFade`,0,.9,.01,`top fade`),r(d,n,`tendrilTailFade`,0,.9,.01,`root fade`),r(d,n,`tendrilSoftFade`,0,3,.01,`soft particle fade`),r(d,n,`tendrilOpacity`,0,2,.01,`opacity`),r(d,n,`tendrilGlow`,0,4,.01,`glow`),d.addColor(n,`colorTendrilRoot`).name(`root`),d.addColor(n,`colorTendrilWarm`).name(`warm strand`),d.addColor(n,`colorTendrilCold`).name(`cold strand`),d.addColor(n,`colorTendrilTip`).name(`filament / head`);let f=t.addFolder(`3 · The radiant shards`);r(f,n,`shardDensity`,0,1,.01,`density`),r(f,n,`shardSize`,.1,6,.05,`length (m)`),r(f,n,`shardGirth`,.2,4,.05,`thickness, x that`);let p=f.addFolder(`Coming in`);r(p,n,`shardReach`,.5,8,.05,`come in from, x footprint`),r(p,n,`shardFlight`,.1,3,.01,`seconds to cross it`),r(p,n,`shardLoft`,0,3,.01,`start height, x column`),r(p,n,`shardCurve`,0,3,.01,`bow off a radius`),r(p,n,`shardRoll`,0,3,.01,`roll (rev/s)`),r(p,n,`trailRate`,0,300,1,`streaks / second`);let m=f.addFolder(`Thrown clear`);r(m,n,`shardScatter`,0,4,.01,`throw spread (s)`),r(m,n,`shardSettle`,.05,5,.01,`settles over (s)`),r(m,n,`shardOrbit`,.1,4,.01,`orbit, x footprint`),r(m,n,`shardCeiling`,.02,1.5,.01,`ceiling, x column`),r(m,n,`shardDrift`,0,4,.01,`keeps rising (m/s)`),r(m,n,`shardSpin`,0,3,.01,`orbit rate (rad/s)`),r(m,n,`shardTumble`,0,2,.01,`tumble (rev/s)`),r(m,n,`shardDebris`,.1,2,.01,`size, x length`);let h=f.addFolder(`The crystal`);r(h,n,`shardFresnel`,0,6,.05,`rim`),r(h,n,`shardFresnelPower`,.2,8,.05,`rim power`),r(h,n,`shardVein`,0,6,.05,`flaws`),r(h,n,`shardVeinScale`,.5,20,.1,`flaw scale`),r(h,n,`shardVeinSharp`,.5,8,.05,`flaw sharpness`),r(h,n,`shardSpine`,0,6,.05,`lit spine`),r(h,n,`shardSpinePower`,.2,8,.05,`spine power`),r(h,n,`shardGlint`,0,4,.05,`glints`),r(h,n,`shardGlintScale`,2,80,1,`glint scale`),r(h,n,`shardHeatGlow`,0,20,.1,`white-out on arrival`),r(h,n,`shardBeamBleed`,0,6,.05,`lit by the column`),r(h,n,`shardBeamRadius`,.5,30,.1,`... out to (m)`),r(h,n,`shardRoughness`,0,1,.01,`roughness`),r(h,n,`shardMetalness`,0,1,.01,`metalness`),r(h,n,`shardEnvIntensity`,0,3,.01,`env intensity`),h.addColor(n,`colorShardBody`).name(`body`),h.addColor(n,`colorShardFacet`).name(`facet`),h.addColor(n,`colorShardWarm`).name(`warm rim`),h.addColor(n,`colorShardCold`).name(`cold rim`),h.addColor(n,`colorShardVein`).name(`flaws`),h.addColor(n,`colorShardHot`).name(`incandescent`);let g=t.addFolder(`4 · The column`);r(g,n,`pillarHeight`,2,80,.5,`height (m)`),r(g,n,`pillarRadius`,.02,2,.01,`radius, x footprint`),r(g,n,`pillarSkirt`,0,4,.01,`skirt at the floor`),r(g,n,`pillarSkirtPower`,.5,12,.05,`skirt falloff`),r(g,n,`pillarTopFlare`,.2,3,.01,`flare at the top`),r(g,n,`pillarFlarePower`,.1,6,.05,`flare falloff`),r(g,n,`pillarWobble`,0,.6,.005,`barrel wobble`),r(g,n,`pillarWobbleScale`,.1,6,.05,`wobble scale`),r(g,n,`pillarWobbleSpeed`,0,6,.05,`wobble speed`),r(g,n,`pillarSpin`,-1,1,.005,`barrel spin (rev/s)`),r(g,n,`pillarBodyPower`,.05,4,.01,`chord falloff`),r(g,n,`pillarCorePower`,.5,24,.1,`filament falloff`),r(g,n,`pillarCore`,0,6,.05,`filament`),r(g,n,`pillarRim`,0,4,.01,`caustic edge`),r(g,n,`pillarRimPower`,.1,8,.05,`edge power`),r(g,n,`pillarFlutes`,1,80,1,`flutes`),r(g,n,`pillarFluteSharp`,.05,4,.01,`flute sharpness`),r(g,n,`pillarFluteDepth`,0,1,.01,`flute depth`),r(g,n,`pillarFluteDrift`,-.5,.5,.005,`flute drift`),r(g,n,`pillarStreamScale`,.05,5,.01,`stream scale`),r(g,n,`pillarStreamSpeed`,0,8,.05,`stream speed`),r(g,n,`pillarHeadFade`,0,.95,.01,`top fade`),r(g,n,`pillarFootGlow`,0,6,.05,`foot glow`),r(g,n,`pillarFootReach`,.01,1,.005,`foot reach`),r(g,n,`pillarSoftFade`,0,3,.01,`soft particle fade`),r(g,n,`pillarIntensity`,0,8,.05,`intensity`),r(g,n,`pillarOpacity`,0,2,.01,`opacity`),r(g,n,`pillarGlow`,0,4,.01,`glow`),r(g,n,`pillarSparks`,0,600,5,`sparks up the shaft`),g.addColor(n,`colorPillarCore`).name(`filament`),g.addColor(n,`colorPillarBody`).name(`body`),g.addColor(n,`colorPillarEdge`).name(`upper`),g.addColor(n,`colorPillarCool`).name(`caustic edge`);let _=t.addFolder(`4 · The star`);r(_,n,`starSeat`,0,1.2,.01,`seat, x column height`),r(_,n,`starSize`,.1,4,.01,`size, x footprint`),r(_,n,`starDelay`,0,2,.01,`opens at (s after rend)`),r(_,n,`starTime`,.05,3,.01,`opens over (s)`),r(_,n,`starBob`,0,3,.01,`drift (m)`),r(_,n,`starBobSpeed`,0,2,.01,`drift speed`),r(_,n,`starVertical`,0,3,.01,`vertical points`),r(_,n,`starVerticalSharp`,.5,24,.1,`... sharpness`),r(_,n,`starHorizontal`,0,3,.01,`horizontal points`),r(_,n,`starHorizontalSharp`,.5,24,.1,`... sharpness`),r(_,n,`starDiagonal`,0,3,.01,`diagonal points`),r(_,n,`starDiagonalSharp`,.5,24,.1,`... sharpness`),r(_,n,`starReach`,.02,1.5,.005,`point reach`),r(_,n,`starFalloff`,.2,8,.05,`point shading`),r(_,n,`starHalo`,0,3,.01,`bloom around them`),r(_,n,`starCore`,.005,.5,.005,`core size`),r(_,n,`starCoreGain`,0,6,.05,`core gain`),r(_,n,`starNeedles`,0,2,.01,`needle spray`),r(_,n,`starNeedleCount`,4,120,1,`needles`),r(_,n,`starNeedleSharp`,.5,30,.1,`needle sharpness`),r(_,n,`starNeedleReach`,0,2,.01,`needle reach`),r(_,n,`starNeedleSpin`,-.2,.2,.001,`needle spin`),r(_,n,`starRing`,0,3,.01,`the struck circle`),r(_,n,`starRingSeat`,.02,1.2,.01,`circle seat`),r(_,n,`starRingWidth`,.002,.2,.002,`circle width`),r(_,n,`starFlicker`,0,1,.01,`flicker`),r(_,n,`starFlickerRate`,0,12,.1,`flicker rate`),r(_,n,`starIntensity`,0,8,.05,`intensity`),r(_,n,`starOpacity`,0,2,.01,`opacity`),r(_,n,`starGlow`,0,4,.01,`glow`),_.addColor(n,`colorStarCore`).name(`core`),_.addColor(n,`colorStarBody`).name(`body`),_.addColor(n,`colorStarEdge`).name(`edge`),_.addColor(n,`colorStarCool`).name(`cold tips`);let v=t.addFolder(`4 · The halo rings`);r(v,n,`haloRadius`,.2,4,.01,`outer, x footprint`),r(v,n,`haloSeat`,.72,1,.005,`band seat`),r(v,n,`haloBand`,.01,.28,.005,`band depth`),r(v,n,`haloSecond`,.2,1.5,.01,`second ring, x first`),r(v,n,`haloDelay`,0,2,.01,`opens at (s after rend)`),r(v,n,`haloStagger`,0,1,.01,`the two, apart (s)`),r(v,n,`haloTime`,.05,3,.01,`writes round in (s)`),r(v,n,`haloTilt`,0,1.4,.01,`lean (rad)`),r(v,n,`haloSpin`,-1,1,.005,`spin (rev/s)`),r(v,n,`haloLift`,0,1.5,.01,`apart, x footprint`),r(v,n,`haloRails`,0,4,.01,`rails`),r(v,n,`haloRailWidth`,.002,.3,.002,`rail width`),r(v,n,`haloDashes`,0,1,.01,`dashes`),r(v,n,`haloDashCount`,4,160,1,`how many`),r(v,n,`haloDashDuty`,.05,.95,.01,`dash duty`),r(v,n,`haloDashDrift`,-.4,.4,.005,`dash drift`),r(v,n,`haloGlyphs`,0,3,.01,`beads`),r(v,n,`haloGlyphCount`,2,40,1,`how many`),r(v,n,`haloGlyphSize`,.002,.2,.002,`bead size`),r(v,n,`haloSweep`,0,4,.01,`lit limb`),r(v,n,`haloSweepSharp`,.1,12,.05,`limb sharpness`),r(v,n,`haloSweepRate`,-1,1,.005,`limb travel (rev/s)`),r(v,n,`haloGrain`,0,2,.01,`grain`),r(v,n,`haloGrainScale`,.1,10,.05,`grain scale`),r(v,n,`haloIntensity`,0,8,.05,`intensity`),r(v,n,`haloOpacity`,0,2,.01,`opacity`),r(v,n,`haloGlow`,0,4,.01,`glow`),v.addColor(n,`colorHaloCore`).name(`rails / beads`),v.addColor(n,`colorHaloBody`).name(`band`),v.addColor(n,`colorHaloCool`).name(`cold edge`);let y=t.addFolder(`The air it shoves aside`);r(y,n,`warpReach`,.5,4,.01,`reach, x the shaft`),r(y,n,`warpStrength`,0,6,.05,`strength`),r(y,n,`warpRipples`,0,20,.1,`bands up its height`),r(y,n,`warpSpeed`,0,20,.1,`band speed`),r(y,n,`warpChop`,0,3,.01,`break-up`),r(y,n,`warpChopScale`,.1,8,.05,`break-up scale`);let b=t.addFolder(`Particles`);r(b,n,`moteRate`,0,900,5,`motes / second`),r(b,n,`moteSeat`,0,2,.01,`mote seat, x footprint`),r(b,n,`moteSize`,.005,.5,.005,`mote size`),r(b,n,`moteSpeed`,0,12,.05,`mote speed`),r(b,n,`moteLifetime`,.1,6,.05,`mote life`),r(b,n,`moteRise`,-6,8,.05,`mote rise`),r(b,n,`moteTurbulence`,0,3,.01,`mote turbulence`),e.gradient(b,n,`colorMote`,`Mote gradient`),r(b,n,`sparkSize`,.005,.5,.005,`spark size`),r(b,n,`sparkSpeed`,0,30,.1,`spark speed`),r(b,n,`sparkLifetime`,.05,5,.05,`spark life`),r(b,n,`sparkGravity`,-30,10,.1,`spark gravity`),e.gradient(b,n,`colorSpark`,`Spark gradient`),r(b,n,`chipSize`,.01,.6,.005,`chip size`),r(b,n,`chipSpeed`,0,30,.1,`chip speed`),r(b,n,`chipLifetime`,.1,6,.05,`chip life`),r(b,n,`chipGravity`,-40,0,.5,`chip gravity`),r(b,n,`chipSpin`,0,3,.01,`chip spin`),e.gradient(b,n,`colorChip`,`Chip gradient`),r(b,n,`dustRate`,0,400,1,`dust / second`),r(b,n,`dustSeat`,0,2,.01,`dust seat, x footprint`),r(b,n,`dustSize`,.05,4,.05,`dust size`),r(b,n,`dustSpeed`,0,12,.05,`dust speed`),r(b,n,`dustLifetime`,.2,8,.05,`dust life`),r(b,n,`dustRise`,-4,6,.05,`dust rise`),r(b,n,`dustOpacity`,0,2,.01,`dust opacity`),e.gradient(b,n,`colorDust`,`Dust gradient`);let x=t.addFolder(`Cast, mark, strikes & rend`);r(x,n,`castMotes`,0,400,1,`cast motes`),r(x,n,`castFlash`,0,1,.01,`cast flash`),r(x,n,`markMotes`,0,600,5,`mark motes`),r(x,n,`markShake`,0,2,.01,`mark shake`),r(x,n,`markFlash`,0,1,.01,`mark flash`),r(x,n,`gildLife`,.5,30,.5,`gilding life`),r(x,n,`gildIntensity`,0,3,.01,`gilding intensity`),r(x,n,`strikeSparks`,0,120,1,`sparks / shard`),r(x,n,`strikeChips`,0,60,1,`chips / shard`),r(x,n,`strikeShake`,0,.5,.005,`shake / shard`),r(x,n,`shockRadius`,1,50,.5,`shock ring (m)`),r(x,n,`rendSparks`,0,2e3,10,`rend sparks`),r(x,n,`rendMotes`,0,1500,10,`rend motes`),r(x,n,`rendChips`,0,800,5,`rend chips`),r(x,n,`rendDust`,0,500,5,`rend dust`),r(x,n,`rendShake`,0,4,.01,`rend shake`),r(x,n,`shakeDuration`,.05,3,.01,`shake decay (s)`),r(x,n,`rendFlash`,0,1.5,.01,`rend flash`),r(x,n,`rumble`,0,.5,.005,`travel rumble`),r(x,n,`holdShake`,0,.5,.005,`standing rumble`),x.addColor(n,`colorCastFlash`).name(`cast flash colour`),x.addColor(n,`colorFlash`).name(`rend flash colour`),x.addColor(n,`colorGild`).name(`gilding`),x.addColor(n,`colorGildEdge`).name(`gilding edge`);let S=t.addFolder(`The judgment (what it does to a body)`),C=n.judge;r(S,C,`reach`,.2,3,.01,`reach, x footprint`),r(S,C,`impulse`,0,12,.05,`knockback (0 = none)`),r(S,C,`lift`,0,8,.05,`lift`),r(S,C,`spin`,0,4,.05,`torque`),r(S,C,`press`,0,8,.05,`press down (m/s)`),r(S,C,`grab`,0,30,.1,`scrub sideways / s`),r(S,C,`grabY`,0,30,.1,`scrub vertical / s`),r(S,C,`stagger`,0,3,.01,`burns spread over (s)`),r(S,C,`devour`,.05,4,.01,`burn rate (bodies/s)`),r(S,C,`markMotes`,0,200,1,`marked motes / s`),r(S,C,`burnMotes`,0,400,1,`burning motes / s`),r(S,C,`condemnSparks`,0,200,1,`sparks as it falls`),r(S,C,`condemnRing`,0,4,.05,`ring at its feet (m)`),r(S,C,`takenMotes`,0,400,1,`motes as it goes`),r(S,C,`takenShake`,0,1,.005,`shake as it goes`);let ee=t.addFolder(`Dynamic light`);r(ee,n,`lightIntensity`,0,90,.5,`light intensity`),r(ee,n,`lightRadius`,.5,60,.1,`light radius`),r(ee,n,`lightHeight`,0,1,.005,`height up the shaft`),r(ee,n,`lightPulse`,0,2,.01,`toll owns`),ee.addColor(n,`lightColor`).name(`light colour`),this.rendFolder=t}_buildEnvironment(){let t=this.gui.addFolder(`Environment`),n=w.environment,r=e.range;r(t,n,`sunIntensity`,0,8,.01,`key intensity`),t.addColor(n,`sunColor`).name(`key colour`),r(t,n,`sunAzimuth`,0,Math.PI*2,.01,`key azimuth`),r(t,n,`sunElevation`,.05,1.5,.01,`key elevation`),r(t,n,`ambientIntensity`,0,3,.01,`ambient`),t.addColor(n,`ambientColor`).name(`ambient colour`),r(t,n,`hemiIntensity`,0,3,.01,`hemisphere`),r(t,n,`envIntensity`,0,3,.01,`env (IBL)`),r(t,n,`shadowRadius`,0,8,.05,`shadow softness`),r(t,n,`shadowBias`,-.01,.001,1e-4,`shadow bias`),r(t,n,`contactShadow`,0,1.5,.01,`contact shadow`);let i=t.addFolder(`Rim light`);r(i,n,`rimIntensity`,0,4,.01,`rim intensity`),i.addColor(n,`rimColor`).name(`rim colour`),r(i,n,`rimAzimuth`,0,Math.PI*2,.01,`rim azimuth`),r(i,n,`rimElevation`,.05,1.5,.01,`rim elevation`),i.addColor(n,`hemiSkyColor`).name(`hemi sky`),i.addColor(n,`hemiGroundColor`).name(`hemi bounce`);let a=t.addFolder(`Backdrop, fog & dust`);a.addColor(n,`backgroundColor`).name(`backdrop`),a.add(n,`fogEnabled`).name(`fog enabled`),a.addColor(n,`fogColor`).name(`fog colour`),r(a,n,`fogNear`,1,200,1,`fog near`),r(a,n,`fogFar`,10,400,1,`fog far`),r(a,n,`dustAmount`,0,3,.01,`floating dust`);let o=t.addFolder(`Stage floor`);o.add(n,`floorTexture`).name(`stone tile`),r(o,n,`floorTextureScale`,.5,24,.1,`tile size (m)`),r(o,n,`floorNormalScale`,0,3,.01,`relief strength`),r(o,n,`floorTexTint`,0,1,.01,`tint toward floor`),o.addColor(n,`floorColor`).name(`floor colour`),o.addColor(n,`floorTint`).name(`floor tint`),r(o,n,`floorRoughness`,.05,1,.01,`roughness`),r(o,n,`floorSheen`,0,1,.01,`sheen`),r(o,n,`floorPool`,0,1,.01,`light pool`)}_buildPost(){let t=this.gui.addFolder(`Post processing`),n=w.post,r=e.range;t.add(n,`enabled`).name(`enabled`),r(t,n,`exposure`,.1,3,.01,`exposure`),r(t,n,`bloomStrength`,0,3,.01,`bloom intensity`),r(t,n,`bloomRadius`,0,1.5,.01,`bloom radius`),r(t,n,`bloomThreshold`,0,2,.01,`bloom threshold`),r(t,n,`contrast`,.5,2,.01,`contrast`),r(t,n,`saturation`,0,2.5,.01,`saturation`),r(t,n,`temperature`,-.5,.5,.01,`temperature`),r(t,n,`lift`,-.2,.2,.005,`lift`),r(t,n,`gain`,.5,2,.01,`gain`),r(t,n,`vignette`,0,1.5,.01,`vignette`),r(t,n,`chromaticAberration`,0,3,.01,`chromatic aberration`),r(t,n,`grain`,0,.2,.001,`film grain`),r(t,n,`distortion`,0,.2,.001,`screen warp`),r(t,n,`flashStrength`,0,2,.01,`impact flash`)}_buildCamera(){let t=this.gui.addFolder(`Camera`),n=w.camera,r=e.range;r(t,n,`distance`,1,40,.1,`distance`).listen(),r(t,n,`minDistance`,1,20,.1,`min distance`),r(t,n,`maxDistance`,4,40,.1,`max distance`),r(t,n,`zoomSpeed`,.1,3,.01,`zoom speed`),r(t,n,`fov`,20,90,.5,`field of view`),r(t,n,`targetHeight`,0,4,.01,`target height`),r(t,n,`minPolar`,.05,1.5,.01,`min pitch`),r(t,n,`maxPolar`,.2,1.55,.01,`max pitch`),r(t,n,`damping`,.001,.5,.001,`follow damping`),r(t,n,`autoFrame`,0,1,.01,`auto framing`),t.add({clear:()=>this.hooks.onClear?.()},`clear`).name(`Clear effects (C)`)}_buildCharacter(){let t=this.gui.addFolder(`Character`),n=w.character,r=e.range;r(t,w.global,`animationSpeed`,.1,3,.01,`playback rate`).listen();let i=t.addFolder(`Casting`);r(i,n,`castBlendIn`,.01,1,.01,`blend into cast`),r(i,n,`castBlendOut`,.01,1.5,.01,`blend back to idle`),i.add(n,`turnToAim`).name(`turn to aim`),r(i,n,`turnRate`,1e-6,.02,1e-6,`turn follow`);let a=t.addFolder(`Lunge`);r(a,n,`castLean`,0,1.2,.01,`lunge lean`),r(a,n,`castRecoil`,0,.8,.005,`lunge recoil`),r(a,n,`castSettle`,.2,8,.05,`lunge settle`)}_buildDummies(){let t=this.gui.addFolder(`Target dummies`),n=w.dummies,r=e.range;t.add(n,`enabled`).name(`enabled`),r(t,n,`count`,0,16,1,`how many`);let i=t.addFolder(`Where they stand`);r(i,n,`radius`,4,40,.5,`ring radius`),r(i,n,`minRadius`,1,20,.5,`no nearer than`),r(i,n,`separation`,.5,6,.1,`apart, metres`),i.add(n,`watch`).name(`turn to watch`),r(i,n,`turnRate`,1e-6,.5,1e-6,`turn follow`);let a=t.addFolder(`The blow`);a.add(n.hit,`enabled`).name(`abilities kill`),r(a,n.hit,`radius`,.2,6,.05,`line reach, metres`),r(a,n.hit,`zoneScale`,.2,2.5,.05,`far-cast footprint`),r(a,n,`bodyRadius`,.1,1.5,.02,`body radius`),r(a,n.hit,`impulse`,0,30,.1,`impulse`),r(a,n.hit,`lift`,0,16,.1,`lift`),r(a,n.hit,`spin`,-3,4,.05,`spin (torque)`);let o=t.addFolder(`The fall`);r(o,n.ragdoll,`gravity`,-60,-2,.5,`gravity`),r(o,n.ragdoll,`damping`,0,.6,.005,`air drag`),r(o,n.ragdoll,`iterations`,1,16,1,`solver passes`),r(o,n.ragdoll,`brace`,0,1,.01,`torso stiffness`),r(o,n.ragdoll,`radius`,.01,.4,.005,`joint radius`),r(o,n.ragdoll,`friction`,0,1,.01,`ground friction`),r(o,n.ragdoll,`bounce`,0,.8,.01,`ground bounce`),r(o,n.ragdoll,`sleep`,.001,.5,.001,`sleep threshold`);let s=t.addFolder(`Corpse & respawn`);r(s,n,`corpseTime`,0,20,.1,`lies there, seconds`),r(s,n,`dissolveTime`,.1,6,.05,`burns away, seconds`),r(s,n,`respawnDelay`,0,15,.1,`respawn delay`);let c=t.addFolder(`The look`);c.addColor(n.look,`color`).name(`body`),r(c,n.look,`roughness`,0,1,.01,`roughness`),r(c,n.look,`metalness`,0,1,.01,`metalness`),c.addColor(n.look,`rimColor`).name(`rim`),r(c,n.look,`rimPower`,.5,8,.05,`rim tightness`),r(c,n.look,`rimEmissive`,0,6,.05,`rim strength`),c.addColor(n.look,`edgeColor`).name(`burn edge`),r(c,n.look,`edgeEmissive`,0,20,.1,`burn glow`),r(c,n.look,`edgeWidth`,.01,.5,.005,`burn width`),r(c,n.look,`dissolveDetail`,1,30,.5,`burn detail`)}dispose(){this.gui.destroy()}},gc=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==`,_c=/(^|\/)[A-Za-z]:[\\/]|^\\\\/,vc=class{constructor(){this.manager=new c,this.manager.setURLModifier(e=>_c.test(e)?gc:e),this.fbx=new fe(this.manager),this.gltf=new me(this.manager),this.hdr=new pe(this.manager),this.texture=new i(this.manager),this._onProgress=null,this._loaded=0,this._total=0,this._settleWaiters=[],this.manager.onStart=(e,t,n)=>{this._loaded=t,this._total=n},this.manager.onProgress=(e,t,n)=>{this._loaded=t,this._total=n,this._onProgress?.(n?t/n:0,e)},this.manager.onLoad=()=>{this._loaded=this._total,this._settleWaiters.splice(0).forEach(e=>e())},this.manager.onError=e=>console.error(`[AssetLoader] failed: ${e}`)}onProgress(e){this._onProgress=e}settled(){return this._total===0||this._loaded>=this._total?Promise.resolve():new Promise(e=>this._settleWaiters.push(e))}loadFBX(e){return new Promise((t,n)=>{this.fbx.load(encodeURI(e),t,t=>{t.lengthComputable&&this._onProgress?.(t.loaded/t.total,e)},n)})}loadGLTF(e){return new Promise((t,n)=>{this.gltf.load(encodeURI(e),t,t=>{t.lengthComputable&&this._onProgress?.(t.loaded/t.total,e)},n)})}loadTexture(e){return new Promise((t,n)=>{this.texture.load(encodeURI(e),t,void 0,n)})}loadHDR(e){return new Promise((t,n)=>{this.hdr.load(encodeURI(e),t,void 0,n)})}},yc=48,bc=.55,xc=new ae,Sc=new r,Cc=new h,wc=new h,Tc=new h;function Ec(e){let t=null,n=-1;return e.traverse(e=>{if(!e.isMesh||!e.geometry?.attributes?.position)return;let r=e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count;r>n&&(t=e,n=r)}),t}function Dc(e){e.computeBoundingBox();let t=e.boundingBox.getSize(Cc);t.z>=t.x&&t.z>=t.y||(t.x>t.y?e.applyMatrix4(Sc.makeRotationY(-Math.PI/2)):e.applyMatrix4(Sc.makeRotationX(Math.PI/2)))}function Oc(e){let t=e.attributes.position;e.computeBoundingBox();let n=(e.boundingBox.min.z+e.boundingBox.max.z)*.5,r=0,i=0;for(let e=0;e<t.count;e++)t.getZ(e)>n?r++:i++;r<i&&e.applyMatrix4(Sc.makeRotationY(Math.PI))}function kc(e,t){let n=e.attributes.position;e.computeBoundingBox();let{min:r,max:i}=e.boundingBox,a=Math.max(1e-6,i.z-r.z),o=Array(yc).fill(null);for(let e=0;e<n.count;e++){let t=n.getZ(e);if(t>r.z+a*bc)continue;let i=Math.min(yc-1,Math.max(0,Math.floor((t-r.z)/a*yc))),s=n.getX(e),c=n.getY(e),l=o[i];l?(l[0]=Math.min(l[0],s),l[1]=Math.max(l[1],s),l[2]=Math.min(l[2],c),l[3]=Math.max(l[3],c)):o[i]=[s,s,c,c]}let s=[],c=[];for(let e of o)e&&(s.push((e[0]+e[1])*.5),c.push((e[2]+e[3])*.5));if(!s.length)return t.set(0,0,(r.z+i.z)*.5);s.sort((e,t)=>e-t),c.sort((e,t)=>e-t);let l=s.length>>1;return t.set(s[l],c[l],(r.z+i.z)*.5)}function Ac(e,{ghosts:t=6}={}){let n=Ec(e);if(!n)throw Error(`[SerpentGeometry] the model has no renderable mesh`);e.updateMatrixWorld(!0);let r=n.geometry.clone().applyMatrix4(n.matrixWorld),i=r.index?r.toNonIndexed():r;i!==r&&r.dispose(),Dc(i),Oc(i);let a=kc(i,new h);xc.copy(i.boundingBox);let o=1/Math.max(1e-5,xc.max.z-xc.min.z);i.applyMatrix4(Sc.makeTranslation(-a.x,-a.y,-a.z)),i.applyMatrix4(Sc.makeScale(o,o,o)),i.attributes.normal||i.computeVertexNormals(),i.deleteAttribute(`uv`),i.deleteAttribute(`uv1`),i.deleteAttribute(`tangent`),i.deleteAttribute(`color`);let s=i.attributes.position,c=s.count,u=Math.floor(c/3),d=new Float32Array(c*3),f=new Float32Array(c*3),p=new Float32Array(c*3),m=new Float32Array(c),g=0;for(let e=0;e<c;e++)s.getZ(e)>0||(g=Math.max(g,Math.hypot(s.getX(e),s.getY(e))));g<=1e-5&&(g=.05);for(let e=0;e<u;e++){let t=e*3;Cc.fromBufferAttribute(s,t),wc.fromBufferAttribute(s,t+1),Tc.fromBufferAttribute(s,t+2),Cc.add(wc).add(Tc).multiplyScalar(1/3);let n=O(e+1);wc.set(Cc.x,Cc.y,0),wc.lengthSq()<1e-8&&wc.set(O(e+7.3)-.5,O(e+11.9)-.5,0),wc.normalize(),Tc.set(O(e+31.7)-.5,O(e+53.1)-.5,O(e+71.3)-.5),wc.addScaledVector(Tc,1.15),wc.x+=0,wc.y+=.35,wc.z+=.45,wc.normalize();for(let e=0;e<3;e++){let r=t+e;d[r*3+e]=1,f[r*3+0]=Cc.x,f[r*3+1]=Cc.y,f[r*3+2]=Cc.z,p[r*3+0]=wc.x,p[r*3+1]=wc.y,p[r*3+2]=wc.z,m[r]=n}}i.setAttribute(`aBary`,new b(d,3)),i.setAttribute(`aFacet`,new b(f,3)),i.setAttribute(`aBurst`,new b(p,3)),i.setAttribute(`aSeed`,new b(m,1)),i.boundingSphere=new l(new h,4),i.boundingBox=null;let _=new ce;for(let[e,t]of Object.entries(i.attributes))_.setAttribute(e,t);let v=new Float32Array(Math.max(1,Math.round(t)));for(let e=0;e<v.length;e++)v[e]=e;return _.setAttribute(`aGhost`,new S(v,1)),_.instanceCount=v.length,_.boundingSphere=new l(new h,12),{geometry:i,ghostGeometry:_,radius:g,triangles:u}}async function jc(e){let t=he({pack:`linear-extended`,host:e,config:ge,AbilityManager:Qs,ParticleEngine:dt,DecalSystem:ht,BurstSystem:yt,AimController:lc,frame:F,sigils:dc,Editor:hc,builders:{ward:`_buildWard`,acid:`_buildAcid`,growth:`_buildGrowth`,cyber:`_buildCyber`,venom:`_buildVenom`,quake:`_buildQuake`,ink:`_buildInk`,astral:`_buildAstral`,cascade:`_buildCascade`,rend:`_buildRend`}}),n=await new vc().loadGLTF(`./models/snake.glb`);return t.models.serpent=Ac(n.scene,{ghosts:8}),n.scene.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let t of[].concat(e.material))t.map?.dispose(),t.dispose()}}),t}export{jc as create};